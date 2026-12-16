const API_URL = ['localhost', '127.0.0.1'].includes(location.hostname)
  ? 'http://localhost:3000'
  : 'https://enem-api-cbo6.onrender.com';

(() => {
  const enviados = new Set();
  const mandar = (mensagem, onde) => {
    const m = String(mensagem || '').slice(0, 300);
    if (!m || enviados.has(m) || enviados.size >= 5) return;
    enviados.add(m);
    const aberta = document.querySelector('main.pagina:not(.escondido)');
    try {
      fetch(`${API_URL}/api/erros`, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mensagem: m, onde: String(onde || '').slice(0, 200), tela: aberta ? aberta.id.replace('tela-', '') : '' }) }).catch(() => {});
    } catch (e) { /* aviso de erro nunca pode dar erro */ }
  };
  window.addEventListener('error', e => {
    if (!e.message) return;
    mandar(e.message, `${(e.filename || '').split('/').pop().split('?')[0]}:${e.lineno || 0}`);
  });
  window.addEventListener('unhandledrejection', e => {
    const r = e.reason;
    mandar(r && r.message ? r.message : String(r), r && r.stack ? (String(r.stack).split('\n')[1] || '').trim().split('/').pop() : '');
  });
})();

const SEM_SERVIDOR = 'Não consegui falar com o servidor. Ele pode estar acordando (leva até 1 minuto) ou fora do ar. Tente de novo daqui a pouco.';

// Ícones desenhados em SVG: emoji muda de desenho em cada sistema e
// destoa do resto da interface.
const svg = (miolo) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${miolo}</svg>`;

const AREAS = [
  { id: 'linguagens', nome: 'Linguagens', cor: '#e8893a', figuras: [['pessoa', 'center 38%'], ['machado', 'center 30%'], ['shakespeare', 'center 32%']],
    sobre: 'Língua Portuguesa, Literatura, Estrangeira e Artes.',
    icone: svg('<path d="M12 6.5C12 5 10.5 3.5 7 3.5S2 4.5 2 4.5v13s1.5-1 5-1 5 1.5 5 1.5"/><path d="M12 6.5C12 5 13.5 3.5 17 3.5s5 1 5 1v13s-1.5-1-5-1-5 1.5-5 1.5z"/><path d="M12 6.5v12"/>') },

  { id: 'humanas', nome: 'Ciências Humanas', cor: '#d9568c', figuras: [['pegaso', '15% 42%'], ['globo', 'center 35%'], ['estatua.webp', 'center 40%']],
    sobre: 'História, Geografia, Filosofia e Sociologia.',
    icone: svg('<path d="M2.5 9.5 12 3.5l9.5 6"/><path d="M4.5 9.5v9M9.5 9.5v9M14.5 9.5v9M19.5 9.5v9"/><path d="M2.5 18.5h19M3.5 21.5h17"/>') },

  { id: 'natureza', nome: 'Ciências da Natureza', cor: '#17a97a', figuras: [['einstein', 'center 52%'], ['newton', 'center 30%'], ['darwin', 'center 30%']],
    sobre: 'Biologia, Física e Química.',
    icone: svg('<circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="10" ry="4.4"/><ellipse cx="12" cy="12" rx="10" ry="4.4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.4" transform="rotate(120 12 12)"/>') },

  { id: 'matematica', nome: 'Matemática', cor: '#4a7fe0', figuras: [['pitagoras', 'center 20%'], ['arquimedes', 'center 35%'], ['euclides', 'center 35%']],
    sobre: 'Matemática e suas tecnologias.',
    icone: svg('<path d="M4 2.8v16.4a1 1 0 0 0 1 1h16.2"/><path d="M7.6 16.2 11 10.8l3.1 2.9 4.6-7.3"/>') }
];

const CHAVE_TOKEN = 'mm_token';
const CHAVE_USUARIO = 'mm_usuario';
const CHAVE_TEMA = 'mm_tema';
const CHAVE_PROGRESSO = 'mm_progresso';
const CHAVE_RESPOSTAS = 'mm_respostas';
const MINIMO_TRI = 5;
let notasTri = {};
let ultimaGravacao = Promise.resolve();

let usuarioLogado = null;
let modoConta = 'entrar';
let materiaAtual = null;
let questaoAtual = null;
let respondida = false;
let progresso = {};

function escapar(texto) {
  const d = document.createElement('div');
  d.textContent = texto == null ? '' : String(texto);
  return d.innerHTML;
}

function formatarEnunciado(texto) {
  return escapar(texto)
    .replace(/!\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/g, '<img src="$1" alt="Imagem da questão" loading="lazy">')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(“"])_([^_\n<>]{2,200}?)_(?=[\s.,;:)”"!?]|$)/g, '$1<em>$2</em>')
    .replace(/&lt;(\/?)(sub|sup|br)\s*\/?&gt;/gi, '<$1$2>')
    .replace(/\\([[\]_*#()\\])/g, '$1');
}

function guardar(chave, valor) {
  try { valor === null ? localStorage.removeItem(chave) : localStorage.setItem(chave, valor); } catch (e) {}
  if (CHAVE_DA_CONTA.test(chave)) avisarPreferencia();
}
var CHAVE_DA_CONTA = /^mm_(tema|cores|estilo|nivel_bloco|embalo_bloco)$/;
var trazendoPreferencias = false, esperaPreferencias = null;
function preferenciasDoAparelho() {
  const p = {};
  ['mm_tema', 'mm_cores', 'mm_estilo', 'mm_nivel_bloco', 'mm_embalo_bloco'].forEach(c => { const v = ler(c); if (v != null) p[c] = v; });
  return p;
}
function avisarPreferencia() {
  let logado = false;
  try { logado = !!usuarioLogado; } catch (e) { return; }
  if (!logado || trazendoPreferencias) return;
  clearTimeout(esperaPreferencias);
  esperaPreferencias = setTimeout(() => {
    fetch(`${API_URL}/api/preferencias`, { method: 'PUT', headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
      body: JSON.stringify({ preferencias: preferenciasDoAparelho() }) }).catch(() => {});
  }, 1500);
}
async function trazerPreferencias() {
  if (!usuarioLogado) return;
  let p = null;
  try {
    const r = await fetch(`${API_URL}/api/preferencias`, { headers: cabecalhoAuth() });
    if (!r.ok) return;
    p = (await r.json()).preferencias;
  } catch (e) { return; }
  if (!p || !Object.keys(p).length) { avisarPreferencia(); return; }
  let mudou = false;
  trazendoPreferencias = true;
  for (const [c, v] of Object.entries(p)) {
    if (CHAVE_DA_CONTA.test(c) && typeof v === 'string' && ler(c) !== v) { guardar(c, v); mudou = true; }
  }
  trazendoPreferencias = false;
  if (!mudou) return;
  try {
    const salvas = JSON.parse(ler(CHAVE_CORES));
    if (salvas && COR_VALIDA.test(salvas.principal) && COR_VALIDA.test(salvas.secundaria)) {
      cores = { principal: salvas.principal, secundaria: salvas.secundaria, fundo: COR_VALIDA.test(salvas.fundo) ? salvas.fundo : null };
    }
  } catch (e) {}
  aplicarEstilo(estiloGuardado());
  aplicarTema(ler(CHAVE_TEMA) || 'escuro');
}
function ler(chave) {
  try { return localStorage.getItem(chave); } catch (e) { return null; }
}

function aplicarTema(tema) {
  document.documentElement.dataset.tema = tema;
  guardar(CHAVE_TEMA, tema);
  aplicarCores();
  if (!document.getElementById('painel-aparencia').classList.contains('escondido')) desenharAparencia();
}

const CHAVE_CORES = 'mm_cores';
const PALETAS = [
  { nome: 'Preto & Verde', principal: '#22c55e', secundaria: '#86efac' },
  { nome: 'Preto & Bege', principal: '#c8a96e', secundaria: '#e4cfa3' },
  { nome: 'Roxo', principal: '#6d5efc', secundaria: '#8b7cff' },
  { nome: 'Azul', principal: '#2563eb', secundaria: '#38bdf8' },
  { nome: 'Verde', principal: '#059669', secundaria: '#34d399' },
  { nome: 'Rosa', principal: '#db2777', secundaria: '#f472b6' },
  { nome: 'Laranja', principal: '#ea580c', secundaria: '#fbbf24' }
];
const COR_VALIDA = /^#[0-9a-f]{6}$/i;
const FUNDOS = [
  { nome: 'Tema', cor: null },
  { nome: 'Marinho', cor: '#0f172a' },
  { nome: 'Floresta', cor: '#0f1d17' },
  { nome: 'Vinho', cor: '#1f0e14' },
  { nome: 'Grafite', cor: '#1c1d21' },
  { nome: 'Creme', cor: '#f6f0e4' },
  { nome: 'Lavanda', cor: '#efecf8' },
  { nome: 'Menta', cor: '#e9f4ee' },
  { nome: 'Rosé', cor: '#f8ecef' },
  { nome: 'Céu', cor: '#e8f1f9' }
];

const TEMAS_PRONTOS = [
  { nome: 'Oceano', fundo: '#0b1d2e', principal: '#2a9df4', secundaria: '#5eead4' },
  { nome: 'Floresta', fundo: '#0f1d17', principal: '#2fa36b', secundaria: '#a3e635' },
  { nome: 'Pôr do sol', fundo: '#24121a', principal: '#f97316', secundaria: '#fbbf24' },
  { nome: 'Aurora', fundo: '#0d1626', principal: '#34d399', secundaria: '#a78bfa' },
  { nome: 'Meia-noite', fundo: '#0b1020', principal: '#6d7cff', secundaria: '#38bdf8' },
  { nome: 'Neon roxo', fundo: '#150a24', principal: '#d946ef', secundaria: '#8b5cf6' },
  { nome: 'Matrix', fundo: '#060d08', principal: '#22c55e', secundaria: '#86efac' },
  { nome: 'Cyber rosa', fundo: '#170a1c', principal: '#ff3d9a', secundaria: '#22d3ee' },
  { nome: 'Sakura', fundo: '#fbeef2', principal: '#db5c8a', secundaria: '#f4a6c0' },
  { nome: 'Lavanda', fundo: '#efecf8', principal: '#8b74e8', secundaria: '#a78bfa' },
  { nome: 'Menta', fundo: '#e9f4ee', principal: '#1f9d6b', secundaria: '#5fcfa0' },
  { nome: 'Papel', fundo: '#f7f3ea', principal: '#b08a4c', secundaria: '#c8a96e' }
];

let cores = { ...PALETAS[0], fundo: null };
try {
  const salvas = JSON.parse(ler(CHAVE_CORES));
  if (salvas && COR_VALIDA.test(salvas.principal) && COR_VALIDA.test(salvas.secundaria)) {
    cores = { principal: salvas.principal, secundaria: salvas.secundaria,
              fundo: COR_VALIDA.test(salvas.fundo) ? salvas.fundo : null };
  }
} catch (e) {}

const paraRgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const paraHex = rgb => '#' + rgb.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
function luminancia(hex) {
  const [r, g, b] = paraRgb(hex).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contraste(a, b) {
  const [x, y] = [luminancia(a), luminancia(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}
function misturar(a, b, t) {
  const [ra, rb] = [paraRgb(a), paraRgb(b)];
  return paraHex(ra.map((v, i) => v + (rb[i] - v) * t));
}
function legivelSobre(cor, fundo, texto) {
  for (let t = 0; t <= 1; t += 0.05) {
    const c = misturar(cor, texto, t);
    if (contraste(c, fundo) >= 4.5) return c;
  }
  return texto;
}
const comAlfa = (hex, a) => `rgba(${paraRgb(hex).join(', ')}, ${a})`;

const VARS_DE_FUNDO = ['--fundo', '--superficie', '--superficie-2', '--borda', '--texto', '--texto-fraco', '--brilho-topo'];

function coresDoFundo(base) {
  const escuro = contraste(base, '#ffffff') >= contraste(base, '#000000');
  const ponta = escuro ? '#000000' : '#ffffff';
  const texto = escuro ? misturar('#ffffff', base, 0.06) : misturar('#000000', base, 0.12);
  let fundo = base;
  let ajustado = false;
  for (let t = 0.05; contraste(texto, fundo) < 7 && t <= 1; t += 0.05) { fundo = misturar(base, ponta, t); ajustado = true; }
  const superficie = misturar(fundo, '#ffffff', escuro ? 0.05 : 0.6);
  const superficie2 = misturar(fundo, '#ffffff', escuro ? 0.09 : 0.3);
  const borda = escuro ? misturar(fundo, '#ffffff', 0.17) : misturar(fundo, '#000000', 0.12);
  return {
    tema: escuro ? 'escuro' : 'claro',
    ajustado,
    vars: {
      '--fundo': fundo,
      '--superficie': superficie,
      '--superficie-2': superficie2,
      '--borda': borda,
      '--texto': texto,
      '--texto-fraco': legivelSobre(misturar(texto, fundo, 0.42), superficie, texto),
      '--brilho-topo': comAlfa(superficie, 0.86)
    }
  };
}

function aplicarCores() {
  const raiz = document.documentElement;
  const extras = {};
  if (cores.fundo) {
    const f = coresDoFundo(cores.fundo);
    raiz.dataset.tema = f.tema;
    for (const [nome, valor] of Object.entries(f.vars)) raiz.style.setProperty(nome, valor);
    Object.assign(extras, f.vars);
    const aviso = document.getElementById('aviso-fundo');
    if (aviso) aviso.textContent = f.ajustado
      ? 'ajustamos um pouco o tom para o texto continuar legível'
      : 'o texto se ajusta sozinho para continuar legível';
  } else {
    for (const nome of VARS_DE_FUNDO) raiz.style.removeProperty(nome);
  }
  const estilo = getComputedStyle(raiz);
  const fundo = estilo.getPropertyValue('--fundo').trim();
  const texto = estilo.getPropertyValue('--texto').trim();
  const { principal, secundaria } = cores;
  const sobre = ['#ffffff', '#17130d'].sort((a, b) =>
    Math.min(contraste(b, principal), contraste(b, secundaria)) -
    Math.min(contraste(a, principal), contraste(a, secundaria)))[0];
  const vars = {
    '--marca': principal,
    '--marca-forte': secundaria,
    '--marca-suave': comAlfa(principal, 0.15),
    '--marca-sombra': comAlfa(principal, 0.32),
    '--marca-texto': COR_VALIDA.test(fundo) && COR_VALIDA.test(texto) ? legivelSobre(secundaria, fundo, texto) : secundaria,
    '--sobre-marca': sobre
  };
  for (const [nome, valor] of Object.entries(vars)) raiz.style.setProperty(nome, valor);
  // Privacidade e Termos leem isto para usar as mesmas cores.
  guardar('mm_cores_css', JSON.stringify({ ...vars, ...extras }));
}

function salvarCores() {
  guardar(CHAVE_CORES, JSON.stringify(cores));
  aplicarCores();
  desenharAparencia();
}

function sairDaSerra() {
  if (document.documentElement.dataset.estilo !== 'serra') return;
  guardar(CHAVE_ESTILO, 'classico');
  aplicarEstilo('classico');
}

function tirarImagemParaCor() {
  if (!imagemValida(ler(CHAVE_IMAGEM))) return;
  try { localStorage.removeItem(CHAVE_IMAGEM); } catch (e) {}
  aplicarImagemFundo();
}

function escolherFundo(cor) {
  if (cor !== null && !COR_VALIDA.test(cor)) return;
  sairDaSerra();
  tirarImagemParaCor();
  cores.fundo = cor;
  salvarCores();
}

function escolherTema(tema) {
  sairDaSerra();
  tirarImagemParaCor();
  cores.fundo = null;
  guardar(CHAVE_CORES, JSON.stringify(cores));
  aplicarTema(tema);
}

function escolherCor(qual, valor) {
  if (!COR_VALIDA.test(valor)) return;
  sairDaSerra();
  cores[qual] = valor;
  salvarCores();
}

function escolherPaleta(i) {
  sairDaSerra();
  cores.principal = PALETAS[i].principal;
  cores.secundaria = PALETAS[i].secundaria;
  salvarCores();
}

function escolherTemaPronto(i) {
  const t = TEMAS_PRONTOS[i];
  if (!t) return;
  sairDaSerra();
  tirarImagemParaCor();
  cores = { principal: t.principal, secundaria: t.secundaria, fundo: t.fundo };
  salvarCores();
}
function restaurarCores() {
  cores = { ...PALETAS[0], fundo: null };
  salvarCores();
}

function desenharAparencia() {
  const estilo = document.documentElement.dataset.estilo || 'classico';
  document.getElementById('estilo-classico').classList.toggle('ativo', estilo === 'classico');
  document.getElementById('estilo-serra').classList.toggle('ativo', estilo === 'serra');
  document.getElementById('lista-temas').innerHTML = TEMAS_PRONTOS.map((t, i) => {
    const ativa = estilo === 'classico' && t.fundo === cores.fundo && t.principal === cores.principal && t.secundaria === cores.secundaria;
    return `<button class="tema-pronto${ativa ? ' ativa' : ''}" onclick="escolherTemaPronto(${i})" aria-pressed="${ativa}">
      <i style="background:${t.fundo}"><u style="background:${t.principal}"></u><u style="background:${t.secundaria}"></u></i>${escapar(t.nome)}</button>`;
  }).join('');
  const tema = document.documentElement.dataset.tema;
  document.getElementById('tema-escuro').classList.toggle('ativo', !cores.fundo && tema === 'escuro');
  document.getElementById('tema-claro').classList.toggle('ativo', !cores.fundo && tema === 'claro');
  document.getElementById('cor-principal').value = cores.principal;
  document.getElementById('cor-fundo').value = cores.fundo ||
    getComputedStyle(document.documentElement).getPropertyValue('--fundo').trim();
  document.getElementById('lista-fundos').innerHTML = FUNDOS.map(f => {
    const ativo = (f.cor || null) === (cores.fundo || null) ? ' ativa' : '';
    if (!f.cor) {
      return `<button class="fundo-op${ativo}" onclick="escolherFundo(null)" title="Fundo padrão do tema"
        style="background:linear-gradient(135deg, #0e0d0b 50%, #f3ece0 50%);color:#a79d8c">${f.nome}</button>`;
    }
    const v = coresDoFundo(f.cor).vars;
    return `<button class="fundo-op${ativo}" onclick="escolherFundo('${f.cor}')" title="${f.nome}"
      style="background:${v['--fundo']};color:${v['--texto-fraco']}">${f.nome}</button>`;
  }).join('');
  document.getElementById('cor-secundaria').value = cores.secundaria;
  document.getElementById('lista-paletas').innerHTML = PALETAS.map((p, i) => `
    <button class="paleta${p.principal === cores.principal && p.secundaria === cores.secundaria ? ' ativa' : ''}"
      onclick="escolherPaleta(${i})">
      <i style="background:linear-gradient(135deg, ${p.principal}, ${p.secundaria})"></i>${escapar(p.nome)}
    </button>`).join('');
}

// ===================== IMAGEM DE FUNDO =====================
// Enviada: reduzida e guardada só no navegador (nunca vai ao servidor).
// Link: só endereços https, testados antes de usar.
const CHAVE_IMAGEM = 'mm_fundo_img';
const CHAVE_VEU = 'mm_fundo_veu';
const CHAVE_ENQUADRE = 'mm_fundo_enquadre';
let imagemDoFundo = null;

function lerEnquadre() {
  try {
    const e = JSON.parse(ler(CHAVE_ENQUADRE));
    if (e && e.src === (ler(CHAVE_IMAGEM) || '').slice(-80)) return e;
  } catch (x) {  }
  return null;
}
function salvarEnquadre(e) {
  guardar(CHAVE_ENQUADRE, JSON.stringify({ ...e, src: (ler(CHAVE_IMAGEM) || '').slice(-80) }));
}

function posicionarFundo() {
  const el = document.getElementById('fundo-imagem');
  if (!el || el.hidden || !imagemDoFundo) return;
  const e = lerEnquadre() || { x: 0.5, y: 0.4, zoom: 1 };
  const vw = window.innerWidth, vh = window.innerHeight;
  const escala = Math.max(vw / imagemDoFundo.w, vh / imagemDoFundo.h) * Math.max(1, e.zoom || 1);
  const dw = imagemDoFundo.w * escala, dh = imagemDoFundo.h * escala;
  const { x, y } = e.caixa ? centroDaCaixa(e.caixa, vw / dw, vh / dh) : e;
  const esquerda = Math.min(0, Math.max(vw - dw, vw / 2 - x * dw));
  const topo = Math.min(0, Math.max(vh - dh, vh / 2 - y * dh));
  el.style.setProperty('--fundo-tamanho', `${dw}px ${dh}px`);
  el.style.setProperty('--fundo-posicao', `${esquerda}px ${topo}px`);
  return { vw, vh, dw, dh, esquerda, topo };
}
window.addEventListener('resize', posicionarFundo);

function centroDaCaixa(c, fracaoW, fracaoH) {
  const eixo = (ini, fim, fracao) => (fim - ini <= fracao ? (ini + fim) / 2 : ini - 0.03 + fracao / 2);
  return { x: eixo(c.x0, c.x1, fracaoW), y: eixo(c.y0, c.y1, fracaoH) };
}

function focoAutomatico(img) {
  try {
    const W = 96, H = Math.max(1, Math.round(96 * img.naturalHeight / img.naturalWidth));
    const tela = document.createElement('canvas');
    tela.width = W; tela.height = H;
    const ctx = tela.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, W, H);
    const px = ctx.getImageData(0, 0, W, H).data;
    const cinza = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) cinza[i] = px[i * 4] * 0.3 + px[i * 4 + 1] * 0.59 + px[i * 4 + 2] * 0.11;
    const energia = new Float32Array(W * H);
    let soma = 0, n = 0;
    for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) {
      const i = y * W + x;
      const v = Math.abs(cinza[i + 1] - cinza[i - 1]) + Math.abs(cinza[i + W] - cinza[i - W]);
      energia[i] = v; soma += v; n++;
    }
    const corte = (soma / Math.max(1, n)) * 1.3;
    let total = 0;
    const porLinha = new Float32Array(H), porColuna = new Float32Array(W);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const v = energia[y * W + x];
      if (v <= corte) continue;
      total += v; porLinha[y] += v; porColuna[x] += v;
    }
    if (total <= 0) throw new Error('imagem lisa');
    const faixa = (lista, tamanho) => {
      let acc = 0, ini = 0, fim = tamanho - 1;
      for (let i = 0; i < tamanho; i++) { acc += lista[i]; if (acc >= total * 0.04) { ini = i; break; } }
      acc = 0;
      for (let i = tamanho - 1; i >= 0; i--) { acc += lista[i]; if (acc >= total * 0.04) { fim = i; break; } }
      return [ini / tamanho, (fim + 1) / tamanho];
    };
    const [x0, x1] = faixa(porColuna, W), [y0, y1] = faixa(porLinha, H);
    return { caixa: { x0, x1, y0, y1 } };
  } catch (x) {
    return img.naturalHeight > img.naturalWidth ? { caixa: { x0: 0.2, x1: 0.8, y0: 0.08, y1: 0.95 } } : { x: 0.5, y: 0.45 };
  }
}

function carregarParaAnalise(src) {
  return new Promise(ok => {
    const img = new Image();
    if (!src.startsWith('data:')) img.crossOrigin = 'anonymous';
    img.onload = () => ok(img);
    img.onerror = () => testarImagem(src).then(ok, () => ok(null));
    img.src = src;
  });
}

async function enquadrarSozinho() {
  const src = ler(CHAVE_IMAGEM);
  if (!imagemValida(src)) return;
  const img = await carregarParaAnalise(src);
  if (!img) return;
  const zoom = Number(document.getElementById('zoom-fundo')?.value || 100) / 100;
  salvarEnquadre({ ...focoAutomatico(img), zoom: document.getElementById('ajuste-fundo').hidden ? 1 : zoom });
  posicionarFundo();
}

let arrasto = null;
function abrirAjusteFundo() {
  if (!imagemDoFundo) return;
  fecharAparencia();
  const caixa = document.getElementById('ajuste-fundo');
  caixa.hidden = false;
  document.body.classList.add('ajustando-fundo');
  document.getElementById('zoom-fundo').value = Math.round(((lerEnquadre() || {}).zoom || 1) * 100);
  caixa.onpointerdown = ev => {
    caixa.setPointerCapture(ev.pointerId);
    arrasto = { x: ev.clientX, y: ev.clientY };
  };
  caixa.onpointermove = ev => {
    if (!arrasto) return;
    const p = posicionarFundo();
    const e = lerEnquadre() || { x: 0.5, y: 0.4, zoom: 1 };
    const cx = (p.vw / 2 - p.esquerda) / p.dw, cy = (p.vh / 2 - p.topo) / p.dh;
    salvarEnquadre({ ...e, x: cx - (ev.clientX - arrasto.x) / p.dw, y: cy - (ev.clientY - arrasto.y) / p.dh });
    arrasto = { x: ev.clientX, y: ev.clientY };
    posicionarFundo();
  };
  caixa.onpointerup = caixa.onpointercancel = () => { arrasto = null; };
  caixa.onwheel = ev => {
    ev.preventDefault();
    const z = document.getElementById('zoom-fundo');
    z.value = Math.min(300, Math.max(100, Number(z.value) - Math.sign(ev.deltaY) * 10));
    zoomDoAjuste(z.value);
  };
}

function zoomDoAjuste(valor) {
  const p = posicionarFundo();
  const e = lerEnquadre() || { x: 0.5, y: 0.4, zoom: 1 };
  const cx = p ? (p.vw / 2 - p.esquerda) / p.dw : e.x, cy = p ? (p.vh / 2 - p.topo) / p.dh : e.y;
  salvarEnquadre({ x: cx, y: cy, zoom: Number(valor) / 100 });
  posicionarFundo();
}

function fecharAjusteFundo() {
  document.getElementById('ajuste-fundo').hidden = true;
  document.body.classList.remove('ajustando-fundo');
  abrirAparencia();
  trocarAbaAparencia('imagem');
}

function recadoImagem(texto, tipo) {
  const el = document.getElementById('recado-imagem');
  el.className = 'pista ' + (tipo || '');
  el.innerHTML = texto;
}

function imagemValida(src) {
  if (typeof src !== 'string') return false;
  if (src.startsWith('data:image/jpeg;base64,')) return /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(src);
  try {
    const u = new URL(src);
    return u.protocol === 'https:' && src.length <= 2000 && !/["'()\\\s]/.test(src);
  } catch (e) { return false; }
}

function aplicarImagemFundo() {
  const el = document.getElementById('fundo-imagem');
  const src = ler(CHAVE_IMAGEM);
  const ativa = imagemValida(src);
  el.hidden = !ativa;
  el.style.setProperty('--fundo-img', ativa ? `url(${JSON.stringify(src)})` : 'none');
  if (ativa && el.dataset.src !== src) {
    el.dataset.src = src;
    imagemDoFundo = null;
    carregarParaAnalise(src).then(img => {
      if (!img || el.dataset.src !== src || !img.naturalHeight) return;
      imagemDoFundo = { w: img.naturalWidth, h: img.naturalHeight };
      if (!lerEnquadre()) salvarEnquadre({ ...focoAutomatico(img), zoom: 1 });
      posicionarFundo();
    });
  }
  posicionarFundo();
  document.body.classList.toggle('com-imagem', ativa);
  const veu = Number(ler(CHAVE_VEU)) || 70;
  document.documentElement.style.setProperty('--veu', String(Math.min(Math.max(veu, 30), 90) / 100));
  const controle = document.getElementById('controle-veu');
  if (controle) {
    controle.classList.toggle('escondido', !ativa);
    document.getElementById('veu-imagem').value = 100 - veu;
  }
}

function salvarImagem(src) {
  sairDaSerra();
  try { localStorage.setItem(CHAVE_IMAGEM, src); return true; } catch (e) { return false; }
}

function ajustarVeu(visibilidade) {
  guardar(CHAVE_VEU, String(100 - Number(visibilidade)));
  aplicarImagemFundo();
}

function testarImagem(src) {
  return new Promise((ok, falha) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = falha;
    img.src = src;
  });
}

async function usarLinkImagem() {
  const link = document.getElementById('link-imagem').value.trim();
  if (!imagemValida(link) || link.startsWith('data:')) {
    recadoImagem('Esse endereço não parece uma imagem. Use um link que comece com <b>https://</b>.', 'ruim');
    return;
  }
  recadoImagem('Carregando a imagem…');
  try {
    await testarImagem(link);
  } catch (e) {
    recadoImagem('Não consegui abrir essa imagem. Se veio do Pinterest, use <b>Copiar endereço da imagem</b> ' +
      '(o link da página não funciona). Ou baixe a imagem e use <b>Enviar imagem</b>.', 'ruim');
    return;
  }
  if (!salvarImagem(link)) { recadoImagem('Não consegui guardar a imagem neste navegador.', 'ruim'); return; }
  aplicarImagemFundo();
  recadoImagem('Imagem aplicada! Ajuste a visibilidade se o texto ficar difícil de ler.', 'bom');
}

async function enviarImagemFundo(input) {
  const arquivo = input.files && input.files[0];
  input.value = '';
  if (!arquivo) return;
  if (!arquivo.type.startsWith('image/')) { recadoImagem('Esse arquivo não é uma imagem.', 'ruim'); return; }
  if (arquivo.size > 25 * 1024 * 1024) { recadoImagem('Imagem grande demais (máximo 25 MB).', 'ruim'); return; }
  recadoImagem('Preparando a imagem…');
  try {
    // Lido como data: (e não blob:), que a política de segurança da página já permite.
    const original = await new Promise((ok, falha) => {
      const leitor = new FileReader();
      leitor.onload = () => ok(leitor.result);
      leitor.onerror = falha;
      leitor.readAsDataURL(arquivo);
    });
    const img = await testarImagem(original);
    for (const [lado, qualidade] of [[2400, 0.8], [1600, 0.78], [1280, 0.7], [960, 0.65]]) {
      const escala = Math.min(1, lado / Math.max(img.naturalWidth, img.naturalHeight));
      const tela = document.createElement('canvas');
      tela.width = Math.round(img.naturalWidth * escala);
      tela.height = Math.round(img.naturalHeight * escala);
      tela.getContext('2d').drawImage(img, 0, 0, tela.width, tela.height);
      const dados = tela.toDataURL('image/jpeg', qualidade);
      if (dados.length < 1.8 * 1024 * 1024 && salvarImagem(dados)) {
        aplicarImagemFundo();
        recadoImagem('Imagem aplicada! Ajuste a visibilidade se o texto ficar difícil de ler.', 'bom');
        return;
      }
    }
    recadoImagem('Não coube no armazenamento do navegador. Tente uma imagem menor.', 'ruim');
  } catch (e) {
    recadoImagem('Não consegui ler essa imagem. Tente outra (JPG ou PNG).', 'ruim');
  }
}

function removerImagemFundo() {
  try { localStorage.removeItem(CHAVE_IMAGEM); } catch (e) {}
  aplicarImagemFundo();
  recadoImagem('Imagem removida.');
}

// ===================== ESTILO =====================
// "Serra" deixa o site com o visual da tela de entrada. A serra é a mesma
// desenhada lá: copiamos o desenho para uma camada fixa atrás do site.
const CHAVE_ESTILO = 'mm_estilo';

function aplicarEstilo(estilo) {
  const serra = estilo === 'serra';
  if (serra) document.documentElement.dataset.estilo = 'serra';
  else delete document.documentElement.dataset.estilo;
  let camada = document.getElementById('fundo-serra');
  if (serra && !camada) {
    camada = document.createElement('div');
    camada.id = 'fundo-serra';
    camada.setAttribute('aria-hidden', 'true');
    camada.appendChild(document.querySelector('.entrada-serra').cloneNode(true)).removeAttribute('class');
    document.body.prepend(camada);
  }
  if (camada) camada.hidden = !serra;
}

function estiloGuardado() {
  return ler(CHAVE_ESTILO) === 'serra' ? 'serra' : 'classico';
}

function escolherEstilo(estilo) {
  guardar(CHAVE_ESTILO, estilo === 'serra' ? 'serra' : 'classico');
  aplicarEstilo(estilo);
  desenharAparencia();
}

function abrirAparencia() {
  aplicarImagemFundo();
  desenharAparencia();
  document.getElementById('painel-aparencia').classList.remove('escondido');
  trocarAbaAparencia(abaAparencia, true);
}

const ABAS_APARENCIA = ['estilo', 'cores', 'imagem'];
let abaAparencia = 'estilo';

function trocarAbaAparencia(aba, semAnimar) {
  abaAparencia = aba;
  for (const a of ABAS_APARENCIA) {
    const botao = document.getElementById('aba-ap-' + a);
    const ativa = a === aba;
    botao.setAttribute('aria-selected', ativa);
    botao.tabIndex = ativa ? 0 : -1;
    document.getElementById('ap-' + a).hidden = !ativa;
  }
  posicionarRisco(semAnimar);
}

function posicionarRisco(semAnimar) {
  const botao = document.getElementById('aba-ap-' + abaAparencia);
  const risco = document.getElementById('risco-aba');
  if (semAnimar) risco.style.transition = 'none';
  const largura = botao.offsetWidth * .56;
  risco.style.width = largura + 'px';
  risco.style.transform = `translateX(${botao.offsetLeft + (botao.offsetWidth - largura) / 2}px)`;
  if (semAnimar) { risco.offsetWidth; risco.style.transition = ''; }
}

document.querySelector('.abas-aparencia').addEventListener('keydown', e => {
  const passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!passo) return;
  const i = (ABAS_APARENCIA.indexOf(abaAparencia) + passo + ABAS_APARENCIA.length) % ABAS_APARENCIA.length;
  trocarAbaAparencia(ABAS_APARENCIA[i]);
  document.getElementById('aba-ap-' + ABAS_APARENCIA[i]).focus();
});
addEventListener('resize', () => {
  const painel = document.getElementById('painel-aparencia');
  if (painel && !painel.classList.contains('escondido')) posicionarRisco(true);
});

function fecharAparencia() {
  document.getElementById('painel-aparencia').classList.add('escondido');
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') fecharAparencia(); });

function iniciarTema() {
  const salvo = ler(CHAVE_TEMA);
  if (salvo) return aplicarTema(salvo);
  aplicarTema('escuro');
}

function irPara(tela) {
  ['treinar', 'aula', 'trilha', 'questao', 'resultado', 'simulado', 'prova', 'desafio', 'reels', 'explorar', 'comunidade', 'feed', 'perfil', 'config', 'mensagens', 'arena', 'redacao', 'rumo'].forEach(t => {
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
  marcarMenuFixo();
  document.getElementById('btn-menu').classList.toggle('no-menu', treinando && !['trilha', 'aula'].includes(tela) || ['simulado', 'prova', 'arena', 'redacao', 'config'].includes(tela));
  if (tela !== 'prova') pararRelogioProva();
  if (tela === 'simulado') abrirSimulado();
  if (tela !== 'questao') pararCronometro();
  window.scrollTo(0, 0);
  if (tela === 'trilha') desenharTrilha();
  if (tela === 'treinar') { desenharQuadrosTreinar(); desenharRumoFio(); desenharAreas(); desenharGuia(); desenharPulso(); }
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
  arena: 'arena', redacao: 'redacao', reels: 'reels', mensagens: 'mensagens', desafio: 'desafio', rumo: 'rumo' };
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

function cabecalhoAuth() {
  const t = ler(CHAVE_TOKEN);
  return t ? { 'Authorization': 'Bearer ' + t } : {};
}

function desenharPerfil() {
  iniciarSino();
  carregarJunto();
  iniciarComunidade();
  const botao = document.getElementById('btn-perfil');
  if (usuarioLogado && usuarioLogado.foto) {
    botao.innerHTML = `<img src="${escapar(urlImagem(usuarioLogado.foto))}" alt="">`;
    botao.title = usuarioLogado.username + ' — meu perfil';
  } else if (usuarioLogado) {
    botao.textContent = (usuarioLogado.username || '?').trim().charAt(0).toUpperCase();
    botao.title = usuarioLogado.username + ' — meu perfil';
  } else {
    botao.textContent = '?';
    botao.title = 'Entrar ou criar conta';
  }
  document.getElementById('avatar-aba').innerHTML = botao.innerHTML;
  document.getElementById('nome-aba-perfil').textContent = usuarioLogado ? (usuarioLogado.username || 'Perfil') : 'Entrar';
}

function abrirConfiguracoes() {
  if (usuarioLogado) abrirConta('logado'); else abrirConta('entrar');
}

function abrirFeedback() {
  document.getElementById('recado-feedback').innerHTML = '';
  abrirModal('modal-feedback');
  document.getElementById('texto-feedback').focus();
}

async function enviarFeedback() {
  const campo = document.getElementById('texto-feedback');
  const recado = document.getElementById('recado-feedback');
  const texto = campo.value.trim();
  if (texto.length < 3) { recado.innerHTML = '<p class="pista">Escreva um pouquinho mais.</p>'; return; }
  const tipo = document.querySelector('input[name="tipo-feedback"]:checked')?.value || 'outro';
  const tela = (document.querySelector('main.pagina:not(.escondido)')?.id || '').replace('tela-', '');
  const botao = document.getElementById('btn-enviar-feedback');
  botao.disabled = true;
  try {
    const r = await postar('/api/feedback', { texto, tipo, tela });
    campo.value = '';
    fecharModal('modal-feedback');
    avisoSim(r.message);
  } catch (e) {
    recado.innerHTML = `<p class="pista">${escapar(e.daApi || SEM_SERVIDOR)}</p>`;
  } finally { botao.disabled = false; }
}

function cliqueNoPerfil() {
  if (usuarioLogado) abrirMeuPerfil(); else abrirConta('entrar');
}

// Entrar, criar conta, esqueci e nova senha aparecem na tela de entrada, por
// cima do site. Já logado, a conta e as configurações têm uma página só delas.
function abrirConta(modo, mostrar = true) {
  if (modo === 'logado') {
    prepararConta();
    irPara('config');
    return;
  }
  abrirFormularioConta(modo, mostrar);
}

function prepararConta() {
  document.getElementById('conta-inicial').textContent = (usuarioLogado.username || '?').charAt(0).toUpperCase();
  document.getElementById('conta-nome-exibido').textContent = usuarioLogado.username;
  document.getElementById('conta-email-exibido').textContent = usuarioLogado.email;
  // Conta criada pelo Google não tem senha: confirma digitando o e-mail.
  const semSenha = usuarioLogado.tem_senha === false;
  const campoExcluir = document.getElementById('excluir-senha');
  document.getElementById('rotulo-excluir').textContent = semSenha ? 'Digite seu e-mail para confirmar' : 'Confirme sua senha';
  campoExcluir.type = semSenha ? 'email' : 'password';
  campoExcluir.autocomplete = semSenha ? 'off' : 'current-password';
  campoExcluir.value = '';
  document.getElementById('recado-excluir').innerHTML = '';
  document.querySelector('.zona-perigo').open = false;
  desenharStatusEmail();
  desenharPainelAvisos();
  desenharPreferenciaMensagens();
  desenharPainelAdmin();
}

function abrirFormularioConta(modo, mostrar) {
  modoConta = modo;
  const m = MODOS_CONTA[modo];
  const tem = campo => m.campos.includes(campo);
  for (const campo of ['nome', 'email', 'senha', 'aceite']) {
    document.getElementById('campo-' + campo).classList.toggle('escondido', !tem(campo));
  }
  document.getElementById('conta-nome').required = tem('nome');
  document.getElementById('conta-email').required = tem('email');
  document.getElementById('conta-senha').required = tem('senha');

  const senhaNova = modo === 'criar' || modo === 'redefinir';
  document.getElementById('titulo-entrada').textContent = m.titulo;
  document.getElementById('sub-entrada').textContent = m.sub;
  document.getElementById('area-google').classList.toggle('escondido', !googleLigado || !['entrar', 'criar'].includes(modo));
  if (['entrar', 'criar'].includes(modo) && typeof ligarGoogle === 'function') ligarGoogle();
  document.getElementById('botao-conta').textContent = m.botao;
  document.getElementById('rotulo-senha').textContent = modo === 'redefinir' ? 'Nova senha' : 'Senha';
  document.getElementById('conta-senha').autocomplete = senhaNova ? 'new-password' : 'current-password';
  document.getElementById('pista-senha').textContent = senhaNova ? 'Ao menos 8 caracteres, com letras e números.' : '';
  document.getElementById('pista-email').textContent = modo === 'criar' ? 'Conferimos se o domínio existe de verdade.' : '';
  document.getElementById('recado-conta').innerHTML = '';
  document.getElementById('form-conta').reset();
  document.getElementById('alternar-conta').innerHTML = m.alternar;
  document.getElementById('link-esqueci').classList.toggle('escondido', modo !== 'entrar');
  mostrarSenha(false);

  if (mostrar) abrirEntrada();
}

const pc3d = (() => {
  // Celular: metade das partículas, para não pesar.
  // Versão leve (3.000 pontos desenhados sem a placa de vídeo) para aparelho
  // fraco ou com economia de dados; também entra sozinha se a completa travar.
  const conexao = navigator.connection || {};
  let leve = /[?&]entrada=leve/.test(location.search) || conexao.saveData === true
    || (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
  let N, POEIRA;
  const definirTamanho = () => {
    N = leve ? 3000 : innerWidth < 700 ? 14000 : 26000;
    POEIRA = leve ? 150 : innerWidth < 700 ? 350 : 600;
  };
  definirTamanho();
  const R = Math.random;
  const gauss = () => (R() + R() + R() - 1.5) / 1.5;
  const rotX = (p, a) => [p[0], p[1] * Math.cos(a) - p[2] * Math.sin(a), p[1] * Math.sin(a) + p[2] * Math.cos(a)];
  const rotY = (p, a) => [p[0] * Math.cos(a) + p[2] * Math.sin(a), p[1], -p[0] * Math.sin(a) + p[2] * Math.cos(a)];
  let poeira = null;

  function gerar(fn) {
    if (!poeira) poeira = Array.from({ length: POEIRA }, () => [(R() * 2 - 1) * 2.2, (R() * 2 - 1) * 1.2, (R() * 2 - 1) * .8]);
    const a = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const p = i < POEIRA ? poeira[i] : fn(i);
      a[i * 3] = p[0]; a[i * 3 + 1] = p[1]; a[i * 3 + 2] = p[2];
    }
    return emOrdem(a);
  }

  function emOrdem(a) {
    const M = N - POEIRA, idx = new Uint32Array(M), FAIXA = 96;
    for (let k = 0; k < M; k++) idx[k] = POEIRA + k;
    idx.sort((p, q) => a[p * 3 + 1] - a[q * 3 + 1]);
    for (let k = 0; k < M; k += FAIXA) idx.subarray(k, Math.min(M, k + FAIXA)).sort((p, q) => a[p * 3] - a[q * 3]);
    const b = new Float32Array(a.length);
    b.set(a.subarray(0, POEIRA * 3));
    for (let k = 0; k < M; k++) {
      const de = idx[k] * 3, para = (POEIRA + k) * 3;
      b[para] = a[de]; b[para + 1] = a[de + 1]; b[para + 2] = a[de + 2];
    }
    return b;
  }

  function deDesenho(desenhar, escala, prof) {
    const T = 256, c = document.createElement('canvas'); c.width = c.height = T;
    const g = c.getContext('2d'); g.fillStyle = '#fff'; desenhar(g, T);
    const d = g.getImageData(0, 0, T, T).data, cheio = (x, y) => d[(y * T + x) * 4 + 3] > 128;
    const miolo = [], borda = [];
    for (let y = 1; y < T - 1; y++) for (let x = 1; x < T - 1; x++) {
      if (!cheio(x, y)) continue;
      miolo.push(x, y);
      if (!cheio(x + 1, y) || !cheio(x - 1, y) || !cheio(x, y + 1) || !cheio(x, y - 1)) borda.push(x, y);
    }
    if (miolo.length < 400) return null;
    return gerar(() => {
      const naBorda = R() < .4, arr = naBorda ? borda : miolo, k = Math.floor(R() * arr.length / 2) * 2;
      const x = (arr[k] + R() - T / 2) / (T / 2) * escala, y = -(arr[k + 1] + R() - T / 2) / (T / 2) * escala;
      return [x, y, naBorda ? (R() * 2 - 1) * prof : (R() < .5 ? -1 : 1) * prof];
    });
  }

  const nuvem = () => gerar(() => [gauss() * 2.2, gauss() * 1.3, gauss() * 1.2]);

  function livro() {
    return gerar(() => {
      const r = R(), s = R() < .5 ? -1 : 1;
      let p;
      const folha = (u, v, camada) => [s * (.03 + u * (.92 - camada * .03)), v * (.62 - camada * .02),
        .22 * Math.sin(Math.min(1, u * 1.8) * Math.PI / 2) - .12 - camada * .1];
      if (r < .5) {
        let u = R(), v = R() * 2 - 1;
        if (R() < .4) { v = Math.round(v * 8) / 8 * .86 + (R() - .5) * .012; u = .12 + R() * (.55 + .2 * Math.abs(Math.sin(v * 13))); }
        p = folha(u, v, 0);
      } else if (r < .7) {
        const L = R(), q = R();
        p = q < .5 ? folha(1, R() * 2 - 1, L) : folha(R(), q < .75 ? -1 : 1, L);
      } else if (r < .8) {
        p = [s * R() * .98, (R() * 2 - 1) * .66, -.24 + .06 * Math.sin(R() * Math.PI)];
      } else {
        const th = [.3, .62, 2.6][Math.floor(R() * 3)], u = R(), v = R() * 2 - 1;
        p = [Math.cos(th) * u * .9, v * .6, -.1 + Math.sin(th) * u * .9 - .12 * Math.sin(u * Math.PI)];
      }
      p = rotX(p, -.62);
      return [p[0] * .95, p[1] * .95 - .2, p[2] * .95 - .25];
    });
  }

  function fatias() {
    const n = 16, Rr = .78;
    return gerar(() => {
      const j = Math.floor(R() * n), y = -Rr + (j + .5) * 2 * Rr / n, rr = Math.sqrt(Rr * Rr - y * y), a = R() * Math.PI * 2;
      const k = R() < .7 ? rr * (.9 + .1 * R()) : rr * Math.sqrt(R());
      return rotX([Math.cos(a) * k + Math.sin(j * 2.3) * .09, y + (j >= n / 2 ? .08 : -.02), Math.sin(a) * k], .3);
    });
  }

  function globo() {
    return gerar(() => {
      let u = R() * 2 - 1, a = R() * Math.PI * 2;
      const q = R();
      if (q < .12) u = Math.round(u * 4) / 4;
      else if (q < .24) a = Math.round(a / (Math.PI / 6)) * Math.PI / 6;
      const k = Math.sqrt(1 - u * u), r = .72 * (R() < .9 ? 1 : Math.cbrt(R()));
      return [Math.cos(a) * k * r, u * r, Math.sin(a) * k * r];
    });
  }

  const BRASIL = [[-60.7,5.2],[-59.8,4.4],[-57.9,4.0],[-55.9,2.5],[-54.0,2.2],[-51.6,4.2],[-50.4,1.8],[-49.9,1.0],[-48.5,-1.2],
    [-47.3,-0.6],[-45.3,-1.3],[-44.3,-2.5],[-41.8,-2.9],[-39.9,-2.8],[-38.5,-3.7],[-37.2,-4.7],[-35.4,-5.2],[-34.8,-7.1],
    [-35.1,-9.0],[-36.4,-10.5],[-37.4,-11.6],[-38.5,-13.0],[-39.0,-15.0],[-39.2,-17.7],[-39.7,-19.6],[-40.9,-21.6],[-42.0,-22.9],
    [-43.2,-23.0],[-44.7,-23.3],[-46.3,-24.0],[-47.9,-25.1],[-48.6,-26.4],[-48.7,-28.5],[-50.2,-30.9],[-52.1,-32.2],[-53.4,-33.7],
    [-53.5,-32.6],[-55.6,-31.0],[-57.6,-30.2],[-56.0,-28.5],[-54.6,-27.3],[-53.8,-27.1],[-54.6,-25.6],[-54.3,-24.0],[-55.4,-23.9],
    [-55.8,-22.3],[-57.9,-22.1],[-58.1,-20.1],[-57.6,-18.0],[-58.4,-16.3],[-60.2,-16.2],[-60.4,-13.7],[-62.2,-13.1],[-63.9,-12.5],
    [-65.3,-11.0],[-66.6,-9.9],[-68.6,-11.0],[-70.6,-11.0],[-70.5,-9.5],[-72.7,-9.4],[-73.9,-7.3],[-73.1,-5.8],[-72.9,-5.2],
    [-70.6,-4.2],[-69.9,-4.2],[-69.4,-1.2],[-69.8,1.7],[-67.8,1.9],[-66.9,1.2],[-65.5,0.7],[-64.0,1.8],[-63.4,3.9],[-62.0,4.1]];
  const MAPA = (lon, lat) => [(lon + 53.5) * .043, (lat + 14) * .043];
  function brasil() {
    const pol = BRASIL.map(([a, b]) => MAPA(a, b));
    const dentro = (x, y) => {
      let c = false;
      for (let i = 0, j = pol.length - 1; i < pol.length; j = i++) {
        const [xi, yi] = pol[i], [xj, yj] = pol[j];
        if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
      }
      return c;
    };
    return gerar(() => {
      if (R() < .22) {
        const i = Math.floor(R() * pol.length), [a, b] = pol[i], [c, d] = pol[(i + 1) % pol.length], t = R();
        return [a + (c - a) * t + (R() - .5) * .012, b + (d - b) * t + (R() - .5) * .012, (R() - .5) * .03];
      }
      for (;;) {
        const x = -.95 + R() * 1.85, y = -.9 + R() * 1.75;
        if (dentro(x, y)) return [x, y, (R() - .5) * .05];
      }
    });
  }

  function fita() {
    return gerar(() => {
      const s = R() * 2 - 1, fio = R() < .5 ? 0 : 1, phi = s * Math.PI * 1.6 + fio * Math.PI;
      const t = R() < .45 ? (R() < .5 ? -1 : 1) * (.9 + .1 * R()) : R() * 2 - 1, w = .26;
      return [s * 2.1, s * .55 + .08 * Math.sin(s * 4 + fio) + Math.cos(phi) * t * w, .1 * Math.sin(s * 3) + Math.sin(phi) * t * w];
    });
  }

  function parabola() {
    return gerar(() => {
      let a, b;
      if (R() < .75) {
        const k = Math.floor(R() * 13) / 12 * 2 - 1, q = R() * 2 - 1;
        if (R() < .5) { a = k; b = q; } else { a = q; b = k; }
      } else { a = R() * 2 - 1; b = R() * 2 - 1; }
      const p = rotX(rotY([a * .9, (a * a - b * b) * .45, b * .9], .75), .45);
      return [p[0] * 1.05, p[1] * 1.05 - .05, p[2] * 1.05];
    });
  }

  function sistema() {
    const orbitas = [.36, .5, .66, .84, 1.04, 1.26];
    const planetas = [[.36, .5, .03], [.5, 2.4, .045], [.66, 4.1, .05], [.84, 5.6, .035], [1.04, 1.2, .1], [1.26, 3.3, .08]];
    return gerar(() => {
      const r = R();
      let p;
      if (r < .24) {
        const u = R() * 2 - 1, a = R() * Math.PI * 2, k = Math.sqrt(1 - u * u), rr = .2 * (R() < .8 ? 1 : Math.cbrt(R()));
        p = [Math.cos(a) * k * rr, u * rr, Math.sin(a) * k * rr];
      } else if (r < .62) {
        const o = orbitas[Math.floor(R() * orbitas.length)], a = R() * Math.PI * 2;
        p = [Math.cos(a) * o, (R() - .5) * .006, Math.sin(a) * o];
      } else {
        const j = Math.floor(R() * planetas.length), [o, ang, raio] = planetas[j];
        const cx = Math.cos(ang) * o, cz = Math.sin(ang) * o;
        if (j === 5 && R() < .45) {
          const a = R() * Math.PI * 2, rr = raio * (1.5 + R() * .6);
          p = rotX([cx + Math.cos(a) * rr, 0, cz + Math.sin(a) * rr], 0);
        } else {
          const u = R() * 2 - 1, a = R() * Math.PI * 2, k = Math.sqrt(1 - u * u);
          p = [cx + Math.cos(a) * k * raio, u * raio, cz + Math.sin(a) * k * raio];
        }
      }
      return rotX(p, .45);
    });
  }

  function volumeDeDesenho(desenhar, T = 220) {
    const c = document.createElement('canvas'); c.width = c.height = T;
    const g = c.getContext('2d'); g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = g.lineJoin = 'round';
    desenhar(g, T);
    const d = g.getImageData(0, 0, T, T).data, dist = new Float32Array(T * T);
    for (let k = 0; k < T * T; k++) dist[k] = d[k * 4 + 3] > 128 ? 1e9 : 0;
    const r2 = Math.SQRT2;
    for (let y = 1; y < T - 1; y++) for (let x = 1; x < T - 1; x++) {
      const k = y * T + x;
      if (dist[k]) dist[k] = Math.min(dist[k], dist[k - 1] + 1, dist[k - T] + 1, dist[k - T - 1] + r2, dist[k - T + 1] + r2);
    }
    for (let y = T - 2; y > 0; y--) for (let x = T - 2; x > 0; x--) {
      const k = y * T + x;
      if (dist[k]) dist[k] = Math.min(dist[k], dist[k + 1] + 1, dist[k + T] + 1, dist[k + T + 1] + r2, dist[k + T - 1] + r2);
    }
    const dentro = [], borda = []; let max = 1;
    for (let k = 0; k < T * T; k++) if (dist[k] > 0 && dist[k] < 1e9) {
      dentro.push(k); if (dist[k] < 1.6) borda.push(k); if (dist[k] > max) max = dist[k];
    }
    if (dentro.length < 400) return null;
    return () => {
      const naBorda = R() < .42, arr = naBorda ? borda : dentro, k = arr[Math.floor(R() * arr.length)];
      const u = (k % T + R()) / T * 100, v = (Math.floor(k / T) + R()) / T * 100;
      const fundo = naBorda ? R() * .25 : Math.sqrt(dist[k] / max);
      return [u, v, (R() < .5 ? -1 : 1) * fundo];
    };
  }

  const PERFIL_BASE = [[-.95, .43], [-.92, .47], [-.88, .47], [-.85, .44], [-.82, .39], [-.79, .41], [-.76, .41],
    [-.73, .36], [-.66, .31], [-.58, .29], [-.53, .31], [-.49, .35], [-.46, .35], [-.43, .31], [-.41, .29]];
  const ANEIS_BASE = [[-.92, .47], [-.88, .47], [-.79, .41], [-.76, .41], [-.49, .35], [-.46, .35]];
  function pontoDaBase(cx) {
    const a = R() * Math.PI * 2;
    if (R() < .22) {
      const [y, r] = ANEIS_BASE[Math.floor(R() * ANEIS_BASE.length)];
      return [cx + Math.cos(a) * r, y, Math.sin(a) * r];
    }
    let soma = 0; const pesos = [];
    for (let k = 1; k < PERFIL_BASE.length; k++) {
      const [y0, r0] = PERFIL_BASE[k - 1], [y1, r1] = PERFIL_BASE[k];
      soma += Math.hypot(y1 - y0, r1 - r0) * (r0 + r1); pesos.push(soma);
    }
    const alvo = R() * soma; let k = 0; while (pesos[k] < alvo) k++;
    const [y0, r0] = PERFIL_BASE[k], [y1, r1] = PERFIL_BASE[k + 1], t = R();
    const r = r0 + (r1 - r0) * t;
    return [cx + Math.cos(a) * r, y0 + (y1 - y0) * t, Math.sin(a) * r];
  }

  let sorteiaCabeca;
  function cavaleiro() {
    if (sorteiaCabeca === undefined) sorteiaCabeca = volumeDeDesenho((g, T) => {
      g.scale(T / 100, T / 100);
      g.beginPath();
      g.moveTo(34, 99);
      g.bezierCurveTo(30, 88, 30, 78, 38, 68);
      g.bezierCurveTo(30, 70, 18, 74, 10, 72);
      g.bezierCurveTo(4, 71, 2, 64, 4, 58);
      g.bezierCurveTo(6, 52, 10, 46, 14, 40);
      g.bezierCurveTo(19, 32, 25, 24, 32, 18);
      g.bezierCurveTo(33, 12, 35, 6, 37, 1);
      g.bezierCurveTo(41, 5, 44, 9, 46, 11);
      g.bezierCurveTo(62, 12, 76, 24, 81, 42);
      g.bezierCurveTo(86, 60, 84, 82, 82, 99);
      g.closePath(); g.fill();
      g.globalCompositeOperation = 'destination-out';
      g.lineWidth = 2.2;
      g.beginPath(); g.ellipse(27, 29, 3.8, 2.4, -.55, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(8.5, 51, 2, 1.4, -.9, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(4, 64.5); g.quadraticCurveTo(10, 66, 17, 63.5); g.stroke();
      g.beginPath(); g.moveTo(33, 37); g.bezierCurveTo(41, 46, 41, 56, 34, 63); g.stroke();
      const crista = [[50, 13], [58, 15], [65, 19], [71, 25], [76, 32], [79, 40], [81.5, 48], [83, 56], [83.5, 64], [83.5, 72], [83, 80]];
      g.lineWidth = 1.8;
      crista.forEach(([x, y], k) => {
        g.beginPath(); g.moveTo(x + .8, y - .8);
        g.quadraticCurveTo(x - 4, y + 3, x - 9 + k * .2, y + 4 + k * .5); g.stroke();
      });
    }, 220);
    if (!sorteiaCabeca) return globo();
    const S = 1.12, E = .82, cx = (58 - 46) / 100 * S;
    return gerar(() => {
      let p;
      if (R() < .66) {
        const [u, v, fundo] = sorteiaCabeca();
        const larg = .15 * Math.min(1, .55 + v / 100 * .6);
        p = [(u - 46) / 100 * S, .82 - v / 100 * S, fundo * larg];
      } else {
        const b = pontoDaBase(0);
        p = [cx + b[0] * E, -.3 + (b[1] + .41) * E, b[2] * E];
      }
      p = rotY(p, -.22);
      return rotX(p, .1);
    });
  }

  function vulcao() {
    const BOCA = .11, TOPO = .1, PE = -.62, RAIO = .8;
    const altura = rho => PE + (TOPO - PE) * Math.pow(Math.max(0, (RAIO - rho) / (RAIO - BOCA)), 1.55);
    const sulco = a => Math.abs(Math.sin(a * 5 + .7)) * .5 + Math.abs(Math.sin(a * 11 + 2.1)) * .3 + Math.abs(Math.sin(a * 19 + .4)) * .2;
    const naEncosta = (a, rho, sobe = 0) => {
      const r = rho * (1 + .07 * (sulco(a) - .5) * Math.min(1, (rho - BOCA) * 3));
      return [Math.cos(a) * r, altura(rho) + sobe, Math.sin(a) * r];
    };
    const rios = [[.4, 1.3], [1.9, -.8], [3.3, 1.1], [4.6, -1.4], [5.6, .9]];
    const nuvens = [];
    for (let k = 0; k < 18; k++) {
      const t = k / 17, ang = k * 2.4;
      nuvens.push([.5 * t * t + Math.cos(ang) * .06 * t, TOPO + .05 + t * .64 - t * t * .08, Math.sin(ang) * .07 * t, .045 + .17 * t]);
    }
    return gerar(() => {
      const r = R();
      let p;
      if (r < .5) {
        let a, rho;
        do { a = R() * Math.PI * 2; rho = BOCA + (RAIO - BOCA) * Math.pow(R(), R() < .5 ? .5 : 1.3); } while (R() > .45 + .55 * sulco(a));
        p = naEncosta(a, rho);
      } else if (r < .55) {
        const a = R() * Math.PI * 2, rho = RAIO + Math.pow(R(), 2.5) * .55;
        p = [Math.cos(a) * rho, PE + (R() - .5) * .02, Math.sin(a) * rho];
      } else if (r < .7) {
        const [a0, curva] = rios[Math.floor(R() * rios.length)], t = Math.pow(R(), .8);
        const rho = BOCA + (RAIO * .97 - BOCA) * t, a = a0 + Math.sin(t * 3.2) * .22 * curva + (R() - .5) * .025 * (1 + t * 2);
        p = naEncosta(a, rho, .012);
      } else if (r < .735) {
        const a = R() * Math.PI * 2, rr = BOCA * (1 + (R() - .5) * .12);
        p = [Math.cos(a) * rr, TOPO + (R() - .5) * .015, Math.sin(a) * rr];
      } else if (r < .765) {
        const a = R() * Math.PI * 2, rr = BOCA * Math.sqrt(R()) * .9;
        p = [Math.cos(a) * rr, TOPO - .05 + rr * .3, Math.sin(a) * rr];
      } else if (r < .985) {
        const n = nuvens[Math.floor(Math.pow(R(), 1.25) * nuvens.length)];
        const u = R() * 2 - 1, a = R() * Math.PI * 2, k = Math.sqrt(1 - u * u), rr = n[3] * (.75 + R() * .3);
        p = [n[0] + Math.cos(a) * k * rr, n[1] + u * rr * .8, n[2] + Math.sin(a) * k * rr * .8];
      } else {
        const a = R() * Math.PI * 2, v = .3 + R() * .45, t = R();
        p = [Math.cos(a) * v * t * .6, TOPO + v * t * 1.4 - t * t * .7, Math.sin(a) * v * t * .6];
      }
      p = rotX(p, .3);
      return [p[0] - .1, p[1] + .08, p[2]];
    });
  }

  const letras = () => deDesenho((g, T) => {
    g.font = `700 ${T * .62}px Georgia, "Times New Roman", serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('Aa', T / 2, T * .5);
    g.fillRect(T * .2, T * .78, T * .6, T * .025);
  }, 1.05, .09) || globo();

  function arcos() {
    return gerar(() => {
      const x = R() * 4.4 - 2.2, fio = R() < .6 ? 0 : 1;
      const y = -.62 + .52 * Math.abs(Math.cos((x + fio * .32) * Math.PI / .95));
      return rotX([x, y + (R() - .5) * .03, (R() * 2 - 1) * .22 - fio * .3], .2);
    });
  }

  function galaxia() {
    return gerar(() => {
      let p;
      if (R() < .14) {
        const u = R() * 2 - 1, a = R() * Math.PI * 2, k = Math.sqrt(1 - u * u), rr = .14 * Math.cbrt(R());
        p = [Math.cos(a) * k * rr, u * rr * .6, Math.sin(a) * k * rr];
      } else {
        const braco = Math.floor(R() * 2), rr = .08 + Math.pow(R(), .7) * 1.1;
        const a = rr * 5 + braco * Math.PI + gauss() * .35 * (1 - rr * .4), abre = .04 + .08 * rr;
        p = [Math.cos(a) * rr + gauss() * abre, gauss() * .03 * (1.2 - rr), Math.sin(a) * rr + gauss() * abre];
      }
      return rotX(p, .75);
    });
  }

  function moldura(cx, cy, w, h) {
    const e = .07;
    return gerar(() => {
      const per = 2 * (w + h), d = R() * per;
      let x, y;
      if (d < w) { x = cx - w / 2 + d; y = cy + h / 2 - R() * e; }
      else if (d < 2 * w) { x = cx - w / 2 + (d - w); y = cy - h / 2 + R() * e; }
      else if (d < 2 * w + h) { x = cx - w / 2 + R() * e; y = cy - h / 2 + (d - 2 * w); }
      else { x = cx + w / 2 - R() * e; y = cy - h / 2 + (d - 2 * w - h); }
      return [x, y, (R() - .5) * .04];
    });
  }

  const FORMAS = [livro, fatias, globo, brasil, fita, parabola, sistema, cavaleiro, vulcao, letras, arcos, galaxia];
  const ULTIMA = FORMAS.length;
  const VS = `
    attribute vec3 aDe; attribute vec3 aPara; attribute vec4 aSorte;
    uniform float uMix, uTempo, uAspecto, uPx, uEscala; uniform vec2 uRot, uPonteiro;
    varying float vA;
    vec3 girar(vec3 p, vec2 r) {
      float cy = cos(r.y), sy = sin(r.y);
      p = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);
      float cx = cos(r.x), sx = sin(r.x);
      return vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
    }
    void main() {
      float m = clamp(uMix * 1.5 - aSorte.x * .5, 0., 1.);
      m = m * m * (3. - 2. * m);
      vec3 p = mix(aDe, aPara, m);
      p += (aSorte.yzw - .5) * .32 * sin(m * 3.14159);
      p += .008 * vec3(sin(uTempo * 1.1 + aSorte.x * 40.), cos(uTempo * .9 + aSorte.y * 40.), sin(uTempo * .7 + aSorte.z * 40.));
      p = girar(p, uRot) * uEscala;
      float persp = 3. / (3. - clamp(p.z, -3., 2.4));
      vec2 tela = vec2(p.x * persp / uAspecto, p.y * persp);
      vec2 d = (tela - uPonteiro) * vec2(uAspecto, 1.);
      float perto = smoothstep(.26, 0., length(d));
      tela += normalize(d + 1e-5) * perto * .05 / vec2(uAspecto, 1.);
      gl_Position = vec4(tela, 0., 1.);
      gl_PointSize = uPx * (.7 + aSorte.y * 1.1) * persp * (1. + perto * .8);
      vA = (.22 + .5 * aSorte.z) * (1. + perto * 1.8) * clamp(persp - .2, .3, 1.3);
    }`;
  const FS = `
    precision mediump float; varying float vA;
    void main() {
      float a = smoothstep(.5, .1, length(gl_PointCoord - .5)) * vA;
      gl_FragColor = vec4(vec3(.95) * a, a);
    }`;

  let gl, prog, loc = {}, bufs = [], bufNuvem, pronto = false, ligado = false, raf = 0, dpr = 1, W = 0, H = 0, escala = 1;
  let devicePixelRatioMax = innerWidth < 700 ? 1.5 : 2;
  let f = 0, intro = 0, rotAtual = [0, 0], pAlvo = [5, 5], pAtual = [5, 5], ultimoQuadro = 0;
  const caixa = () => document.getElementById('entrada');
  const el = id => document.getElementById(id);
  const ativo = () => innerHeight >= 480 || innerWidth < innerHeight;
  const calmo = matchMedia('(prefers-reduced-motion: reduce)');

  function iniciarGL() {
    const c = el('pc-canvas');
    gl = c.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return false;
    const sh = (tipo, src) => { const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);
    ['aDe', 'aPara', 'aSorte'].forEach(n => { loc[n] = gl.getAttribLocation(prog, n); gl.enableVertexAttribArray(loc[n]); });
    ['uMix', 'uTempo', 'uAspecto', 'uPx', 'uEscala', 'uRot', 'uPonteiro'].forEach(n => { loc[n] = gl.getUniformLocation(prog, n); });
    const sorte = new Float32Array(N * 4); for (let i = 0; i < sorte.length; i++) sorte[i] = R();
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, sorte, gl.STATIC_DRAW);
    gl.vertexAttribPointer(loc.aSorte, 4, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    return true;
  }
  const subir = dados => {
    if (leve) return dados;
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, dados, gl.STATIC_DRAW); return b;
  };
  let ctx2 = null, sorte2 = null;
  function iniciar2D() {
    leve = true; definirTamanho(); poeira = null; devicePixelRatioMax = 1;
    let c = el('pc-canvas');
    if (gl) { const novo = c.cloneNode(); c.replaceWith(novo); c = novo; gl = null; }
    ctx2 = c.getContext('2d', { alpha: false });
    sorte2 = new Float32Array(N * 4); for (let i = 0; i < sorte2.length; i++) sorte2[i] = R();
    bufs = []; bufNuvem = null; pronto = false;
  }
  function desenhar2D(de, para, mix, seg, fora) {
    if (!de || !para) return;
    const c = ctx2, u = H / 2, cx = W / 2, cy = H / 2;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.fillStyle = '#232227'; c.fillRect(0, 0, W, H); c.fillStyle = '#f2f2f2';
    const cY = Math.cos(rotAtual[1]), sY = Math.sin(rotAtual[1]), cX = Math.cos(rotAtual[0]), sX = Math.sin(rotAtual[0]);
    const pxp = cx + pAtual[0] * cx, pyp = cy - pAtual[1] * cy;
    for (let i = 0; i < N; i++) {
      const s0 = sorte2[i * 4], s1 = sorte2[i * 4 + 1], s2 = sorte2[i * 4 + 2], s3 = sorte2[i * 4 + 3], k = i * 3;
      let m = Math.min(1, Math.max(0, mix * 1.5 - s0 * .5)); m = m * m * (3 - 2 * m);
      const esp = Math.sin(m * Math.PI) * .32;
      const x = de[k] + (para[k] - de[k]) * m + (s1 - .5) * esp + .008 * Math.sin(seg * 1.1 + s0 * 40);
      const y = de[k + 1] + (para[k + 1] - de[k + 1]) * m + (s2 - .5) * esp;
      const z = de[k + 2] + (para[k + 2] - de[k + 2]) * m + (s3 - .5) * esp;
      const x1 = x * cY + z * sY, z0 = -x * sY + z * cY, y1 = y * cX - z0 * sX, z1 = (y * sX + z0 * cX) * escala;
      const persp = 3 / (3 - Math.max(-3, Math.min(2.4, z1)));
      const px = cx + x1 * escala * persp * u, py = cy - y1 * escala * persp * u;
      const perto = fora ? 0 : Math.max(0, 1 - Math.hypot(px - pxp, py - pyp) / 110);
      const tam = (.9 + s1 * 1.3) * persp * (1 + perto * .8) * 1.4;
      c.globalAlpha = Math.min(1, (.35 + .55 * s2) * (1 + perto * 1.6));
      c.fillRect(px, py, tam, tam);
    }
  }

  function refazerMoldura() {
    const cartao = document.querySelector('#entrada-form .entrada-cartao');
    if (!cartao || !(gl || ctx2)) return;
    const cx0 = caixa(), fim = cx0.scrollHeight - cx0.clientHeight;
    const r = cartao.getBoundingClientRect(), topo = r.top + cx0.scrollTop - fim, u = H / 2 * escala, folga = W < 700 ? 10 : 26;
    const cabe = r.height + folga * 2 < H * .94;
    const dados = cabe ? moldura((r.left + r.width / 2 - W / 2) / u, -(topo + r.height / 2 - H / 2) / u, (r.width + folga * 2) / u, (r.height + folga * 2) / u) : nuvem();
    if (bufs[ULTIMA] && !leve) gl.deleteBuffer(bufs[ULTIMA]);
    bufs[ULTIMA] = subir(dados);
  }

  function medir() {
    dpr = Math.min(devicePixelRatio || 1, devicePixelRatioMax); W = innerWidth; H = innerHeight;
    escala = Math.min(1, (W / H) / 1.05);
    const c = el('pc-canvas'); c.width = W * dpr; c.height = H * dpr;
    el('pc-espaco').style.height = `${ULTIMA * 100}vh`;
    if (gl) gl.viewport(0, 0, c.width, c.height);
    if (pronto && (gl || ctx2)) refazerMoldura();
    const circ = document.querySelector('.pc-circulo');
    if (circ) circ.style.setProperty('--d', `${(.72 * escala * H / 2 * 1.02 + 30) / .44}px`);
  }

  function montar() {
    const carregando = el('pc-carregando');
    bufNuvem = subir(nuvem());
    let i = 0;
    const folga = typeof requestIdleCallback === 'function' ? fn => requestIdleCallback(fn, { timeout: 400 }) : fn => setTimeout(fn, 0);
    const passo = () => {
      if (i >= FORMAS.length) return;
      bufs[i] = subir(FORMAS[i]()); i++;
      if (i === 1) { pronto = true; medir(); carregando.classList.add('pronto'); }
      folga(passo);
    };
    passo();
  }

  const onPonteiro = e => { pAlvo = [e.clientX / W * 2 - 1, -(e.clientY / H * 2 - 1)]; };
  const onSair = () => { pAlvo = [5, 5]; };
  const onSairToque = e => { if (e.pointerType !== 'mouse') onSair(); };

  function textos() {
    document.querySelectorAll('#pc-historia .pc-t').forEach(t => {
      const k = +t.dataset.e, k2 = t.dataset.ate ? +t.dataset.ate : k;
      const op = Math.max(0, Math.min(1, (f - (k - .2)) / .15, ((k2 + .62) - f) / .15));
      t.style.opacity = op.toFixed(3);
      const sobe = (1 - op) * 14;
      if (t.classList.contains('pc-circulo')) t.style.transform = `scale(${.96 + op * .04})`;
      else if (!t.classList.contains('pc-marca')) t.style.transform = `translateY(${sobe}px)`;
    });
    const marca = el('pc-marca');
    if (marca && marca.style.opacity !== '0') {
      let [x, y] = MAPA(-47.9, -15.8), z = 0;
      const cy = Math.cos(rotAtual[1]), sy = Math.sin(rotAtual[1]);
      [x, z] = [x * cy + z * sy, -x * sy + z * cy];
      const cx = Math.cos(rotAtual[0]), sx = Math.sin(rotAtual[0]);
      [y, z] = [y * cx - z * sx, y * sx + z * cx];
      const persp = 3 / (3 - z);
      marca.style.transform = `translate(${W / 2 + x * persp * escala * H / 2}px, ${H / 2 - y * persp * escala * H / 2}px)`;
    }
  }

  let amostras = [], ultimoMs = 0, aliviado = false;
  function talvezAliviar(ms) {
    if (aliviado || !ultimoMs) { ultimoMs = ms; return; }
    amostras.push(ms - ultimoMs); ultimoMs = ms;
    if (amostras.length < 120) return;
    const media = amostras.reduce((a, b) => a + b, 0) / amostras.length;
    aliviado = true;
    if (media > 26 && !leve) { iniciar2D(); medir(); montar(); }
  }
  function quadro(ms) {
    raf = requestAnimationFrame(quadro);
    if (!pronto) return;
    talvezAliviar(ms);
    if (!pronto) return;
    const c = caixa(), fim = Math.max(1, c.scrollHeight - c.clientHeight);
    const alvo = Math.min(ULTIMA, c.scrollTop / fim * ULTIMA);
    const dt = Math.min(.1, ultimoQuadro ? (ms - ultimoQuadro) / 1000 : 1 / 60); ultimoQuadro = ms;
    const suave = rate => 1 - Math.exp(-dt * rate);
    f += (alvo - f) * suave(5.2);
    if (Math.abs(alvo - f) < .0005) f = alvo;
    intro = Math.min(1, intro + dt / 1.6);
    pAtual[0] += (pAlvo[0] - pAtual[0]) * suave(7.5); pAtual[1] += (pAlvo[1] - pAtual[1]) * suave(7.5);
    const fora = Math.abs(pAlvo[0]) > 2, seg = ms / 1000;
    const calma = Math.max(0, Math.min(1, (ULTIMA - .5 - f) * 2));
    const balanco = calmo.matches ? 0 : 1;
    const alvoRot = fora ? [0, Math.sin(seg * .3) * .15 * balanco] : [-pAtual[1] * .22, pAtual[0] * .45 + Math.sin(seg * .3) * .05 * balanco];
    rotAtual[0] += (alvoRot[0] * calma - rotAtual[0]) * suave(3.6); rotAtual[1] += (alvoRot[1] * calma - rotAtual[1]) * suave(3.6);

    const a = Math.min(ULTIMA, Math.floor(f)), t = f - a;
    const forma = k => { while (k > 0 && !bufs[k]) k--; return bufs[k]; };
    let de = forma(a), para = forma(Math.min(ULTIMA, a + 1)), mix = Math.max(0, (t - .55) / .45);
    if (intro < 1 && f < .55) { de = bufNuvem; para = bufs[0]; mix = intro; }
    if (a >= ULTIMA) { de = para = bufs[ULTIMA]; mix = 0; }
    if (leve) { desenhar2D(de, para, mix, seg, fora); textos(); return; }
    gl.bindBuffer(gl.ARRAY_BUFFER, de); gl.vertexAttribPointer(loc.aDe, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, para); gl.vertexAttribPointer(loc.aPara, 3, gl.FLOAT, false, 0, 0);
    gl.uniform1f(loc.uMix, mix); gl.uniform1f(loc.uTempo, seg);
    gl.uniform1f(loc.uAspecto, W / H); gl.uniform1f(loc.uPx, 1.5 * dpr); gl.uniform1f(loc.uEscala, escala);
    gl.uniform2f(loc.uRot, rotAtual[0], rotAtual[1]);
    gl.uniform2f(loc.uPonteiro, fora ? 9 : pAtual[0], fora ? 9 : pAtual[1]);
    gl.clearColor(.137, .133, .153, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, N);
    textos();
  }

  return {
    ligar() {
      if (!ativo()) { document.documentElement.classList.remove('pc-3d'); return false; }
      if (ligado) return true;
      if (!gl && !ctx2 && (leve || !iniciarGL())) iniciar2D();
      document.documentElement.classList.add('pc-3d');
      ligado = true;
      medir();
      if (!bufNuvem) montar();
      addEventListener('resize', medir); addEventListener('pointermove', onPonteiro, { passive: true });
      document.addEventListener('pointerleave', onSair); addEventListener('pointerup', onSairToque);
      raf = requestAnimationFrame(quadro);
      return true;
    },
    desligar() {
      if (!ligado) return;
      ligado = false; cancelAnimationFrame(raf);
      removeEventListener('resize', medir); removeEventListener('pointermove', onPonteiro);
      document.removeEventListener('pointerleave', onSair); removeEventListener('pointerup', onSairToque);
    },
  };
})();

function abrirEntrada() {
  document.documentElement.classList.add('com-entrada');
  if (!pc3d.ligar()) { livroEmPontos.ligar(); historia.ligar(); }
  requestAnimationFrame(() => document.getElementById('entrada-form').scrollIntoView());
}

function fecharEntrada() {
  document.documentElement.classList.remove('com-entrada');
  livroEmPontos.desligar();
  historia.desligar();
  pc3d.desligar();
}
const historia = (() => {
  let ligada = false, pedido = 0;
  const caixa = () => document.getElementById('entrada');
  function atualizar() {
    pedido = 0;
    const alto = caixa().clientHeight;
    document.querySelectorAll('#historia .cena').forEach(c => {
      const r = c.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (alto - r.top) / (alto + r.height * .6)));
      c.style.setProperty('--p', p.toFixed(3));
    });
  }
  const pedir = () => { if (!pedido) pedido = requestAnimationFrame(atualizar); };
  function gotasDeLava() {
    const g = document.getElementById('lava');
    if (!g || g.childElementCount) return;
    for (let i = 0; i < 14; i++) {
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', 192 + Math.random() * 16); c.setAttribute('cy', 100); c.setAttribute('r', 3 + Math.random() * 4);
      c.setAttribute('fill', ['#ff8a3d', '#ffc14d', '#e5633b'][i % 3]); c.setAttribute('class', 'gota');
      c.style.setProperty('--dx', `${(Math.random() - .5) * 160}px`);
      c.style.animationDelay = `${(i * .11).toFixed(2)}s`;
      c.style.transformBox = 'fill-box';
      g.appendChild(c);
    }
    g.setAttribute('transform', 'translate(0,-60)');
  }
  return {
    ligar() {
      if (ligada) return;
      ligada = true;
      gotasDeLava();
      caixa().addEventListener('scroll', pedir, { passive: true });
      addEventListener('resize', pedir);
      atualizar();
    },
    desligar() {
      ligada = false;
      caixa().removeEventListener('scroll', pedir);
      removeEventListener('resize', pedir);
    }
  };
})();

(() => {
  document.querySelectorAll('#historia .cena .arte').forEach(a => {
    const c = document.createElement('div'); c.className = 'arte-caixa'; a.replaceWith(c); c.appendChild(a);
  });
  if (!matchMedia('(any-pointer: fine)').matches) return;
  document.documentElement.classList.add('com-mouse');
  let x = innerWidth / 2, y = innerHeight / 2, sx = x, sy = y, ligado = false, arraste = null, rastro = [];
  const seta = () => document.getElementById('seta-cursor');
  const tela = document.querySelector('#seta-cursor canvas'), ctx = tela.getContext('2d');
  let dpr = 1;
  const medir = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    tela.width = innerWidth * dpr; tela.height = innerHeight * dpr;
    tela.style.width = innerWidth + 'px'; tela.style.height = innerHeight + 'px';
  };
  medir(); addEventListener('resize', medir);
  function desenharRastro(t) {
    const u = rastro[rastro.length - 1];
    if (!u || Math.hypot(sx - u.x, sy - u.y) >= 1.5) rastro.push({ x: sx, y: sy, t });
    while (rastro.length && t - rastro[0].t > 150) rastro.shift();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, innerWidth, innerHeight);
    const n = rastro.length; if (n < 3) return;
    const esq = [], dir = [];
    for (let i = 0; i < n; i++) {
      const o = rastro[i], a = rastro[Math.max(0, i - 1)], b = rastro[Math.min(n - 1, i + 1)];
      let dx = b.x - a.x, dy = b.y - a.y; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
      const r = (1.5 + 7.5 * Math.max(0, 1 - (t - o.t) / 150)) / 2;
      esq.push([o.x - dy * r, o.y + dx * r]); dir.push([o.x + dy * r, o.y - dx * r]);
    }
    const g = ctx.createLinearGradient(rastro[0].x, rastro[0].y, sx, sy);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, '#fff');
    ctx.beginPath(); ctx.moveTo(...esq[0]);
    esq.forEach(p => ctx.lineTo(...p)); dir.reverse().forEach(p => ctx.lineTo(...p));
    ctx.closePath(); ctx.fillStyle = g; ctx.fill();
  }
  function quadro(t) {
    if (!document.documentElement.classList.contains('com-entrada')) { ligado = false; rastro = []; return; }
    sx += (x - sx) * .28; sy += (y - sy) * .28;
    const cab = document.querySelector('#seta-cursor .seta-cabeca');
    if (cab) cab.style.transform = `translate3d(${sx}px, ${sy}px, 0)`;
    desenharRastro(t);
    requestAnimationFrame(quadro);
  }
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY;
    const s = seta(); if (!s) return;
    const naHistoria = !!e.target.closest?.('#entrada');
    s.classList.toggle('visivel', naHistoria);
    const arte = e.target.closest?.('.arte-caixa');
    s.classList.toggle('sobre', !!e.target.closest?.('a, button'));
    if (arraste) {
      arraste.el.style.transform = `translate(${x - arraste.x0}px, ${y - arraste.y0}px) rotate(${(x - arraste.x0) / 18}deg)`;
    } else if (arte) {
      const r = arte.getBoundingClientRect();
      const dx = (x - r.left) / r.width - .5, dy = (y - r.top) / r.height - .5;
      arte.style.transform = `perspective(700px) rotateY(${dx * 16}deg) rotateX(${-dy * 16}deg) translate(${dx * 14}px, ${dy * 14}px)`;
      arte.style.setProperty('--mx', (dx + .5) * 100 / 1.2 + 8.33 + '%'); arte.style.setProperty('--my', (dy + .5) * 100 / 1.2 + 8.33 + '%');
      arte.classList.add('acesa');
    }
    if (!ligado && document.documentElement.classList.contains('com-entrada')) { ligado = true; requestAnimationFrame(quadro); }
  }, { passive: true });
  addEventListener('pointerdown', e => {
    const arte = e.pointerType === 'mouse' && e.target.closest?.('.arte-caixa');
    if (!arte) return;
    e.preventDefault();
    arraste = { el: arte, x0: e.clientX, y0: e.clientY };
    arte.classList.add('arrastando'); seta()?.classList.add('segurando');
  });
  const soltar = () => {
    if (!arraste) return;
    arraste.el.classList.remove('arrastando'); arraste.el.style.transform = '';
    arraste = null; seta()?.classList.remove('segurando');
  };
  addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
  document.addEventListener('pointerout', e => {
    const arte = e.target.closest?.('.arte-caixa');
    if (arte && !arte.contains(e.relatedTarget) && !arraste) { arte.style.transform = ''; arte.classList.remove('acesa'); }
  });
})();

function pularHistoria() {
  document.getElementById('entrada-form').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

// Olho do campo de senha: mostra o que foi digitado, para ninguém errar a
// senha sem perceber (sobretudo no celular).
function mostrarSenha(mostrar) {
  const campo = document.getElementById('conta-senha');
  const botao = document.getElementById('botao-olho');
  const visivel = mostrar ?? campo.type === 'password';
  campo.type = visivel ? 'text' : 'password';
  botao.setAttribute('aria-label', visivel ? 'Esconder senha' : 'Mostrar senha');
  botao.title = botao.getAttribute('aria-label');
  botao.innerHTML = visivel
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
}

// ===================== LIVRO EM PONTOS =====================
// Um livro aberto desenhado num canvas escondido e redesenhado como uma
// grade de quadradinhos, cada um com o brilho do pedaço que cobre. Na borda
// voltada para o formulário os pontos se espalham e somem no vidro, e uma
// faixa de luz passa devagar pelo livro.
const livroEmPontos = (() => {
  const CELULA = 6;
  let canvas, ctx, celulas = [], largura = 0, altura = 0, quadro = null, ultimo = 0;
  const parado = matchMedia('(prefers-reduced-motion: reduce)');

  function desenharLivro(w, h) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d');
    const cx = w / 2, cy = h * .5;
    const lw = Math.min(w * .42, h * .62), lh = lw * .95;

    const pagina = (lado, desce = 0, folga = 0) => {
      const fora = cx + lado * (lw + folga);
      g.beginPath();
      g.moveTo(cx, cy - lh * .34 + desce);
      g.bezierCurveTo(cx + lado * lw * .25, cy - lh * .62 + desce, cx + lado * lw * .7, cy - lh * .6 + desce, fora, cy - lh * .44 + desce);
      g.lineTo(fora, cy + lh * .4 + desce);
      g.bezierCurveTo(cx + lado * lw * .7, cy + lh * .3 + desce, cx + lado * lw * .25, cy + lh * .32 + desce, cx, cy + lh * .5 + desce);
      g.closePath();
    };

    const halo = g.createRadialGradient(cx, cy, 10, cx, cy, lw * 1.4);
    halo.addColorStop(0, 'rgba(255,255,255,.10)'); halo.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = halo; g.fillRect(0, 0, w, h);

    for (const lado of [-1, 1]) {
      pagina(lado, 16, 10); g.fillStyle = 'rgba(255,255,255,.30)'; g.fill();
      pagina(lado, 9, 3); g.fillStyle = 'rgba(255,255,255,.55)'; g.fill();
      const luz = g.createLinearGradient(cx, 0, cx + lado * lw, 0);
      luz.addColorStop(0, 'rgba(255,255,255,.12)');
      luz.addColorStop(.12, 'rgba(255,255,255,.62)');
      luz.addColorStop(.5, 'rgba(255,255,255,.95)');
      luz.addColorStop(1, lado < 0 ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,.82)');
      pagina(lado); g.fillStyle = luz; g.fill();
      g.save(); pagina(lado); g.clip();
      g.strokeStyle = 'rgba(0,0,0,.78)'; g.lineWidth = Math.max(5, lh * .028); g.lineCap = 'round';
      for (let i = 0; i < 7; i++) {
        const t = i / 6;
        const y = cy - lh * .3 + t * lh * .62;
        const curva = (1 - t) * lh * .14;
        const ini = cx + lado * lw * .16, fim = cx + lado * lw * (i === 6 ? .5 : .84);
        g.beginPath();
        g.moveTo(ini, y - curva * 1.1);
        g.quadraticCurveTo(cx + lado * lw * .45, y - curva * 1.5, fim, y - curva * .6);
        g.stroke();
      }
      g.restore();
    }
    g.strokeStyle = 'rgba(0,0,0,.9)'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(cx, cy - lh * .34); g.lineTo(cx, cy + lh * .5); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.9)';
    g.beginPath();
    g.moveTo(cx + lw * .3, cy + lh * .36); g.lineTo(cx + lw * .4, cy + lh * .35);
    g.lineTo(cx + lw * .4, cy + lh * .7); g.lineTo(cx + lw * .35, cy + lh * .63); g.lineTo(cx + lw * .3, cy + lh * .7);
    g.closePath(); g.fill();
    return g.getImageData(0, 0, w, h).data;
  }

  function preparar() {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    largura = r.width; altura = r.height;
    canvas.width = Math.round(largura * dpr); canvas.height = Math.round(altura * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const pixels = desenharLivro(Math.round(largura), Math.round(altura));
    const emFaixa = matchMedia('(max-width: 760px)').matches;
    celulas = [];
    for (let y = CELULA / 2; y < altura; y += CELULA) {
      for (let x = CELULA / 2; x < largura; x += CELULA) {
        const i = (Math.floor(y) * Math.round(largura) + Math.floor(x)) * 4;
        let brilho = (pixels[i + 3] / 255) * (pixels[i] / 255);
        if (brilho < .04 && Math.random() < .05) brilho = .05 + Math.random() * .08;
        const perto = emFaixa ? 1 - y / altura : 1 - x / largura;
        if (perto > .7 && Math.random() < (perto - .7) / .3 * 1.3) continue;
        if (brilho > .03) celulas.push({ x, y, brilho, piscar: Math.random() * 6.28 });
      }
    }
    return true;
  }

  function pintar(t) {
    ctx.clearRect(0, 0, largura, altura);
    const faixa = (t / 22) % (largura + altura + 300) - 150;
    const lado = CELULA - 1.4;
    for (const c of celulas) {
      const luz = Math.exp(-((((c.x + c.y * .6) - faixa) / 70) ** 2)) * .55;
      const a = Math.min(1, c.brilho * (.82 + .12 * Math.sin(t / 900 + c.piscar)) + luz * c.brilho);
      ctx.fillStyle = `rgba(232,232,232,${a.toFixed(3)})`;
      ctx.fillRect(c.x - lado / 2, c.y - lado / 2, lado, lado);
    }
  }

  function animar(t) {
    quadro = requestAnimationFrame(animar);
    if (t - ultimo < 40) return;
    ultimo = t; pintar(t);
  }

  function ligar() {
    canvas = canvas || document.getElementById('livro-pontos');
    if (!canvas) return;
    ctx = ctx || canvas.getContext('2d');
    desligar();
    requestAnimationFrame(() => {
      if (!preparar()) return;
      if (parado.matches) pintar(0); else quadro = requestAnimationFrame(animar);
    });
  }
  function desligar() { if (quadro) cancelAnimationFrame(quadro); quadro = null; }

  addEventListener('resize', () => { if (document.documentElement.classList.contains('com-entrada')) ligar(); });
  return { ligar, desligar };
})();

function continuarSemConta() {
  try { sessionStorage.setItem('mm_sem_conta', '1'); } catch (e) {}
  fecharEntrada();
  setTimeout(talvezMostrarVisita, 400);
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.documentElement.classList.contains('com-entrada') && modoConta !== 'redefinir') {
    continuarSemConta();
  }
});

const MODOS_CONTA = {
  entrar: {
    titulo: 'Entrar', sub: 'Sua turma está estudando. Bora junto?', botao: 'Entrar', carregando: 'Entrando…',
    campos: ['email', 'senha'], rota: 'login',
    alternar: `Ainda não tem conta?<br><a href="#" onclick="abrirConta('criar'); return false">Criar conta</a>`
  },
  criar: {
    titulo: 'Criar sua conta', sub: 'Em menos de um minuto você entra, acha seus colegas e começa a treinar com questões reais do ENEM.', botao: 'Criar minha conta', carregando: 'Criando…',
    campos: ['nome', 'email', 'senha', 'aceite'], rota: 'registrar',
    alternar: `Já tem conta? <a onclick="abrirConta('entrar')">Entrar</a>`
  },
  esqueci: {
    titulo: 'Esqueci minha senha', sub: 'Digite o e-mail da sua conta. Enviamos um link para você criar uma senha nova.',
    botao: 'Enviar link', carregando: 'Enviando…', campos: ['email'], rota: 'esqueci',
    alternar: `Lembrou? <a onclick="abrirConta('entrar')">Entrar</a>`
  },
  redefinir: {
    titulo: 'Nova senha', sub: 'Escolha a nova senha da sua conta.', botao: 'Salvar nova senha', carregando: 'Salvando…',
    campos: ['senha'], rota: 'redefinir',
    alternar: `<a onclick="abrirConta('esqueci')">Pedir outro link</a>`
  }
};

let tokenRedefinir = null;

function recadoConta(texto, tipo) {
  document.getElementById('recado-conta').innerHTML = `<div class="recado ${tipo}">${escapar(texto)}</div>`;
}

async function enviarConta(evento) {
  evento.preventDefault();
  const botao = document.getElementById('botao-conta');
  const modo = modoConta;
  const m = MODOS_CONTA[modo];

  const corpo = {};
  if (m.campos.includes('email')) corpo.email = document.getElementById('conta-email').value.trim();
  if (m.campos.includes('senha')) corpo.senha = document.getElementById('conta-senha').value;
  if (modo === 'redefinir') corpo.token = tokenRedefinir;
  if (modo === 'criar') {
    corpo.nome = document.getElementById('conta-nome').value.trim();
    corpo.aceite = document.getElementById('conta-aceite').checked;
    Object.assign(corpo, origemDaVisita());
    if (!corpo.aceite) {
      recadoConta('Para criar a conta, aceite os Termos de Uso e a Política de Privacidade.', 'ruim');
      return;
    }
  }

  botao.disabled = true;
  botao.textContent = m.carregando;

  try {
    const r = await fetch(`${API_URL}/api/auth/${m.rota}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(corpo)
    });
    const dados = await r.json();

    if (!r.ok) { recadoConta(dados.error || 'Não deu certo.', 'ruim'); return; }

    if (modo === 'esqueci') { recadoConta(dados.message, 'bom'); return; }

    if (modo === 'redefinir') tokenRedefinir = null;
    await concluirEntrada(dados, {
      criar: 'Conta criada! Enviamos um link para confirmar seu e-mail.',
      entrar: 'Bem-vindo de volta!',
      redefinir: 'Senha trocada! Você já está dentro.'
    }[modo]);
  } catch (e) {
    recadoConta(SEM_SERVIDOR, 'ruim');
  } finally {
    botao.disabled = false;
    botao.textContent = m.botao;
  }
}

function origemDaVisita() {
  let origem = {};
  try { origem = JSON.parse(localStorage.getItem('mm_origem')) || {}; } catch (e) {}
  return { ...origem, visitante: codigoVisitante() };
}

async function concluirEntrada(dados, mensagem) {
  if (dados.respostas_juntadas > 0) mensagem += ` ${plural(dados.respostas_juntadas, 'questão que você fez sem conta foi', 'questões que você fez sem conta foram')} para ela.`;
  historicoSim = null;
  guardar(CHAVE_TOKEN, dados.token);
  usuarioLogado = dados.usuario;
  guardar(CHAVE_USUARIO, JSON.stringify(usuarioLogado));
  desenharPerfil();
  await sincronizarProgresso();
  recadoConta(mensagem, 'bom');
  let sala = null;
  try { sala = sessionStorage.getItem('mm_arena_pendente'); sessionStorage.removeItem('mm_arena_pendente'); } catch (e) {}
  setTimeout(() => {
    fecharEntrada();
    if (sala) abrirArena(sala); else { irPara('treinar'); abrirNaPaginaCerta(false); setTimeout(async () => { if (!await talvezPerguntarTurma()) talvezMostrarVisita(); }, 600); }
    avisoTopo(mensagem + ' Seu progresso agora fica salvo na conta.', 'bom');
  }, 700);
}

let googleLigado = false;
let iaRedacaoLigada = false;
let iaExplicacaoLigada = false;

async function carregarGoogle() {
  let clientId;
  try {
    const r = await fetch(`${API_URL}/api/config`);
    const config = await r.json();
    clientId = config.google_client_id;
    iaRedacaoLigada = Boolean(config.ia_redacao);
    iaExplicacaoLigada = Boolean(config.ia_explicacao);
  } catch (e) { return; }
  if (!clientId) return;
  googleClientId = clientId;
  const form = document.getElementById('entrada-form');
  if (form && 'IntersectionObserver' in window) {
    const olho = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { olho.disconnect(); ligarGoogle(); } }, { rootMargin: '400px' });
    olho.observe(form);
  }
}

let googleClientId = null, googlePedido = false;
function ligarGoogle() {
  if (googlePedido || !googleClientId) return;
  googlePedido = true;
  const clientId = googleClientId;
  const script = document.createElement('script');
  script.src = 'https://accounts.google.com/gsi/client';
  script.async = true;
  script.onload = () => {
    google.accounts.id.initialize({ client_id: clientId, callback: entrarComGoogle, ux_mode: 'popup' });
    googleLigado = true;
    const area = document.getElementById('area-google');
    area.classList.toggle('escondido', !['entrar', 'criar'].includes(modoConta));
    // Redesenha quando a área aparece ou muda de largura (tela de login aberta,
    // celular girado): assim o botão acompanha a largura dos campos.
    new ResizeObserver(desenharBotaoGoogle).observe(area);
  };
  document.head.appendChild(script);
}

// O Google desenha o botão com largura fixa (de 200 a 400 px), então ele só
// pode ser desenhado com a área visível, para ter a mesma largura dos campos.
let larguraBotaoGoogle = 0;
function desenharBotaoGoogle() {
  const largura = Math.round(document.getElementById('area-google').clientWidth);
  if (!googleLigado || largura < 1) return;
  const ajustada = Math.max(200, Math.min(400, largura));
  if (ajustada === larguraBotaoGoogle) return;
  larguraBotaoGoogle = ajustada;
  const botao = document.getElementById('botao-google');
  botao.innerHTML = '';
  google.accounts.id.renderButton(botao, {
    theme: 'filled_black', size: 'large', shape: 'pill', text: 'continue_with', logo_alignment: 'center',
    width: ajustada, locale: 'pt-BR'
  });
}

async function entrarComGoogle(resposta) {
  recadoConta('Entrando com o Google…', 'bom');
  try {
    const r = await fetch(`${API_URL}/api/auth/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ credencial: resposta.credential, ...origemDaVisita() })
    });
    const dados = await r.json();
    if (!r.ok) { recadoConta(dados.error || 'Não deu certo.', 'ruim'); return; }
    await concluirEntrada(dados, dados.nova ? 'Conta criada com o Google!' : 'Bem-vindo de volta!');
  } catch (e) {
    recadoConta(SEM_SERVIDOR, 'ruim');
  }
}

function desenharStatusEmail() {
  document.getElementById('status-email').innerHTML = usuarioLogado.email_verificado ? '' :
    `<div class="recado aviso">Seu e-mail ainda não foi confirmado. Abra o link que enviamos
     para garantir que ele está certo: é por ele que você recupera a conta.
     <button onclick="reenviarConfirmacao(this)">Reenviar e-mail de confirmação</button></div>`;
}

async function reenviarConfirmacao(botao) {
  botao.disabled = true;
  botao.textContent = 'Enviando…';
  try {
    const r = await fetch(`${API_URL}/api/auth/reenviar-confirmacao`, { method: 'POST', headers: cabecalhoAuth() });
    const dados = await r.json();
    botao.outerHTML = `<span style="display:block;margin-top:8px;font-weight:700">${escapar(dados.message || dados.error)}</span>`;
  } catch (e) {
    botao.disabled = false;
    botao.textContent = 'Não consegui enviar. Tentar de novo';
  }
}

function avisoTopo(texto, tipo) {
  document.getElementById('aviso-topo').innerHTML = `<div class="recado ${tipo}">${escapar(texto)}</div>`;
}

// Links dos e-mails chegam como ?redefinir=... ou ?confirmar=... O token sai
// da barra de endereço na hora, para não ficar no histórico nem ser copiado.
async function tratarLinkDoEmail(sessaoRestaurada) {
  const params = new URLSearchParams(location.search);
  const redefinir = params.get('redefinir');
  const confirmar = params.get('confirmar');
  if (!redefinir && !confirmar) return;
  history.replaceState(null, '', location.pathname);

  if (redefinir) {
    tokenRedefinir = redefinir;
    abrirConta('redefinir');
    return;
  }

  try {
    const r = await fetch(`${API_URL}/api/auth/confirmar`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: confirmar })
    });
    const dados = await r.json();
    await sessaoRestaurada;
    if (r.ok && usuarioLogado) usuarioLogado.email_verificado = true;
    avisoTopo(r.ok ? 'E-mail confirmado! Sua conta está completa.' : dados.error, r.ok ? 'bom' : 'ruim');
  } catch (e) {
    avisoTopo(SEM_SERVIDOR, 'ruim');
  }
}

async function excluirConta(evento) {
  evento.preventDefault();
  if (!await confirmar('Tem certeza? Sua conta e tudo o que está nela serão apagados para sempre.', { sim: 'Excluir conta', perigo: true })) return;

  const botao = document.getElementById('botao-excluir');
  const recado = texto => {
    document.getElementById('recado-excluir').innerHTML = `<div class="recado ruim">${escapar(texto)}</div>`;
  };
  botao.disabled = true;
  botao.textContent = 'Excluindo…';

  try {
    const r = await fetch(`${API_URL}/api/conta`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
      body: JSON.stringify({ senha: document.getElementById('excluir-senha').value })
    });
    const dados = await r.json();
    if (!r.ok) { recado(dados.error || 'Não deu certo.'); return; }

    esquecerConta();
    alert('Sua conta foi excluída.');
  } catch (e) {
    recado(SEM_SERVIDOR);
  } finally {
    botao.disabled = false;
    botao.textContent = 'Excluir conta para sempre';
  }
}

function esquecerConta() {
  historicoSim = null;
  guardar(CHAVE_TOKEN, null);
  guardar(CHAVE_USUARIO, null);
  usuarioLogado = null;
  trilhaConta = null; trilhaDeQuem = null;
  guardar(CHAVE_INICIO, null);
  desenharPerfil();
  carregarProgresso();
  notasTri = {};
  desenharTudo();
  buscarNotasTri();
  irPara('treinar');
  abrirConta('entrar');
}

async function sair() {
  await desligarAvisos().catch(() => {});
  try { await fetch(`${API_URL}/api/auth/sair`, { method: 'POST', headers: cabecalhoAuth() }); } catch (e) {}
  esquecerConta();
}

async function restaurarSessao(tentativa = 0) {
  if (!ler(CHAVE_TOKEN)) { desenharPerfil(); await buscarNotasTri(); return; }
  if (!usuarioLogado) {
    try { usuarioLogado = JSON.parse(ler(CHAVE_USUARIO)); } catch (e) { usuarioLogado = null; }
    if (usuarioLogado) desenharPerfil();
  }
  let r = null;
  try { r = await fetch(`${API_URL}/api/auth/eu`, { headers: cabecalhoAuth() }); } catch (e) {  }
  if (r && r.ok) {
    usuarioLogado = (await r.json()).usuario;
    guardar(CHAVE_USUARIO, JSON.stringify(usuarioLogado));
  } else if (r && (r.status === 401 || r.status === 403)) {
    guardar(CHAVE_TOKEN, null); guardar(CHAVE_USUARIO, null);
    usuarioLogado = null;
    let pulou = false;
    try { pulou = sessionStorage.getItem('mm_sem_conta'); } catch (e) {}
    if (!pulou) abrirConta('entrar');
  } else {
    if (tentativa < 12) setTimeout(() => restaurarSessao(tentativa + 1), 5000);
    if (!usuarioLogado) desenharPerfil();
    return;
  }
  desenharPerfil();
  await sincronizarProgresso();
}

async function publicar() {
  const caixa = document.getElementById('texto-post');
  const conteudo = caixa.value.trim();
  if (!conteudo) return;

  const botao = document.getElementById('botao-publicar');
  botao.disabled = true;
  botao.textContent = 'Publicando…';

  try {
    const r = await fetch(`${API_URL}/api/posts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
      body: JSON.stringify({ conteudo, grupo_id: feedAtual === 'geral' ? null : feedAtual })
    });
    if (r.ok) { caixa.value = ''; await abrirFeed(); return; }
    avisoSim((await r.json()).error || 'Não consegui publicar.');
  } catch (e) {
    avisoSim(SEM_SERVIDOR);
  } finally {
    botao.disabled = false;
    botao.textContent = 'Publicar';
  }
}

let feedAtual = 'grupos';
let meusGrupos = [];

async function abrirFeed() {
  await carregarGrupos();
  desenharAbasFeed();
  if (feedAtual === 'grupos') return desenharPaginaGrupos();
  if (!meusGrupos.some(g => g.id === feedAtual)) { feedAtual = 'grupos'; return desenharPaginaGrupos(); }
  const grupo = meusGrupos.find(g => g.id === feedAtual);
  document.getElementById('cabecalho-grupo').innerHTML = grupo ? cabecalhoDoGrupo(grupo) : '';
  document.getElementById('area-publicar').innerHTML = usuarioLogado
    ? `<div class="painel" style="margin-bottom:22px">
         <textarea class="caixa-texto" id="texto-post" maxlength="2000"
           placeholder="${grupo ? `Escreva para ${escapar(grupo.nome)}…` : 'Compartilhe uma dica, tire uma dúvida, explique uma questão…'}"></textarea>
         <button class="acao" id="botao-publicar" onclick="publicar()" style="margin-top:14px">Publicar</button>
       </div>`
    : `<div class="painel" style="margin-bottom:22px;text-align:center">
         <p style="color:var(--texto-fraco);margin-bottom:14px">Entre na sua conta para escrever no feed.</p>
         <button class="acao" onclick="abrirConta('entrar')">Entrar</button>
       </div>`;

  const alvo = document.getElementById('lista-posts');
  alvo.innerHTML = '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg></span>Carregando…</div>';

  try {
    // Com o token, o servidor sabe quais posts são seus e se você modera.
    const dados = await (await fetch(`${API_URL}/api/posts${grupo ? '?grupo=' + grupo.id : ''}`, { headers: cabecalhoAuth() })).json();
    const posts = dados.posts || [];
    alvo.innerHTML = (dados.moderador
      ? '<div class="aviso-moderador"><svg class="ic" aria-hidden="true"><use href="#i-escudo"></use></svg> Você é administrador: vê também os posts escondidos por denúncia.</div>' : '') +
      (posts.length === 0
      ? `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg></span>${grupo ? 'Nenhum post no grupo ainda. Puxe o assunto!' : 'Nenhum post ainda. Seja o primeiro!'}</div>`
      : posts.map(p => {
          const acoes = [];
          if (p.oculto) acoes.push(`<button class="acao-post" onclick="moderarPost(${p.id}, 'restaurar')">Restaurar</button>`);
          if (p.pode_apagar) acoes.push(`<button class="acao-post perigo" onclick="moderarPost(${p.id}, 'apagar')">Apagar</button>`);
          if (usuarioLogado && !p.meu && !dados.moderador) acoes.push(p.denunciei
            ? '<span class="acao-post feito">Denunciado</span>'
            : `<button class="acao-post" onclick="moderarPost(${p.id}, 'denunciar')">Denunciar</button>`);
          return `
          <article class="post${p.oculto ? ' oculto' : ''}">
            <div class="post-autor">
              <span class="bolha">${escapar((p.usuario_id || '?').charAt(0).toUpperCase())}</span>
              ${p.autor_id
                ? `<button class="autor-link" onclick="abrirPerfil(${Number(p.autor_id)})">${escapar(p.usuario_id)}</button>`
                : `<b>${escapar(p.usuario_id)}</b>`}
              ${p.oculto ? `<span class="selo-oculto">Escondido · ${p.denuncias} denúncias</span>`
                : (p.denuncias ? `<span class="selo-oculto leve">${p.denuncias} ${p.denuncias === 1 ? 'denúncia' : 'denúncias'}</span>` : '')}
            </div>
            <p>${escapar(p.conteudo)}</p>
            ${acoes.length ? `<div class="post-acoes">${acoes.join('')}</div>` : ''}
          </article>`;
        }).join(''));
  } catch (e) {
    alvo.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-tomada"></use></svg></span>${escapar(SEM_SERVIDOR)}<br>
      <button class="acao" style="margin:18px auto 0" onclick="abrirFeed()">Tentar de novo</button></div>`;
  }
}

async function carregarGrupos() {
  try {
    const r = await fetch(`${API_URL}/api/grupos`, { headers: cabecalhoAuth() });
    const dados = await r.json();
    meusGrupos = (dados.grupos || []).filter(g => g.sou_membro);
    window.todosGrupos = dados.grupos || [];
  } catch (e) { meusGrupos = []; window.todosGrupos = []; }
}

function desenharAbasFeed() {
  const abas = [['grupos', 'Grupos'], ...meusGrupos.map(g => [g.id, g.nome])];
  document.getElementById('abas-feed').innerHTML = abas.map(([id, nome]) =>
    `<button aria-pressed="${id === feedAtual}" onclick="trocarFeed(${typeof id === 'number' ? id : `'${id}'`})">${escapar(nome)}</button>`).join('');
}

function trocarFeed(id) { feedAtual = id; abrirFeed(); }

function cabecalhoDoGrupo(g) {
  return `<div class="painel cabecalho-grupo">
    <div>
      <b>${g.tipo === 'turma' ? '<svg class="ic" aria-hidden="true"><use href="#i-escola"></use></svg>' : '<svg class="ic" aria-hidden="true"><use href="#i-alvo"></use></svg>'} ${escapar(g.nome)}</b>
      <small>${escapar(g.descricao || '')}${g.descricao ? ' · ' : ''}${g.membros} ${g.membros === 1 ? 'membro' : 'membros'}</small>
      ${g.codigo ? `<small class="codigo-turma">Código de convite: <b>${escapar(g.codigo)}</b> <button onclick="copiarCodigo('${escapar(g.codigo)}')">copiar</button></small>` : ''}
    </div>
    <div class="botoes-grupo">
      <button class="acao discreta pequena" onclick="verMembros(${g.id}, '${escapar(g.nome).replace(/'/g, '&#39;')}')">Membros</button>
      <button class="acao discreta pequena" onclick="abrirDesafio('grupo:${g.id}')"><svg class="ic" aria-hidden="true"><use href="#i-trofeu"></use></svg> Ranking</button>
      <button class="acao discreta pequena" onclick="sairDoGrupo(${g.id})">Sair</button>
    </div>
  </div>`;
}

async function copiarCodigo(codigo) {
  try { await navigator.clipboard.writeText(codigo); avisoSim('Código copiado! Mande para a turma.'); }
  catch (e) { avisoSim(`Código: ${codigo}`); }
}

function desenharPaginaGrupos() {
  document.getElementById('cabecalho-grupo').innerHTML = '';
  document.getElementById('area-publicar').innerHTML = '';
  const objetivos = (window.todosGrupos || []).filter(g => g.tipo === 'objetivo');
  const turmas = meusGrupos.filter(g => g.tipo === 'turma');
  document.getElementById('lista-posts').innerHTML = `
    ${usuarioLogado ? `<div class="grade-grupos-acoes">
      <form class="painel" onsubmit="entrarComCodigo(event)">
        <b>Entrar numa turma</b><small>Peça o código para quem criou a turma.</small>
        <div class="linha-form"><input class="entrada-modal" id="codigo-turma" maxlength="8" placeholder="Ex.: K7QX2M" autocomplete="off">
        <button class="acao">Entrar</button></div>
      </form>
      <form class="painel" onsubmit="criarTurma(event)">
        <b>Criar uma turma</b><small>A sala da escola, o grupo do cursinho… Só entra quem tiver o código.</small>
        <div class="linha-form"><input class="entrada-modal" id="nome-turma" maxlength="60" placeholder="Ex.: 3º B · E.E. Machado de Assis">
        <button class="acao">Criar</button></div>
      </form>
    </div>` : `<div class="painel vazio" style="margin-bottom:18px">Entre na sua conta para participar dos grupos.<br>
      <button class="acao" style="margin:14px auto 0" onclick="abrirConta('entrar')">Entrar</button></div>`}
    ${turmas.length ? `<div class="rotulo-galeria">Suas turmas</div><div class="lista-grupos">${turmas.map(cartaoGrupo).join('')}</div>` : ''}
    <div class="rotulo-galeria">Grupos por objetivo</div>
    <div class="lista-grupos">${objetivos.map(cartaoGrupo).join('')}</div>`;
}

function cartaoGrupo(g) {
  return `<div class="cartao-grupo">
    <div><b>${g.tipo === 'turma' ? '<svg class="ic" aria-hidden="true"><use href="#i-escola"></use></svg>' : '<svg class="ic" aria-hidden="true"><use href="#i-alvo"></use></svg>'} ${escapar(g.nome)}</b><small>${escapar(g.descricao || '')}</small>
      <small>${g.membros} ${g.membros === 1 ? 'membro' : 'membros'}</small></div>
    ${g.sou_membro ? `<button class="acao discreta pequena" onclick="trocarFeed(${g.id})">Abrir</button>`
      : `<button class="acao pequena" onclick="entrarNoGrupo(${g.id})">Entrar</button>`}
  </div>`;
}

async function acaoGrupo(rota, corpo, depois) {
  if (!usuarioLogado) return abrirConta('entrar');
  try {
    const r = await fetch(`${API_URL}${rota}`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() }, body: JSON.stringify(corpo || {}) });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    await depois(dados);
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}
const entrarNoGrupo = id => acaoGrupo(`/api/grupos/${id}/entrar`, {}, () => trocarFeed(id));
function entrarComCodigo(evento) {
  evento.preventDefault();
  acaoGrupo('/api/grupos/entrar', { codigo: document.getElementById('codigo-turma').value }, d => trocarFeed(d.id));
}
function criarTurma(evento) {
  evento.preventDefault();
  acaoGrupo('/api/grupos', { nome: document.getElementById('nome-turma').value }, d => {
    avisoSim(`Turma criada! Código de convite: ${d.codigo}`);
    trocarFeed(d.id);
  });
}
async function sairDoGrupo(id) {
  if (!await confirmar('Sair deste grupo? Se você for o dono de uma turma, ela passa para o membro mais antigo.', { sim: 'Sair' })) return;
  acaoGrupo(`/api/grupos/${id}/sair`, {}, () => trocarFeed('grupos'));
}

async function verMembros(id, nome) {
  abrirListaPessoas(`Membros · ${nome}`, async () => {
    const r = await fetch(`${API_URL}/api/grupos/${id}`, { headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    return dados.membros.map(m => ({ ...m, detalhe: m.papel === 'dono' ? 'criou a turma' : '' }));
  });
}

async function moderarPost(id, acao) {
  const perguntas = {
    apagar: 'Apagar este post para sempre?',
    denunciar: 'Denunciar este post? Ele é revisado pelos administradores e, com 3 denúncias, sai do ar.',
    restaurar: 'Restaurar este post? Ele volta para o feed e as denúncias são descartadas.'
  };
  if (!await confirmar(perguntas[acao], { sim: { apagar: 'Apagar', denunciar: 'Denunciar', restaurar: 'Restaurar' }[acao], perigo: acao === 'apagar' })) return;
  const pedido = {
    apagar: { metodo: 'DELETE', rota: `/api/posts/${id}` },
    denunciar: { metodo: 'POST', rota: `/api/posts/${id}/denunciar` },
    restaurar: { metodo: 'POST', rota: `/api/posts/${id}/restaurar` }
  }[acao];
  try {
    const r = await fetch(`${API_URL}${pedido.rota}`, {
      method: pedido.metodo,
      headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
      body: '{}'
    });
    const dados = await r.json();
    if (!r.ok || acao === 'denunciar') alert(dados.error || dados.message);
  } catch (e) {
    alert(SEM_SERVIDOR);
  }
  abrirFeed();
}

function confirmar(texto, { sim = 'Confirmar', nao = 'Voltar', perigo = false } = {}) {
  return new Promise(resolver => {
    const modal = document.getElementById('modal-confirmar');
    const botaoSim = document.getElementById('sim-confirmar');
    const botaoNao = document.getElementById('nao-confirmar');
    document.getElementById('texto-confirmar').textContent = texto;
    botaoSim.textContent = sim;
    botaoNao.textContent = nao;
    botaoSim.classList.toggle('perigo', perigo);
    const fechar = resposta => {
      modal.classList.add('escondido');
      document.removeEventListener('keydown', teclas, true);
      resolver(resposta);
    };
    const teclas = e => { if (e.key === 'Escape') { e.stopPropagation(); fechar(false); } };
    botaoSim.onclick = () => fechar(true);
    botaoNao.onclick = () => fechar(false);
    modal.onclick = e => { if (e.target === modal) fechar(false); };
    document.addEventListener('keydown', teclas, true);
    modal.classList.remove('escondido');
    botaoNao.focus();
  });
}

const CHAVE_SIMULADO = 'mm_simulado';
const CHAVE_SIMULADOS_FEITOS = 'mm_simulados_feitos';
const DIAS_SIM = {
  1: { nome: 'Dia 1', areas: ['linguagens', 'humanas'], minutos: 330, sobre: 'Linguagens, Ciências Humanas e Redação' },
  2: { nome: 'Dia 2', areas: ['natureza', 'matematica'], minutos: 300, sobre: 'Ciências da Natureza e Matemática' }
};
const AREA_DA_DISCIPLINA = { 'linguagens': 'linguagens', 'ciencias-humanas': 'humanas', 'ciencias-natureza': 'natureza', 'matematica': 'matematica' };
const AVISOS_SIM = [60, 30, 15, 5];
const ANULADAS_SIM = { 2009: { 1: [101] }, 2024: { 2: [129] }, 2025: { 2: [123, 132, 174] } };
const anuladasDoDia = (ano, dia) => ((ANULADAS_SIM[ano] || {})[dia]) || [];
const anuladasDoAno = ano => [...anuladasDoDia(ano, 1), ...anuladasDoDia(ano, 2)];
function textoQuestoesDoDia(ano, dia, n) {
  if (n >= 90) return '90 questões';
  const anuladas = anuladasDoDia(ano, dia);
  if (anuladas.length && n + anuladas.length >= 90) return `${n} questões · ${anuladas.length === 1 ? '1 anulada' : anuladas.length + ' anuladas'} pelo INEP`;
  return `${n} de 90 questões no banco`;
}
function avisoAnuladas(ano) {
  const lista = anuladasDoAno(ano);
  if (!lista.length) return '';
  const nums = lista.map(n => `${n}`).join(', ').replace(/, (\d+)$/, ' e $1');
  return `<div class="aviso-anuladas" role="note"><b>ℹ️ ${lista.length === 1 ? 'Falta 1 questão' : `Faltam ${lista.length} questões`}, e está certo assim.</b>
    O INEP anulou ${lista.length === 1 ? 'a questão' : 'as questões'} ${nums} do ENEM ${ano} (depois da prova, viu que não ${lista.length === 1 ? 'tinha' : 'tinham'} uma resposta certa).
    Questão anulada não vale ponto para ninguém, então ela fica fora do simulado. A prova não está incompleta.</div>`;
}

const TEMAS_REDACAO = {
  2026: 'A valorização do Sistema Único de Saúde (SUS) como direito universal',
  2025: 'Perspectivas acerca do envelhecimento na sociedade brasileira',
  2024: 'Desafios para a valorização da herança africana no Brasil',
  2023: 'Desafios para o enfrentamento da invisibilidade do trabalho de cuidado realizado pela mulher no Brasil',
  2022: 'Desafios para a valorização de comunidades e povos tradicionais no Brasil',
  2021: 'Invisibilidade e registro civil: garantia de acesso à cidadania no Brasil',
  2020: 'O estigma associado às doenças mentais na sociedade brasileira',
  2019: 'Democratização do acesso ao cinema no Brasil',
  2018: 'Manipulação do comportamento do usuário pelo controle de dados na internet',
  2017: 'Desafios para a formação educacional de surdos no Brasil',
  2016: 'Caminhos para combater a intolerância religiosa no Brasil',
  2015: 'A persistência da violência contra a mulher na sociedade brasileira',
  2014: 'Publicidade infantil em questão no Brasil',
  2013: 'Efeitos da implantação da Lei Seca no Brasil',
  2012: 'Movimento imigratório para o Brasil no século XXI',
  2011: 'Viver em rede no século XXI: os limites entre o público e o privado',
  2010: 'O trabalho na construção da dignidade humana',
  2009: 'O indivíduo frente à ética nacional'
};
const PROVAS_DO_INEP = 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos';
const CARACTERES_POR_LINHA = 72;
const LINHAS_REDACAO = { minimo: 7, maximo: 30 };

let sim = null;
let escolhaSim = { ano: null, lingua: 'ingles' };
let anosSim = null;
let historicoSim = null;
let relogioProva = null;

function salvarSim() {
  try { if (sim) localStorage.setItem(CHAVE_SIMULADO, JSON.stringify(sim)); else localStorage.removeItem(CHAVE_SIMULADO); }
  catch (e) { avisoSim('Não consegui salvar o simulado neste navegador. Não feche a página.'); }
}
function carregarSim() {
  try { sim = JSON.parse(localStorage.getItem(CHAVE_SIMULADO)); } catch (e) { sim = null; }
}
function historicoLocal() {
  try { return JSON.parse(localStorage.getItem(CHAVE_SIMULADOS_FEITOS)) || []; } catch (e) { return []; }
}

async function carregarHistoricoSim() {
  if (!usuarioLogado) { historicoSim = historicoLocal(); return; }
  try {
    const r = await fetch(`${API_URL}/api/simulados`, { headers: cabecalhoAuth() });
    if (!r.ok) throw new Error();
    historicoSim = (await r.json()).simulados;
  } catch (e) {
    historicoSim = historicoLocal();
  }
}

async function guardarNoHistorico(registro) {
  if (usuarioLogado) {
    try {
      const r = await fetch(`${API_URL}/api/simulados`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() }, body: JSON.stringify(registro)
      });
      if (r.ok) { historicoSim = null; return; }
    } catch (e) {  }
  }
  const lista = historicoLocal();
  lista.unshift({ ...registro, data: Date.now() });
  try { localStorage.setItem(CHAVE_SIMULADOS_FEITOS, JSON.stringify(lista.slice(0, 40))); } catch (e) {}
  historicoSim = null;
}

const restanteSim = () => sim.duracaoMs - sim.gastoMs - (sim.retomadoEm ? Date.now() - sim.retomadoEm : 0);
function formatarTempo(ms) {
  const t = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(t / 3600)}:${String(Math.floor(t / 60) % 60).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
}
const duracaoTexto = min => `${Math.floor(min / 60)}h${min % 60 ? String(min % 60).padStart(2, '0') : ''}`;
const nomeDaProva = s => (s.ano === 'misto' ? 'Simulado misto' : `ENEM ${s.ano}`);
const respondidasSim = () => Object.keys(sim.respostas).length;
const ultimoDoDia = (ano, dia) => (historicoSim || []).find(h => String(h.ano) === String(ano) && h.dia === dia);

function contarLinhas(texto) {
  return texto.split('\n').reduce((t, p) => t + (p.trim() ? Math.ceil(p.length / CARACTERES_POR_LINHA) : 0), 0);
}

async function abrirSimulado() {
  carregarSim();
  if (sim && sim.entregue && sim.resultado) return desenharResultadoSim();
  desenharTelaSim();
  const pedidos = [];
  if (!anosSim) pedidos.push(fetch(`${API_URL}/api/simulado/anos`).then(r => r.json()).then(d => { anosSim = d.anos || []; }).catch(() => { anosSim = []; }));
  if (!historicoSim) pedidos.push(carregarHistoricoSim());
  if (pedidos.length) {
    await Promise.all(pedidos);
    if (!document.getElementById('tela-simulado').classList.contains('escondido') && !(sim && sim.entregue)) desenharTelaSim();
  }
}

function desenharTelaSim() {
  const andamento = sim && !sim.entregue ? `
    <div class="painel em-andamento" style="margin-bottom:22px">
      <div><b>Em andamento: ${escapar(nomeDaProva(sim))} · ${DIAS_SIM[sim.dia].nome}</b>
        <small>${respondidasSim()} de ${sim.questoes.length} respondidas · ${formatarTempo(restanteSim())} restantes${sim.retomadoEm ? '' : ' (pausado)'}</small></div>
      <button class="acao" onclick="continuarSimulado()">Continuar</button>
      <button class="acao discreta" onclick="descartarSimulado()">Descartar</button>
    </div>` : '';
  document.getElementById('conteudo-simulado').innerHTML = andamento +
    (escolhaSim.ano === null ? listaDeEnems() : paginaDoEnem(escolhaSim.ano));
}

function listaDeEnems() {
  const anos = anosSim === null ? null : anosSim.filter(a => a.dia1 || a.dia2);
  const cartao = a => {
    const feito = [1, 2].map(d => ultimoDoDia(a.ano, d));
    const faltam = 180 - a.dia1 - a.dia2;
    const soAnuladas = faltam > 0 && faltam <= anuladasDoAno(a.ano).length;
    return `<button class="cartao-enem" onclick="abrirEnem(${a.ano})">
      <span class="ano-enem">ENEM ${a.ano}</span>
      <span class="tema-enem">Redação: ${escapar(TEMAS_REDACAO[a.ano] || '—')}</span>
      <span class="dias-enem">
        ${[1, 2].map(d => `<span class="${feito[d - 1] ? 'feito' : ''}">${feito[d - 1] ? `✓ Dia ${d} · ${feito[d - 1].acertos}/${feito[d - 1].total}` : `Dia ${d}`}</span>`).join('')}
      </span>
      ${soAnuladas ? `<small>${a.dia1 + a.dia2} questões · ${faltam === 1 ? '1 anulada' : faltam + ' anuladas'} pelo INEP</small>`
        : faltam > 0 ? `<small>${a.dia1 + a.dia2} de 180 questões no banco</small>` : ''}
    </button>`;
  };
  return `
    <div class="cabecalho-secao">
      <h1>Simulado <button class="botao-ajuda" onclick="abrirAjuda('simulado')" aria-label="Como funciona o simulado">?</button></h1>
      <p>Escolha um ENEM e faça a prova inteira: os dois dias, com a redação daquele ano e o tempo oficial.</p>
    </div>
    <div class="lista-enems">
      ${anos === null ? '<div class="vazio">Carregando as provas…</div>' : anos.map(cartao).join('')}
      <button class="cartao-enem misto" onclick="abrirEnem('misto')">
        <span class="ano-enem">Simulado misto</span>
        <span class="tema-enem">Questões sorteadas de vários anos e uma proposta de redação sorteada.</span>
      </button>
    </div>
    ${historicoHtml()}`;
}

function paginaDoEnem(ano) {
  const info = ano === 'misto' ? { dia1: 90, dia2: 90 } : (anosSim || []).find(a => a.ano === ano) || { dia1: 0, dia2: 0 };
  const ocupado = sim && !sim.entregue;
  const feitos = [1, 2].map(d => ultimoDoDia(ano, d));
  const temLingua = ano === 'misto' || Number(ano) >= 2010;
  const diaCartao = dia => {
    const d = DIAS_SIM[dia];
    const f = feitos[dia - 1];
    const emAndamento = ocupado && String(sim.ano) === String(ano) && sim.dia === dia;
    const botao = emAndamento
      ? `<button class="acao" onclick="continuarSimulado()">Continuar</button>`
      : `<button class="acao${f ? ' discreta' : ''}" onclick="comecarSimulado(${dia}, this)" ${ocupado || !info['dia' + dia] ? 'disabled' : ''}>${f ? 'Refazer' : 'Começar'} ${d.nome}</button>`;
    return `<div class="dia-sim">
      <b>${d.nome}</b>
      <span>${d.sobre}<br>${ano === 'misto' ? '90 questões' : textoQuestoesDoDia(ano, dia, info['dia' + dia])}${dia === 1 && temLingua ? ' · 5 de língua estrangeira' : ''}</span>
      <span class="tempo"><svg class="ic" aria-hidden="true"><use href="#i-relogio"></use></svg> ${duracaoTexto(d.minutos)}</span>
      ${f ? `<span class="ultimo">Último resultado: <b>${f.acertos}/${f.total}</b> · ${f.areas.map(a => `${escapar(nomeDaArea(a.area))} ${a.nota ? 'TRI ' + a.nota : a.acertos + '/' + a.total}`).join(' · ')}</span>` : ''}
      ${botao}
    </div>`;
  };
  const tema = ano === 'misto' ? null : TEMAS_REDACAO[ano];
  const completo = feitos[0] && feitos[1] && ano !== 'misto';
  return `
    <button class="voltar-sim" onclick="abrirEnem(null)">← Todos os ENEMs</button>
    <div class="cabecalho-secao">
      <h1>${ano === 'misto' ? 'Simulado misto' : `ENEM ${ano}`}</h1>
      <p>${tema ? `Tema da redação: <b>${escapar(tema)}</b>` : 'Questões sorteadas de vários anos e uma proposta de redação sorteada.'}</p>
    </div>
    ${completo ? resultadoDoEnem(feitos) : ''}
    <div class="dias-sim">${diaCartao(1)}${diaCartao(2)}</div>
    ${ano === 'misto' ? '' : avisoAnuladas(ano)}
    ${temLingua ? `<div class="opcoes-sim" style="grid-template-columns:1fr">
      <div>
        <label>Língua estrangeira (dia 1)</label>
        <div class="chaves" style="max-width:360px">
          ${['ingles', 'espanhol'].map(l => `<button aria-pressed="${escolhaSim.lingua === l}" onclick="escolhaSim.lingua = '${l}'; desenharTelaSim()">${l === 'ingles' ? 'Inglês' : 'Espanhol'}</button>`).join('')}
        </div>
      </div>
    </div>` : '<p class="pista">O ENEM 2009 não tinha língua estrangeira: ela só entrou na prova em 2010.</p>'}
    <p class="aviso-sim">O tempo é o oficial: 5h30 no dia 1 (já com a redação) e 5h no dia 2. Dá para pausar se precisar de um intervalo.
      O gabarito e a nota TRI aparecem quando você entregar. ${usuarioLogado ? 'O resultado fica salvo na sua conta.' : 'Sem conta, o resultado fica só neste navegador.'}</p>`;
}

function resultadoDoEnem(feitos) {
  const areas = feitos.flatMap(f => f.areas);
  const notas = areas.map(a => a.nota).filter(Boolean);
  const media = notas.length === 4 ? Math.round(notas.reduce((t, n) => t + n, 0) / 4) : null;
  return `<div class="painel boletim">
    <div class="rotulo-modal" style="margin-top:0">Seu ENEM completo</div>
    <div class="boletim-notas">${areas.map(a => `<div><small>${escapar(nomeDaArea(a.area))}</small><b>${a.nota || '—'}</b><small>${a.acertos}/${a.total}</small></div>`).join('')}
      <div class="media"><small>Média das 4 áreas</small><b>${media || '—'}</b><small>${feitos[0].acertos + feitos[1].acertos}/180 acertos</small></div>
    </div>
    <p class="aviso-sim" style="margin:10px 0 0">A nota da redação não entra na média: ela precisa de correção humana.</p>
  </div>`;
}

function historicoHtml() {
  const lista = historicoSim || [];
  if (!lista.length) return '';
  return `<div class="rotulo-galeria" style="margin-top:34px">Seus simulados${usuarioLogado ? '' : ' (neste navegador)'}</div>
    <div class="historico-sim">${lista.slice(0, 20).map(f => `
      <div class="linha-hist">
        <span><b>${escapar(nomeDaProva(f))} · ${DIAS_SIM[f.dia].nome}</b><br>
          <small>${new Date(f.data).toLocaleDateString('pt-BR')} · ${f.areas.map(a => `${escapar(nomeDaArea(a.area))}: ${a.acertos}/${a.total}${a.nota ? ` (TRI ${a.nota})` : ''}`).join(' · ')}${f.redacao ? ' · com redação' : ''}</small></span>
        <b class="total">${f.acertos}/${f.total}</b>
      </div>`).join('')}</div>`;
}

function abrirEnem(ano) {
  escolhaSim.ano = ano;
  desenharTelaSim();
  window.scrollTo(0, 0);
}

async function comecarSimulado(dia, botao) {
  const ano = escolhaSim.ano;
  if (botao) { botao.disabled = true; botao.textContent = 'Montando a prova…'; }
  try {
    const r = await fetch(`${API_URL}/api/simulado?dia=${dia}&ano=${ano}&lingua=${escolhaSim.lingua}`);
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    const anosComTema = Object.keys(TEMAS_REDACAO);
    const anoDoTema = ano === 'misto' ? anosComTema[Math.floor(Math.random() * anosComTema.length)] : ano;
    sim = {
      dia, ano, lingua: escolhaSim.lingua, questoes: dados.questoes,
      respostas: {}, marcadas: [], atual: 0, avisos: [], vendoRedacao: false,
      redacao: dia === 1 && TEMAS_REDACAO[anoDoTema] ? { ano: Number(anoDoTema), tema: TEMAS_REDACAO[anoDoTema], texto: '' } : null,
      duracaoMs: DIAS_SIM[dia].minutos * 60000, gastoMs: 0, retomadoEm: Date.now(), entregue: false
    };
    salvarSim();
    continuarSimulado();
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
    desenharTelaSim();
  }
}

async function descartarSimulado() {
  if (!await confirmar('Descartar este simulado? As respostas e a redação dele se perdem.', { sim: 'Descartar', perigo: true })) return;
  sim = null;
  salvarSim();
  desenharTelaSim();
}

function continuarSimulado() {
  irPara('prova');
  if (!sim.entregue && !sim.retomadoEm) mostrarPausa();
  desenharProva();
  if (!sim.entregue) iniciarRelogioProva();
}

function iniciarRelogioProva() {
  pararRelogioProva();
  atualizarRelogioProva();
  relogioProva = setInterval(atualizarRelogioProva, 1000);
}
function pararRelogioProva() { if (relogioProva) clearInterval(relogioProva); relogioProva = null; }

function atualizarRelogioProva() {
  if (!sim || sim.entregue) return;
  const resta = restanteSim();
  const relogio = document.getElementById('relogio-prova');
  relogio.textContent = formatarTempo(resta);
  relogio.classList.toggle('pouco', resta < 15 * 60000);
  const pausa = document.getElementById('relogio-pausa');
  if (pausa) pausa.textContent = formatarTempo(resta);
  for (const min of AVISOS_SIM) {
    if (sim.retomadoEm && resta <= min * 60000 && resta > (min - 1) * 60000 && !sim.avisos.includes(min)) {
      sim.avisos.push(min);
      salvarSim();
      avisoSim(min === 60 ? 'Falta 1 hora para acabar a prova.' : `Faltam ${min} minutos para acabar a prova.`);
    }
  }
  if (resta <= 0) entregarSimulado(true);
}

function avisoSim(texto) {
  document.querySelector('.toast-sim')?.remove();
  const t = document.createElement('div');
  t.className = 'toast-sim';
  t.setAttribute('role', 'status');
  t.textContent = texto;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 6000);
}

function desenharProva() {
  if (sim.vendoRedacao && sim.redacao) return desenharRedacao();
  const q = sim.questoes[sim.atual];
  const total = sim.questoes.length;
  const area = AREA_DA_DISCIPLINA[q.disciplina];
  const alternativas = typeof q.alternativas === 'string' ? JSON.parse(q.alternativas) : (q.alternativas || []);
  const minha = sim.respostas[sim.atual];
  const marcada = sim.marcadas.includes(sim.atual);
  const corrigindo = sim.entregue;

  desenharBarraProva();
  document.getElementById('painel-prova').innerHTML = `
    <div class="cabeca-prova">
      <b>Questão ${sim.atual + 1} <small>de ${total}</small></b>
      <small>${escapar(nomeDaArea(area))}${q.lingua ? ` · ${q.lingua === 'ingles' ? 'Inglês' : 'Espanhol'}` : ''} · ENEM ${escapar(q.ano)}</small>
    </div>
    ${corrigindo ? '' : barraGrifo(q.id)}
    <div class="enunciado" data-q="${q.id}">${enunciadoComGrifos(q)}</div>
    <div id="lista-alts">${alternativas.map((t, i) => {
      let classe = '';
      if (corrigindo) classe = i === q.correta ? ' gabarito' : (i === minha ? ' errou' : '');
      else if (i === minha) classe = ' escolhida';
      else classe = classeRiscada(q.id, i);
      return `<button class="alt${classe}" data-q="${q.id}" data-i="${i}" ${corrigindo ? 'disabled' : ''} onclick="escolherSim(${i})" aria-pressed="${i === minha}">
        <span class="letra">${LETRAS[i] || i + 1}</span><span>${formatarEnunciado(t)}</span></button>`;
    }).join('')}</div>
    ${corrigindo ? `<div class="nota-gabarito" style="margin-top:6px"><strong>Gabarito: ${LETRAS[q.correta]}</strong> ·
      ${minha === undefined ? 'você deixou em branco' : minha === q.correta ? 'você acertou' : `você marcou ${LETRAS[minha]}`}
      <div style="margin-top:10px">${botaoDiscussao(q.id)}</div></div>` : ''}
    <div class="rodape-prova">
      <button class="acao discreta" onclick="irParaQuestaoSim(${sim.atual - 1})" ${sim.atual === 0 ? 'disabled' : ''}>← Anterior</button>
      ${corrigindo ? '<span class="marcar"></span>' : `<button class="acao discreta marcar" aria-pressed="${marcada}" onclick="marcarSim()">${marcada ? '⚑ Marcada para revisar' : '⚐ Marcar para revisar'}</button>`}
      <button class="acao" onclick="${sim.atual === total - 1 ? 'abrirGrade()' : `irParaQuestaoSim(${sim.atual + 1})`}">${sim.atual === total - 1 ? 'Ver todas' : 'Próxima →'}</button>
    </div>
    <p class="dica-teclado">Atalhos: <kbd>A</kbd>–<kbd>E</kbd> marcam · <kbd>←</kbd> <kbd>→</kbd> mudam de questão</p>`;
}

function desenharBarraProva() {
  const corrigindo = sim.entregue;
  document.getElementById('qual-prova').textContent = `${nomeDaProva(sim)} · ${DIAS_SIM[sim.dia].nome}`;
  document.getElementById('contagem-prova').textContent = corrigindo
    ? `${sim.resultado.acertos}/${sim.questoes.length} acertos` : `${respondidasSim()}/${sim.questoes.length}`;
  document.getElementById('botao-pausar').classList.toggle('escondido', corrigindo);
  const red = document.getElementById('botao-redacao');
  red.classList.toggle('escondido', !sim.redacao);
  red.setAttribute('aria-pressed', Boolean(sim.vendoRedacao));
  red.onclick = () => { sim.vendoRedacao = !sim.vendoRedacao; salvarSim(); desenharProva(); window.scrollTo(0, 0); };
  const entregar = document.getElementById('botao-entregar');
  entregar.textContent = corrigindo ? 'Voltar ao resultado' : 'Entregar';
  entregar.onclick = corrigindo ? () => irPara('simulado') : () => entregarSimulado();
  if (corrigindo) document.getElementById('relogio-prova').textContent = 'Correção';
}

let textosMotivadores = {};
addEventListener('load', () => setTimeout(() => fetch('textos-motivadores.json').then(r => r.json()).then(d => { textosMotivadores = d; }).catch(() => {}), 5000));

const anoDoTema = tema => Object.keys(TEMAS_REDACAO).find(a => TEMAS_REDACAO[a] === tema) || null;

function htmlTextosMotivadores(ano) {
  const textos = (textosMotivadores[ano] && textosMotivadores[ano].textos) || [];
  if (!textos.length) {
    return `<p class="pista">Os textos motivadores estão no caderno oficial, no
      <a href="${PROVAS_DO_INEP}" target="_blank" rel="noopener">site do INEP (provas e gabaritos${ano ? ` de ${ano}` : ''})</a>.</p>`;
  }
  return `<div class="textos-motivadores">${textos.map((t, i) => `<figure>
      <figcaption>Texto ${['I', 'II', 'III', 'IV', 'V', 'VI'][i] || i + 1}</figcaption>
      ${t.imagem ? `<img src="${escapar(t.imagem)}" alt="${escapar(t.descricao || '')}" loading="lazy">` : ''}
      ${t.texto ? `<p>${escapar(t.texto)}</p>` : ''}
      ${t.fonte ? `<small>${escapar(t.fonte)}</small>` : ''}
    </figure>`).join('')}</div>`;
}

const PROPOSTA_ENEM = tema => `A partir da leitura dos textos motivadores e com base nos conhecimentos construídos ao longo de sua
  formação, redija texto dissertativo-argumentativo em modalidade escrita formal da língua portuguesa sobre o tema
  <b>“${escapar(tema)}”</b>, apresentando proposta de intervenção que respeite os direitos humanos. Selecione,
  organize e relacione, de forma coerente e coesa, argumentos e fatos para defesa de seu ponto de vista.`;

function htmlPropostaDoTema(tema, aberta) {
  const ano = anoDoTema(tema);
  if (!ano) return '';
  return `<details class="proposta-dobravel"${aberta ? ' open' : ''}><summary>Proposta e textos motivadores do ENEM ${ano}</summary>
    <div class="proposta"><p>${PROPOSTA_ENEM(tema)}</p>${htmlTextosMotivadores(ano)}</div></details>`;
}

function desenharRedacao() {
  desenharBarraProva();
  const r = sim.redacao;
  const corrigindo = sim.entregue;
  document.getElementById('painel-prova').innerHTML = `
    <div class="cabeca-prova"><b>Redação</b><small>ENEM ${r.ano} · texto dissertativo-argumentativo</small></div>
    <div class="proposta">
      <p>${PROPOSTA_ENEM(r.tema)}</p>
      ${htmlTextosMotivadores(r.ano)}
      <p class="pista">A redação tem de ${LINHAS_REDACAO.minimo} a ${LINHAS_REDACAO.maximo} linhas e deve ter um título só se você quiser.</p>
    </div>
    <textarea class="folha-redacao" id="folha-redacao" maxlength="6000" ${corrigindo ? 'readonly' : ''}
      placeholder="Escreva sua redação aqui…" oninput="escreverRedacao(this.value)">${escapar(r.texto)}</textarea>
    <div class="contador" id="linhas-redacao"></div>
    <div class="rodape-prova">
      <button class="acao discreta" onclick="sim.vendoRedacao = false; salvarSim(); desenharProva()">← Voltar às questões</button>
    </div>`;
  atualizarLinhas();
}

let salvarRedacaoDepois = null;
function escreverRedacao(texto) {
  sim.redacao.texto = texto;
  atualizarLinhas();
  clearTimeout(salvarRedacaoDepois);
  salvarRedacaoDepois = setTimeout(salvarSim, 500);
}

function atualizarLinhas() {
  const alvo = document.getElementById('linhas-redacao');
  if (!alvo) return;
  const n = contarLinhas(sim.redacao.texto);
  const { minimo, maximo } = LINHAS_REDACAO;
  alvo.textContent = `${n} de ${maximo} linhas (aprox.)${n > maximo ? ' · passou do limite' : n > 0 && n < minimo ? ` · mínimo de ${minimo}` : ''}`;
  alvo.style.color = n > maximo || (n > 0 && n < minimo) ? 'var(--errado)' : '';
}

function escolherSim(i) {
  if (!sim || sim.entregue) return;
  if (sim.respostas[sim.atual] === i) delete sim.respostas[sim.atual];
  else sim.respostas[sim.atual] = i;
  salvarSim();
  desenharProva();
}

function marcarSim() {
  const i = sim.marcadas.indexOf(sim.atual);
  if (i >= 0) sim.marcadas.splice(i, 1); else sim.marcadas.push(sim.atual);
  salvarSim();
  desenharProva();
}

function irParaQuestaoSim(i) {
  if (i < 0 || i >= sim.questoes.length) return;
  sim.atual = i;
  sim.vendoRedacao = false;
  salvarSim();
  fecharModal('modal-grade');
  desenharProva();
  window.scrollTo(0, 0);
}

function abrirRedacaoSim() {
  sim.vendoRedacao = true;
  salvarSim();
  fecharModal('modal-grade');
  desenharProva();
  window.scrollTo(0, 0);
}

function abrirGrade() {
  const dia = DIAS_SIM[sim.dia];
  const blocos = dia.areas.map(area => {
    const indices = sim.questoes.map((q, i) => (AREA_DA_DISCIPLINA[q.disciplina] === area ? i : -1)).filter(i => i >= 0);
    return `<div class="rotulo-modal">${escapar(nomeDaArea(area))}</div>
      <div class="grade-questoes">${indices.map(i => {
        const q = sim.questoes[i];
        let classe = '';
        if (sim.entregue) classe = sim.respostas[i] === q.correta ? 'certo' : 'errado';
        else if (sim.respostas[i] !== undefined) classe = 'feita';
        if (!sim.entregue && sim.marcadas.includes(i)) classe += ' marcada';
        if (i === sim.atual && !sim.vendoRedacao) classe += ' atual';
        return `<button class="${classe}" onclick="irParaQuestaoSim(${i})" aria-label="Questão ${i + 1}">${i + 1}</button>`;
      }).join('')}</div>`;
  }).join('');
  const redacao = sim.redacao ? `<div class="rotulo-modal">Redação</div>
    <button class="acao ${sim.redacao.texto.trim() ? '' : 'discreta'}" style="width:100%;margin:0 0 6px" onclick="abrirRedacaoSim()">
      ${sim.redacao.texto.trim() ? `✓ Redação · ${contarLinhas(sim.redacao.texto)} linhas` : 'Redação (ainda em branco)'}</button>` : '';
  const legenda = sim.entregue
    ? '<i style="background:rgba(34,197,94,.18);border-color:var(--certo)"></i>acertou <i style="background:rgba(239,68,68,.16);border-color:var(--errado)"></i>errou ou deixou em branco'
    : `<span><i style="background:var(--marca-suave);border-color:var(--marca)"></i>respondida</span>
       <span><i style="background:var(--aviso);border-color:var(--aviso);border-radius:50%"></i>marcada para revisar</span>
       <span><i></i>sem resposta</span>`;
  const anuladas = anuladasDoDia(sim.ano, sim.dia);
  const nota = anuladas.length ? `<p class="aviso-anuladas" style="margin:12px 0 0">ℹ️ Este dia tem ${sim.questoes.length} questões porque o INEP anulou
    ${anuladas.length === 1 ? 'a questão' : 'as questões'} ${anuladas.join(', ').replace(/, (\d+)$/, ' e $1')} do ENEM ${escapar(String(sim.ano))}. Não falta nada.</p>` : '';
  document.getElementById('conteudo-grade').innerHTML = redacao + blocos + `<div class="legenda-grade">${legenda}</div>` + nota;
  abrirModal('modal-grade');
}

function pausarSimulado() {
  if (!sim || sim.entregue || !sim.retomadoEm) return;
  sim.gastoMs += Date.now() - sim.retomadoEm;
  sim.retomadoEm = null;
  salvarSim();
  mostrarPausa();
}
function mostrarPausa() {
  document.querySelector('.pausa-sim')?.remove();
  const tela = document.createElement('div');
  tela.className = 'pausa-sim';
  tela.innerHTML = `<b style="font-size:1.2rem">Simulado pausado</b>
    <span class="relogio-prova" id="relogio-pausa">${formatarTempo(restanteSim())}</span>
    <p>O tempo está parado e as questões ficam escondidas. Quando voltar, o cronômetro continua de onde parou.</p>
    <button class="acao" style="padding:13px 28px;margin:0" onclick="retomarSimulado()">Continuar prova</button>
    <button class="acao discreta pequena" style="margin:0" onclick="document.querySelector('.pausa-sim').remove(); irPara('simulado')">Sair e continuar depois</button>`;
  document.body.appendChild(tela);
}
function retomarSimulado() {
  sim.retomadoEm = Date.now();
  salvarSim();
  document.querySelector('.pausa-sim')?.remove();
  iniciarRelogioProva();
}

async function entregarSimulado(acabouOTempo) {
  if (!sim || sim.entregue) return;
  const brancas = sim.questoes.length - respondidasSim();
  const semRedacao = sim.redacao && !sim.redacao.texto.trim();
  const avisos = [];
  if (brancas) avisos.push(`${brancas} ${brancas === 1 ? 'questão está' : 'questões estão'} sem resposta e ${brancas === 1 ? 'conta' : 'contam'} como erro`);
  if (semRedacao) avisos.push('a redação está em branco');
  if (!acabouOTempo && !await confirmar(avisos.length
    ? `Entregar a prova? Atenção: ${avisos.join(' e ')}.`
    : 'Entregar a prova? Depois não dá para mudar as respostas.', { sim: 'Entregar' })) return;
  if (sim.entregue) return;

  pararRelogioProva();
  clearTimeout(salvarRedacaoDepois);
  if (sim.retomadoEm) { sim.gastoMs += Date.now() - sim.retomadoEm; sim.retomadoEm = null; }
  sim.gastoMs = Math.min(sim.gastoMs, sim.duracaoMs);
  sim.entregue = true;
  sim.vendoRedacao = false;
  document.querySelector('.pausa-sim')?.remove();

  const porArea = {};
  sim.questoes.forEach((q, i) => {
    const area = AREA_DA_DISCIPLINA[q.disciplina];
    porArea[area] = porArea[area] || { area, acertos: 0, total: 0, brancas: 0, nota: null };
    porArea[area].total++;
    if (sim.respostas[i] === undefined) porArea[area].brancas++;
    else if (sim.respostas[i] === q.correta) porArea[area].acertos++;
  });
  sim.resultado = { acertos: Object.values(porArea).reduce((t, a) => t + a.acertos, 0), areas: DIAS_SIM[sim.dia].areas.map(a => porArea[a]).filter(Boolean) };
  salvarSim();
  if (acabouOTempo) avisoSim('O tempo acabou e a prova foi entregue.');

  try {
    const r = await fetch(`${API_URL}/api/tri`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
      body: JSON.stringify({ so_estas: true, respostas: sim.questoes.map((q, i) => ({ questao_id: q.id, acertou: sim.respostas[i] === q.correta })) })
    });
    const notas = (await r.json()).notas || {};
    for (const a of sim.resultado.areas) if (notas[a.area] && notas[a.area].nota !== null) a.nota = notas[a.area].nota;
  } catch (e) {  }
  salvarSim();

  const segundos = Math.max(1, Math.round(sim.gastoMs / 1000 / Math.max(1, respondidasSim())));
  sim.questoes.forEach((q, i) => {
    if (sim.respostas[i] === undefined) return;
    const acertou = sim.respostas[i] === q.correta;
    anotarResposta(AREA_DA_DISCIPLINA[q.disciplina], acertou);
    anotarRespostaLocal(q.id, acertou);
    registrarResposta(q.id, acertou, segundos);
  });
  desenharTudo();
  buscarNotasTri();

  await guardarNoHistorico({
    dia: sim.dia, ano: sim.ano, acertos: sim.resultado.acertos, total: sim.questoes.length,
    areas: sim.resultado.areas, tempo_ms: Math.round(sim.gastoMs), redacao: sim.redacao ? sim.redacao.texto : null
  });
  irPara('simulado');
}

function desenharResultadoSim() {
  setTimeout(() => mostrarRumoNoResultado('res-rumo-sim'), 1200);
  const r = sim.resultado;
  const total = sim.questoes.length;
  const red = sim.redacao;
  const pct = (acertos, de) => (de ? Math.round(100 * acertos / de) : 0);
  const notas = r.areas.map(a => a.nota).filter(Boolean);
  const triMedia = notas.length ? Math.round(notas.reduce((t, n) => t + n, 0) / notas.length) : null;
  const brancas = r.areas.reduce((t, a) => t + a.brancas, 0);
  const numero = (valor, rotulo, detalhe = '') => `<div class="numero-res"><b>${valor}</b><span>${rotulo}</span>${detalhe ? `<small>${detalhe}</small>` : ''}</div>`;
  document.getElementById('conteudo-simulado').innerHTML = `
    <div class="resultado-sim">
      <div class="cabecalho-secao">
        <h1>Resultado · ${escapar(nomeDaProva(sim))} · ${DIAS_SIM[sim.dia].nome}</h1>
        <p>Tempo usado: ${formatarTempo(sim.gastoMs)} de ${formatarTempo(sim.duracaoMs)}</p>
      </div>
      <div class="painel">
        <div id="res-rumo-sim"></div>
        <div class="numeros-res">
          ${numero(r.acertos, 'acertos', `de ${total} questões`)}
          ${numero(total - r.acertos, 'erros', brancas ? `${brancas} em branco` : '')}
          ${numero(pct(r.acertos, total) + '%', 'aproveitamento')}
          ${numero(triMedia || '—', 'nota TRI', triMedia ? (notas.length > 1 ? 'média das áreas' : 'estimada') : 'indisponível')}
        </div>
        <div class="areas-res">${r.areas.map(a => `
          <div class="area-res">
            <b>${escapar(nomeDaArea(a.area))}</b>
            <div class="linha-area-res">
              <span><b>${a.acertos}</b>acertos</span>
              <span><b>${a.total - a.acertos}</b>erros</span>
              <span><b>${pct(a.acertos, a.total)}%</b>aproveitamento</span>
              <span><b>${a.nota || '—'}</b>TRI</span>
            </div>
            ${a.brancas ? `<small>${a.brancas} em branco (contam como erro)</small>` : ''}
          </div>`).join('')}</div>
        ${red ? `<div class="area-res" style="margin-bottom:18px">
            <b>Redação · ${escapar(red.tema)}</b>
            ${red.texto.trim() ? `<small>${contarLinhas(red.texto)} linhas (aprox.). A redação é corrigida por pessoas, nas 5 competências do ENEM.</small>
              ${red.texto.trim().length >= 300 ? `<button class="acao secundaria pequena" style="margin:10px 0 0" onclick="enviarRedacaoDoSimulado()"><svg class="ic" aria-hidden="true"><use href="#i-caneta"></use></svg> Mandar para a comunidade corrigir</button>` : ''}`
              : '<small>Você entregou a redação em branco.</small>'}
          </div>` : ''}
        <div class="botoes-final" style="max-width:none;grid-template-columns:1fr 1fr">
          <button class="acao" onclick="corrigirSimulado()">Ver correção</button>
          <button class="acao discreta" onclick="novoSimulado()">${sim.ano !== 'misto' && sim.dia === 1 ? `Fazer o Dia 2 do ${escapar(nomeDaProva(sim))}` : 'Voltar aos simulados'}</button>
        </div>
      </div>
    </div>`;
}

async function corrigirSimulado() {
  await buscarContagemDiscussao(sim.questoes.map(q => q.id));
  sim.atual = 0;
  sim.vendoRedacao = false;
  irPara('prova');
  desenharProva();
}

function novoSimulado() {
  escolhaSim.ano = sim.ano;
  sim = null;
  salvarSim();
  abrirSimulado();
}

document.addEventListener('keydown', e => {
  if (document.getElementById('tela-prova').classList.contains('escondido') || !sim) return;
  if (document.querySelector('.pausa-sim') || sim.vendoRedacao || !document.getElementById('modal-grade').classList.contains('escondido')) return;
  if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input, textarea, select, [contenteditable]')) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); irParaQuestaoSim(sim.atual + 1); return; }
  if (e.key === 'ArrowLeft') { e.preventDefault(); irParaQuestaoSim(sim.atual - 1); return; }
  const i = LETRAS.indexOf(e.key.toUpperCase());
  const q = sim.questoes[sim.atual];
  const quantas = (typeof q.alternativas === 'string' ? JSON.parse(q.alternativas) : q.alternativas || []).length;
  if (i >= 0 && i < quantas && !sim.entregue) { e.preventDefault(); escolherSim(i); }
});

// ===================== REELS =====================
// Vídeos curtos de resolução de questões e dicas, num feed vertical como o
// do TikTok. Os vídeos ficam no YouTube (modo de privacidade aprimorada) ou
// no TikTok (player oficial de incorporação). Só o reel que está na tela carrega o player; os
// outros mostram só a capa, para o celular não baixar vários vídeos de uma vez.
const FILTROS_REELS = [
  { id: 'todos', nome: 'Todos' }, { id: 'series', nome: '<svg class="ic" aria-hidden="true"><use href="#i-tv"></use></svg> Séries' }, { id: 'resolucao', nome: 'Resoluções', tipo: 'resolucao' }, { id: 'dica', nome: 'Dicas', tipo: 'dica' },
  { id: 'linguagens', nome: 'Linguagens', area: 'linguagens' }, { id: 'humanas', nome: 'Humanas', area: 'humanas' },
  { id: 'natureza', nome: 'Natureza', area: 'natureza' }, { id: 'matematica', nome: 'Matemática', area: 'matematica' },
  { id: 'redacao', nome: 'Redação', area: 'redacao' }, { id: 'salvos', nome: '<svg class="ic" aria-hidden="true"><use href="#i-marcador"></use></svg> Salvos' }
];
const NOME_AREA_REEL = { linguagens: 'Linguagens', humanas: 'Humanas', natureza: 'Natureza', matematica: 'Matemática', redacao: 'Redação' };
let reels = [];
let filtroReels = 'todos';
let maisReels = false;
let carregandoReels = false;
let somReels = false;
let observadorReels = null;
let reelAtivo = null;
let moderadorReels = false;
let pendentesReels = 0;
let relogioAssistido = null;
let serieAberta = null;
let autorAberto = null;
let seriesCarregadas = [];

const capaDoReel = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const capaEmPe = id => `https://i.ytimg.com/vi/${id}/oar2.jpg`;
const playerDoReel = r => r.plataforma === 'tiktok'
  ? `https://www.tiktok.com/player/v1/${r.youtube_id}?autoplay=1&loop=1&music_info=0&description=0&rel=0&controls=1&progress_bar=1&play_button=1&volume_control=1&fullscreen_button=0&timestamp=0&closed_caption=0`
  : `https://www.youtube-nocookie.com/embed/${r.youtube_id}?autoplay=1&mute=${somReels ? 0 : 1}&playsinline=1&loop=1&playlist=${r.youtube_id}&rel=0&modestbranding=1&controls=0&disablekb=1&fs=0&iv_load_policy=3&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
const nomeDaPlataforma = r => (r.plataforma === 'tiktok' ? 'TikTok' : 'YouTube');

function medirTopo() {
  document.documentElement.style.setProperty('--altura-topo', document.querySelector('.topo').offsetHeight + 'px');
}
addEventListener('resize', medirTopo);

function abrirReels() {
  medirTopo();
  desenharFiltrosReels();
  carregarReels(true);
}

function desenharFiltrosReels() {
  const filtros = [...FILTROS_REELS, ...(moderadorReels && (pendentesReels || filtroReels === 'pendentes') ? [{ id: 'pendentes', nome: `<svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg> Para aprovar (${pendentesReels})` }] : [])];
  const naSerie = serieAberta && filtroReels === `serie:${serieAberta.id}`;
  document.getElementById('filtros-reels').innerHTML = filtros.map(f =>
    `<button aria-pressed="${f.id === filtroReels || (naSerie && f.id === 'series')}" onclick="filtrarReels('${f.id}')">${f.nome}</button>`).join('')
    + (naSerie ? `<button aria-pressed="true" onclick="filtrarReels('series')"><svg class="ic" aria-hidden="true"><use href="#i-tv"></use></svg> ${escapar(serieAberta.titulo)} ✕</button>` : '')
    + (autorAberto && filtroReels === `autor:${autorAberto.id}` ? `<button aria-pressed="true" onclick="filtrarReels('todos')"><svg class="ic" aria-hidden="true"><use href="#i-usuario"></use></svg> ${escapar(autorAberto.nome)} ✕</button>` : '');
}

function filtrarReels(id) {
  if (id === 'salvos' && !usuarioLogado) return abrirConta('entrar');
  filtroReels = id;
  abrirReels();
}

async function carregarReels(doComeco) {
  const modoSeries = filtroReels === 'series';
  document.getElementById('lista-series').classList.toggle('escondido', !modoSeries);
  document.getElementById('reels-corpo').classList.toggle('escondido', modoSeries);
  if (modoSeries) { pararReels(); return desenharSeries(); }
  if (carregandoReels) return;
  carregandoReels = true;
  const lista = document.getElementById('reels-lista');
  if (doComeco) { reels = []; pararReels(); lista.scrollTop = 0; lista.innerHTML = '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg></span>Carregando reels…</div>'; }
  const f = FILTROS_REELS.find(x => x.id === filtroReels) || {};
  const busca = new URLSearchParams();
  if (f.tipo) busca.set('tipo', f.tipo);
  if (f.area) busca.set('area', f.area);
  if (!doComeco && reels.length) busca.set('antes', reels[reels.length - 1].id);
  if (filtroReels.startsWith('serie:')) busca.set('serie', filtroReels.slice(6));
  if (filtroReels.startsWith('autor:')) busca.set('autor', filtroReels.slice(6));
  try {
    const rota = { salvos: '/salvos', pendentes: '/pendentes' }[filtroReels] || '';
    const r = await fetch(`${API_URL}/api/reels${rota}?${busca}`, { headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    moderadorReels = dados.moderador;
    const mudouFila = pendentesReels !== dados.pendentes;
    pendentesReels = dados.pendentes || 0;
    if (mudouFila) desenharFiltrosReels();
    const novo = document.getElementById('novo-reel');
    novo.classList.toggle('escondido', !usuarioLogado);
    novo.textContent = dados.moderador ? '＋ Novo reel' : '＋ Enviar reel';
    maisReels = dados.mais;
    const novos = dados.reels;
    reels.push(...novos);
    if (doComeco) lista.innerHTML = '';
    if (!reels.length) {
      lista.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-claquete"></use></svg></span>${filtroReels === 'pendentes' ? 'Nenhum reel esperando aprovação.'
        : filtroReels === 'salvos'
        ? 'Você ainda não salvou nenhum reel. Toque em <svg class="ic" aria-hidden="true"><use href="#i-marcador"></use></svg> para guardar os que quiser rever.'
        : 'Nenhum reel aqui ainda. Em breve tem resolução de questão e dica rápida!'}</div>`;
      atualizarSetasReel();
      return;
    }
    lista.insertAdjacentHTML('beforeend', novos.map(htmlDoReel).join(''));
    if (reelParaAbrir) {
      const i = reels.findIndex(x => x.id === reelParaAbrir);
      if (i > 0) lista.scrollTop = i * lista.clientHeight;
      reelParaAbrir = null;
    }
    observarReels();
    atualizarSetasReel();
  } catch (e) {
    if (doComeco) lista.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-tomada"></use></svg></span>${escapar(e.daApi || SEM_SERVIDOR)}<br>
      <button class="acao" style="margin:18px auto 0" onclick="carregarReels(true)">Tentar de novo</button></div>`;
  } finally {
    carregandoReels = false;
  }
}

const icone = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICONES_REEL = {
  curtir: '<path d="M12 20.5s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.8a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10-7.5 10z"/>',
  salvar: '<path d="M6.5 3.5h11v17l-5.5-4-5.5 4z"/>',
  compartilhar: '<path d="M4 12v7.5h16V12M12 3.5v12M7.5 8 12 3.5 16.5 8"/>',
  comentar: '<path d="M20.5 11.5a8 8 0 0 1-11.7 7.1L3.5 20l1.4-4.9A8 8 0 1 1 20.5 11.5z"/>',
  apagar: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>'
};

function htmlDoReel(r) {
  const preenchido = (ligado, d) => icone(d).replace('fill="none"', `fill="${ligado ? 'currentColor' : 'none'}"`);
  return `<section class="reel" data-id="${r.id}" aria-label="${escapar(r.titulo)}">
    <div class="reel-quadro">
      ${r.plataforma === 'tiktok' ? '<div class="capa-tiktok" aria-hidden="true">TikTok</div>' : `<img src="${escapar(capaEmPe(r.youtube_id))}" alt="" ${reels.indexOf(r) < 2 ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="if (this.src.includes('oar2')) this.src = '${escapar(capaDeitada(r.youtube_id))}'; else { this.onerror = null; this.src = '${escapar(capaDoReel(r.youtube_id))}'; }">`}
      <button class="reel-play" onclick="tocarReel(${r.id})" aria-label="Assistir">${icone('<path d="m8 5 11 7-11 7z" fill="currentColor"/>')}</button>
    </div>
    <div class="reel-info">
      <div class="reel-legenda">
        ${r.original ? '<span class="selo-reel original">✦ Original M&amp;M</span>' : ''}${r.serie_id ? `<button class="selo-reel serie" onclick="abrirSerie(${r.serie_id}, ${r.id})"><svg class="ic" aria-hidden="true"><use href="#i-tv"></use></svg> ${escapar(r.serie_titulo || 'Série')} · Ep. ${r.episodio}</button>` : ''}
        <span class="selo-reel">${r.tipo === 'resolucao' ? 'Resolução' : 'Dica'}</span>${r.area ? `<span class="selo-reel">${escapar(NOME_AREA_REEL[r.area] || '')}</span>` : ''}
        <b>${escapar(r.titulo)}</b>
        ${r.descricao ? `<p>${escapar(r.descricao)}</p>` : ''}
        ${r.canal ? `<small class="canal-reel">▶ ${escapar(r.canal)} · ${nomeDaPlataforma(r)}</small>` : ''}
        ${r.status === 'pendente' && r.enviado_por ? `<small class="canal-reel"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg> Enviado por ${escapar(r.enviado_por)} · esperando aprovação</small>`
          : r.status === 'pendente' && r.meu ? '<small class="canal-reel"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg> Seu reel · esperando aprovação</small>' : ''}
      </div>
      <div class="reel-lado">
        <button class="${r.curti ? 'ligado' : ''}" onclick="alternarReel(${r.id}, 'curtir', this)" aria-pressed="${r.curti}" aria-label="Curtir">${preenchido(r.curti, ICONES_REEL.curtir)}</button>
        <small data-curtidas="${r.id}">${r.curtidas}</small>
        <button class="salvo ${r.salvei ? 'ligado' : ''}" onclick="alternarReel(${r.id}, 'salvar', this)" aria-pressed="${r.salvei}" aria-label="Salvar">${preenchido(r.salvei, ICONES_REEL.salvar)}</button>
        <button class="so-celular" onclick="abrirComentarios(${r.id})" aria-label="Comentários">${icone(ICONES_REEL.comentar)}</button>
        <small class="so-celular" data-comentarios="${r.id}">${r.comentarios || 0}</small>
        <button onclick="compartilharReel(${r.id})" aria-label="Compartilhar">${icone(ICONES_REEL.compartilhar)}</button>
        ${r.status === 'pendente' && moderadorReels ? `
          <button class="aprovar" onclick="decidirReel(${r.id}, 'aprovar')" aria-label="Aprovar">${icone('<path d="m5 12.5 4.5 4.5L19 7.5"/>')}</button>
          <button class="recusar" onclick="decidirReel(${r.id}, 'recusar')" aria-label="Recusar">${icone('<path d="M6 6l12 12M18 6 6 18"/>')}</button>`
          : `${moderadorReels ? `<button onclick="abrirSerieDoReel(${r.id})" aria-label="Pôr numa série" title="Pôr numa série"><svg class="ic" aria-hidden="true"><use href="#i-tv"></use></svg></button>` : ''}
            ${r.meu || moderadorReels ? `<button onclick="apagarReel(${r.id})" aria-label="Apagar reel">${icone(ICONES_REEL.apagar)}</button>` : ''}`}
      </div>
    </div>
  </section>`;
}

function observarReels() {
  if (observadorReels) observadorReels.disconnect();
  const lista = document.getElementById('reels-lista');
  observadorReels = new IntersectionObserver(entradas => {
    for (const e of entradas) {
      const id = Number(e.target.dataset.id);
      if (e.intersectionRatio >= 0.3) {
        tocarReel(id);
        if (maisReels && id === reels[reels.length - 1].id) carregarReels(false);
      } else if (reelAtivo === id && e.intersectionRatio === 0) pararReels();
    }
  }, { root: lista, threshold: [0, 0.3] });
  lista.querySelectorAll('.reel').forEach(el => observadorReels.observe(el));
}

function tocarReel(id) {
  if (reelAtivo === id) return;
  pararReels();
  const el = document.querySelector(`.reel[data-id="${id}"]`);
  const r = reels.find(x => x.id === id);
  if (!el || !r) return;
  reelAtivo = id;
  el.classList.add('tocando');
  agendarComentarios(id);
  clearTimeout(relogioAssistido);
  if (usuarioLogado && !r.assistido) relogioAssistido = setTimeout(() => {
    if (reelAtivo !== id) return;
    r.assistido = true;
    postar(`/api/reels/${id}/assistido`).catch(() => {});
  }, 8000);
  el.querySelector('.reel-play').remove();
  const quadro = el.querySelector('.reel-quadro');
  quadro.insertAdjacentHTML('afterbegin', `<iframe ${r.plataforma === 'tiktok' ? '' : 'class="yt" '}src="${escapar(playerDoReel(r))}" title="${escapar(r.titulo)}"
    allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`);
  if (r.plataforma !== 'tiktok') {
    quadro.insertAdjacentHTML('beforeend', `<div class="reel-toque" onclick="toqueNoReel(${id})" aria-hidden="true"></div>`);
    escutarPlayer(quadro.querySelector('iframe'));
  } else quadro.querySelector('iframe').style.pointerEvents = 'auto';
  reelPausado = false;
  estadoReel = null;
  if (!somReels && r.plataforma !== 'tiktok') quadro.insertAdjacentHTML('beforeend', '<button class="reel-som" onclick="ligarSomReels()"><svg class="ic" aria-hidden="true"><use href="#i-mudo"></use></svg> Ativar som</button>');
}

// Toque no vídeo: o primeiro liga o som; depois, pausa e continua.
// Pausado, a capa cobre o vídeo (no iPhone o YouTube põe os próprios botões
// por cima do vídeo parado) e fica só o ▶ no meio.
let reelPausado = false;
let estadoReel = null;
function toqueNoReel(id) {
  if (reelAtivo !== id) return;
  if (!somReels) return ligarSomReels();
  const quadro = document.querySelector(`.reel[data-id="${id}"] .reel-quadro`);
  const player = quadro?.querySelector('iframe');
  if (!player) return;
  reelPausado = !reelPausado;
  player.contentWindow.postMessage(JSON.stringify({ event: 'command', func: reelPausado ? 'pauseVideo' : 'playVideo', args: [] }), '*');
  quadro.classList.toggle('pausado', reelPausado);
  quadro.querySelector('.reel-pausa')?.remove();
  if (reelPausado) quadro.insertAdjacentHTML('beforeend', `<div class="reel-pausa">${icone('<path d="m8 5 11 7-11 7z" fill="currentColor"/>')}</div>`);
  else setTimeout(() => reelAtivo === id && avaliarPlayer(), 1200);
}

// O player do YouTube avisa quando toca ou para. Se ele parou sem a pessoa ter
// pausado (o iPhone não deixa começar com som sozinho), a camada de toque sai
// da frente e o toque vai direto para o ▶ do próprio YouTube.
function escutarPlayer(iframe) {
  const pedir = () => { try { iframe.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: reelAtivo, channel: 'widget' }), '*'); } catch (e) {} };
  iframe.addEventListener('load', () => { pedir(); setTimeout(pedir, 600); setTimeout(pedir, 2000); });
}
addEventListener('message', e => {
  if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin) || !reelAtivo) return;
  const player = document.querySelector(`.reel[data-id="${reelAtivo}"] iframe.yt`);
  if (!player || e.source !== player.contentWindow) return;
  let d;
  try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (erro) { return; }
  const estado = d && (d.event === 'onStateChange' ? d.info : d.info && d.info.playerState);
  if (typeof estado !== 'number') return;
  estadoReel = estado;
  avaliarPlayer();
});
function avaliarPlayer() {
  const quadro = reelAtivo && document.querySelector(`.reel[data-id="${reelAtivo}"] .reel-quadro`);
  if (!quadro || estadoReel === null) return;
  const tocando = estadoReel === 1 || estadoReel === 3;
  quadro.classList.toggle('travado', !tocando && !reelPausado);
}

function pararReels() {
  clearTimeout(relogioAssistido);
  const el = reelAtivo && document.querySelector(`.reel[data-id="${reelAtivo}"]`);
  if (el) {
    const r = reels.find(x => x.id === reelAtivo);
    el.querySelector('iframe')?.remove();
    el.querySelector('.reel-som')?.remove();
    el.querySelector('.reel-toque')?.remove();
    el.querySelector('.reel-pausa')?.remove();
    el.querySelector('.reel-quadro').classList.remove('pausado', 'travado');
    el.classList.remove('tocando');
    if (r && !el.querySelector('.reel-play')) {
      el.querySelector('.reel-quadro > img, .capa-tiktok').insertAdjacentHTML('afterend',
        `<button class="reel-play" onclick="tocarReel(${r.id})" aria-label="Assistir">${icone('<path d="m8 5 11 7-11 7z" fill="currentColor"/>')}</button>`);
    }
  }
  reelAtivo = null;
}

function ligarSomReels() {
  somReels = true;
  const id = reelAtivo;
  pararReels();
  if (id) tocarReel(id);
}

async function alternarReel(id, acao, botao) {
  if (!usuarioLogado) return abrirConta('entrar');
  try {
    const r = await fetch(`${API_URL}/api/reels/${id}/${acao}`, { method: 'POST', headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    const reel = reels.find(x => x.id === id);
    if (acao === 'curtir') { reel.curti = dados.ligado; reel.curtidas = dados.curtidas; document.querySelector(`[data-curtidas="${id}"]`).textContent = dados.curtidas; }
    else reel.salvei = dados.ligado;
    botao.classList.toggle('ligado', dados.ligado);
    botao.setAttribute('aria-pressed', dados.ligado);
    botao.querySelector('svg').setAttribute('fill', dados.ligado ? 'currentColor' : 'none');
    if (acao === 'salvar') avisoSim(dados.ligado ? 'Salvo! Veja em "Salvos".' : 'Removido dos salvos.');
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
  }
}

async function compartilharReel(id) {
  const r = reels.find(x => x.id === id);
  const link = r.link || `https://youtube.com/shorts/${r.youtube_id}`;
  if (navigator.share) {
    try { await navigator.share({ title: r.titulo, text: `${r.titulo} · M&M Estudos`, url: link }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(link); avisoSim('Link copiado!'); }
  catch (e) { avisoSim(link); }
}

async function apagarReel(id) {
  const r0 = reels.find(x => x.id === id);
  const aviso = r0 && r0.meu ? 'Apagar este reel? Ele sai dos Reels e do seu perfil.' : 'Apagar este reel do site?';
  if (!await confirmar(`${aviso} O vídeo continua no ${r0 ? nomeDaPlataforma(r0) : 'YouTube'}.`, { sim: 'Apagar', perigo: true })) return;
  try {
    const r = await fetch(`${API_URL}/api/reels/${id}`, { method: 'DELETE', headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    carregarReels(true);
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
  }
}

const pareceTiktok = link => { try { return /(^|\.)tiktok\.com$/.test(new URL(link.trim()).hostname); } catch (e) { return false; } };

function idDoYoutube(link) {
  try {
    const url = new URL(link.trim());
    const host = url.hostname.replace(/^(www\.|m\.)/, '');
    let id = null;
    if (host === 'youtu.be') id = url.pathname.slice(1).split('/')[0];
    else if (host === 'youtube.com') { const m = url.pathname.match(/^\/(shorts|embed|live)\/([^/]+)/); id = m ? m[2] : url.searchParams.get('v'); }
    return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
  } catch (e) { return null; }
}

async function decidirReel(id, acao) {
  if (acao === 'recusar' && !await confirmar('Recusar este reel? Ele some da fila e quem enviou é avisado.', { sim: 'Recusar', perigo: true })) return;
  try {
    const r = await fetch(`${API_URL}/api/reels/${id}/${acao}`, { method: 'POST', headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    avisoSim(dados.message);
    carregarReels(true);
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
  }
}

async function desenharSeries() {
  const alvo = document.getElementById('lista-series');
  alvo.innerHTML = '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg></span>Carregando séries…</div>';
  let d;
  try { d = await api('/api/reels/series'); } catch (e) {
    alvo.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-tomada"></use></svg></span>${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return;
  }
  seriesCarregadas = d.series;
  const capa = s => !s.capa_id ? '<div class="capa-tiktok">Em breve</div>'
    : s.capa_plataforma === 'tiktok' ? '<div class="capa-tiktok">TikTok</div>'
    : `<img src="${escapar(capaDeitada(s.capa_id))}" alt="" loading="lazy" onerror="this.onerror=null; this.src='${escapar(capaDoReel(s.capa_id))}'">`;
  const cartao = (s, continuar) => `<article class="cartao-serie">
    <button class="capa-serie" onclick="abrirSerie(${s.id}, ${continuar ? s.proximo_id : 'null'})" aria-label="Assistir ${escapar(s.titulo)}">${capa(s)}
      ${s.original ? '<span class="selo-reel original">✦ Original M&amp;M</span>' : ''}
      ${s.assistidos ? `<i class="progresso-serie" style="width:${Math.round(s.assistidos / Math.max(1, s.episodios) * 100)}%"></i>` : ''}</button>
    <div class="info-serie">
      <b>${escapar(s.titulo)}</b>
      <small>${plural(s.episodios, 'episódio', 'episódios')}${s.area ? ` · ${escapar(NOME_AREA_REEL[s.area] || '')}` : ''}${s.assistidos ? ` · ${s.assistidos} visto${s.assistidos > 1 ? 's' : ''}` : ''}</small>
      ${s.descricao ? `<p>${escapar(s.descricao)}</p>` : ''}
      <div class="acoes-serie">
        ${s.episodios ? `<button class="acao pequena" onclick="abrirSerie(${s.id}, ${s.proximo_id && s.assistidos ? s.proximo_id : 'null'})">${
          s.assistidos && s.proximo_id ? `▶ Continuar: ep. ${s.proximo_episodio}` : s.assistidos ? '↺ Ver de novo' : '▶ Assistir do início'}</button>` : ''}
        ${moderadorReels ? `<button class="acao discreta pequena" onclick="editarSerie(${s.id})">Editar</button>` : ''}
      </div>
    </div></article>`;
  alvo.innerHTML = `${d.continuar.length ? `<h2 class="titulo-series">Continuar assistindo</h2>
      <div class="grade-series">${d.continuar.map(s => cartao(s, true)).join('')}</div>` : ''}
    <h2 class="titulo-series">Séries ${moderadorReels ? '<button class="acao discreta pequena" onclick="editarSerie(null)">＋ Nova série</button> <button class="acao discreta pequena" onclick="abrirCanais()"><svg class="ic" aria-hidden="true"><use href="#i-antena"></use></svg> Canais automáticos</button>' : ''}</h2>
    ${d.series.length ? `<div class="grade-series">${d.series.map(s => cartao(s, false)).join('')}</div>`
      : '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-tv"></use></svg></span>As primeiras séries estão chegando: aulas em episódios curtos, na ordem certa.</div>'}
    ${usuarioLogado ? '' : '<p class="pista">Entre na sua conta para o site lembrar em que episódio você parou.</p>'}`;
}

function abrirReelsDoPerfil(usuarioId, reelId) {
  autorAberto = { id: usuarioId, nome: perfilAberto?.perfil?.nome || 'Perfil' };
  reelParaAbrir = reelId;
  filtroReels = `autor:${usuarioId}`;
  irPara('reels');
}

function abrirSerie(id, reelId) {
  const s = seriesCarregadas.find(x => x.id === id);
  const r = reels.find(x => x.serie_id === id);
  serieAberta = { id, titulo: s ? s.titulo : (r && r.serie_titulo) || 'Série' };
  reelParaAbrir = reelId || null;
  filtroReels = `serie:${id}`;
  if (document.getElementById('tela-reels').classList.contains('escondido')) irPara('reels');
  abrirReels();
}

async function editarSerie(id) {
  const s = id ? seriesCarregadas.find(x => x.id === id) : { titulo: '', descricao: '', original: false, area: '' };
  const fundo = document.createElement('div');
  fundo.className = 'fundo-modal';
  fundo.innerHTML = `<form class="modal form-serie" onsubmit="salvarSerie(event, ${id || 'null'})">
    <div class="modal-topo"><h2>${id ? 'Editar série' : 'Nova série'}</h2><button type="button" class="btn-sair" onclick="this.closest('.fundo-modal').remove()" aria-label="Fechar">✕</button></div>
    <label>Nome<input name="titulo" maxlength="80" required value="${escapar(s.titulo)}" placeholder="Ex.: Funções em 5 episódios"></label>
    <label>Descrição<textarea name="descricao" maxlength="300" rows="3">${escapar(s.descricao || '')}</textarea></label>
    <label>Área<select name="area"><option value="">Várias</option>${Object.entries(NOME_AREA_REEL).map(([v, n]) => `<option value="${v}"${v === s.area ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
    <label class="caixa"><input type="checkbox" name="original"${s.original ? ' checked' : ''}> Selo <b>Original M&amp;M</b> (vídeos gravados por vocês)</label>
    <p class="pista">Para pôr vídeos na série, toque em <svg class="ic" aria-hidden="true"><use href="#i-tv"></use></svg> ao lado de cada reel.</p>
    <div class="botoes-visita"><button class="acao" type="submit">Salvar</button>
      ${id ? `<button class="acao discreta" type="button" onclick="apagarSerie(${id}, this)">Apagar série</button>` : ''}</div>
    <div class="recado-serie"></div></form>`;
  document.body.appendChild(fundo);
}

async function salvarSerie(ev, id) {
  ev.preventDefault();
  const f = ev.target;
  const corpo = { titulo: f.titulo.value, descricao: f.descricao.value, area: f.area.value || null, original: f.original.checked };
  try {
    await api(id ? `/api/reels/series/${id}` : '/api/reels/series', { method: id ? 'PUT' : 'POST', body: JSON.stringify(corpo) });
    f.closest('.fundo-modal').remove();
    desenharSeries();
  } catch (e) { f.querySelector('.recado-serie').innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; }
}

async function apagarSerie(id, botao) {
  if (!await confirmar('Apagar a série? Os vídeos continuam no site como reels avulsos.', { sim: 'Apagar', perigo: true })) return;
  try { await api(`/api/reels/series/${id}`, { method: 'DELETE' }); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  botao.closest('.fundo-modal').remove();
  desenharSeries();
}

async function abrirCanais() {
  const fundo = document.createElement('div');
  fundo.className = 'fundo-modal';
  fundo.innerHTML = `<div class="modal form-serie">
    <div class="modal-topo"><h2><svg class="ic" aria-hidden="true"><use href="#i-antena"></use></svg> Canais automáticos</h2><button type="button" class="btn-sair" onclick="this.closest('.fundo-modal').remove()" aria-label="Fechar">✕</button></div>
    <p class="pista">De 3 em 3 horas o site confere estes canais do YouTube. Cada Short novo entra na fila de aprovação dos Reels,
      ou direto no ar se o canal for de confiança. Só YouTube: o TikTok não deixa conferir sozinho.</p>
    <div class="lista-canais"><div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg></span>Carregando…</div></div>
    <form onsubmit="adicionarCanal(event)">
      <label>Link do canal<input name="link" required placeholder="https://www.youtube.com/@nomedocanal"></label>
      <label>Os vídeos são<select name="tipo"><option value="resolucao">Resoluções de questões</option><option value="dica">Dicas</option></select></label>
      <label>Área<select name="area"><option value="">Várias</option>${Object.entries(NOME_AREA_REEL).map(([v, n]) => `<option value="${v}">${n}</option>`).join('')}</select></label>
      <label class="caixa"><input type="checkbox" name="direto"> Publicar direto, sem passar pela fila (só para canal de confiança)</label>
      <div class="botoes-visita"><button class="acao" type="submit">Adicionar canal</button>
        <button class="acao discreta" type="button" onclick="buscarCanaisAgora(this)">Buscar agora</button></div>
    </form>
    <div class="recado-serie"></div></div>`;
  document.body.appendChild(fundo);
  desenharCanais();
}

async function desenharCanais() {
  const alvo = document.querySelector('.lista-canais');
  if (!alvo) return;
  let d;
  try { d = await api('/api/reels/canais'); } catch (e) {
    alvo.innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return;
  }
  alvo.innerHTML = d.canais.length ? d.canais.map(c => `<div class="linha-canal">
      <div><b>${escapar(c.nome)}</b><small>${c.tipo === 'resolucao' ? 'Resoluções' : 'Dicas'}${c.area ? ` · ${escapar(NOME_AREA_REEL[c.area] || '')}` : ''}
        · ${c.direto ? 'direto no ar' : 'pela fila'} · ${plural(c.reels, 'reel', 'reels')}${c.ultimo_erro ? ` · <svg class="ic" aria-hidden="true"><use href="#i-alerta"></use></svg> ${escapar(c.ultimo_erro)}` : ''}</small></div>
      <button class="acao discreta pequena" onclick="removerCanal(${c.id})">Remover</button></div>`).join('')
    : '<p class="pista">Nenhum canal ainda. Comece por canais de professores de cursinho que postam Shorts de questões do ENEM.</p>';
}

async function adicionarCanal(ev) {
  ev.preventDefault();
  const f = ev.target, recado = f.closest('.modal').querySelector('.recado-serie'), botao = f.querySelector('[type=submit]');
  botao.disabled = true; recado.innerHTML = '<div class="recado">Procurando o canal…</div>';
  try {
    const r = await api('/api/reels/canais', { method: 'POST', body: JSON.stringify({ link: f.link.value, tipo: f.tipo.value, area: f.area.value || null, direto: f.direto.checked }) });
    recado.innerHTML = `<div class="recado bom">${escapar(r.message)}</div>`;
    f.reset(); desenharCanais();
  } catch (e) { recado.innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; }
  botao.disabled = false;
}

async function removerCanal(id) {
  if (!await confirmar('Parar de buscar vídeos deste canal? Os que já entraram continuam no site.', { sim: 'Remover', perigo: true })) return;
  try { await api(`/api/reels/canais/${id}`, { method: 'DELETE' }); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  desenharCanais();
}

async function buscarCanaisAgora(botao) {
  const recado = botao.closest('.modal').querySelector('.recado-serie');
  botao.disabled = true; recado.innerHTML = '<div class="recado">Conferindo os canais…</div>';
  try { const r = await api('/api/reels/canais/buscar', { method: 'POST' }); recado.innerHTML = `<div class="recado bom">${escapar(r.message)}</div>`; desenharCanais(); }
  catch (e) { recado.innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; }
  botao.disabled = false;
}

async function abrirSerieDoReel(reelId) {
  const r = reels.find(x => x.id === reelId);
  let d;
  try { d = await api('/api/reels/series'); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  seriesCarregadas = d.series;
  if (!d.series.length) { avisoSim('Crie uma série primeiro, no filtro Séries.'); return; }
  const fundo = document.createElement('div');
  fundo.className = 'fundo-modal';
  fundo.innerHTML = `<form class="modal form-serie" onsubmit="salvarSerieDoReel(event, ${reelId})">
    <div class="modal-topo"><h2>Série do reel</h2><button type="button" class="btn-sair" onclick="this.closest('.fundo-modal').remove()" aria-label="Fechar">✕</button></div>
    <p class="pista">${escapar(r ? r.titulo : '')}</p>
    <label>Série<select name="serie"><option value="">Nenhuma (reel avulso)</option>${d.series.map(s =>
      `<option value="${s.id}"${r && r.serie_id === s.id ? ' selected' : ''}>${escapar(s.titulo)}${s.original ? ' ✦' : ''}</option>`).join('')}</select></label>
    <label>Episódio<input name="episodio" type="number" min="1" max="999" value="${r && r.episodio ? r.episodio : ''}" placeholder="Em branco: vira o último"></label>
    <button class="acao" type="submit">Salvar</button>
    <div class="recado-serie"></div></form>`;
  document.body.appendChild(fundo);
}

async function salvarSerieDoReel(ev, reelId) {
  ev.preventDefault();
  const f = ev.target;
  try {
    const d = await api(`/api/reels/${reelId}/serie`, { method: 'PUT',
      body: JSON.stringify({ serie_id: f.serie.value ? Number(f.serie.value) : null, episodio: f.episodio.value || null }) });
    f.closest('.fundo-modal').remove();
    avisoSim(d.message);
    const r = reels.find(x => x.id === reelId);
    if (r) {
      const s = seriesCarregadas.find(x => x.id === d.serie_id);
      Object.assign(r, { serie_id: d.serie_id, episodio: d.episodio, serie_titulo: s ? s.titulo : null, original: s ? s.original : false });
      const el = document.querySelector(`.reel[data-id="${reelId}"]`);
      if (el && reelAtivo !== reelId) el.outerHTML = htmlDoReel(r);
      observarReels();
    }
  } catch (e) { f.querySelector('.recado-serie').innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; }
}

function abrirNovoReel() {
  infoPedida = null;
  document.getElementById('titulo-modal-reel').textContent = moderadorReels ? 'Novo reel' : 'Enviar reel';
  document.getElementById('publicar-reel').textContent = moderadorReels ? 'Publicar' : 'Enviar para aprovação';
  for (const id of ['reel-link', 'reel-titulo', 'reel-descricao']) document.getElementById(id).value = '';
  document.getElementById('reel-area').value = '';
  document.getElementById('recado-reel').innerHTML = '';
  document.getElementById('previa-reel').innerHTML = '';
  abrirModal('modal-reel');
  document.getElementById('reel-link').focus();
}

let infoPedida = null;
async function previaDoReel() {
  const link = document.getElementById('reel-link').value;
  const tiktok = pareceTiktok(link);
  const id = idDoYoutube(link) || (tiktok ? link.trim() : null);
  const previa = document.getElementById('previa-reel');
  previa.innerHTML = !link.trim() ? ''
    : id ? `${tiktok ? '<div class="capa-tiktok pequena">TikTok</div>' : `<img src="${escapar(capaDoReel(id))}" alt="Capa do vídeo">`}<small id="canal-previa">Buscando título e canal…</small>`
    : '<small style="color:var(--errado)">Esse link não parece ser de um vídeo do YouTube ou do TikTok.</small>';
  if (!id || id === infoPedida) return;
  infoPedida = id;
  try {
    const r = await fetch(`${API_URL}/api/reels/info?link=${encodeURIComponent(link)}`, { headers: cabecalhoAuth() });
    const dados = await r.json();
    const aviso = document.getElementById('canal-previa');
    if (!aviso || infoPedida !== id) return;
    if (!r.ok) { aviso.textContent = dados.error; aviso.style.color = 'var(--errado)'; return; }
    const titulo = document.getElementById('reel-titulo');
    if (!titulo.value.trim() && dados.titulo) titulo.value = dados.titulo;
    aviso.textContent = dados.canal ? `Crédito: ▶ ${dados.canal} · ${dados.plataforma === 'tiktok' ? 'TikTok' : 'YouTube'}` : '';
  } catch (e) {
    const aviso = document.getElementById('canal-previa');
    if (aviso) aviso.textContent = '';
  }
}

function escolherTipoReel(botao) {
  document.querySelectorAll('#reel-tipo button').forEach(b => b.setAttribute('aria-pressed', b === botao));
}

async function publicarReel() {
  const botao = document.getElementById('publicar-reel');
  const corpo = {
    link: document.getElementById('reel-link').value,
    titulo: document.getElementById('reel-titulo').value.trim(),
    descricao: document.getElementById('reel-descricao').value.trim(),
    tipo: document.querySelector('#reel-tipo button[aria-pressed="true"]').dataset.tipo,
    area: document.getElementById('reel-area').value || null
  };
  botao.disabled = true;
  try {
    const r = await fetch(`${API_URL}/api/reels`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() }, body: JSON.stringify(corpo) });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    fecharModal('modal-reel');
    if (!dados.pendente) { filtroReels = 'todos'; abrirReels(); }
    avisoSim(dados.pendente ? dados.message : 'Reel publicado!');
  } catch (e) {
    document.getElementById('recado-reel').innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  } finally {
    botao.disabled = false;
  }
}

let comentariosDe = null;
let comentariosDepois = null;
const tempoAtras = d => {
  const s = Math.max(1, Math.round((Date.now() - new Date(d)) / 1000));
  if (s < 60) return 'agora';
  if (s < 3600) return `${Math.floor(s / 60)} min`;
  if (s < 86400) return `${Math.floor(s / 3600)} h`;
  if (s < 7 * 86400) return `${Math.floor(s / 86400)} d`;
  return new Date(d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' });
};
const celularReels = () => matchMedia('(max-width: 1000px)').matches;

function agendarComentarios(id) {
  clearTimeout(comentariosDepois);
  if (celularReels() && !document.getElementById('painel-comentarios').classList.contains('aberto')) return;
  comentariosDepois = setTimeout(() => carregarComentarios(id), 350);
}

function abrirComentarios(id) {
  document.getElementById('painel-comentarios').classList.add('aberto');
  carregarComentarios(id);
}
function fecharComentarios() {
  document.getElementById('painel-comentarios').classList.remove('aberto');
}

async function carregarComentarios(id) {
  const r = reels.find(x => x.id === id);
  if (!r) return;
  comentariosDe = id;
  document.getElementById('titulo-comentarios').textContent = `Comentários · ${r.comentarios || 0}`;
  document.getElementById('sobre-comentarios').textContent = r.titulo;
  desenharFormComentario();
  const lista = document.getElementById('lista-comentarios');
  lista.innerHTML = '<div class="vazio">Carregando…</div>';
  try {
    const resp = await fetch(`${API_URL}/api/reels/${id}/comentarios`, { headers: cabecalhoAuth() });
    const dados = await resp.json();
    if (!resp.ok) throw { daApi: dados.error };
    if (comentariosDe !== id) return;
    r.comentarios = dados.comentarios.filter(c => !c.oculto).length;
    atualizarContagemComentarios(r);
    lista.innerHTML = dados.comentarios.length ? dados.comentarios.map(htmlDoComentario).join('')
      : '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg></span>Ninguém comentou ainda.<br>Tire uma dúvida ou conte como você resolveu!</div>';
  } catch (e) {
    if (comentariosDe === id) lista.innerHTML = `<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  }
}

function atualizarContagemComentarios(r) {
  document.getElementById('titulo-comentarios').textContent = `Comentários · ${r.comentarios}`;
  const n = document.querySelector(`[data-comentarios="${r.id}"]`);
  if (n) n.textContent = r.comentarios;
}

function htmlDoComentario(c) {
  const nome = escapar(c.autor || '?');
  const bolha = c.foto ? `<img src="${escapar(urlImagem(c.foto))}" alt="">` : escapar((c.autor || '?').trim().charAt(0).toUpperCase());
  const acoes = [];
  if (c.pode_apagar) acoes.push(`<button onclick="acaoComentario(${c.id}, 'apagar')">Apagar</button>`);
  if (usuarioLogado && !c.meu) acoes.push(c.denunciei ? '<button disabled>Denunciado</button>' : `<button onclick="acaoComentario(${c.id}, 'denunciar')">Denunciar</button>`);
  return `<div class="comentario${c.oculto ? ' oculto' : ''}">
    <span class="bolha-autor">${bolha}</span>
    <div>
      <div class="cabeca">${usuarioLogado ? `<button class="autor-link" onclick="abrirPerfil(${Number(c.autor_id)})">${nome}</button>` : `<b>${nome}</b>`}
        <small>${tempoAtras(c.created_at)}${c.oculto ? ' · escondido por denúncias' : ''}</small></div>
      <p>${escapar(c.texto)}</p>
      ${acoes.length ? `<div class="acoes">${acoes.join('')}</div>` : ''}
    </div>
  </div>`;
}

function desenharFormComentario() {
  const form = document.getElementById('escrever-comentario');
  form.innerHTML = usuarioLogado
    ? `<textarea id="texto-comentario" maxlength="500" rows="1" placeholder="Comente sobre o vídeo…" aria-label="Escrever comentário"
         oninput="this.style.height = 'auto'; this.style.height = this.scrollHeight + 'px'"
         onkeydown="if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); this.form.requestSubmit(); }"></textarea>
       <button class="acao" id="enviar-comentario">Enviar</button>`
    : `<p class="entrar-para"><button type="button" onclick="abrirConta('entrar')">Entre</button> para comentar.</p>`;
}

async function enviarComentario(evento) {
  evento.preventDefault();
  const campo = document.getElementById('texto-comentario');
  const texto = campo.value.trim();
  if (!texto || !comentariosDe) return;
  const botao = document.getElementById('enviar-comentario');
  botao.disabled = true;
  try {
    const r = await fetch(`${API_URL}/api/reels/${comentariosDe}/comentarios`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() }, body: JSON.stringify({ texto })
    });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    campo.value = '';
    campo.style.height = 'auto';
    await carregarComentarios(comentariosDe);
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
  } finally {
    botao.disabled = false;
  }
}

async function acaoComentario(id, acao) {
  const pergunta = acao === 'apagar' ? 'Apagar este comentário?' : 'Denunciar este comentário? Com 3 denúncias ele sai do ar até um administrador revisar.';
  if (!await confirmar(pergunta, { sim: acao === 'apagar' ? 'Apagar' : 'Denunciar', perigo: acao === 'apagar' })) return;
  try {
    const r = await fetch(`${API_URL}/api/reels/comentarios/${id}${acao === 'denunciar' ? '/denunciar' : ''}`, {
      method: acao === 'apagar' ? 'DELETE' : 'POST', headers: cabecalhoAuth()
    });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    if (acao === 'denunciar') avisoSim(dados.message);
    carregarComentarios(comentariosDe);
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
  }
}

function passarReel(direcao) {
  const lista = document.getElementById('reels-lista');
  lista.scrollBy({ top: direcao * lista.clientHeight, behavior: 'smooth' });
}

function atualizarSetasReel() {
  const lista = document.getElementById('reels-lista');
  const temReel = Boolean(lista.querySelector('.reel'));
  document.getElementById('seta-reel-ante').disabled = !temReel || lista.scrollTop < 8;
  document.getElementById('seta-reel-prox').disabled = !temReel || (lista.scrollTop + lista.clientHeight >= lista.scrollHeight - 8 && !maisReels);
  const quadro = lista.querySelector('.reel-quadro');
}
addEventListener('resize', () => { if (!document.getElementById('tela-reels').classList.contains('escondido')) atualizarSetasReel(); });

document.addEventListener('keydown', e => {
  if (document.getElementById('tela-reels').classList.contains('escondido')) return;
  if (e.target.closest('input, textarea, select') || document.querySelector('.fundo-modal:not(.escondido)')) return;
  if (e.key === 'Escape') { fecharComentarios(); return; }
  const direcao = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  if (!direcao) return;
  e.preventDefault();
  passarReel(direcao);
});

let perfilAberto = null;
let editorPub = null;
let fotoPerfilNova;

const urlImagem = caminho => (caminho ? API_URL + caminho : null);
const dataCurta = d => new Date(d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' });
const inicial = nome => escapar((nome || '?').trim().charAt(0).toUpperCase());

function abrirModal(id) { document.getElementById(id).classList.remove('escondido'); }
function fecharModal(id) { document.getElementById(id).classList.add('escondido'); }
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  for (const id of ['modal-ver', 'modal-pub', 'modal-editar-perfil']) {
    if (!document.getElementById(id).classList.contains('escondido')) { fecharModal(id); break; }
  }
});

function abrirMeuPerfil() {
  if (usuarioLogado) return abrirPerfil(usuarioLogado.id);
  irPara('perfil');
  document.getElementById('conteudo-perfil').innerHTML = `
    <div class="painel vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-usuario"></use></svg></span>
      Perfis, fotos e publicações aparecem só para quem tem conta.<br>
      Crie a sua para ter um perfil e ver o dos colegas.<br>
      <button class="acao" style="margin:18px auto 0" onclick="abrirConta('criar')">Criar conta</button>
      <p style="margin-top:12px;font-size:.88rem">Já tem? <a class="autor-link" onclick="abrirConta('entrar')">Entrar</a></p>
    </div>`;
}

async function abrirPerfil(id) {
  if (!usuarioLogado) return abrirMeuPerfil();
  irPara('perfil');
  const alvo = document.getElementById('conteudo-perfil');
  alvo.innerHTML = '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg></span>Carregando perfil…</div>';
  try {
    const r = await fetch(`${API_URL}/api/perfil/${Number(id)}`, { headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    perfilAberto = dados;
    desenharPaginaPerfil();
  } catch (e) {
    alvo.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-tomada"></use></svg></span>${escapar(e.daApi || SEM_SERVIDOR)}<br>
      <button class="acao" style="margin:18px auto 0" onclick="abrirPerfil(${Number(id)})">Tentar de novo</button></div>`;
  }
}

function desenharPaginaPerfil() {
  const { perfil: u, publicacoes, reels: seusReels = [] } = perfilAberto;
  const foto = u.foto ? `<img src="${escapar(urlImagem(u.foto))}" alt="Foto de ${escapar(u.nome)}">` : inicial(u.nome);
  const cartoes = publicacoes.map(p => `
    <button class="cartao-pub${p.oculto ? ' oculta' : ''}" onclick="verPublicacao(${p.id})">
      ${p.capa
        ? `<div class="capa"><img src="${escapar(urlImagem(p.capa))}" alt="" loading="lazy" style="object-position:50% ${Number(p.capa_posicao)}%"></div>`
        : `<div class="previa-texto">${escapar(p.texto || p.titulo)}</div>`}
      <div class="corpo"><b>${escapar(p.titulo)}</b><small>${dataCurta(p.created_at)}${p.oculto ? ' · escondida por denúncias' : ''}</small></div>
    </button>`).join('');

  document.getElementById('conteudo-perfil').innerHTML = `
    <div class="perfil-topo">
      <div class="perfil-foto">${foto}</div>
      <div class="perfil-info">
        <h1>${escapar(u.nome)}</h1>
        <div class="perfil-numeros">
          <span><b>${u.publicacoes}</b>${u.publicacoes === 1 ? 'publicação' : 'publicações'}</span>
          <span><b>${u.questoes}</b>questões</span>
          <span><b>${u.acerto === null ? '—' : u.acerto + '%'}</b>de acerto</span>
        </div>
        <div class="perfil-numeros" style="margin-top:6px">
          <button class="autor-link" onclick="verSeguidores(${u.id}, 'seguidores')"><b>${u.seguidores || 0}</b> ${u.seguidores === 1 ? 'seguidor' : 'seguidores'}</button>
          <button class="autor-link" onclick="verSeguidores(${u.id}, 'seguindo')"><b>${u.seguindo || 0}</b> seguindo</button>
        </div>
      </div>
    </div>
    ${u.escola || u.cidade || u.uf ? `<p class="perfil-escola">${[u.escola ? `<svg class="ic" aria-hidden="true"><use href="#i-escola"></use></svg> ${escapar(u.escola)}` : '', u.cidade || u.uf ? `<svg class="ic" aria-hidden="true"><use href="#i-pino"></use></svg> ${escapar([u.cidade, u.uf].filter(Boolean).join(' - '))}` : ''].filter(Boolean).join(' · ')}</p>` : ''}
    <p class="perfil-bio">${escapar(u.bio)}</p>
    ${!u.meu ? `<div class="perfil-botoes"><button class="acao${u.sigo ? ' discreta' : ''}" onclick="seguirPerfil(${u.id})">${u.sigo ? '✓ Seguindo' : '＋ Seguir'}</button>
        <button class="acao discreta" onclick="abrirConversa(${u.id})"><svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg> Mensagem</button>
        <button class="acao discreta" onclick="convidarDupla(${u.id})"><svg class="ic" aria-hidden="true"><use href="#i-aperto"></use></svg> Dupla de estudo</button></div>` : ''}
    ${u.meu ? `<div class="perfil-botoes">
        <button class="acao" onclick="abrirEditorPublicacao()">＋ Nova publicação</button>
        <button class="acao discreta" onclick="abrirEdicaoPerfil()">Editar perfil</button>
        <button class="acao discreta config-no-perfil" onclick="abrirConta('logado')"><svg class="ic" aria-hidden="true"><use href="#i-engrenagem"></use></svg> Configurações</button>
        <button class="acao discreta config-no-perfil" onclick="abrirFeedback()"><svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg> Feedback</button>
      </div>` : ''}
    ${seusReels.length ? `<div class="rotulo-galeria">Reels</div>
    <div class="galeria-reels">${seusReels.map(r => `<button onclick="abrirReelsDoPerfil(${u.id}, ${r.id})" aria-label="${escapar(r.titulo)}">
      ${r.plataforma === 'tiktok' ? '<div class="capa-tiktok">TikTok</div>' : `<img src="${escapar(capaEmPe(r.youtube_id))}" alt="" loading="lazy" onerror="this.onerror = null; this.src = '${escapar(capaDoReel(r.youtube_id))}'">`}
      ${r.status === 'pendente' ? '<em><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg> esperando aprovação</em>' : ''}<span>${escapar(r.titulo)}</span></button>`).join('')}</div>` : ''}
    <div class="rotulo-galeria">Publicações</div>
    <div class="galeria">${cartoes || `<div class="vazio galeria-vazia"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-imagem"></use></svg></span>
      ${u.meu ? 'Sua galeria está vazia. Publique um resumo, uma foto do caderno ou uma conquista!' : 'Nenhuma publicação ainda.'}</div>`}</div>`;
}

function verPublicacao(id) {
  const p = perfilAberto.publicacoes.find(x => x.id === id);
  if (!p) return;
  const acoes = [];
  if (p.meu) acoes.push(`<button class="acao-post" onclick="abrirEditorPublicacao(${p.id})">Editar</button>`);
  if (p.oculto && perfilAberto.moderador) acoes.push(`<button class="acao-post" onclick="acaoPublicacao(${p.id}, 'restaurar')">Restaurar</button>`);
  if (p.pode_apagar) acoes.push(`<button class="acao-post perigo" onclick="acaoPublicacao(${p.id}, 'apagar')">Apagar</button>`);
  if (usuarioLogado && !p.meu) acoes.push(p.denunciei
    ? '<span class="acao-post feito">Denunciada</span>'
    : `<button class="acao-post" onclick="acaoPublicacao(${p.id}, 'denunciar')">Denunciar</button>`);
  document.getElementById('conteudo-ver').innerHTML = `
    ${p.capa ? `<div class="capa-grande"><img src="${escapar(urlImagem(p.capa))}" alt="" style="object-position:50% ${Number(p.capa_posicao)}%"></div>` : ''}
    <div class="modal-topo" style="align-items:flex-start;gap:12px">
      <h2>${escapar(p.titulo)}</h2>
      <button class="btn-sair" onclick="fecharModal('modal-ver')" title="Fechar">✕</button>
    </div>
    <div class="data">${escapar(perfilAberto.perfil.nome)} · ${dataCurta(p.created_at)}</div>
    <div class="texto">${escapar(p.texto)}</div>
    ${acoes.length ? `<div class="acoes-pub">${acoes.join('')}</div>` : ''}
    <div id="recado-ver"></div>`;
  abrirModal('modal-ver');
}

async function acaoPublicacao(id, acao) {
  if (acao === 'apagar' && !await confirmar('Apagar esta publicação? Não dá para desfazer.', { sim: 'Apagar', perigo: true })) return;
  const pedido = {
    apagar: { metodo: 'DELETE', rota: `/api/publicacoes/${id}` },
    denunciar: { metodo: 'POST', rota: `/api/publicacoes/${id}/denunciar` },
    restaurar: { metodo: 'POST', rota: `/api/publicacoes/${id}/restaurar` }
  }[acao];
  try {
    const r = await fetch(`${API_URL}${pedido.rota}`, { method: pedido.metodo, headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() } });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    fecharModal('modal-ver');
    if (acao === 'denunciar') avisoTopo(dados.message, 'bom');
    if (perfilAberto.daComunidade) { fotos.lista = null; abrirComunidade('agora'); }
    else abrirPerfil(perfilAberto.perfil.id);
  } catch (e) {
    document.getElementById('recado-ver').innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  }
}

async function fotoParaEnviar(arquivo, { lado = 1280, quadrado = false } = {}) {
  if (!arquivo.type.startsWith('image/')) throw new Error('Esse arquivo não é uma imagem.');
  if (arquivo.size > 25 * 1024 * 1024) throw new Error('Imagem grande demais (máximo 25 MB).');
  const original = await new Promise((ok, falha) => {
    const leitor = new FileReader();
    leitor.onload = () => ok(leitor.result);
    leitor.onerror = falha;
    leitor.readAsDataURL(arquivo);
  });
  const img = await testarImagem(original);
  let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
  if (quadrado) { const m = Math.min(sw, sh); sx = (sw - m) / 2; sy = (sh - m) / 2; sw = sh = m; }
  for (const [maximo, qualidade] of [[lado, .82], [lado * .8, .74], [lado * .6, .68], [lado * .45, .6]]) {
    const escala = Math.min(1, maximo / Math.max(sw, sh));
    const tela = document.createElement('canvas');
    tela.width = Math.round(sw * escala); tela.height = Math.round(sh * escala);
    tela.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, tela.width, tela.height);
    const dados = tela.toDataURL('image/jpeg', qualidade);
    if ((dados.length - 23) * 3 / 4 < 440 * 1024) return dados;
  }
  throw new Error('Não consegui deixar essa imagem pequena o bastante. Tente outra.');
}

function abrirEditorPublicacao(id, origem) {
  if (!usuarioLogado) return abrirConta('criar');
  const p = id ? perfilAberto.publicacoes.find(x => x.id === id) : null;
  editorPub = { id: p ? p.id : null, capa: p && p.capa ? urlImagem(p.capa) : null, capaMudou: false, posicao: p ? p.capa_posicao : 50,
    daComunidade: origem === 'comunidade' || Boolean(perfilAberto && perfilAberto.daComunidade) };
  document.getElementById('titulo-modal-pub').textContent = p ? 'Editar publicação' : 'Nova publicação';
  document.getElementById('salvar-pub').textContent = p ? 'Salvar' : 'Publicar';
  document.getElementById('pub-titulo').value = p ? p.titulo : '';
  document.getElementById('pub-texto').value = p ? p.texto : '';
  document.getElementById('recado-pub').innerHTML = '';
  contarTexto();
  desenharEditorCapa();
  fecharModal('modal-ver');
  abrirModal('modal-pub');
  document.getElementById('pub-titulo').focus();
}

function contarTexto() {
  document.getElementById('contador-pub').textContent = `${document.getElementById('pub-texto').value.length}/2000`;
}

function desenharEditorCapa() {
  const tem = Boolean(editorPub.capa);
  document.getElementById('editor-capa').classList.toggle('escondido', !tem);
  document.getElementById('remover-capa').classList.toggle('escondido', !tem);
  document.getElementById('texto-botao-capa').textContent = tem ? 'Trocar capa' : 'Adicionar capa';
  const img = document.getElementById('img-capa');
  if (tem && img.getAttribute('src') !== editorPub.capa) img.src = editorPub.capa;
  img.style.objectPosition = `50% ${editorPub.posicao}%`;
}

async function escolherCapa(input) {
  const arquivo = input.files && input.files[0];
  input.value = '';
  if (!arquivo) return;
  try {
    document.getElementById('recado-pub').innerHTML = '<div class="recado">Preparando a imagem…</div>';
    editorPub.capa = await fotoParaEnviar(arquivo);
    editorPub.capaMudou = true;
    editorPub.posicao = 50;
    document.getElementById('recado-pub').innerHTML = '';
    desenharEditorCapa();
  } catch (e) {
    document.getElementById('recado-pub').innerHTML = `<div class="recado ruim">${escapar(e.message || 'Não consegui ler essa imagem.')}</div>`;
  }
}

function removerCapaEditor() {
  editorPub.capa = null;
  editorPub.capaMudou = true;
  desenharEditorCapa();
}

(() => {
  const area = document.getElementById('editor-capa');
  let inicio = null;
  area.addEventListener('pointerdown', e => {
    inicio = { y: e.clientY, posicao: editorPub.posicao };
    area.setPointerCapture(e.pointerId);
    area.classList.add('arrastando');
  });
  area.addEventListener('pointermove', e => {
    if (!inicio) return;
    const delta = (e.clientY - inicio.y) / area.clientHeight * 100 * 1.6;
    editorPub.posicao = Math.round(Math.min(100, Math.max(0, inicio.posicao - delta)));
    document.getElementById('img-capa').style.objectPosition = `50% ${editorPub.posicao}%`;
  });
  const soltar = () => { inicio = null; area.classList.remove('arrastando'); };
  area.addEventListener('pointerup', soltar);
  area.addEventListener('pointercancel', soltar);
})();

async function salvarPublicacao() {
  const botao = document.getElementById('salvar-pub');
  const corpo = {
    titulo: document.getElementById('pub-titulo').value.trim(),
    texto: document.getElementById('pub-texto').value.trim(),
    capa_posicao: editorPub.posicao
  };
  if (!corpo.titulo) {
    document.getElementById('recado-pub').innerHTML = '<div class="recado ruim">Dê um título para a publicação.</div>';
    return;
  }
  if (editorPub.capaMudou) corpo.capa = editorPub.capa;
  else if (!editorPub.id && editorPub.capa) corpo.capa = editorPub.capa;
  const textoBotao = botao.textContent;
  botao.disabled = true;
  botao.textContent = 'Salvando…';
  try {
    const r = await fetch(`${API_URL}/api/publicacoes${editorPub.id ? '/' + editorPub.id : ''}`, {
      method: editorPub.id ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
      body: JSON.stringify(corpo)
    });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    fecharModal('modal-pub');
    if (editorPub.daComunidade) { mostrarXp(editorPub.id ? 'Publicação salva!' : 'Publicado na comunidade!'); fotos.lista = null; abrirComunidade('agora'); }
    else abrirPerfil(perfilAberto.perfil.id);
  } catch (e) {
    document.getElementById('recado-pub').innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  } finally {
    botao.disabled = false;
    botao.textContent = textoBotao;
  }
}

function desenharFotoEdicao() {
  const u = perfilAberto.perfil;
  const src = fotoPerfilNova === undefined ? urlImagem(u.foto) : fotoPerfilNova;
  document.getElementById('foto-edicao').innerHTML = src ? `<img src="${escapar(src)}" alt="">` : inicial(u.nome);
}

function abrirEdicaoPerfil() {
  fotoPerfilNova = undefined;
  document.getElementById('perfil-bio').value = perfilAberto.perfil.bio;
  document.getElementById('perfil-escola').value = perfilAberto.perfil.escola || '';
  const uf = document.getElementById('perfil-uf');
  if (uf.options.length < 2) uf.insertAdjacentHTML('beforeend', UFS.map(u => `<option>${u}</option>`).join(''));
  document.getElementById('perfil-cidade').value = perfilAberto.perfil.cidade || '';
  uf.value = perfilAberto.perfil.uf || '';
  document.getElementById('recado-perfil').innerHTML = '';
  desenharFotoEdicao();
  abrirModal('modal-editar-perfil');
}

async function escolherFotoPerfil(input) {
  const arquivo = input.files && input.files[0];
  input.value = '';
  if (!arquivo) return;
  try {
    fotoPerfilNova = await fotoParaEnviar(arquivo, { lado: 480, quadrado: true });
    desenharFotoEdicao();
  } catch (e) {
    document.getElementById('recado-perfil').innerHTML = `<div class="recado ruim">${escapar(e.message || 'Não consegui ler essa imagem.')}</div>`;
  }
}

function removerFotoPerfil() {
  fotoPerfilNova = null;
  desenharFotoEdicao();
}

async function salvarPerfil() {
  const botao = document.getElementById('salvar-perfil');
  const corpo = { bio: document.getElementById('perfil-bio').value.trim(), escola: document.getElementById('perfil-escola').value.trim() || null,
    cidade: document.getElementById('perfil-cidade').value.trim() || null, uf: document.getElementById('perfil-uf').value || null };
  if (fotoPerfilNova !== undefined) corpo.foto = fotoPerfilNova;
  botao.disabled = true;
  botao.textContent = 'Salvando…';
  try {
    const r = await fetch(`${API_URL}/api/perfil`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
      body: JSON.stringify(corpo)
    });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    usuarioLogado.foto = dados.foto;
    desenharPerfil();
    fecharModal('modal-editar-perfil');
    abrirPerfil(perfilAberto.perfil.id);
  } catch (e) {
    document.getElementById('recado-perfil').innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  } finally {
    botao.disabled = false;
    botao.textContent = 'Salvar';
  }
}

let discussaoDe = null;
let respondendoA = null;
const contagemDiscussao = {};

async function buscarContagemDiscussao(ids) {
  const faltam = ids.filter(id => Number.isInteger(id) && !(id in contagemDiscussao));
  if (!faltam.length) return;
  try {
    const r = await fetch(`${API_URL}/api/discussao/contagem?questoes=${faltam.join(',')}`);
    const { contagem } = await r.json();
    for (const id of faltam) contagemDiscussao[id] = contagem[id] || 0;
  } catch (e) {  }
}

const botaoDiscussao = (id, texto = '<svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg> Discussão') =>
  `<button class="acao discreta botao-discussao" onclick="abrirDiscussao(${Number(id)})">${texto}${contagemDiscussao[id] ? ` (${contagemDiscussao[id]})` : ''}</button>`;

function abrirDiscussao(questaoId) {
  discussaoDe = questaoId;
  respondendoA = null;
  abrirModal('modal-discussao');
  carregarDiscussao();
}

async function carregarDiscussao() {
  const id = discussaoDe;
  const lista = document.getElementById('lista-discussao');
  desenharFormDiscussao();
  lista.innerHTML = '<div class="vazio">Carregando…</div>';
  try {
    const r = await fetch(`${API_URL}/api/questoes/${id}/discussao`, { headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    if (discussaoDe !== id) return;
    contagemDiscussao[id] = dados.total;
    document.getElementById('titulo-discussao').textContent = `Discussão · ${dados.total}`;
    lista.innerHTML = dados.comentarios.length
      ? dados.comentarios.map(c => htmlDoComentarioQuestao(c, dados.moderador)).join('')
      : '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-lampada"></use></svg></span>Ninguém explicou esta questão ainda.<br>Seja a primeira pessoa a mostrar como resolveu!</div>';
  } catch (e) {
    lista.innerHTML = `<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  }
}

function htmlDoComentarioQuestao(c, moderador, resposta = false) {
  const nome = escapar(c.autor || '?');
  const bolha = c.foto ? `<img src="${escapar(urlImagem(c.foto))}" alt="">` : escapar((c.autor || '?').trim().charAt(0).toUpperCase());
  const acoes = [];
  if (usuarioLogado && !c.meu) acoes.push(`<button class="${c.achei_util ? 'ligado' : ''}" onclick="acaoDiscussao(${c.id}, 'util')"><svg class="ic" aria-hidden="true"><use href="#i-joinha"></use></svg> Útil${c.uteis ? ` · ${c.uteis}` : ''}</button>`);
  else if (c.uteis) acoes.push(`<span><svg class="ic" aria-hidden="true"><use href="#i-joinha"></use></svg> ${c.uteis}</span>`);
  if (usuarioLogado && !resposta) acoes.push(`<button onclick="responderDiscussao(${c.id}, '${nome.replace(/'/g, '&#39;')}')">Responder</button>`);
  if (moderador && !resposta) acoes.push(`<button onclick="acaoDiscussao(${c.id}, 'fixar')">${c.fixado ? 'Desafixar' : '<svg class="ic" aria-hidden="true"><use href="#i-fixar"></use></svg> Fixar'}</button>`);
  if (moderador && c.oculto) acoes.push(`<button onclick="acaoDiscussao(${c.id}, 'restaurar')">Restaurar</button>`);
  if (c.pode_apagar) acoes.push(`<button onclick="acaoDiscussao(${c.id}, 'apagar')">Apagar</button>`);
  if (usuarioLogado && !c.meu) acoes.push(c.denunciei ? '<button disabled>Denunciado</button>' : `<button onclick="acaoDiscussao(${c.id}, 'denunciar')">Denunciar</button>`);
  return `<div class="comentario${c.oculto ? ' oculto' : ''}${c.fixado ? ' fixado' : ''}${resposta ? ' resposta' : ''}">
    <span class="bolha-autor">${bolha}</span>
    <div>
      ${c.fixado ? '<span class="selo-fixado"><svg class="ic" aria-hidden="true"><use href="#i-fixar"></use></svg> Explicação fixada pela equipe</span>' : ''}
      <div class="cabeca">${usuarioLogado ? `<button class="autor-link" onclick="fecharModal('modal-discussao'); abrirPerfil(${Number(c.autor_id)})">${nome}</button>` : `<b>${nome}</b>`}
        ${c.autor_admin ? '<span class="selo-equipe">equipe</span>' : ''}
        <small>${tempoAtras(c.created_at)}${c.oculto ? ' · escondido por denúncias' : ''}</small></div>
      <p>${escapar(c.texto)}</p>
      ${acoes.length ? `<div class="acoes">${acoes.join('')}</div>` : ''}
      ${(c.respostas || []).map(r => htmlDoComentarioQuestao(r, moderador, true)).join('')}
    </div>
  </div>`;
}

function desenharFormDiscussao() {
  const form = document.getElementById('escrever-discussao');
  form.innerHTML = usuarioLogado
    ? `${respondendoA ? `<div class="respondendo">Respondendo a ${respondendoA.nome} <button type="button" onclick="responderDiscussao(null)">cancelar</button></div>` : ''}
       <textarea id="texto-discussao" maxlength="1000" rows="2" placeholder="${respondendoA ? 'Escreva sua resposta…' : 'Como você resolveu? Qual foi a sua dúvida?'}" aria-label="Escrever na discussão"
         onkeydown="if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { event.preventDefault(); this.form.requestSubmit(); }"></textarea>
       <button class="acao" id="enviar-discussao">Publicar</button>`
    : `<p class="entrar-para"><button type="button" onclick="fecharModal('modal-discussao'); abrirConta('entrar')">Entre</button> para participar da discussão.</p>`;
}

function responderDiscussao(id, nome) {
  respondendoA = id ? { id, nome } : null;
  desenharFormDiscussao();
  document.getElementById('texto-discussao')?.focus();
}

async function enviarDiscussao(evento) {
  evento.preventDefault();
  const campo = document.getElementById('texto-discussao');
  const texto = campo.value.trim();
  if (!texto) return;
  const botao = document.getElementById('enviar-discussao');
  botao.disabled = true;
  try {
    const r = await fetch(`${API_URL}/api/questoes/${discussaoDe}/discussao`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
      body: JSON.stringify({ texto, resposta_a: respondendoA ? respondendoA.id : null })
    });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    respondendoA = null;
    await carregarDiscussao();
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
    botao.disabled = false;
  }
}

async function acaoDiscussao(id, acao) {
  if (acao === 'apagar' && !await confirmar('Apagar este comentário?', { sim: 'Apagar', perigo: true })) return;
  if (acao === 'denunciar' && !await confirmar('Denunciar este comentário? Com 3 denúncias ele sai do ar até a equipe revisar.', { sim: 'Denunciar' })) return;
  try {
    const r = await fetch(`${API_URL}/api/discussao/${id}${acao === 'apagar' ? '' : '/' + acao}`, {
      method: acao === 'apagar' ? 'DELETE' : 'POST', headers: cabecalhoAuth()
    });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    if (acao === 'denunciar') avisoSim(dados.message);
    carregarDiscussao();
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
  }
}

let relogioSino = null;
const TEXTO_DA_NOTIFICACAO = {
  seguidor: n => `<b>${escapar(n.ator)}</b> começou a seguir você.`,
  boas_vindas: n => `<b>${escapar(n.ator)}</b> te deu boas-vindas Que bom ter você aqui!`,
  dupla_convite: n => `<b>${escapar(n.ator)}</b> quer ser sua dupla de estudo Toque para responder.`,
  dupla_aceita: n => `<b>${escapar(n.ator)}</b> aceitou ser sua dupla de estudo Agora vocês se acompanham.`,
  dupla_toque: n => `<b>${escapar(n.ator)}</b> te chamou pra estudar Bora?`,
  convite: n => `<b>${escapar(n.ator)}</b> entrou no site pelo seu convite ${Number(n.texto) >= 5 ? 'Você já trouxe a turma: emblema 📣 liberado!' : 'Emblema de convite liberado na Arena!'}`,
  resposta: n => `<b>${escapar(n.ator)}</b> respondeu seu comentário: “${escapar(n.texto || '')}”`,
  util: n => `<b>${escapar(n.ator)}</b> achou sua explicação útil`,
  fixado: () => 'A equipe fixou a sua explicação como a melhor da questão',
  publicacao: n => `<b>${escapar(n.ator)}</b> publicou: “${escapar(n.texto || '')}”`,
  curtida_publicacao: n => `<b>${escapar(n.ator)}</b> curtiu a sua publicação “${escapar(n.texto || '')}” ♥`,
  reel_aprovado: n => `Seu reel “${escapar(n.texto || '')}” foi aprovado e está no ar`,
  reel_recusado: n => `Seu reel “${escapar(n.texto || '')}” não foi aprovado desta vez.`,
  apoio: n => `<b>${escapar(n.ator)}</b> apoiou a sua meta de hoje ${escapar(n.texto || '')}`,
  reacao: n => `<b>${escapar(n.ator)}</b> reagiu ${escapar(n.texto || '')} ao que você fez`,
  meta_cumprida: n => `<b>${escapar(n.ator)}</b> cumpriu a meta que você apoiou: “${escapar(n.texto || '')}”`,
  resposta_pergunta: n => `<b>${escapar(n.ator)}</b> respondeu a sua pergunta “${escapar(n.texto || '')}”`,
  correcao: n => `Sua redação recebeu uma correção: <b>${escapar(n.texto || '')} pontos</b>`,
  redacao_corrigida: n => `Sua redação foi corrigida! Nota final: <b>${escapar(n.texto || '')}</b>`,
  correcao_util: n => `<b>${escapar(n.ator)}</b> marcou a sua correção como útil +5 XP`,
  melhor_resposta: n => `<b>${escapar(n.ator)}</b> escolheu a sua resposta como a melhor em “${escapar(n.texto || '')}” +25 XP`,
  mensagem: n => `<b>${escapar(n.ator)}</b> mandou uma mensagem: “${escapar(n.texto || '')}”`
};

function iniciarSino() {
  document.getElementById('btn-sino').classList.toggle('escondido', !usuarioLogado);
  document.getElementById('btn-mensagens').classList.toggle('escondido', !usuarioLogado);
  clearInterval(relogioSino);
  if (!usuarioLogado) return;
  atualizarSino();
  relogioSino = setInterval(() => { if (document.visibilityState === 'visible') atualizarSino(); }, 30000);
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && usuarioLogado) atualizarSino(); });

let ultimoSino = 0;
function talvezAtualizarSino() {
  if (usuarioLogado && Date.now() - ultimoSino > 15000) atualizarSino();
}

async function atualizarSino() {
  ultimoSino = Date.now();
  atualizarSeloMensagens();
  try {
    const r = await fetch(`${API_URL}/api/notificacoes/contagem`, { headers: cabecalhoAuth() });
    if (!r.ok) return;
    mostrarSeloSino((await r.json()).nao_lidas);
  } catch (e) {  }
}

function mostrarSeloSino(n) {
  const selo = document.getElementById('selo-sino');
  selo.textContent = n > 9 ? '9+' : n;
  selo.classList.toggle('escondido', !n);
}

async function abrirNotificacoes() {
  abrirModal('modal-notificacoes');
  const lista = document.getElementById('lista-notificacoes');
  lista.innerHTML = '<div class="vazio">Carregando…</div>';
  try {
    const r = await fetch(`${API_URL}/api/notificacoes`, { headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    lista.innerHTML = dados.notificacoes.length ? dados.notificacoes.map(n => `
      <button class="notificacao${n.lida ? '' : ' nova'}" onclick='abrirNotificacao(${JSON.stringify({ tipo: n.tipo, alvo_tipo: n.alvo_tipo, alvo_id: n.alvo_id, ator_id: n.ator_id })})'>
        <span class="bolha-autor">${n.foto ? `<img src="${escapar(urlImagem(n.foto))}" alt="">` : (n.ator ? escapar(n.ator.charAt(0).toUpperCase()) : '<svg class="ic" aria-hidden="true"><use href="#i-estrela"></use></svg>')}</span>
        <span><span class="texto-notificacao">${(TEXTO_DA_NOTIFICACAO[n.tipo] || (() => 'Novidade para você.'))(n)}</span>
        <small>${tempoAtras(n.created_at)}</small></span>
      </button>`).join('')
      : '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-sino"></use></svg></span>Nada por aqui ainda.<br>Comente nas questões e siga colegas para começar a conversa!</div>';
    if (dados.nao_lidas) {
      mostrarSeloSino(0);
      fetch(`${API_URL}/api/notificacoes/lidas`, { method: 'POST', headers: cabecalhoAuth() }).catch(() => {});
    }
  } catch (e) {
    lista.innerHTML = `<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  }
}

function abrirNotificacao(n) {
  fecharModal('modal-notificacoes');
  if (n.alvo_tipo === 'conversa' && n.alvo_id) return abrirConversa(n.alvo_id);
  if (n.alvo_tipo === 'questao' && n.alvo_id) return abrirDiscussao(n.alvo_id);
  if (n.alvo_tipo === 'pergunta' && n.alvo_id) return abrirPergunta(n.alvo_id);
  if (n.tipo === 'correcao_util') return abrirPeloLink('redacoes');
  if (n.alvo_tipo === 'redacao' && n.alvo_id) return abrirRedacao(n.alvo_id);
  if (n.alvo_tipo === 'atividade' || n.alvo_tipo === 'dupla') return abrirComunidade('agora');
  if (n.alvo_tipo === 'reel') return irPara('reels');
  if (n.alvo_tipo === 'perfil' && n.alvo_id) return abrirPerfil(n.alvo_id);
  if (n.ator_id) return abrirPerfil(n.ator_id);
}

let conversaAberta = null;
let relogioConversa = null;

async function atualizarSeloMensagens() {
  try {
    const { nao_lidas: n } = await api('/api/mensagens/nao-lidas');
    ['selo-mensagens', 'selo-conversa'].forEach(id => {
      const selo = document.getElementById(id);
      selo.textContent = n > 9 ? '9+' : n;
      selo.classList.toggle('escondido', !n);
    });
  } catch (e) {  }
}

function pararConversa() { clearInterval(relogioConversa); relogioConversa = null; conversaAberta = null; }

let fluxoMensagens = null;
function abrirFluxoMensagens() {
  if (fluxoMensagens || !usuarioLogado) return;
  const ctrl = new AbortController();
  fluxoMensagens = ctrl;
  (async () => {
    try {
      const r = await fetch(`${API_URL}/api/mensagens/eventos`, { headers: cabecalhoAuth(), signal: ctrl.signal });
      if (!r.ok) throw new Error();
      const leitor = r.body.getReader();
      const dec = new TextDecoder();
      let buf = '';
      for (;;) {
        const { value, done } = await leitor.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        let i;
        while ((i = buf.indexOf('\n\n')) >= 0) {
          const linha = buf.slice(0, i).split('\n').find(l => l.startsWith('data: '));
          buf = buf.slice(i + 2);
          if (linha) chegouMensagem(JSON.parse(linha.slice(6)));
        }
      }
    } catch (e) {  }
    if (fluxoMensagens !== ctrl || ctrl.signal.aborted) return;
    fluxoMensagens = null;
    setTimeout(() => { if (!document.getElementById('tela-mensagens').classList.contains('escondido')) abrirFluxoMensagens(); }, 3000);
  })();
}
function fecharFluxoMensagens() {
  if (fluxoMensagens) fluxoMensagens.abort();
  fluxoMensagens = null;
}
function chegouMensagem(d) {
  if (conversaAberta && d.de === conversaAberta) carregarConversa();
  else if (!conversaAberta) abrirMensagens();
  else atualizarSeloMensagens();
}

async function abrirMensagens() {
  if (!usuarioLogado) return abrirConta('entrar');
  clearInterval(relogioConversa); relogioConversa = null; conversaAberta = null;
  irPara('mensagens');
  abrirFluxoMensagens();
  const alvo = document.getElementById('conteudo-mensagens');
  alvo.innerHTML = '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg></span>Carregando…</div>';
  let conversas;
  try { ({ conversas } = await api('/api/mensagens')); } catch (e) {
    alvo.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-tomada"></use></svg></span>${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return;
  }
  alvo.innerHTML = `<div class="cabecalho-secao"><h1>Mensagens</h1><p>Para começar uma conversa, abra o perfil de alguém e toque em <svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg> Mensagem.</p></div>
    <div class="lista-conversas">${conversas.length ? conversas.map(c => `
      <button class="item-conversa${c.nao_lidas ? ' nova' : ''}" onclick="abrirConversa(${c.id})">
        ${bolha(c)}<span class="meio"><b>${escapar(c.nome)}</b><small>${c.minha ? 'Você: ' : ''}${escapar(c.texto)}</small></span>
        <span class="fim"><small>${tempoAtras(c.quando)}</small>${c.nao_lidas ? `<i>${c.nao_lidas}</i>` : ''}</span>
      </button>`).join('') : '<div class="painel vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg></span>Nenhuma conversa ainda.</div>'}</div>`;
  atualizarSeloMensagens();
}

async function abrirConversa(id) {
  if (!usuarioLogado) return abrirConta('entrar');
  if (conversaAberta !== id) { irPara('mensagens'); conversaAberta = id; }
  abrirFluxoMensagens();
  await carregarConversa(true);
  clearInterval(relogioConversa);
  relogioConversa = setInterval(() => { if (document.visibilityState === 'visible') carregarConversa(); }, 15000);
}

async function carregarConversa(primeira) {
  const id = conversaAberta;
  const alvo = document.getElementById('conteudo-mensagens');
  if (primeira) alvo.innerHTML = '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg></span>Carregando…</div>';
  let d;
  try { d = await api(`/api/mensagens/${id}`); } catch (e) {
    if (primeira) alvo.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-tomada"></use></svg></span>${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
    return;
  }
  if (conversaAberta !== id) return;
  const lista = document.getElementById('chat-lista');
  const noFim = !lista || lista.scrollHeight - lista.scrollTop - lista.clientHeight < 60;
  const rascunho = document.getElementById('chat-texto')?.value || '';
  const html = d.mensagens.map(m => `<div class="msg${m.minha ? ' minha' : ''}">${escapar(m.texto)}
      <small>${tempoAtras(m.created_at)}${!m.minha ? (m.denunciada ? ' · denunciada' : ` · <button onclick="denunciarMensagem(${m.id})">denunciar</button>`) : ''}</small></div>`).join('')
    || '<p class="pista chat-vazio">Diga oi!</p>';
  if (lista && !primeira) {
    if (lista.dataset.n !== String(d.mensagens.length) || lista.querySelector('.enviando')) { lista.innerHTML = html; lista.dataset.n = d.mensagens.length; }
  } else {
    alvo.innerHTML = `<div class="chat">
      <div class="chat-topo">
        <button class="voltar-comunidade" onclick="abrirMensagens()" aria-label="Voltar para as mensagens">←</button>
        <button class="chat-pessoa" onclick="abrirPerfil(${d.pessoa.id})">${bolha(d.pessoa)}<b>${escapar(d.pessoa.nome)}</b></button>
        <button class="acao discreta pequena" onclick="bloquearConversa(${d.pessoa.id}, ${d.bloqueei})">${d.bloqueei ? 'Desbloquear' : 'Bloquear'}</button>
      </div>
      <p class="chat-aviso"><svg class="ic" aria-hidden="true"><use href="#i-cadeado"></use></svg> Não passe telefone, endereço ou redes sociais. Se algo te incomodar, bloqueie e denuncie.</p>
      <div class="chat-lista" id="chat-lista" data-n="${d.mensagens.length}">${html}</div>
      ${d.bloqueei ? '<p class="pista">Você bloqueou este perfil.</p>' : `<form class="chat-escrever" onsubmit="enviarMensagem(event)">
        <textarea id="chat-texto" maxlength="1000" rows="1" placeholder="Escreva uma mensagem…" onkeydown="if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); this.form.requestSubmit(); }"></textarea>
        <button class="acao" id="chat-enviar">Enviar</button></form>`}
    </div>`;
    const campo = document.getElementById('chat-texto');
    if (campo) { campo.value = rascunho; if (!matchMedia('(pointer: coarse)').matches) campo.focus(); }
  }
  const nova = document.getElementById('chat-lista');
  if (primeira || noFim) nova.scrollTop = nova.scrollHeight;
  atualizarSeloMensagens();
}

async function enviarMensagem(evento) {
  evento.preventDefault();
  const campo = document.getElementById('chat-texto');
  const texto = campo.value.trim();
  if (!texto) return;
  const botao = document.getElementById('chat-enviar');
  const lista = document.getElementById('chat-lista');
  lista.querySelector('.chat-vazio')?.remove();
  lista.insertAdjacentHTML('beforeend', `<div class="msg minha enviando">${escapar(texto)}<small>enviando…</small></div>`);
  const provisoria = lista.lastElementChild;
  lista.scrollTop = lista.scrollHeight;
  campo.value = '';
  botao.disabled = true;
  try {
    await postar(`/api/mensagens/${conversaAberta}`, { texto });
    await carregarConversa();
    const atual = document.getElementById('chat-lista');
    atual.scrollTop = atual.scrollHeight;
  } catch (e) {
    provisoria.remove();
    if (!campo.value) campo.value = texto;
    avisoSim(e.daApi || SEM_SERVIDOR);
  }
  botao.disabled = false;
  campo.focus();
}

async function bloquearConversa(id, bloqueado) {
  if (!bloqueado && !await confirmar('Bloquear este perfil? Vocês não vão conseguir mandar mensagens um para o outro.', { sim: 'Bloquear', perigo: true })) return;
  try { await postar(`/api/mensagens/${id}/bloquear`); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  if (conversaAberta === id) carregarConversa(true);
}

async function denunciarMensagem(id) {
  if (!await confirmar('Denunciar esta mensagem? A equipe vai ler.', { sim: 'Denunciar' })) return;
  try { avisoSim((await postar(`/api/mensagens/denunciar/${id}`)).message); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  carregarConversa(true);
}

async function desenharPreferenciaMensagens() {
  const alvo = document.getElementById('painel-mensagens');
  let d;
  try { d = await api('/api/mensagens/preferencia'); } catch (e) { alvo.innerHTML = ''; return; }
  const opcoes = [['todos', 'Todo mundo'], ['seguindo', 'Só quem eu sigo'], ['ninguem', 'Ninguém']];
  const opcoesNotas = [['todos', 'Todo mundo'], ['amigos', 'Só amigos (quem eu sigo e me segue)'], ['eu', 'Só eu']];
  alvo.innerHTML = `<div class="rotulo-modal">Privacidade</div>
    <label class="linha-aviso"><span>Quem pode me mandar mensagem</span>
      <select onchange="salvarPreferenciaMensagens(this.value)">${opcoes.map(([v, t]) => `<option value="${v}"${d.quem === v ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
    <label class="linha-aviso"><span>Quem vê minhas notas<small class="pista" style="display:block;margin:2px 0 0">Nota TRI na comunidade e nome no ranking do Desafio. Redações só você vê.</small></span>
      <select onchange="salvarPreferenciaNotas(this.value)">${opcoesNotas.map(([v, t]) => `<option value="${v}"${d.notas === v ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
    ${d.bloqueados.length ? `<small class="pista">Bloqueados:</small>${d.bloqueados.map(b => `<div class="linha-aviso"><span>${escapar(b.nome)}</span>
      <button class="acao discreta pequena" onclick="bloquearConversa(${b.id}, true).then(desenharPreferenciaMensagens)">Desbloquear</button></div>`).join('')}` : ''}`;
}

async function salvarPreferenciaNotas(notas) {
  try { await api('/api/mensagens/preferencia', { method: 'PUT', body: JSON.stringify({ notas }) }); avisoSim('Pronto, salvo.'); }
  catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

async function salvarPreferenciaMensagens(quem) {
  try { await api('/api/mensagens/preferencia', { method: 'PUT', body: JSON.stringify({ quem }) }); avisoSim('Pronto, salvo.'); }
  catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

async function seguirPerfil(id) {
  if (!usuarioLogado) return abrirConta('entrar');
  try {
    const r = await fetch(`${API_URL}/api/perfil/${id}/seguir`, { method: 'POST', headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    perfilAberto.perfil.sigo = dados.sigo;
    perfilAberto.perfil.seguidores = dados.seguidores;
    desenharPaginaPerfil();
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
  }
}

function verSeguidores(id, lista) {
  abrirListaPessoas(lista === 'seguidores' ? 'Seguidores' : 'Seguindo', async () => {
    const r = await fetch(`${API_URL}/api/perfil/${id}/${lista}`, { headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    return dados.pessoas;
  });
}

async function abrirListaPessoas(titulo, buscar) {
  document.getElementById('titulo-pessoas').textContent = titulo;
  const lista = document.getElementById('lista-pessoas');
  lista.innerHTML = '<div class="vazio">Carregando…</div>';
  abrirModal('modal-pessoas');
  try {
    const pessoas = await buscar();
    lista.innerHTML = pessoas.length ? pessoas.map(p => `
      <button class="pessoa" onclick="fecharModal('modal-pessoas'); abrirPerfil(${Number(p.id)})">
        <span class="bolha-autor">${p.foto ? `<img src="${escapar(urlImagem(p.foto))}" alt="">` : escapar((p.nome || '?').charAt(0).toUpperCase())}</span>
        <span><b>${escapar(p.nome)}</b>${p.detalhe ? `<small>${escapar(p.detalhe)}</small>` : ''}</span>
      </button>`).join('') : '<div class="vazio">Ninguém por aqui ainda.</div>';
  } catch (e) {
    lista.innerHTML = `<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  }
}

let desafio = null;
let andamentoDesafio = null;
let rankingDesafio = 'geral';
let relogioDesafio = null;
const chaveDesafio = semana => `mm_desafio_${semana}`;

async function buscarDesafio() {
  const r = await fetch(`${API_URL}/api/desafio`, { headers: cabecalhoAuth() });
  const dados = await r.json();
  if (!r.ok) throw { daApi: dados.error };
  desafio = dados;
  return dados;
}

const diasAte = data => Math.max(0, Math.ceil((new Date(data) - Date.now()) / 86400000));

async function desenharCartaoDesafio() {
  const alvo = document.getElementById('cartao-desafio');
  if (!alvo) return;
  try { await buscarDesafio(); } catch (e) { alvo.innerHTML = ''; return; }
  const d = desafio;
  const faltam = diasAte(d.termina_em);
  const prazo = faltam <= 1 ? 'termina hoje' : `termina em ${faltam} dias`;
  const acao = !usuarioLogado ? "abrirConta('criar')" : 'abrirDesafio()';
  const detalhe = d.meu ? `Você fez ${d.meu.acertos}/${d.questoes.length}. Veja o ranking.`
    : `${d.questoes.length} questões · ${prazo} · ${d.participantes ? plural(d.participantes, 'participante', 'participantes') : 'seja o primeiro!'}`;
  alvo.innerHTML = `<button class="atalho-inicio" onclick="${acao}"><span class="icone"><svg class="ic" aria-hidden="true"><use href="#i-trofeu"></use></svg></span>
    <span><b>Desafio da semana${!d.meu && usuarioLogado && carregarAndamentoDesafio() ? ' · continuar' : ''}</b><small>${escapar(detalhe)}</small></span></button>`;
}

async function desenharAtalhoArena() {
  const alvo = document.getElementById('atalho-arena');
  if (!alvo) return;
  if (!alvo) return;
  let detalhe = '', titulo = '';
  if (usuarioLogado) {
    try {
      const [eu, ag] = await Promise.all([api('/api/arena/eu'), api('/api/arena/agenda')]);
      const hora = new Date(ag.comeca_em).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
      if (ag.aberta) { titulo = 'Arena da noite: aberta!'; detalhe = `${plural(ag.jogadores, 'pessoa esperando', 'pessoas esperando')}. Começa às ${hora}.`; }
      else if (eu.revanche) { titulo = 'Arena · revanche'; detalhe = `${plural(eu.revanche, 'questão que você errou voltou', 'questões que você errou voltaram')}. Agora você sabe?`; }
    } catch (e) {  }
  }
  if (!titulo && matchMedia('(max-width: 700px)').matches) { titulo = 'Arena'; detalhe = 'Partidas rápidas de questões contra amigos e a comunidade.'; }
  if (!titulo) { alvo.innerHTML = ''; return; }
  alvo.innerHTML = `<button class="atalho-inicio" onclick="abrirArena()"><span class="icone">⚡</span>
    <span><b>${escapar(titulo)}</b><small>${escapar(detalhe)}</small></span></button>`;
}

function carregarAndamentoDesafio() {
  try { andamentoDesafio = JSON.parse(localStorage.getItem(chaveDesafio(desafio.semana))); } catch (e) { andamentoDesafio = null; }
  return andamentoDesafio;
}
function salvarAndamentoDesafio() {
  try { localStorage.setItem(chaveDesafio(desafio.semana), JSON.stringify(andamentoDesafio)); } catch (e) {}
}

async function abrirDesafio(filtro) {
  if (filtro) rankingDesafio = filtro;
  irPara('desafio');
  const alvo = document.getElementById('conteudo-desafio');
  alvo.innerHTML = '<div class="vazio">Carregando o desafio…</div>';
  try { await buscarDesafio(); } catch (e) { alvo.innerHTML = `<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return; }
  if (desafio.meu || !usuarioLogado || filtro) return desenharResultadoDesafio();
  if (!carregarAndamentoDesafio()) andamentoDesafio = { atual: 0, respostas: {}, inicio: Date.now() };
  salvarAndamentoDesafio();
  desenharQuestaoDesafio();
  pararRelogioDesafio();
  relogioDesafio = setInterval(() => {
    const el = document.getElementById('tempo-desafio');
    if (el) el.textContent = formatarTempo(Date.now() - andamentoDesafio.inicio).replace(/^0:/, '');
  }, 1000);
}
function pararRelogioDesafio() { clearInterval(relogioDesafio); relogioDesafio = null; }

function desenharQuestaoDesafio() {
  const total = desafio.questoes.length;
  const i = andamentoDesafio.atual;
  const q = desafio.questoes[i];
  const alternativas = typeof q.alternativas === 'string' ? JSON.parse(q.alternativas) : (q.alternativas || []);
  const minha = andamentoDesafio.respostas[q.id];
  const respondidas = Object.keys(andamentoDesafio.respostas).length;
  document.getElementById('conteudo-desafio').innerHTML = `
    <div class="barra-prova">
      <span class="qual"><svg class="ic" aria-hidden="true"><use href="#i-trofeu"></use></svg> Desafio da semana</span>
      <span class="relogio-prova" id="tempo-desafio">${formatarTempo(Date.now() - andamentoDesafio.inicio).replace(/^0:/, '')}</span>
      <span class="contagem-prova">${respondidas}/${total}</span>
      <button class="acao" onclick="entregarDesafio()">Entregar</button>
    </div>
    <div class="painel">
      <div class="cabeca-prova"><b>Questão ${i + 1} <small>de ${total}</small></b>
        <small>${escapar(nomeDaArea(AREA_DA_DISCIPLINA[q.disciplina] || ''))} · ENEM ${escapar(q.ano)}</small></div>
      ${barraGrifo(q.id)}
      <div class="enunciado" data-q="${q.id}">${enunciadoComGrifos(q)}</div>
      <div id="alts-desafio">${alternativas.map((t, k) => `<button class="alt${k === minha ? ' escolhida' : classeRiscada(q.id, k)}" data-q="${q.id}" data-i="${k}" onclick="escolherDesafio(${k})" aria-pressed="${k === minha}">
        <span class="letra">${LETRAS[k]}</span><span>${formatarEnunciado(t)}</span></button>`).join('')}</div>
      <div class="rodape-prova">
        <button class="acao discreta" onclick="irQuestaoDesafio(${i - 1})" ${i === 0 ? 'disabled' : ''}>← Anterior</button>
        <span class="marcar"></span>
        ${i === total - 1 ? '<button class="acao" onclick="entregarDesafio()">Entregar</button>' : `<button class="acao" onclick="irQuestaoDesafio(${i + 1})">Próxima →</button>`}
      </div>
      <p class="dica-teclado">Uma tentativa por semana: o gabarito e a discussão aparecem quando você entregar.</p>
    </div>`;
}

function escolherDesafio(k) {
  const q = desafio.questoes[andamentoDesafio.atual];
  if (andamentoDesafio.respostas[q.id] === k) delete andamentoDesafio.respostas[q.id];
  else andamentoDesafio.respostas[q.id] = k;
  salvarAndamentoDesafio();
  desenharQuestaoDesafio();
}

function irQuestaoDesafio(i) {
  if (i < 0 || i >= desafio.questoes.length) return;
  andamentoDesafio.atual = i;
  salvarAndamentoDesafio();
  desenharQuestaoDesafio();
  window.scrollTo(0, 0);
}

async function entregarDesafio() {
  const brancas = desafio.questoes.length - Object.keys(andamentoDesafio.respostas).length;
  if (!await confirmar(brancas
    ? `Entregar o desafio? ${brancas} ${brancas === 1 ? 'questão está' : 'questões estão'} sem resposta. Você só tem uma tentativa nesta semana.`
    : 'Entregar o desafio? Você só tem uma tentativa nesta semana.', { sim: 'Entregar' })) return;
  pararRelogioDesafio();
  try {
    const r = await fetch(`${API_URL}/api/desafio`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
      body: JSON.stringify({ respostas: andamentoDesafio.respostas, segundos: Math.round((Date.now() - andamentoDesafio.inicio) / 1000) })
    });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    try { localStorage.removeItem(chaveDesafio(desafio.semana)); } catch (e) {}
    avisoSim(`${dados.acertos} de ${dados.total}! Veja sua posição no ranking.`);
    abrirDesafio();
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
    abrirDesafio();
  }
}

async function desenharResultadoDesafio() {
  const d = desafio;
  const meu = d.meu;
  if (meu) await buscarContagemDiscussao(d.questoes.map(q => q.id));
  if (usuarioLogado && !meusGrupos.length) await carregarGrupos();
  const abas = [['geral', 'Geral'], ...(usuarioLogado ? [['seguindo', 'Quem eu sigo']] : []),
    ...meusGrupos.map(g => [`grupo:${g.id}`, g.nome])];
  document.getElementById('conteudo-desafio').innerHTML = `
    <div class="cabecalho-secao">
      <h1><svg class="ic" aria-hidden="true"><use href="#i-trofeu"></use></svg> Desafio da semana</h1>
      <p>As mesmas 10 questões para todo mundo · ${d.participantes} ${d.participantes === 1 ? 'participante' : 'participantes'} · termina ${diasAte(d.termina_em) <= 1 ? 'hoje' : `em ${diasAte(d.termina_em)} dias`}</p>
    </div>
    ${meu ? `<div class="numeros-res" style="margin-bottom:18px">
        <div class="numero-res"><b>${meu.acertos}</b><span>acertos</span><small>de ${d.questoes.length}</small></div>
        <div class="numero-res"><b>${meu.nota || '—'}</b><span>nota TRI</span><small>${meu.nota ? 'estimada' : 'indisponível'}</small></div>
        <div class="numero-res"><b>${formatarTempo(meu.segundos * 1000).replace(/^0:/, '')}</b><span>tempo</span></div>
        <div class="numero-res"><b id="minha-posicao">…</b><span>posição</span><small id="total-ranking"></small></div>
      </div>` : !usuarioLogado ? `<div class="painel" style="margin-bottom:18px;text-align:center">Crie uma conta para participar e aparecer no ranking.
        <br><button class="acao" style="margin:14px auto 0" onclick="abrirConta('criar')">Criar conta</button></div>`
      : `<div class="painel" style="margin-bottom:18px;text-align:center">Você ainda não fez o desafio desta semana.
        <br><button class="acao" style="margin:14px auto 0" onclick="rankingDesafio = 'geral'; desafio.meu = null; abrirDesafio()">Participar agora</button></div>`}
    <div class="rotulo-galeria">Ranking</div>
    <div class="abas-feed" style="margin-bottom:12px">${abas.map(([id, nome]) => `<button data-filtro="${id}" aria-pressed="${id === rankingDesafio}" onclick="rankingDesafio = this.dataset.filtro; desenharRankingDesafio()">${escapar(nome)}</button>`).join('')}</div>
    <div id="lista-ranking"><div class="vazio">Carregando…</div></div>
    ${meu ? `<div class="rotulo-galeria" style="margin-top:28px">Correção</div>
      <div class="correcao-desafio">${d.questoes.map((q, i) => {
        const minha = meu.respostas[q.id];
        const certo = minha === q.correta;
        return `<div class="linha-correcao ${certo ? 'certo' : 'errado'}">
          <span class="num">${i + 1}</span>
          <span><b>${certo ? '✓ Acertou' : minha === undefined ? '— Em branco' : '✕ Errou'}</b>
            <small>${escapar(nomeDaArea(AREA_DA_DISCIPLINA[q.disciplina] || ''))} · ENEM ${escapar(q.ano)} · gabarito ${LETRAS[q.correta]}${minha !== undefined && !certo ? ` · você marcou ${LETRAS[minha]}` : ''}</small></span>
          ${botaoDiscussao(q.id)}
        </div>`;
      }).join('')}</div>` : ''}`;
  desenharRankingDesafio();
}

async function desenharRankingDesafio() {
  document.querySelectorAll('#conteudo-desafio .abas-feed button').forEach(b => b.setAttribute('aria-pressed', b.dataset.filtro === rankingDesafio));
  const lista = document.getElementById('lista-ranking');
  if (!lista) return;
  try {
    const r = await fetch(`${API_URL}/api/desafio/ranking?filtro=${encodeURIComponent(rankingDesafio)}`, { headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    const pos = document.getElementById('minha-posicao');
    if (pos) { pos.textContent = dados.minha ? `${dados.minha.posicao}º` : '—'; document.getElementById('total-ranking').textContent = `de ${dados.total}`; }
    const medalha = p => ({ 1: '🥇', 2: '🥈', 3: '🥉' }[p] || `${p}º`);
    lista.innerHTML = dados.ranking.length ? `<div class="ranking">${dados.ranking.map(l => `
      <div class="linha-ranking${l.eu ? ' eu' : ''}">
        <span class="pos">${medalha(l.posicao)}</span>
        <span class="bolha-autor">${l.foto ? `<img src="${escapar(urlImagem(l.foto))}" alt="">` : escapar((l.nome || '?').charAt(0).toUpperCase())}</span>
        ${usuarioLogado && l.id ? `<button class="autor-link nome" onclick="abrirPerfil(${Number(l.id)})">${escapar(l.nome)}${l.eu ? ' (você)' : ''}</button>`
          : `<b class="nome"${l.anonimo ? ' title="Esta pessoa preferiu não mostrar as notas"' : ''}>${escapar(l.nome)}</b>`}
        <span class="pontos"><b>${l.acertos}</b>/10${l.nota ? ` · ${l.nota}` : ''}</span>
        <small>${formatarTempo(l.segundos * 1000).replace(/^0:/, '')}</small>
      </div>`).join('')}</div>`
      : '<div class="vazio">Ninguém deste ranking fez o desafio ainda. Chame a galera!</div>';
  } catch (e) {
    lista.innerHTML = `<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  }
}

let rumo = null, rumoCursos = null, rankingRumo = 'curso', editandoRumo = false;
const PARTES_RUMO = { linguagens: ['Linguagens', 'linguagens'], 'ciencias-humanas': ['Humanas', 'humanas'],
  'ciencias-natureza': ['Natureza', 'natureza'], matematica: ['Matemática', 'matematica'], redacao: ['Redação', null] };
const ABAS_RANKING_RUMO = [['curso', 'Meu curso'], ['semana', 'Semana'], ['geral', 'Geral'], ['escola', 'Escola']];

async function buscarCursosRumo() {
  if (!rumoCursos) rumoCursos = await api('/api/rumo/cursos');
  return rumoCursos;
}
const nomeMetaRumo = m => `${m.curso_nome}${m.faculdade ? ` · ${m.faculdade}` : ''}`;
const textoFaltaRumo = r => r.passou ? `Você passaria hoje! ${Math.abs(r.falta)} pontos acima do corte`
  : `Faltam <b>${r.falta}</b> pontos`;

async function desenharCartaoRumo() {
  const alvo = document.getElementById('cartao-rumo');
  if (!alvo) return;
  if (!usuarioLogado) {
    alvo.innerHTML = `<button class="atalho-inicio rumo-atalho" onclick="abrirConta('criar')"><span class="icone"><svg class="ic" aria-hidden="true"><use href="#i-alvo"></use></svg></span>
      <span><b>Rumo ao curso</b><small>Escolha o curso dos sonhos e veja quantos pontos faltam para passar.</small></span></button>`;
    return;
  }
  try { rumo = await api('/api/rumo'); } catch (e) { alvo.innerHTML = ''; return; }
  if (!rumo.meta) {
    alvo.innerHTML = `<button class="atalho-inicio rumo-atalho" onclick="abrirRumo()"><span class="icone"><svg class="ic" aria-hidden="true"><use href="#i-alvo"></use></svg></span>
      <span><b>Rumo ao curso</b><small>Qual curso você quer? Escolha e dispute com quem quer o mesmo.</small></span></button>`;
    return;
  }
  const detalhe = rumo.valida ? `${rumo.passou ? 'Você passaria hoje!' : `Faltam ${rumo.falta} pontos`}${rumo.subida_semana > 0 ? ` · +${rumo.subida_semana} esta semana` : ''}`
    : `Faça mais ${plural(rumo.faltam_notas, 'área', 'áreas')} para liberar a sua nota`;
  alvo.innerHTML = `<button class="atalho-inicio rumo-atalho" onclick="abrirRumo()"><span class="icone">${rumo.passou ? '<svg class="ic" aria-hidden="true"><use href="#i-capelo"></use></svg>' : '<svg class="ic" aria-hidden="true"><use href="#i-alvo"></use></svg>'}</span>
    <span style="flex:1;min-width:0"><b>${escapar(nomeMetaRumo(rumo.meta))}</b><small>${detalhe}</small>
      ${rumo.valida ? `<span class="barra-rumo pequena"><i style="width:${rumo.pct}%"></i></span>` : ''}</span></button>`;
}

async function abrirRumo() {
  if (!usuarioLogado) return abrirConta('criar');
  irPara('rumo');
  const alvo = document.getElementById('tela-rumo');
  alvo.innerHTML = '<div class="vazio">Carregando o seu rumo…</div>';
  try { [rumo] = await Promise.all([api('/api/rumo'), buscarCursosRumo()]); }
  catch (e) { alvo.innerHTML = `<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return; }
  desenharRumo();
  if (rumo.novos && rumo.novos.length) {
    soltarConfete();
    const m = rumo.marcos.find(x => x.id === rumo.novos[rumo.novos.length - 1]);
    if (m) avisoSim(`Emblema novo: ${m.emoji} ${m.nome}!`);
  }
}

function desenharRumo() {
  const alvo = document.getElementById('tela-rumo');
  const cabecalho = `<div class="cabecalho-secao"><h1><svg class="ic" aria-hidden="true"><use href="#i-alvo"></use></svg> Rumo ao curso</h1>
    <p>Sua nota contra a nota de corte do curso que você quer. Cada treino, simulado e redação mexe na barra.</p></div>`;
  if (!rumo.meta || editandoRumo) {
    alvo.innerHTML = cabecalho + htmlEscolherRumo();
    const f = alvo.querySelector('.form-rumo');
    if (f && f.curso.value) preencherOfertasRumo(f);
    return;
  }
  const r = rumo;
  const partes = (r.partes_detalhe || []).map(p => {
    const [nome, areaFront] = PARTES_RUMO[p.parte] || [p.parte, null];
    const acao = areaFront ? `abrirMateria('${areaFront}')` : 'abrirRedacoes()';
    return `<button class="parte-rumo${p.nota !== null ? ' feita' : ''}" onclick="${acao}">
      <b>${p.nota !== null ? p.nota : '—'}</b><small>${nome}</small></button>`;
  }).join('');
  const marcos = r.marcos.map(m => `<span class="selo-conquista${m.tem ? '' : ' bloqueado'}"
      title="${escapar(m.nome)}${m.falta === null ? ' (liberar a nota)' : m.falta === 0 ? ' (passar do corte)' : ` (faltar ${m.falta} ou menos)`}">${m.emoji}</span>`).join('');
  alvo.innerHTML = `${cabecalho}
    <section class="painel rumo-principal">
      <div class="rumo-meta"><div><small>Meu curso</small><b>${escapar(nomeMetaRumo(r.meta))}</b>
        <small>Nota de corte: ${r.meta.nota_corte}${r.meta.corte_sugerido === r.meta.nota_corte ? ' (aproximada)' : ''}</small></div>
        <button class="acao discreta" onclick="editandoRumo = true; desenharRumo()">Trocar</button></div>
      ${r.valida ? `
        <div class="rumo-numeros"><div><b>${r.nota}</b><small>sua nota</small></div>
          <div class="${r.passou ? 'passou' : ''}"><b>${r.passou ? '<svg class="ic" aria-hidden="true"><use href="#i-capelo"></use></svg>' : r.falta}</b><small>${r.passou ? 'passaria hoje!' : 'pontos faltando'}</small></div>
          <div><b>${r.subida_semana > 0 ? '+' : ''}${r.subida_semana}</b><small>esta semana</small></div></div>
        <div class="barra-rumo"><i style="width:${r.pct}%"></i></div>
        <p class="pista" style="margin:6px 0 0">${textoFaltaRumo(r)} · ${r.pct}% do caminho</p>
        <button class="acao" style="margin-top:12px" onclick="compartilharRumo(this)"><svg class="ic" aria-hidden="true"><use href="#i-compartilhar"></use></svg> Postar nos stories</button>`
      : `<p style="margin:12px 0 0"><b>Falta pouco para liberar a sua nota.</b> Ela é a média das suas melhores notas
          nas 4 áreas e na redação, e precisa de pelo menos ${rumoCursos.minimo_de_notas} delas.
          Faça ${plural(r.faltam_notas, 'bloco de uma área nova', 'blocos de áreas novas')} (ou uma redação) para entrar na disputa.</p>`}
      <b style="display:block;margin-top:16px">Suas 5 notas</b>
      <div class="partes-rumo">${partes}</div>
      <p class="pista" style="margin:6px 0 0">Vale a melhor nota de cada área. Toque para treinar.</p>
      <b style="display:block;margin-top:16px">Marcos do caminho</b>
      <div class="selos" style="margin-top:6px">${marcos}</div>
      <p class="pista" style="margin:6px 0 0">Cada marco vira um emblema para usar ao lado do seu nome.</p>
    </section>
    <section class="painel">
      <div class="titulo-bloco"><b><svg class="ic" aria-hidden="true"><use href="#i-trofeu"></use></svg> Disputa</b></div>
      <p class="pista" style="margin:4px 0 10px">Quem mais subir até domingo ganha o <svg class="ic" aria-hidden="true"><use href="#i-trofeu"></use></svg>; 2º e 3º ganham o <svg class="ic" aria-hidden="true"><use href="#i-medalha"></use></svg>.
        ${r.semana.campeao ? 'Você já foi campeão da semana! ' : ''}</p>
      <div class="abas-feed" role="group" aria-label="Rankings">${ABAS_RANKING_RUMO.map(([id, n]) =>
        `<button data-filtro="${id}" aria-pressed="${rankingRumo === id}" onclick="rankingRumo = '${id}'; desenharRankingRumo()">${n}</button>`).join('')}</div>
      <p class="pista" id="minha-posicao-rumo" style="margin:10px 0 6px"></p>
      <div id="lista-ranking-rumo"><div class="vazio">Carregando…</div></div>
    </section>`;
  desenharRankingRumo();
}

function htmlEscolherRumo() {
  const m = rumo.meta || {};
  const cursos = rumoCursos.cursos;
  const atual = cursos.find(c => c.id === m.curso) || null;
  return `<section class="painel"><form onsubmit="salvarRumo(event)" class="form-rumo">
    <label>Curso que você quer
      <select name="curso" required onchange="sugerirCorteRumo(this)">
        <option value="">Escolha…</option>
        ${cursos.map(c => `<option value="${c.id}" data-corte="${c.corte}"${c.id === m.curso ? ' selected' : ''}>${escapar(c.nome)}</option>`).join('')}
      </select></label>
    <label>Universidade e campus (opcional)
      <select name="oferta" onchange="escolherOfertaRumo(this.form)" disabled><option value="">Escolha o curso primeiro</option></select></label>
    <label>Modalidade
      <select name="modalidade" onchange="escolherOfertaRumo(this.form, true)" disabled><option value="ampla">Ampla concorrência</option></select></label>
    <label>Faculdade (opcional)
      <input name="faculdade" maxlength="60" placeholder="Ex.: UFMG, USP, UFPE" value="${escapar(m.faculdade || '')}"></label>
    <label>Nota de corte
      <input name="nota_corte" type="number" min="300" max="1000" required value="${m.nota_corte || (atual ? atual.corte : '')}"></label>
    <p class="pista" style="margin:0" id="pista-corte-rumo">Escolha a universidade para usar a nota de corte real do SISU. Sem universidade, a nota é uma média aproximada das federais (ampla concorrência).</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="acao" type="submit">Salvar meta</button>
      ${rumo.meta ? `<button class="acao discreta" type="button" onclick="editandoRumo = false; desenharRumo()">Cancelar</button>
        <button class="acao discreta" type="button" onclick="tirarRumo()">Tirar meta</button>` : ''}
    </div></form></section>`;
}

function sugerirCorteRumo(sel) {
  const corte = sel.selectedOptions[0] && sel.selectedOptions[0].dataset.corte;
  if (corte) sel.form.nota_corte.value = corte;
  preencherOfertasRumo(sel.form);
}

// Notas de corte reais do SISU (o mesmo arquivo do simulador), baixadas só quando o aluno escolhe o curso.
let sisuRumo = null;
async function dadosSisuRumo() {
  if (!sisuRumo) sisuRumo = fetch('sisu/dados.json').then(r => r.json()).then(d => {
    for (const o of d.ofertas) {
      if (!o.m) continue;
      o.modalidades = o.m.map(x => x[0]); o.cortes = {}; o.antes = {};
      for (const [mod, corte, antes] of o.m) { if (corte) o.cortes[mod] = corte; if (antes) o.antes[mod] = antes; }
    }
    return d;
  }).catch(e => { sisuRumo = null; throw e; });
  return sisuRumo;
}

const NOME_CURTO_MODALIDADE = {
  ampla: 'Ampla concorrência', LI_EP: 'Escola pública', LB_EP: 'Escola pública, baixa renda',
  LI_PPI: 'Escola pública, pretos, pardos ou indígenas', LB_PPI: 'Escola pública, baixa renda, pretos, pardos ou indígenas',
  LI_PP: 'Escola pública, pretos ou pardos', LB_PP: 'Escola pública, baixa renda, pretos ou pardos',
  LI_I: 'Escola pública, indígenas', LB_I: 'Escola pública, baixa renda, indígenas',
  LI_Q: 'Escola pública, quilombolas', LB_Q: 'Escola pública, baixa renda, quilombolas',
  LI_PCD: 'Escola pública, pessoa com deficiência', LB_PCD: 'Escola pública, baixa renda, pessoa com deficiência'
};
const nomeModalidadeRumo = (d, mod) => NOME_CURTO_MODALIDADE[mod] || ((d.modalidades[mod] || mod).slice(0, 70) + ((d.modalidades[mod] || '').length > 70 ? '…' : ''));

async function preencherOfertasRumo(form) {
  const sel = form.oferta;
  sel.disabled = true; form.modalidade.disabled = true;
  if (!form.curso.value) { sel.innerHTML = '<option value="">Escolha o curso primeiro</option>'; return; }
  sel.innerHTML = '<option value="">Carregando…</option>';
  let d;
  try { d = await dadosSisuRumo(); } catch (e) { sel.innerHTML = '<option value="">Não consegui carregar agora</option>'; return; }
  const lista = d.ofertas.filter(o => o.curso === form.curso.value && Object.keys(o.cortes).length)
    .sort((a, b) => a.uf.localeCompare(b.uf) || a.ies.localeCompare(b.ies) || a.campus.localeCompare(b.campus, 'pt-BR'));
  const porUf = {};
  for (const o of lista) (porUf[o.uf] = porUf[o.uf] || []).push(o);
  sel.innerHTML = `<option value="">Nenhuma (usar a média aproximada)</option>` + Object.entries(porUf).map(([uf, os]) =>
    `<optgroup label="${escapar(uf)}">${os.map(o => `<option value="${escapar(o.id)}">${escapar(`${o.ies} – ${o.campus} (${o.turno})${o.cortes.ampla ? ` · corte ${o.cortes.ampla}` : ''}`)}</option>`).join('')}</optgroup>`).join('');
  sel.disabled = !lista.length;
}

async function escolherOfertaRumo(form, mudouModalidade) {
  const d = await dadosSisuRumo().catch(() => null);
  const o = d && d.ofertas.find(x => x.id === form.oferta.value);
  const pista = document.getElementById('pista-corte-rumo');
  if (!o) { form.modalidade.disabled = true; pista.textContent = 'Sem universidade, a nota é uma média aproximada das federais (ampla concorrência).'; return; }
  if (!mudouModalidade) {
    const mods = o.modalidades.filter(m => o.cortes[m]);
    form.modalidade.innerHTML = mods.map(m => `<option value="${escapar(m)}">${escapar(nomeModalidadeRumo(d, m))}</option>`).join('');
    form.modalidade.value = mods.includes('ampla') ? 'ampla' : mods[0];
    form.modalidade.disabled = mods.length < 2;
  }
  const mod = form.modalidade.value, corte = o.cortes[mod], antes = o.antes[mod];
  form.nota_corte.value = Math.round(corte);
  form.faculdade.value = `${o.ies} - ${o.campus} (${o.turno})`.replace(/[^\p{L}\p{N} .,'()&/-]/gu, '').slice(0, 60);
  pista.innerHTML = `Nota de corte do ${escapar(d.referencia)}: <b>${String(corte).replace('.', ',')}</b>${antes ? ` (no SISU ${d.ano_anterior}: ${String(antes).replace('.', ',')}${corte > antes ? ', subiu' : corte < antes ? ', desceu' : ''})` : ''}. Muda todo ano: use como referência, não como garantia.`;
}

async function salvarRumo(ev) {
  ev.preventDefault();
  const f = ev.target, botao = f.querySelector('button[type=submit]');
  botao.disabled = true;
  try {
    await api('/api/rumo', { method: 'PUT', body: JSON.stringify({ curso: f.curso.value, faculdade: f.faculdade.value, nota_corte: Number(f.nota_corte.value) }) });
    editandoRumo = false;
    rumo = await api('/api/rumo');
    desenharRumo();
    if (rumo.novos && rumo.novos.length) soltarConfete();
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); botao.disabled = false; }
}

async function tirarRumo() {
  if (!confirm('Tirar a sua meta de curso? Você sai dos rankings do Rumo (os emblemas ficam).')) return;
  try { await api('/api/rumo', { method: 'DELETE' }); editandoRumo = false; rumo = { meta: null }; desenharRumo(); }
  catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

async function desenharRankingRumo() {
  document.querySelectorAll('#tela-rumo .abas-feed button').forEach(b => b.setAttribute('aria-pressed', b.dataset.filtro === rankingRumo));
  const lista = document.getElementById('lista-ranking-rumo');
  if (!lista) return;
  const pos = document.getElementById('minha-posicao-rumo');
  lista.innerHTML = '<div class="vazio">Carregando…</div>';
  try {
    const d = await api(`/api/rumo/ranking?tipo=${rankingRumo}`);
    if (d.sem_escola) { pos.textContent = ''; lista.innerHTML = '<div class="vazio">Coloque a sua escola no perfil para disputar com os colegas.</div>'; return; }
    pos.textContent = d.minha ? `Você está em ${d.minha.posicao}º de ${d.total}.` : (rumo.valida ? '' : 'Libere a sua nota para entrar no ranking.');
    const medalha = p => ({ 1: '🥇', 2: '🥈', 3: '🥉' }[p] || `${p}º`);
    const valor = l => rankingRumo === 'semana' ? `<b>+${l.subida}</b>`
      : rankingRumo === 'curso' ? (l.passou ? '<b><svg class="ic" aria-hidden="true"><use href="#i-capelo"></use></svg></b>' : `<b>${l.falta}</b><small> faltam</small>`) : `<b>${l.pct}%</b>`;
    const sub = l => rankingRumo === 'curso' ? (l.faculdade ? escapar(l.faculdade) : '') : escapar(l.curso);
    lista.innerHTML = d.ranking.length ? `<div class="ranking">${d.ranking.map(l => `
      <div class="linha-ranking rumo${l.eu ? ' eu' : ''}">
        <span class="pos">${medalha(l.posicao)}</span>
        <span class="bolha-autor">${l.foto ? `<img src="${escapar(urlImagem(l.foto))}" alt="">` : escapar((l.nome || '?').charAt(0).toUpperCase())}</span>
        <span class="nome">${l.id ? `<button class="autor-link" onclick="abrirPerfil(${Number(l.id)})">${escapar(l.nome)}${l.emblema ? ` ${escapar(l.emblema)}` : ''}${l.eu ? ' (você)' : ''}</button>`
          : `<b title="Esta pessoa preferiu não mostrar as notas">${escapar(l.nome)}</b>`}${l.campeao ? ` <span title="Pódio da semana passada">${l.campeao === 1 ? '<svg class="ic" aria-hidden="true"><use href="#i-trofeu"></use></svg>' : '<svg class="ic" aria-hidden="true"><use href="#i-medalha"></use></svg>'}</span>` : ''}
          <small style="display:block">${sub(l)}</small></span>
        <span class="pontos">${valor(l)}</span>
      </div>`).join('')}</div>`
      : `<div class="vazio">${rankingRumo === 'semana' ? 'Ninguém subiu esta semana ainda. Treine e seja o primeiro!'
        : rankingRumo === 'curso' ? 'Ninguém mais escolheu esse curso ainda. Chame os amigos que querem o mesmo!' : 'Ninguém neste ranking ainda.'}</div>`;
  } catch (e) {
    lista.innerHTML = `<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  }
}

// Cartão 1080x1920 para os stories: sem nome nem foto (muitos alunos são menores).
async function desenharCartaoRumoStory(r) {
  try { await Promise.all(['700 120px Fraunces', '500 40px Fraunces', '600 40px Inter', '400 40px Inter'].map(f => document.fonts.load(f))); } catch (e) {}
  const W = 1080, H = 1920, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#0b0d0c'; g.fillRect(0, 0, W, H);
  const brilho = g.createRadialGradient(W / 2, 860, 40, W / 2, 860, 760);
  brilho.addColorStop(0, 'rgba(34,197,94,.28)'); brilho.addColorStop(1, 'rgba(34,197,94,0)');
  g.fillStyle = brilho; g.fillRect(0, 0, W, H);
  g.textAlign = 'center';
  g.fillStyle = '#f5f5f4'; g.font = '700 52px Fraunces, Georgia, serif'; g.fillText('M&M Estudos', W / 2, 322);
  const curso = r.meta.curso_nome;
  const ajustar = (texto, fonte, max) => { let t = fonte; g.font = `700 ${t}px Fraunces, Georgia, serif`; while (g.measureText(texto).width > max && t > 40) { t -= 4; g.font = `700 ${t}px Fraunces, Georgia, serif`; } };
  if (r.passou) {
    g.fillStyle = '#a8a29e'; g.font = '400 50px Inter, system-ui, sans-serif'; g.fillText('Hoje eu passaria em', W / 2, 620);
    g.fillStyle = '#ffffff'; ajustar(curso, 110, 940); g.fillText(curso, W / 2, 760);
    g.font = '260px serif'; g.fillText('🎓', W / 2, 1080);
  } else {
    g.fillStyle = '#a8a29e'; g.font = '400 50px Inter, system-ui, sans-serif'; g.fillText('Faltam', W / 2, 560);
    g.fillStyle = '#ffffff'; g.font = '700 330px Fraunces, Georgia, serif'; g.fillText(String(r.falta), W / 2, 880);
    g.fillStyle = '#a8a29e'; g.font = '400 50px Inter, system-ui, sans-serif'; g.fillText('pontos para', W / 2, 970);
    g.fillStyle = '#ffffff'; ajustar(curso, 96, 940); g.fillText(curso, W / 2, 1090);
  }
  const bx = 170, by = 1170, bw = W - 340, bh = 28;
  g.fillStyle = '#292524'; g.fillRect(bx, by, bw, bh);
  g.fillStyle = '#22c55e'; g.fillRect(bx, by, bw * Math.min(1, r.pct / 100), bh);
  g.fillStyle = '#d6d3d1'; g.font = '400 40px Inter, system-ui, sans-serif'; g.fillText(`${r.pct}% do caminho`, W / 2, by + 90);
  g.fillStyle = '#86efac'; g.font = '500 70px Fraunces, Georgia, serif'; g.fillText('E você, quer qual curso?', W / 2, 1450);
  g.fillStyle = '#22c55e'; g.font = '600 60px Inter, system-ui, sans-serif'; g.fillText('mmestudos.com.br', W / 2, 1600);
  return await new Promise(ok => c.toBlob(ok, 'image/png'));
}

async function compartilharRumo(botao) {
  const r = rumo;
  if (!r || !r.valida) return;
  if (botao) botao.disabled = true;
  try {
    const link = `${location.origin}${location.pathname}?origem=story&convite=${usuarioLogado.id}`;
    const texto = r.passou ? `Hoje eu passaria em ${r.meta.curso_nome}! E você, quer qual curso? ${link}`
      : `Faltam ${r.falta} pontos para eu passar em ${r.meta.curso_nome}. E você, quer qual curso? ${link}`;
    const blob = await desenharCartaoRumoStory(r);
    const arquivo = new File([blob], 'meu-rumo.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [arquivo] })) {
      try { await navigator.share({ files: [arquivo], text: texto }); return; }
      catch (e) { if (e.name === 'AbortError') return; }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'meu-rumo.png';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    try { await navigator.clipboard.writeText(texto); avisoSim('Imagem salva e texto com o link copiado. É só postar!'); }
    catch (e) { avisoSim('Imagem salva. Poste com o link mmestudos.com.br'); }
  } finally { if (botao) botao.disabled = false; }
}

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

const COMPETENCIAS = [
  { nome: 'Norma culta', resumo: 'Escrita formal: gramática, ortografia, acentuação, pontuação e escolha de palavras.',
    niveis: ['Desconhece a escrita formal.', 'Desvios graves e variados, o tempo todo.', 'Muitos desvios: domínio insuficiente.', 'Alguns desvios: domínio mediano.', 'Poucos desvios: bom domínio.', 'Desvios só como exceção, sem repetir: excelente.'] },
  { nome: 'Tema e repertório', resumo: 'Entende a proposta, desenvolve o tema num texto dissertativo-argumentativo e traz repertório de outras áreas.',
    niveis: ['Fuga ao tema ou não é dissertativo-argumentativo.', 'Tangencia o tema ou mistura outros tipos de texto.', 'Copia os textos motivadores; repertório fraco.', 'Argumentação previsível; repertório pertinente mas pouco usado.', 'Argumentação consistente; repertório pertinente e bem usado.', 'Argumentação consistente e repertório produtivo; excelente domínio do tipo de texto.'] },
  { nome: 'Argumentação', resumo: 'Seleciona, organiza e relaciona argumentos em defesa de um ponto de vista (o projeto de texto).',
    niveis: ['Sem relação com o tema e sem ponto de vista.', 'Pouco relacionado ao tema ou incoerente.', 'Desorganizado ou contraditório, preso aos textos motivadores.', 'Relacionado ao tema, mas pouco organizado.', 'Organizado, com indícios de autoria.', 'Consistente e organizado, com autoria clara.'] },
  { nome: 'Coesão', resumo: 'Liga frases e parágrafos com conectivos e retomadas bem usados.',
    niveis: ['Não articula as partes do texto.', 'Articulação precária.', 'Articulação insuficiente, com muitas inadequações.', 'Articulação mediana, com algumas inadequações.', 'Boa articulação, poucas inadequações e conectivos variados.', 'Articulação excelente, com recursos coesivos variados.'] },
  { nome: 'Proposta de intervenção', resumo: 'Solução que respeita os direitos humanos, com agente, ação, modo, finalidade e detalhamento.',
    niveis: ['Sem proposta, fora do tema ou desrespeita os direitos humanos.', 'Proposta vaga ou precária (1 elemento).', 'Proposta insuficiente (2 elementos).', 'Proposta mediana (3 elementos).', 'Proposta bem elaborada (4 elementos).', 'Proposta muito bem elaborada e detalhada (os 5 elementos).'] }
];
const NIVEIS_REDACAO = [0, 40, 80, 120, 160, 200];
const MOTIVOS_ANULAR = {
  fuga_ao_tema: 'Fuga total ao tema', nao_dissertativo: 'Não é dissertativo-argumentativo', ate_7_linhas: 'Até 7 linhas',
  copia: 'Cópia dos textos motivadores ou de outro texto', improprios: 'Ofensas, desenhos ou partes sem relação com o texto'
};
const SITUACAO_REDACAO = {
  aguardando: ['<svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg> Na fila', 'Esperando 2 correções da comunidade.'],
  parcial: ['<svg class="ic" aria-hidden="true"><use href="#i-relogio"></use></svg> 1 de 2 correções', 'Esta é uma prévia: a nota final sai com a segunda correção.'],
  discrepante: ['<svg class="ic" aria-hidden="true"><use href="#i-balanca"></use></svg> Indo para a 3ª correção', 'As duas correções ficaram muito diferentes. Como no ENEM, uma terceira pessoa corrige e a nota final é a média dela com a mais próxima.'],
  corrigida: ['<svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg> Corrigida', 'Nota final: média das correções, como no ENEM.']
};
let telaRedacoes = { modo: 'menu' };
let correcaoAtual = null;

const alvoRedacao = () => document.getElementById('conteudo-redacao');
const redacaoNaTela = () => !document.getElementById('tela-redacao').classList.contains('escondido');
function abrirRedacoes(modo = 'menu', extra = {}) { telaRedacoes = { modo, ...extra }; irPara('redacao'); }
function abrirRedacao(id) { abrirRedacoes('ver', { id }); }

function desenharRedacoes() {
  const modo = telaRedacoes.modo;
  if (modo === 'menu') return desenharMenuRedacao();
  if (modo === 'temas') return desenharTemasRedacao();
  if (modo === 'treinar') return desenharTemasParaTreinar();
  if (!usuarioLogado) { alvoRedacao().innerHTML = voltarRedacoes() + htmlConvite('Crie sua conta para mandar sua redação para correção e ganhar XP corrigindo as dos outros.'); return; }
  if (modo === 'escrever') return desenharEscreverRedacao();
  if (modo === 'ver') return desenharRedacaoCorrigida(telaRedacoes.id);
  if (modo === 'formas') return desenharFormasDeCorrecao();
  if (modo === 'corrigir') return desenharCorrecao();
  if (modo === 'professor') return desenharFilaDoProfessor();
  return desenharEstatisticasRedacao();
}

const voltarRedacoes = () => `<button class="link-bloco" onclick="abrirRedacoes()">← Redação</button>`;

const ICONES_REDACAO = {
  temas: '<path d="M14.5 4.5l5 5L9 20H4v-5z"/><path d="M12.5 6.5l5 5"/>',
  correcao: '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.2 2.4 2.4 4.8-5"/>',
  estatisticas: '<path d="M4 19.5h16"/><path d="M5.5 15.5l4-4.5 3.5 3 5.5-6.5"/><path d="M15 7.5h3.5V11"/>',
  minhas: '<path d="M6.5 3.5h7l4 4v13h-11z"/><path d="M13.5 3.5v4h4"/><path d="M9 12.5h6M9 16h4"/>',
  comunidade: '<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19c.8-3 2.9-4.7 5.5-4.7s4.7 1.7 5.5 4.7"/><circle cx="16.5" cy="9.5" r="2.4"/><path d="M15.5 14.6c2.3-.2 4.1 1.3 4.8 4.4"/>',
  professores: '<path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4.2c1.4 1.3 3.3 2 5.5 2s4.1-.7 5.5-2v-4.2"/><path d="M21.5 9.5v5"/>',
  ia: '<path d="M12 3.5l1.8 4.7 4.7 1.8-4.7 1.8L12 16.5l-1.8-4.7L5.5 10l4.7-1.8z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>'
};
const iconeRedacao = nome => `<span class="icone-redacao">${icone(ICONES_REDACAO[nome])}</span>`;

function desenharMenuRedacao() {
  const quadrado = (modo, icone, nome, sobre) => `<button class="quadrado-redacao" onclick="abrirRedacoes('${modo}')">
      ${iconeRedacao(icone)}<b>${nome}</b><small>${sobre}</small></button>`;
  alvoRedacao().innerHTML = `<div class="menu-redacao">
      ${quadrado('temas', 'temas', 'Anos anteriores', 'Escreva sobre os temas do ENEM')}
      ${quadrado('formas', 'correcao', 'Correção', 'Comunidade, professores ou IA')}
      ${quadrado('treinar', 'estatisticas', 'Estatísticas', 'O que tem mais chance de cair, pela matemática')}
      ${quadrado('estatisticas', 'minhas', 'Minhas redações', 'Suas notas e correções')}
    </div>`;
}

function desenharTemasRedacao() {
  const anos = Object.keys(TEMAS_REDACAO).sort((a, b) => b - a);
  alvoRedacao().innerHTML = `${voltarRedacoes()}
    <section class="opcao-redacao" style="margin-top:12px">
      <h2>${iconeRedacao('temas')} Temas do ENEM</h2>
      <p>Escolha um ano e escreva. A nota vai de 0 a 1000, como no ENEM: é a soma das 5 competências (a redação não usa TRI).</p>
      <div class="lista-temas">${anos.map(a => `<button class="tema-ano" onclick="escreverTemaDoAno('${a}')">
        <span class="ano">${a}</span><span>${escapar(TEMAS_REDACAO[a])}</span></button>`).join('')}</div>
    </section>`;
}

async function desenharTemasParaTreinar() {
  const alvo = alvoRedacao();
  alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">Carregando…</div>`;
  let d;
  try { d = await api('/api/redacoes/estatisticas'); } catch (e) { alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return; }
  if (!redacaoNaTela() || telaRedacoes.modo !== 'treinar') return;
  const maior = d.ranking[0].chance;
  const nasNoticias = d.noticias ? Object.fromEntries(d.noticias.eixos.map(n => [n.eixo, n])) : {};
  alvo.innerHTML = `${voltarRedacoes()}
    <section class="opcao-redacao" style="margin-top:12px">
      <h2>${iconeRedacao('estatisticas')} O que treinar para o ENEM ${d.alvo}</h2>
      <p>Classificamos os ${d.ate - d.desde + 1} temas do ENEM (${d.desde} a ${d.ate}) em 8 eixos e calculamos a chance de cada eixo cair.
        Não dá para adivinhar o tema: serve para escolher o que treinar primeiro.</p>
      <div class="ranking-eixos">${d.ranking.map((r, i) => `<div class="eixo">
          <div class="topo-eixo"><b>${i + 1}. ${escapar(r.nome)}</b><span>${r.chance}%</span></div>
          <i><em style="width:${Math.round(r.chance / maior * 100)}%"></em></i>
          <small>Caiu ${plural(r.vezes, 'vez', 'vezes')} · última em ${r.ultima}</small>
          ${i < 3 ? `<small>Para treinar: ${r.assuntos.map(escapar).join(' · ')}</small>` : ''}
          ${nasNoticias[r.eixo] && nasNoticias[r.eixo].exemplo ? `<small>Nas notícias: ${nasNoticias[r.eixo].parte}% · <a href="${escapar(nasNoticias[r.eixo].exemplo.link)}" target="_blank" rel="noopener">${escapar(nasNoticias[r.eixo].exemplo.titulo)}</a></small>` : ''}
        </div>`).join('')}</div>
      <p class="aviso-redacao"><b>Dá para confiar?</b> Testamos a conta nos últimos ${d.teste.total} anos, usando só os temas anteriores a cada um:
        o eixo que caiu ficou entre os 3 primeiros em <b>${d.teste.top3} de ${d.teste.total}</b> (chutando, seriam uns ${d.teste.ao_acaso}).
        Ou seja: ajuda um pouco, mas o ENEM surpreende. Treine vários eixos.</p>
      <details class="resolucao" style="margin-top:12px"><summary>Ver todos os temas e eixos</summary>
        <div class="lista-historico">${d.historico.map(h => `<div><b>${h.ano}</b><span>${escapar(h.tema)}<small>${escapar(h.eixo)}</small></span></div>`).join('')}</div>
      </details>
      ${d.noticias ? `<p class="pista" style="margin-top:10px">"Nas notícias" é a parte de cada eixo em ${d.noticias.total} notícias da Agência Brasil
        (a agência do governo federal) nos últimos ${d.noticias.dias} dias, lidas sozinhas pelo site. É um sinal a mais e não entra na conta das chances.</p>` : ''}
      <p class="pista" style="margin-top:10px">Como é a conta: ${escapar(d.teste.como)}. Os assuntos "para treinar" são sugestões da equipe, não estatística.</p>
    </section>`;
}

async function desenharFormasDeCorrecao() {
  const alvo = alvoRedacao();
  alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">Carregando…</div>`;
  let d;
  try { d = await api('/api/redacoes/painel'); } catch (e) { alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return; }
  if (!redacaoNaTela() || telaRedacoes.modo !== 'formas') return;
  alvo.innerHTML = `${voltarRedacoes()}
    <div class="formas-correcao">
      <section class="opcao-redacao">
        <h2>${iconeRedacao('comunidade')} Pela comunidade</h2>
        <p>Duas pessoas corrigem a sua redação nas 5 competências, sem saber quem escreveu. Cada correção que você faz libera mais um envio seu (+15 XP).</p>
        ${d.pode_enviar ? '' : `<p class="aviso-redacao">${escapar(d.motivo)}</p>`}
        <div class="botoes-forma">
          <button class="acao" onclick="abrirRedacoes('temas')">Mandar uma redação</button>
          ${d.na_fila ? `<button class="acao secundaria" onclick="comecarCorrecao()">Corrigir as dos outros (${d.na_fila})</button>`
            : '<small class="pista" style="margin:0">Nenhuma redação esperando correção agora.</small>'}
        </div>
      </section>
      <section class="opcao-redacao">
        <h2>${iconeRedacao('professores')} Por professores ${usuarioLogado.professor ? '' : '<span class="selo-breve">Em breve</span>'}</h2>
        <p>${usuarioLogado.professor ? 'Você é professor: veja as redações dos alunos da sua escola. A sua correção fecha a nota e leva o selo de professor.'
          : 'Professores parceiros corrigindo com comentários.'}</p>
        ${usuarioLogado.professor ? `<div class="botoes-forma"><button class="acao" onclick="abrirRedacoes('professor')">Fila da minha escola</button></div>` : ''}
      </section>
      <section class="opcao-redacao">
        <h2>${iconeRedacao('ia')} Por IA ${iaRedacaoLigada ? '' : '<span class="selo-breve">Em breve</span>'}</h2>
        <p>${iaRedacaoLigada ? 'Automática: toda redação que você manda recebe uma correção da IA nas 5 competências em cerca de 1 minuto (até 3 por dia). É uma estimativa para treinar, não a nota oficial.'
          : 'Uma primeira leitura na hora, com dicas por competência.'}</p>
        ${iaRedacaoLigada ? `<div class="botoes-forma"><button class="acao" onclick="abrirRedacoes('temas')">Escrever e corrigir com IA</button></div>` : ''}
      </section>
    </div>`;
}

async function desenharEstatisticasRedacao() {
  const alvo = alvoRedacao();
  alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">Carregando…</div>`;
  let d;
  try { d = await api('/api/redacoes/painel'); } catch (e) { alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return; }
  if (!redacaoNaTela() || telaRedacoes.modo !== 'estatisticas') return;
  const notas = d.minhas.filter(r => r.situacao === 'corrigida' && r.nota !== null).map(r => r.nota);
  const numero = (valor, nome) => `<div class="numero-redacao"><b>${valor}</b><small>${nome}</small></div>`;
  alvo.innerHTML = `${voltarRedacoes()}
    <h2 class="titulo-redacao">${iconeRedacao('minhas')} Minhas redações</h2>
    <div class="numeros-redacao">
      ${numero(d.minhas.length, d.minhas.length === 1 ? 'redação enviada' : 'redações enviadas')}
      ${numero(notas.length ? Math.max(...notas) : '—', 'melhor nota')}
      ${numero(notas.length ? Math.round(notas.reduce((t, n) => t + n, 0) / notas.length) : '—', 'nota média')}
      ${numero(d.correcoes || 0, d.correcoes === 1 ? 'correção feita' : 'correções feitas')}
    </div>
    ${d.uteis ? `<p class="pista" style="margin:0 0 14px">${plural(d.uteis, 'correção sua foi marcada', 'correções suas foram marcadas')} como útil.</p>` : ''}
    <div class="rotulo-galeria">Histórico</div>
    ${d.minhas.length ? `<div class="lista-redacoes">${d.minhas.map(r => `<button class="cartao-redacao" onclick="abrirRedacao(${r.id})">
        <span class="nota-redacao${r.situacao === 'corrigida' ? '' : ' previa'}">${r.nota === null ? '—' : r.nota}<small>${r.situacao === 'corrigida' ? 'nota' : r.nota === null ? '' : 'prévia'}</small></span>
        <span><b>${escapar(r.tema)}</b><small>${SITUACAO_REDACAO[r.situacao][0]} · ${new Date(r.created_at).toLocaleDateString('pt-BR')}${r.oculto ? ' · escondida por denúncias' : ''}</small></span>
      </button>`).join('')}</div>`
      : '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-caneta"></use></svg></span>Você ainda não mandou nenhuma redação. Dica: a do simulado também pode ir para correção.</div>'}`;
}

function escreverTemaDoAno(ano) {
  abrirRedacoes('escrever', { tema: TEMAS_REDACAO[ano] });
}

function desenharEscreverRedacao() {
  const alvo = alvoRedacao();
  const anos = Object.keys(TEMAS_REDACAO).sort((a, b) => b - a);
  const escolhido = telaRedacoes.tema || TEMAS_REDACAO[anos[0]];
  alvo.innerHTML = `${voltarRedacoes()}
    <form class="painel escrever-redacao" onsubmit="enviarRedacao(event)" style="margin-top:12px">
      <div class="rotulo-modal" style="margin-top:0">Tema</div>
      <select class="entrada-modal" id="tema-redacao" onchange="document.getElementById('outro-tema').classList.toggle('escondido', this.value !== 'outro');
        document.getElementById('proposta-escrever').innerHTML = htmlPropostaDoTema(this.value)">
        ${anos.map(a => `<option value="${escapar(TEMAS_REDACAO[a])}"${TEMAS_REDACAO[a] === escolhido ? ' selected' : ''}>ENEM ${a}: ${escapar(TEMAS_REDACAO[a])}</option>`).join('')}
        <option value="outro">Outro tema (escrever)</option>
      </select>
      <input class="entrada-modal escondido" id="outro-tema" maxlength="200" placeholder="Escreva o tema da sua redação" style="margin-top:8px">
      <div id="proposta-escrever">${htmlPropostaDoTema(escolhido)}</div>
      <div class="rotulo-modal">Sua redação <span class="pista" id="linhas-redacao" style="margin:0 0 0 8px;text-transform:none;letter-spacing:0">0 linhas</span></div>
      <textarea class="folha-redacao" id="texto-redacao" maxlength="5000" placeholder="Escreva aqui, com título opcional na primeira linha. No ENEM são de 7 a 30 linhas."
        oninput="document.getElementById('linhas-redacao').textContent = plural(contarLinhas(this.value), 'linha', 'linhas') + ' (aprox.)'"></textarea>
      <p class="pista">Os colegas que corrigem não veem o seu nome; só o professor da sua escola, se houver, vê. Você vê o nome de quem corrigiu e pode marcar as correções que ajudaram.</p>
      <div style="display:flex;justify-content:flex-end;margin-top:12px"><button class="acao" style="margin:0" id="botao-enviar-redacao">Mandar para correção</button></div>
    </form>`;
}

async function enviarRedacao(evento, dados) {
  if (evento) evento.preventDefault();
  if (!dados) {
    const escolha = document.getElementById('tema-redacao').value;
    dados = { tema: escolha === 'outro' ? document.getElementById('outro-tema').value : escolha, texto: document.getElementById('texto-redacao').value, origem: 'livre' };
  }
  const botao = document.getElementById('botao-enviar-redacao');
  if (botao) botao.disabled = true;
  try {
    const d = await postar('/api/redacoes', dados);
    mostrarXp(d.ia === 'corrigindo' ? 'Redação enviada! A IA já está corrigindo.' : 'Redação na fila! Você recebe um aviso a cada correção.');
    if (d.ia === 'limite') avisoSim('Você já usou as correções por IA de hoje. A comunidade corrige esta, e amanhã tem mais IA!');
    abrirRedacao(d.id);
    oferecerAvisos('Quando sua redação for corrigida, você fica sabendo.');
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
    if (botao) botao.disabled = false;
  }
}

function enviarRedacaoDoSimulado() {
  if (!usuarioLogado) return abrirConta('entrar');
  enviarRedacao(null, { tema: sim.redacao.tema, texto: sim.redacao.texto, origem: 'simulado' });
}

let relogioIa = null;
async function desenharRedacaoCorrigida(id, silencioso) {
  clearTimeout(relogioIa);
  const alvo = alvoRedacao();
  if (!silencioso) alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">Carregando…</div>`;
  let d;
  try { d = await api(`/api/redacoes/${id}`); } catch (e) { if (!silencioso) alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return; }
  if (!redacaoNaTela() || telaRedacoes.modo !== 'ver' || telaRedacoes.id !== id) return;
  if (d.ia && d.ia.status === 'corrigindo') relogioIa = setTimeout(() => desenharRedacaoCorrigida(id, true), 5000);
  const { redacao: r, resultado: res } = d;
  const [rotulo, explicacao] = res.professor ? ['<svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg> Corrigida por professor', 'Nota final: a correção de um professor da sua escola.'] : SITUACAO_REDACAO[res.situacao];
  alvo.innerHTML = `${voltarRedacoes()}
    ${htmlCorrecaoIa(d, r)}
    <div class="redacao-aberta">
      <section class="painel resultado-redacao">
        <div class="topo-resultado"><span class="nota-grande">${res.nota === null ? '—' : res.nota}</span>
          <div><b>${rotulo}</b><small>${explicacao}</small></div></div>
        ${res.competencias ? `<div class="barras-competencias">${COMPETENCIAS.map((c, i) => `
          <div class="barra-competencia"><span>C${i + 1} · ${c.nome}</span><b>${Math.round(res.competencias[i])}</b>
            <i><em style="width:${res.competencias[i] / 2}%"></em></i></div>`).join('')}</div>` : ''}
      </section>
      <section class="painel">
        <small class="pista" style="display:block;margin:0 0 4px">${new Date(r.created_at).toLocaleDateString('pt-BR')}${r.origem === 'simulado' ? ' · do simulado' : ''}</small>
        <b class="tema-redacao">${escapar(r.tema)}</b>
        ${htmlPropostaDoTema(r.tema)}
        <div class="texto-redacao">${escapar(r.texto)}</div>
        ${r.minha ? `<button class="acao discreta pequena" style="margin:12px 0 0" onclick="apagarRedacao(${r.id})">Apagar redação</button>` : ''}
      </section>
    </div>
    <div class="rotulo-galeria" style="margin-top:22px">${d.correcoes.length ? plural(d.correcoes.length, 'correção', 'correções') : 'Nenhuma correção ainda'}</div>
    ${d.correcoes.map((c, n) => htmlCorrecao(c, n, r.minha, !res.professor && res.situacao === 'corrigida' && d.correcoes.filter(x => !x.oculto).length === 3
      && !c.oculto && !res.usadas.includes(d.correcoes.filter(x => !x.oculto).indexOf(c)))).join('')}`;
}

function htmlCorrecaoIa(d, r) {
  const ia = d.ia;
  const cabeca = `<div class="titulo-bloco"><b>${iconeRedacao('ia')} Correção da IA</b></div>`;
  if (!ia) {
    return d.ia_ligada && r.minha ? `<section class="painel correcao-ia">${cabeca}
      <p class="pista">Esta redação ainda não foi corrigida pela IA.</p>
      <button class="acao" onclick="pedirCorrecaoIa(${r.id})">Corrigir com IA</button></section>` : '';
  }
  if (ia.status === 'corrigindo') {
    return `<section class="painel correcao-ia">${cabeca}<p class="ia-carregando"><span class="ponto-vivo"></span>A IA está lendo sua redação… leva cerca de 1 minuto.</p></section>`;
  }
  if (ia.status !== 'pronta') {
    return `<section class="painel correcao-ia">${cabeca}<p class="pista">Não deu certo desta vez.</p>
      ${r.minha ? `<button class="acao secundaria" onclick="pedirCorrecaoIa(${r.id})">Tentar de novo</button>` : ''}</section>`;
  }
  return `<section class="painel correcao-ia">${cabeca}
    <div class="topo-resultado"><span class="nota-grande">${ia.total}</span>
      <div><b>Nota estimada pela IA</b><small>Serve para treinar: a IA pode errar, e a nota oficial só a banca do ENEM dá.</small></div></div>
    ${ia.anulada ? `<p class="aviso-redacao">Nota zero: ${escapar(ia.anulada)}.</p>` : `<div class="notas-correcao">${COMPETENCIAS.map((comp, i) => `
      <div><span>C${i + 1} · ${comp.nome}</span><b>${ia.notas[i]}</b>
        ${ia.comentarios[i] ? `<p>${escapar(ia.comentarios[i])}</p>` : ''}</div>`).join('')}</div>`}
    ${ia.geral ? `<div class="geral-correcao"><b>Comentário geral</b><p>${escapar(ia.geral)}</p></div>` : ''}
  </section>`;
}

async function pedirCorrecaoIa(id) {
  try { await postar(`/api/redacoes/${id}/ia`); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  desenharRedacaoCorrigida(id, true);
}

function htmlCorrecao(c, n, minha, foraDaMedia) {
  return `<article class="painel correcao${c.oculto ? ' oculta' : ''}">
    <div class="topo-correcao">${bolha(c.corretor)}
      <div><button class="autor-link" style="font-weight:700" onclick="abrirPerfil(${c.corretor.id})">${escapar(c.corretor.nome)}</button>
        ${c.professor ? '<span class="selo-equipe">professor</span>' : c.corretor.equipe ? '<span class="selo-equipe">equipe</span>' : ''}
        <small>${n + 1}ª correção · ${tempoAtras(c.created_at)} · corrigiu ${plural(c.corretor.corrigidas, 'redação', 'redações')}</small>
        ${foraDaMedia ? '<small class="fora-da-media">Ficou longe das outras e não entrou na nota final, como no ENEM.</small>' : ''}</div>
      <span class="total-correcao">${c.total}</span></div>
    ${c.anulada ? `<p class="aviso-redacao">Nota zero: ${escapar(MOTIVOS_ANULAR[c.anulada] || c.anulada)}.</p>` : `<div class="notas-correcao">${COMPETENCIAS.map((comp, i) => `
      <div><span>C${i + 1} · ${comp.nome}</span><b>${c.notas[i]}</b>
        <small>${escapar(comp.niveis[NIVEIS_REDACAO.indexOf(c.notas[i])] || '')}</small>
        ${c.comentarios[i] ? `<p>${escapar(c.comentarios[i])}</p>` : ''}</div>`).join('')}</div>`}
    ${c.geral ? `<div class="geral-correcao"><b>Comentário geral</b><p>${escapar(c.geral)}</p></div>` : ''}
    ${minha ? `<div class="acoes-resposta">
      <button class="${c.util ? 'ligado' : ''}" onclick="correcaoUtil(${c.id})"><svg class="ic" aria-hidden="true"><use href="#i-joinha"></use></svg> ${c.util ? 'Me ajudou' : 'Esta correção me ajudou'}</button>
      ${c.oculto ? '' : `<button class="leve" onclick="denunciarCorrecao(${c.id})">Denunciar correção</button>`}</div>` : ''}
  </article>`;
}

async function correcaoUtil(id) {
  try { const d = await postar(`/api/redacoes/correcoes/${id}/util`); if (d.util) mostrarXp('Valeu! Quem corrigiu ganhou +5 XP.'); }
  catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  desenharRedacaoCorrigida(telaRedacoes.id);
}

async function denunciarCorrecao(id) {
  if (!await confirmar('Denunciar esta correção (ofensiva ou sem sentido)? Ela sai da sua redação na hora, a equipe revisa e a redação volta para a fila.', { sim: 'Denunciar', perigo: true })) return;
  try { avisoSim((await postar(`/api/redacoes/correcao/${id}/denunciar`)).message); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  desenharRedacaoCorrigida(telaRedacoes.id);
}

async function apagarRedacao(id) {
  if (!await confirmar('Apagar esta redação e as correções dela?', { sim: 'Apagar', perigo: true })) return;
  try { await api(`/api/redacoes/${id}`, { method: 'DELETE' }); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  telaRedacoes = { modo: 'estatisticas' };
  desenharRedacoes();
}

async function comecarCorrecao(pulados = []) {
  telaRedacoes = { modo: 'corrigir' };
  const alvo = alvoRedacao();
  alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">Buscando uma redação…</div>`;
  let d;
  try { d = await api(`/api/redacoes/fila${pulados.length ? '?pular=' + pulados.join(',') : ''}`); }
  catch (e) { alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return; }
  if (!redacaoNaTela() || telaRedacoes.modo !== 'corrigir') return;
  correcaoAtual = d.redacao ? { redacao: d.redacao, notas: [null, null, null, null, null], comentarios: ['', '', '', '', ''], anulada: null, pulados, restam: d.na_fila, prova: d.prova || null } : null;
  desenharCorrecao();
}

function desenharCorrecao() {
  const alvo = alvoRedacao();
  const c = correcaoAtual;
  if (!c) {
    alvo.innerHTML = `${voltarRedacoes()}<div class="vazio"><span class="cara">🎉</span>Não tem mais redação esperando correção agora. Obrigado por ajudar!</div>`;
    return;
  }
  alvo.innerHTML = `${voltarRedacoes()}
    <div class="corrigindo">
      <section class="painel">
        ${c.prova ? `<div class="aviso-prova"><b>Prova de corretor · ${c.prova.etapa} de ${c.prova.de}</b>
          Antes de corrigir a redação dos colegas, corrija ${c.prova.de} redações que já têm nota fechada pela comunidade.
          Passa quem chegar perto da nota (até 100 pontos no total e 80 em cada competência). Aqui não precisa escrever comentários.</div>`
          : c.professor ? `<div class="aviso-prova"><b>Revisão do professor · ${escapar(c.redacao.aluno || '')}</b>${c.professor.origem
              ? `As notas já vêm marcadas com ${c.professor.origem === 'ia' ? 'a estimativa da IA' : 'a média da comunidade'}. Ajuste só o que discordar: a sua correção fecha a nota.`
              : 'Ninguém corrigiu esta ainda. A sua correção fecha a nota.'}</div>`
          : `<small class="pista" style="display:block;margin:0 0 4px">Correção às cegas · ${plural(c.restam, 'redação na fila', 'redações na fila')}</small>`}
        <b class="tema-redacao">${escapar(c.redacao.tema)}</b>
        ${htmlPropostaDoTema(c.redacao.tema)}
        <div class="texto-redacao">${escapar(c.redacao.texto)}</div>
        <p class="pista">${plural(contarLinhas(c.redacao.texto), 'linha', 'linhas')} (aprox.)</p>
      </section>
      <form class="painel ficha-correcao" onsubmit="enviarCorrecao(event)">
        <div class="titulo-bloco"><b>Sua correção</b><span class="total-ficha" id="total-ficha">—</span></div>
        <label class="anular"><input type="checkbox" id="anular" ${c.anulada ? 'checked' : ''} onchange="correcaoAtual.anulada = this.checked ? 'fuga_ao_tema' : null; desenharCorrecao()"> Nota zero (anular a redação)</label>
        ${c.anulada ? `<select class="entrada-modal" onchange="correcaoAtual.anulada = this.value">${Object.entries(MOTIVOS_ANULAR).map(([k, v]) =>
          `<option value="${k}" ${c.anulada === k ? 'selected' : ''}>${v}</option>`).join('')}</select>`
          : COMPETENCIAS.map((comp, i) => `<div class="competencia">
            <div class="nome-competencia"><b>C${i + 1} · ${comp.nome}</b><small>${comp.resumo}</small></div>
            <div class="niveis" role="group" aria-label="Nota da competência ${i + 1}">${NIVEIS_REDACAO.map(n =>
              `<button type="button" aria-pressed="${c.notas[i] === n}" onclick="darNota(${i}, ${n})">${n}</button>`).join('')}</div>
            <small class="descricao-nivel" id="descricao-${i}">${c.notas[i] === null ? 'Escolha a nota.' : comp.niveis[NIVEIS_REDACAO.indexOf(c.notas[i])]}</small>
            ${c.professor ? `${c.professor.comunidade.length ? `<small class="pista" style="display:block;margin:6px 0 0">Comunidade: ${c.professor.comunidade.map(x => x.notas[i]).join(' e ')}</small>` : ''}
              <div class="prontos">${COMENTARIOS_PRONTOS[i].map((t, k) => `<button type="button" onclick="comentarioPronto(${i}, ${k})">${t}</button>`).join('')}</div>` : ''}
            ${c.prova ? '' : `<textarea class="caixa-texto comentario-competencia" maxlength="600" placeholder="O que melhorar aqui? (opcional)"
              oninput="correcaoAtual.comentarios[${i}] = this.value">${escapar(c.comentarios[i])}</textarea>`}
          </div>`).join('')}
        ${c.prova ? '' : `<div class="rotulo-modal">Comentário geral${c.professor ? ' (opcional)' : ''}</div>
        <textarea class="caixa-texto" id="geral-correcao" maxlength="2000" ${c.professor ? '' : 'required'} oninput="correcaoAtual.geral = this.value"
          placeholder="O que ficou bom, o que mais pesou na nota e uma dica principal para a próxima. Seja gentil e específico.">${escapar(c.geral || '')}</textarea>`}
        <div class="botoes-ficha">
          ${c.prova ? '' : c.professor ? `<button type="button" class="acao discreta" onclick="abrirRedacoes('professor')">Voltar à fila</button>`
            : `<button type="button" class="acao discreta" onclick="comecarCorrecao([...correcaoAtual.pulados, correcaoAtual.redacao.id])">Pular esta</button>`}
          <button class="acao" id="botao-correcao">${c.prova ? 'Conferir minhas notas' : c.professor ? 'Enviar correção' : 'Enviar correção · +15 XP'}</button>
        </div>
        <button type="button" class="link-bloco" style="margin-top:10px" onclick="denunciarRedacao(${c.redacao.id})">Denunciar redação (ofensiva ou que não é redação)</button>
      </form>
    </div>`;
  atualizarTotalFicha();
}

function darNota(i, nota) {
  correcaoAtual.notas[i] = nota;
  document.querySelectorAll('.competencia')[i].querySelectorAll('.niveis button').forEach(b => b.setAttribute('aria-pressed', Number(b.textContent) === nota));
  document.getElementById('descricao-' + i).textContent = COMPETENCIAS[i].niveis[NIVEIS_REDACAO.indexOf(nota)];
  atualizarTotalFicha();
}

function atualizarTotalFicha() {
  const c = correcaoAtual;
  const el = document.getElementById('total-ficha');
  if (!el) return;
  el.textContent = c.anulada ? '0' : c.notas.every(n => n !== null) ? String(c.notas.reduce((t, n) => t + n, 0)) : `${c.notas.filter(n => n !== null).length}/5`;
}

async function enviarCorrecao(evento) {
  evento.preventDefault();
  const c = correcaoAtual;
  if (!c.anulada && c.notas.some(n => n === null)) return avisoSim('Dê uma nota em cada uma das 5 competências.');
  if (c.prova) return enviarProva(c);
  if (c.professor) return enviarCorrecaoDoProfessor(c);
  const botao = document.getElementById('botao-correcao');
  botao.disabled = true;
  try {
    const d = await postar(`/api/redacoes/${c.redacao.id}/correcoes`, {
      notas: c.anulada ? [0, 0, 0, 0, 0] : c.notas, comentarios: c.comentarios, anulada: c.anulada,
      geral: document.getElementById('geral-correcao').value
    });
    mostrarXp(`Correção enviada! +${d.xp} XP`);
    atualizarMeuProgresso();
    comecarCorrecao(c.pulados);
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
    botao.disabled = false;
  }
}

const COMENTARIOS_PRONTOS = [
  ['Revise a acentuação.', 'Atenção às vírgulas.', 'Cuidado com a concordância.', 'Evite marcas de oralidade.'],
  ['Faltou repertório de outras áreas.', 'Ligue o repertório ao tema.', 'Não copie os textos motivadores.'],
  ['Deixe a tese clara na introdução.', 'Aprofunde os argumentos.', 'Organize melhor a ordem das ideias.'],
  ['Use conectivos entre os parágrafos.', 'Varie os conectivos.', 'Evite repetir as mesmas palavras.'],
  ['A proposta precisa de agente, ação, meio, finalidade e detalhamento.', 'Faltou detalhar a proposta.', 'Ligue a proposta aos problemas discutidos.']
];
function comentarioPronto(i, k) {
  const frase = COMENTARIOS_PRONTOS[i][k];
  const atual = correcaoAtual.comentarios[i];
  if (atual.includes(frase)) return;
  correcaoAtual.comentarios[i] = (atual.trim() ? atual.trim() + ' ' : '') + frase;
  const caixa = document.querySelectorAll('.comentario-competencia')[i];
  if (caixa) caixa.value = correcaoAtual.comentarios[i];
}

async function desenharFilaDoProfessor() {
  const alvo = alvoRedacao();
  alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">Carregando…</div>`;
  let d;
  try { d = await api('/api/professor/fila'); } catch (e) { alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return; }
  if (!redacaoNaTela() || telaRedacoes.modo !== 'professor') return;
  if (!d.escola) {
    alvo.innerHTML = `${voltarRedacoes()}<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-escola"></use></svg></span>Coloque a sua escola no perfil para ver as redações dos seus alunos.</div>`;
    return;
  }
  alvo.innerHTML = `${voltarRedacoes()}
    <h2 class="titulo-redacao">${iconeRedacao('professores')} ${escapar(d.escola)}</h2>
    <p class="pista" style="margin:0 0 14px">${d.redacoes.length ? `${plural(d.redacoes.length, 'redação espera', 'redações esperam')} a sua correção. As urgentes vêm primeiro.` : ''}</p>
    ${d.redacoes.length ? `<div class="lista-redacoes">${d.redacoes.map(r => `<button class="cartao-redacao" onclick="revisarComoProfessor(${r.id})">
        <span class="nota-redacao previa">${r.nota === null ? '—' : r.nota}<small>${r.nota === null ? '' : 'comunidade'}</small></span>
        <span><b>${escapar(r.tema)}${r.urgente ? '<span class="selo-urgente">urgente</span>' : ''}</b>
          <small>${escapar(r.aluno)} · ${new Date(r.created_at).toLocaleDateString('pt-BR')} · ${r.correcoes ? plural(r.correcoes, 'correção da comunidade', 'correções da comunidade') : 'ninguém corrigiu ainda'}</small></span>
      </button>`).join('')}</div>`
      : '<div class="vazio"><span class="cara">🎉</span>Nenhuma redação da sua escola esperando correção.</div>'}`;
}

async function revisarComoProfessor(id) {
  telaRedacoes = { modo: 'corrigir' };
  const alvo = alvoRedacao();
  alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">Abrindo a redação…</div>`;
  let d;
  try { d = await api(`/api/professor/redacoes/${id}`); }
  catch (e) { alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return; }
  if (!redacaoNaTela() || telaRedacoes.modo !== 'corrigir') return;
  correcaoAtual = { redacao: d.redacao, notas: d.sugestao.notas.slice(), comentarios: ['', '', '', '', ''], anulada: null, pulados: [], restam: 0, prova: null,
    professor: { origem: d.sugestao.origem, comunidade: d.comunidade.filter(x => !x.anulada) } };
  desenharCorrecao();
  window.scrollTo(0, 0);
}

async function enviarCorrecaoDoProfessor(c) {
  const botao = document.getElementById('botao-correcao');
  botao.disabled = true;
  try {
    await postar(`/api/professor/redacoes/${c.redacao.id}/correcao`, {
      notas: c.anulada ? [0, 0, 0, 0, 0] : c.notas, comentarios: c.comentarios, anulada: c.anulada,
      geral: document.getElementById('geral-correcao').value
    });
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); botao.disabled = false; return; }
  mostrarXp('Correção enviada! O aluno já foi avisado.');
  let fila = null;
  try { fila = await api('/api/professor/fila'); } catch (e) {  }
  if (fila && fila.redacoes.length) return revisarComoProfessor(fila.redacoes[0].id);
  abrirRedacoes('professor');
}

async function desenharIaAdmin() {
  const alvo = document.getElementById('admin-ia');
  if (!alvo) return;
  let d;
  try { d = (await api('/api/admin/ia')).explicacao; } catch (e) { alvo.innerHTML = ''; return; }
  const texto = !d.ligada ? 'desligada (falta a GEMINI_API_KEY no Render).'
    : d.ok === null ? `ligada, ainda sem pedidos desde que o servidor reiniciou. ${plural(d.guardadas || 0, 'explicação guardada', 'explicações guardadas')}.`
    : d.ok ? `<svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg> funcionando com ${escapar(d.modelo)}${(d.antes || []).map(a => ` (antes falhou ${escapar(a.modelo)}: ${escapar(a.erro)})`).join('')}. ${plural(d.guardadas || 0, 'explicação guardada', 'explicações guardadas')}.`
    : `<svg class="ic" aria-hidden="true"><use href="#i-alerta"></use></svg> o último pedido falhou (${escapar(d.modelo || '')}): ${escapar(d.erro || 'erro desconhecido')}`;
  const barradas = (d.recusadas || []).length ? `<br>A trava de qualidade barrou explicações destas questões (vale conferir o enunciado e o gabarito): ${d.recusadas.map(r => `<b>${escapar(r.questao)}</b> (${escapar(r.motivo)})`).join('; ')}` : '';
  alvo.innerHTML = `<p class="pista" style="margin:10px 0"><b>"Por que errei?" (IA):</b> ${texto}${barradas}</p>`;
}

async function desenharProfessoresAdmin() {
  const alvo = document.getElementById('admin-professores');
  if (!alvo) return;
  let d;
  try { d = await api('/api/admin/professores'); } catch (e) { alvo.innerHTML = ''; return; }
  alvo.innerHTML = `<div class="rotulo-modal">Professores</div>
    ${d.professores.map(p => `<div class="linha-aviso"><span><b>${escapar(p.nome)}</b> · ${escapar(p.escola || 'sem escola no perfil')} · ${plural(p.corrigidas, 'correção', 'correções')}</span></div>`).join('')
      || '<p class="pista">Nenhum professor ainda.</p>'}
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
      <input class="entrada-modal" id="email-professor" type="email" placeholder="E-mail da conta do professor" style="flex:1;min-width:200px;margin:0">
      <button class="acao pequena" style="margin:0" onclick="marcarProfessor(true)">Tornar professor</button>
      <button class="acao discreta pequena" style="margin:0" onclick="marcarProfessor(false)">Tirar</button>
    </div>
    <p class="pista">O professor vê só as redações de quem pôs a mesma escola no perfil, com o nome do aluno.</p>`;
}
async function marcarProfessor(professor) {
  const email = document.getElementById('email-professor').value;
  try {
    const d = await postar('/api/admin/professores', { email, professor });
    avisoSim(professor ? `${d.nome} agora é professor.` : `${d.nome} não é mais professor.`);
  } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  desenharProfessoresAdmin();
}

async function enviarProva(c) {
  const botao = document.getElementById('botao-correcao');
  botao.disabled = true;
  let d;
  try { d = await postar(`/api/redacoes/${c.redacao.id}/prova`, { notas: c.anulada ? [0, 0, 0, 0, 0] : c.notas, anulada: c.anulada }); }
  catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); botao.disabled = false; return; }
  const total = d.minhas.reduce((t, n) => t + n, 0);
  alvoRedacao().innerHTML = `${voltarRedacoes()}
    <section class="painel resultado-prova" style="margin-top:12px">
      <b class="titulo-prova">${d.aprovado ? '🎉 Você agora é corretor!' : d.ok ? '<svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg> Perto da nota!' : '<svg class="ic" aria-hidden="true"><use href="#i-regua"></use></svg> Ficou longe da nota'}</b>
      <p class="pista">${d.aprovado ? 'Agora você pode corrigir as redações dos colegas. Cada correção vale +15 XP e libera mais um envio seu.'
        : d.ok ? 'Mais uma assim e você vira corretor.' : 'Compare com a nota da comunidade abaixo, veja onde mais diferiu e tente de novo.'}</p>
      <div class="tabela-prova">
        <span></span><b>Você</b><b>Comunidade</b>
        ${COMPETENCIAS.map((comp, i) => `<span>C${i + 1} · ${comp.nome}</span><span>${d.minhas[i]}</span><span>${d.oficial.competencias[i]}</span>`).join('')}
        <span><b>Total</b></span><b>${total}</b><b>${d.oficial.nota}</b>
      </div>
      <button class="acao" style="margin-top:14px" onclick="comecarCorrecao()">${d.aprovado ? 'Corrigir redações' : 'Próxima redação'}</button>
    </section>`;
}

async function denunciarRedacao(id) {
  if (!await confirmar('Denunciar esta redação? Use só para conteúdo ofensivo ou que não é uma redação. Para texto fraco, dê a nota justa e explique.', { sim: 'Denunciar' })) return;
  try { avisoSim((await postar(`/api/redacoes/redacao/${id}/denunciar`)).message); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  comecarCorrecao([...correcaoAtual.pulados, id]);
}

async function desenharPainelAdmin() {
  const alvo = document.getElementById('painel-admin');
  if (!usuarioLogado || !usuarioLogado.admin) { alvo.innerHTML = ''; return; }
  alvo.innerHTML = '<div class="rotulo-modal">Administração</div><p class="pista">Carregando…</p>';
  let d;
  try { d = await api('/api/admin/resumo'); } catch (e) { alvo.innerHTML = `<div class="rotulo-modal">Administração</div><p class="pista">${escapar(e.daApi || SEM_SERVIDOR)}</p>`; return; }
  const n = d.numeros;
  const numero = (valor, rotulo) => `<div><b>${valor}</b><small>${rotulo}</small></div>`;
  const moderar = [
    [n.reels_pendentes, 'reels esperando aprovação', "irPara('reels'); filtrarReels('pendentes')"],
    [n.posts_ocultos, 'posts escondidos por denúncia', "abrirComunidade('feed')"],
    [n.perguntas_ocultas + n.respostas_ocultas, 'perguntas ou respostas escondidas', "trocarAbaComunidade('perguntas')"],
    [n.comentarios_ocultos, 'comentários de questões escondidos', null],
    [n.redacoes_ocultas, 'redações escondidas', null],
    [n.correcoes_denunciadas, 'correções de redação denunciadas', null]
  ].filter(([q]) => q);
  const total = d.provas.por_dia;
  alvo.innerHTML = `<div class="rotulo-modal">Administração</div>
    <div class="numeros-admin">
      ${numero(n.contas, `contas (+${n.contas_semana} na semana)`)}
      ${numero(n.ativos_dia, 'estudaram hoje')}
      ${numero(n.ativos_semana, 'estudaram na semana')}
      ${numero(n.voltaram_semana, 'voltaram em 2+ dias')}
      ${numero(n.questoes_semana, 'questões na semana')}
      ${numero(n.aparelhos_com_avisos, 'aparelhos com avisos')}
    </div>
    <p class="pista">"Voltaram em 2+ dias" é o número mais importante: mostra quem criou o hábito.</p>
    <div id="admin-ia"></div>
    <div id="admin-feedback"></div>
    <div id="admin-erros"></div>
    <div id="admin-crescimento"></div>
    <div class="rotulo-modal">Moderação</div>
    ${moderar.length ? moderar.map(([q, texto, acao]) => `<div class="linha-aviso"><span><b>${q}</b> ${texto}</span>
      ${acao ? `<button class="acao discreta pequena" onclick="${acao}">Ver</button>` : ''}</div>`).join('')
      : '<p class="pista">Nada esperando moderação.</p>'}
    <div id="admin-mensagens"></div>
    <div id="admin-professores"></div>
    <div class="rotulo-modal">Provas no banco (de ${total} por dia)</div>
    <div class="provas-admin">${d.provas.anos.map(a => {
      const completo = a.dia1 >= total && a.dia2 >= total;
      return `<div class="${completo ? '' : 'incompleto'}"><b>${a.ano}</b><small>Dia 1: ${a.dia1} · Dia 2: ${a.dia2}</small>
        ${completo ? '<span>✓</span>' : a.ano >= 2024 ? '<small>do caderno do INEP</small>' : `<button class="acao discreta pequena" onclick="buscarAno(${a.ano}, this)">Buscar o que falta</button>`}</div>`;
    }).join('')}</div>
    <p class="pista">As questões vêm da api.enem.dev. Se depois de buscar ainda faltar, é porque a fonte não tem essas questões
      (o aviso mostra quais). Dá para cadastrar essas à mão logo abaixo, copiando do caderno do INEP.</p>
    <div id="admin-revisao"></div>
    <div id="admin-erradas"></div>
    <div class="rotulo-modal">Questões que faltam</div>
    <div id="lista-faltando"><p class="pista">Carregando…</p></div>`;
  desenharFaltando();
  desenharMensagensDenunciadas();
  desenharIaAdmin();
  desenharProfessoresAdmin();
  desenharCrescimento();
  desenharErrosAdmin();
  desenharFeedbackAdmin();
  desenharRevisao();
  desenharMaisErradas();
}

let maisErradas = [];
async function desenharMaisErradas() {
  const alvo = document.getElementById('admin-erradas');
  let d;
  try { d = await api('/api/admin/mais-erradas'); } catch (e) { alvo.innerHTML = ''; return; }
  maisErradas = d.questoes;
  alvo.innerHTML = `<div class="rotulo-modal">Mais erradas (${d.com_resolucao} questões já têm resolução)</div>
    ${maisErradas.length ? `<p class="pista">Comece por estas. Abra, confira a questão e escreva a resolução comentada.</p>
    ${maisErradas.map(q => `<details class="item-revisao"><summary><b>${q.ano} · Questão ${q.numero}</b>
        <span>${q.acerto}% de acerto · ${q.respostas} respostas</span> ${q.resolucao ? '<svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg>' : ''}</summary>
      <div class="enunciado">${formatarEnunciado(q.contexto || '')}</div>
      <ol class="alts-revisao">${(typeof q.alternativas === 'string' ? JSON.parse(q.alternativas) : q.alternativas).map((a, i) =>
        `<li class="${i === q.correta ? 'certa' : ''}"><b>${LETRAS[i]}</b> ${formatarEnunciado(a)}</li>`).join('')}</ol>
      <button class="acao pequena" onclick="editarResolucao(${q.id}, maisErradas.find(x => x.id === ${q.id}).resolucao || '')">
        ${q.resolucao ? '<svg class="ic" aria-hidden="true"><use href="#i-caneta"></use></svg> Editar resolução' : '<svg class="ic" aria-hidden="true"><use href="#i-caneta"></use></svg> Escrever resolução'}</button></details>`).join('')}`
    : '<p class="pista">Ainda não há questões com 10 ou mais respostas.</p>'}`;
}

let revisao = [];
async function desenharRevisao() {
  const alvo = document.getElementById('admin-revisao');
  try { revisao = (await api('/api/admin/revisao')).questoes; } catch (e) { alvo.innerHTML = ''; return; }
  if (!revisao.length) { alvo.innerHTML = ''; return; }
  alvo.innerHTML = `<div class="rotulo-modal">Questões em revisão (${revisao.length})</div>
    <p class="pista">Abra o caderno na página indicada e compare texto, figuras, alternativas e gabarito.
      Se estiver igual, toque em "Está certa": a questão passa a cair no treino e no simulado.</p>
    ${revisao.map(q => `<details class="item-revisao" id="rev-${q.id}"><summary><b>${q.ano} · Questão ${q.numero}${q.lingua ? ` (${q.lingua === 'ingles' ? 'inglês' : 'espanhol'})` : ''}</b>
      ${q.caderno ? `<a href="${escapar(q.caderno)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">caderno, página ${q.pagina}</a>` : ''}</summary>
      <div class="rotulo-revisao">No caderno do INEP:</div>
      <img class="original-revisao" src="${escapar(q.original)}" alt="Questão no caderno original" loading="lazy">
      <div class="rotulo-revisao">Como fica no site:</div>
      <div class="enunciado">${formatarEnunciado(q.contexto)}</div>
      <ol class="alts-revisao">${(typeof q.alternativas === 'string' ? JSON.parse(q.alternativas) : q.alternativas).map((a, i) =>
        `<li class="${i === q.correta ? 'certa' : ''}"><b>${LETRAS[i]}</b> ${formatarEnunciado(a)}</li>`).join('')}</ol>
      <button class="acao pequena" onclick="liberarQuestao(${q.id})">Está certa: liberar</button></details>`).join('')}`;
}

async function liberarQuestao(id) {
  try { avisoSim((await postar(`/api/admin/revisao/${id}/liberar`)).message); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  document.getElementById('rev-' + id)?.remove();
  revisao = revisao.filter(q => q.id !== id);
  const rotulo = document.querySelector('#admin-revisao .rotulo-modal');
  if (rotulo) rotulo.textContent = `Questões em revisão (${revisao.length})`;
}

async function desenharFeedbackAdmin() {
  const alvo = document.getElementById('admin-feedback');
  if (!alvo) return;
  let d;
  try { d = await api('/api/admin/feedback'); } catch (e) { alvo.innerHTML = ''; return; }
  const icone = { ideia: '<svg class="ic" aria-hidden="true"><use href="#i-lampada"></use></svg>', problema: '<svg class="ic" aria-hidden="true"><use href="#i-inseto"></use></svg>', elogio: '<svg class="ic" aria-hidden="true"><use href="#i-coracao"></use></svg>', outro: '<svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg>' };
  alvo.innerHTML = `<div class="rotulo-modal">Feedback ${d.feedback.length ? `(${d.feedback.length} para ler)` : ''}</div>
    ${d.feedback.length ? d.feedback.map(f => `<div class="linha-aviso" id="fb-${f.id}"><span>
        <b>${icone[f.tipo] || '<svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg>'} ${escapar(f.texto)}</b>
        <small>${f.username ? '@' + escapar(f.username) : 'sem conta'}${f.tela ? ` · em ${escapar(f.tela)}` : ''} · ${tempoAtras(f.created_at)}</small></span>
        <button class="acao discreta pequena" onclick="marcarFeedbackLido(${f.id})">Lido</button></div>`).join('')
      : '<p class="pista">Nenhum feedback novo.</p>'}`;
}

async function marcarFeedbackLido(id) {
  try { await postar(`/api/admin/feedback/${id}/lido`); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  desenharFeedbackAdmin();
}

async function desenharErrosAdmin() {
  const alvo = document.getElementById('admin-erros');
  let d;
  try { d = await api('/api/admin/erros'); } catch (e) { alvo.innerHTML = ''; return; }
  const recentes = d.erros.filter(e => Date.now() - new Date(e.ultima_vez) < 7 * 86400000);
  alvo.innerHTML = `<div class="rotulo-modal">Erros do site ${recentes.length ? `(${recentes.length} na semana)` : ''}</div>
    ${d.erros.length ? `${d.erros.map(e => `<div class="linha-aviso erro-admin"><span>
        <b>${e.origem === 'site' ? '<svg class="ic" aria-hidden="true"><use href="#i-tela"></use></svg>' : '<svg class="ic" aria-hidden="true"><use href="#i-engrenagem"></use></svg>'} ${escapar(e.mensagem)}</b>
        <small>${e.onde ? `${escapar(e.onde)} · ` : ''}${plural(e.vezes, 'vez', 'vezes')} · última ${tempoAtras(e.ultima_vez)}</small></span></div>`).join('')}
      <p class="pista"><svg class="ic" aria-hidden="true"><use href="#i-engrenagem"></use></svg> = servidor, <svg class="ic" aria-hidden="true"><use href="#i-tela"></use></svg> = navegador de quem usa. Depois de corrigir, limpe a lista: se o erro voltar, vocês são avisados de novo.</p>
      <button class="acao discreta pequena" onclick="limparErrosAdmin()">Marcar todos como resolvidos</button>`
      : '<p class="pista">Nenhum erro registrado. Se aparecer um novo, vocês recebem e-mail e aviso no celular.</p>'}`;
}

async function limparErrosAdmin() {
  if (!await confirmar('Tirar todos os erros da lista? Os que voltarem a acontecer aparecem de novo.', { sim: 'Limpar' })) return;
  try { await api('/api/admin/erros', { method: 'DELETE' }); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  desenharErrosAdmin();
}

function blocoComunidade(c, pct) {
  if (!c) return '';
  if (!c.novos) return `<div class="rotulo-modal">Comunidade na 1ª semana</div><p class="pista">Ainda não há contas novas nos últimos 30 dias.</p>`;
  const linha = (nome, n) => `<div class="barra-admin"><span>${nome}</span>
    <div class="trilho"><i style="width:${pct(n, c.novos)}%"></i></div><b>${pct(n, c.novos)}%</b><small>${n} de ${c.novos}</small></div>`;
  const volta = (nome, v, t) => `<div class="barra-admin"><span>${nome}</span>
    <div class="trilho"><i style="width:${pct(v, t)}%"></i></div><b>${t ? pct(v, t) + '%' : '–'}</b><small>${v} de ${t}</small></div>`;
  const pouco = c.laco_7 + c.sem_laco_7 < 20;
  return `<div class="rotulo-modal">Comunidade na 1ª semana (contas novas em 30 dias: ${c.novos})</div>
    ${linha('<b>Criaram algum laço</b>', c.com_laco)}
    ${linha('Seguiram alguém', c.seguiu)}
    ${linha('Entraram num grupo', c.grupo)}
    ${linha('Deram ou receberam boas-vindas', c.boas_vindas)}
    ${linha('Formaram dupla', c.dupla)}
    ${linha('Mandaram mensagem ou comentaram', c.conversou)}
    <p class="pista">Conta o que a pessoa fez nos 7 primeiros dias depois de criar a conta.</p>
    <div class="rotulo-modal">Quem cria laço volta mais?</div>
    ${volta('Com laço', c.laco_voltou, c.laco_7)}
    ${volta('Sem laço', c.sem_laco_voltou, c.sem_laco_7)}
    <p class="pista">Voltou = respondeu ao menos uma questão num dos 7 dias seguintes ao cadastro (só contas que já tiveram os 7 dias).
      ${pouco ? '<b>Ainda é pouca gente para concluir:</b> esperem umas 20 contas com mais de 7 dias.' : 'Se a barra "Com laço" for bem maior, a comunidade está segurando as pessoas.'}</p>`;
}

function blocoPessoas(dias, dataCurta) {
  if (!dias || !dias.length) return '';
  const maior = Math.max(1, ...dias.map(x => x.pessoas));
  const total = dias.reduce((s, x) => s + x.pessoas, 0), sem = dias.reduce((s, x) => s + x.sem_conta, 0);
  return `<div class="rotulo-modal">Pessoas que usaram o site por dia (14 dias)</div>
    <div class="grafico-dias" role="img" aria-label="Pessoas que usaram o site por dia">${dias.map(x =>
      `<span title="${dataCurta(x.dia)}: ${plural(x.pessoas, 'pessoa', 'pessoas')} (${x.sem_conta} sem conta)"><i style="height:${x.pessoas ? Math.max(4, x.pessoas / maior * 100) : 0}%"></i></span>`).join('')}</div>
    <div class="eixo-dias"><small>${dataCurta(dias[0].dia)}</small><small>${plural(sem, 'visita sem conta', 'visitas sem conta')} no período</small><small>hoje</small></div>
    <details class="tabela-admin"><summary>Ver em tabela</summary>${dias.slice().reverse().map(x =>
      `<div><span>${dataCurta(x.dia)}</span><b>${x.pessoas}</b><small>${x.sem_conta} sem conta</small></div>`).join('')}</details>
    <p class="pista">Conta quem abriu alguma parte do site (uma vez por dia em cada aparelho), com ou sem conta.
      Se esse número sobe nos dias de vídeo e os cadastros não, o problema está em pedir a conta, não nos vídeos.
      ${total ? '' : 'Nenhuma visita registrada nesses 14 dias.'}</p>`;
}

function blocoFunil(f, pct) {
  if (!f) return '';
  const tot = f.origens.reduce((a, o) => ({ c: a.c + o.chegaram, t: a.t + o.comecaram }), { c: 0, t: 0 });
  return `<div class="rotulo-modal">Funil: abriram o site → fizeram questões → criaram conta (7 dias)</div>
    ${tot.c ? `<div class="barra-admin"><span><b>Total</b></span><div class="trilho"><i style="width:${pct(tot.t, tot.c)}%"></i></div>
      <b>${tot.c}</b><small>${tot.t} fizeram questões (${pct(tot.t, tot.c)}%) · ${f.contas} contas novas</small></div>` : ''}
    ${f.origens.map(o => `<div class="barra-admin"><span>${escapar(o.nome)}</span>
      <div class="trilho"><i style="width:${pct(o.comecaram, o.chegaram)}%"></i></div>
      <b>${o.chegaram}</b><small>${o.comecaram} fizeram questões${o.contas ? ` · ${o.contas} contas` : ''}</small></div>`).join('')
      || '<p class="pista">Ainda sem dados: a contagem de chegadas começou em 01/12.</p>'}
    <p class="pista">"Abriram" conta cada aparelho uma vez por dia, mesmo quem fecha na primeira tela. Se muita gente abre
      e pouca faz questões, o problema está na primeira tela; se pouca gente abre, está no caminho do vídeo até o site.</p>`;
}

function blocoUso(uso, pct) {
  if (!uso) return '';
  const maior = Math.max(1, ...uso.map(u => u.pessoas_7));
  const nada = !uso.some(u => u.pessoas_7);
  return `<div class="rotulo-modal">Quem usa cada parte (últimos 7 dias)</div>
    ${nada ? '<p class="pista">Ainda sem dados: a contagem começou em 16/11.</p>' : uso.map(u => `<div class="barra-admin"><span>${escapar(u.nome)}</span>
      <div class="trilho"><i style="width:${pct(u.pessoas_7, maior)}%"></i></div>
      <b>${u.pessoas_7}</b><small>${u.contas_7} com conta · ${u.hoje} hoje</small></div>`).join('')}
    <p class="pista">Pessoas diferentes que abriram cada parte, contando uma vez por dia. Treinar conta quem fez questões
      (não quem só viu a tela). Quem entrou sem conta e depois criou uma pode aparecer duas vezes.</p>`;
}

async function desenharCrescimento() {
  const alvo = document.getElementById('admin-crescimento');
  let d;
  try { d = await api('/api/admin/crescimento'); } catch (e) {
    alvo.innerHTML = `<div class="rotulo-modal">Crescimento</div><p class="pista">Não consegui carregar os números (${escapar(e.daApi || SEM_SERVIDOR)}). Tente de novo daqui a pouco.</p>`;
    return;
  }
  const dataCurta = iso => { const [, m, dia] = String(iso).slice(0, 10).split('-'); return `${dia}/${m}`; };
  const pct = (a, b) => (b ? Math.round(a / b * 100) : 0);
  const maior = Math.max(1, ...d.por_dia.map(x => x.cadastros));
  const total30 = d.por_dia.reduce((s, x) => s + x.cadastros, 0);
  const totalMes = d.origens.reduce((s, o) => s + o.mes, 0);
  const coorte = d.semanas.reduce((s, x) => ({ c: s.c + x.cadastros, v: s.v + x.voltaram }), { c: 0, v: 0 });
  alvo.innerHTML = `${blocoMetas(d.metas, dataCurta)}
    <div class="rotulo-modal">Cadastros por dia (últimos 30 dias: ${total30})</div>
    <div class="grafico-dias" role="img" aria-label="Cadastros por dia nos últimos 30 dias">${d.por_dia.map(x =>
      `<span title="${dataCurta(x.dia)}: ${plural(x.cadastros, 'cadastro', 'cadastros')}"><i style="height:${x.cadastros ? Math.max(4, x.cadastros / maior * 100) : 0}%"></i></span>`).join('')}</div>
    <div class="eixo-dias"><small>${dataCurta(d.por_dia[0].dia)}</small><small>maior dia: ${maior === 1 && !total30 ? 0 : maior}</small><small>hoje</small></div>
    <details class="tabela-admin"><summary>Ver em tabela</summary>${d.por_dia.slice().reverse().map(x =>
      `<div><span>${dataCurta(x.dia)}</span><b>${x.cadastros}</b></div>`).join('')}</details>

    <div class="rotulo-modal">Voltaram em 7 dias ${coorte.c ? `(${pct(coorte.v, coorte.c)}% no total)` : ''}</div>
    ${d.semanas.length ? d.semanas.map(s => `<div class="barra-admin"><span>Semana de ${dataCurta(s.semana)}</span>
      <div class="trilho"><i style="width:${pct(s.voltaram, s.cadastros)}%"></i></div>
      <b>${pct(s.voltaram, s.cadastros)}%</b><small>${s.voltaram} de ${s.cadastros}</small></div>`).join('')
      : '<p class="pista">Ainda não há contas com mais de 7 dias.</p>'}
    <p class="pista">Conta quem criou a conta naquela semana e respondeu ao menos uma questão (treino, simulado ou Arena)
      em algum dos 7 dias seguintes. Acima de 30% é bom sinal.</p>

    ${blocoFunil(d.funil, pct)}

    ${blocoPessoas(d.pessoas, dataCurta)}

    ${blocoUso(d.uso, pct)}

    ${blocoComunidade(d.comunidade, pct)}

    <div class="rotulo-modal">De onde vieram (últimos 30 dias: ${totalMes})</div>
    ${d.origens.filter(o => o.total).map(o => `<div class="barra-admin"><span>${escapar(o.nome)}</span>
      <div class="trilho"><i style="width:${pct(o.mes, totalMes)}%"></i></div>
      <b>${o.mes}</b><small>${o.total} no total</small></div>`).join('')}
    <p class="pista">${plural(d.convites.mes, 'conta nova veio', 'contas novas vieram')} por convite de amigo neste mês
      (${plural(d.convites.quem_convidou, 'pessoa já trouxe', 'pessoas já trouxeram')} alguém).
      Para saber o que funciona, use links com <b>?origem=tiktok</b>, <b>?origem=instagram</b>, <b>?origem=tiktok2</b> (2ª conta),
      <b>?origem=tiktok-pago</b> (anúncio) ou <b>?origem=escola</b> (colégio parceiro). O cartão da nota já leva <b>?origem=story</b>.</p>`;
}

function blocoMetas(m, dataCurta) {
  if (!m) return '';
  const nf = n => Number(n).toLocaleString('pt-BR');
  const emDia = m.contas >= m.previstas_hoje;
  const fechadas = m.semanas.slice(0, -1), atual = m.semanas[m.semanas.length - 1];
  const linha = (s, corrente) => `<div class="barra-admin"><span>${corrente ? 'Esta semana' : `Semana de ${dataCurta(s.semana)}`}</span>
      <div class="trilho"><i style="width:${Math.min(100, Math.round(s.cadastros / s.meta * 100))}%"></i></div>
      <b>${s.cadastros}</b><small>meta ${s.meta} · ${s.ativos} ativas</small></div>`;
  const ok = v => (v ? '<svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg>' : '—');
  const p = m.pro;
  return `<div class="rotulo-modal">Metas: 5.000 contas até 31/08/2027</div>
    <div class="barra-admin"><span>Contas hoje</span>
      <div class="trilho"><i style="width:${Math.min(100, Math.round(m.contas / m.meta_final * 100))}%"></i></div>
      <b>${nf(m.contas)}</b><small>${emDia ? '<svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg> em dia' : '<svg class="ic" aria-hidden="true"><use href="#i-alerta"></use></svg> atrás'}: o plano previa ${nf(m.previstas_hoje)} hoje</small></div>
    ${fechadas.map(s => linha(s, false)).join('')}${linha(atual, true)}
    <p class="pista">Barra = contas novas da semana contra a meta do período (60 em dezembro, 180 de janeiro a março,
      100 de abril a julho, 140 em agosto). "Ativas" = contas que responderam ao menos uma questão na semana.
      Pontos de controle: 300 em 31/12, 2.650 em 31/03, 4.350 em 31/07.</p>
    <div class="rotulo-modal">Condições do PRO</div>
    <p class="pista" style="margin-top:0">
      ${ok(p.lista_espera.liberada)} Lista de espera: 100 contas ativas por 2 semanas seguidas (agora: ${p.lista_espera.semanas_com_100})<br>
      ${ok(p.lancar.ativos_ok)} Lançar: 200 contas ativas por 3 semanas seguidas (agora: ${p.lancar.semanas_com_200})<br>
      ${ok(p.lancar.contas_ok)} Lançar: 1.000 contas (agora: ${nf(m.contas)})<br>
      ⬜ Lançar: 100 pessoas na lista de espera (a lista ainda não existe)</p>`;
}

async function desenharMensagensDenunciadas() {
  const alvo = document.getElementById('admin-mensagens');
  let d;
  try { d = await api('/api/admin/mensagens-denunciadas'); } catch (e) { return; }
  if (!d.mensagens.length) { alvo.innerHTML = ''; return; }
  alvo.innerHTML = `<div class="rotulo-modal">Mensagens denunciadas</div>${d.mensagens.map(m => `<div class="linha-aviso"><span>
      <b>${escapar(m.de)}</b> → ${escapar(m.para)}: “${escapar(m.texto)}” <small>${tempoAtras(m.created_at)}</small></span>
      <span><button class="acao discreta pequena" onclick="abrirPerfil(${m.de_id})">Perfil</button>
      <button class="acao discreta pequena" onclick="apagarMensagemAdmin(${m.id})">Apagar</button></span></div>`).join('')}`;
}

async function apagarMensagemAdmin(id) {
  try { await api(`/api/admin/mensagens/${id}`, { method: 'DELETE' }); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  desenharMensagensDenunciadas();
}

const NOME_AREA_ADMIN = { linguagens: 'Linguagens', 'ciencias-humanas': 'Humanas', 'ciencias-natureza': 'Natureza', matematica: 'Matemática' };
let questaoNova = null;

async function desenharFaltando() {
  const alvo = document.getElementById('lista-faltando');
  if (!alvo) return;
  let faltam;
  try { ({ faltam } = await api('/api/admin/faltando')); } catch (e) { alvo.innerHTML = `<p class="pista">${escapar(e.daApi || SEM_SERVIDOR)}</p>`; return; }
  if (!faltam.length) { alvo.innerHTML = '<p class="pista">Nenhuma! Todas as provas estão completas.</p>'; return; }
  faltam.sort((a, b) => (a.lingua === 'espanhol') - (b.lingua === 'espanhol') || b.ano - a.ano || a.numero - b.numero);
  alvo.innerHTML = `<p class="pista" style="margin-top:0">${faltam.length} no total.
      Pegue o caderno e o gabarito no <a href="${PROVAS_DO_INEP}" target="_blank" rel="noopener">site do INEP</a>
      (caderno azul do dia certo: a numeração é a mesma).</p>
    <div class="provas-admin">${faltam.map(f => `<div class="incompleto">
      <b>${f.ano}</b><small>Questão ${f.numero}${f.lingua ? ` (${f.lingua === 'ingles' ? 'inglês' : 'espanhol'})` : ''} · ${NOME_AREA_ADMIN[f.area]} · Dia ${f.numero <= 90 ? 1 : 2} da prova original</small>
      <button class="acao discreta pequena" onclick='abrirNovaQuestao(${JSON.stringify(f)})'>Adicionar</button></div>`).join('')}</div>`;
}

function abrirNovaQuestao(f) {
  questaoNova = { ...f, contexto: '', alternativas: ['', '', '', '', ''], correta: null };
  desenharNovaQuestao();
  abrirModal('modal-questao');
}

function desenharNovaQuestao() {
  const q = questaoNova;
  document.getElementById('titulo-questao-nova').textContent = `ENEM ${q.ano} · Questão ${q.numero}${q.lingua ? ` (${q.lingua === 'ingles' ? 'inglês' : 'espanhol'})` : ''}`;
  document.getElementById('form-questao').innerHTML = `
    <p class="pista" style="margin-top:0">${NOME_AREA_ADMIN[q.area]}. Copie do caderno oficial do INEP o texto e as alternativas como estão na prova.
      Figuras, gráficos e tabelas viram imagem: tire um print só da figura e envie.</p>
    <div class="rotulo-modal">Texto da questão</div>
    <textarea class="caixa-texto" id="contexto-nova" style="min-height:180px" placeholder="Texto de apoio, enunciado e o comando da questão…"
      oninput="questaoNova.contexto = this.value; previaNovaQuestao()">${escapar(q.contexto)}</textarea>
    <label class="acao discreta pequena botao-imagem"><svg class="ic" aria-hidden="true"><use href="#i-imagem"></use></svg> Pôr imagem no texto<input type="file" accept="image/*" hidden onchange="imagemNaQuestao(this, 'contexto')"></label>
    <div class="rotulo-modal">Alternativas <span class="pista" style="text-transform:none;letter-spacing:0;margin:0 0 0 6px">marque a correta (gabarito oficial)</span></div>
    ${q.alternativas.map((a, i) => `<div class="alternativa-nova">
      <input type="radio" name="correta-nova" aria-label="Alternativa ${LETRAS[i]} é a correta" ${q.correta === i ? 'checked' : ''} onchange="questaoNova.correta = ${i}; previaNovaQuestao()">
      <b>${LETRAS[i]}</b>
      <input class="entrada-modal" value="${escapar(a)}" placeholder="Texto da alternativa ${LETRAS[i]}" oninput="questaoNova.alternativas[${i}] = this.value; previaNovaQuestao()">
      <label class="acao discreta pequena botao-imagem" title="A alternativa é uma imagem"><svg class="ic" aria-hidden="true"><use href="#i-imagem"></use></svg><input type="file" accept="image/*" hidden onchange="imagemNaQuestao(this, ${i})"></label>
    </div>`).join('')}
    <div class="rotulo-modal">Como vai aparecer</div>
    <div class="painel previa-questao" id="previa-nova"></div>
    <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:14px">
      <button type="button" class="acao discreta" style="margin:0" onclick="fecharModal('modal-questao')">Cancelar</button>
      <button class="acao" style="margin:0" id="salvar-nova">Salvar questão</button>
    </div>`;
  previaNovaQuestao();
}

function previaNovaQuestao() {
  const q = questaoNova;
  document.getElementById('previa-nova').innerHTML = `<div class="enunciado">${formatarEnunciado(q.contexto) || '<span class="pista">O texto aparece aqui.</span>'}</div>
    ${q.alternativas.map((a, i) => `<div class="alt${q.correta === i ? ' gabarito' : ''}"><span class="letra">${LETRAS[i]}</span><span>${formatarEnunciado(a)}</span></div>`).join('')}`;
}

async function imagemNaQuestao(input, onde) {
  const arquivo = input.files[0];
  input.value = '';
  if (!arquivo) return;
  try {
    const original = await new Promise((ok, falha) => { const l = new FileReader(); l.onload = () => ok(l.result); l.onerror = falha; l.readAsDataURL(arquivo); });
    const img = await testarImagem(original);
    let dados = null;
    for (const [maximo, qualidade] of [[1400, .88], [1100, .8], [900, .72], [700, .65]]) {
      const escala = Math.min(1, maximo / Math.max(img.naturalWidth, img.naturalHeight));
      const tela = document.createElement('canvas');
      tela.width = Math.round(img.naturalWidth * escala); tela.height = Math.round(img.naturalHeight * escala);
      const ctx = tela.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, tela.width, tela.height);
      ctx.drawImage(img, 0, 0, tela.width, tela.height);
      dados = tela.toDataURL('image/jpeg', qualidade);
      if ((dados.length - 23) * 3 / 4 < 440 * 1024) break;
      dados = null;
    }
    if (!dados) throw new Error('Imagem grande demais. Recorte só a figura.');
    const { caminho } = await postar('/api/admin/questoes-imagens', { imagem: dados });
    const marcacao = `![](${API_URL}${caminho})`;
    if (onde === 'contexto') questaoNova.contexto = (questaoNova.contexto ? questaoNova.contexto + '\n\n' : '') + marcacao;
    else questaoNova.alternativas[onde] = marcacao;
    desenharNovaQuestao();
  } catch (e) { avisoSim(e.daApi || e.message || SEM_SERVIDOR); }
}

async function salvarNovaQuestao(evento) {
  evento.preventDefault();
  const q = questaoNova;
  const botao = document.getElementById('salvar-nova');
  botao.disabled = true;
  try {
    const d = await postar('/api/admin/questoes', { ano: q.ano, numero: q.numero, lingua: q.lingua, contexto: q.contexto, alternativas: q.alternativas, correta: q.correta });
    fecharModal('modal-questao');
    avisoSim(`${d.titulo} salva! ENEM ${q.ano} agora tem Dia 1 com ${d.dia1} e Dia 2 com ${d.dia2}.`);
    desenharPainelAdmin();
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
    botao.disabled = false;
  }
}

async function buscarAno(ano, botao) {
  botao.disabled = true;
  botao.textContent = 'Buscando… (pode levar 1 min)';
  try {
    const d = await postar(`/api/admin/carregar-ano/${ano}`);
    avisoSim(`ENEM ${ano}: ${d.inseridas} ${d.inseridas === 1 ? 'questão nova' : 'questões novas'}, ${d.atualizadas} corrigidas. `
      + `Agora: Dia 1 com ${d.dia1}, Dia 2 com ${d.dia2}.`
      + (d.faltam_na_fonte.length ? ` A fonte não tem ${d.faltam_na_fonte.length === 1 ? 'a questão' : 'as questões'} ${d.faltam_na_fonte.join(', ')}.` : ''));
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
  desenharPainelAdmin();
}

// ===================== APP E AVISOS =====================
// O site pode ser instalado como app (Android, computador e, no iPhone, pelo
// "Adicionar à Tela de Início") e mandar avisos no aparelho.
const CHAVE_CONVITE_APP = 'mm_convite_app';
const CHAVE_PEDIU_AVISOS = 'mm_pediu_avisos';
let pedidoInstalar = null;

const noApp = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const ehIphone = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const avisosSuportados = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;

function registrarServiceWorker() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('message', e => { if (e.data && e.data.abrir) abrirPeloLink(e.data.abrir); });
}

window.addEventListener('beforeinstallprompt', evento => {
  evento.preventDefault();
  pedidoInstalar = evento;
  desenharConviteApp();
  if (!document.getElementById('tela-config').classList.contains('escondido')) desenharPainelAvisos();
});
window.addEventListener('appinstalled', () => {
  pedidoInstalar = null;
  desenharConviteApp();
  mostrarXp('App instalado! Procure o M&M na tela inicial.');
});

function desenharConviteApp() {
  const alvo = document.getElementById('convite-app');
  if (!alvo) return;
  const dispensou = Number(ler(CHAVE_CONVITE_APP) || 0) > Date.now() - 14 * 86400000;
  const daPraInstalar = pedidoInstalar || (ehIphone() && !noApp());
  if (noApp() || dispensou || !daPraInstalar || totais().feitas < 10) { alvo.innerHTML = ''; return; }
  alvo.innerHTML = `<section class="convite-app">
    <img src="img/icone-192.png" alt="" width="44" height="44">
    <div><b>Instale o M&M Estudos ${matchMedia('(pointer: coarse)').matches ? 'no celular' : 'no computador'}</b>
      <small>Abre direto da tela inicial, como um app, e avisa quando responderem você ou quando sua sequência estiver para acabar.</small></div>
    <div class="botoes-convite">
      <button class="acao pequena" onclick="instalarApp()">Instalar</button>
      <button class="acao discreta pequena" onclick="guardar(CHAVE_CONVITE_APP, String(Date.now())); desenharConviteApp()">Agora não</button>
    </div>
  </section>`;
}

async function instalarApp() {
  if (pedidoInstalar) {
    pedidoInstalar.prompt();
    const { outcome } = await pedidoInstalar.userChoice.catch(() => ({}));
    if (outcome === 'accepted') pedidoInstalar = null;
    desenharConviteApp();
    return;
  }
  abrirModal('modal-instalar');
}

function base64ParaBytes(texto) {
  const base = (texto + '='.repeat((4 - texto.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/');
  return Uint8Array.from(atob(base), c => c.charCodeAt(0));
}

async function inscricaoAtual() {
  if (!avisosSuportados()) return null;
  const reg = await navigator.serviceWorker.getRegistration();
  return reg ? reg.pushManager.getSubscription() : null;
}

async function ativarAvisos() {
  if (!usuarioLogado) { abrirConta('entrar'); return false; }
  guardar(CHAVE_PEDIU_AVISOS, String(Date.now()));
  if (!avisosSuportados()) {
    if (ehIphone() && !noApp()) abrirModal('modal-instalar');
    else avisoSim('Este navegador não aceita avisos. Tente pelo Chrome, Edge ou Firefox.');
    return false;
  }
  const permissao = await Notification.requestPermission();
  if (permissao !== 'granted') {
    avisoSim(permissao === 'denied'
      ? 'Os avisos estão bloqueados para este site. Libere nas configurações do navegador (o cadeado ao lado do endereço).'
      : 'Tudo bem! Dá para ligar depois, em Conta.');
    return false;
  }
  try {
    const { chave } = await api('/api/avisos/chave');
    const reg = await navigator.serviceWorker.ready;
    let inscricao = await reg.pushManager.getSubscription();
    try {
      if (!inscricao) inscricao = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: base64ParaBytes(chave) });
    } catch (e) {
      if (inscricao) await inscricao.unsubscribe();
      inscricao = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: base64ParaBytes(chave) });
    }
    await postar('/api/avisos/inscrever', { inscricao: inscricao.toJSON() });
    await postar('/api/avisos/teste');
    mostrarXp('Avisos ligados!');
    return true;
  } catch (e) {
    avisoSim(e.daApi || 'Não consegui ligar os avisos neste aparelho. Tente de novo.');
    return false;
  }
}

async function desligarAvisos() {
  const inscricao = await inscricaoAtual();
  if (inscricao) {
    await postar('/api/avisos/cancelar', { endpoint: inscricao.endpoint }).catch(() => {});
    await inscricao.unsubscribe().catch(() => {});
  }
}

async function oferecerAvisos(motivo) {
  if (!usuarioLogado || !avisosSuportados() || Notification.permission !== 'default') return;
  if (Number(ler(CHAVE_PEDIU_AVISOS) || 0) > Date.now() - 7 * 86400000) return;
  guardar(CHAVE_PEDIU_AVISOS, String(Date.now()));
  if (await confirmar(`${motivo} Quer receber um aviso no ${matchMedia('(pointer: coarse)').matches ? 'celular' : 'computador'}? Dá para desligar quando quiser, em Conta.`,
    { sim: 'Ligar avisos', nao: 'Agora não' })) ativarAvisos();
}

async function desenharPainelAvisos() {
  const alvo = document.getElementById('painel-avisos');
  if (!alvo || !usuarioLogado) return;
  let pref;
  try { pref = await api('/api/avisos/preferencias'); } catch (e) { alvo.innerHTML = ''; return; }
  const inscricao = await inscricaoAtual().catch(() => null);
  const ligado = Boolean(inscricao) && Notification.permission === 'granted';
  const bloqueado = avisosSuportados() && Notification.permission === 'denied';
  const caixa = (campo, texto, detalhe, desligada) => `<label class="opcao-aviso${desligada ? ' desligada' : ''}">
    <input type="checkbox" ${pref[campo] ? 'checked' : ''} ${desligada ? 'disabled' : ''} onchange="mudarPreferencia('${campo}', this.checked)">
    <span><b>${texto}</b><small>${detalhe}</small></span></label>`;
  alvo.innerHTML = `<div class="rotulo-modal">Avisos e app</div>
    <div class="linha-aviso">
      <span><svg class="ic" aria-hidden="true"><use href="#i-sino"></use></svg> <b>Avisos neste aparelho</b><small>${ligado ? 'Ligados.' : bloqueado ? 'Bloqueados no navegador: libere no cadeado ao lado do endereço.'
        : !avisosSuportados() ? (ehIphone() && !noApp() ? 'No iPhone, instale o app primeiro (Adicionar à Tela de Início).' : 'Este navegador não aceita avisos.') : 'Respostas, apoios, melhor resposta e lembretes.'}</small></span>
      ${ligado ? '<button class="acao discreta pequena" onclick="desligarAvisos().then(desenharPainelAvisos)">Desligar</button>'
        : bloqueado ? '' : `<button class="acao pequena" onclick="ativarAvisos().then(desenharPainelAvisos)">Ligar</button>`}
    </div>
    ${caixa('aviso_sequencia', 'Lembrete da sequência', 'Às 19h, se você ainda não estudou e sua sequência de dias vai acabar.', !ligado)}
    ${caixa('aviso_arena', 'Arena da noite', 'Um aviso às 19h25, 5 minutos antes da Arena das 19h30.', !ligado)}
    ${caixa('aviso_sessao', 'Sessão das 20h', 'Um aviso às 19h55 quando a comunidade vai estudar junto.', !ligado)}
    ${caixa('email_semanal', 'Resumo semanal por e-mail', pref.email_verificado ? 'Toda segunda de manhã: sua semana, o desafio novo e quem precisa de ajuda.' : 'Confirme seu e-mail para receber.', !pref.email_verificado)}
    ${noApp() ? '' : `<div class="linha-aviso"><span><svg class="ic" aria-hidden="true"><use href="#i-celular"></use></svg> <b>Instalar o app</b><small>Abre direto da tela inicial, sem a barra do navegador.</small></span>
      <button class="acao discreta pequena" onclick="instalarApp()">${pedidoInstalar ? 'Instalar' : 'Como instalar'}</button></div>`}`;
}

async function mudarPreferencia(campo, valor) {
  try { await postar('/api/avisos/preferencias', { [campo]: valor }); }
  catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); desenharPainelAvisos(); }
}

const CORES_LETRAS = ['#d9822b', '#3f8fd2', '#8e6bd1', '#2fa38a', '#d0567f'];
const NOMES_NIVEL_ARENA = { 1: 'Fácil', 2: 'Média', 3: 'Difícil', 4: 'Muito difícil' };
const ARENA_NIVEIS = [['aquecimento', 'Aquecimento: só fáceis'], ['normal', 'Normal: fáceis e médias'], ['desafio', 'Desafio: médias e difíceis']];
const ARENA_RITMOS = [['tranquilo', 'Tranquilo: mais tempo'], ['normal', 'Normal'], ['relampago', 'Relâmpago: menos tempo']];
const ARENA_AREAS = [['', 'Todas as áreas'], ['linguagens', 'Linguagens'], ['ciencias-humanas', 'Humanas'], ['ciencias-natureza', 'Natureza'], ['matematica', 'Matemática']];
let arena = { codigo: null, estado: null, conexao: null, offset: 0, tique: null, chave: null, eu: null, agenda: null, bauAberto: false, tentativas: 0, criando: false };

function modoFoco(ligado) { document.body.classList.toggle('modo-foco', ligado); }

function abrirArena(codigo) {
  irPara('arena');
  if (codigo) return entrarNaArena(codigo);
  if (arena.codigo) return desenharArena();
  desenharInicioArena();
}

function sairDaTelaArena() {
  if (!arena.estado || ['fim', 'espera'].includes(arena.estado.estado)) fecharConexaoArena();
  clearInterval(arena.tique); arena.tique = null;
}

function fecharConexaoArena() {
  if (arena.conexao) arena.conexao.abort();
  arena.conexao = null;
  clearInterval(arena.vigia);
}

function reconectarArena() {
  if (arena.codigo && arena.conexao) conectarArena(arena.codigo, true);
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reconectarArena(); });

async function desenharInicioArena() {
  modoFoco(false);
  const alvo = document.getElementById('conteudo-arena');
  const cabecalho = `<div class="cabecalho-secao"><h1>Arena <button class="botao-ajuda" onclick="abrirAjuda('arena')" aria-label="Como funciona a Arena">?</button></h1>
    <p>Questões do ENEM ao vivo, com os amigos ou com a turma. Todo mundo responde junto e o placar muda a cada rodada.</p></div>`;
  if (!usuarioLogado) {
    alvo.innerHTML = `${cabecalho}<section class="painel vazio"><span class="cara">⚡</span>
      Entre na sua conta para jogar: o resultado conta no seu progresso.<br><br>
      <button class="acao" onclick="abrirConta('entrar')">Entrar</button></section>`;
    return;
  }
  alvo.innerHTML = `${cabecalho}<div class="arena-inicio">
    <div id="arena-noite"></div>
    <div class="arena-botoes">
      <section class="painel">
        <b>Criar uma sala</b>
        <p>Você recebe um código de 6 números para os amigos entrarem.</p>
        <div id="form-sala"><button class="acao" onclick="mostrarFormSala()">Criar sala</button></div>
      </section>
      <section class="painel">
        <b>Entrar numa sala</b>
        <p>Digite o código que apareceu para quem criou.</p>
        <form class="codigo-entrada" onsubmit="event.preventDefault(); entrarNaArena(document.getElementById('codigo-arena').value)">
          <input id="codigo-arena" inputmode="numeric" autocomplete="off" maxlength="7" placeholder="000000" aria-label="Código da sala">
          <button class="acao" type="submit">Entrar</button>
        </form>
      </section>
    </div>
    <div id="arena-revanche"></div>
    <div id="arena-eu"></div>
  </div>`;
  if (!ler('mm_arena_ajuda')) { guardar('mm_arena_ajuda', '1'); abrirAjuda('arena'); }
  desenharArenaDaNoite();
  try {
    arena.eu = await api('/api/arena/eu');
    desenharMinhaArena();
  } catch (e) {  }
}

async function desenharArenaDaNoite() {
  const alvo = document.getElementById('arena-noite');
  if (!alvo) return;
  try { arena.agenda = await api('/api/arena/agenda'); } catch (e) { alvo.innerHTML = ''; return; }
  const ag = arena.agenda;
  arena.offset = ag.agora - Date.now();
  const comeca = Date.parse(ag.comeca_em);
  const hora = new Date(comeca).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
  let texto, botao = '';
  if (ag.aberta) {
    texto = `Aberta! ${plural(ag.jogadores, 'pessoa esperando', 'pessoas esperando')}. Começa às ${hora}.`;
    botao = `<button class="acao" onclick="entrarNaArenaDaNoite()">Entrar</button>`;
  } else if (ag.rolando) {
    texto = 'Rolando agora. Amanhã tem de novo!';
  } else {
    texto = `Todo dia às ${hora}, aberta a todos. <span id="falta-noite"></span>`;
  }
  alvo.innerHTML = `<section class="painel arena-noite"><span class="lua"><svg class="ic" aria-hidden="true"><use href="#i-lua"></use></svg></span>
    <div class="info"><b>Arena da noite</b><small>${texto} 10 questões contra a comunidade.</small></div>${botao}</section>`;
  const atualizar = () => {
    const el = document.getElementById('falta-noite');
    if (!el) return;
    const ms = comeca - (Date.now() + arena.offset);
    el.textContent = ms > 0 ? `Começa em ${ms > 3600000 ? `${Math.floor(ms / 3600000)}h ${Math.floor(ms % 3600000 / 60000)}min` : mmss(ms)}.` : '';
    if (ms <= 10 * 60000 && ms > 0 && !ag.aberta && !arena.recarregouNoite) { arena.recarregouNoite = true; setTimeout(desenharArenaDaNoite, 1500); }
  };
  atualizar();
  clearInterval(arena.tique);
  arena.tique = setInterval(atualizar, 1000);
}

function desenharMinhaArena() {
  const e = arena.eu;
  const revanche = document.getElementById('arena-revanche');
  if (revanche) revanche.innerHTML = e.revanche ? `<section class="painel arena-noite"><span class="lua"><svg class="ic" aria-hidden="true"><use href="#i-repetir"></use></svg></span>
    <div class="info"><b>Revanche contra a questão</b><small>${plural(e.revanche, 'questão que você errou voltou', 'questões que você errou voltaram')}. Agora você sabe?</small></div>
    <button class="acao" onclick="abrirRevanche()">Tentar de novo</button></section>` : '';
  const alvo = document.getElementById('arena-eu');
  if (!alvo) return;
  const usando = e.colecao.find(i => i.id === e.emblema);
  alvo.innerHTML = `<section class="painel">
    <div class="meus-numeros-arena">
      <div><b>${e.partidas}</b><small>partidas</small></div>
      <div><b>${e.vitorias}</b><small>vitórias</small></div>
      <div><b>${e.recorde}</b><small>recorde de pontos</small></div>
    </div>
    <p class="pista" style="margin:12px 0 0">XP da Arena hoje: ${e.xp_hoje} de ${e.xp_limite}. ${e.xp_hoje >= e.xp_limite ? 'Chegou no limite: jogar continua valendo como treino.' : ''}</p>
  </section>
  <section class="painel">
    <b>Seus emblemas</b>
    <p class="pista" style="margin:4px 0 0">Cada partida com amigos abre um baú. ${usando ? `Usando: ${usando.emoji} ${escapar(usando.nome)}.` : 'Toque num emblema para usar ao lado do seu nome.'}</p>
    <div class="colecao">${e.colecao.filter(i => !['convite', 'rumo', 'jogo'].includes(i.raridade)).map(botaoEmblema).join('')}</div>
    <b style="display:block;margin-top:16px">Emblemas de convite</b>
    <p class="pista" style="margin:4px 0 0">Crie uma sala e chame amigos pelo WhatsApp. ${e.convidados
      ? `${plural(e.convidados, 'amigo já entrou', 'amigos já entraram')} pelo seu convite.` : 'Ninguém entrou pelo seu convite ainda.'}
      1 amigo dá o 🤝, 5 amigos dão o 📣.</p>
    <div class="colecao">${e.colecao.filter(i => i.raridade === 'convite').map(botaoEmblema).join('')}</div>
    <b style="display:block;margin-top:16px">Emblemas do Rumo ao curso</b>
    <p class="pista" style="margin:4px 0 0">Chegue perto da nota de corte do seu curso ou fique no pódio da semana. <button class="autor-link" onclick="abrirRumo()">Abrir o Rumo</button></p>
    <div class="colecao">${e.colecao.filter(i => i.raridade === 'rumo').map(botaoEmblema).join('')}</div>
    <b style="display:block;margin-top:16px">Emblemas do Conta Turbo</b>
    <p class="pista" style="margin:4px 0 0">Acerte o máximo de contas antes de o tempo acabar. <a class="autor-link" href="jogo.html">Jogar</a></p>
    <div class="colecao">${e.colecao.filter(i => i.raridade === 'jogo').map(botaoEmblema).join('')}</div>
  </section>`;
}

const NOME_RARIDADE = { comum: 'comum', raro: 'raro', epico: 'épico', convite: 'por convite', rumo: 'Rumo ao curso', jogo: 'Conta Turbo' };
function botaoEmblema(i) {
  const falta = i.raridade === 'convite' ? (i.id === 'turma' ? 'Chame 5 amigos para ganhar' : 'Chame 1 amigo para ganhar') : (i.regra || 'Ainda não ganhou');
  return `<button class="${i.raridade}${i.id === arena.eu.emblema ? ' usando' : ''}" ${i.tem ? '' : 'disabled'}
    title="${escapar(i.tem ? `${i.nome} (${NOME_RARIDADE[i.raridade] || i.raridade})` : falta)}"
    onclick="usarEmblema('${i.id}')">${i.tem ? i.emoji : '?'}</button>`;
}

async function usarEmblema(id) {
  const novo = arena.eu.emblema === id ? null : id;
  try {
    await postar('/api/arena/emblema', { item: novo });
    arena.eu.emblema = novo;
    desenharMinhaArena();
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

function mostrarFormSala() {
  const opcoes = (lista, atual) => lista.map(([v, n]) => `<option value="${v}"${v === atual ? ' selected' : ''}>${n}</option>`).join('');
  document.getElementById('form-sala').innerHTML = `<form class="form-sala" onsubmit="event.preventDefault(); criarSalaArena()">
    <label>Área<select id="sala-area">${opcoes(ARENA_AREAS, '')}</select></label>
    <label>Nível<select id="sala-nivel">${opcoes(ARENA_NIVEIS, 'aquecimento')}</select></label>
    <label>Tempo<select id="sala-ritmo">${opcoes(ARENA_RITMOS, 'normal')}</select></label>
    <label>Questões<select id="sala-qtd">${opcoes([['5', '5 questões (uns 5 minutos)'], ['10', '10 questões'], ['15', '15 questões']], '5')}</select></label>
    <label class="caixa"><input type="checkbox" id="sala-joga" checked> Eu também vou jogar</label>
    <small class="pista" style="margin:-4px 0 0">Professor projetando para a turma? Desmarque para só apresentar.</small>
    <button class="acao" type="submit">Criar sala</button>
  </form>`;
}

async function criarSalaArena() {
  if (arena.criando) return;
  arena.criando = true;
  try {
    const { codigo } = await postar('/api/arena/salas', {
      area: document.getElementById('sala-area').value || null, nivel: document.getElementById('sala-nivel').value,
      ritmo: document.getElementById('sala-ritmo').value, quantidade: Number(document.getElementById('sala-qtd').value),
      criador_joga: document.getElementById('sala-joga').checked
    });
    conectarArena(codigo);
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
  arena.criando = false;
}

async function entrarNaArena(codigo) {
  const c = String(codigo || '').replace(/\D/g, '');
  if (c.length !== 6) return avisoSim('O código tem 6 números.');
  if (!usuarioLogado) return abrirConta('entrar');
  try {
    await postar(`/api/arena/salas/${c}/entrar`);
    conectarArena(c);
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

async function entrarNaArenaDaNoite() {
  try {
    const { codigo } = await postar('/api/arena/noite/entrar');
    conectarArena(codigo);
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); desenharArenaDaNoite(); }
}

function conectarArena(codigo, deNovo = false) {
  fecharConexaoArena();
  if (!deNovo) {
    arena.codigo = codigo; arena.estado = null; arena.chave = null; arena.bauAberto = false; arena.vistos = new Set();
    document.getElementById('conteudo-arena').innerHTML = '<div class="vazio">Entrando na sala…</div>';
  }
  const ctrl = new AbortController();
  arena.conexao = ctrl;
  arena.ultimoSinal = Date.now();
  arena.vigia = setInterval(() => { if (Date.now() - arena.ultimoSinal > 45000) reconectarArena(); }, 5000);
  (async () => {
    try {
      const r = await fetch(`${API_URL}/api/arena/salas/${codigo}/eventos`, { headers: cabecalhoAuth(), signal: ctrl.signal });
      if (!r.ok) {
        const d = await r.json().catch(() => ({}));
        return arenaAcabou(d.error || 'Não consegui entrar na sala.');
      }
      arena.tentativas = 0;
      const leitor = r.body.getReader();
      const dec = new TextDecoder();
      let buf = '';
      for (;;) {
        const { value, done } = await leitor.read();
        if (done) break;
        arena.ultimoSinal = Date.now();
        buf += dec.decode(value, { stream: true });
        let i;
        while ((i = buf.indexOf('\n\n')) >= 0) {
          const linha = buf.slice(0, i).split('\n').find(l => l.startsWith('data: '));
          buf = buf.slice(i + 2);
          if (linha) receberArena(JSON.parse(linha.slice(6)));
        }
      }
    } catch (e) {
      if (ctrl.signal.aborted) return;
    }
    if (arena.conexao !== ctrl || ctrl.signal.aborted) return;
    arena.tentativas++;
    if (arena.tentativas > 8) return arenaAcabou('Perdi a conexão com a sala. Confira a internet e entre de novo.');
    setTimeout(() => { if (arena.conexao === ctrl) conectarArena(codigo, true); }, Math.min(10000, 1000 * arena.tentativas));
  })();
}

function arenaAcabou(motivo) {
  fecharConexaoArena();
  arena.codigo = null; arena.estado = null;
  modoFoco(false);
  avisoSim(motivo);
  if (!document.getElementById('tela-arena').classList.contains('escondido')) desenharInicioArena();
}

function receberArena(e) {
  if (e.removido) return arenaAcabou('Quem criou a sala tirou você da partida.');
  if (e.cancelada) return arenaAcabou('A Arena da noite não juntou gente suficiente hoje. Amanhã tem de novo!');
  arena.estado = e;
  arena.offset = e.agora - Date.now();
  if (!document.getElementById('tela-arena').classList.contains('escondido')) desenharArena();
}

const faltaNaFase = () => arena.estado && arena.estado.fim_da_fase ? Math.max(0, arena.estado.fim_da_fase - (Date.now() + arena.offset)) : 0;

function desenharArena() {
  const e = arena.estado;
  if (!e) return;
  const alvo = document.getElementById('conteudo-arena');
  const jogando = ['leitura', 'resposta', 'resultado', 'placar'].includes(e.estado);
  modoFoco(jogando);
  // Só redesenha a questão quando muda a fase ou a rodada; o resto atualiza no lugar.
  const chave = `${e.estado}:${e.rodada}:${e.minha ? e.minha.alternativa : '-'}`;
  if (chave === arena.chave) {
    if (e.estado === 'resposta') return atualizarRespostasArena();
    if (e.estado === 'espera') return desenharEsperaArena(alvo);
    return;
  }
  arena.chave = chave;
  if (e.estado === 'leitura' && e.rodada === 0) { arena.festejou = false; arena.bauAberto = false; }
  if (e.estado === 'espera') desenharEsperaArena(alvo);
  else if (e.estado === 'placar') desenharPlacarArena(alvo);
  else if (e.estado === 'fim') desenharFimArena(alvo);
  else desenharQuestaoArena(alvo);
  clearInterval(arena.tique);
  arena.tique = setInterval(tiqueArena, 250);
  tiqueArena();
}

function tiqueArena() {
  const e = arena.estado;
  if (!e) return;
  const falta = faltaNaFase();
  const rel = document.getElementById('relogio-arena');
  if (rel && ['leitura', 'resposta'].includes(e.estado)) {
    const total = e.estado === 'resposta' ? e.questao.tempo * 1000 : Math.max(falta, 1000);
    const s = Math.ceil(falta / 1000);
    rel.querySelector('span').textContent = s;
    rel.style.setProperty('--p', e.estado === 'resposta' ? (falta / total) * 100 : 100);
    rel.classList.toggle('acabando', e.estado === 'resposta' && s <= 10);
    const fase = document.getElementById('fase-arena');
    if (fase) fase.textContent = e.estado === 'leitura' ? `Leia com calma · as alternativas abrem em ${s} s` : (e.minha ? 'Resposta enviada' : `Responda! Faltam ${s} s`);
  }
  const espera = document.getElementById('espera-noite');
  if (espera && e.comeca_em) {
    const ms = e.comeca_em - (Date.now() + arena.offset);
    espera.textContent = ms > 0 ? `Começa em ${mmss(ms)}` : (e.jogadores.length >= 2 ? 'Começando…' : 'Esperando mais alguém entrar…');
  }
}

// Só quem acabou de entrar ganha a animação (a lista é redesenhada a cada novidade).
function novoNaSala(id) {
  arena.vistos = arena.vistos || new Set();
  if (arena.vistos.has(id)) return false;
  arena.vistos.add(id);
  return true;
}

const nomeComEmblema = j => `${j.emblema ? j.emblema + ' ' : ''}${escapar(j.nome)}`;

function desenharEsperaArena(alvo) {
  const e = arena.estado;
  const daNoite = e.publica;
  const podeComecar = e.criador && !daNoite;
  alvo.innerHTML = `<div class="cabecalho-secao"><h1>${daNoite ? '<svg class="ic" aria-hidden="true"><use href="#i-lua"></use></svg> Arena da noite' : 'Sala da Arena'}</h1>
      <p>${daNoite ? 'Aberta para toda a comunidade.' : `Criada por ${escapar(e.criador_nome)} · ${nomeArenaConfig(e.config)}`}</p></div>
    ${daNoite ? `<section class="painel" style="text-align:center"><b id="espera-noite" style="font-size:1.3rem"></b>
        <p class="pista" style="margin:6px 0 0">10 questões · começa sozinha no horário</p></section>`
      : `<section class="painel" style="text-align:center">
        <div class="pista">Código da sala</div>
        <div class="codigo-sala">${e.codigo.slice(0, 3)} ${e.codigo.slice(3)}</div>
        <p class="pista" style="margin:8px 0 12px">Os amigos entram em <b>Arena → Entrar numa sala</b> ou pelo link do convite.</p>
        <div class="convite-arena">
          <a class="acao whatsapp" href="${linkWhatsAppArena()}" target="_blank" rel="noopener">Chamar amigos no WhatsApp</a>
          <button class="acao secundaria" onclick="convidarArena()">Outro app ou copiar link</button>
        </div>
        <p class="pista" style="margin:10px 0 0">Amigo que criar conta pelo seu link te dá o emblema 🤝.</p>
      </section>`}
    <section class="painel">
      <b>${plural(e.jogadores.length, 'pessoa na sala', 'pessoas na sala')}</b>
      <div class="chips-jogadores" style="margin-top:12px">${e.jogadores.map(j => `<span class="chip-jogador${j.eu ? ' eu' : ''}${j.ausente ? ' ausente' : ''}${novoNaSala(j.id) ? ' novo' : ''}">
        <span class="ini">${escapar(j.nome.charAt(0).toUpperCase())}</span>${nomeComEmblema(j)}
        ${e.criador && !j.eu && !daNoite ? `<button onclick="removerDaArena(${j.id}, '${escapar(j.nome).replace(/'/g, '&#39;')}')" aria-label="Tirar ${escapar(j.nome)} da sala">✕</button>` : ''}</span>`).join('')}</div>
    </section>
    <div class="acoes-arena">
      ${podeComecar ? `<button class="acao" onclick="comecarArena()">${e.jogadores.length < 2 ? 'Começar mesmo assim' : 'Começar'}</button>` : ''}
      ${!e.criador && !daNoite ? `<span class="pista" style="align-self:center">Esperando ${escapar(e.criador_nome)} começar…</span>` : ''}
      <button class="acao discreta" onclick="sairDaArena()">Sair da sala</button>
    </div>
    ${podeComecar && e.jogadores.length < 2 ? '<p class="pista">A Arena é mais divertida com 2 ou mais. Mande o código para alguém!</p>' : ''}`;
}

function nomeArenaConfig(c) {
  const area = (ARENA_AREAS.find(a => a[0] === (c.area || '')) || ARENA_AREAS[0])[1];
  const nivel = (ARENA_NIVEIS.find(n => n[0] === c.nivel) || ARENA_NIVEIS[0])[1].split(':')[0];
  return `${area} · ${nivel} · ${c.quantidade} questões`;
}

function linkDaSalaArena(origem) {
  const p = new URLSearchParams({ arena: arena.estado.codigo });
  if (usuarioLogado) p.set('convite', usuarioLogado.id);
  if (origem) p.set('origem', origem);
  return `${location.origin}${location.pathname}?${p}`;
}

const TEXTO_CONVITE_ARENA = codigo => `Bora jogar questões do ENEM comigo na Arena do M&M Estudos? É grátis. Sala ${codigo}:`;

function linkWhatsAppArena() {
  return 'https://wa.me/?text=' + encodeURIComponent(`${TEXTO_CONVITE_ARENA(arena.estado.codigo)} ${linkDaSalaArena('whatsapp')}`);
}

async function convidarArena() {
  const link = linkDaSalaArena();
  const texto = TEXTO_CONVITE_ARENA(arena.estado.codigo);
  try {
    if (navigator.share) return await navigator.share({ title: 'Arena · M&M Estudos', text: texto, url: link });
    await navigator.clipboard.writeText(`${texto}\n${link}`);
    avisoSim('Convite copiado! É só colar no grupo.');
  } catch (e) {  }
}

async function comecarArena() {
  try { await postar(`/api/arena/salas/${arena.estado.codigo}/comecar`); }
  catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

async function removerDaArena(id, nome) {
  if (!confirm(`Tirar ${nome} da sala?`)) return;
  try { await postar(`/api/arena/salas/${arena.estado.codigo}/remover`, { usuario_id: id }); }
  catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

function confirmarSaidaArena() {
  if (confirm('Sair da partida? O que você já fez continua no placar.')) sairDaArena();
}

async function sairDaArena() {
  const codigo = arena.codigo;
  fecharConexaoArena();
  arena.codigo = null; arena.estado = null;
  modoFoco(false);
  desenharInicioArena();
  try { await postar(`/api/arena/salas/${codigo}/sair`); } catch (e) {  }
}

function desenharQuestaoArena(alvo) {
  const e = arena.estado;
  const q = e.questao;
  const resultado = e.estado === 'resultado';
  const podeResponder = e.estado === 'resposta' && e.jogando && !e.minha;
  const alternativas = q.alternativas || ['', '', '', '', ''];
  const minha = e.minha ? e.minha.alternativa : null;
  let aviso = '';
  if (resultado && e.jogando) {
    aviso = !e.minha ? `<div class="aviso-arena ruim">O tempo acabou! A certa era a ${LETRAS[q.correta]}.</div>`
      : e.minha.acertou ? `<div class="aviso-arena bom">Acertou! +${e.minha.ganhou} pontos${(e.jogadores.find(j => j.eu) || {}).seguidas >= 2 ? ` · <svg class="ic" aria-hidden="true"><use href="#i-fogo"></use></svg> ${(e.jogadores.find(j => j.eu) || {}).seguidas} seguidas` : ''}</div>`
      : `<div class="aviso-arena ruim">Não foi dessa vez. A certa era a ${LETRAS[q.correta]}. Ela volta para a sua revanche.</div>`;
    if (e.minha && e.minha.acertou) soltarConfete();
  } else if (resultado) {
    aviso = `<div class="aviso-arena neutro">A certa era a ${LETRAS[q.correta]}.</div>`;
  } else if (e.minha) {
    aviso = '<div class="aviso-arena neutro">Resposta enviada! Esperando os outros…</div>';
  }
  alvo.innerHTML = `<div class="topo-arena">
      <button class="btn-sair" onclick="confirmarSaidaArena()" title="Sair da partida" aria-label="Sair da partida">✕</button>
      <div class="onde" style="margin-right:auto">Questão ${e.rodada + 1} de ${e.total}<small>${escapar(q.area || '')} · ENEM ${q.ano} · ${NOMES_NIVEL_ARENA[q.nivel] || ''} · ${q.tempo} s</small></div>
      ${resultado ? '' : '<div class="relogio-arena" id="relogio-arena"><span></span></div>'}
    </div>
    <div class="fase-arena" id="fase-arena">${resultado ? 'Resultado' : ''}</div>
    <section class="painel"><div class="enunciado">${formatarEnunciado(q.contexto)}</div></section>
    <div class="alts-arena">${alternativas.map((t, i) => {
      const classes = ['alt'];
      if (e.estado === 'leitura' || (minha !== null && i !== minha && !resultado)) classes.push('bloqueada');
      if (i === minha) classes.push('minha');
      if (resultado && i === q.correta) classes.push('certa');
      else if (resultado && i === minha) classes.push('errada');
      const votos = resultado && e.votos ? e.votos[i] : 0;
      return `<button class="${classes.join(' ')}" ${podeResponder ? '' : 'disabled'} onclick="responderArena(${i})">
        <span class="letra" style="background:${CORES_LETRAS[i]}">${LETRAS[i]}</span>
        <span>${e.estado === 'leitura' ? '<span class="pista">…</span>' : formatarEnunciado(t)}</span>
        ${votos ? `<span class="votos">${plural(votos, 'pessoa', 'pessoas')}</span>` : ''}</button>`;
    }).join('')}</div>
    ${aviso}
    <p class="pista" id="arena-responderam" style="margin-top:10px"></p>
    ${!e.jogando ? '<p class="pista">Você está só apresentando: projete esta tela para a turma.</p>' : ''}`;
  atualizarRespostasArena();
}

function atualizarRespostasArena() {
  const e = arena.estado;
  const el = document.getElementById('arena-responderam');
  if (!el || e.estado !== 'resposta') { if (el) el.textContent = ''; return; }
  const n = e.jogadores.filter(j => j.respondeu).length;
  el.textContent = `${n} de ${e.jogadores.length} já responderam`;
}

async function responderArena(i) {
  const e = arena.estado;
  if (!e || e.estado !== 'resposta' || e.minha) return;
  e.minha = { alternativa: i };
  arena.chave = null;
  desenharArena();
  try { await postar(`/api/arena/salas/${e.codigo}/responder`, { rodada: e.rodada, alternativa: i }); }
  catch (erro) { avisoSim(erro.daApi || SEM_SERVIDOR); }
}

function desenharPlacarArena(alvo) {
  const e = arena.estado;
  const ultima = e.rodada + 1 >= e.total;
  alvo.innerHTML = `<div class="cabecalho-secao"><h1>Placar</h1><p>${ultima ? 'Última rodada! Já já sai o pódio…' : `Depois da questão ${e.rodada + 1} de ${e.total}`}</p></div>
    <div class="placar-arena">${e.jogadores.slice(0, 15).map((j, i) => `<div class="linha-placar${j.eu ? ' eu' : ''}" style="animation-delay:${i * 40}ms">
      <span class="pos">${j.posicao}º</span>
      <span class="nome">${nomeComEmblema(j)}${j.seguidas >= 2 ? ` <span class="sobe"><svg class="ic" aria-hidden="true"><use href="#i-fogo"></use></svg>${j.seguidas}</span>` : ''}</span>
      <span class="mudou ${j.subiu > 0 ? 'sobe' : j.subiu < 0 ? 'desce' : ''}">${j.subiu > 0 ? `▲${j.subiu}` : j.subiu < 0 ? `▼${-j.subiu}` : ''}${j.ganhou ? ` +${j.ganhou}` : ''}</span>
      <span class="pts">${j.pontos}</span></div>`).join('')}</div>
    ${e.jogadores.length > 15 && !e.jogadores.slice(0, 15).some(j => j.eu) ? (() => { const eu = e.jogadores.find(j => j.eu); return eu ? `<p class="pista">Você está em ${eu.posicao}º com ${eu.pontos} pontos.</p>` : ''; })() : ''}
    <p class="pista" style="margin-top:14px">${ultima ? '' : 'A próxima questão começa sozinha.'}</p>`;
}

function desenharFimArena(alvo) {
  const e = arena.estado;
  const f = e.final || { podio: [], destaques: [], meu: null };
  const lugar = (i, classe, med) => f.podio[i] ? `<div class="degrau-arena ${classe}"><span class="med">${med}</span><b>${nomeComEmblema(f.podio[i])}</b><small>${f.podio[i].pontos} pts</small></div>` : '<div></div>';
  const m = f.meu;
  if (m && m.posicao === 1 && e.jogadores.length >= 2 && !arena.festejou) { arena.festejou = true; soltarConfete(); }
  alvo.innerHTML = `<div class="cabecalho-secao" style="text-align:center"><h1 style="justify-content:center">Fim de jogo!</h1></div>
    <div class="podio-arena">${lugar(1, 'p2', '🥈')}${lugar(0, 'p1', '🥇')}${lugar(2, 'p3', '🥉')}</div>
    ${m ? `<section class="painel">
      <b>${m.posicao}º lugar · ${m.acertos} de ${m.total} acertos · ${m.pontos} pontos</b>
      <ul class="vitorias-arena">${m.vitorias.map(v => `<li>${escapar(v)}</li>`).join('')}
        ${m.xp ? `<li>+${m.xp} XP${m.xp_limite ? ' · chegou no limite de XP da Arena hoje' : ''}</li>` : ''}</ul>
    </section>
    ${m.bau ? `<section class="painel bau" id="bau-arena">${m.bau.fechado ? `<p class="pista">${escapar(m.bau.motivo)}</p>`
      : arena.bauAberto ? htmlItemDoBau(m.bau)
      : `<button class="fechado" onclick="abrirBauArena()" aria-label="Abrir o baú"><svg class="ic" aria-hidden="true"><use href="#i-presente"></use></svg></button><p class="pista">Toque para abrir seu baú</p>`}</section>` : ''}
    ${m.erradas.length ? `<section class="painel"><b>Para revisar</b>
      <p class="pista" style="margin:4px 0 8px">Essas voltam em 2 dias para a sua revanche. Veja a explicação da comunidade:</p>
      <ul class="destaques-arena">${m.erradas.map(q => `<li>${escapar(q.area || '')} · ENEM ${q.ano}: a certa era a <b>${LETRAS[q.correta]}</b> ·
        <a href="#" onclick="event.preventDefault(); abrirDiscussao(${Number(q.id)})">ver discussão</a></li>`).join('')}</ul></section>` : ''}` : ''}
    ${f.destaques.length ? `<section class="painel"><b>Destaques</b><ul class="destaques-arena" style="margin-top:8px">${f.destaques.map(d => `<li>${escapar(d.texto)}</li>`).join('')}</ul></section>` : ''}
    <div class="acoes-arena">
      ${e.criador && !e.publica ? '<button class="acao" onclick="comecarArena()">Jogar de novo</button>' : ''}
      ${!e.criador && !e.publica ? `<span class="pista" style="align-self:center">Se ${escapar(e.criador_nome)} chamar a revanche, você joga daqui mesmo.</span>` : ''}
      <button class="acao discreta" onclick="sairDaArena()">Sair</button>
    </div>`;
}

function htmlItemDoBau(b) {
  const nomes = { comum: 'Comum', raro: 'Raro', epico: 'Épico' };
  return `<span class="item">${b.item.emoji}</span><b>${escapar(b.item.nome)}</b><br>
    <span class="raridade ${b.item.raridade}">${nomes[b.item.raridade]}</span>
    <p class="pista" style="margin:6px 0 0">${b.novo ? 'Novo na sua coleção! Use ao lado do seu nome na Arena.' : 'Você já tinha esse. Continue jogando para completar a coleção!'}</p>`;
}

function abrirBauArena() {
  arena.bauAberto = true;
  const m = arena.estado.final.meu;
  document.getElementById('bau-arena').innerHTML = htmlItemDoBau(m.bau);
  if (m.bau.item.raridade !== 'comum') soltarConfete();
}

let revanche = null;
async function abrirRevanche() {
  try { revanche = { questoes: (await api('/api/arena/revanche')).questoes, i: 0, acertos: 0, respondida: null }; }
  catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  if (!revanche.questoes.length) return avisoSim('Nenhuma revanche agora!');
  irPara('arena');
  desenharRevanche();
}

function desenharRevanche() {
  const alvo = document.getElementById('conteudo-arena');
  const q = revanche.questoes[revanche.i];
  if (!q) {
    alvo.innerHTML = `<div class="cabecalho-secao"><h1>Revanche</h1></div><section class="painel vazio"><span class="cara">${revanche.acertos ? '<svg class="ic" aria-hidden="true"><use href="#i-subir"></use></svg>' : '<svg class="ic" aria-hidden="true"><use href="#i-livro"></use></svg>'}</span>
      ${revanche.acertos ? `Você venceu ${plural(revanche.acertos, 'questão', 'questões')} que tinha errado!` : 'Essas ainda vão voltar. Errar e tentar de novo é como a matéria fixa.'}<br><br>
      <button class="acao" onclick="revanche = null; desenharInicioArena()">Voltar para a Arena</button></section>`;
    return;
  }
  const r = revanche.respondida;
  alvo.innerHTML = `<div class="topo-arena"><div class="onde">Revanche ${revanche.i + 1} de ${revanche.questoes.length}<small>${escapar(q.area || '')} · ENEM ${q.ano} · você errou essa na Arena</small></div></div>
    <section class="painel"><div class="enunciado">${formatarEnunciado(q.contexto)}</div></section>
    <div class="alts-arena">${q.alternativas.map((t, i) => {
      const c = ['alt'];
      if (r) { if (i === r.correta) c.push('certa'); else if (i === r.minha) c.push('errada'); else c.push('bloqueada'); }
      return `<button class="${c.join(' ')}" ${r ? 'disabled' : ''} onclick="responderRevanche(${i})"><span class="letra" style="background:${CORES_LETRAS[i]}">${LETRAS[i]}</span><span>${formatarEnunciado(t)}</span></button>`;
    }).join('')}</div>
    ${r ? `<div class="aviso-arena ${r.acertou ? 'bom' : 'ruim'}">${r.acertou ? 'Agora foi! Essa você venceu!' : `Ainda não. A certa é a ${LETRAS[r.correta]}; ela volta em 3 dias.`}</div>
      <div class="acoes-arena"><button class="acao" onclick="revanche.i++; revanche.respondida = null; desenharRevanche()">Continuar</button>
      <button class="acao discreta" onclick="abrirDiscussao(${Number(q.id)})">Ver explicações</button></div>` : ''}`;
}

async function responderRevanche(i) {
  const q = revanche.questoes[revanche.i];
  try {
    const r = await postar(`/api/arena/revanche/${q.id}`, { alternativa: i });
    revanche.respondida = { ...r, minha: i };
    if (r.acertou) { revanche.acertos++; soltarConfete(); }
    desenharRevanche();
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

const AJUDA = {
  arena: ['Arena', [
    '<b>Crie uma sala</b> e mande o código de 6 números para os amigos, ou <b>entre</b> com o código de alguém.',
    'Primeiro aparece o texto da questão para ler com calma. Depois abrem as alternativas e o relógio começa.',
    '<b>Acertar vale 600 pontos</b>, e responder rápido dá até mais 400. Acertos seguidos dão bônus. Errar não tira pontos.',
    '<b>Empate em pontos?</b> Ganha quem acertou mais questões; se ainda empatar, quem foi mais rápido somando o tempo das que acertou.',
    'No fim todo mundo ganha XP e abre um baú com um emblema. As questões que você errou voltam em 2 dias para a revanche.',
    'Todo dia às 19h30 tem a <b>Arena da noite</b>, aberta para toda a comunidade.'
  ]],
  treinar: ['Treinar', [
    'Toque em <b>Treino rápido</b> para 5 questões reais do ENEM (uns 10 minutos), ou escolha uma área.',
    'Depois de responder, você vê se acertou e pode abrir as <b>explicações da comunidade</b>.',
    'Com 5 questões ou mais numa área, aparece a sua <b>nota TRI</b> estimada, calculada como no ENEM.'
  ]],
  simulado: ['Simulado', [
    'É a prova do ENEM de um ano inteiro, com relógio, como no dia da prova.',
    'Dá para pausar e continuar depois. No fim sai a nota de cada área.'
  ]],
  comunidade: ['Comunidade', [
    'No alto ficam os <b>Reels</b>: vídeos curtos de estudo. Toque numa capa para assistir e use as setas para passar.',
    'Logo abaixo, os atalhos: <b>Salas de estudo</b> (estudar junto no mesmo relógio), <b>Perguntas</b> (tirar dúvida ou ajudar), <b>Redações</b> (mandar a sua e corrigir a dos outros) e <b>Grupos</b>.',
    'Mais embaixo: quem está estudando agora, as metas do dia e o que está rolando. Para voltar de qualquer parte, toque em <b>← Comunidade</b>.'
  ]]
};

function abrirAjuda(tema) {
  const [titulo, passos] = AJUDA[tema];
  const fundo = document.createElement('div');
  fundo.className = 'fundo-modal';
  fundo.onclick = ev => { if (ev.target === fundo) fundo.remove(); };
  fundo.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-label="Como funciona: ${titulo}">
    <div class="modal-topo"><h2>Como funciona</h2><button class="btn-sair" onclick="this.closest('.fundo-modal').remove()" aria-label="Fechar">✕</button></div>
    <ol class="ajuda-lista">${passos.map(p => `<li>${p}</li>`).join('')}</ol>
    <button class="acao" style="width:100%;margin-top:18px" onclick="this.closest('.fundo-modal').remove()">Entendi</button></div>`;
  document.body.appendChild(fundo);
}

function abrirPeloLink(abrir) {
  const [tipo, valor] = String(abrir).split(':');
  const id = Number(valor);
  if (tipo === 'pergunta' && id) return abrirPergunta(id);
  if (tipo === 'questao' && id) return abrirDiscussao(id);
  if (tipo === 'redacao' && id) return abrirRedacao(id);
  if (tipo === 'redacoes') return abrirRedacoes('estatisticas');
  if (tipo === 'sala' && valor) return entrarNaSala(valor);
  if (tipo === 'salas') return abrirComunidade('salas');
  if (tipo === 'comunidade') return abrirComunidade('agora');
  if (tipo === 'reels') return irPara('reels');
  if (tipo === 'treinar') return irPara('treinar');
  if (tipo === 'arena') return abrirArena();
  if (tipo === 'admin' && usuarioLogado && usuarioLogado.admin) {
    abrirConta('logado');
    return setTimeout(() => document.getElementById('painel-admin').scrollIntoView({ behavior: 'smooth' }), 600);
  }
  if (tipo === 'conversa' && id) return abrirConversa(id);
}

async function tratarLinkDeAviso(sessaoRestaurada) {
  const params = new URLSearchParams(location.search);
  const abrir = params.get('abrir');
  const descadastrar = params.get('descadastrar');
  const codigoArena = params.get('arena');
  if (!abrir && !descadastrar && !params.get('app') && !codigoArena) return;
  history.replaceState(null, '', location.pathname);
  if (codigoArena) {
    await sessaoRestaurada;
    if (usuarioLogado) return abrirArena(codigoArena);
    avisoTopo('Crie sua conta ou entre: depois disso você vai direto para a sala da Arena.', 'bom');
    recadoConta('Te chamaram para a Arena! Crie sua conta ou entre e você vai direto para a sala.', 'bom');
    return;
  }
  if (descadastrar) {
    try {
      const r = await fetch(`${API_URL}/api/avisos/descadastrar`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: descadastrar }) });
      const d = await r.json();
      avisoTopo(r.ok ? d.message : d.error, r.ok ? 'bom' : 'ruim');
    } catch (e) { avisoTopo(SEM_SERVIDOR, 'ruim'); }
    return;
  }
  await sessaoRestaurada;
  if (abrir && usuarioLogado) abrirPeloLink(abrir);
}

function verificarAPI() {
  const faixa = document.getElementById('faixa-status');
  const bolinha = document.getElementById('bolinha');
  const texto = document.getElementById('texto-status');
  const problema = msg => { faixa.classList.remove('escondido'); bolinha.className = 'bolinha ruim'; texto.textContent = msg; };
  fetch(`${API_URL}/api/health?banco=1`)
    .then(r => r.json())
    .then(d => {
      if (d.banco === 'conectado') faixa.classList.add('escondido');
      else problema('O site está com um problema no banco de dados. Tente de novo em instantes.');
    })
    .catch(() => {
      problema('O servidor está acordando (leva até 1 minuto). Já já funciona.');
      setTimeout(verificarAPI, 15000);
    });
}

iniciarTema();
aplicarImagemFundo();
aplicarEstilo(estiloGuardado());
ajustarMenuFixo();
carregarProgresso();
desenharTudo();
abrirConta('entrar', false);
if (document.documentElement.classList.contains('com-entrada') && !pc3d.ligar()) { livroEmPontos.ligar(); historia.ligar(); }
const CHAVE_INICIO = 'mm_inicio';
function abrirNaPaginaCerta(linkEspecial) {
  if (usuarioLogado) guardar(CHAVE_INICIO, totais().feitas >= 5 ? 'comunidade' : 'treinar');
  if (linkEspecial || !usuarioLogado || totais().feitas < 5) return;
  if (document.getElementById('tela-treinar').classList.contains('escondido')) return;
  if (document.documentElement.classList.contains('com-entrada') || document.querySelector('.fundo-modal:not(.escondido):not([id])')) return;
  abrirComunidade('agora');
}

const linkEspecial = [...new URLSearchParams(location.search).keys()].some(k => !['origem', 'convite'].includes(k) && !k.startsWith('utm_')) || Boolean(location.hash);
if (!linkEspecial && ler(CHAVE_TOKEN) && ler(CHAVE_INICIO) === 'comunidade' && !document.documentElement.classList.contains('com-entrada')) {
  try { usuarioLogado = usuarioLogado || JSON.parse(ler(CHAVE_USUARIO)); } catch (e) {}
  if (usuarioLogado) abrirComunidade('agora');
}
const sessao = restaurarSessao();
sessao.then(() => abrirNaPaginaCerta(linkEspecial)).catch(() => {});
tratarLinkDoEmail(sessao);
tratarLinkDeAviso(sessao);
sessao.then(() => setTimeout(async () => { if (!await talvezPerguntarTurma()) talvezMostrarVisita(); }, 800)).catch(() => {});
{
  const aulaDoLink = new URLSearchParams(location.search).get('aula');
  if (aulaDoLink && /^[a-z0-9-]{2,40}$/.test(aulaDoLink)) setTimeout(() => abrirAula(aulaDoLink), 300);
}
{
  const areaDoLink = new URLSearchParams(location.search).get('treinar');
  if (areaDoLink === 'redacao') setTimeout(() => abrirRedacoes(), 300);
  else if (AREAS.some(a => a.id === areaDoLink)) setTimeout(() => abrirMateria(areaDoLink), 300);
}
try { registrarUso('chegada', sessionStorage.getItem('mm_origem_visita') || 'direto'); } catch (e) {}
window.addEventListener('load', () => {
  verificarAPI(); carregarGoogle(); registrarServiceWorker(); desenharConviteApp();
});
