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
var CHAVE_DA_CONTA = /^mm_(tema|cores|estilo|nivel_bloco|embalo_bloco|mentoria)$/;
var trazendoPreferencias = false, esperaPreferencias = null;
function preferenciasDoAparelho() {
  const p = {};
  ['mm_tema', 'mm_cores', 'mm_estilo', 'mm_nivel_bloco', 'mm_embalo_bloco', 'mm_mentoria'].forEach(c => { const v = ler(c); if (v != null) p[c] = v; });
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
  const planoDaConta = mentoriaDaConta(p.mm_mentoria);
  delete p.mm_mentoria;
  let mudou = false;
  trazendoPreferencias = true;
  for (const [c, v] of Object.entries(p)) {
    if (CHAVE_DA_CONTA.test(c) && typeof v === 'string' && ler(c) !== v) { guardar(c, v); mudou = true; }
  }
  if (planoDaConta) guardar('mm_mentoria', planoDaConta);
  trazendoPreferencias = false;
  if (planoDaConta) mentoriaChegou(); else if (ler('mm_mentoria')) avisarPreferencia();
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
