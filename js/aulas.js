function irPara(tela) {
  ['treinar', 'aula', 'trilha', 'questao', 'resultado', 'simulado', 'prova', 'desafio', 'reels', 'explorar', 'comunidade', 'feed', 'perfil', 'config', 'mensagens', 'arena', 'redacao', 'rumo', 'mentoria'].forEach(t => {
    document.getElementById('tela-' + t).classList.toggle('escondido', t !== tela);
  });
  const treinando = ['treinar', 'aula', 'trilha', 'questao', 'resultado', 'desafio', 'rumo'].includes(tela);
  registrarUso(PARTE_DA_TELA[tela]);
  if (tela !== 'aula') fecharAula();
  document.getElementById('aba-treinar').classList.toggle('ativa', treinando && !['trilha', 'aula'].includes(tela));
  document.getElementById('aba-feed').classList.toggle('ativa', ['feed', 'comunidade'].includes(tela));
  document.getElementById('aba-reels').classList.toggle('ativa', tela === 'reels');
  document.getElementById('btn-perfil').classList.toggle('ativo', ['perfil', 'config'].includes(tela));
  document.getElementById('aba-arena').classList.toggle('ativa', tela === 'arena');
  document.getElementById('aba-config').classList.toggle('ativa', tela === 'config');
  document.getElementById('aba-perfil').classList.toggle('ativa', tela === 'perfil');
  document.getElementById('aba-redacao').classList.toggle('ativa', tela === 'redacao');
  if (tela === 'redacao') desenharRedacoes();
  if (['simulado', 'redacao'].includes(tela)) desenharRumoFio();
  if (tela !== 'arena') sairDaTelaArena();
  talvezAtualizarSino();
  if (tela !== 'mensagens') { pararConversa(); fecharFluxoMensagens(); }
  if (tela !== 'comunidade') { clearTimeout(slider.relogio); pararSlide(); }
  modoFoco(['questao', 'prova'].includes(tela));
  document.body.classList.toggle('vendo-reels', tela === 'reels');
  if (tela !== 'reels') pararReels();
  if (tela === 'reels') abrirReels();
  document.getElementById('aba-simulado').classList.toggle('ativa', tela === 'simulado' || tela === 'prova');
  document.getElementById('aba-trilhas').classList.toggle('ativa', ['trilha', 'aula'].includes(tela));
  document.getElementById('aba-conversa').classList.toggle('ativa', tela === 'mensagens');
  document.getElementById('aba-explorar').classList.toggle('ativa', ['explorar', 'reels'].includes(tela));
  if (tela === 'explorar') desenharExplorar();
  document.getElementById('aba-mentoria').classList.toggle('ativa', tela === 'mentoria');
  marcarMenuFixo();
  document.getElementById('btn-menu').classList.toggle('no-menu', treinando && !['trilha', 'aula'].includes(tela) || ['simulado', 'prova', 'arena', 'redacao', 'config'].includes(tela));
  if (tela !== 'prova') pararRelogioProva();
  if (tela === 'simulado') abrirSimulado();
  if (tela !== 'questao') pararCronometro();
  window.scrollTo(0, 0);
  if (tela === 'trilha') desenharTrilha();
  if (tela === 'mentoria') abrirTelaMentoria();
  if (tela === 'treinar') { desenharQuadrosTreinar(); desenharMentoriaNoTreinar(); desenharRumoFio(); desenharAreas(); desenharGuia(); desenharPulso(); }
  if (tela !== 'desafio') pararRelogioDesafio();
  if (tela === 'feed') { abaComunidade = 'feed'; desenharSubabas(); abrirFeed(); }
  if (tela === 'comunidade') mostrarComunidade();
  if (tela === 'treinar') carregarJunto();
  desenharChipSala();
}

const AULAS = [
  { id: 'cinematica', nome: 'Cinemática', materia: 'Física', icone: '🚗' },
  { id: 'piramide-etaria', nome: 'Pirâmide etária', materia: 'Geografia', icone: '👥' },
  { id: 'figuras-de-linguagem', nome: 'Figuras de linguagem', materia: 'Português', icone: '💬' }
];
let pararAula = null;
let aulaPedida = null;
const arquivosDasAulas = {};

const NOTA_PARA_PASSAR = 7;
const QUESTOES_POR_TESTE = 10;
let TRILHAS = null, PRONTAS = new Set();
function indiceTrilhas() {
  if (TRILHAS) return Promise.resolve();
  return arquivoDaAula('trilhas/indice.js').then(() => { TRILHAS = window.TRILHAS_MM.materias; PRONTAS = new Set(window.TRILHAS_MM.prontas); });
}
const TESTES_ANTIGOS = { mat1: 'm1', mat2: 'm3', mat4: 'm5' };
const CHAVE_TRILHA = 'mm_trilha';
let trilhaMateria = ler('mm_trilha_materia') || 'matematica';
let testeTrilha = null;

let trilhaConta = null, trilhaDeQuem = null, buscandoTrilha = null;
function trilhaLocal() {
  let t = null;
  try { t = JSON.parse(ler(CHAVE_TRILHA)); } catch (e) {}
  return { aulas: {}, testes: {}, ...(t || {}) };
}
function lerTrilha() {
  if (!usuarioLogado) return trilhaLocal();
  if (trilhaDeQuem !== usuarioLogado.id) carregarTrilhaConta();
  return trilhaConta || trilhaLocal();
}
async function carregarTrilhaConta() {
  if (!usuarioLogado || buscandoTrilha) return buscandoTrilha;
  const quem = usuarioLogado.id;
  trilhaDeQuem = quem;
  buscandoTrilha = (async () => {
    try {
      const local = trilhaLocal();
      const temLocal = Object.keys(local.aulas).length || Object.keys(local.testes).length;
      const d = temLocal ? await api('/api/trilha', { method: 'PUT', body: JSON.stringify(local) }) : await api('/api/trilha');
      if (temLocal) guardar(CHAVE_TRILHA, null);
      if (usuarioLogado && usuarioLogado.id === quem) {
        trilhaConta = d.progresso;
        if (!document.getElementById('tela-trilha').classList.contains('escondido')) desenharTrilha();
        if (!document.getElementById('tela-treinar').classList.contains('escondido')) desenharCartaoTrilha();
      }
    } catch (e) { trilhaDeQuem = null; }
    buscandoTrilha = null;
  })();
  return buscandoTrilha;
}
function salvarTrilha(t) {
  if (!usuarioLogado) return guardar(CHAVE_TRILHA, JSON.stringify(t));
  trilhaConta = t;
  api('/api/trilha', { method: 'PUT', body: JSON.stringify(t) }).then(d => { if (usuarioLogado) trilhaConta = d.progresso; })
    .catch(() => avisoSim('Não consegui salvar o progresso da trilha agora. Ele fica nesta tela até a próxima tentativa.'));
}
const aulaPronta = id => PRONTAS.has(id);
const passouModulo = (t, m) => (t.testes[m.id] || t.testes[TESTES_ANTIGOS[m.id]] || 0) >= NOTA_PARA_PASSAR;
const moduloAberto = (t, mods, k) => k === 0 || !!(usuarioLogado && usuarioLogado.admin) || passouModulo(t, mods[k - 1]) || !mods[k - 1].teste;
const temPendencia = (t, m) => m.aulas.some(([id]) => aulaPronta(id) && !t.aulas[id]) || (m.teste && !passouModulo(t, m));

function moduloAtual(t) {
  const mods = TRILHAS[trilhaMateria].modulos;
  let k = mods.findIndex((m, i) => moduloAberto(t, mods, i) && temPendencia(t, m));
  if (k < 0) k = mods.every(m => !temPendencia(t, m) && m.aulas.every(([id]) => aulaPronta(id))) ? mods.length - 1 : 0;
  return { m: mods[k], k };
}

function trocarMateriaTrilha(id) {
  trilhaMateria = id;
  moduloAbertoTrilha = null;
  guardar('mm_trilha_materia', id);
  testeTrilha = null;
  desenharCartaoTrilha();
  if (!document.getElementById('tela-trilha').classList.contains('escondido')) desenharTrilha();
}

function desenharCartaoTrilha() {
  const alvo = document.getElementById('trilha-cartao');
  if (!alvo) return;
  if (!TRILHAS) {
    if (!alvo.innerHTML) alvo.innerHTML = '<div class="tc-topo"><span class="tc-selo">O que cai no ENEM</span><b>Sua trilha de estudo</b><small>Carregando…</small></div>';
    indiceTrilhas().then(desenharCartaoTrilha).catch(() => { alvo.querySelector('small').textContent = 'Não consegui abrir a trilha agora. Confira a internet.'; });
    return;
  }
  if (!TRILHAS[trilhaMateria]) trilhaMateria = 'matematica';
  const t = lerTrilha(), { m, k } = moduloAtual(t);
  const feitas = m.aulas.filter(([id]) => t.aulas[id]).length;
  const proxima = m.aulas.find(([id]) => aulaPronta(id) && !t.aulas[id]);
  alvo.innerHTML = `<div class="tc-topo"><span class="tc-selo">O que cai no ENEM</span>
      <b>Sua trilha de estudo</b><small>Do básico ao nível ENEM, um módulo por vez. Com figura que você mexe e exemplo do dia a dia.</small></div>
    <div class="tc-materias" role="group" aria-label="Matéria">${Object.entries(TRILHAS).map(([id, tr]) => `<button type="button" aria-pressed="${id === trilhaMateria}" class="${id === trilhaMateria ? 'ativa' : ''}" onclick="trocarMateriaTrilha('${id}')">${icMateria(id)} ${tr.nome}</button>`).join('')}</div>
    <button class="tc-atual" onclick="irPara('trilha')">
      <span class="tc-num">${k + 1}</span>
      <span class="tc-info"><small>Módulo ${k + 1} de ${TRILHAS[trilhaMateria].modulos.length}</small><b>${escapar(m.nome)}</b>
        <span class="tc-barra"><i style="width:${Math.round(100 * feitas / m.aulas.length)}%"></i></span>
        <small>${feitas} de ${m.aulas.length} aulas${passouModulo(t, m) ? ' · teste feito ✓' : ''}</small></span>
      <span class="tc-ir">${proxima ? `Continuar:<b>${escapar(proxima[1])}</b>` : m.aulas.some(([id]) => aulaPronta(id)) ? 'Ver a trilha' : 'Ver o que vem por aí'} →</span>
    </button>`;
  ajustarBarraMaterias(alvo);
}

function abrirAulaDaTrilha(id) {
  if (!aulaPronta(id)) return avisoSim('Essa aula ainda está sendo feita. Por enquanto, a primeira aula do módulo já está pronta.');
  abrirAula(id);
}

function concluirAulaDaTrilha(id) {
  const t = lerTrilha();
  t.aulas[id] = Date.now();
  salvarTrilha(t);
  mostrarXp('Aula concluída! ✓');
  irPara('trilha');
}

let moduloAbertoTrilha = null;
function alternarModuloTrilha(k) { moduloAbertoTrilha = moduloAbertoTrilha === k ? null : k; desenharTrilha(); }
const CADEADO = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const icMateria = id => `<svg class="ic ic-materia" aria-hidden="true"><use href="#i-m-${id}"></use></svg>`;
function desenharTrilha() {
  const alvo = document.getElementById('tela-trilha');
  if (!TRILHAS) { alvo.innerHTML = '<p class="pista">Abrindo a trilha…</p>'; indiceTrilhas().then(desenharTrilha); return; }
  if (testeTrilha) return desenharTesteTrilha();
  const tr = TRILHAS[trilhaMateria], t = lerTrilha(), mods = tr.modulos, { m: mAt, k: atual } = moduloAtual(t);
  const aberto = moduloAbertoTrilha === null ? -1 : moduloAbertoTrilha;
  const feitasAt = mAt.aulas.filter(([id]) => t.aulas[id]).length, pctAt = Math.round(100 * feitasAt / mAt.aulas.length);
  const proxima = mAt.aulas.find(([id]) => aulaPronta(id) && !t.aulas[id]);
  const testePendente = mAt.teste && !passouModulo(t, mAt);
  const [acao, rotulo] = proxima ? [`abrirAulaDaTrilha('${proxima[0]}')`, 'Continuar'] : testePendente ? [`comecarTesteTrilha('${mAt.id}')`, 'Fazer o teste'] : [`moduloAbertoTrilha = ${atual}; desenharTrilha()`, 'Ver aulas'];
  const passados = mods.filter(m => passouModulo(t, m)).length;
  const aulasDe = (m, k) => `<div class="tm-aulas">${m.aulas.map(([id, nome], n) => {
      const pronta = aulaPronta(id), feita = t.aulas[id];
      return `<button class="tm-aula${feita ? ' feita' : ''}${pronta ? '' : ' breve'}" onclick="abrirAulaDaTrilha('${id}')">
        <span class="tm-icone">${feita ? '✓' : n + 1}</span><span><b>${escapar(nome)}</b>${feita ? '<small>Feita</small>' : pronta ? (window.TRILHAS_MM?.cursos?.[id] ? `<small>Curso completo · ${Object.keys(t.aulas).filter(k => k.startsWith(id + '--')).length}/${TRILHAS_MM.cursos[id]} etapas</small>` : '') : '<small>Em breve</small>'}</span>${pronta && !feita ? '<i>▶</i>' : ''}</button>`;
    }).join('')}</div>
    ${m.teste ? `<button class="tm-teste" onclick="comecarTesteTrilha('${m.id}')"><svg class="ic" aria-hidden="true"><use href="#i-prancheta"></use></svg> <span><b>Teste do módulo ${k + 1}</b>
      <small>${QUESTOES_POR_TESTE} questões · passa com ${NOTA_PARA_PASSAR}${(t.testes[m.id] ?? t.testes[TESTES_ANTIGOS[m.id]]) !== undefined ? ` · melhor: ${t.testes[m.id] ?? t.testes[TESTES_ANTIGOS[m.id]]}/${QUESTOES_POR_TESTE}` : ''}</small></span></button>` : ''}`;
  alvo.innerHTML = `<div class="tr-topo"><h1>${icMateria(trilhaMateria)} ${escapar(tr.nome)}</h1><span class="tr-conta">${passados}/${mods.length} módulos</span></div>
    <div class="tc-materias tm-materias" role="group" aria-label="Matéria">${Object.entries(TRILHAS).map(([id, x]) => `<button type="button" aria-pressed="${id === trilhaMateria}" class="${id === trilhaMateria ? 'ativa' : ''}" onclick="trocarMateriaTrilha('${id}')">${icMateria(id)} ${escapar(x.nome)}</button>`).join('')}</div>
    <section class="tr-heroi">
      <div class="tr-anel"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" class="tr-anel-fundo"/><circle cx="32" cy="32" r="27" class="tr-anel-cheio" pathLength="100" stroke-dasharray="${Math.max(pctAt, 2)} 100"/></svg><b>${atual + 1}</b></div>
      <div class="tr-heroi-info"><small>Módulo ${atual + 1} · ${feitasAt}/${mAt.aulas.length} aulas</small><b>${escapar(mAt.nome)}</b>${proxima ? `<span>Próxima: ${escapar(proxima[1])}</span>` : ''}</div>
      <button class="acao tr-continuar" onclick="${acao}">${rotulo}</button>
    </section>
    <ol class="tr-caminho">${mods.map((m, k) => {
      const livre = moduloAberto(t, mods, k), passou = passouModulo(t, m), feitas = m.aulas.filter(([id]) => t.aulas[id]).length, n = m.aulas.length;
      const estado = passou ? 'feito' : livre ? 'livre' : 'fechado';
      return `<li class="tr-modulo tr-${estado}${k === atual ? ' tr-atual' : ''}${k === aberto ? ' tr-expandido' : ''}">
        <button class="tr-linha" onclick="alternarModuloTrilha(${k})" aria-expanded="${k === aberto}">
          <span class="tr-marca">${passou ? '✓' : livre ? k + 1 : CADEADO}</span>
          <span class="tr-nome"><b>${escapar(m.nome)}</b><small>${passou ? 'Concluído' : livre ? `${feitas} de ${n} aulas` : 'Bloqueado'}</small>
            ${livre && !passou ? `<span class="tr-barra"><i style="width:${Math.round(100 * feitas / n)}%"></i></span>` : ''}</span>
          <svg class="tr-seta" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>
        ${k === aberto ? `<div class="tr-corpo"><p>${escapar(m.sobre)}</p>${livre ? aulasDe(m, k)
          : `<p class="pista" style="margin:0 0 8px">Passe no teste do módulo ${k} para abrir.</p><div class="tm-previa">${m.aulas.map(([, nome, icone]) => `<span>${icone} ${escapar(nome)}</span>`).join('')}</div>`}</div>` : ''}
      </li>`;
    }).join('')}</ol>
    <p class="pista tr-rodape">${usuarioLogado ? 'Seu progresso fica salvo na sua conta.' : 'Sem conta, o progresso fica só neste aparelho.'}</p>`;
  ajustarBarraMaterias(alvo);
}

function ajustarBarraMaterias(alvo) {
  const barra = alvo && alvo.querySelector('.tc-materias');
  if (!barra) return;
  const pontas = () => {
    barra.classList.toggle('mais-esquerda', barra.scrollLeft > 4);
    barra.classList.toggle('mais-direita', barra.scrollLeft + barra.clientWidth < barra.scrollWidth - 4);
  };
  const ativa = barra.querySelector('.ativa');
  if (ativa) barra.scrollLeft = ativa.offsetLeft - (barra.clientWidth - ativa.offsetWidth) / 2;
  pontas();
  barra.addEventListener('scroll', pontas, { passive: true });
}

async function comecarTesteTrilha(modId) {
  try { await arquivoDaAula(`trilhas/teste-${modId}.js`); } catch (e) { return avisoSim('Não consegui abrir o teste agora. Confira a internet e tente de novo.'); }
  const ordens = window.TESTES_MM[modId].map(q => { const o = q[1].map((_, j) => j); for (let i = o.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [o[i], o[k]] = [o[k], o[i]]; } return o; });
  testeTrilha = { mod: modId, i: 0, acertos: 0, resposta: null, ordens };
  desenharTesteTrilha();
  window.scrollTo(0, 0);
}

function desenharTesteTrilha() {
  const alvo = document.getElementById('tela-trilha');
  const mods = TRILHAS[trilhaMateria].modulos, k = mods.findIndex(m => m.id === testeTrilha.mod), m = mods[k];
  const questoes = window.TESTES_MM[m.id], total = questoes.length;
  if (testeTrilha.i >= total) {
    const passou = testeTrilha.acertos >= NOTA_PARA_PASSAR, prox = mods[k + 1];
    alvo.innerHTML = `<div class="tm-resultado painel">
      <span class="tm-grande">${passou ? '🎉' : '<svg class="ic" aria-hidden="true"><use href="#i-repetir"></use></svg>'}</span>
      <h1>${testeTrilha.acertos} de ${total}</h1>
      <p>${passou ? `Você passou no módulo ${k + 1}!${prox ? ` O <b>módulo ${k + 2}: ${escapar(prox.nome)}</b> está aberto.` : ''}`
        : `Faltaram ${NOTA_PARA_PASSAR - testeTrilha.acertos} para passar. Reveja as aulas do módulo e tente de novo: o teste não tem limite.`}</p>
      <div class="tm-botoes"><button class="acao" onclick="testeTrilha = null; desenharTrilha(); window.scrollTo(0, 0)">${passou ? 'Ver a trilha' : 'Voltar para as aulas'}</button>
        ${passou ? '' : `<button class="acao discreta" onclick="comecarTesteTrilha('${m.id}')">Tentar de novo</button>`}</div></div>`;
    return;
  }
  const [enunciado, alts, certa, porque] = questoes[testeTrilha.i], r = testeTrilha.resposta;
  alvo.innerHTML = `<button class="acao discreta pequena" style="margin:0 0 14px" onclick="testeTrilha = null; desenharTrilha()">← Sair do teste</button>
    <div class="tm-teste-topo"><b>Teste do módulo ${k + 1}</b><span>Questão ${testeTrilha.i + 1} de ${total} · ${testeTrilha.acertos} certas</span></div>
    <div class="tc-barra"><i style="width:${100 * testeTrilha.i / total}%"></i></div>
    <section class="painel tm-questao"><p class="tm-enunciado">${escapar(enunciado)}</p>
      ${(testeTrilha.ordens ? testeTrilha.ordens[testeTrilha.i] : alts.map((_, j) => j)).map((j, pos) => `<button class="alt${r === null ? '' : j === certa ? ' certa' : j === r ? ' errada' : ''}" ${r === null ? `onclick="responderTesteTrilha(${j})"` : 'disabled'}>
        <span class="letra">${'ABCDE'[pos]}</span><span>${escapar(alts[j])}</span></button>`).join('')}
      ${r === null ? '' : `<div class="tm-porque ${r === certa ? 'bom' : 'ruim'}"><b>${r === certa ? 'Certo!' : 'Não foi dessa vez.'}</b> ${escapar(porque)}</div>
        <button class="acao" style="margin-top:12px" onclick="testeTrilha.i++; testeTrilha.resposta = null; desenharTesteTrilha()">${testeTrilha.i + 1 < total ? 'Próxima →' : 'Ver resultado'}</button>`}
    </section>`;
}

function responderTesteTrilha(j) {
  const m = TRILHAS[trilhaMateria].modulos.find(x => x.id === testeTrilha.mod), questoes = window.TESTES_MM[m.id];
  testeTrilha.resposta = j;
  if (j === questoes[testeTrilha.i][2]) testeTrilha.acertos++;
  if (testeTrilha.i === questoes.length - 1) {
    const t = lerTrilha();
    t.testes[m.id] = Math.max(t.testes[m.id] || 0, testeTrilha.acertos);
    salvarTrilha(t);
    if (testeTrilha.acertos >= NOTA_PARA_PASSAR) soltarConfete();
  }
  desenharTesteTrilha();
}

function arquivoDaAula(caminho) {
  if (!arquivosDasAulas[caminho]) {
    arquivosDasAulas[caminho] = new Promise((pronto, falhou) => {
      const css = caminho.endsWith('.css');
      const el = document.createElement(css ? 'link' : 'script');
      if (css) { el.rel = 'stylesheet'; el.href = caminho; } else el.src = caminho;
      el.onload = pronto;
      el.onerror = () => { delete arquivosDasAulas[caminho]; el.remove(); falhou(new Error('sem ' + caminho)); };
      document.head.appendChild(el);
    });
  }
  return arquivosDasAulas[caminho];
}

function fecharAula() {
  aulaPedida = null;
  if (window.cursoMM) cursoMM.parar();
  if (pararAula) { try { pararAula(); } catch (e) {  } pararAula = null; }
  document.getElementById('tela-aula').innerHTML = '';
}

const PARTE_DA_TELA = { questao: 'treinar', comunidade: 'comunidade', feed: 'comunidade', simulado: 'simulado', prova: 'simulado',
  arena: 'arena', redacao: 'redacao', reels: 'reels', mensagens: 'mensagens', desafio: 'desafio', rumo: 'rumo', mentoria: 'mentoria' };
function codigoVisitante() {
  let visitante = ler('mm-visitante');
  if (!visitante) {
    visitante = Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(36).padStart(2, '0')).join('').slice(0, 20);
    guardar('mm-visitante', visitante);
  }
  return visitante;
}

function registrarUso(parte, origem) {
  if (!parte) return;
  const dia = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);
  const marca = (usuarioLogado ? 'u' + usuarioLogado.id : 'v') + ':' + parte;
  const anotacao = () => { let f = {}; try { f = JSON.parse(ler('mm-uso')) || {}; } catch (e) {} return f.dia === dia && Array.isArray(f.partes) ? f : { dia, partes: [] }; };
  const feito = anotacao();
  if (feito.partes.includes(marca)) return;
  feito.partes.push(marca); guardar('mm-uso', JSON.stringify(feito));
  const visitante = codigoVisitante();
  const desfazer = () => { const f = anotacao(); f.partes = f.partes.filter(m => m !== marca); guardar('mm-uso', JSON.stringify(f)); };
  fetch(`${API_URL}/api/uso`, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
    body: JSON.stringify({ parte, visitante, ...(origem ? { origem } : {}) }) })
    .then(r => { if (!r.ok) desfazer(); }).catch(desfazer);
}

const MENU_FIXO = matchMedia('(min-width: 1024px) and (hover: hover)');
function preencherGaveta() {
  const gaveta = document.getElementById('gaveta');
  const copia = id => { const b = document.getElementById(id).cloneNode(true); b.removeAttribute('id'); b.dataset.de = id; b.querySelectorAll('[id]').forEach(e => e.removeAttribute('id')); return b; };
  gaveta.innerHTML = `<div class="gaveta-topo"><div class="marca"><span class="selo">M</span><span class="nome-marca">M&amp;M <em>Estudos</em></span></div>
    <button class="btn-icone" onclick="fecharGaveta()" aria-label="Fechar o menu">✕</button></div>`;
  ['aba-treinar', 'aba-simulado', 'aba-arena', 'aba-redacao'].forEach(id => gaveta.append(copia(id)));
  gaveta.insertAdjacentHTML('beforeend', `<a class="aba" href="sisu.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg><span class="nome-aba">Simulador do SISU</span></a>
    <hr class="gaveta-linha">`);
  ['aba-feedback', 'aba-config'].forEach(id => gaveta.append(copia(id)));
  gaveta.querySelectorAll('.aba').forEach(b => b.addEventListener('click', fecharGaveta));
  gaveta.removeAttribute('inert'); gaveta.setAttribute('aria-hidden', 'false');
}
function marcarMenuFixo() {
  document.querySelectorAll('#gaveta [data-de]').forEach(b => b.classList.toggle('ativa', !!document.getElementById(b.dataset.de)?.classList.contains('ativa')));
}
function ajustarMenuFixo() {
  const gaveta = document.getElementById('gaveta');
  document.body.classList.toggle('menu-fixo', MENU_FIXO.matches);
  if (MENU_FIXO.matches) { preencherGaveta(); marcarMenuFixo(); }
  else if (!document.body.classList.contains('gaveta-aberta')) { gaveta.setAttribute('inert', ''); gaveta.setAttribute('aria-hidden', 'true'); }
}
MENU_FIXO.addEventListener?.('change', ajustarMenuFixo);
function abrirGaveta() {
  if (MENU_FIXO.matches) return;
  preencherGaveta();
  const gaveta = document.getElementById('gaveta');
  document.body.classList.add('gaveta-aberta');
  document.getElementById('btn-menu').setAttribute('aria-expanded', 'true');
  gaveta.querySelector('.aba.ativa, .aba')?.focus();
}
function fecharGaveta() {
  if (MENU_FIXO.matches) { marcarMenuFixo(); return; }
  if (!document.body.classList.contains('gaveta-aberta')) return;
  const gaveta = document.getElementById('gaveta');
  document.body.classList.remove('gaveta-aberta');
  gaveta.setAttribute('inert', ''); gaveta.setAttribute('aria-hidden', 'true');
  document.getElementById('btn-menu').setAttribute('aria-expanded', 'false');
}
addEventListener('keydown', e => { if (e.key === 'Escape') fecharGaveta(); });

function aulaFixa() {
  const raiz = document.querySelector('#tela-aula .aula'), cena = raiz && raiz.querySelector(':scope > .au-cena');
  if (cena) raiz.classList.toggle('au-fixa', cena.offsetHeight <= innerHeight - 96);
}
addEventListener('resize', aulaFixa);
const olhoNaAula = typeof ResizeObserver === 'function' ? new ResizeObserver(aulaFixa) : null;

let cursoNaBase = null;
async function abrirCurso(id) {
  const tela = document.getElementById('tela-aula');
  irPara('aula');
  fecharAula();
  aulaPedida = id;
  registrarUso('aulas');
  tela.innerHTML = '<p class="pista">Abrindo o curso…</p>';
  try {
    await Promise.all([arquivoDaAula('aulas/base.css'), arquivoDaAula('aulas/base.js'), arquivoDaAula('aulas/curso.js')]);
    await arquivoDaAula(`aulas/cursos/${id}/curso.js`);
    if (aulaPedida !== id) return;
    cursoMM.abrir(id);
  } catch (e) {
    if (aulaPedida !== id) return;
    tela.innerHTML = `<p class="pista" style="margin-bottom:12px">Não consegui abrir agora. Confira a internet e tente de novo.</p><button class="acao" onclick="abrirCurso('${id}')">Tentar de novo</button>`;
  }
}
async function abrirAula(id) {
  // O id entra em atributos onclick: só letras minúsculas, números e hífen.
  if (!/^[a-z0-9-]+$/.test(String(id))) return;
  const solta = AULAS.some(a => a.id === id);
  if (!solta && !PRONTAS.has(id)) { if (!TRILHAS) return indiceTrilhas().then(() => { if (PRONTAS.has(id)) abrirAula(id); }); return; }
  const noCurso = !solta && cursoNaBase === id;
  cursoNaBase = null;
  if (!solta && !noCurso && window.TRILHAS_MM?.cursos?.[id]) return abrirCurso(id);
  const tela = document.getElementById('tela-aula');
  const daTrilha = !solta;
  const voltar = noCurso ? `<button class="acao discreta pequena" style="align-self:flex-start;margin:0" onclick="cursoMM.abrir('${id}')">← Voltar para o curso</button>`
    : `<button class="acao discreta pequena" style="align-self:flex-start;margin:0" onclick="irPara('${daTrilha ? 'trilha' : 'treinar'}')">← Voltar para ${daTrilha ? 'a trilha' : 'o Treinar'}</button>`;
  irPara('aula');
  fecharAula();
  aulaPedida = id;
  registrarUso('aulas');
  tela.innerHTML = '<p class="pista">Abrindo a aula…</p>';
  try {
    await Promise.all([arquivoDaAula('aulas/base.css'), arquivoDaAula('aulas/base.js')]);
    const temFundo = daTrilha && (window.TRILHAS_MM?.fundo || []).includes(id);
    const [html, fundo] = await Promise.all([
      fetch(`aulas/${id}.html`).then(r => { if (!r.ok) throw new Error('aula ' + r.status); return r.text(); }),
      temFundo ? fetch(`aulas/fundo/${id}.html`).then(r => (r.ok ? r.text() : '')).catch(() => '') : '',
      arquivoDaAula(`aulas/${id}.js`)
    ]);
    if (aulaPedida !== id) return;
    tela.innerHTML = `<article class="aula">${voltar}${html}</article>`;
    const raiz = tela.firstElementChild;
    if (fundo) {
      const fim = raiz.querySelector('[data-concluir]')?.closest('.au-bloco');
      const caixa = document.createElement('div'); caixa.innerHTML = fundo;
      if (fim) fim.before(...caixa.children); else raiz.append(...caixa.children);
    }
    const blocos = raiz.querySelectorAll(':scope > .au-bloco');
    if (blocos.length) { const texto = document.createElement('div'); texto.className = 'au-texto'; blocos[0].before(texto); texto.append(...blocos); }
    aulasMM.teste(raiz);
    raiz.querySelectorAll('[data-treinar]').forEach(b => b.addEventListener('click', () => b.dataset.treinar === 'redacao' ? irPara('redacao') : abrirMateria(b.dataset.treinar)));
    raiz.querySelectorAll('[data-concluir]').forEach(b => {
      if (noCurso) { b.textContent = '✓ Concluir a base e seguir →'; b.addEventListener('click', () => cursoMM.concluirEtapa(id, 'base')); }
      else b.addEventListener('click', () => concluirAulaDaTrilha(b.dataset.concluir));
    });
    pararAula = aulasMM.aulas[id](raiz);
    aulaFixa();
    if (olhoNaAula) { olhoNaAula.disconnect(); const cena = raiz.querySelector(':scope > .au-cena'); if (cena) olhoNaAula.observe(cena); }
  } catch (e) {
    if (aulaPedida !== id) return;
    tela.innerHTML = `<p class="pista" style="margin-bottom:12px">Não consegui abrir a aula agora. Confira a internet e tente de novo.</p>
      <button class="acao" onclick="abrirAula('${id}')">Tentar de novo</button> ${voltar}`;
  }
}
