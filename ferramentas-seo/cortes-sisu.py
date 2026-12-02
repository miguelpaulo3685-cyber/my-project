#!/usr/bin/env python3
# Notas de corte oficiais publicadas pelas próprias federais -> sisu/dados.json.
# Rodar DEPOIS de gerar-sisu.py (e de cortes-ufmg.py). Cada federal tem um leitor:
#   pdftotext -layout <pdf> <txt>
#   python3 -I ferramentas-seo/cortes-sisu.py ufc   ufc-2025.txt
#   python3 -I ferramentas-seo/cortes-sisu.py utfpr utfpr-cr-2026.txt
# Fontes:
#   UFC:   https://sisu.ufc.br/wp-content/uploads/2025/12/notas-de-corte-sisu-ufc-2025.pdf
#          ("nota do último candidato convocado na Chamada Regular", SISU 2025; o de 2026 ainda não saiu)
#   UTFPR: https://www.utfpr.edu.br/cursos/estudenautfpr/sisu/edicoes/sisu-2026-1/estatisticas/maiores_menores_notas.pdf/@@download/file
#          ("Maiores e menores notas, 1ª chamada (Chamada Regular)", SISU 2026-1: a menor nota é o corte)
# O curso só ganha corte quando casa com uma oferta que já existe (com os pesos do SISU 2023).
import json, os, re, sys, unicodedata

DESTINO = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'sisu', 'dados.json')
ORDEM = ['ampla', 'LB_EP', 'LB_PPI', 'LB_Q', 'LB_PCD', 'LI_EP', 'LI_PPI', 'LI_Q', 'LI_PCD']
COTAS = set(ORDEM[1:])

def chave(t):
    t = ''.join(c for c in unicodedata.normalize('NFD', t.upper()) if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^A-Z0-9]', '', t)  # sem espaços: o PDF às vezes quebra palavras ("COMPUTAÇÃ O")

def nota(t):
    return float(t.replace(',', '.'))

# ---------- leitores: devolvem [(codigo_curso|None, campus|None, nome|None, turno, modalidade, corte)] ----------

def ler_ufc(arquivo):
    # Quando o nome da faculdade é longo, o PDF quebra a linha: o código do curso vai para a linha de baixo.
    linha = re.compile(r'^\s+(?:(\d{4,8})\s)?.*?\s(Integral|Matutino|Vespertino|Noturno|Diurno)\s+(AC|L[BI]_[A-Z]+)\s+(\d{3},\d{2})\s*$')
    linhas = open(arquivo, encoding='utf-8').read().split('\n')
    out = []
    for i, l in enumerate(linhas):
        m = linha.match(l)
        if not m:
            continue
        codigo = m.group(1)
        if not codigo and i + 1 < len(linhas):
            abaixo = re.match(r'^\s+(\d{4,8})\s', linhas[i + 1])
            codigo = abaixo.group(1) if abaixo else None
        if codigo:
            mod = 'ampla' if m.group(3) == 'AC' else m.group(3)
            out.append((codigo, None, None, m.group(2), mod, nota(m.group(4))))
    return out, 'SISU 2025, chamada regular (UFC)'

def ler_utfpr(arquivo):
    turnos = r'(Manhã|Tarde|Noite|Diurno \(M/T\)|Integral(?: \(T/N\))?)'
    linha = re.compile(r'^(\S.*?)\s{2,}' + turnos + r'\s+(\S+)\s+(AC|L[BI]_[A-Z]+)\s+(\d{3},\d{1,2})\s+(\d{3},\d{1,2})\s*$')
    campus, out = None, []
    for l in open(arquivo, encoding='utf-8'):
        c = re.match(r'^\s+CAMPUS\s+(.+?)\s*$', l)
        if c:
            campus = c.group(1)
            continue
        m = linha.match(l)
        if m and campus:
            mod = 'ampla' if m.group(4) == 'AC' else m.group(4)
            out.append((None, campus, m.group(1), m.group(2), mod, nota(m.group(6))))  # menor nota = corte
    return out, 'SISU 2026, chamada regular (UTFPR)'

LEITORES = {'ufc': ('UFC', ler_ufc), 'utfpr': ('UTFPR', ler_utfpr)}
TURNO = {'Manhã': 'Matutino', 'Tarde': 'Vespertino', 'Noite': 'Noturno', 'Diurno (M/T)': 'Integral', 'Integral (T/N)': 'Integral'}

def casar(ofertas, codigo, campus, nome, turno):
    if codigo:
        achadas = [o for o in ofertas if o['id'].split('-')[2] == codigo]
    else:
        achadas = [o for o in ofertas if chave(o['campus']) == chave(campus) and
                   chave(re.sub(r'\s*\((Licenciatura|Tecnológico|Bacharelado)\)$', '', o['nome_curso'])) == chave(nome)]
    if len(achadas) > 1:
        achadas = [o for o in achadas if o['turno'] == TURNO.get(turno, turno)]
    return achadas[0] if len(achadas) == 1 else None

def main(qual, arquivo):
    sigla, ler = LEITORES[qual]
    linhas, referencia = ler(arquivo)
    if len(linhas) < 30:
        raise SystemExit(f'Só {len(linhas)} linhas lidas: o PDF mudou de formato?')
    dados = json.load(open(DESTINO, encoding='utf-8'))
    ofertas = [o for o in dados['ofertas'] if o['ies'] == sigla]
    cortes, sem_par, conflito = {}, set(), set()
    for codigo, campus, nome, turno, mod, corte in linhas:
        if mod != 'ampla' and mod not in COTAS:
            continue
        o = casar(ofertas, codigo, campus, nome, turno)
        if not o:
            sem_par.add(codigo or f'{campus} / {nome} / {turno}')
            continue
        anterior = cortes.setdefault(o['id'], {}).get(mod)
        if anterior is not None and anterior != corte:
            conflito.add(o['id'])  # duas linhas do PDF caíram no mesmo curso: não dá para saber qual é
        cortes[o['id']][mod] = corte
    for oid in conflito:
        cortes.pop(oid, None)
    for o in ofertas:
        if o['id'] in cortes:
            c = cortes[o['id']]
            o['cortes'] = {m: c[m] for m in ORDEM if m in c}
            o['modalidades'] = [m for m in ORDEM if m in c]
            o['corte_ref'] = referencia
    with open(DESTINO, 'w', encoding='utf-8') as fh:
        json.dump(dados, fh, ensure_ascii=False, separators=(',', ':'))
    print(f'{sigla}: {len(cortes)} de {len(ofertas)} cursos do simulador ganharam nota de corte ({referencia}). '
          f'{len(sem_par)} cursos do PDF não estão no simulador (fora dos 33 ou sem pesos de 2023). '
          f'{len(conflito)} ficaram sem corte por ambiguidade: {sorted(conflito)}')

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
