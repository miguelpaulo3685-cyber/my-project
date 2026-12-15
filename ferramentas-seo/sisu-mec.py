#!/usr/bin/env python3
# Monta sisu/dados.json a partir das planilhas públicas do Portal Sisu (sisu.mec.gov.br → Relatórios):
#   notas de corte, vagas e inscritos do ano principal + notas de corte do ano anterior (tendência)
#   + pesos e notas mínimas da planilha "Vagas ofertadas" (o ano mais novo que existir).
# Só números por curso e modalidade; nenhuma lista de aprovados ou nome de candidato entra aqui.
# Uso: python3 -I ferramentas-seo/sisu-mec.py CORTES_2026.xlsx CORTES_2025.xlsx VAGAS_OFERTADAS_2025.xlsx [dados_antigos.json]
# (dados_antigos.json: pesos do SISU 2023 para os cursos que não aparecem na planilha de vagas.)
import importlib.util, json, os, re, sys
import openpyxl

AQUI = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('gerar_sisu', os.path.join(AQUI, 'gerar-sisu.py'))
gerar = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gerar)
curso_do_site, titulo, sem_acento = gerar.curso_do_site, gerar.titulo, gerar.sem_acento


def linhas(arquivo):
    wb = openpyxl.load_workbook(arquivo, read_only=True)
    aba = next(w for w in wb.worksheets if not sem_acento(w.title).startswith('DICIONARIO'))
    it = aba.iter_rows(values_only=True)
    cab = [str(c).strip() for c in next(it)]
    for r in it:
        yield dict(zip(cab, r))


def chave(r):
    return (int(r['CO_IES']), int(r['CO_IES_CURSO']), str(r['DS_TURNO']).strip())


def num(v):
    try:
        return round(float(v), 2)
    except (TypeError, ValueError):
        return 0


def tipo(r):
    org = sem_acento(str(r['DS_ORGANIZACAO_ACADEMICA']))
    if 'INSTITUTO' in org or 'CENTRO FEDERAL' in org:
        return 'instituto'
    return 'universidade' if 'UNIVERSIDADE' in org else 'faculdade'


def ano_do_arquivo(arquivo, padrao):
    m = re.search(r'(20\d\d)', os.path.basename(arquivo))
    return m.group(1) if m else padrao


def pesos_de_reserva(arquivo):
    if not arquivo or not os.path.exists(arquivo):
        return {}
    reserva = {}
    for o in json.load(open(arquivo, encoding='utf-8'))['ofertas']:
        partes = o['id'].split('-')
        if len(partes) >= 4 and partes[2].isdigit():
            reserva[(o['ies'], int(partes[2]), sem_acento(o['turno']).lower())] = (o['pesos'], o.get('minimos'))
    return reserva


def main(cortes_novo, cortes_antigo, vagas, reserva_json=None):
    ano, ano_antigo, ano_pesos = ano_do_arquivo(cortes_novo, '2026'), ano_do_arquivo(cortes_antigo, '2025'), ano_do_arquivo(vagas, '2025')

    pesos = {}
    for r in linhas(vagas):
        k = chave(r)
        if k in pesos:
            continue
        p = [num(r[c]) for c in ('PESO_REDACAO', 'PESO_LINGUAGENS', 'PESO_CIENCIAS_HUMANAS', 'PESO_CIENCIAS_NATUREZA', 'PESO_MATEMATICA')]
        mins = [num(r[c]) for c in ('NOTA_MINIMA_REDACAO', 'NOTA_MINIMA_LINGUAGENS', 'NOTA_MINIMA_CIENCIAS_HUMANAS', 'NOTA_MINIMA_CIENCIAS_NATUREZA', 'NOTA_MINIMA_MATEMATICA', 'NU_MEDIA_MINIMA_ENEM')]
        mins = [m if m >= 1 else 0 for m in mins]
        pesos[k] = (p if any(p) else [1, 1, 1, 1, 1], mins if any(mins) else None)

    reserva = pesos_de_reserva(reserva_json)

    def codigo(r, mods, codigos):
        tp, cod = str(r['TP_MOD_CONCORRENCIA']).strip(), str(r['TIPO_CONCORRENCIA']).strip()
        desc = ' '.join(str(r['DS_MOD_CONCORRENCIA'] or '').split())
        if tp == 'A' or cod == 'AC':
            mods['ampla'] = 'Ampla concorrência'
            return 'ampla'
        if tp == 'L':
            mods.setdefault(cod, desc)
            return cod
        # Ações afirmativas próprias de cada faculdade (V1, V2... significam coisas diferentes em cada uma).
        if desc not in codigos:
            codigos[desc] = f'p{len(codigos) + 1}'
        mods[codigos[desc]] = desc
        return codigos[desc]

    mods, codigos = {}, {}
    antigos = {}
    for r in linhas(cortes_antigo):
        corte = num(r['NU_NOTACORTE'])
        if corte > 0:
            antigos[(chave(r), codigo(r, {}, codigos))] = corte

    ofertas = {}
    for r in linhas(cortes_novo):
        k = chave(r)
        o = ofertas.get(k)
        if o is None:
            p = pesos.get(k)
            ref = None
            if not p:
                p = reserva.get((str(r['SG_IES']).strip(), k[1], sem_acento(k[2]).lower()))
                ref = 'SISU 2023' if p else 'sem pesos publicados'
            nome = re.sub(r'^Abi\b', 'ABI', titulo(str(r['NO_CURSO'])))
            grau = str(r['DS_GRAU']).strip()
            o = ofertas[k] = {
                'id': f"{str(r['SG_IES']).strip().lower()}-{k[1]}-{sem_acento(k[2]).lower()}",
                'uf': str(r['SG_UF_CAMPUS']).strip(),
                'ies': str(r['SG_IES']).strip(),
                'nome_ies': titulo(str(r['NO_IES'])),
                'campus': titulo(str(r['NO_MUNICIPIO_CAMPUS'] or r['NO_CAMPUS'])),
                '_campus_completo': titulo(str(r['NO_CAMPUS'] or '')),
                'curso': curso_do_site(str(r['NO_CURSO'])),
                'tipo': tipo(r),
                'estadual': 'ESTADUAL' in sem_acento(str(r['DS_CATEGORIA_ADM'])) or None,
                'nome_curso': nome + (f' ({grau})' if grau in ('Licenciatura', 'Tecnológico') else ''),
                'turno': k[2],
                'pesos': p[0] if p else [1, 1, 1, 1, 1],
                'minimos': p[1] if p else None,
                'pesos_ref': ref,
                'modalidades': [], 'cortes': {}, 'vagas': {}, 'inscritos': {}, 'antes': {}
            }
        cod = codigo(r, mods, codigos)
        if cod not in o['modalidades']:
            o['modalidades'].append(cod)
        vagas_mod = int(num(r['QT_VAGAS_CONCORRENCIA']))
        if vagas_mod:
            o['vagas'][cod] = o['vagas'].get(cod, 0) + vagas_mod
        insc = int(num(r['QT_INSCRICAO']))
        if insc:
            o['inscritos'][cod] = o['inscritos'].get(cod, 0) + insc
        corte = num(r['NU_NOTACORTE'])
        if corte > 0:
            o['cortes'][cod] = corte
        antes = antigos.get((k, cod))
        if antes:
            o['antes'][cod] = antes
        bonus = num(r['NU_PERCENTUAL_BONUS'])
        if bonus:
            o['bonus'] = max(o.get('bonus', 0), bonus)

    lista = sorted(ofertas.values(), key=lambda o: (o['uf'], o['ies'], o['nome_curso'], o['campus'], o['turno']))
    nomes_ies = {o['ies']: o['nome_ies'] for o in lista}
    # Dois cursos com o mesmo nome, campus e turno (códigos diferentes): o nome do campus ou o código desempata.
    grupos = {}
    for o in lista:
        grupos.setdefault((o['ies'], o['nome_curso'], o['campus'], o['turno']), []).append(o)
    for g in grupos.values():
        completos = [o['_campus_completo'] for o in g]
        for o in g if len(g) > 1 else []:
            unico = o['_campus_completo'] and completos.count(o['_campus_completo']) == 1
            o['campus'] = f"{o['campus']} – {o['_campus_completo']}" if unico else f"{o['campus']}, código {o['id'].split('-')[1]}"
    for o in lista:
        del o['_campus_completo']
    usados = {}
    for o in lista:
        o['modalidades'].sort(key=lambda c: (c != 'ampla', c))
        base = o['id']
        usados[base] = usados.get(base, 0) + 1
        if usados[base] > 1:
            o['id'] = f'{base}-{usados[base]}'
        for campo in ('estadual', 'pesos_ref', 'minimos'):
            if o[campo] is None:
                del o[campo]
        # Compacto: m = [[modalidade, corte, corte do ano anterior, vagas, inscritos], ...]; o sisu.js expande.
        o['m'] = [[c, o['cortes'].get(c, 0), o['antes'].get(c, 0), o['vagas'].get(c, 0), o['inscritos'].get(c, 0)] for c in o['modalidades']]
        for campo in ('modalidades', 'cortes', 'antes', 'vagas', 'inscritos', 'nome_ies'):
            del o[campo]
    dados = {
        'referencia': f'SISU {ano}',
        'ano': int(ano),
        'ano_anterior': int(ano_antigo),
        'fonte': f'Portal Sisu (MEC): notas de corte, vagas e inscritos do SISU {ano} (chamada regular) e do SISU {ano_antigo}; '
                 f'pesos e notas mínimas do SISU {ano_pesos}.',
        'pesos_ano': int(ano_pesos),
        'exemplo': False,
        'modalidades': mods,
        'ies': nomes_ies,
        'ofertas': lista,
    }
    destino = os.path.join(AQUI, '..', 'sisu', 'dados.json')
    with open(destino, 'w', encoding='utf-8') as fh:
        json.dump(dados, fh, ensure_ascii=False, separators=(',', ':'))
    com_corte = sum(1 for o in lista if any(x[1] for x in o['m']))
    sem_peso = sum(1 for o in lista if o.get('pesos_ref') == 'sem pesos publicados')
    de_2023 = sum(1 for o in lista if o.get('pesos_ref') == 'SISU 2023')
    print(f"{len(lista)} ofertas de {len({o['ies'] for o in lista})} instituições; {com_corte} com nota de corte; "
          f"pesos de {ano_pesos}, {de_2023} com pesos de 2023 e {sem_peso} sem pesos (peso 1); {os.path.getsize(destino) // 1024} KB.")


if __name__ == '__main__':
    main(*sys.argv[1:5])
