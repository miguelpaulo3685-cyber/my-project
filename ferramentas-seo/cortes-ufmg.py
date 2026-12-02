#!/usr/bin/env python3
# Notas de corte da UFMG no simulador do SISU (sisu/dados.json).
# Fonte: "Pontuações mínimas e máximas (Chamada Regular)" do SISU/UFMG 2026,
# https://www.ufmg.br/sisu/wp-content/uploads/2026/02/Notas-maximas-e-minimas.pdf
# A nota MÍNIMA de cada curso e modalidade na chamada regular é a nota de corte.
# Uso (depois de gerar-sisu.py):
#   pdftotext -layout Notas-maximas-e-minimas.pdf ufmg.txt
#   python3 -I ferramentas-seo/cortes-ufmg.py ufmg.txt
# Troca os cursos da UFMG de dados.json pelos da lista de 2026 (todos, não só os 33).
# Pesos: a UFMG usou peso 1 em todas as notas nos 90 cursos do SISU 2023 (dados do MEC).
import json, os, re, sys, unicodedata

REFERENCIA = 'SISU 2026, chamada regular (UFMG)'
MONTES_CLAROS = {'AGRONOMIA', 'ENGENHARIA AGRICOLA E AMBIENTAL', 'ENGENHARIA DE ALIMENTOS', 'ENGENHARIA FLORESTAL',
                 'ZOOTECNIA', 'CIENCIAS DA NATUREZA E MATEMATICA'}
NOMES_CORTADOS = {  # o PDF corta nomes longos na coluna
    'CIÊNCIA DA COMPUTAÇÃO E SISTEMAS DE': 'Ciência da Computação e Sistemas de Informação',
    'CONSERVAÇÃO E RESTAURAÇÃO DE BENS': 'Conservação e Restauração de Bens Culturais Móveis',
    'ENG. METALÚRGICA E ENG. DE MATERIAIS': 'Engenharia Metalúrgica e Engenharia de Materiais',
}
# Curso do site (Rumo ao curso), quando existe.
CURSO_DO_SITE = {
    'MEDICINA': 'medicina', 'ODONTOLOGIA': 'odontologia', 'MEDICINA VETERINARIA': 'veterinaria', 'DIREITO': 'direito',
    'PSICOLOGIA': 'psicologia', 'ENGENHARIA DE COMPUTACAO': 'eng-computacao',
    'CIENCIA DA COMPUTACAO E SISTEMAS DE': 'computacao', 'ENGENHARIA CIVIL': 'eng-civil',
    'ENGENHARIA MECANICA': 'eng-mecanica', 'ENGENHARIA ELETRICA': 'eng-eletrica', 'ENGENHARIA DE PRODUCAO': 'eng-producao',
    'ARQUITETURA E URBANISMO': 'arquitetura', 'FISIOTERAPIA': 'fisioterapia', 'ENFERMAGEM': 'enfermagem',
    'NUTRICAO': 'nutricao', 'FARMACIA': 'farmacia', 'CIENCIAS ECONOMICAS': 'economia', 'JORNALISMO': 'jornalismo',
    'PUBLICIDADE E PROPAGANDA': 'publicidade', 'ADMINISTRACAO': 'administracao', 'ADMINISTRACAO (MONTES CLAROS)': 'administracao',
    'CIENCIAS CONTABEIS': 'contabeis', 'CIENCIAS BIOLOGICAS': 'biologia', 'AGRONOMIA': 'agronomia',
    'EDUCACAO FISICA (BACHARELADO)': 'educacao-fisica', 'EDUCACAO FISICA (LICENCIATURA)': 'educacao-fisica',
    'HISTORIA': 'historia', 'QUIMICA': 'quimica', 'LETRAS (BACHARELADO)': 'letras', 'LETRAS (LICENCIATURA)': 'letras',
    'FISICA': 'fisica', 'MATEMATICA': 'matematica', 'GEOGRAFIA': 'geografia', 'PEDAGOGIA': 'pedagogia',
}
# Modalidades da Lei de Cotas (códigos do SISU), em linguagem simples, fiel à legenda do PDF.
MODALIDADES = {
    'LB_PPI': 'Escola pública, renda até 1 salário mínimo por pessoa, pretos, pardos ou indígenas',
    'LB_Q': 'Escola pública, renda até 1 salário mínimo por pessoa, quilombolas',
    'LB_PCD': 'Escola pública, renda até 1 salário mínimo por pessoa, pessoas com deficiência',
    'LB_EP': 'Escola pública, renda até 1 salário mínimo por pessoa',
    'LI_PPI': 'Escola pública, qualquer renda, pretos, pardos ou indígenas',
    'LI_Q': 'Escola pública, qualquer renda, quilombolas',
    'LI_PCD': 'Escola pública, qualquer renda, pessoas com deficiência',
    'LI_EP': 'Escola pública, qualquer renda',
}
ORDEM = ['ampla', 'LB_EP', 'LB_PPI', 'LB_Q', 'LB_PCD', 'LI_EP', 'LI_PPI', 'LI_Q', 'LI_PCD']
LINHA = re.compile(r'^\s{1,4}(\S.*?)\s{2,}(Matutino|Vespertino|Noturno|Diurno|Integral)\s+(\S+)\s+(\d{3},\d{2})\s+(\d{3},\d{2})\s*$')

def sem_acento(t):
    return ''.join(c for c in unicodedata.normalize('NFD', t.upper()) if unicodedata.category(c) != 'Mn').strip()

def titulo(t):
    pequenas = {'de', 'da', 'do', 'das', 'dos', 'e', 'em'}
    return ' '.join(p if i and p in pequenas else p[:1].upper() + p[1:] for i, p in enumerate(t.lower().split()))

def ler(arquivo):
    cursos = {}
    for l in open(arquivo, encoding='utf-8'):
        m = LINHA.match(l)
        if not m:
            continue
        nome, turno, mod, minimo = m.group(1).strip(), m.group(2), m.group(3), float(m.group(4).replace(',', '.'))
        mod = 'ampla' if mod == 'Ampla' else mod
        if mod != 'ampla' and mod not in MODALIDADES:
            raise SystemExit(f'Modalidade desconhecida no PDF: {mod}')
        cursos.setdefault((nome, turno), {})[mod] = minimo
    return cursos

def main(arquivo):
    cursos = ler(arquivo)
    if len(cursos) < 50:
        raise SystemExit(f'Só {len(cursos)} cursos lidos: o PDF mudou de formato?')
    destino = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'sisu', 'dados.json')
    dados = json.load(open(destino, encoding='utf-8'))
    ofertas = [o for o in dados['ofertas'] if o['ies'] != 'UFMG']
    for (nome, turno), cortes in sorted(cursos.items()):
        chave = sem_acento(nome)
        campus = 'Montes Claros' if chave in MONTES_CLAROS or '(MONTES CLAROS)' in chave else 'Belo Horizonte'
        bonito = NOMES_CORTADOS.get(nome) or titulo(nome.replace(' (MONTES CLAROS)', ''))
        ofertas.append({
            'id': 'ufmg-' + re.sub(r'[^a-z0-9]+', '-', sem_acento(f'{nome} {turno}').lower()).strip('-'),
            'uf': 'MG', 'ies': 'UFMG', 'nome_ies': 'Universidade Federal de Minas Gerais',
            'campus': campus, 'curso': CURSO_DO_SITE.get(chave), 'nome_curso': bonito, 'turno': turno,
            'pesos': [1, 1, 1, 1, 1], 'minimos': None,
            'modalidades': [m for m in ORDEM if m in cortes],
            'cortes': {m: cortes[m] for m in ORDEM if m in cortes},
            'corte_ref': REFERENCIA,
        })
    dados['ofertas'] = sorted(ofertas, key=lambda o: (o['uf'], o['ies'], o['nome_curso'], o['campus'], o['turno']))
    for cod, desc in MODALIDADES.items():
        dados['modalidades'][cod] = desc
    with open(destino, 'w', encoding='utf-8') as fh:
        json.dump(dados, fh, ensure_ascii=False, separators=(',', ':'))
    print(f'UFMG: {len(cursos)} cursos com nota de corte ({REFERENCIA}).')

if __name__ == '__main__':
    main(sys.argv[1])
