function carregarProgresso() {
  try { progresso = JSON.parse(ler(CHAVE_PROGRESSO)) || {}; } catch (e) { progresso = {}; }
}

function salvarProgresso() {
  if (usuarioLogado) return;
  guardar(CHAVE_PROGRESSO, JSON.stringify(progresso));
}

async function sincronizarProgresso() {
  if (!usuarioLogado) { carregarProgresso(); desenharTudo(); buscarNotasTri(); return; }
  trazerPreferencias();
  try {
    const r = await fetch(`${API_URL}/api/meu-progresso`, { headers: cabecalhoAuth() });
    if (r.ok) progresso = (await r.json()).progresso || {};
  } catch (e) {
  }
  desenharTudo();
  buscarNotasTri();
}

function respostasLocais() {
  try { return JSON.parse(ler(CHAVE_RESPOSTAS)) || []; } catch (e) { return []; }
}

function anotarRespostaLocal(questaoId, acertou) {
  if (usuarioLogado || !Number.isInteger(questaoId)) return;
  const lista = respostasLocais();
  if (lista.some(r => r.questao_id === questaoId)) return;
  lista.push({ questao_id: questaoId, acertou });
  guardar(CHAVE_RESPOSTAS, JSON.stringify(lista.slice(-2000)));
}

async function buscarNotasTri() {
  try {
    const r = await fetch(`${API_URL}/api/tri`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
      body: JSON.stringify(usuarioLogado ? {} : { respostas: respostasLocais() })
    });
    if (r.ok) notasTri = (await r.json()).notas || {};
  } catch (e) {
  }
  desenharAreas();
  return notasTri;
}

function desenharTudo() {
  desenharCartaoTrilha();
  desenharCartaoRumo();
  desenharIndicadores();
  desenharAreas();
  desenharOndeSalva();
  desenharGuia();
}

const CHAVE_ULTIMA_AREA = 'mm_ultima_area';

function areaDoTreinoRapido() {
  return AREAS.reduce((menor, a) =>
    (progresso[a.id]?.feitas || 0) < (progresso[menor.id]?.feitas || 0) ? a : menor).id;
}

function desenharGuia() {
  const guia = document.getElementById('guia');
  if (!guia) return;
  const ultima = AREAS.find(a => a.id === ler(CHAVE_ULTIMA_AREA));
  document.getElementById('atalhos-treino').innerHTML = `
    <button class="acao" onclick="abrirMateria(areaDoTreinoRapido())">Começar treino</button>
    ${ultima ? `<button class="acao secundaria" onclick="abrirMateria('${ultima.id}')">Continuar ${ultima.nome}</button>` : ''}`;
}

const CHAVE_VISITA = 'mm_visita';
let visitaNoProximoBloco = false;
const DICAS_VISITA = [
  'Leia o texto com calma e toque na alternativa que você acha certa. Depois aparece a resposta.',
  'Errou? Normal. A nota TRI do ENEM olha a dificuldade de cada questão, não só quantas você acertou.',
  'O selo no alto (Nv 1 a 4) mostra a dificuldade oficial da questão, medida pelo INEP.',
  'Passou da metade! Responder com calma vale mais do que correr.',
  'Última! Depois dela sai a sua nota TRI.'
];

const CHAVE_TURMA = 'mm_turma';
async function talvezPerguntarTurma() {
  if (!usuarioLogado || ler(CHAVE_TURMA) || document.documentElement.classList.contains('com-entrada')) return false;
  let perfil, grupos;
  try { [perfil, grupos] = await Promise.all([api(`/api/perfil/${usuarioLogado.id}`), api('/api/grupos')]); } catch (e) { return false; }
  const objetivos = grupos.grupos.filter(g => g.tipo === 'objetivo');
  const temGrupo = objetivos.some(g => g.sou_membro);
  if (perfil.perfil.escola && temGrupo) { guardar(CHAVE_TURMA, '1'); return false; }
  if (document.querySelector('.fundo-modal:not(.escondido):not([id])')) return false;
  const fundo = document.createElement('div');
  fundo.className = 'fundo-modal';
  fundo.innerHTML = `<form class="modal turma" onsubmit="salvarTurma(event)">
    <div class="modal-topo"><h2>Ache a sua turma</h2><button type="button" class="btn-sair" onclick="pularTurma(this)" aria-label="Fechar">✕</button></div>
    <p>Duas perguntas rápidas para você estudar junto com quem é da sua escola e quer o mesmo que você.</p>
    ${perfil.perfil.escola ? '' : `<label class="campo-modal" for="turma-escola">Qual é (ou foi) a sua escola?</label>
      <input class="entrada-modal" id="turma-escola" name="escola" maxlength="80" list="lista-escolas" autocomplete="off" placeholder="Nome da escola" oninput="sugerirEscolas(this)">`}
    ${temGrupo ? '' : `<p class="campo-modal" style="margin-top:14px">O que você quer cursar?</p>
      <div class="chips-turma">${objetivos.map(g => `<label><input type="radio" name="grupo" value="${g.id}"><span>${escapar(g.nome)}</span></label>`).join('')}</div>`}
    <div class="botoes-visita" style="margin-top:16px"><button class="acao" type="submit">Continuar</button>
      <button class="link-visita" type="button" onclick="pularTurma(this)">Agora não</button></div>
    <p class="pista">A escola aparece só para quem tem conta. Dá para mudar depois no seu perfil.</p></form>`;
  document.body.appendChild(fundo);
  return true;
}

function fecharTurma(el) {
  guardar(CHAVE_TURMA, '1');
  el.closest('.fundo-modal').remove();
  setTimeout(talvezMostrarVisita, 300);
  if (!document.getElementById('tela-comunidade').classList.contains('escondido')) mostrarComunidade();
  carregarJunto();
}
const pularTurma = botao => fecharTurma(botao);

async function salvarTurma(ev) {
  ev.preventDefault();
  const f = ev.target, botao = f.querySelector('[type=submit]');
  const escola = f.escola ? f.escola.value.trim() : '';
  const grupo = f.querySelector('input[name=grupo]:checked');
  botao.disabled = true;
  try {
    if (escola) await api('/api/perfil', { method: 'PUT', body: JSON.stringify({ escola }) });
    if (grupo) await postar(`/api/grupos/${grupo.value}/entrar`);
  } catch (e) { botao.disabled = false; return avisoSim(e.daApi || SEM_SERVIDOR); }
  if (escola || grupo) mostrarXp('Pronto! Agora a sua turma aparece na Comunidade');
  fecharTurma(f);
}

function talvezMostrarVisita() {
  if (ler(CHAVE_VISITA) || totais().feitas > 0) return;
  if (document.documentElement.classList.contains('com-entrada')) return;
  if (document.getElementById('tela-treinar').classList.contains('escondido') || document.querySelector('.fundo-modal:not(.escondido)')) return;
  const fundo = document.createElement('div');
  fundo.className = 'fundo-modal';
  fundo.innerHTML = `<div class="modal visita" role="dialog" aria-modal="true" aria-label="Boas-vindas">
    <div class="modal-topo"><h2>Bem-vindo${usuarioLogado ? `, ${escapar(usuarioLogado.username.split(' ')[0])}` : ''}!</h2>
      <button class="btn-sair" onclick="pularVisita(this)" aria-label="Fechar">✕</button></div>
    <p>Em uns 10 minutos você descobre a sua nota no ENEM de hoje. <b>Grátis e sem cadastro.</b></p>
    <ol class="ajuda-lista">
      <li><b>5 questões reais</b> do ENEM, de uma área só.</li>
      <li>Depois de cada uma, você vê <b>a resposta certa</b> na hora.</li>
      <li>No fim sai a sua <b>nota TRI</b>, calculada como no ENEM.</li>
    </ol>
    <p class="pista" style="margin:14px 0 8px">Por onde você quer começar?</p>
    <div class="areas-visita">${AREAS.map(a => `<button class="acao secundaria" onclick="comecarVisita('${a.id}', this)">${escapar(a.nome)}</button>`).join('')}</div>
    <button class="link-visita" onclick="pularVisita(this)">Agora não, quero explorar sozinho</button></div>`;
  document.body.appendChild(fundo);
}

function comecarVisita(area, botao) {
  guardar(CHAVE_VISITA, 'comecou');
  botao.closest('.fundo-modal').remove();
  visitaNoProximoBloco = true;
  abrirMateria(area);
}

function pularVisita(botao) {
  guardar(CHAVE_VISITA, 'pulou');
  botao.closest('.fundo-modal').remove();
}

function desenharFimDaVisita() {
  const alvo = document.getElementById('res-visita');
  if (!bloco.visita) { alvo.innerHTML = ''; return; }
  guardar(CHAVE_VISITA, 'feita');
  soltarConfete();
  alvo.innerHTML = `<div class="painel fim-visita">
    <b>🎉 Você fez o seu primeiro bloco!</b>
    <p>A nota TRI acima é uma estimativa. No ENEM ela vai mais ou menos de 300 a 900, e quanto mais questões você
      faz, mais certa ela fica. Cada área tem a sua nota.</p>
    <p><b>O que fazer agora:</b></p>
    <div class="botoes-visita">
      <button class="acao secundaria" onclick="irPara('treinar')">Treinar outra área</button>
      <button class="acao secundaria" onclick="abrirDesafio()">Desafio da semana</button>
      <button class="acao secundaria" onclick="abrirArena()">Jogar com amigos na Arena</button>
    </div></div>${usuarioLogado ? '' : htmlGuardarSemConta()}`;
}

function desenharOndeSalva() {
  const alvo = document.getElementById('onde-salva');
  if (!alvo) return;
  alvo.innerHTML = usuarioLogado
    ? `Seu progresso está salvo na conta <strong>${escapar(usuarioLogado.username)}</strong>
       — continua de onde parou em qualquer aparelho.`
    : `Seu progresso está guardado só neste navegador.
       <a href="#" onclick="abrirConta('criar'); return false">Crie uma conta</a> para treinar também no celular.`;
}

function anotarResposta(area, acertou) {
  const p = progresso[area] || { feitas: 0, acertos: 0 };
  p.feitas++;
  if (acertou) p.acertos++;
  progresso[area] = p;
  salvarProgresso();
  desenharIndicadores();
}

function totais() {
  return Object.values(progresso).reduce(
    (t, p) => ({ feitas: t.feitas + p.feitas, acertos: t.acertos + p.acertos }),
    { feitas: 0, acertos: 0 }
  );
}

function desenharIndicadores() {
  const t = totais();
  document.getElementById('ind-feitas').textContent = t.feitas;
  document.getElementById('ind-acertos').textContent = t.acertos;
}

function desenharAreas() {
  document.getElementById('grade-areas').innerHTML = AREAS.map(a => {
    const inicio = Math.floor(Math.random() * a.figuras.length);
    const p = progresso[a.id] || { feitas: 0, acertos: 0 };
    const taxa = p.feitas ? Math.round((p.acertos / p.feitas) * 100) : 0;
    return `
      <article class="area" onclick="if (!event.target.closest('button')) abrirMateria('${a.id}')">
        <div class="figuras" aria-hidden="true">${a.figuras.map(([img, foco], i) =>
          `<img ${i === inicio ? 'src' : 'data-src'}="img/areas/${img.includes('.') ? img : img + '.webp'}" alt="" ${i === inicio && a === AREAS[0] ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"
                ${i === inicio ? 'class="ativa"' : ''} style="--foco:${foco}">`).join('')}</div>
        <div class="area-topo">
          <div>
            <h2>${a.nome}</h2>
            <p class="sobre">${a.sobre}</p>
          </div>
          <div class="emblema" style="background:${a.cor}1f;color:${a.cor}">${a.icone}</div>
        </div>
        ${p.feitas ? `<div class="barra-area">
          <i style="width:${taxa}%;background:${a.cor}"></i>
        </div>
        <div class="area-rodape">
          <div class="metrica"><b>${p.feitas}</b><span>Feitas</span></div>
          <div class="metrica"><b>${taxa}%</b><span>Acerto</span></div>
          <div class="metrica"><b>${NIVEIS[nivelDoAluno(a.id)].nome}</b><span>Seu nível</span></div>
          <button class="acao" onclick="abrirMateria('${a.id}')">Treinar</button>
        </div>
        <div class="tri-area" title="Estimativa com a mesma TRI do ENEM e os parâmetros oficiais do INEP. Conta só a primeira resposta de cada questão.">
          ${linhaTri(notasTri[a.id])}
        </div>` : `<div class="area-rodape so-botao"><button class="acao" onclick="abrirMateria('${a.id}')">Treinar</button></div>`}
      </article>`;
  }).join('');
  document.querySelectorAll('#grade-areas .area').forEach(girarFiguras);
}

function girarFiguras(card) {
  const figuras = [...card.querySelectorAll('.figuras img')];
  if (figuras.length < 2) return;
  let relogio = null;
  // Só a figura da vez vem logo; as outras baixam quando o mouse passa em cima
  // (no celular não tem mouse, e elas nunca são baixadas).
  const carregar = () => figuras.forEach(f => { if (f.dataset.src) { f.src = f.dataset.src; delete f.dataset.src; } });
  const proxima = () => {
    const i = figuras.findIndex(f => f.classList.contains('ativa'));
    figuras[i].classList.remove('ativa');
    figuras[(i + 1) % figuras.length].classList.add('ativa');
  };
  card.addEventListener('mouseenter', () => { carregar(); relogio = setInterval(proxima, 3000); });
  card.addEventListener('mouseleave', () => { clearInterval(relogio); proxima(); });
  if (matchMedia('(hover: none)').matches && 'IntersectionObserver' in window) {
    let visto = false;
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && visto) { carregar(); proxima(); }
      if (e.isIntersecting) visto = true;
    }, { threshold: 0.6 }).observe(card);
  }
}

function linhaTri(n) {
  if (n && n.nota !== null) {
    return `<span class="rotulo">Nota TRI estimada</span><b>${n.nota}</b>
            <span>±${n.margem} · ${n.questoes} questões</span>`;
  }
  const faltam = n ? n.faltam : MINIMO_TRI;
  return `<span class="rotulo">Nota TRI</span>
          <span class="falta">responda mais ${faltam} ${faltam === 1 ? 'questão' : 'questões'} para ver sua nota</span>`;
}

function nomeDaArea(id) {
  return (AREAS.find(a => a.id === id) || {}).nome || id;
}

const LETRAS = ['A', 'B', 'C', 'D', 'E'];
const POR_BLOCO = 5;

const CHAVE_NIVEL_BLOCO = 'mm_nivel_bloco';
const CHAVE_EMBALO_BLOCO = 'mm_embalo_bloco';
const NIVEL_INICIAL = 2, NIVEL_MAXIMO = 3, CHANCE_SURPRESA = 0.4;
const MONTAGEM_DO_BLOCO = { 1: [1, 1, 1, 1, 2], 2: [1, 2, 2, 2, 3], 3: [2, 3, 3, 3, 3] };
function lerObjeto(chave) {
  try { return JSON.parse(ler(chave)) || {}; } catch (e) { return {}; }
}
function niveisGuardados() { return lerObjeto(CHAVE_NIVEL_BLOCO); }
function nivelDoAluno(area) {
  const n = niveisGuardados()[area];
  return [1, 2, 3].includes(n) ? n : n === 4 ? NIVEL_MAXIMO : NIVEL_INICIAL;
}
function proximoNivel(nivel, acertos, total) {
  if (acertos >= Math.ceil(total * 0.8)) return Math.min(NIVEL_MAXIMO, nivel + 1);
  if (acertos <= Math.floor(total * 0.4)) return Math.max(1, nivel - 1);
  return nivel;
}
function guardarNivel(area, nivel, aproveitamento) {
  guardar(CHAVE_NIVEL_BLOCO, JSON.stringify({ ...niveisGuardados(), [area]: nivel }));
  guardar(CHAVE_EMBALO_BLOCO, JSON.stringify({ ...lerObjeto(CHAVE_EMBALO_BLOCO), [area]: aproveitamento }));
}
function sortearSurpresa(area) {
  return nivelDoAluno(area) === NIVEL_MAXIMO && (lerObjeto(CHAVE_EMBALO_BLOCO)[area] || 0) >= 0.8 && Math.random() < CHANCE_SURPRESA;
}
function montagemDoBloco(area, surpresa) {
  const m = [...MONTAGEM_DO_BLOCO[nivelDoAluno(area)]];
  if (surpresa) m[m.length - 1] = 4;
  return m;
}
// A questão de desafio pedida vai para um ponto sorteado do bloco (nunca a primeira).
function colocarSurpresa(questoes) {
  const i = questoes.findIndex(q => q.nivel === 4);
  if (i < 0 || questoes.length < 2) return;
  const [q] = questoes.splice(i, 1);
  q.surpresa = true;
  questoes.splice(1 + Math.floor(Math.random() * questoes.length), 0, q);
}

const NIVEIS = {
  1: { classe: 'n1', selo: 'Nv 1', nome: 'Fácil',
       tri: 'Está entre as 25% mais fáceis do ENEM nesta área.', alunos: 'A maioria acerta esta questão.' },
  2: { classe: 'n2', selo: 'Nv 2', nome: 'Médio',
       tri: 'Dificuldade intermediária para o ENEM nesta área.', alunos: 'Cerca de metade acerta.' },
  3: { classe: 'n3', selo: 'Nv 3', nome: 'Difícil',
       tri: 'Mais difícil que a maioria das questões do ENEM nesta área.', alunos: 'Poucos acertam esta.' },
  4: { classe: 'n4', selo: 'Nv 4', nome: 'Desafio',
       tri: 'Está entre as 15% mais difíceis do ENEM nesta área.', alunos: 'Menos de um quarto acerta.' },
  novo: { classe: 'novo', selo: 'Nova', nome: 'sem nível',
          alunos: 'Ainda não há respostas suficientes para medir a dificuldade.' }
};

function ajudaDoNivel(q) {
  const n = NIVEIS[q.nivel] || NIVEIS.novo;
  return q.nivel_fonte === 'tri'
    ? `${n.tri} Dificuldade oficial do INEP, calculada pela TRI.`
    : n.alunos;
}

let bloco = null;
let eliminadas = new Set();
let timerCronometro = null;
let mostrouDica = false;

function tempoCurto(segundos) {
  const m = Math.floor(segundos / 60);
  const s = segundos % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function iniciarCronometro() {
  pararCronometro();
  timerCronometro = setInterval(() => {
    if (!bloco) return;
    const seg = Math.floor((Date.now() - bloco.inicio) / 1000);
    document.getElementById('cronometro').textContent = tempoCurto(seg);
  }, 1000);
}

function pararCronometro() {
  if (timerCronometro) { clearInterval(timerCronometro); timerCronometro = null; }
}

function atualizarTrilho() {
  const feitas = bloco.respostas.length;
  document.getElementById('trilho-barra').style.width = (feitas / bloco.questoes.length * 100) + '%';
  document.getElementById('passo').innerHTML = `${feitas}<span>/${bloco.questoes.length}</span>`;
}

async function abrirMateria(area) {
  materiaAtual = area;
  guardar(CHAVE_ULTIMA_AREA, area);
  irPara('questao');

  const painel = document.getElementById('painel-questao');
  painel.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg></span>Montando seu bloco…<br>
    <small>Se o servidor estiver dormindo, pode levar até 1 minuto.</small></div>`;
  document.getElementById('cronometro').textContent = '0:00';
  document.getElementById('trilho-barra').style.width = '0%';
  document.getElementById('passo').innerHTML = `0<span>/${POR_BLOCO}</span>`;

  let questoes = [], surpresa = false;
  try {
    surpresa = !visitaNoProximoBloco && sortearSurpresa(area);
    const pedido = new URLSearchParams({ niveis: montagemDoBloco(area, surpresa).join(',') });
    if (visitaNoProximoBloco) pedido.set('com_tri', '1');
    const r = await fetch(`${API_URL}/api/questoes/${area}?${pedido}`);
    if (r.status === 404) {
      painel.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-caixa"></use></svg></span>
        Ainda não há questões de ${escapar(nomeDaArea(area))} no banco.</div>`;
      return;
    }
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    questoes = dados.questoes || [];
  } catch (e) {
    painel.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-tomada"></use></svg></span>
      ${escapar(e.daApi || SEM_SERVIDOR)}<br>
      <button class="acao" style="margin:18px auto 0" onclick="abrirMateria(materiaAtual)">Tentar de novo</button></div>`;
    return;
  }

  if (questoes.length === 0) {
    painel.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-caixa"></use></svg></span>Nenhuma questão veio da API.</div>`;
    return;
  }

  if (surpresa) colocarSurpresa(questoes);
  buscarContagemDiscussao(questoes.map(q => q.id));
  bloco = { questoes, indice: 0, respostas: [], inicio: Date.now(), inicioQuestao: Date.now(), nivel: nivelDoAluno(area),
            notaAntes: notasTri[area] ? notasTri[area].nota : null, visita: visitaNoProximoBloco };
  visitaNoProximoBloco = false;
  atualizarTrilho();
  iniciarCronometro();
  desenharQuestao();
}

async function encerrarBloco() {
  if (bloco && bloco.respostas.length > 0 && bloco.respostas.length < bloco.questoes.length) {
    if (!await confirmar('Sair agora encerra o bloco. Tem certeza?', { sim: 'Sair do bloco' })) return;
  }
  pararCronometro();
  bloco = null;
  irPara('treinar');
}

function proximaQuestao() {
  bloco.indice++;
  if (bloco.indice >= bloco.questoes.length) return mostrarResultado();
  bloco.inicioQuestao = Date.now();
  desenharQuestao();
}

function desenharQuestao() {
  const q = bloco.questoes[bloco.indice];
  questaoAtual = q;
  respondida = false;
  eliminadas = new Set();
  altSelecionada = null;

  const alternativas = typeof q.alternativas === 'string' ? JSON.parse(q.alternativas) : (q.alternativas || []);

  // só na primeira questão do bloco, e nunca mais depois de fechada
  const dica = (mostrouDica || bloco.indice > 0) ? '' : `
    <div class="dica-uso" id="dica-uso">
      <span><svg class="ic" aria-hidden="true"><use href="#i-lampada"></use></svg></span>
      <span><b>Dica:</b> arraste o mouse ou o dedo no texto para marcar o que é importante. Segure o clique
      (ou o dedo) numa alternativa para riscá-la e ir eliminando as que você descartou.
      ${matchMedia('(pointer: coarse)').matches ? ' No celular, toque na alternativa e depois em <b>Confirmar resposta</b>.' : ''}</span>
      <button onclick="fecharDica()" title="Fechar">✕</button>
    </div>`;

  const n = NIVEIS[q.nivel] || NIVEIS.novo;
  const passoVisita = bloco.visita ? `<div class="faixa-visita" role="status"><b>Visita guiada · ${bloco.indice + 1} de ${bloco.questoes.length}</b>
      <span>${DICAS_VISITA[Math.min(bloco.indice, DICAS_VISITA.length - 1)]}</span></div>` : '';
  const desafio = q.surpresa ? `
    <div class="faixa-desafio surpresa" role="status">
      <span>⚡</span>
      <span><b>Questão surpresa!</b> Apareceu um desafio: uma das questões mais difíceis do ENEM. Capricha!</span>
    </div>` : q.nivel === 4 ? `
    <div class="faixa-desafio">
      <span><svg class="ic" aria-hidden="true"><use href="#i-fogo"></use></svg></span>
      <span>${q.nivel_fonte === 'tri'
        ? 'Questão desafio — uma das mais difíceis do ENEM, segundo o INEP. Capricha!'
        : 'Questão desafio — pouca gente acerta esta. Capricha!'}</span>
    </div>` : '';

  document.getElementById('painel-questao').innerHTML = `
    <div class="cabeca-questao">
      <div>
        <div class="ano">ENEM ${escapar(q.ano)}</div>
        <div class="materia">${escapar(nomeDaArea(materiaAtual))}</div>
      </div>
      <span class="nivel ${n.classe}" title="${escapar(ajudaDoNivel(q))}">
        ${n.selo}<small>${n.nome}${q.nivel_fonte === 'tri' ? ' · TRI' : ''}</small>
      </span>
    </div>
    ${passoVisita}
    ${desafio}
    ${dica}
    ${barraGrifo(q.id)}
    <div class="enunciado" id="enunciado" data-q="${q.id}">${enunciadoComGrifos(q)}</div>
    <div id="lista-alts">${alternativas.map((t, i) => `
      <button class="alt" id="alt-${i}"
        onmousedown="pressionar(event, ${i})" onmouseup="soltar(event, ${i})"
        onmouseleave="cancelarPressao()" oncontextmenu="return riscarPeloMenu(event, ${i})"
        ontouchend="soltar(event, ${i})" ontouchcancel="cancelarPressao()">
        <span class="letra">${LETRAS[i] || i + 1}</span>
        <span>${formatarEnunciado(t)}</span>
      </button>`).join('')}</div>
    <div id="area-resultado"></div>
    <p class="dica-teclado">Atalhos: <kbd>A</kbd>–<kbd>E</kbd> respondem · <kbd>Enter</kbd> vai para a próxima</p>`;

  const listaAlts = document.getElementById('lista-alts');
  listaAlts.addEventListener('touchstart', ev => { const b = ev.target.closest('.alt'); if (b) pressionar(ev, Number(b.id.slice(4))); }, { passive: true });
  listaAlts.addEventListener('touchmove', moverToque, { passive: true });

  const faixaSurpresa = document.querySelector('.faixa-desafio.surpresa');
  if (faixaSurpresa) window.scrollTo({ top: Math.max(0, faixaSurpresa.getBoundingClientRect().top + window.scrollY - 170) });

  bloco.inicioQuestao = Date.now();
}

// ---------- grifar o texto, como na prova de papel ----------
// ---------- marca-texto e alternativas riscadas (Treinar, Simulado e Desafio) ----------
// Arrastar no texto da questão (mouse ou dedo) marca o trecho; só texto, nunca
// as imagens. Tocar numa marcação apaga. As marcações e os riscos ficam
// guardados por questão: trocar de questão ou escolher uma alternativa não apaga.
const grifosPorQuestao = {};
const riscadasPorQuestao = {};
const enunciadoComGrifos = q => grifosPorQuestao[q.id] || formatarEnunciado(q.contexto);
const barraGrifo = id => `<div class="barra-grifo"><span class="pista"><svg class="ic" aria-hidden="true"><use href="#i-caneta"></use></svg> Arraste no texto para marcar</span>
  <button class="btn-grifo" onclick="limparGrifos(${id})" title="Apagar as marcações desta questão">Limpar marcações</button></div>`;
const classeRiscada = (id, i) => (riscadasPorQuestao[id] && riscadasPorQuestao[id].has(i) ? ' riscada' : '');

function guardarGrifos(enunciado) {
  if (enunciado && enunciado.dataset.q) grifosPorQuestao[enunciado.dataset.q] = enunciado.innerHTML;
}

function grifarSelecao() {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed || !sel.rangeCount) return;
  const range = sel.getRangeAt(0);
  const no0 = range.commonAncestorContainer;
  const enunciado = (no0.nodeType === 1 ? no0 : no0.parentElement).closest('.enunciado[data-q]')
    || [...document.querySelectorAll('.enunciado[data-q]')].find(e => range.intersectsNode(e));
  if (!enunciado) return;
  const textos = [];
  const andar = document.createTreeWalker(enunciado, NodeFilter.SHOW_TEXT);
  while (andar.nextNode()) {
    const no = andar.currentNode;
    if (range.intersectsNode(no) && !no.parentElement.closest('mark.grifo')) textos.push(no);
  }
  for (let no of textos) {
    let inicio = no === range.startContainer ? range.startOffset : 0;
    let fim = no === range.endContainer ? range.endOffset : no.length;
    if (fim <= inicio || !no.data.slice(inicio, fim).trim()) continue;
    if (inicio > 0) { no = no.splitText(inicio); fim -= inicio; }
    if (fim < no.length) no.splitText(fim);
    const marca = document.createElement('mark');
    marca.className = 'grifo';
    no.parentNode.insertBefore(marca, no);
    marca.appendChild(no);
  }
  sel.removeAllRanges();
  guardarGrifos(enunciado);
}

function desfazerGrifo(marca) {
  const pai = marca.parentNode;
  while (marca.firstChild) pai.insertBefore(marca.firstChild, marca);
  pai.removeChild(marca);
  pai.normalize();
}

function limparGrifos(id) {
  delete grifosPorQuestao[id];
  document.querySelectorAll(`.enunciado[data-q="${id}"] mark.grifo`).forEach(desfazerGrifo);
}

let dedosNaTela = 0, relogioGrifo = null;
document.addEventListener('mouseup', e => { if (e.button === 0) setTimeout(grifarSelecao, 0); });
document.addEventListener('touchstart', () => { dedosNaTela++; clearTimeout(relogioGrifo); }, { passive: true });
document.addEventListener('touchend', () => { dedosNaTela = Math.max(0, dedosNaTela - 1); agendarGrifo(); }, { passive: true });
document.addEventListener('touchcancel', () => { dedosNaTela = 0; }, { passive: true });
let usandoToque = false;
document.addEventListener('mousedown', () => { usandoToque = false; });
document.addEventListener('touchstart', () => { usandoToque = true; }, { passive: true });
document.addEventListener('selectionchange', () => { if (usandoToque && !dedosNaTela) agendarGrifo(); });
function agendarGrifo() {
  clearTimeout(relogioGrifo);
  relogioGrifo = setTimeout(() => { if (!dedosNaTela) grifarSelecao(); }, 700);
}
document.addEventListener('click', e => {
  const marca = e.target.closest && e.target.closest('.enunciado[data-q] mark.grifo');
  if (!marca || !window.getSelection().isCollapsed) return;
  const enunciado = marca.closest('.enunciado');
  desfazerGrifo(marca);
  guardarGrifos(enunciado);
});

const ALTS_RISCAVEIS = '#painel-prova .alt[data-q]:not([disabled]), #alts-desafio .alt[data-q]';
let pressaoAlt = null, riscouAlt = false;
function alternarRiscoAlt(alt) {
  const id = alt.dataset.q, i = Number(alt.dataset.i);
  const set = riscadasPorQuestao[id] || (riscadasPorQuestao[id] = new Set());
  set.has(i) ? set.delete(i) : set.add(i);
  alt.classList.toggle('riscada', set.has(i));
}
document.addEventListener('pointerdown', e => {
  const alt = e.target.closest && e.target.closest(ALTS_RISCAVEIS);
  if (!alt || e.button !== 0) return;
  riscouAlt = false;
  alt.classList.add('segurando');
  pressaoAlt = { alt, relogio: setTimeout(() => { riscouAlt = true; alternarRiscoAlt(alt); if (navigator.vibrate) navigator.vibrate(35); }, 450) };
});
const soltarAlt = () => {
  if (!pressaoAlt) return;
  clearTimeout(pressaoAlt.relogio);
  pressaoAlt.alt.classList.remove('segurando');
  pressaoAlt = null;
};
['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, soltarAlt));
document.addEventListener('pointerleave', soltarAlt, true);
document.addEventListener('click', e => {
  const alt = e.target.closest && e.target.closest(ALTS_RISCAVEIS);
  if (!alt) return;
  if (riscouAlt) { riscouAlt = false; e.stopPropagation(); e.preventDefault(); return; }
  if (alt.classList.contains('riscada')) { alternarRiscoAlt(alt); e.stopPropagation(); e.preventDefault(); }
}, true);
document.addEventListener('contextmenu', e => {
  const alt = e.target.closest && e.target.closest(ALTS_RISCAVEIS);
  if (alt) { e.preventDefault(); alternarRiscoAlt(alt); }
});

function fecharDica() {
  mostrouDica = true;
  document.getElementById('dica-uso')?.remove();
}

let timerPressao = null;
let riscouAgora = false;

let toque = null;
let ultimoToque = 0;
let altSelecionada = null;
const veioDoToque = evento => evento.type.startsWith('touch');
const mouseFalso = evento => !veioDoToque(evento) && Date.now() - ultimoToque < 800;

function moverToque(evento) {
  const dedo = evento.touches[0];
  if (!toque || toque.moveu || !dedo) return;
  if (Math.abs(dedo.clientX - toque.x) > 10 || Math.abs(dedo.clientY - toque.y) > 10) {
    toque.moveu = true;
    cancelarPressao();
  }
}

function selecionarAlternativa(i) {
  altSelecionada = i;
  document.querySelectorAll('#lista-alts .alt').forEach((b, n) => b.classList.toggle('escolhida', n === i));
  const area = document.getElementById('area-resultado');
  area.innerHTML = `<button class="acao" id="confirmar-resposta" style="width:100%;margin-top:14px" onclick="confirmarResposta()">
    Confirmar resposta: alternativa ${LETRAS[i] || i + 1}</button>`;
  area.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function confirmarResposta() {
  if (altSelecionada === null || respondida) return;
  responder(altSelecionada);
}

function pressionar(evento, i) {
  if (respondida) return;
  if (mouseFalso(evento)) return;
  if (evento.button === 2) return;
  if (veioDoToque(evento)) {
    const dedo = evento.touches[0];
    toque = dedo ? { x: dedo.clientX, y: dedo.clientY, moveu: false } : null;
  }
  riscouAgora = false;
  document.getElementById('alt-' + i)?.classList.add('segurando');
  timerPressao = setTimeout(() => {
    riscouAgora = true;
    alternarRiscada(i);
    if (navigator.vibrate) navigator.vibrate(35);
  }, 450);
}

function soltar(evento, i) {
  cancelarPressao();
  if (respondida) return;
  if (mouseFalso(evento)) return;
  if (veioDoToque(evento)) {
    ultimoToque = Date.now();
    const rolou = !toque || toque.moveu;
    toque = null;
    if (rolou) { riscouAgora = false; return; }
    if (evento.cancelable) evento.preventDefault();
    if (riscouAgora) { riscouAgora = false; return; }
    if (eliminadas.has(i)) { alternarRiscada(i); return; }
    selecionarAlternativa(i);
    return;
  }
  if (evento.button === 2) return;
  if (riscouAgora) { riscouAgora = false; return; }
  if (eliminadas.has(i)) { alternarRiscada(i); return; }
  responder(i);
}

function cancelarPressao() {
  if (timerPressao) { clearTimeout(timerPressao); timerPressao = null; }
  document.querySelectorAll('.alt.segurando').forEach(e => e.classList.remove('segurando'));
}

function riscarPeloMenu(evento, i) {
  evento.preventDefault();
  if (!respondida) alternarRiscada(i);
  return false;
}

function alternarRiscada(i) {
  const alvo = document.getElementById('alt-' + i);
  if (!alvo) return;
  if (eliminadas.has(i)) { eliminadas.delete(i); alvo.classList.remove('riscada'); }
  else {
    eliminadas.add(i); alvo.classList.add('riscada');
    if (altSelecionada === i) { altSelecionada = null; alvo.classList.remove('escolhida'); document.getElementById('confirmar-resposta')?.remove(); }
  }
}

document.addEventListener('keydown', e => {
  if (document.getElementById('tela-questao').classList.contains('escondido')) return;
  if (document.documentElement.classList.contains('com-entrada') || !bloco) return;
  if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input, textarea, select, [contenteditable]')) return;
  const tecla = e.key.toUpperCase();
  if (!respondida) {
    const i = LETRAS.includes(tecla) ? LETRAS.indexOf(tecla) : (/^[1-5]$/.test(tecla) ? Number(tecla) - 1 : -1);
    if (i >= 0 && document.getElementById('alt-' + i)) { e.preventDefault(); responder(i); }
  } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
    e.preventDefault(); proximaQuestao();
  }
});

function responder(escolhida) {
  if (respondida) return;
  respondida = true;
  cancelarPressao();
  altSelecionada = null;
  document.querySelectorAll('#lista-alts .alt.escolhida').forEach(b => b.classList.remove('escolhida'));

  const q = bloco.questoes[bloco.indice];
  const acertou = escolhida === q.correta;
  const segundos = Math.max(1, Math.round((Date.now() - bloco.inicioQuestao) / 1000));

  bloco.respostas.push({ acertou, segundos, surpresa: !!q.surpresa });
  anotarResposta(materiaAtual, acertou);
  atualizarTrilho();
  if (acertou) soltarConfete();
  anotarRespostaLocal(q.id, acertou);
  registrarResposta(q.id, acertou, segundos);

  document.querySelectorAll('.alt').forEach(b => b.disabled = true);
  document.getElementById('alt-' + q.correta)?.classList.add('certa');
  if (!acertou) document.getElementById('alt-' + escolhida)?.classList.add('errada');

  const letra = LETRAS[q.correta] || (q.correta + 1);
  const r = q.surpresa
    ? (acertou ? { classe: 'bom', cara: '⚡', manchete: 'Acertou a surpresa!', linha: 'Era uma questão de desafio, das mais difíceis do ENEM. Você está voando!' }
      : { classe: 'mau', cara: '⚡', manchete: 'Essa era a questão surpresa', linha: 'Uma das mais difíceis do ENEM. Errar aqui não derruba o seu nível.' })
    : acertou
      ? { classe: 'bom', cara: '🎉', manchete: 'Acertou!', linha: 'Parabéns, mandou muito bem!' }
      : { classe: 'mau', cara: '💪', manchete: 'Errou, que pena!', linha: 'Continue tentando, você chega lá!' };

  const ultima = bloco.indice === bloco.questoes.length - 1;

  document.getElementById('area-resultado').innerHTML = `
    <div class="resultado ${r.classe}">
      <span class="cara">${r.cara}</span>
      <div class="manchete">${r.manchete}</div>
      <div class="linha">${r.linha}</div>
    </div>
    <div class="nota-gabarito">
      <strong>Resposta correta: alternativa ${letra}</strong> — destacada em verde.
    </div>
    <div id="resolucao-questao"></div>
    <div class="botoes-pos-resposta">
      ${botaoDiscussao(q.id, '<svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg> Ver discussão')}
      <button class="acao" onclick="proximaQuestao()">
        ${ultima ? 'Ver resultado →' : 'Próxima questão →'}
      </button>
    </div>`;

  document.getElementById('area-resultado').scrollIntoView({ behavior: 'smooth', block: 'center' });
  carregarResolucao(q.id, acertou ? null : escolhida);
}

async function carregarResolucao(id, marcada = null) {
  const alvo = document.getElementById('resolucao-questao');
  if (!alvo) return;
  let r = null;
  try { r = (await api(`/api/questoes/${id}/resolucao`)).resolucao; } catch (e) {  }
  if (questaoAtual && questaoAtual.id !== id) return;
  const admin = usuarioLogado && usuarioLogado.admin;
  alvo.innerHTML = r ? `<details class="resolucao"><summary><svg class="ic" aria-hidden="true"><use href="#i-livro"></use></svg> Ver resolução comentada</summary>
      <div class="enunciado">${formatarEnunciado(r.texto)}</div>
      ${admin ? `<button class="acao discreta pequena" onclick="editarResolucao(${id})"><svg class="ic" aria-hidden="true"><use href="#i-caneta"></use></svg> Editar resolução</button>` : ''}</details>`
    : admin ? `<button class="acao discreta pequena" onclick="editarResolucao(${id})"><svg class="ic" aria-hidden="true"><use href="#i-caneta"></use></svg> Escrever resolução comentada</button>` : '';
  if (!r && iaExplicacaoLigada) {
    alvo.insertAdjacentHTML('afterbegin', `<div id="explicacao-ia"><button class="acao secundaria pequena" onclick="pedirExplicacao(${id}, ${marcada === null ? 'null' : marcada})">
      ${marcada === null ? '<svg class="ic" aria-hidden="true"><use href="#i-robo"></use></svg> Entender a questão' : '<svg class="ic" aria-hidden="true"><use href="#i-robo"></use></svg> Por que errei?'}</button></div>`);
  }
  alvo.insertAdjacentHTML('beforeend', linkVideoDaQuestao(questaoAtual));
  alvo.dataset.texto = r ? r.texto : '';
}

async function pedirExplicacao(id, marcada, tentativa = 1) {
  const caixa = document.getElementById('explicacao-ia');
  if (!caixa) return;
  if (tentativa === 1) caixa.innerHTML = '<p class="ia-carregando"><span class="ponto-vivo"></span>A IA está pensando… leva alguns segundos.</p>';
  let texto;
  let sua = null;
  try {
    const d = await postar(`/api/questoes/${id}/explicacao`, { marcada });
    if (d.demorando) {
      if (questaoAtual && questaoAtual.id !== id) return;
      if (tentativa < 4) {
        caixa.innerHTML = '<p class="ia-carregando"><span class="ponto-vivo"></span>A IA está demorando mais que o normal. Pode ver o vídeo abaixo enquanto isso: a explicação aparece aqui quando ficar pronta.</p>';
        return pedirExplicacao(id, marcada, tentativa + 1);
      }
      throw { daApi: 'A IA está muito lenta agora. Tente de novo daqui a pouco.' };
    }
    texto = d.explicacao; sua = d.sua;
  }
  catch (e) {
    caixa.innerHTML = `<p class="pista">${escapar(e.daApi || SEM_SERVIDOR)}</p>
      <button class="acao discreta pequena" onclick="pedirExplicacao(${id}, ${marcada === null ? 'null' : marcada})">Tentar de novo</button>`;
    return;
  }
  if (questaoAtual && questaoAtual.id !== id) return;
  const admin = usuarioLogado && usuarioLogado.admin;
  caixa.dataset.texto = texto;
  caixa.innerHTML = `<div class="resolucao explicacao-ia">
      <b><svg class="ic" aria-hidden="true"><use href="#i-robo"></use></svg> Explicação da IA</b>${marcada !== null && !sua ? ` <small class="pista">Você marcou ${LETRAS[marcada]}.</small>` : ''}
      ${marcada !== null && sua ? `<p class="aviso-redacao" style="margin:8px 0"><b>Você marcou ${LETRAS[marcada]}.</b> ${escapar(sua)}</p>` : ''}
      <div class="enunciado">${formatarEnunciado(texto)}</div>
      <small class="pista">Gerada por IA: pode conter erros. Achou um erro? Comente na discussão da questão.</small>
      ${admin ? `<button class="acao discreta pequena" style="margin-top:8px" onclick="editarResolucao(${id}, document.getElementById('explicacao-ia').dataset.texto)"><svg class="ic" aria-hidden="true"><use href="#i-caneta"></use></svg> Revisar e virar resolução</button>
        <button class="acao discreta pequena" style="margin-top:8px" onclick="apagarExplicacaoIa(${id}, ${marcada === null ? 'null' : marcada})"><svg class="ic" aria-hidden="true"><use href="#i-lixeira"></use></svg> Está errada: apagar e gerar outra</button>` : ''}
    </div>`;
}

async function apagarExplicacaoIa(id, marcada) {
  if (!await confirmar('Apagar esta explicação da IA? Ela some para todo mundo e a IA escreve outra.', { sim: 'Apagar e gerar outra', perigo: true })) return;
  try { await api(`/api/admin/questoes/${id}/explicacao`, { method: 'DELETE' }); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  pedirExplicacao(id, marcada);
}

function linkVideoDaQuestao(q) {
  if (!q || !q.ano || !q.numero) return '';
  const lingua = q.lingua === 'ingles' ? ' inglês' : q.lingua === 'espanhol' ? ' espanhol' : '';
  const busca = `ENEM ${q.ano} "questão ${q.numero}" caderno azul${lingua} resolução`;
  return `<a class="acao discreta pequena video-questao" href="https://www.youtube.com/results?search_query=${encodeURIComponent(busca)}"
    target="_blank" rel="noopener">▶ Ver resolução em vídeo no YouTube</a>`;
}

function editarResolucao(id, texto) {
  const atual = texto !== undefined ? texto : (document.getElementById('resolucao-questao')?.dataset.texto || '');
  const fundo = document.createElement('div');
  fundo.className = 'fundo-modal';
  fundo.innerHTML = `<form class="modal form-serie" onsubmit="salvarResolucao(event, ${id})">
    <div class="modal-topo"><h2>Resolução comentada</h2><button type="button" class="btn-sair" onclick="this.closest('.fundo-modal').remove()" aria-label="Fechar">✕</button></div>
    <p class="pista">Explique o caminho até a resposta, em passos curtos, e por que as outras alternativas estão erradas.
      Aceita **negrito** e _itálico_. Deixe vazio para apagar.</p>
    <textarea name="texto" rows="12" maxlength="6000">${escapar(atual)}</textarea>
    <button class="acao" type="submit" style="margin-top:10px">Salvar</button>
    <div class="recado-serie"></div></form>`;
  document.body.appendChild(fundo);
}

async function salvarResolucao(ev, id) {
  ev.preventDefault();
  const f = ev.target;
  try {
    const d = await api(`/api/admin/resolucoes/${id}`, { method: 'PUT', body: JSON.stringify({ texto: f.texto.value }) });
    f.closest('.fundo-modal').remove();
    avisoSim(d.message);
    if (questaoAtual && questaoAtual.id === id) carregarResolucao(id);
    if (document.getElementById('admin-erradas')) desenharMaisErradas();
  } catch (e) { f.querySelector('.recado-serie').innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; }
}

function registrarResposta(questaoId, acertou, segundos) {
  if (!Number.isInteger(questaoId)) return;
  ultimaGravacao = fetch(`${API_URL}/api/responder`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
    body: JSON.stringify({ questao_id: questaoId, acertou, segundos, ...(usuarioLogado ? {} : { visitante: codigoVisitante() }) })
  }).catch(e => console.warn('Não registrei a resposta:', e.message));
}

function mostrarResultado() {
  pararCronometro();
  document.getElementById('res-junto').innerHTML = usuarioLogado ? '' : htmlTurmaNoFim(null);
  if (usuarioLogado) setTimeout(async () => {
    try { junto = await api('/api/comunidade/junto'); } catch (e) { junto = null; }
    const alvo = document.getElementById('res-junto');
    if (alvo) alvo.innerHTML = htmlTurmaNoFim(junto);
  }, 1500);
  setTimeout(atualizarMeuProgresso, 1500);

  const total = bloco.respostas.length;
  const acertos = bloco.respostas.filter(r => r.acertou).length;
  const segundos = bloco.respostas.reduce((s, r) => s + r.segundos, 0);
  const media = total ? Math.round(segundos / total) : 0;
  const percentual = total ? Math.round(acertos / total * 100) : 0;
  const nome = usuarioLogado ? usuarioLogado.username : null;

  let simbolo, titulo, frase;
  if (percentual >= 80) {
    simbolo = '<svg class="ic" aria-hidden="true"><use href="#i-trofeu"></use></svg>';
    titulo = nome ? `Mandou bem, ${nome}!` : 'Mandou bem!';
    frase = 'Esse é o caminho — continue assim!';
  } else if (percentual >= 40) {
    simbolo = '<svg class="ic" aria-hidden="true"><use href="#i-subir"></use></svg>';
    titulo = nome ? `Bom trabalho, ${nome}!` : 'Bom trabalho!';
    frase = 'Você está evoluindo. Mais um bloco?';
  } else {
    simbolo = '<svg class="ic" aria-hidden="true"><use href="#i-grafico"></use></svg>';
    titulo = nome ? `Não desanime, ${nome}!` : 'Não desanime!';
    frase = 'A prática leva à perfeição!';
  }

  const nivelEl = document.getElementById('res-nivel');
  if (bloco.nivel && total === bloco.questoes.length) {
    const contam = bloco.respostas.filter(r => r.acertou || !r.surpresa);
    const acertosNivel = contam.filter(r => r.acertou).length;
    const novo = proximoNivel(bloco.nivel, acertosNivel, contam.length);
    guardarNivel(materiaAtual, novo, contam.length ? acertosNivel / contam.length : 0);
    const nome = NIVEIS[novo].nome, foiBem = acertosNivel >= Math.ceil(contam.length * 0.8);
    const surpresa = bloco.respostas.find(r => r.surpresa);
    const linhaSurpresa = !surpresa ? ''
      : surpresa.acertou ? '⚡ Você acertou a <b>questão surpresa</b> de desafio! Poucos acertam essa.<br>'
      : '⚡ Teve uma <b>questão surpresa</b> de desafio. Dessa vez não deu, e ela não contou contra o seu nível.<br>';
    nivelEl.innerHTML = linhaSurpresa + (novo > bloco.nivel
      ? `<svg class="ic" aria-hidden="true"><use href="#i-subir"></use></svg> Você subiu para o nível <b>${nome}</b>: o próximo bloco vem um pouco mais difícil.`
      : novo < bloco.nivel
        ? `<svg class="ic" aria-hidden="true"><use href="#i-camadas"></use></svg> Vamos firmar a base: o próximo bloco vem no nível <b>${nome}</b>. Quando você começar a acertar, a dificuldade volta a subir.`
        : novo === NIVEL_MAXIMO
          ? `<svg class="ic" aria-hidden="true"><use href="#i-alvo"></use></svg> Você segue no nível <b>${nome}</b>, o mais alto. ${foiBem ? 'Mandou muito bem!' : 'Continue firme!'}`
          : `<svg class="ic" aria-hidden="true"><use href="#i-alvo"></use></svg> Próximo bloco: continua no nível <b>${nome}</b>. Acerte 4 de 5 para subir.`);
    nivelEl.hidden = false;
  } else nivelEl.hidden = true;

  document.getElementById('res-simbolo').innerHTML = simbolo;
  document.getElementById('res-titulo').textContent = titulo;
  document.getElementById('res-frase').textContent = frase;

  document.getElementById('res-estrelas').innerHTML =
    Array.from({ length: bloco.questoes.length }, (_, i) =>
      `<i class="${i < acertos ? 'acesa' : ''}">${i < acertos ? '⭐' : '☆'}</i>`).join('');

  document.getElementById('res-nota').innerHTML =
    `${percentual}%<small class="${percentual >= 50 ? 'subiu' : 'desceu'}">${acertos}/${total}</small>`;
  document.getElementById('res-tempo').textContent = tempoCurto(media);

  document.getElementById('res-aviso').textContent =
    'A nota TRI usa o mesmo cálculo do ENEM, com os parâmetros oficiais do INEP para cada questão: ' +
    'acertar questão difícil vale mais, e errar fácil pesa mais. É uma estimativa — quanto mais ' +
    'questões você faz, menor a margem. Conta só a primeira vez que você responde cada questão.';

  desenharFimDaVisita();
  irPara('resultado');
  mostrarNotaTriDoBloco().then(mostrarRumoNoResultado).catch(() => {});
}

async function mostrarNotaTriDoBloco() {
  const valor = document.getElementById('res-tri');
  const legenda = document.getElementById('res-tri-legenda');
  const area = materiaAtual;
  const antes = bloco.notaAntes;
  valor.textContent = '…';
  legenda.textContent = 'Nota TRI estimada';
  ultimaNotaBloco = null;
  const botaoCartao = document.getElementById('res-compartilhar');
  if (botaoCartao) botaoCartao.innerHTML = '';

  await ultimaGravacao;
  const n = (await buscarNotasTri())[area];
  if (materiaAtual !== area) return;

  if (!n || n.nota === null) {
    const faltam = n ? n.faltam : MINIMO_TRI;
    valor.textContent = '—';
    legenda.textContent = `Nota TRI: faltam ${faltam} ${faltam === 1 ? 'questão' : 'questões'}`;
    return;
  }
  const dif = antes === null ? null : n.nota - antes;
  const variacao = dif === null || dif === 0 ? ''
    : `<small class="${dif > 0 ? 'subiu' : 'desceu'}">${dif > 0 ? '▲ +' : '▼ '}${dif}</small>`;
  valor.innerHTML = `${n.nota}${variacao}`;
  legenda.textContent = `Nota TRI estimada (±${n.margem})`;
  const acertos = bloco.respostas.filter(r => r.acertou).length;
  ultimaNotaBloco = { area, nota: n.nota, margem: n.margem, acertos, total: bloco.respostas.length };
  const alvo = document.getElementById('res-compartilhar');
  if (alvo) alvo.innerHTML = `<div class="compartilhar-nota">
    <button class="acao" onclick="compartilharNota(this)"><svg class="ic" aria-hidden="true"><use href="#i-compartilhar"></use></svg> Compartilhar minha nota</button>
    <small>Vira uma imagem para os stories, com o seu link de convite. Seu nome não aparece.</small></div>`;
}

// ---------- cartão da nota TRI para os stories ----------
// Imagem 1080x1920 sem nome nem foto (muitos alunos são menores). O link leva o convite de quem
// compartilhou, então quem entrar por ele conta como indicação (e libera o emblema de convite).
let ultimaNotaBloco = null;

async function desenharCartaoNota(d) {
  try { await Promise.all(['700 120px Fraunces', '500 40px Fraunces', '600 40px Inter', '400 40px Inter'].map(f => document.fonts.load(f))); } catch (e) {}
  const W = 1080, H = 1920, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#0b0d0c'; g.fillRect(0, 0, W, H);
  const brilho = g.createRadialGradient(W / 2, 820, 40, W / 2, 820, 760);
  brilho.addColorStop(0, 'rgba(34,197,94,.28)'); brilho.addColorStop(1, 'rgba(34,197,94,0)');
  g.fillStyle = brilho; g.fillRect(0, 0, W, H);
  g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.fillStyle = '#22c55e';
  if (g.roundRect) { g.beginPath(); g.roundRect(W / 2 - 205, 268, 72, 72, 16); g.fill(); } else g.fillRect(W / 2 - 205, 268, 72, 72);
  g.fillStyle = '#052e14'; g.font = '700 48px Fraunces, Georgia, serif'; g.fillText('M', W / 2 - 169, 322);
  g.textAlign = 'left'; g.fillStyle = '#f5f5f4'; g.font = '700 52px Fraunces, Georgia, serif'; g.fillText('M&M Estudos', W / 2 - 115, 322);
  g.textAlign = 'center';
  const area = (AREAS.find(a => a.id === d.area) || {}).nome || 'ENEM';
  g.fillStyle = '#a8a29e'; g.font = '400 46px Inter, system-ui, sans-serif'; g.fillText('Minha nota TRI em', W / 2, 560);
  g.fillStyle = '#f5f5f4'; g.font = '700 76px Fraunces, Georgia, serif'; g.fillText(area, W / 2, 650);
  g.fillStyle = '#ffffff'; g.font = '700 330px Fraunces, Georgia, serif'; g.fillText(String(d.nota), W / 2, 990);
  g.fillStyle = '#a8a29e'; g.font = '400 40px Inter, system-ui, sans-serif'; g.fillText(`estimativa (±${d.margem}) · ${d.acertos} de ${d.total} acertos`, W / 2, 1075);
  g.fillStyle = '#22c55e'; g.fillRect(W / 2 - 90, 1135, 180, 8);
  g.fillStyle = '#86efac'; g.font = '500 70px Fraunces, Georgia, serif'; g.fillText('Você passa dessa?', W / 2, 1290);
  g.fillStyle = '#d6d3d1'; g.font = '400 42px Inter, system-ui, sans-serif';
  g.fillText('5 questões reais do ENEM, uns 10 minutos.', W / 2, 1390);
  g.fillText('No fim sai a sua nota TRI. Grátis.', W / 2, 1448);
  g.fillStyle = '#22c55e'; g.font = '600 60px Inter, system-ui, sans-serif'; g.fillText('mmestudos.com.br', W / 2, 1590);
  return await new Promise(ok => c.toBlob(ok, 'image/png'));
}

async function compartilharNota(botao) {
  const d = ultimaNotaBloco;
  if (!d) return;
  if (botao) botao.disabled = true;
  try {
    const link = `${location.origin}${location.pathname}?origem=story${usuarioLogado ? `&convite=${usuarioLogado.id}` : ''}`;
    const area = (AREAS.find(a => a.id === d.area) || {}).nome || 'ENEM';
    const texto = `Tirei ${d.nota} na nota TRI de ${area} (estimativa). Você passa dessa? ${link}`;
    const blob = await desenharCartaoNota(d);
    const arquivo = new File([blob], 'minha-nota-tri.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [arquivo] })) {
      try { await navigator.share({ files: [arquivo], text: texto }); return; }
      catch (e) { if (e.name === 'AbortError') return; }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'minha-nota-tri.png';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    try { await navigator.clipboard.writeText(texto); avisoSim('Imagem salva e texto com o link copiado. É só postar!'); }
    catch (e) { avisoSim('Imagem salva. Poste com o link mmestudos.com.br'); }
  } finally { if (botao) botao.disabled = false; }
}

function soltarConfete() {
  const cores = ['#6d5efc', '#8b7cff', '#22c55e', '#f59e0b', '#ec4899', '#3b82f6'];
  const palco = document.getElementById('confete');
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    p.className = 'papel';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.top = '-20px';
    p.style.background = cores[Math.floor(Math.random() * cores.length)];
    p.style.animationDuration = (2 + Math.random() * 1.6) + 's';
    p.style.animationDelay = (Math.random() * .4) + 's';
    palco.appendChild(p);
    setTimeout(() => p.remove(), 4200);
  }
}
