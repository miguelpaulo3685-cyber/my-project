let abaComunidade = 'agora';
let agora = null;
let meuProgresso = null;
let relogioPresenca = null;
let salaAtual = null;
let dadosSala = null;
let buscaSala = null;
let relogioComunidade = null;
let faseAnterior = null;
let entradaSala = 0;
let ultimaMensagem = 0;
let perguntaAberta = null;
let filtroPerguntas = { area: null, filtro: 'recentes' };
let areaNovaPergunta = null;
const REACOES = ['👏', '🔥', '💡'];
const NOMES_REACOES = ['Mandou bem', 'Tá pegando fogo', 'Me inspirou'];
const AREAS_PERGUNTA = [['matematica', 'Matemática'], ['natureza', 'Natureza'], ['humanas', 'Humanas'], ['linguagens', 'Linguagens'], ['redacao', 'Redação'], ['geral', 'Geral']];
const NOME_AREA_PERGUNTA = Object.fromEntries(AREAS_PERGUNTA);
const CHAVE_BOAS_VINDAS = 'mm_boas_vindas_fechado';
const CICLO_MS = 30 * 60000, FOCO_MS = 25 * 60000;
const IDEIAS_META = ['2 blocos de Matemática', '1 redação completa', '4 pomodoros na sala', 'Fazer o desafio da semana', '30 questões de Natureza', 'Revisar os erros de ontem'];

const bolha = (p, classe = 'bolha-autor') => `<span class="${classe}">${p && p.foto ? `<img src="${escapar(urlImagem(p.foto))}" alt="">`
  : escapar(((p && p.nome) || '?').charAt(0).toUpperCase())}</span>`;
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const mmss = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const horaDeBrasilia = () => new Date(Date.now() - 3 * 3600000).getUTCHours();
const comunidadeNaTela = () => !document.getElementById('tela-comunidade').classList.contains('escondido');

let diferencaDoServidor = 0;
const agoraNoServidor = () => Date.now() + diferencaDoServidor;

async function api(rota, opcoes = {}) {
  const pediu = Date.now();
  const r = await fetch(`${API_URL}${rota}`, { ...opcoes, headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() } });
  const agoraServidor = Number(r.headers.get('X-Agora'));
  if (agoraServidor) diferencaDoServidor = agoraServidor - (pediu + Date.now()) / 2;
  const dados = await r.json().catch(() => ({}));
  if (!r.ok) throw { daApi: dados.error || (r.status === 404 ? 'Essa parte acabou de ser atualizada e o servidor ainda está terminando de ligar. Tente de novo em alguns minutos.' : undefined) };
  return dados;
}
const postar = (rota, corpo) => api(rota, { method: 'POST', body: JSON.stringify(corpo || {}) });

function mostrarXp(texto) {
  document.querySelector('.xp-flutuante')?.remove();
  const t = document.createElement('div');
  t.className = 'xp-flutuante';
  t.setAttribute('role', 'status');
  t.textContent = texto;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2700);
}

function faseLocal(t = agoraNoServidor()) {
  const inicio = Math.floor(t / CICLO_MS) * CICLO_MS;
  const foco = t - inicio < FOCO_MS;
  return { ciclo: inicio / CICLO_MS, inicio, foco, resta: inicio + (foco ? FOCO_MS : CICLO_MS) - t, total: foco ? FOCO_MS : CICLO_MS - FOCO_MS };
}

function iniciarComunidade() {
  clearInterval(relogioPresenca);
  if (!document.getElementById('tela-treinar').classList.contains('escondido')) desenharPulso();
  if (!usuarioLogado) {
    salaAtual = null; meuProgresso = null;
    document.getElementById('ind-sequencia').classList.add('escondido');
    desenharChipSala();
    return;
  }
  sinalDePresenca();
  relogioPresenca = setInterval(() => { if (salaAtual || document.visibilityState === 'visible') sinalDePresenca(); }, 60000);
  atualizarMeuProgresso().then(() => { if (!document.getElementById('tela-treinar').classList.contains('escondido')) desenharPulso(); });
}

function sinalDePresenca() {
  if (!usuarioLogado) return Promise.resolve();
  return fetch(`${API_URL}/api/presenca`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() }, body: JSON.stringify({ sala: salaAtual })
  }).catch(() => {});
}

async function atualizarMeuProgresso() {
  if (!usuarioLogado) return;
  try { meuProgresso = await api('/api/comunidade/eu'); } catch (e) { return; }
  const s = meuProgresso.sequencia;
  const ind = document.getElementById('ind-sequencia');
  ind.classList.toggle('escondido', !s.dias);
  ind.classList.toggle('em-risco', !s.hoje);
  document.getElementById('ind-dias').textContent = s.dias;
  ind.title = s.hoje ? `${plural(s.dias, 'dia seguido', 'dias seguidos')} estudando` : `${plural(s.dias, 'dia seguido', 'dias seguidos')}. Estude hoje para não perder a sequência!`;
}

const MINIMO_NO_CONTADOR = 10;

async function desenharPulso() {
  const alvo = document.getElementById('vivo-treinar');
  try { agora = await api('/api/comunidade/agora'); } catch (e) { alvo.hidden = true; return; }
  alvo.innerHTML = `<span class="ponto-vivo"></span>${plural(agora.estudaram_hoje, 'estudou hoje', 'estudaram hoje')}`;
  alvo.hidden = agora.estudaram_hoje < MINIMO_NO_CONTADOR;
}

function abrirComunidade(aba) {
  if (aba) abaComunidade = aba;
  if (abaComunidade !== 'perguntas') perguntaAberta = null;
  irPara(abaComunidade === 'feed' ? 'feed' : 'comunidade');
}

function trocarAbaComunidade(aba) {
  if (aba === 'reels') return irPara('reels');
  if (aba === 'redacoes') return abrirRedacoes('estatisticas');
  perguntaAberta = null;
  abrirComunidade(aba);
}

const ATALHOS_COMUNIDADE = [
  ['salas', 'sala', 'Salas de estudo'],
  ['perguntas', 'pergunta', 'Perguntas'],
  ['feed', 'grupo', 'Grupos']
];

function desenharSubabas() {
  const voltar = abaComunidade === 'agora' ? ''
    : `<button class="voltar-comunidade" onclick="trocarAbaComunidade('agora')">← Comunidade</button>`;
  document.getElementById('subabas-comunidade').innerHTML = voltar;
  document.getElementById('subabas-feed').innerHTML = voltar;
  const faixa = document.getElementById('faixa-reels');
  const atalhos = document.getElementById('atalhos-comunidade');
  if (abaComunidade !== 'agora') { faixa.innerHTML = ''; atalhos.innerHTML = ''; document.getElementById('metas-topo').innerHTML = ''; return; }
  atalhos.innerHTML = ATALHOS_COMUNIDADE.map(([id, icone, nome]) =>
    htmlQuadro({ acao: id, icone, titulo: id === 'salas' && salaAtual ? 'Sua sala' : nome, frase: 'Você não está sozinho.' })).join('');
  faixa.innerHTML = '';
}

let reelParaAbrir = null;
const slider = { lista: [], i: 0, relogio: null, tocando: false, parado: false };
const capaDeitada = id => `https://i.ytimg.com/vi/${id}/hq720.jpg`;

async function desenharFaixaReels() {
  const faixa = document.getElementById('faixa-reels');
  if (matchMedia('(max-width: 700px)').matches) { faixa.innerHTML = ''; return; }
  if (!faixa.innerHTML) faixa.innerHTML = '<section class="painel faixa-reels"><div class="titulo-bloco"><b><svg class="ic" aria-hidden="true"><use href="#i-claquete"></use></svg> Reels</b></div><p class="pista">Carregando…</p></section>';
  let lista = [];
  try {
    const r = await fetch(`${API_URL}/api/reels`, { headers: cabecalhoAuth() });
    lista = r.ok ? (await r.json()).reels || [] : [];
  } catch (e) {  }
  if (abaComunidade !== 'agora' || !comunidadeNaTela()) return;
  if (!lista.length) { faixa.innerHTML = ''; return; }
  Object.assign(slider, { lista: lista.slice(0, 10), i: 0, tocando: false, parado: false });
  faixa.innerHTML = `<section class="painel faixa-reels">
    <div class="titulo-bloco"><b><svg class="ic" aria-hidden="true"><use href="#i-claquete"></use></svg> Reels</b><button class="link-bloco" onclick="abrirReelNaLista(null)">Ver todos</button></div>
    <div class="slider-reels" id="slider-reels" onmouseenter="slider.parado = true" onmouseleave="slider.parado = false">
      <div class="slides-reels" id="slides-reels">${slider.lista.map((r, i) => `<div class="slide-reel" data-i="${i}" aria-label="${escapar(r.titulo)}">
        ${r.plataforma === 'tiktok' ? '<span class="capa-tiktok" aria-hidden="true">TikTok</span>'
          : `<img src="${escapar(capaDeitada(r.youtube_id))}" alt="" ${i ? 'loading="lazy"' : ''} onerror="this.onerror=null; this.src='${escapar(capaDoReel(r.youtube_id))}'">`}
        <button class="tocar-slide" onclick="tocarSlide(${i})" aria-label="Assistir">${icone('<path d="m8 5 11 7-11 7z" fill="currentColor"/>')}</button>
        <div class="info-slide"><b>${escapar(r.titulo)}</b>${r.canal ? `<small>▶ ${escapar(r.canal)}</small>` : ''}</div>
      </div>`).join('')}</div>
      <button class="seta-slide ante" onclick="passarSlide(-1)" aria-label="Vídeo anterior"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg></button>
      <button class="seta-slide prox" onclick="passarSlide(1)" aria-label="Próximo vídeo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg></button>
      <div class="bolinhas-slide">${slider.lista.map((r, i) => `<button onclick="irParaSlide(${i})" aria-label="Vídeo ${i + 1}"${i ? '' : ' aria-current="true"'}></button>`).join('')}</div>
    </div></section>`;
  arrastarSlider(document.getElementById('slider-reels'));
  irParaSlide(0);
  tocarSlide(0, true);
}


function irParaSlide(i) {
  const n = slider.lista.length;
  if (!n) return;
  pararSlide();
  slider.i = (i + n) % n;
  const trilho = document.getElementById('slides-reels');
  if (!trilho) return;
  trilho.style.transform = `translateX(-${slider.i * 100}%)`;
  document.querySelectorAll('.bolinhas-slide button').forEach((b, k) => b.setAttribute('aria-current', String(k === slider.i)));
  agendarSlide();
}
const passarSlide = direcao => irParaSlide(slider.i + direcao);

function agendarSlide() {
  clearTimeout(slider.relogio);
  if (slider.lista.length < 2) return;
  slider.relogio = setTimeout(() => {
    if (!document.getElementById('slider-reels')) return;
    if (slider.tocando || slider.parado || document.hidden || !comunidadeNaTela()) return agendarSlide();
    passarSlide(1);
  }, 7000);
}

function tocarSlide(i, depoisDeOutro) {
  const r = slider.lista[i];
  const slide = document.querySelector(`.slide-reel[data-i="${i}"]`);
  if (!r || !slide) return;
  pararSlide();
  slider.tocando = true;
  document.getElementById('slider-reels').classList.add('tocando');
  const url = r.plataforma === 'tiktok' ? playerDoReel(r)
    : `https://www.youtube-nocookie.com/embed/${r.youtube_id}?autoplay=1&playsinline=1&rel=0&modestbranding=1&enablejsapi=1&mute=${depoisDeOutro && !somReels ? 1 : 0}`;
  slide.insertAdjacentHTML('beforeend', `<iframe src="${escapar(url)}" title="${escapar(r.titulo)}"
    allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`);
  if (r.plataforma !== 'tiktok' && depoisDeOutro && !somReels) {
    slide.insertAdjacentHTML('beforeend', `<button class="reel-som" onclick="somNoSlide()"><svg class="ic" aria-hidden="true"><use href="#i-mudo"></use></svg> Ativar som</button>`);
  }
  const quadro = slide.querySelector('iframe');
  quadro.addEventListener('load', () => {
    try { quadro.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'slider', channel: 'widget' }), '*'); } catch (e) {  }
  });
}

function somNoSlide() {
  somReels = true;
  tocarSlide(slider.i, false);
}

function pararSlide() {
  document.querySelectorAll('.slide-reel iframe, .slide-reel .reel-som').forEach(f => f.remove());
  slider.tocando = false;
  document.getElementById('slider-reels')?.classList.remove('tocando');
}

window.addEventListener('message', ev => {
  if (!/youtube(-nocookie)?\.com$/.test(new URL(ev.origin || 'http://x').hostname)) return;
  let d;
  try { d = typeof ev.data === 'string' ? JSON.parse(ev.data) : ev.data; } catch (e) { return; }
  const estado = d && (d.event === 'onStateChange' ? d.info : d.info && d.info.playerState);
  if (estado !== 0 || !slider.tocando) return;
  const quadro = document.querySelector('.slide-reel iframe');
  if (!quadro || ev.source !== quadro.contentWindow) return;
  const proximo = (slider.i + 1) % slider.lista.length;
  irParaSlide(proximo);
  if (!slider.tocando) setTimeout(() => tocarSlide(proximo, true), 600);
});

function arrastarSlider(el) {
  let inicio = null;
  el.addEventListener('pointerdown', e => { inicio = e.clientX; });
  el.addEventListener('pointerup', e => {
    if (inicio === null) return;
    const dx = e.clientX - inicio;
    inicio = null;
    if (Math.abs(dx) > 40) passarSlide(dx < 0 ? 1 : -1);
  });
  el.addEventListener('pointercancel', () => { inicio = null; });
}

function abrirReelNaLista(id) {
  reelParaAbrir = id;
  irPara('reels');
}

function mostrarComunidade() {
  desenharSubabas();
  if (abaComunidade === 'salas') return desenharSalas();
  if (abaComunidade === 'perguntas') return perguntaAberta ? abrirPergunta(perguntaAberta) : desenharPerguntas();
  desenharAgora();
}

const ICONES_QUADRO = {
  sala: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 2M9.5 2.5h5"/>',
  pergunta: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 1 1 3.6 2.4c-.7.3-1.1.9-1.1 1.6v.5M12 17.2v.1"/>',
  grupo: '<circle cx="9" cy="8.5" r="3.2"/><circle cx="17" cy="9.5" r="2.5"/><path d="M3 19.5c.6-3.4 3-5 6-5s5.4 1.6 6 5M15.5 14.6c2.6-.3 4.8 1.1 5.5 4.4"/>',
  alvo: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".9" fill="currentColor"/>',
  raio: '<path d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12z"/>',
  trofeu: '<path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0zM7.5 6H4.5a3 3 0 0 0 3 3.5M16.5 6h3a3 3 0 0 1-3 3.5M12 13.5V17M8.5 20.5h7M9.5 17h5v3.5h-5z"/>'
};
const svgQuadro = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES_QUADRO[n] || ''}</svg>`;
function htmlQuadro({ acao, icone, titulo, frase, link, detalhe }) {
  const dados = `data-acao="${escapar(acao || '')}" data-link="${escapar(link || '')}" data-icone="${escapar(icone)}" data-titulo="${escapar(titulo)}" data-frase="${escapar(frase || '')}" data-detalhe="${escapar(detalhe || '')}"`;
  return `<button type="button" class="quadro" ${dados} onclick="abrirQuadro(this)" onpointermove="quadroMouse(this, event)" onpointerleave="quadroSaiu(event)">
    ${svgQuadro(icone)}<b>${escapar(titulo)}</b></button>`;
}
const ACOES_QUADRO = {
  salas: () => trocarAbaComunidade('salas'),
  perguntas: () => trocarAbaComunidade('perguntas'),
  feed: () => trocarAbaComunidade('feed'),
  rumo: () => usuarioLogado ? abrirRumo() : abrirConta('criar'),
  desafio: () => usuarioLogado ? abrirDesafio() : abrirConta('criar')
};
let quadroRelogio = 0, quadroDe = null;

let rumoVisto = null;
async function desenharRumoFio() {
  const lugares = [...document.querySelectorAll('.lugar-rumo')];
  const pinta = html => lugares.forEach(l => { l.innerHTML = html; });
  if (!lugares.length) return;
  if (!usuarioLogado) return pinta('');
  let r; try { r = await api('/api/rumo'); } catch (e) { return pinta(''); }
  if (!r.meta) return pinta('');
  rumoVisto = r;
  const texto = !r.valida ? `faça mais ${plural(r.faltam_notas, 'área', 'áreas')} para liberar a sua nota` : r.passou ? 'você passaria hoje!' : `faltam ${r.falta} pontos`;
  pinta(`<button class="rumo-fio" onclick="abrirRumo()"><span class="rf-alvo" aria-hidden="true"><svg class="ic" aria-hidden="true"><use href="#i-alvo"></use></svg></span>
    <span class="rf-info"><b>${escapar(r.meta.curso_nome)}</b><small>${escapar(texto)}</small>
      <span class="rf-barra"><i style="width:${r.valida ? r.pct : 4}%"></i></span></span><span class="rf-ir" aria-hidden="true">›</span></button>`);
}
async function mostrarRumoNoResultado(idAlvo = 'res-rumo') {
  const alvo = document.getElementById(idAlvo);
  if (!alvo) return;
  alvo.innerHTML = '';
  if (!usuarioLogado) return;
  let r; try { r = await api('/api/rumo'); } catch (e) { return; }
  if (!r.meta || !r.valida) return;
  const antes = rumoVisto && rumoVisto.valida && rumoVisto.meta && rumoVisto.meta.curso_nome === r.meta.curso_nome ? rumoVisto.falta : null;
  const chegou = antes !== null ? antes - r.falta : 0;
  rumoVisto = r;
  const frase = r.passou ? `Com essa nota você passaria em <b>${escapar(r.meta.curso_nome)}</b>!`
    : chegou > 0 ? `<b>${chegou} ${chegou === 1 ? 'ponto' : 'pontos'} mais perto</b> de ${escapar(r.meta.curso_nome)}. Faltam ${r.falta}.`
    : `Faltam <b>${r.falta} pontos</b> para ${escapar(r.meta.curso_nome)}. Cada treino conta.`;
  alvo.innerHTML = `<button class="rumo-resultado${chegou > 0 || r.passou ? ' subiu' : ''}" onclick="abrirRumo()"><span aria-hidden="true"><svg class="ic" aria-hidden="true"><use href="#i-alvo"></use></svg></span><span>${frase}
    <span class="rf-barra"><i style="width:${r.pct}%"></i></span></span></button>`;
}

const VIDEOS_QUADRO = {};
let cenaRelogios = [];
function pararCena() { cenaRelogios.forEach(clearInterval); cenaRelogios = []; }
function cenaDoQuadro(icone) {
  if (VIDEOS_QUADRO[icone]) return `<video src="${escapar(VIDEOS_QUADRO[icone])}" autoplay muted loop playsinline></video>`;
  const svg = corpo => `<svg viewBox="0 0 400 230" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${corpo}</svg>`;
  const pessoa = (x, y, pele, cabelo, roupa, i, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="cq-pessoa" style="--i:${i}">
    <ellipse cy="26" rx="24" ry="13" fill="${roupa}"/><circle r="15" fill="${pele}"/><path d="M-15-2a15 15 0 0 1 30 0c-5-6-11-8-15-8s-10 2-15 8z" fill="${cabelo}"/></g></g>`;
  return {
    sala: svg(`<defs><linearGradient id="qs-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d3278"/><stop offset="1" stop-color="#171a45"/></linearGradient>
      <linearGradient id="qs-luz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".6"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></linearGradient></defs>
      <rect width="400" height="230" fill="url(#qs-ceu)"/>
      <rect x="28" y="20" width="136" height="106" rx="10" fill="#0e1138" stroke="#4a51a8" stroke-width="5"/><path d="M96 20v106M28 73h136" stroke="#4a51a8" stroke-width="4"/>
      <circle cx="136" cy="44" r="13" fill="#f5f0c8"/><circle cx="142" cy="39" r="12" fill="#0e1138"/>
      <g fill="#fff" class="cq-brilha"><circle cx="48" cy="38" r="1.7"/><circle cx="72" cy="58" r="1.2"/><circle cx="116" cy="98" r="1.5"/><circle cx="54" cy="104" r="1.2"/><circle cx="150" cy="108" r="1.6"/></g>
      <g transform="translate(316 64)"><circle r="42" fill="#10133a"/><circle r="32" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="7"/>
        <circle r="32" fill="none" stroke="#7cf0b0" stroke-width="7" stroke-linecap="round" class="qs-anel" pathLength="100" stroke-dasharray="100" transform="rotate(-90)"/>
        <text y="6" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" data-cena="relogio">25:00</text></g>
      <path d="M256 104 L192 186 L380 186 L320 104Z" fill="url(#qs-luz)"/>
      <rect y="182" width="400" height="48" fill="#4a3426"/><rect y="176" width="400" height="10" fill="#6b4b36"/>
      <path d="M306 176h38v-5a6 6 0 0 0-6-6h-26a6 6 0 0 0-6 6z" fill="#262a52"/><path d="M325 165 L300 112" stroke="#262a52" stroke-width="6" stroke-linecap="round"/><path d="M276 112h46l-11-19h-24z" fill="#ff9f43"/>
      <path d="M146 182 L200 172 L254 182Z" fill="#000" opacity=".25"/><path d="M144 172 L200 160 V177 L144 184Z" fill="#f8f5ec"/><path d="M256 172 L200 160 V177 L256 184Z" fill="#e8e2d1"/>
      <path d="M154 171l38-8M154 176l38-8M208 163l38 8M208 168l38 8" stroke="#9db5d8" stroke-width="1.4"/>
      ${['#7cf0b0', '#ffd166', '#c4b5fd', '#7dd3fc'].map((c, i) => `<circle class="cq-pessoa" style="--i:${i}" cx="${48 + i * 28}" cy="150" r="12" fill="${c}" stroke="#171a45" stroke-width="3"/>`).join('')}`),
    pergunta: svg(`<defs><linearGradient id="qp-f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#11635d"/><stop offset="1" stop-color="#083331"/></linearGradient></defs>
      <rect width="400" height="230" fill="url(#qp-f)"/><circle cx="350" cy="30" r="80" fill="#17807a" opacity=".45"/><circle cx="40" cy="210" r="60" fill="#0c4a46" opacity=".6"/>
      <g transform="translate(70 238)"><path d="M-48 0c0-42 21-64 48-64s48 22 48 64z" fill="#ffb347"/><circle cy="-92" r="28" fill="#f2c39a"/><path d="M-28-98c0-22 14-32 28-32s30 10 30 30c-10-8-24-10-34-6-8 3-16 6-24 8z" fill="#3a2418"/></g>
      <g transform="translate(334 238)"><path d="M-48 0c0-42 21-64 48-64s48 22 48 64z" fill="#7c5cff"/><circle cy="-92" r="28" fill="#8d5a3b"/><path d="M-30-102a30 30 0 0 1 60 0c-6-6-18-10-30-10s-24 4-30 10z" fill="#1b1b1b"/></g>
      <g class="qp-b1"><rect x="106" y="30" width="178" height="44" rx="16" fill="#fff"/><path d="M116 70l-14 16 26-10z" fill="#fff"/><text x="120" y="57" font-size="14" font-weight="700" fill="#0f3d3a">Alguém explica a 136?</text></g>
      <g class="qp-b2"><rect x="122" y="92" width="186" height="44" rx="16" fill="#7cf0b0"/><path d="M296 132l16 14-28-8z" fill="#7cf0b0"/><text x="136" y="119" font-size="14" font-weight="700" fill="#06322b">80 × 0,85 = 68 ✓</text></g>
      <g transform="translate(70 70)"><g class="qp-luz"><circle r="22" fill="#ffe066" opacity=".25"/><circle r="13" fill="#ffe066"/><rect x="-6" y="11" width="12" height="8" rx="2" fill="#cfd8dc"/></g></g>`),
    grupo: svg(`<defs><radialGradient id="qg-f" cx=".5" cy=".45" r=".8"><stop offset="0" stop-color="#5e2f96"/><stop offset="1" stop-color="#1c0c33"/></radialGradient></defs>
      <rect width="400" height="230" fill="url(#qg-f)"/>
      <ellipse cx="200" cy="130" rx="122" ry="62" fill="#14062a" opacity=".45"/><ellipse cx="200" cy="122" rx="112" ry="56" fill="#8a5a3c"/><ellipse cx="200" cy="117" rx="112" ry="54" fill="#b07a52"/>
      <g transform="translate(150 104) rotate(-12)"><rect width="34" height="24" rx="3" fill="#f8f5ec"/><path d="M5 8h22M5 14h18" stroke="#9db5d8" stroke-width="2"/></g>
      <g transform="translate(222 120) rotate(10)"><rect width="34" height="24" rx="3" fill="#ffe8a3"/><path d="M5 8h22M5 14h18" stroke="#d1a94a" stroke-width="2"/></g>
      <rect class="qg-centro" x="176" y="84" width="48" height="24" rx="12" fill="#fff"/><text class="qg-centro" x="200" y="101" text-anchor="middle" font-size="13" font-weight="800" fill="#4a1d7a">3º B</text>
      ${[[200, 40, '#f2c39a', '#3a2418', '#7cf0b0'], [312, 74, '#8d5a3b', '#1b1b1b', '#ffd166'], [318, 168, '#f6d2b0', '#b5651d', '#7dd3fc'], [200, 196, '#c68a5c', '#2b1b10', '#ff8fa3'], [82, 168, '#f2c39a', '#e8c547', '#c4b5fd'], [88, 74, '#6b4226', '#111', '#ffb347']]
        .map(([x, y, pe, ca, ro], i) => pessoa(x, y, pe, ca, ro, i)).join('')}`),
    alvo: svg(`<defs><linearGradient id="qr-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb26b"/><stop offset=".55" stop-color="#e2587a"/><stop offset="1" stop-color="#4a2a6e"/></linearGradient></defs>
      <rect width="400" height="230" fill="url(#qr-ceu)"/><circle cx="110" cy="146" r="44" fill="#ffe6a8" opacity=".85"/>
      <path d="M0 158 Q100 118 200 146 T400 126 V230 H0Z" fill="#8a3f84"/><path d="M0 192 Q120 150 240 174 T400 158 V230 H0Z" fill="#5a2a66"/>
      <g transform="translate(330 150)"><rect x="-52" y="-4" width="104" height="9" fill="#f3e6d8"/>
        ${[0, 1, 2, 3, 4].map(i => `<rect x="${-42 + i * 20}" y="-46" width="8" height="42" fill="#fff6ec"/>`).join('')}
        <rect x="-50" y="-55" width="100" height="10" fill="#f3e6d8"/><path d="M-54-55 L0-84 L54-55Z" fill="#f3e6d8"/>
        <path d="M0-84v-26" stroke="#fff6ec" stroke-width="3"/><path class="qr-bandeira" d="M1-110h24l-6 7 6 7H1z" fill="#22c55e"/></g>
      <path id="qr-estrada" d="M40 236 C110 206 80 190 160 182 S 250 170 286 152" fill="none" stroke="#3b1e4f" stroke-width="20" stroke-linecap="round"/>
      <path d="M40 236 C110 206 80 190 160 182 S 250 170 286 152" fill="none" stroke="#ffe6a8" stroke-width="2.5" stroke-dasharray="8 9" opacity=".8"/>
      <g class="qr-pino"><path d="M0-24c-9 0-15 7-15 15 0 11 15 24 15 24s15-13 15-24c0-8-6-15-15-15z" fill="#fff"/><circle cy="-9" r="6" fill="#e2587a"/></g>
      <g class="qr-selo"><rect x="166" y="92" width="132" height="28" rx="14" fill="#fff"/><text x="232" y="111" text-anchor="middle" font-size="12.5" font-weight="800" fill="#4a2a6e">Medicina · faltam 12</text></g>`),
    raio: svg(`<defs><radialGradient id="qt-f" cx=".7" cy=".3" r=".95"><stop offset="0" stop-color="#1d2c70"/><stop offset="1" stop-color="#070b1f"/></radialGradient></defs>
      <rect width="400" height="230" fill="url(#qt-f)"/>
      ${Array.from({ length: 26 }, (_, i) => `<circle class="cq-brilha" style="--i:${i % 5}" cx="${(i * 97) % 400}" cy="${(i * 53) % 230}" r="${i % 4 ? 1.2 : 2}" fill="#fff"/>`).join('')}
      <g transform="translate(338 186)"><path d="M-66 8a66 14 0 0 1 132 0" fill="none" stroke="#f1dcae" stroke-width="6" opacity=".8" transform="rotate(-14)"/>
        <circle r="34" fill="#e2b77c"/><path d="M-32-10h64M-34 4h68M-30 16h60" stroke="#c99a5c" stroke-width="5" opacity=".7"/>
        <path d="M66 -8a66 14 0 0 1-132 0" fill="none" stroke="#f1dcae" stroke-width="6" transform="rotate(-14)"/></g>
      <g class="qt-foguete"><g transform="translate(232 112) rotate(40)">
        <path class="qt-fogo" d="M-9 34 L0 70 L9 34Z" fill="#ff8a3d"/><path d="M-5 34 L0 54 L5 34Z" fill="#ffe2a0"/>
        <path d="M0-46 C18-28 18 10 12 34 H-12 C-18 10-18-28 0-46Z" fill="#eef2ff"/><circle cy="-10" r="8" fill="#5ee7ff" stroke="#1a2350" stroke-width="3"/>
        <path d="M-12 14 L-26 36 L-12 32Z M12 14 L26 36 L12 32Z" fill="#ff8a3d"/></g></g>
      ${['7 × 8 = 56 ✓', '144 ÷ 12 = 12 ✓', '25% de 80 = 20 ✓'].map((t, i) => `<g class="qt-chip" style="--i:${i}"><rect x="44" y="${24 + i * 38}" width="${t.length * 7.6 + 20}" height="28" rx="10" fill="rgba(255,255,255,.13)"/><text x="54" y="${43 + i * 38}" font-size="13" font-weight="700" fill="#fff">${t}</text></g>`).join('')}`),
    trofeu: svg(`<defs><linearGradient id="qd-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#166534"/><stop offset="1" stop-color="#052e16"/></linearGradient>
      <linearGradient id="qd-ouro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe17a"/><stop offset="1" stop-color="#e0a81c"/></linearGradient></defs>
      <rect width="400" height="230" fill="url(#qd-f)"/>
      <g transform="translate(200 70)"><g class="qd-raios">${Array.from({ length: 12 }, (_, i) => `<path d="M0 0 L-9-150 L9-150Z" fill="#fff" opacity=".07" transform="rotate(${i * 30})"/>`).join('')}</g></g>
      <rect x="84" y="150" width="78" height="80" rx="6" fill="#e5e7eb"/><text x="123" y="196" text-anchor="middle" font-size="26" font-weight="900" fill="#6b7280">2</text>
      <rect x="161" y="120" width="78" height="110" rx="6" fill="url(#qd-ouro)"/><text x="200" y="176" text-anchor="middle" font-size="30" font-weight="900" fill="#8a5a00">1</text>
      <rect x="238" y="166" width="78" height="64" rx="6" fill="#f0b07a"/><text x="277" y="206" text-anchor="middle" font-size="24" font-weight="900" fill="#8a4b1c">3</text>
      ${pessoa(123, 128, '#8d5a3b', '#1b1b1b', '#7dd3fc', 0, .8)}${pessoa(277, 144, '#f6d2b0', '#b5651d', '#c4b5fd', 1, .8)}
      <g class="qd-voce">${pessoa(200, 94, '#f2c39a', '#3a2418', '#22c55e', 2, .95)}<g transform="translate(200 52)"><path d="M-14-16h28v10a14 14 0 0 1-28 0z" fill="url(#qd-ouro)"/><rect x="-4" y="7" width="8" height="7" fill="#e0a81c"/><rect x="-10" y="13" width="20" height="5" rx="2" fill="#e0a81c"/></g></g>
      ${Array.from({ length: 18 }, (_, i) => `<rect class="qd-confete" style="--i:${i};--x:${(i * 71) % 400}px" x="0" y="0" width="6" height="10" rx="1.5" fill="${['#ffd166', '#ff6b8a', '#7cf0b0', '#7dd3fc', '#c4b5fd'][i % 5]}"/>`).join('')}`)
  }[icone] || '';
}
function animarCena(raiz) {
  pararCena();
  const contar = (el, de, ate, ms, fim) => { const t0 = performance.now(); cenaRelogios.push(setInterval(() => {
    const k = Math.min(1, (performance.now() - t0) / ms); el.textContent = fim ? fim(Math.round(de + (ate - de) * k)) : Math.round(de + (ate - de) * k);
  }, 40)); };
  const rel = raiz.querySelector('[data-cena="relogio"]');
  if (rel) { let s = 25 * 60; cenaRelogios.push(setInterval(() => { s = s > 0 ? s - 7 : 25 * 60; rel.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 120)); }
}

function postarNaComunidade() {
  if (!usuarioLogado) return abrirConta('criar');
  abrirEditorPublicacao(null, 'comunidade');
}
const explorar = { itens: null, carregando: false };
async function desenharExplorar() {
  const grade = document.getElementById('grade-explorar');
  if (!explorar.itens && !explorar.carregando) {
    explorar.carregando = true;
    grade.innerHTML = '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg></span>Carregando…</div>';
    const [r, f] = await Promise.all([api('/api/reels').catch(() => null), api('/api/comunidade/fotos?filtro=todos').catch(() => null)]);
    const reels = ((r && r.reels) || []).map(x => ({ tipo: 'reel', id: x.id, titulo: x.titulo || '', canal: x.canal || '',
      capa: x.plataforma === 'tiktok' ? null : capaDoReel(x.youtube_id) }));
    const posts = ((f && f.fotos) || []).map(x => ({ tipo: 'post', id: x.id, titulo: x.titulo || '', canal: x.autor ? x.autor.nome : '',
      capa: x.capa ? urlImagem(x.capa) : null, texto: x.texto || x.titulo || '', cor: x.autor ? corDaPessoa(x.autor.id) : 140, foto: x }));
    if (f && f.fotos && !fotos.lista) fotos.lista = f.fotos;
    const itens = [];
    while (reels.length || posts.length) { if (reels.length) itens.push(reels.shift()); if (posts.length) itens.push(posts.shift()); if (posts.length) itens.push(posts.shift()); }
    explorar.itens = itens; explorar.carregando = false;
  }
  if (explorar.itens) mostrarGradeExplorar(document.getElementById('busca-explorar').value);
}
function mostrarGradeExplorar(filtro) {
  const grade = document.getElementById('grade-explorar');
  const q = (filtro || '').trim().toLowerCase();
  const itens = (explorar.itens || []).filter(x => !q || `${x.titulo} ${x.canal}`.toLowerCase().includes(q));
  if (!itens.length) { grade.innerHTML = `<div class="vazio">${q ? 'Nada com esse nome por aqui.' : 'Ainda não tem reels nem posts para explorar.'}</div>`; return; }
  const destaque = itens.findIndex(x => x.tipo === 'reel');
  grade.innerHTML = itens.map((x, i) => {
    const capa = x.capa ? `<img src="${escapar(x.capa)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="ex-texto" style="--h:${x.cor || 160}">${escapar((x.texto || x.titulo).slice(0, 90))}</span>`;
    return `<button class="ex-item${i === destaque ? ' ex-grande' : ''} ex-${x.tipo}" onclick="${x.tipo === 'reel' ? `abrirReelNaLista(${x.id})` : `verFoto(${x.id})`}" aria-label="${escapar(x.titulo)}">
      ${capa}${x.tipo === 'reel' ? '<span class="ex-play" aria-hidden="true">▶</span>' : ''}
      ${i === destaque || x.tipo === 'reel' ? `<span class="ex-legenda"><b>${escapar(x.titulo)}</b>${i === destaque && x.canal ? `<small>${escapar(x.canal)}</small>` : ''}</span>` : ''}</button>`;
  }).join('');
}
let relogioExplorar = null;
function buscarNoExplorar(texto) {
  mostrarGradeExplorar(texto);
  clearTimeout(relogioExplorar);
  const alvo = document.getElementById('pessoas-explorar');
  const q = texto.trim();
  if (!q || !usuarioLogado) { alvo.innerHTML = ''; return; }
  relogioExplorar = setTimeout(async () => {
    let d; try { d = await api(`/api/pessoas?q=${encodeURIComponent(q)}`); } catch (e) { alvo.innerHTML = ''; return; }
    alvo.innerHTML = d.pessoas.length ? `<div class="pessoas-explorar">${d.pessoas.slice(0, 8).map(p => `<button class="pessoa-ex" onclick="abrirPerfil(${p.id})">${bolha(p)}<span>${escapar(p.nome.split(' ')[0])}</span></button>`).join('')}</div>` : '';
  }, 300);
}
function desenharQuadrosTreinar() {
  const alvo = document.getElementById('quadros-treinar');
  if (!alvo) return;
  alvo.innerHTML = htmlQuadro({ acao: 'rumo', icone: 'alvo', titulo: 'Rumo ao curso', frase: 'Veja quanto falta para o curso dos sonhos.' })
    + htmlQuadro({ link: 'jogo.html', icone: 'raio', titulo: 'Conta Turbo', frase: 'Até onde você chega nas contas?' })
    + htmlQuadro({ acao: 'desafio', icone: 'trofeu', titulo: 'Desafio da semana', frase: 'Questões novas toda semana. Dispute com a turma.' });
}
function abrirQuadro(btn) {
  clearTimeout(quadroRelogio);
  const z = document.getElementById('zoom-quadro');
  quadroDe = btn;
  z.querySelector('.zq-icone').innerHTML = svgQuadro(btn.dataset.icone);
  z.querySelector('h2').textContent = btn.dataset.titulo;
  z.querySelector('p').textContent = btn.dataset.frase || 'Você não está sozinho.';
  const det = z.querySelector('.zq-detalhe'); det.textContent = btn.dataset.detalhe; det.hidden = !btn.dataset.detalhe;
  const cena = z.querySelector('.zq-cena'); cena.innerHTML = cenaDoQuadro(btn.dataset.icone); animarCena(cena);
  z.querySelector('.zq-cartao').dataset.tema = btn.dataset.icone;
  const r = btn.getBoundingClientRect(), c = z.querySelector('.zq-cartao');
  c.style.setProperty('--de-x', `${r.left + r.width / 2 - innerWidth / 2}px`);
  c.style.setProperty('--de-y', `${r.top + r.height / 2 - innerHeight / 2}px`);
  quadroAbertoEm = Date.now(); mouseNoCartao = false;
  z.classList.remove('escondido');
  requestAnimationFrame(() => z.classList.add('aberto'));
  z.querySelector('.zq-entrar').focus({ preventScroll: true });
}
function fecharQuadro() {
  clearTimeout(quadroRelogio);
  const z = document.getElementById('zoom-quadro');
  if (!z || z.classList.contains('escondido')) return;
  z.classList.remove('aberto');
  pararCena();
  quadroFechadoAgora = quadroDe;
  setTimeout(() => { if (!z.classList.contains('aberto')) { z.classList.add('escondido'); z.querySelector('.zq-cena').innerHTML = ''; } }, 220);
  if (quadroDe) quadroDe.focus({ preventScroll: true });
}
function entrarNoQuadro() {
  const b = quadroDe;
  fecharQuadro();
  if (!b) return;
  if (b.dataset.link) location.href = b.dataset.link;
  else if (ACOES_QUADRO[b.dataset.acao]) ACOES_QUADRO[b.dataset.acao]();
}
let quadroFechadoAgora = null;
let quadroAbertoEm = 0, mouseNoCartao = false;
const QUADRO_PARADO = 450;
function quadroMouseDentro(e) { if (e.pointerType === 'mouse' && Date.now() - quadroAbertoEm > QUADRO_PARADO) mouseNoCartao = true; }
function quadroMouseFora(e) { if (e.pointerType === 'mouse' && mouseNoCartao && Date.now() - quadroAbertoEm > QUADRO_PARADO) fecharQuadro(); }
function quadroMouse(btn, e) { if (e.pointerType !== 'mouse' || btn === quadroFechadoAgora) return; clearTimeout(quadroRelogio); quadroRelogio = setTimeout(() => abrirQuadro(btn), 260); }
function quadroSaiu(e) { if (e.pointerType !== 'mouse') return; clearTimeout(quadroRelogio); if (e.currentTarget === quadroFechadoAgora) quadroFechadoAgora = null; }
document.addEventListener('keydown', e => { if (e.key === 'Escape') fecharQuadro(); });

const htmlConvite = texto => `<div class="painel vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-mao"></use></svg></span>${texto || 'Crie sua conta grátis para ver quem está estudando, contar sua meta do dia, entrar nas salas de estudo e tirar dúvidas com a comunidade.'}<br>
  <button class="acao" style="margin:16px auto 0" onclick="abrirConta('criar')">Criar conta grátis</button></div>`;

async function desenharAgora() {
  const alvo = document.getElementById('conteudo-comunidade');
  if (!agora) alvo.innerHTML = '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg></span>Carregando…</div>';
  try {
    [agora] = await Promise.all([api('/api/comunidade/agora'), atualizarMeuProgresso()]);
  } catch (e) {
    alvo.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-tomada"></use></svg></span>${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
    return;
  }
  if (abaComunidade !== 'agora' || !comunidadeNaTela()) return;
  const topo = document.getElementById('metas-topo');
  if (!usuarioLogado || !agora.metas) { topo.innerHTML = htmlMetasConvite(); alvo.innerHTML = htmlPulsoGrande() + htmlConvite(); return; }
  topo.innerHTML = htmlStories();
  alvo.innerHTML = `<div class="grade-agora">
      <section class="coluna-fotos" id="fotos-comunidade">${htmlFotos()}</section>
      <aside class="lado-agora">${htmlMeuProgresso()}<div id="bloco-comemorar"></div><div id="bloco-chegaram"></div></aside>
    </div>` + htmlPulsoGrande()
    + '<h2 class="titulo-parte">Minha turma</h2>' + htmlBoasVindas() + '<div id="bloco-dupla"></div><div id="bloco-colegas"></div>';
  carregarAcolhimento();
  carregarFotos();
}

let idsDosColegas = new Set();
async function carregarAcolhimento() {
  carregarComemorar();
  const [dupla, chegaram, colegas, sugeridos] = await Promise.all([api('/api/dupla').catch(() => null),
    api('/api/comunidade/chegaram').catch(() => null), api('/api/comunidade/colegas').catch(() => null),
    api('/api/comunidade/sugestoes').catch(() => null)]);
  idsDosColegas = new Set(((colegas && colegas.colegas) || []).slice(0, 12).map(c => c.id));
  semDupla = Boolean(dupla && !dupla.dupla);
  const alvoD = document.getElementById('bloco-dupla');
  if (alvoD && dupla) alvoD.innerHTML = htmlDupla(dupla);
  const alvoC = document.getElementById('bloco-chegaram'), alvoE = document.getElementById('bloco-colegas');
  if (alvoC && chegaram && chegaram.chegaram.length) {
    alvoC.innerHTML = `<section class="painel"><div class="titulo-bloco"><b><svg class="ic" aria-hidden="true"><use href="#i-mao"></use></svg> Chegou agora</b></div>
      <p class="pista" style="margin:4px 0 0">Gente nova por aqui. Uma boa-vinda faz a diferença no primeiro dia.</p>
      <div class="sugestoes rolagem">${chegaram.chegaram.map(p => `<div class="sugestao">
        ${bolha(p)}<button class="autor-link" onclick="abrirPerfil(${p.id})"><b>${escapar(p.nome)}</b><small>${escapar(p.motivo)}</small></button>
        <button class="acao pequena${p.dei ? ' discreta' : ''}" ${p.dei ? 'disabled' : ''} onclick="darBoasVindas(${p.id}, this)">${p.dei ? 'Enviado ✓' : '<svg class="ic" aria-hidden="true"><use href="#i-mao"></use></svg> Boas-vindas'}</button></div>`).join('')}</div></section>`;
  }
  if (alvoE && colegas) alvoE.innerHTML = htmlColegas(colegas);
  const jaNaTela = new Set([...idsDosColegas, ...((chegaram && chegaram.chegaram) || []).map(p => p.id)]);
  const paraSeguir = ((sugeridos && sugeridos.pessoas) || []).filter(p => !jaNaTela.has(p.id));
  if (alvoE && paraSeguir.length && !(colegas && colegas.colegas && colegas.colegas.length)) {
    alvoE.insertAdjacentHTML('beforeend', `<section class="painel"><div class="titulo-bloco"><b><svg class="ic" aria-hidden="true"><use href="#i-brilho"></use></svg> Gente para seguir</b></div>
      <p class="pista" style="margin:4px 0 0">Quem está estudando para o ENEM com você. Seguindo, você vê o que a pessoa publica.</p>
      <div class="sugestoes rolagem">${paraSeguir.map(p => `<div class="sugestao">
        ${bolha(p)}<button class="autor-link" onclick="abrirPerfil(${p.id})"><b>${escapar(p.nome)}</b><small>${escapar(p.motivo)}</small></button>
        <button class="acao pequena" onclick="seguirSugestao(${p.id}, this)">Seguir</button></div>`).join('')}</div></section>`);
  }
}
let semDupla = false;

function htmlColegas(d) {
  if (!d.escola) return `<section class="painel convite-escola"><div class="titulo-bloco"><b><svg class="ic" aria-hidden="true"><use href="#i-escola"></use></svg> De qual escola você é?</b></div>
    <p class="pista" style="margin:4px 0 10px">Diga a sua escola e encontre seus colegas por aqui. Aparece só para quem tem conta.</p>
    <form class="linha-escola" onsubmit="salvarEscola(event)">
      <input class="entrada-modal" name="escola" maxlength="80" list="lista-escolas" autocomplete="off" required placeholder="Nome da escola" oninput="sugerirEscolas(this)">
      <button class="acao" type="submit">Salvar</button></form></section>`;
  const situacao = c => c.online ? '<i class="ponto-vivo"></i> online' : c.estudou_hoje ? 'estudou hoje' : '';
  return `<section class="painel"><div class="titulo-bloco"><b><svg class="ic" aria-hidden="true"><use href="#i-escola"></use></svg> ${escapar(d.escola)}</b><span class="pista">${plural(d.total, 'colega', 'colegas')}</span></div>
    ${d.colegas.length ? `<div class="sugestoes rolagem">${d.colegas.slice(0, 12).map(c => `<div class="sugestao">
        ${bolha(c)}<button class="autor-link" onclick="abrirPerfil(${c.id})"><b>${escapar(c.nome)}</b><small>${situacao(c) || 'colega de escola'}</small></button>
        <span class="botoes-colega"><button class="acao pequena${c.sigo ? ' discreta' : ''}" onclick="seguirSugestao(${c.id}, this)">${c.sigo ? 'Seguindo ✓' : 'Seguir'}</button>
        ${semDupla ? `<button class="acao discreta pequena" onclick="convidarDupla(${c.id}, this)" aria-label="Convidar ${escapar(c.nome)} para dupla de estudo" title="Convidar para dupla de estudo"><svg class="ic" aria-hidden="true"><use href="#i-aperto"></use></svg></button>` : ''}</span></div>`).join('')}</div>`
      : `<p class="pista" style="margin:6px 0 0">Ninguém da sua escola por aqui ainda. Chame a turma:
        <button class="link-bloco" onclick="convidarColegas()">mandar o site no WhatsApp</button></p>`}</section>`;
}

function htmlDupla(d) {
  if (d.dupla) {
    const lado = (p, eu) => `<div class="lado-dupla">${bolha(p)}<b>${eu ? 'Você' : escapar(p.nome.split(' ')[0])}${p.online && !eu ? ' <i class="ponto-vivo"></i>' : ''}</b>
      <small><svg class="ic" aria-hidden="true"><use href="#i-fogo"></use></svg> ${plural(p.sequencia, 'dia', 'dias')} · ${p.questoes_hoje ? `${p.questoes_hoje} questões hoje` : 'ainda não estudou hoje'}</small>
      <small class="meta-dupla">${p.meta ? `${p.meta.feito ? '<svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg>' : '<svg class="ic" aria-hidden="true"><use href="#i-alvo"></use></svg>'} ${escapar(p.meta.texto)}` : 'sem meta hoje'}</small></div>`;
    const p = d.dupla.parceiro;
    return `<section class="painel painel-dupla"><div class="titulo-bloco"><b><svg class="ic" aria-hidden="true"><use href="#i-aperto"></use></svg> Sua dupla de estudo</b>
        <button class="link-bloco" onclick="desfazerDupla()">Desfazer</button></div>
      <div class="dupla">${lado(d.dupla.eu, true)}<span class="e-dupla">+</span>${lado(p, false)}</div>
      <div class="botoes-visita"><button class="acao pequena" onclick="chamarDupla(this)"><svg class="ic" aria-hidden="true"><use href="#i-chamar"></use></svg> Chamar pra estudar</button>
        <button class="acao discreta pequena" onclick="abrirConversa(${p.id})"><svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg> Mensagem</button></div></section>`;
  }
  const recebidos = d.recebidos.map(c => `<div class="convite-dupla">${bolha(c.de)}<span><b>${escapar(c.de.nome)}</b> quer ser sua dupla de estudo</span>
      <button class="acao pequena" onclick="responderDupla(${c.id}, 'aceitar')">Aceitar</button>
      <button class="acao discreta pequena" onclick="responderDupla(${c.id}, 'recusar')">Agora não</button></div>`).join('');
  const enviados = new Set(d.enviados.map(c => c.para.id));
  const sugestoes = d.sugestoes.filter(s => !enviados.has(s.id) && !idsDosColegas.has(s.id)).slice(0, 4);
  if (!recebidos && !sugestoes.length && !d.enviados.length) return '';
  return `<section class="painel"><div class="titulo-bloco"><b><svg class="ic" aria-hidden="true"><use href="#i-aperto"></use></svg> Dupla de estudo</b></div>
    ${recebidos}
    <p class="pista" style="margin:6px 0 0">Estude com alguém que quer o mesmo que você: um acompanha a meta e a sequência do outro, e dá para chamar pra estudar.</p>
    ${d.enviados.length ? `<p class="pista" style="margin:6px 0 0">Convite enviado para ${d.enviados.map(c => `<b>${escapar(c.para.nome)}</b>`).join(', ')}. Esperando resposta.</p>` : ''}
    ${sugestoes.length ? `<div class="sugestoes rolagem">${sugestoes.map(s => `<div class="sugestao">
        ${bolha(s)}<button class="autor-link" onclick="abrirPerfil(${s.id})"><b>${escapar(s.nome)}</b><small>${escapar(s.motivo)}</small></button>
        <button class="acao pequena" onclick="convidarDupla(${s.id}, this)"><svg class="ic" aria-hidden="true"><use href="#i-aperto"></use></svg> Convidar</button></div>`).join('')}</div>` : ''}</section>`;
}

async function convidarDupla(id, botao) {
  if (botao) botao.disabled = true;
  try {
    const r = await postar(`/api/dupla/convidar/${id}`);
    mostrarXp(r.message);
    carregarAcolhimento();
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); if (botao) botao.disabled = false; }
}

async function responderDupla(id, acao) {
  try {
    const r = await postar(`/api/dupla/${id}/${acao}`);
    if (acao === 'aceitar') mostrarXp(r.message);
    carregarAcolhimento();
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

async function chamarDupla(botao) {
  botao.disabled = true;
  try { mostrarXp((await postar('/api/dupla/toque')).message); }
  catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
  setTimeout(() => { botao.disabled = false; }, 4000);
}

async function desfazerDupla() {
  if (!await confirmar('Desfazer a dupla? Ninguém recebe aviso, e vocês continuam se seguindo.', { sim: 'Desfazer', perigo: true })) return;
  try { await postar('/api/dupla/desfazer'); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  carregarAcolhimento();
}

async function carregarComemorar() {
  const alvo = document.getElementById('bloco-comemorar');
  if (!alvo) return;
  let d;
  try { d = await api('/api/comunidade/comemorar'); } catch (e) { alvo.innerHTML = ''; return; }
  if (!d.conquistas.length) { alvo.innerHTML = ''; return; }
  alvo.innerHTML = `<section class="painel"><div class="titulo-bloco"><b>🎉 Para comemorar</b></div>
    ${d.conquistas.map(a => `<div class="conquista">${bolha(a.autor)}
      <span><button class="autor-link" onclick="abrirPerfil(${a.autor.id})"><b>${escapar(a.autor.nome)}</b></button> ${(TEXTO_ATIVIDADE[a.tipo] || (() => 'mandou bem'))(a)}</span>
      <span class="botoes-conquista">${REACOES.slice(0, 2).map((e, i) => `<button onclick="comemorar(${a.id}, ${i}, this)" aria-label="${NOMES_REACOES[i]}">${e}</button>`).join('')}</span></div>`).join('')}</section>`;
}

async function comemorar(id, emoji, botao) {
  const linha = botao.closest('.conquista');
  linha.querySelectorAll('.botoes-conquista button').forEach(b => { b.disabled = true; });
  try {
    await postar(`/api/atividades/${id}/reagir`, { emoji });
    linha.querySelector('.botoes-conquista').innerHTML = '<span class="pista">Comemorado 🎉</span>';
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); linha.querySelectorAll('.botoes-conquista button').forEach(b => { b.disabled = false; }); }
}

const UFS = ['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'];
function abrirBuscaPessoas() {
  if (!usuarioLogado) return abrirConta('criar');
  const fundo = document.createElement('div');
  fundo.className = 'fundo-modal';
  fundo.onclick = e => { if (e.target === fundo) fundo.remove(); };
  fundo.innerHTML = `<div class="modal busca-pessoas" role="dialog" aria-label="Encontrar pessoas">
    <div class="modal-topo"><h2>Encontrar pessoas</h2><button type="button" class="btn-sair" onclick="this.closest('.fundo-modal').remove()" aria-label="Fechar">✕</button></div>
    <input class="entrada-modal" type="search" placeholder="Buscar pelo nome" maxlength="40" autocomplete="off" oninput="buscarPessoas(this.value)">
    <p class="pista" id="dica-busca">Gente que quer o mesmo curso e mora perto de você, de qualquer escola.</p>
    <div class="lista-pessoas" id="achar-pessoas"><div class="vazio">Carregando…</div></div></div>`;
  document.body.appendChild(fundo);
  fundo.querySelector('input').focus();
  buscarPessoas('');
}

let relogioBusca = null;
function buscarPessoas(texto) {
  clearTimeout(relogioBusca);
  relogioBusca = setTimeout(async () => {
    const alvo = document.getElementById('achar-pessoas');
    if (!alvo) return;
    const q = texto.trim();
    document.getElementById('dica-busca').hidden = Boolean(q);
    let d;
    try { d = await api(`/api/pessoas?q=${encodeURIComponent(q)}`); } catch (e) {
      alvo.innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return;
    }
    alvo.innerHTML = d.pessoas.length ? d.pessoas.map(p => `<div class="linha-pessoa">${bolha(p)}
        <button class="autor-link" onclick="this.closest('.fundo-modal').remove(); abrirPerfil(${p.id})"><b>${escapar(p.nome)}</b><small>${escapar(p.motivo)}</small></button>
        <button class="acao pequena${p.sigo ? ' discreta' : ''}" onclick="seguirSugestao(${p.id}, this)">${p.sigo ? 'Seguindo ✓' : 'Seguir'}</button></div>`).join('')
      : `<div class="vazio">${q ? 'Ninguém com esse nome por aqui ainda.' : 'Coloque seu curso e sua cidade no perfil para ver sugestões.'}</div>`;
  }, 250);
}

let relogioEscolas = null;
function sugerirEscolas(campo) {
  clearTimeout(relogioEscolas);
  relogioEscolas = setTimeout(async () => {
    if (campo.value.trim().length < 2) return;
    try {
      const { escolas } = await api(`/api/escolas?q=${encodeURIComponent(campo.value.trim())}`);
      document.getElementById('lista-escolas').innerHTML = escolas.map(e => `<option value="${escapar(e.nome)}">${plural(e.alunos, 'aluno', 'alunos')}</option>`).join('');
    } catch (e) {  }
  }, 300);
}

async function salvarEscola(ev) {
  ev.preventDefault();
  const botao = ev.target.querySelector('button');
  botao.disabled = true;
  try {
    await api('/api/perfil', { method: 'PUT', body: JSON.stringify({ escola: ev.target.escola.value.trim() }) });
    const d = await api('/api/comunidade/colegas');
    document.getElementById('bloco-colegas').innerHTML = htmlColegas(d);
    carregarJunto();
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); botao.disabled = false; }
}

async function darBoasVindas(id, botao) {
  botao.disabled = true;
  try {
    await postar(`/api/comunidade/boas-vindas/${id}`);
    botao.textContent = 'Enviado ✓';
    botao.classList.add('discreta');
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); botao.disabled = false; }
}

function convidarColegas() {
  const link = `${location.origin}${location.pathname}?origem=whatsapp${usuarioLogado ? `&convite=${usuarioLogado.id}` : ''}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(`Bora estudar pro ENEM juntos? Tô usando o M&M Estudos: questões reais com nota TRI e dá pra estudar com a galera. ${link}`)}`, '_blank', 'noopener');
}

let junto = null;
async function carregarJunto() {
  const alvo = document.getElementById('junto-treinar');
  if (!alvo) return;
  if (!usuarioLogado) { alvo.innerHTML = ''; junto = null; return; }
  try { junto = await api('/api/comunidade/junto'); } catch (e) { return; }
  alvo.innerHTML = htmlJunto(junto, 'treinar');
}

function htmlJunto(d, onde) {
  const turmas = [d && d.escola, d && d.grupo].filter(t => t && t.estudaram_hoje);
  if (!turmas.length) return '';
  const t = turmas[0];
  const nomes = t.pessoas.map(p => escapar(p.nome.split(' ')[0]));
  const online = t.pessoas.filter(p => p.online).map(p => escapar(p.nome.split(' ')[0]));
  const quem = t === d.escola ? 'da sua escola' : `do grupo ${escapar(t.nome)}`;
  const frase = onde === 'resultado'
    ? `Você e mais ${plural(t.estudaram_hoje, 'pessoa', 'pessoas')} ${quem} treinaram hoje`
    : `${plural(t.estudaram_hoje, 'pessoa', 'pessoas')} ${quem} ${t.estudaram_hoje === 1 ? 'estudou' : 'estudaram'} hoje${online.length ? ` · ${online.join(', ')} ${online.length === 1 ? 'está' : 'estão'} online agora` : nomes.length ? `: ${nomes.join(', ')}` : ''}`;
  return `<button class="faixa-junto" onclick="abrirComunidade('agora')"><span class="bolhas-junto">${t.pessoas.map(p => bolha(p)).join('')}</span><span>${frase}</span></button>`;
}

function htmlGuardarSemConta() {
  const feitas = respostasLocais().length;
  const jaFez = feitas > 1 ? `Você já respondeu ${feitas} questões neste aparelho.` : 'Você já começou a treinar neste aparelho.';
  return `<div class="turma-fim guardar-conta"><span class="cara" aria-hidden="true"><svg class="ic" aria-hidden="true"><use href="#i-disquete"></use></svg></span><div><b>Guarde a sua nota TRI</b>
    <p>${jaFez} Sem conta, isso fica só aqui e some se o navegador for limpo. Crie sua conta grátis: o que você fez vai junto,
      e você continua no celular ou no computador, com a turma da sua escola.</p>
    <div class="botoes"><button class="acao pequena" onclick="abrirConta('criar')">Criar conta grátis</button>
      <button class="acao discreta pequena" onclick="abrirConta('entrar')">Já tenho conta</button></div></div></div>`;
}

function htmlTurmaNoFim(d) {
  const cartao = (bolhas, titulo, texto, botoes) => `<div class="turma-fim">${bolhas}<div><b>${titulo}</b><p>${texto}</p>
    <div class="botoes">${botoes}</div></div></div>`;
  if (!usuarioLogado) {
    if (bloco && bloco.visita) return '';
    return htmlGuardarSemConta();
  }
  const turmas = [d && d.escola, d && d.grupo].filter(Boolean);
  const ativa = turmas.find(t => t.estudaram_hoje);
  if (ativa) {
    const quem = ativa === d.escola ? 'da sua escola' : `do grupo ${escapar(ativa.nome)}`;
    return cartao(`<span class="bolhas-junto">${ativa.pessoas.map(p => bolha(p)).join('')}</span>`,
      `Você e mais ${plural(ativa.estudaram_hoje, 'pessoa', 'pessoas')} ${quem} treinaram hoje`,
      'Passe na Comunidade para ver como a turma foi e dar um oi.',
      `<button class="acao pequena" onclick="abrirComunidade('agora')">Ver a turma</button>`);
  }
  if (turmas.length) {
    return cartao('', 'Você puxou a fila hoje', 'Ninguém da sua turma treinou ainda. Chame a galera para estudar junto.',
      `<button class="acao pequena" onclick="convidarColegas()">Chamar no WhatsApp</button>
       <button class="acao discreta pequena" onclick="abrirComunidade('agora')">Ir para a Comunidade</button>`);
  }
  return cartao('', 'Ache a sua turma', 'Encontre quem é da sua escola ou quer o mesmo curso que você. Estudar junto ajuda a não desistir.',
    `<button class="acao pequena" onclick="abrirComunidade('agora'); abrirBuscaPessoas()">Encontrar pessoas</button>`);
}

function htmlPulsoGrande() {
  const vivo = document.getElementById('vivo-comunidade');
  vivo.innerHTML = `<span class="ponto-vivo"></span>${agora.online} no site agora`;
  vivo.hidden = agora.online < MINIMO_NO_CONTADOR;
  const h = horaDeBrasilia();
  if (h < 20 || h >= 22) return '';
  return `<section class="painel pulso"><div class="ritual"><span><svg class="ic" aria-hidden="true"><use href="#i-lua"></use></svg> <b>Sessão das 20h</b> acontecendo agora: a comunidade estuda junto até as 22h.</span>
    <button class="acao pequena" onclick="entrarNaSala('geral')">Entrar na Sala geral</button></div></section>`;
}

const CHAVE_METAS_VISTAS = 'mm_metas_vistas';
let metasVistas = new Set();
try { metasVistas = new Set(JSON.parse(ler(CHAVE_METAS_VISTAS) || '[]')); } catch (e) {}
function marcarMetaVista(id) {
  if (metasVistas.has(id)) return;
  metasVistas.add(id);
  guardar(CHAVE_METAS_VISTAS, JSON.stringify([...metasVistas].slice(-300)));
}
const corDaPessoa = id => (Number(id) * 47) % 360;

function metasNaOrdem() {
  const outras = agora.metas.filter(m => !m.meu);
  return [...agora.metas.filter(m => m.meu), ...outras.filter(m => !metasVistas.has(m.id)), ...outras.filter(m => metasVistas.has(m.id))];
}

function cartaoMeta(m) {
  const visto = !m.meu && metasVistas.has(m.id);
  return `<button class="meta-cartao${visto ? ' vista' : ''}${m.feito ? ' feita' : ''}" style="--h:${corDaPessoa(m.autor.id)}"
      onclick="abrirVisorMetas(${m.id})" aria-label="${m.meu ? 'Sua meta' : `Meta de ${escapar(m.autor.nome)}`}: ${escapar(m.texto)}${m.feito ? ' (cumprida)' : ''}">
    <span class="meta-papel"><span class="meta-texto">${escapar(m.texto)}</span>${m.feito ? '<i class="meta-ok" aria-hidden="true">✓</i>' : ''}</span>
    ${bolha(m.meu ? { ...m.autor, foto: usuarioLogado.foto || m.autor.foto } : m.autor, 'meta-bolha')}
    <small>${m.meu ? 'Você' : escapar(m.autor.nome.split(' ')[0])}</small></button>`;
}

function htmlStories() {
  const lista = metasNaOrdem();
  const minha = lista.find(m => m.meu);
  const eu = { nome: usuarioLogado.username, foto: usuarioLogado.foto };
  const sozinho = !lista.some(m => !m.meu);
  return `<section class="faixa-metas" aria-label="Metas de hoje">
    <div class="metas-rolagem">
      ${minha ? '' : `<button class="meta-cartao nova" onclick="escreverMeta()" aria-label="Postar a sua meta de hoje">
        <span class="meta-papel"><span class="meta-mais">＋</span><span class="meta-texto">O que você vai estudar hoje?</span></span>
        ${bolha(eu, 'meta-bolha')}<small>Postar meta</small></button>`}
      ${lista.map(cartaoMeta).join('')}
      <button class="meta-cartao convite" onclick="convidarColegas()" aria-label="Chamar amigos para a comunidade">
        <span class="meta-papel"><span class="meta-mais"><svg class="ic" aria-hidden="true"><use href="#i-compartilhar"></use></svg></span><span class="meta-texto">${sozinho ? 'Chame a turma para postar também' : 'Chamar amigos'}</span></span>
        <small>Convidar</small></button>
    </div></section>`;
}

function htmlMetasConvite() {
  const exemplos = ['3 blocos de Matemática', 'Redação sobre o tema do ano', 'Revisar Fotossíntese'];
  return `<section class="faixa-metas" aria-label="Metas de hoje">
    <div class="metas-rolagem">
      ${exemplos.map((t, i) => `<button class="meta-cartao exemplo" style="--h:${corDaPessoa(i + 3)}" onclick="abrirConta('criar')" aria-label="Criar conta para ver as metas">
        <span class="meta-papel"><span class="meta-texto">${t}</span></span><span class="meta-bolha">?</span><small>Exemplo</small></button>`).join('')}
      <button class="meta-cartao nova" onclick="abrirConta('criar')"><span class="meta-papel"><span class="meta-mais">＋</span>
        <span class="meta-texto">Criar conta e postar a minha</span></span><small>Entrar</small></button>
    </div></section>`;
}

const TEMPO_POR_META = 6000;
const visor = { lista: [], i: 0, inicio: 0, gasto: 0, pausado: false, quadro: null };

function abrirVisorMetas(id) {
  visor.lista = metasNaOrdem();
  visor.i = Math.max(0, visor.lista.findIndex(m => m.id === id));
  let el = document.getElementById('visor-metas');
  if (!el) {
    el = document.createElement('div');
    el.id = 'visor-metas';
    el.className = 'visor-metas';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Metas de hoje');
    document.body.appendChild(el);
    let apertou = 0;
    el.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; apertou = Date.now(); visor.pausado = true; pausarVisor(); });
    el.addEventListener('pointerup', e => {
      if (e.target.closest('button') || !apertou) return;
      const rapido = Date.now() - apertou < 250;
      apertou = 0; visor.pausado = false;
      if (rapido) passarMeta(e.clientX < innerWidth * .33 ? -1 : 1); else seguirVisor();
    });
    el.addEventListener('pointercancel', () => { apertou = 0; visor.pausado = false; seguirVisor(); });
  }
  document.body.classList.add('com-visor');
  mostrarMetaNoVisor();
}

function mostrarMetaNoVisor() {
  const m = visor.lista[visor.i];
  if (!m) return fecharVisorMetas();
  if (!m.meu) marcarMetaVista(m.id);
  const el = document.getElementById('visor-metas');
  el.style.setProperty('--h', corDaPessoa(m.autor.id));
  const apoios = totalReacoes(m);
  el.innerHTML = `<div class="visor-barras">${visor.lista.map((x, k) => `<i><b style="width:${k < visor.i ? 100 : 0}%"></b></i>`).join('')}</div>
    <div class="visor-cabeca">${bolha(m.meu ? { ...m.autor, foto: usuarioLogado.foto || m.autor.foto } : m.autor, 'meta-bolha')}
      <button class="autor-link" onclick="fecharVisorMetas(); abrirPerfil(${m.autor.id})"><b>${m.meu ? 'Sua meta' : escapar(m.autor.nome)}</b></button>
      <small>${tempoAtras(m.created_at)}</small>
      <button class="visor-fechar" onclick="fecharVisorMetas()" aria-label="Fechar">✕</button></div>
    <div class="visor-cartaz">
      <small>${m.feito ? 'Meta de hoje' : 'Hoje eu vou estudar'}</small>
      <p>${escapar(m.texto)}</p>
      ${m.feito ? '<span class="visor-feito">✓ Cumprida</span>' : ''}
    </div>
    <div class="visor-rodape">${m.meu
      ? `${m.feito ? '' : '<button class="acao" onclick="fecharVisorMetas(); cumprirMeta()">✓ Cumpri!</button>'}
         <button class="acao discreta" onclick="fecharVisorMetas(); escreverMeta()">Trocar</button>
         <button class="acao discreta" onclick="fecharVisorMetas(); apagarAtividade(${m.id})">Apagar</button>
         <small>${apoios ? `${plural(apoios, 'pessoa apoiando', 'pessoas apoiando')} você` : 'Quem apoiar, você fica sabendo.'}</small>`
      : `<span class="visor-reacoes botoes-reacao">${botoesReacao(m)}</span>
         <small>Apoie! ${escapar(m.autor.nome.split(' ')[0])} recebe um aviso.</small>
         <button class="visor-mais" onclick="fecharVisorMetas(); denunciarAtividade(${m.id})">Denunciar</button>`}
    </div>`;
  visor.gasto = 0;
  seguirVisor();
}

function seguirVisor() {
  cancelAnimationFrame(visor.quadro);
  if (visor.pausado || !document.getElementById('visor-metas')) return;
  visor.inicio = performance.now() - visor.gasto;
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const passo = agoraMs => {
    if (!document.body.classList.contains('com-visor')) return;
    visor.gasto = agoraMs - visor.inicio;
    const barra = document.querySelectorAll('#visor-metas .visor-barras b')[visor.i];
    if (barra) barra.style.width = Math.min(100, 100 * visor.gasto / TEMPO_POR_META) + '%';
    if (visor.gasto >= TEMPO_POR_META && !reduzir) return passarMeta(1);
    visor.quadro = requestAnimationFrame(passo);
  };
  visor.quadro = requestAnimationFrame(passo);
}
function pausarVisor() { cancelAnimationFrame(visor.quadro); visor.gasto = performance.now() - visor.inicio; }

function passarMeta(direcao) {
  const novo = visor.i + direcao;
  if (novo < 0) { visor.gasto = 0; return seguirVisor(); }
  if (novo >= visor.lista.length) return fecharVisorMetas();
  visor.i = novo;
  mostrarMetaNoVisor();
}

function fecharVisorMetas() {
  cancelAnimationFrame(visor.quadro);
  document.body.classList.remove('com-visor');
  document.getElementById('visor-metas')?.remove();
  if (agora && agora.metas && usuarioLogado && comunidadeNaTela() && abaComunidade === 'agora') document.getElementById('metas-topo').innerHTML = htmlStories();
}
document.addEventListener('keydown', e => {
  if (!document.body.classList.contains('com-visor')) return;
  if (e.key === 'Escape') fecharVisorMetas();
  else if (e.key === 'ArrowRight') passarMeta(1);
  else if (e.key === 'ArrowLeft') passarMeta(-1);
});

const fotos = { lista: null, filtro: 'todos', mais: false, carregando: false, erro: null };

function htmlFotos() {
  const abas = [['todos', 'Todos'], ['seguindo', 'Quem eu sigo']].map(([id, n]) =>
    `<button aria-pressed="${fotos.filtro === id}" onclick="trocarFiltroFotos('${id}')">${n}</button>`).join('');
  let corpo;
  if (fotos.erro) corpo = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-tomada"></use></svg></span>${escapar(fotos.erro)}</div>`;
  else if (!fotos.lista) corpo = '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg></span>Carregando…</div>';
  else if (!fotos.lista.length) corpo = `<div class="vazio fotos-vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-camera"></use></svg></span>${fotos.filtro === 'seguindo'
    ? 'Quem você segue ainda não postou nada. Siga mais gente ou veja "Todos".'
    : 'Ninguém postou ainda. Seja a primeira pessoa: uma foto do caderno, um resumo ou uma conquista.'}</div>`;
  else corpo = fotos.lista.map(htmlFoto).join('')
    + (fotos.mais ? `<button class="acao discreta" style="margin:6px auto 0;display:block" onclick="carregarFotos(true)" ${fotos.carregando ? 'disabled' : ''}>Ver mais</button>` : '');
  return `<div class="titulo-bloco so-filtros"><div class="abas-feed">${abas}</div></div>
    <button class="postar-foto" onclick="abrirEditorPublicacao(null, 'comunidade')">${bolha({ nome: usuarioLogado.username, foto: usuarioLogado.foto })}
      <span>Poste uma foto do caderno, um resumo ou uma conquista…</span><b aria-hidden="true">＋</b></button>
    ${corpo}`;
}

function htmlFoto(p) {
  return `<article class="post-foto" id="foto-${p.id}">
    <header>${bolha(p.autor)}<span><button class="autor-link" onclick="abrirPerfil(${p.autor.id})"><b>${p.meu ? 'Você' : escapar(p.autor.nome)}</b></button>
      <small>${tempoAtras(p.created_at)}</small></span>
      ${p.pode_apagar ? `<button class="mais" onclick="acaoFoto(${p.id}, 'apagar')">Apagar</button>`
        : p.denunciei ? '<span class="mais">Denunciada</span>' : `<button class="mais" onclick="acaoFoto(${p.id}, 'denunciar')">Denunciar</button>`}
    </header>
    ${p.capa
      ? `<button class="foto-imagem" onclick="verFoto(${p.id})" aria-label="Abrir: ${escapar(p.titulo)}"><img src="${escapar(urlImagem(p.capa))}" alt="" loading="lazy" style="object-position:50% ${Number(p.capa_posicao)}%"></button>`
      : `<button class="foto-texto" style="--h:${corDaPessoa(p.autor.id)}" onclick="verFoto(${p.id})">${escapar(p.texto || p.titulo)}</button>`}
    <div class="foto-acoes"><button class="curtir${p.curti ? ' ligado' : ''}" onclick="curtirFoto(${p.id}, this)" aria-pressed="${p.curti}" aria-label="Curtir">
      <span aria-hidden="true">${p.curti ? '♥' : '♡'}</span> <b>${p.curtidas || ''}</b></button></div>
    <p class="foto-legenda"><b>${escapar(p.titulo)}</b>${p.capa && p.texto ? ` ${escapar(p.texto)}` : ''}</p>
  </article>`;
}

async function carregarFotos(maisAntigas) {
  if (fotos.carregando) return;
  fotos.carregando = true;
  const antes = maisAntigas && fotos.lista && fotos.lista.length ? `&antes=${fotos.lista[fotos.lista.length - 1].id}` : '';
  try {
    const d = await api(`/api/comunidade/fotos?filtro=${fotos.filtro}${antes}`);
    if (d.filtro === fotos.filtro) {
      fotos.lista = maisAntigas ? [...(fotos.lista || []), ...d.fotos] : d.fotos;
      fotos.mais = d.mais;
      fotos.erro = null;
    }
  } catch (e) { fotos.erro = e.daApi || SEM_SERVIDOR; }
  fotos.carregando = false;
  const alvo = document.getElementById('fotos-comunidade');
  if (alvo) alvo.innerHTML = htmlFotos();
}

function trocarFiltroFotos(filtro) {
  if (fotos.filtro === filtro) return;
  fotos.filtro = filtro;
  fotos.lista = null;
  document.getElementById('fotos-comunidade').innerHTML = htmlFotos();
  carregarFotos();
}

async function curtirFoto(id, botao) {
  const p = (fotos.lista || []).find(x => x.id === id);
  if (!p) return;
  p.curti = !p.curti; p.curtidas = Math.max(0, (p.curtidas || 0) + (p.curti ? 1 : -1));
  const desenhar = () => { const b = document.querySelector(`#foto-${id} .curtir`); if (b) b.outerHTML = htmlFoto(p).match(/<button class="curtir[\s\S]*?<\/button>/)[0]; };
  desenhar();
  try { Object.assign(p, await postar(`/api/publicacoes/${id}/curtir`)); }
  catch (e) { p.curti = !p.curti; p.curtidas += p.curti ? 1 : -1; avisoSim(e.daApi || SEM_SERVIDOR); }
  desenhar();
}

function verFoto(id) {
  const p = (fotos.lista || []).find(x => x.id === id);
  if (!p) return;
  perfilAberto = { perfil: { id: p.autor.id, nome: p.autor.nome }, publicacoes: [p], moderador: false, daComunidade: true };
  verPublicacao(id);
}

async function acaoFoto(id, acao) {
  if (acao === 'apagar' && !await confirmar('Apagar esta publicação? Não dá para desfazer.', { sim: 'Apagar', perigo: true })) return;
  if (acao === 'denunciar' && !await confirmar('Denunciar esta publicação? Com 3 denúncias ela some até a equipe revisar.', { sim: 'Denunciar' })) return;
  try {
    const d = await api(`/api/publicacoes/${id}${acao === 'apagar' ? '' : '/denunciar'}`, { method: acao === 'apagar' ? 'DELETE' : 'POST' });
    if (acao === 'denunciar') { avisoSim(d.message); const p = fotos.lista.find(x => x.id === id); if (p) p.denunciei = true; }
    else fotos.lista = fotos.lista.filter(x => x.id !== id);
    document.getElementById('fotos-comunidade').innerHTML = htmlFotos();
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

const botoesReacao = a => REACOES.map((e, i) =>
  `<button class="${a.minha === i ? 'minha' : ''}" onclick="reagir(${a.id}, ${i}, this)" title="${NOMES_REACOES[i]}">${e}${a.reacoes[i] ? ` <b>${a.reacoes[i]}</b>` : ''}</button>`).join('');
const resumoReacoes = a => REACOES.map((e, i) => a.reacoes[i] ? `<span class="pista" style="margin:0">${e} ${a.reacoes[i]}</span>` : '').join('');
const totalReacoes = a => a.reacoes.reduce((t, n) => t + n, 0);

function verMeta(id) {
  const m = agora.metas.find(x => x.id === id);
  if (!m) return;
  document.getElementById('titulo-meta').textContent = m.meu ? 'Sua meta de hoje' : `Meta de ${m.autor.nome}`;
  const apoios = totalReacoes(m);
  document.getElementById('conteudo-meta').innerHTML = `<div class="meta-grande">
    ${bolha(m.autor)}
    <small class="pista">${tempoAtras(m.created_at)}${m.feito ? ' · <b style="color:var(--certo)">cumprida ✓</b>' : ''}</small>
    <p>“${escapar(m.texto)}”</p>
    ${m.meu ? `<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px">
        ${m.feito ? '' : '<button class="acao" style="margin:0" onclick="cumprirMeta()">✓ Cumpri!</button>'}
        <button class="acao discreta" style="margin:0" onclick="escreverMeta()">Trocar a meta</button>
        <button class="acao discreta" style="margin:0" onclick="apagarAtividade(${m.id})">Apagar</button></div>
      <p class="pista" style="font-family:var(--fonte);font-size:.8rem">${apoios ? `${resumoReacoes(m)} · ${plural(apoios, 'pessoa apoiando', 'pessoas apoiando')} você` : 'Quando alguém apoiar, você recebe uma notificação.'}</p>`
    : `<div class="reacoes"><span class="botoes-reacao" style="display:contents">${botoesReacao(m)}</span></div>
      <p class="pista">Apoie! ${escapar(m.autor.nome)} recebe uma notificação${m.feito ? '' : ' e você fica sabendo quando a meta for cumprida'}.</p>
      <div style="margin-top:12px;display:flex;gap:8px;justify-content:center">
        <button class="acao discreta pequena" style="margin:0" onclick="fecharModal('modal-meta'); abrirPerfil(${m.autor.id})">Ver perfil</button>
        <button class="acao discreta pequena" style="margin:0" onclick="denunciarAtividade(${m.id})">Denunciar</button></div>`}
  </div>`;
  abrirModal('modal-meta');
}

function escreverMeta() {
  if (!usuarioLogado) return abrirConta('entrar');
  document.getElementById('titulo-meta').textContent = 'Sua meta de hoje';
  const atual = meuProgresso && meuProgresso.meta_hoje ? meuProgresso.meta_hoje.texto : '';
  document.getElementById('conteudo-meta').innerHTML = `<form onsubmit="salvarMeta(event)">
    <p class="pista" style="margin:0 0 10px">O que você vai estudar hoje? Quem estiver no site vê e pode apoiar. Contar para os outros ajuda a cumprir!</p>
    <input class="entrada-modal" id="texto-meta" maxlength="120" placeholder="Ex.: 3 blocos de Humanas e 1 redação" value="${escapar(atual)}" required>
    <div class="ideias-meta">${IDEIAS_META.map(i => `<button type="button" onclick="document.getElementById('texto-meta').value = this.textContent">${i}</button>`).join('')}</div>
    <div style="display:flex;justify-content:flex-end;margin-top:14px"><button class="acao" style="margin:0">Publicar meta</button></div>
  </form>`;
  abrirModal('modal-meta');
  setTimeout(() => document.getElementById('texto-meta')?.focus(), 50);
}

async function salvarMeta(evento) {
  evento.preventDefault();
  try {
    await postar('/api/comunidade/meta', { texto: document.getElementById('texto-meta').value });
    fecharModal('modal-meta');
    mostrarXp('Meta publicada! Bora cumprir!');
    if (comunidadeNaTela()) await desenharAgora(); else await atualizarMeuProgresso();
    oferecerAvisos('Quando alguém apoiar sua meta, você fica sabendo.');
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

async function cumprirMeta() {
  try {
    await postar('/api/comunidade/meta/feito');
    fecharModal('modal-meta');
    soltarConfete();
    mostrarXp('Meta cumprida! Quem apoiou vai ficar sabendo.');
    desenharAgora();
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

async function reagir(id, emoji, botao) {
  if (!usuarioLogado) return abrirConta('entrar');
  try {
    const d = await postar(`/api/atividades/${id}/reagir`, { emoji });
    const a = [...(agora.metas || []), ...(agora.atividades || [])].find(x => x.id === id);
    if (!a) return;
    a.reacoes = d.reacoes;
    a.minha = d.minha;
    botao.parentElement.innerHTML = botoesReacao(a);
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

async function apagarAtividade(id) {
  if (!await confirmar('Apagar isto da comunidade?', { sim: 'Apagar', perigo: true })) return;
  try { await api(`/api/atividades/${id}`, { method: 'DELETE' }); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  fecharModal('modal-meta');
  desenharAgora();
}

async function denunciarAtividade(id) {
  if (!await confirmar('Denunciar? Com 3 denúncias some da comunidade até a equipe revisar.', { sim: 'Denunciar' })) return;
  try { avisoSim((await postar(`/api/atividades/${id}/denunciar`)).message); } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
  fecharModal('modal-meta');
}

const boasVindasFechadas = () => Boolean(usuarioLogado) && ler(CHAVE_BOAS_VINDAS) === String(usuarioLogado.id);
function fecharBoasVindas() { guardar(CHAVE_BOAS_VINDAS, String(usuarioLogado.id)); desenharAgora(); }

function htmlBoasVindas() {
  if (!meuProgresso || meuProgresso.boas_vindas.completo || boasVindasFechadas()) return '';
  const passos = meuProgresso.boas_vindas.passos;
  const feitos = passos.filter(p => p.feito).length;
  const acao = {
    grupo: "feedAtual = 'grupos'; abrirComunidade('feed')",
    seguir: "(document.getElementById('bloco-colegas').firstElementChild ? document.getElementById('bloco-colegas') : document.getElementById('bloco-chegaram')).scrollIntoView({ behavior: 'smooth', block: 'center' })",
    questao: "irPara('treinar')",
    meta: 'escreverMeta()'
  };
  return `<section class="painel boas-vindas">
    <div class="topo-bv"><b><svg class="ic" aria-hidden="true"><use href="#i-mao"></use></svg> Seus primeiros passos na comunidade · ${feitos}/${passos.length}</b><button class="link-bloco" onclick="fecharBoasVindas()">Esconder</button></div>
    <div class="barra-xp"><i style="width:${Math.round(100 * feitos / passos.length)}%"></i></div>
    <div class="passos-bv">${passos.map((p, i) => `<button class="passo-bv${p.feito ? ' feito' : ''}" ${p.feito ? 'disabled' : `onclick="${acao[p.id]}"`}>
      <span class="marca-passo">${p.feito ? '✓' : i + 1}</span><span><b>${escapar(p.titulo)}</b><small>${escapar(p.detalhe)}</small></span></button>`).join('')}</div>
  </section>`;
}

async function seguirSugestao(id, botao) {
  botao.disabled = true;
  try {
    const d = await postar(`/api/perfil/${id}/seguir`);
    botao.textContent = d.sigo ? 'Seguindo ✓' : 'Seguir';
    botao.classList.toggle('discreta', d.sigo);
    atualizarMeuProgresso();
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
  botao.disabled = false;
}

const TEXTO_ATIVIDADE = {
  tri: a => { const [area, antes] = String(a.texto || '').split('|');
    return antes ? `subiu a nota TRI de ${escapar(area)} de ${escapar(antes)} para <b>${a.alvo_id}</b>` : `tirou a primeira nota TRI de ${escapar(area)}: <b>${a.alvo_id}</b>`; },
  dupla: a => `virou dupla de estudo com <b>${escapar(a.texto || 'alguém')}</b>`,
  desafio: a => `fez o desafio da semana e acertou <b>${escapar(a.texto)}</b>`,
  grupo: a => `entrou no grupo <b>${escapar(a.texto)}</b>`,
  pergunta: a => `perguntou: <button class="alvo" onclick="abrirPergunta(${Number(a.alvo_id)})">“${escapar(a.texto)}”</button>`,
  melhor_resposta: a => `teve a melhor resposta em <button class="alvo" onclick="abrirPergunta(${Number(a.alvo_id)})">“${escapar(a.texto)}”</button>`,
  sequencia: a => `chegou a <b>${a.alvo_id} dias seguidos</b> estudando`,
  arena: a => `venceu ${a.texto ? `<b>${escapar(a.texto)}</b>` : 'uma partida na <b>Arena</b>'} contra ${plural(Math.max(1, Number(a.alvo_id) - 1), 'pessoa', 'pessoas')} ⚡`,
  correcoes: a => `já corrigiu <b>${plural(a.alvo_id, 'redação', 'redações')}</b> da comunidade`,
  rumo: a => { const [marco, resto] = String(a.texto || '').split('|');
    if (marco === 'campeao') return `foi o <b>campeão da semana</b> no Rumo ao curso: +${escapar(resto)} pontos`;
    if (marco === 'podio') return `ficou no <b>pódio da semana</b> no Rumo ao curso: +${escapar(resto)} pontos`;
    const textos = { rumo_inicio: 'entrou na disputa do <b>Rumo ao curso</b> rumo a', rumo_200: 'está a menos de 200 pontos de',
      rumo_100: 'está a menos de 100 pontos de', rumo_50: 'está na reta final para', rumo_20: 'está a menos de 20 pontos de',
      rumo_passou: 'chegou na nota de corte de' };
    return `${textos[marco] || 'avançou rumo a'} <b>${escapar(resto || 'o curso')}</b>`; },
  pomodoros: a => `completou <b>${a.alvo_id} pomodoros</b> hoje${a.texto ? ` na sala ${escapar(a.texto)}` : ''}`
};

function htmlMeuProgresso() {
  const p = meuProgresso;
  if (!p) return '';
  const s = p.sequencia;
  const pct = Math.max(2, Math.round(100 * (p.xp - p.xp_do_nivel) / (p.xp_do_proximo - p.xp_do_nivel)));
  return `<section class="painel meu-progresso">
    <div class="linha-seq"><span class="fogo${s.hoje ? '' : ' apagado'}"><svg class="ic" aria-hidden="true"><use href="#i-fogo"></use></svg></span><div><b>${plural(s.dias, 'dia seguido', 'dias seguidos')}</b>
      <small>${s.hoje ? 'Hoje já conta! Volte amanhã para continuar.' : s.dias ? 'Estude hoje para não perder a sequência!' : 'Responda uma questão para começar a sua.'}</small></div></div>
    <div class="nivel"><b>Nível ${p.nivel} · ${escapar(p.titulo)}</b><span>${p.xp} / ${p.xp_do_proximo} XP</span></div>
    <div class="barra-xp"><i style="width:${pct}%"></i></div>
    ${p.selos.some(x => x.tem) ? `<div class="selos">${p.selos.filter(x => x.tem).map(x => `<span class="selo-conquista" title="${escapar(x.nome)}">${x.emoji}</span>`).join('')}</div>` : ''}
  </section>`;
}

async function desenharSalas() {
  if (salaAtual) return desenharSalaAberta();
  const alvo = document.getElementById('conteudo-comunidade');
  if (!usuarioLogado) { alvo.innerHTML = htmlConvite('Crie sua conta para estudar junto com a comunidade nas salas de estudo.'); return; }
  try { agora = await api('/api/comunidade/agora'); } catch (e) {  }
  if (abaComunidade !== 'salas' || salaAtual || !comunidadeNaTela()) return;
  const salas = (agora && agora.salas) || [];
  alvo.innerHTML = `<section class="painel faixa-pomodoro">
      <div class="fase"><b>Pomodoro coletivo: todo mundo no mesmo ritmo</b>
        <small>25 min de foco + 5 de pausa, começando na hora cheia e na meia hora. O chat só abre na pausa. Fique o foco inteiro e ganhe um pomodoro (+10 XP).</small></div>
      <span class="tempo" id="tempo-salas">…</span></section>
    <div class="grade-salas">${salas.map(s => `<button class="cartao-sala" onclick="entrarNaSala('${s.id}')">
      <span class="emoji">${s.emoji}</span><b>${escapar(s.nome)}</b>
      <small>${s.presentes ? `<span class="ponto-vivo"></span>${plural(s.presentes, 'pessoa estudando', 'pessoas estudando')}` : 'Ninguém agora. Comece você!'}</small>
      <small>${s.chat ? 'Chat na pausa' : 'Sem chat, só foco'}</small></button>`).join('')}</div>
    <p class="pista" style="margin-top:14px">Dica: dá para ficar na sala enquanto faz questões no Treinar. O pomodoro continua valendo.</p>`;
  garantirRelogio();
}

function entrarNaSala(id) {
  if (!usuarioLogado) return abrirConta('entrar');
  if (salaAtual !== id) { salaAtual = id; dadosSala = null; entradaSala = Date.now(); }
  abaComunidade = 'salas';
  sinalDePresenca().then(() => { if (salaAtual === id) buscarSala(); });
  irPara('comunidade');
}

function sairDaSala() {
  salaAtual = null; dadosSala = null;
  clearInterval(buscaSala); buscaSala = null;
  sinalDePresenca();
  desenharChipSala();
  if (abaComunidade === 'salas' && comunidadeNaTela()) { desenharSubabas(); desenharSalas(); }
}

function desenharSalaAberta() {
  const alvo = document.getElementById('conteudo-comunidade');
  if (!document.getElementById('relogio-sala')) {
    ultimaMensagem = 0;
    alvo.innerHTML = `
      <div class="titulo-bloco" style="margin-bottom:14px"><b id="nome-sala" style="font-size:1.2rem">Sala de estudo</b>
        <button class="acao discreta pequena" style="margin:0" onclick="sairDaSala()">Sair da sala</button></div>
      <div class="sala-aberta">
        <section class="painel relogio-sala" id="relogio-sala">
          <div class="anel-tempo"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="trilho-anel" cx="60" cy="60" r="52"/>
            <circle class="progresso-anel" id="anel-sala" cx="60" cy="60" r="52" stroke-dasharray="326.7" stroke-dashoffset="0"/></svg>
            <div class="centro"><b id="tempo-sala" role="timer">--:--</b><span id="fase-sala">foco</span></div></div>
          <div id="recado-sala" class="pista"></div>
          <div class="tomates" id="tomates-sala"></div>
          <div class="presentes" id="presentes-sala"></div>
        </section>
        <section class="painel chat-sala">
          <div class="topo-chat">Bate-papo <small id="info-chat"></small></div>
          <div class="mensagens" id="mensagens-sala"></div>
          <form id="form-chat" onsubmit="enviarMensagemSala(event)">
            <input class="entrada-modal" id="texto-chat" maxlength="300" autocomplete="off" aria-label="Mensagem">
            <button class="acao">Enviar</button></form>
        </section>
      </div>`;
  }
  garantirRelogio();
  buscarSala();
  clearInterval(buscaSala);
  buscaSala = setInterval(() => { if (document.visibilityState === 'visible' && document.getElementById('relogio-sala')) buscarSala(); }, 10000);
}

async function buscarSala() {
  const sala = salaAtual;
  if (!sala || !document.getElementById('relogio-sala')) return;
  let d;
  try { d = await api(`/api/salas/${sala}?depois=${ultimaMensagem}`); } catch (e) { return; }
  if (sala !== salaAtual || !document.getElementById('relogio-sala')) return;
  dadosSala = d;
  document.getElementById('nome-sala').textContent = `${d.sala.emoji} ${d.sala.nome}`;
  document.getElementById('presentes-sala').innerHTML = d.presentes.map(p =>
    `<button class="presente" onclick="abrirPerfil(${p.id})">${bolha(p)}<small>${escapar(p.id === usuarioLogado.id ? 'Você' : p.nome)}</small></button>`).join('');
  document.getElementById('tomates-sala').textContent = d.pomodoros_hoje
    ? `<svg class="ic" aria-hidden="true"><use href="#i-tomate"></use></svg> ${plural(d.pomodoros_hoje, 'pomodoro', 'pomodoros')} hoje` : 'Fique o foco inteiro para ganhar seu primeiro pomodoro de hoje';
  const lista = document.getElementById('mensagens-sala');
  const novas = d.mensagens.filter(m => !lista.querySelector(`.mensagem[data-id="${m.id}"]`));
  if (novas.length) {
    lista.querySelector('.chat-fechado')?.remove();
    lista.insertAdjacentHTML('beforeend', novas.map(htmlMensagem).join(''));
    ultimaMensagem = Math.max(ultimaMensagem, novas[novas.length - 1].id);
    lista.scrollTop = lista.scrollHeight;
  }
  atualizarChat();
}

function htmlMensagem(m) {
  const hora = new Date(m.created_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const acao = m.minha || (dadosSala && dadosSala.moderador)
    ? `<button class="acao-msg" onclick="acaoMensagem(${m.id}, 'apagar', this)">apagar</button>`
    : m.denunciei ? '' : `<button class="acao-msg" onclick="acaoMensagem(${m.id}, 'denunciar', this)">denunciar</button>`;
  return `<div class="mensagem${m.minha ? ' minha' : ''}" data-id="${m.id}"><b>${escapar(m.minha ? 'Você' : m.autor.nome)}</b><small>${hora}</small>${acao}<div>${escapar(m.texto)}</div></div>`;
}

async function acaoMensagem(id, acao, botao) {
  if (acao === 'denunciar' && !await confirmar('Denunciar esta mensagem? Com 3 denúncias ela some.', { sim: 'Denunciar' })) return;
  try {
    if (acao === 'apagar') { await api(`/api/salas/mensagens/${id}`, { method: 'DELETE' }); botao.closest('.mensagem').remove(); }
    else { avisoSim((await postar(`/api/salas/mensagens/${id}/denunciar`)).message); botao.remove(); }
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

function atualizarChat(f = faseLocal()) {
  const form = document.getElementById('form-chat');
  if (!form) return;
  const sala = dadosSala && dadosSala.sala;
  const input = document.getElementById('texto-chat');
  const fechado = !sala || !sala.chat || f.foco;
  input.disabled = fechado;
  form.querySelector('button').disabled = fechado;
  input.placeholder = !sala ? '' : !sala.chat ? 'Sala silenciosa: sem chat' : f.foco ? `Chat abre em ${mmss(f.resta)}` : 'Pausa! Conte como foi…';
  document.getElementById('info-chat').textContent = sala && sala.chat ? (f.foco ? 'fechado durante o foco' : 'aberto na pausa') : '';
  const lista = document.getElementById('mensagens-sala');
  const recado = !sala ? '' : !sala.chat ? '<b><svg class="ic" aria-hidden="true"><use href="#i-mudo"></use></svg> Silêncio total</b>Aqui não tem chat: só você, o caderno e o relógio.'
    : f.foco ? '<b><svg class="ic" aria-hidden="true"><use href="#i-fones"></use></svg> Foco agora</b>O bate-papo abre na pausa. Até lá, estude!' : '<b><svg class="ic" aria-hidden="true"><use href="#i-cafe"></use></svg> Pausa!</b>Conte o que estudou, tire uma dúvida rápida, dê um oi.';
  if (!lista.querySelector('.mensagem')) lista.innerHTML = `<div class="chat-fechado">${recado}</div>`;
}

async function enviarMensagemSala(evento) {
  evento.preventDefault();
  const input = document.getElementById('texto-chat');
  const texto = input.value.trim();
  if (!texto) return;
  try {
    await postar(`/api/salas/${salaAtual}/mensagens`, { texto });
    input.value = '';
    buscarSala();
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

function garantirRelogio() {
  if (!relogioComunidade) relogioComunidade = setInterval(tique, 1000);
  tique();
}

function tique() {
  const f = faseLocal();
  const listaSalas = document.getElementById('tempo-salas');
  if (listaSalas) listaSalas.textContent = `${f.foco ? 'Foco' : 'Pausa'} · ${mmss(f.resta)}`;
  if (salaAtual) {
    atualizarRelogioSala(f);
    desenharChipSala(f);
    if (faseAnterior && faseAnterior.foco !== f.foco) {
      bipe();
      atualizarChat(f);
      if (faseAnterior.foco && faseAnterior.ciclo === f.ciclo) terminouFoco(f);
    } else if (f.foco && document.getElementById('form-chat')) {
      document.getElementById('texto-chat').placeholder = dadosSala && dadosSala.sala.chat ? `Chat abre em ${mmss(f.resta)}` : document.getElementById('texto-chat').placeholder;
    }
  }
  faseAnterior = f;
  if (!salaAtual && !(listaSalas && comunidadeNaTela())) { clearInterval(relogioComunidade); relogioComunidade = null; }
}

function atualizarRelogioSala(f) {
  const tempo = document.getElementById('tempo-sala');
  if (!tempo) return;
  tempo.textContent = mmss(f.resta);
  document.getElementById('fase-sala').textContent = f.foco ? 'foco' : 'pausa';
  document.getElementById('relogio-sala').classList.toggle('pausa', !f.foco);
  document.getElementById('anel-sala').style.strokeDashoffset = (326.7 * (1 - f.resta / f.total)).toFixed(1);
  document.getElementById('recado-sala').textContent = !f.foco ? 'Pausa de 5 minutos: alongue, beba água e converse no chat.'
    : entradaSala <= f.inicio + 3 * 60000 ? 'Celular longe e foco total. Este pomodoro está valendo!'
    : 'Você chegou no meio deste foco: ele serve de aquecimento. O próximo vale.';
}

function terminouFoco(f) {
  if (entradaSala > f.inicio + 3 * 60000) return;
  const sala = salaAtual;
  setTimeout(async () => {
    if (salaAtual !== sala) return;
    try {
      const d = await postar(`/api/salas/${sala}/pomodoro`);
      mostrarXp(`Pomodoro completo! +${d.xp} XP`);
      buscarSala();
      atualizarMeuProgresso();
    } catch (e) {  }
  }, 3000 + Math.random() * 9000);
}

function bipe() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const som = ctx.createOscillator(), volume = ctx.createGain();
    som.frequency.value = 880;
    volume.gain.setValueAtTime(0.12, ctx.currentTime);
    volume.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    som.connect(volume).connect(ctx.destination);
    som.start(); som.stop(ctx.currentTime + 0.6);
    setTimeout(() => ctx.close(), 900);
  } catch (e) {  }
}

function desenharChipSala(f = faseLocal()) {
  const chip = document.getElementById('chip-sala');
  const vendoASala = comunidadeNaTela() && abaComunidade === 'salas';
  chip.classList.toggle('escondido', !salaAtual || vendoASala);
  if (salaAtual) chip.innerHTML = `<span class="ponto-vivo"></span>${f.foco ? 'Foco' : 'Pausa'} <b>${mmss(f.resta)}</b><small>voltar à sala</small>`;
}

async function desenharPerguntas(antes) {
  const alvo = document.getElementById('conteudo-comunidade');
  if (!usuarioLogado) { alvo.innerHTML = htmlConvite('Crie sua conta para tirar dúvidas com a comunidade e ajudar quem está travado.'); return; }
  const f = filtroPerguntas;
  if (!antes) {
    alvo.innerHTML = `<div class="topo-perguntas">
        <span class="dica">Tire dúvidas e ajude quem está travado. Responder vale <b>+5 XP</b>; se for escolhida a melhor, <b>+25</b>.</span>
        <button class="acao" onclick="abrirPerguntar()"><svg class="ic" aria-hidden="true"><use href="#i-mao"></use></svg> Fazer uma pergunta</button></div>
      <div class="abas-feed">${[[null, 'Todas as matérias'], ...AREAS_PERGUNTA].map(([id, n]) =>
        `<button aria-pressed="${f.area === id}" onclick="filtroPerguntas.area = ${id ? `'${id}'` : 'null'}; desenharPerguntas()">${n}</button>`).join('')}</div>
      <div class="abas-feed">${[['recentes', 'Recentes'], ['sem_resposta', 'Sem resposta'], ['resolvidas', 'Resolvidas'], ['minhas', 'Minhas']].map(([id, n]) =>
        `<button aria-pressed="${f.filtro === id}" onclick="filtroPerguntas.filtro = '${id}'; desenharPerguntas()">${n}</button>`).join('')}</div>
      <div id="lista-perguntas"><div class="vazio">Carregando…</div></div>`;
  }
  const lista = document.getElementById('lista-perguntas');
  try {
    const d = await api(`/api/perguntas?filtro=${f.filtro}${f.area ? '&area=' + f.area : ''}${antes ? '&antes=' + antes : ''}`);
    document.getElementById('mais-perguntas')?.remove();
    const html = d.perguntas.map(htmlCartaoPergunta).join('') + (d.mais
      ? `<button class="acao discreta" id="mais-perguntas" style="margin:6px auto 0;display:block" onclick="desenharPerguntas(${d.perguntas[d.perguntas.length - 1].id})">Carregar mais</button>` : '');
    if (antes) lista.insertAdjacentHTML('beforeend', html);
    else lista.innerHTML = html || `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-mao"></use></svg></span>${f.filtro === 'minhas' ? 'Você ainda não perguntou nada.' : f.filtro === 'sem_resposta' ? 'Todas as perguntas já têm resposta.' : 'Nenhuma pergunta por aqui ainda. Faça a primeira!'}</div>`;
  } catch (e) {
    lista.innerHTML = `<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  }
}

function htmlCartaoPergunta(p) {
  return `<button class="pergunta-cartao${p.oculto ? ' oculta' : ''}" onclick="abrirPergunta(${p.id})">
    <div class="linha-tags"><span class="tag">${escapar(NOME_AREA_PERGUNTA[p.area] || p.area)}</span>
      ${p.resolvida ? '<span class="selo-resolvida">✓ Resolvida</span>' : ''}${p.oculto ? '<span class="selo-oculto">Escondida por denúncias</span>' : ''}</div>
    <h3>${escapar(p.titulo)}</h3>${p.resumo ? `<p>${escapar(p.resumo)}${p.resumo.length >= 220 ? '…' : ''}</p>` : ''}
    <div class="rodape"><span>${escapar(p.autor.nome)} · ${tempoAtras(p.created_at)}</span>
      <span class="${p.respostas ? '' : 'zero'}">${p.respostas ? `<b>${p.respostas}</b> ${p.respostas === 1 ? 'resposta' : 'respostas'}` : 'Sem resposta ainda: ajude!'}</span></div>
  </button>`;
}

async function abrirPergunta(id) {
  fecharModal('modal-notificacoes');
  perguntaAberta = id;
  abaComunidade = 'perguntas';
  if (!comunidadeNaTela()) return irPara('comunidade');
  desenharSubabas();
  const alvo = document.getElementById('conteudo-comunidade');
  if (!alvo.querySelector('.pergunta-aberta')) alvo.innerHTML = '<div class="vazio">Carregando…</div>';
  let d;
  try { d = await api(`/api/perguntas/${id}`); } catch (e) {
    alvo.innerHTML = `<button class="link-bloco" onclick="trocarAbaComunidade('perguntas')">← Todas as perguntas</button><div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
    return;
  }
  if (perguntaAberta !== id) return;
  const p = d.pergunta;
  const n = d.respostas.length;
  alvo.innerHTML = `<button class="link-bloco" onclick="trocarAbaComunidade('perguntas')">← Todas as perguntas</button>
    <article class="painel pergunta-aberta" style="margin-top:12px">
      <div class="linha-tags" style="display:flex;gap:8px;align-items:center"><span class="tag">${escapar(NOME_AREA_PERGUNTA[p.area] || p.area)}</span>
        ${p.resolvida ? '<span class="selo-resolvida">✓ Resolvida</span>' : ''}${p.oculto ? '<span class="selo-oculto">Escondida por denúncias</span>' : ''}</div>
      <h2>${escapar(p.titulo)}</h2>
      ${p.texto ? `<div class="texto">${escapar(p.texto)}</div>` : ''}
      <div class="post-autor" style="margin:0">${bolha(p.autor)}<span><button class="autor-link" style="font-weight:700" onclick="abrirPerfil(${p.autor.id})">${escapar(p.autor.nome)}</button>
        <small class="pista" style="display:block;margin:0">${tempoAtras(p.created_at)}</small></span></div>
      <div class="acoes-resposta" style="margin-top:12px">
        ${p.pode_apagar ? `<button class="leve" onclick="acaoPergunta('apagar-pergunta', ${p.id}, ${p.id})">Apagar</button>` : ''}
        ${!p.minha && !p.denunciei ? `<button class="leve" onclick="acaoPergunta('denunciar-pergunta', ${p.id}, ${p.id})">Denunciar</button>` : ''}
        ${p.oculto && d.moderador ? `<button class="leve" onclick="acaoPergunta('restaurar-pergunta', ${p.id}, ${p.id})">Restaurar</button>` : ''}
      </div>
    </article>
    <div class="rotulo-galeria" style="margin-top:22px">${n ? `${n} ${n === 1 ? 'resposta' : 'respostas'}` : 'Nenhuma resposta ainda'}</div>
    ${p.minha && n && !p.resolvida ? '<p class="pista">Alguma resposta te ajudou? Marque como a melhor: quem ajudou ganha +25 XP e fica sabendo.</p>' : ''}
    ${d.respostas.map(r => htmlRespostaPergunta(r, p, d.moderador)).join('')}
    ${!n && !p.minha ? '<p class="pista">Seja a primeira pessoa a ajudar!</p>' : ''}
    <form class="painel escrever-resposta" onsubmit="enviarRespostaPergunta(event, ${p.id})">
      <textarea class="caixa-texto" id="texto-resposta-pergunta" maxlength="2000" required
        placeholder="${p.minha ? 'Complemente a sua pergunta ou agradeça quem ajudou…' : 'Explique como você resolveria. Passo a passo ajuda mais!'}"></textarea>
      <button class="acao" id="botao-responder-pergunta">Responder</button></form>`;
}

function htmlRespostaPergunta(r, p, moderador) {
  return `<div class="resposta-pergunta${r.melhor ? ' melhor' : ''}${r.oculto ? ' oculta' : ''}">${bolha(r.autor)}<div>
    ${r.melhor ? '<span class="selo-melhor"><svg class="ic" aria-hidden="true"><use href="#i-medalha"></use></svg> Melhor resposta, escolhida por quem perguntou</span>' : ''}
    <div><button class="autor-link" style="font-weight:700" onclick="abrirPerfil(${r.autor.id})">${escapar(r.autor.nome)}</button>
      ${r.autor_admin ? '<span class="selo-equipe">equipe</span>' : ''} <small>${tempoAtras(r.created_at)}${r.oculto ? ' · escondida por denúncias' : ''}</small></div>
    <div class="texto">${escapar(r.texto)}</div>
    <div class="acoes-resposta">
      ${r.minha ? (r.uteis ? `<span class="pista" style="margin:0"><svg class="ic" aria-hidden="true"><use href="#i-joinha"></use></svg> ${plural(r.uteis, 'pessoa achou útil', 'pessoas acharam útil')}</span>` : '')
        : `<button class="${r.achei_util ? 'ligado' : ''}" onclick="utilResposta(${r.id}, ${p.id})"><svg class="ic" aria-hidden="true"><use href="#i-joinha"></use></svg> Útil${r.uteis ? ` · ${r.uteis}` : ''}</button>`}
      ${p.minha && !r.minha ? `<button class="marcar" onclick="marcarMelhor(${p.id}, ${r.id}, ${r.melhor})">${r.melhor ? 'Desmarcar melhor' : '<svg class="ic" aria-hidden="true"><use href="#i-medalha"></use></svg> Marcar como melhor'}</button>` : ''}
      ${r.pode_apagar ? `<button class="leve" onclick="acaoPergunta('apagar-resposta', ${r.id}, ${p.id})">Apagar</button>` : ''}
      ${!r.minha && !r.denunciei ? `<button class="leve" onclick="acaoPergunta('denunciar-resposta', ${r.id}, ${p.id})">Denunciar</button>` : ''}
      ${r.oculto && moderador ? `<button class="leve" onclick="acaoPergunta('restaurar-resposta', ${r.id}, ${p.id})">Restaurar</button>` : ''}
    </div></div></div>`;
}

const ACOES_PERGUNTA = {
  'apagar-pergunta': { texto: 'Apagar a sua pergunta e todas as respostas dela?', sim: 'Apagar', perigo: true, metodo: 'DELETE', rota: id => `/api/perguntas/${id}` },
  'denunciar-pergunta': { texto: 'Denunciar esta pergunta? Com 3 denúncias ela sai do ar até a equipe revisar.', sim: 'Denunciar', rota: id => `/api/perguntas/pergunta/${id}/denunciar` },
  'restaurar-pergunta': { rota: id => `/api/perguntas/pergunta/${id}/restaurar` },
  'apagar-resposta': { texto: 'Apagar esta resposta?', sim: 'Apagar', perigo: true, metodo: 'DELETE', rota: id => `/api/perguntas/respostas/${id}` },
  'denunciar-resposta': { texto: 'Denunciar esta resposta? Com 3 denúncias ela sai do ar até a equipe revisar.', sim: 'Denunciar', rota: id => `/api/perguntas/resposta/${id}/denunciar` },
  'restaurar-resposta': { rota: id => `/api/perguntas/resposta/${id}/restaurar` }
};

async function acaoPergunta(acao, id, perguntaId) {
  const a = ACOES_PERGUNTA[acao];
  if (a.texto && !await confirmar(a.texto, { sim: a.sim, perigo: a.perigo })) return;
  try {
    const d = await api(a.rota(id), { method: a.metodo || 'POST', body: '{}' });
    if (acao.startsWith('denunciar')) avisoSim(d.message);
  } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  if (acao === 'apagar-pergunta') trocarAbaComunidade('perguntas');
  else abrirPergunta(perguntaId);
}

async function utilResposta(id, perguntaId) {
  try { await postar(`/api/perguntas/respostas/${id}/util`); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  abrirPergunta(perguntaId);
}

async function marcarMelhor(perguntaId, respostaId, eraMelhor) {
  try { await postar(`/api/perguntas/${perguntaId}/melhor`, { resposta_id: respostaId }); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  if (!eraMelhor) mostrarXp('Valeu! Quem ajudou ganhou +25 XP.');
  abrirPergunta(perguntaId);
}

async function enviarRespostaPergunta(evento, perguntaId) {
  evento.preventDefault();
  const botao = document.getElementById('botao-responder-pergunta');
  botao.disabled = true;
  try {
    await postar(`/api/perguntas/${perguntaId}/respostas`, { texto: document.getElementById('texto-resposta-pergunta').value });
    mostrarXp('Resposta publicada! Obrigado por ajudar.');
    abrirPergunta(perguntaId);
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
    botao.disabled = false;
  }
}

function abrirPerguntar() {
  if (!usuarioLogado) return abrirConta('entrar');
  areaNovaPergunta = filtroPerguntas.area;
  desenharAreasPerguntar();
  document.getElementById('titulo-pergunta').value = '';
  document.getElementById('texto-pergunta').value = '';
  abrirModal('modal-perguntar');
  setTimeout(() => document.getElementById('titulo-pergunta').focus(), 50);
}

function desenharAreasPerguntar() {
  document.getElementById('areas-perguntar').innerHTML = AREAS_PERGUNTA.map(([id, n]) =>
    `<button type="button" aria-pressed="${areaNovaPergunta === id}" onclick="areaNovaPergunta = '${id}'; desenharAreasPerguntar()">${n}</button>`).join('');
}

async function enviarPergunta(evento) {
  evento.preventDefault();
  if (!areaNovaPergunta) return avisoSim('Escolha a matéria da pergunta.');
  const botao = document.getElementById('botao-perguntar');
  botao.disabled = true;
  try {
    const d = await postar('/api/perguntas', {
      area: areaNovaPergunta,
      titulo: document.getElementById('titulo-pergunta').value,
      texto: document.getElementById('texto-pergunta').value
    });
    fecharModal('modal-perguntar');
    mostrarXp('Pergunta publicada! Você recebe um aviso quando responderem.');
    await abrirPergunta(d.id);
    oferecerAvisos('Assim que alguém responder sua pergunta, você fica sabendo.');
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
  botao.disabled = false;
}
