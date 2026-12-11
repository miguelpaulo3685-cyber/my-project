#!/usr/bin/env python3
# Gera as aulas de Humanas no padrão das aulas do site (aulas/<id>.html + aulas/<id>.js)
# e o teste de cada módulo (trilhas/teste-<id>.js) a partir do conteúdo em ferramentas-aulas/conteudo_*.py.
# Uso: python3 -I ferramentas-aulas/gerar-aulas.py historia
# Cada aula tem: abertura, uma parte interativa (linha do tempo, "toque em cada parte" ou
# "mito ou verdade"), um filminho de causa e consequência, o texto, "Onde o ENEM pega",
# um teste rápido de 2 questões e o botão de treinar. As peças interativas ficam em aulas/base.js.
import glob, html, importlib.util, json, os, sys

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')


def attr(t):
    return html.escape(t, quote=True)


def cena_html(c):
    if c['tipo'] == 'tempo':
        return f'''<section class="au-cena" aria-label="{attr(c['titulo'])}">
  <div class="au-loja">{c['titulo']} <small>arraste para avançar no tempo</small></div>
  <div class="au-painel">
    <div class="au-his-ano"><span id="au-ano">{c['itens'][0][0]}</span><small id="au-titulo"></small></div>
    <div class="au-his-faixa" id="au-faixa" role="img"></div>
    <div class="au-controle"><label for="au-tempo">Ano</label><input id="au-tempo" type="range" min="0" max="{len(c['itens']) - 1}" value="0"><output id="au-o-tempo"></output></div>
    <div class="au-recado" id="au-recado" aria-live="polite"></div>
  </div>
</section>'''
    if c['tipo'] == 'partes':
        return f'''<section class="au-cena" aria-label="{attr(c['titulo'])}">
  <div class="au-loja">{c['titulo']} <small>toque em cada um</small></div>
  <div class="au-painel">
    <div class="au-his-partes" id="au-partes" role="group" aria-label="{attr(c['titulo'])}"></div>
    <div class="au-recado" id="au-recado" aria-live="polite"></div>
  </div>
</section>'''
    if c['tipo'] == 'mito':
        return f'''<section class="au-cena" aria-label="{attr(c['titulo'])}">
  <div class="au-loja">{c['titulo']} <small>toque na sua resposta em cada frase</small></div>
  <div class="au-painel">
    <div class="au-his-mito" id="au-frases"></div>
    <div class="au-recado" id="au-recado" aria-live="polite"></div>
  </div>
</section>'''
    raise ValueError(c['tipo'])


def aula_html(a, materia, modulo):
    blocos = []
    for i, (titulo, paragrafos) in enumerate(a['blocos']):
        corpo = '\n'.join(f'  <p>{p}</p>' for p in paragrafos)
        filme = ''
        if i == a['filme']['no_bloco']:
            filme = f'\n  <div class="au-filme" data-filme="cadeia" aria-label="{attr(a["filme"]["rotulo"])}"></div>'
        blocos.append(f'<section class="au-bloco">\n  <h2>{titulo}</h2>\n{corpo}{filme}\n</section>')
    perguntas = []
    for enun, alts, certa, porque in a['perguntas']:
        botoes = '\n'.join(f'    <button type="button" class="au-alt">{x}</button>' for x in alts)
        perguntas.append(f'''  <div class="au-pergunta" data-certa="{certa}" data-porque="{attr(porque)}">
    <p>{enun}</p>
{botoes}
    <div class="au-retorno" aria-live="polite"></div>
  </div>''')
    nota = f'\n  <p class="au-nota">{a["nota"]}</p>' if a.get('nota') else ''
    pegadinhas = '\n'.join(f'    <li>{p}</li>' for p in a['enem'])
    return f'''<header>
  <div class="au-trilha">{materia} · Módulo {modulo['numero']} · {modulo['nome']}</div>
  <h1>{a['titulo']}</h1>
  <p class="au-abre">{a['abre']}</p>
</header>

{cena_html(a['cena'])}

''' + '\n\n'.join(blocos) + f'''

<section class="au-bloco">
  <h2>Onde o ENEM pega</h2>
  <ul class="au-pegadinhas">
{pegadinhas}
  </ul>
</section>

<section class="au-bloco">
  <h2>Teste rápido</h2>
''' + '\n'.join(perguntas) + f'''
</section>

<section class="au-bloco">
  <p class="au-fim">
    <button type="button" class="au-seguir" data-concluir="{a['id']}">✓ Terminei a aula</button>
    <button type="button" class="au-seguir au-seguir-leve" data-treinar="{a.get('treinar', 'humanas')}">{a.get('treinar_texto') or f"Treinar questões de {a.get('treinar_nome', 'Ciências Humanas')} →"}</button>
  </p>{nota}
</section>
'''


def aula_js(a):
    c = a['cena']
    funcao = {'tempo': 'linhaDoTempo', 'partes': 'partes', 'mito': 'mitoVerdade'}[c['tipo']]
    dados = json.dumps(c['itens'], ensure_ascii=False, indent=None)
    passos = json.dumps(a['filme']['passos'], ensure_ascii=False)
    fecho = json.dumps(a['filme'].get('fecho', ''), ensure_ascii=False)
    return f'''// Gerado por ferramentas-aulas/gerar-aulas.py a partir de ferramentas-aulas/conteudo_*.py. Edite lá.
aulasMM.aulas['{a['id']}'] = raiz => {{
  aulasMM.{funcao}(raiz, {dados});
  const paradas = [...raiz.querySelectorAll('[data-filme]')].map(el => aulasMM.filmeCadeia(el, {passos}, {fecho}));
  return () => paradas.forEach(p => p());
}};
'''


def teste_js(modulo, nome_materia):
    q = json.dumps(modulo['teste'], ensure_ascii=False, indent=1)
    return f'''// Teste do módulo {modulo['id']} ({nome_materia}: {modulo['nome']}): [enunciado, alternativas, índice da certa, explicação].
// Gerado por ferramentas-aulas/gerar-aulas.py. Baixado só quando o aluno começa o teste.
window.TESTES_MM = window.TESTES_MM || {{}};
window.TESTES_MM['{modulo['id']}'] = {q};
'''


def conferir(modulo):
    assert len(modulo['teste']) == 10, f"{modulo['id']}: o teste precisa de 10 questões"
    for enun, alts, certa, porque in modulo['teste']:
        assert enun and len(alts) >= 3 and 0 <= certa < len(alts) and porque, enun
    for a in modulo['aulas']:
        if a.get('existente'):  # aula feita à mão que já está em aulas/: só entra no índice
            assert os.path.exists(os.path.join(RAIZ, 'aulas', f"{a['id']}.js")), a['id']
            continue
        for enun, alts, certa, porque in a['perguntas']:
            assert 0 <= certa < len(alts), a['id']
        assert 0 <= a['filme']['no_bloco'] < len(a['blocos']), a['id']
        assert 2 <= len(a['filme']['passos']) <= 4, a['id']
        if a['cena']['tipo'] == 'mito':
            assert all(isinstance(x[1], bool) for x in a['cena']['itens']), a['id']


def main(qual):
    # O conteúdo pode estar dividido em vários arquivos: conteudo_<materia>_*.py, cada um com MATERIA e MODULOS.
    pasta = os.path.dirname(os.path.abspath(__file__))
    modulos, materia = [], None
    for nome in sorted(glob.glob(os.path.join(pasta, f'conteudo_{qual}*.py'))):
        spec = importlib.util.spec_from_file_location(os.path.basename(nome)[:-3], nome)
        parte = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(parte)
        materia = parte.MATERIA
        chave, icone = getattr(parte, 'CHAVE', None), getattr(parte, 'ICONE', None)
        treinar = getattr(parte, 'TREINAR', None)  # (área do treino, nome) para a matéria toda
        treinar_texto = getattr(parte, 'TREINAR_TEXTO', None)  # texto do botão, quando não é "Treinar questões de ..."
        for mod in parte.MODULOS:
            for aula in mod['aulas']:
                if treinar:
                    aula.setdefault('treinar', treinar[0]); aula.setdefault('treinar_nome', treinar[1])
                if treinar_texto:
                    aula.setdefault('treinar_texto', treinar_texto)
        modulos += parte.MODULOS
    m = type('Conteudo', (), {'MATERIA': materia, 'MODULOS': sorted(modulos, key=lambda x: x['numero'])})
    feitas = []
    for modulo in m.MODULOS:
        conferir(modulo)
        for a in modulo['aulas']:
            if a.get('existente'):
                continue
            js = os.path.join(RAIZ, 'aulas', f"{a['id']}.js")
            if os.path.exists(js) and 'Gerado por ferramentas-aulas' not in open(js, encoding='utf-8').read():
                raise SystemExit(f"{a['id']}: já existe uma aula feita à mão com esse nome. Escolha outro id.")
        for a in modulo['aulas']:
            if a.get('existente'):
                continue
            with open(os.path.join(RAIZ, 'aulas', f"{a['id']}.html"), 'w', encoding='utf-8') as f:
                f.write(aula_html(a, m.MATERIA, modulo))
            with open(os.path.join(RAIZ, 'aulas', f"{a['id']}.js"), 'w', encoding='utf-8') as f:
                f.write(aula_js(a))
            feitas.append(a['id'])
        with open(os.path.join(RAIZ, 'trilhas', f"teste-{modulo['id']}.js"), 'w', encoding='utf-8') as f:
            f.write(teste_js(modulo, m.MATERIA))
    print(f'{len(feitas)} aulas e {len(m.MODULOS)} testes gerados: {", ".join(feitas)}')
    if chave:
        atualizar_indice(chave, materia, icone, m.MODULOS)


def js_texto(t):
    return "'" + t.replace('\\', '\\\\').replace("'", "\\'") + "'"


# Escreve a matéria no trilhas/indice.js (entre marcadores) e põe as aulas na lista de prontas.
def atualizar_indice(chave, nome, icone, modulos):
    caminho = os.path.join(RAIZ, 'trilhas', 'indice.js')
    s = open(caminho, encoding='utf-8').read()
    linhas = [f"    // <gerado:{chave}> (ferramentas-aulas/gerar-aulas.py: não edite à mão)",
              f"    {chave}: {{ nome: {js_texto(nome)}, icone: {js_texto(icone)}, modulos: ["]
    for i, mod in enumerate(modulos):
        aulas = ', '.join(f"[{js_texto(a['id'])}, {js_texto(a['titulo'])}, {js_texto(a['icone'])}]" for a in mod['aulas'])
        fim = ',' if i < len(modulos) - 1 else ''
        linhas.append(f"      {{ id: {js_texto(mod['id'])}, nome: {js_texto(mod['nome'])}, sobre: {js_texto(mod['sobre'])}, teste: true, aulas: [{aulas}] }}{fim}")
    linhas += ["    ] },", f"    // </gerado:{chave}>"]
    bloco = '\n'.join(linhas)
    ini, fim = f'    // <gerado:{chave}>', f'    // </gerado:{chave}>'
    if ini in s:
        a, b = s.index(ini), s.index(fim) + len(fim)
        s = s[:a] + bloco + s[b:]
    else:
        # antes do fechamento de "materias"
        pos = s.rindex('  }\n};')
        anterior = s[:pos].rstrip()
        if not anterior.endswith(','):
            anterior += ','
        s = anterior + '\n' + bloco + '\n' + s[pos:]
    ini_p = s.index('prontas: [') + len('prontas: [')
    fim_p = s.index(']', ini_p)
    prontas = s[ini_p:fim_p]
    novos = [a['id'] for mod in modulos for a in mod['aulas'] if f"'{a['id']}'" not in prontas]
    if novos:
        prontas = prontas.rstrip() + ',\n    ' + ', '.join(f"'{x}'" for x in novos)
        s = s[:ini_p] + prontas + s[fim_p:]
    open(caminho, 'w', encoding='utf-8').write(s)
    print(f'índice das trilhas atualizado: {nome} ({len(modulos)} módulos)')


if __name__ == '__main__':
    main(sys.argv[1])
