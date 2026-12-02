#!/usr/bin/env python3
# Monta sisu/dados.json a partir do arquivo de dados abertos do SISU (MEC),
# "base_tratada_*_AAAA_E.csv". Guarda SÓ números por curso (pesos, notas mínimas,
# bônus e modalidades). Nomes de candidatos nunca saem daqui: o arquivo original
# não vai para o repositório (é público).
# Uso: python3 -I ferramentas-seo/gerar-sisu.py caminho/base_tratada_LE_2023_1.csv
import csv, json, re, sys, unicodedata, os

# Entram todas as instituições federais do arquivo: universidades federais, institutos federais,
# CEFETs e o Colégio Pedro II. Estaduais e municipais ficam de fora.
def tipo_da_ies(nome):
    n = sem_acento(nome)
    if re.search(r'INSTITUTO FEDERAL|CENTRO FEDERAL|COLEGIO PEDRO II', n):
        return 'instituto'
    if 'FEDERAL' in n or 'INTEGRACAO INTERNACIONAL DA LUSOFONIA' in n or 'INTEGRACAO LATINO' in n:
        return 'universidade'
    return None

def sem_acento(t):
    return ''.join(c for c in unicodedata.normalize('NFD', t.upper()) if unicodedata.category(c) != 'Mn').strip()

# Curso do site (Rumo ao curso) -> nomes do SISU que contam como ele.
CURSOS = {
    'medicina': ['MEDICINA'], 'odontologia': ['ODONTOLOGIA'], 'veterinaria': ['MEDICINA VETERINARIA'],
    'direito': ['DIREITO'], 'relacoes-internacionais': ['RELACOES INTERNACIONAIS'], 'psicologia': ['PSICOLOGIA'],
    'eng-computacao': ['ENGENHARIA DE COMPUTACAO'], 'computacao': ['CIENCIA DA COMPUTACAO'],
    'eng-civil': ['ENGENHARIA CIVIL'], 'eng-mecanica': ['ENGENHARIA MECANICA'], 'eng-eletrica': ['ENGENHARIA ELETRICA'],
    'eng-producao': ['ENGENHARIA DE PRODUCAO'], 'arquitetura': ['ARQUITETURA E URBANISMO'],
    'fisioterapia': ['FISIOTERAPIA'], 'enfermagem': ['ENFERMAGEM'], 'nutricao': ['NUTRICAO'], 'farmacia': ['FARMACIA'],
    'economia': ['CIENCIAS ECONOMICAS', 'ECONOMIA'], 'jornalismo': ['JORNALISMO', 'COMUNICACAO SOCIAL - JORNALISMO'],
    'publicidade': ['PUBLICIDADE E PROPAGANDA', 'COMUNICACAO SOCIAL - PUBLICIDADE E PROPAGANDA'],
    'administracao': ['ADMINISTRACAO'], 'sistemas': ['SISTEMAS DE INFORMACAO'], 'contabeis': ['CIENCIAS CONTABEIS'],
    'biologia': ['CIENCIAS BIOLOGICAS'], 'agronomia': ['AGRONOMIA', 'ENGENHARIA AGRONOMICA'],
    'educacao-fisica': ['EDUCACAO FISICA'], 'historia': ['HISTORIA'], 'quimica': ['QUIMICA'],
    'letras': None,  # qualquer curso que comece com LETRAS
    'fisica': ['FISICA'], 'matematica': ['MATEMATICA'], 'geografia': ['GEOGRAFIA'], 'pedagogia': ['PEDAGOGIA'],
}

def curso_do_site(nome):
    n = sem_acento(nome)
    if n.startswith('LETRAS'):
        return 'letras'
    for cid, nomes in CURSOS.items():
        if nomes and n in nomes:
            return cid
    return None

def numero(t):
    try:
        return round(float(t), 2) if t not in ('', None) else 0
    except ValueError:
        return 0

def minima(t):
    n = numero(t)
    return n if n >= 1 else 0  # 0,01 = só "não zerar", não é nota mínima de verdade

def titulo(t):
    pequenas = {'de', 'da', 'do', 'das', 'dos', 'e', 'em', 'a', 'o'}
    return ' '.join(p if i and p in pequenas else p.capitalize() for i, p in enumerate(t.strip().lower().split()))

def main(arquivo):
    m = re.search(r'_(\d{4})_(\d)\.csv$', arquivo)
    ano, edicao = (m.group(1), m.group(2)) if m else ('?', '?')
    ofertas, modalidades, codigo_mod = {}, {}, {}
    with open(arquivo, encoding='utf-8') as fh:
        for r in csv.DictReader(fh):
            sigla = r['SIGLA_IES'].strip()
            tipo = tipo_da_ies(r['NOME_IES'])
            if not tipo:
                continue
            cid = curso_do_site(r['NOME_CURSO'])  # None = curso fora dos 33 do Rumo ao curso (entra igual)
            chave = f"{sigla}-{r['CODIGO_CAMPUS']}-{r['CODIGO_CURSO']}-{r['TURNO']}"
            if chave not in ofertas:
                minimos = [minima(r[c]) for c in ['NOTA_MINIMA_R', 'NOTA_MINIMA_L', 'NOTA_MINIMA_CH', 'NOTA_MINIMA_CN', 'NOTA_MINIMA_M', 'MEDIA_MINIMA']]
                ofertas[chave] = {
                    'id': re.sub(r'[^a-z0-9-]', '', chave.lower().replace(' ', '-')),
                    'uf': r['UF_CAMPUS'].strip() or r['UF_IES'].strip(),
                    'ies': sigla,
                    'nome_ies': titulo(r['NOME_IES']),
                    'campus': titulo(r['MUNICIPIO_CAMPUS'] or r['NOME_CAMPUS']),
                    '_campus_completo': titulo(r['NOME_CAMPUS']),
                    'curso': cid,
                    'tipo': tipo,
                    'nome_curso': re.sub(r'^Abi\b', 'ABI', titulo(r['NOME_CURSO']))
                                  + (f" ({r['GRAU']})" if r['GRAU'] in ('Licenciatura', 'Tecnológico') else ''),
                    'turno': r['TURNO'].strip(),
                    'pesos': [numero(r[c]) for c in ['PESO_R', 'PESO_L', 'PESO_CH', 'PESO_CN', 'PESO_M']],
                    'minimos': minimos if any(minimos) else None,
                    'modalidades': [],
                    'cortes': {},
                }
            desc = ' '.join(r['MOD_CONCORRENCIA'].split())
            if r['TIPO_MOD_CONCORRENCIA'] == 'A' or desc.lower().startswith('ampla'):
                cod = 'ampla'
            else:
                if desc not in codigo_mod:
                    codigo_mod[desc] = f"m{len(codigo_mod) + 1}"
                cod = codigo_mod[desc]
            modalidades[cod] = 'Ampla concorrência' if cod == 'ampla' else desc
            o = ofertas[chave]
            if cod not in o['modalidades']:
                o['modalidades'].append(cod)
            bonus = numero(r['PERCENTUAL_BONUS'])
            if bonus:
                o['bonus'] = max(o.get('bonus', 0), bonus)
    lista = sorted(ofertas.values(), key=lambda o: (o['uf'], o['ies'], o['nome_curso'], o['campus'], o['turno']))
    # Dois cursos com o mesmo rótulo (mesma cidade e turno): se pesos e mínimas forem iguais, é o mesmo curso
    # com dois códigos no MEC e vira uma opção só; se não, o rótulo ganha o nome do campus ou o código.
    rotulo = lambda o: (o['ies'], o['nome_curso'], o['campus'], o['turno'])
    unicas, por_rotulo = [], {}
    for o in lista:
        completo = o.pop('_campus_completo')
        igual = por_rotulo.get(rotulo(o))
        if igual and igual['pesos'] == o['pesos'] and igual['minimos'] == o['minimos']:
            igual['modalidades'] += [m for m in o['modalidades'] if m not in igual['modalidades']]
            continue
        if igual:
            o['campus'] = completo if completo and completo != igual['campus'] else f"{o['campus']}, código {o['id'].split('-')[2]}"
        por_rotulo.setdefault(rotulo(o), o)
        unicas.append(o)
    lista = unicas
    for o in lista:
        o['modalidades'].sort(key=lambda c: (c != 'ampla', int(c[1:]) if c != 'ampla' else 0))
    usadas = {c for o in lista for c in o['modalidades']}
    dados = {
        'referencia': f'SISU {ano} ({edicao}ª edição)',
        'fonte': 'Dados abertos do SISU (MEC): pesos, notas mínimas e modalidades. As modalidades vêm da lista de espera e podem estar incompletas.',
        'exemplo': False,
        'modalidades': {c: d for c, d in modalidades.items() if c in usadas},
        'ofertas': lista,
    }
    destino = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'sisu', 'dados.json')
    with open(destino, 'w', encoding='utf-8') as fh:
        json.dump(dados, fh, ensure_ascii=False, separators=(',', ':'))
    por_tipo = {t: len({o['ies'] for o in lista if o['tipo'] == t}) for t in ('universidade', 'instituto')}
    print(f"{len(lista)} ofertas, {len(dados['modalidades'])} modalidades, {os.path.getsize(destino) // 1024} KB. "
          f"{por_tipo['universidade']} universidades federais e {por_tipo['instituto']} institutos federais/CEFETs/Pedro II.")

if __name__ == '__main__':
    main(sys.argv[1])
