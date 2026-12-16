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
