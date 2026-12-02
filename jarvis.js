// Modo Jarvis (teste): sólido 3D em holograma na frente da câmera, controlado com gestos da mão.
// Mão: MediaPipe Hand Landmarker (Google, roda no próprio aparelho; nada sai do celular). 3D: three.js r128.
import { FilesetResolver, HandLandmarker } from './aulas/vendor/mediapipe/vision_bundle.mjs';

const $ = id => document.getElementById(id);
const T = window.THREE;
const PI = 3.14;
const br = (n, c = 1) => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: c });

// ---------- sólidos (medidas em cm) ----------
// larg: o que a pinça muda (raio ou lado); alt: o que a mão aberta muda (altura). null = não tem.
const SOLIDOS = {
  cone: { nome: 'Cone', larg: ['r', 'Raio', 1, 6], alt: ['h', 'Altura', 2, 12], vol: m => PI * m.r ** 2 * m.h / 3, formula: 'V = π · r² · h ÷ 3', compara: true },
  cilindro: { nome: 'Cilindro', larg: ['r', 'Raio', 1, 6], alt: ['h', 'Altura', 2, 12], vol: m => PI * m.r ** 2 * m.h, formula: 'V = π · r² · h' },
  piramide: { nome: 'Pirâmide', larg: ['a', 'Lado', 2, 9], alt: ['h', 'Altura', 2, 12], vol: m => m.a ** 2 * m.h / 3, formula: 'V = a² · h ÷ 3', compara: true },
  cubo: { nome: 'Cubo', larg: ['a', 'Aresta', 2, 9], alt: null, vol: m => m.a ** 3, formula: 'V = a³' },
  esfera: { nome: 'Esfera', larg: ['r', 'Raio', 1, 6], alt: null, vol: m => 4 / 3 * PI * m.r ** 3, formula: 'V = 4/3 · π · r³' }
};
const INICIAIS = { r: 3, h: 6, a: 5 };
let tipo = 'cone', m = { ...INICIAIS }, cheio = 0, yaw = 0.6;

// ---------- cena 3D em holograma ----------
const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(2, devicePixelRatio));
renderer.domElement.id = 'tela3d';
document.body.insertBefore(renderer.domElement, $('maos'));
const cena = new T.Scene();
const camera = new T.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.set(0, 2.4, 10); camera.lookAt(0, 0.9, 0);
cena.add(new T.AmbientLight(0xffffff, 0.6));
const luz = new T.DirectionalLight(0xffffff, 0.8); luz.position.set(3, 6, 5); cena.add(luz);
const grupo = new T.Group(); grupo.position.y = 0.2; cena.add(grupo);
const ESC = 0.3;
const matHolo = new T.MeshStandardMaterial({ color: 0x4fd1ff, emissive: 0x0b6f99, emissiveIntensity: 0.6, transparent: true, opacity: 0.45, side: T.DoubleSide, depthWrite: false });
const matBorda = new T.LineBasicMaterial({ color: 0x9fe8ff, transparent: true, opacity: 0.95 });
const matFantasma = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.08, side: T.DoubleSide, depthWrite: false });
const matAgua = new T.MeshStandardMaterial({ color: 0x3b8fe0, emissive: 0x123a66, transparent: true, opacity: 0.7 });
const matMedida = new T.LineBasicMaterial({ color: 0xffd166 });
const rotulos = [];

function geometria() {
  if (tipo === 'cubo') return new T.BoxGeometry(m.a * ESC, m.a * ESC, m.a * ESC);
  if (tipo === 'cilindro') return new T.CylinderGeometry(m.r * ESC, m.r * ESC, m.h * ESC, 48);
  if (tipo === 'cone') return new T.ConeGeometry(m.r * ESC, m.h * ESC, 48);
  if (tipo === 'piramide') { const g = new T.ConeGeometry(m.a / Math.SQRT2 * ESC, m.h * ESC, 4); g.rotateY(Math.PI / 4); return g; }
  return new T.SphereGeometry(m.r * ESC, 40, 28);
}
const altura = () => (tipo === 'esfera' ? 2 * m.r : tipo === 'cubo' ? m.a : m.h) * ESC;
const linha = pts => new T.Line(new T.BufferGeometry().setFromPoints(pts.map(p => new T.Vector3(...p))), matMedida);
function medida(de, ate, texto, ouro = true) { grupo.add(linha([de, ate])); rotulos.push({ p: new T.Vector3((de[0] + ate[0]) / 2, (de[1] + ate[1]) / 2, (de[2] + ate[2]) / 2), texto, ouro }); }

function montar() {
  while (grupo.children.length) { const o = grupo.children[0]; o.traverse(x => x.geometry && x.geometry.dispose()); grupo.remove(o); }
  rotulos.length = 0;
  const S = SOLIDOS[tipo], h = altura(), geo = geometria();
  const corpo = new T.Mesh(geo, matHolo); corpo.position.y = h / 2; grupo.add(corpo);
  const borda = new T.LineSegments(new T.EdgesGeometry(geo, 25), matBorda); borda.position.y = h / 2; grupo.add(borda);
  // Medidas desenhadas no sólido.
  const R = (tipo === 'piramide' || tipo === 'cubo' ? m.a / 2 : m.r) * ESC;
  if (tipo === 'esfera') medida([0, h / 2, 0], [R, h / 2, 0], `r = ${br(m.r)} cm`);
  else if (tipo === 'cubo') { medida([-R, 0.01, R], [R, 0.01, R], `a = ${br(m.a)} cm`); }
  else {
    if (tipo === 'piramide') medida([-R, 0.01, R], [R, 0.01, R], `a = ${br(m.a)} cm`);
    else medida([0, 0.01, 0], [R, 0.01, 0], `r = ${br(m.r)} cm`);
    const x = R + 0.25; medida([x, 0, 0], [x, h, 0], `h = ${br(m.h)} cm`);
    grupo.add(linha([[x - .08, 0, 0], [x + .08, 0, 0]])); grupo.add(linha([[x - .08, h, 0], [x + .08, h, 0]]));
  }
  // Cone e pirâmide: o cilindro/prisma de mesma base e altura, para encher com água.
  if (S.compara) {
    const fan = tipo === 'cone' ? new T.CylinderGeometry(R, R, h, 48, 1, true) : new T.BoxGeometry(m.a * ESC, h, m.a * ESC);
    const f = new T.Mesh(fan, matFantasma); f.position.y = h / 2; grupo.add(f);
    const fb = new T.LineSegments(new T.EdgesGeometry(fan, 25), new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 })); fb.position.y = h / 2; grupo.add(fb);
    if (cheio > 0) {
      const nv = Math.min(1, cheio / 3) * h, k = 0.98;
      const ag = tipo === 'cone' ? new T.CylinderGeometry(R * k, R * k, nv, 48) : new T.BoxGeometry(m.a * ESC * k, nv, m.a * ESC * k);
      const w = new T.Mesh(ag, matAgua); w.position.y = nv / 2; grupo.add(w);
    }
  }
  enquadrar(R, h);
  painel();
}

// Afasta a câmera conforme o tamanho do sólido, para ele caber entre o placar de cima e os botões de baixo.
function enquadrar(R, h) {
  const tam = Math.max(2 * R + 0.6, h), alvoY = h / 2 + 0.2;
  const piso = camera.aspect > 1.2 ? 4.6 : 6.5; // telas largas (notebook, celular deitado): chega mais perto
  const dist = Math.max(piso, tam * 3.1 / Math.min(1, camera.aspect * 1.6));
  camera.position.set(0, alvoY + dist * 0.18, dist); camera.lookAt(0, alvoY - tam * 0.12, 0);
}

function painel() {
  const S = SOLIDOS[tipo], v = S.vol(m);
  $('nome-solido').textContent = S.nome;
  $('volume').textContent = `${br(v)} cm³`;
  $('formula').textContent = S.compara ? `${S.formula} · água: ${Math.min(cheio, 3)}/3` : S.formula;
  $('ajuda').innerHTML = `🤏 Pinça: <b>${S.larg[1].toLowerCase()}</b>` + (S.alt ? ` · ✋ subir/descer: <b>altura</b>` : '') + ' · ✋ para os lados: <b>girar</b>' + (S.compara ? ' · ✊ fechar: <b>despejar água</b>' : '');
  // Controles na tela (para quem não quiser usar a mão).
  const ctl = [S.larg, S.alt].filter(Boolean);
  $('controles-tela').innerHTML = ctl.map(([k, nome, mi, ma]) => `<label>${nome}<input type="range" data-k="${k}" min="${mi}" max="${ma}" step="0.5" value="${m[k]}"><span>${br(m[k])} cm</span></label>`).join('')
    + (S.compara ? '<button type="button" id="b-despejar">💧 Despejar</button>' : '');
  $('controles-tela').querySelectorAll('input').forEach(i => i.addEventListener('input', () => { m[i.dataset.k] = Number(i.value); cheio = 0; montar(); }));
  const bd = $('b-despejar'); if (bd) bd.addEventListener('click', despejar);
}

function despejar() { if (!SOLIDOS[tipo].compara || cheio >= 3) return; cheio++; montar(); falar(cheio < 3 ? `💧 ${cheio}/3 do ${tipo === 'cone' ? 'cilindro' : 'prisma'}` : `💧 3 ${SOLIDOS[tipo].nome.toLowerCase()}s enchem: por isso o ÷ 3!`); }
$('b-zerar').addEventListener('click', () => { cheio = 0; montar(); });
$('solidos').innerHTML = Object.entries(SOLIDOS).map(([id, s]) => `<button type="button" data-t="${id}" aria-pressed="${id === tipo}">${s.nome}</button>`).join('');
$('solidos').querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => {
  tipo = b.dataset.t; m = { ...INICIAIS }; cheio = 0;
  $('solidos').querySelectorAll('[data-t]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); montar();
}));
$('b-tela').addEventListener('click', () => { const ab = $('controles-tela').classList.toggle('aberto'); $('b-tela').setAttribute('aria-pressed', String(ab)); });

// ---------- desenho a cada quadro ----------
const vec = new T.Vector3();
function redimensionar() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); maos.width = w * devicePixelRatio; maos.height = h * devicePixelRatio; montar(); }
addEventListener('resize', redimensionar);
function desenharRotulos() {
  const W = innerWidth, H = innerHeight;
  const html = rotulos.map(r => {
    vec.copy(r.p); grupo.localToWorld(vec); vec.project(camera);
    if (vec.z > 1) return '';
    return `<span class="rotulo${r.ouro ? ' ouro' : ''}" style="left:${(vec.x * .5 + .5) * W}px;top:${(-vec.y * .5 + .5) * H - 14}px">${r.texto}</span>`;
  }).join('');
  $('rotulos').innerHTML = html;
}

// ---------- mão: leitura dos gestos ----------
const maos = $('maos'), ctx = maos.getContext('2d');
const LIGACOES = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [17, 18], [18, 19], [19, 20], [0, 17]];
const d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, (a.z - b.z) * 0.5);
const esticado = (L, ponta, junta) => d(L[0], L[ponta]) > d(L[0], L[junta]) * 1.12;
const suave = { larg: null, alt: null };
let modoAnterior = '', inicioPunho = 0, punhoUsado = false, recado = '', recadoAte = 0, espelho = false;
function falar(t) { recado = t; recadoAte = performance.now() + 2200; }
const mapear = (v, a, b, mi, ma) => mi + Math.min(1, Math.max(0, (v - a) / (b - a))) * (ma - mi);

function lerGesto(L) {
  const S = SOLIDOS[tipo], palma = d(L[0], L[9]) || 1e-3;
  const indic = esticado(L, 8, 6), medio = esticado(L, 12, 10), anelar = esticado(L, 16, 14), mindinho = esticado(L, 20, 18);
  const pinca = d(L[4], L[8]) / palma;
  let modo;
  if (indic && medio && anelar && mindinho) modo = 'aberta';
  else if (!indic && !medio && !anelar && !mindinho) modo = 'punho';
  else if (!medio && !anelar && !mindinho) modo = 'pinca';
  else modo = 'outro';
  let mudou = false;
  if (modo === 'pinca') {
    const [k, , mi, ma] = S.larg, alvo = Math.round(mapear(pinca, 0.18, 1.0, mi, ma) * 2) / 2;
    suave.larg = suave.larg === null ? alvo : suave.larg + (alvo - suave.larg) * 0.35;
    const v = Math.round(suave.larg * 2) / 2; if (v !== m[k]) { m[k] = v; mudou = true; }
  } else suave.larg = null;
  if (modo === 'aberta') {
    const cy = L[9].y, cx = espelho ? 1 - L[9].x : L[9].x;
    if (S.alt) {
      const [k, , mi, ma] = S.alt, alvo = mapear(1 - cy, 0.25, 0.8, mi, ma);
      suave.alt = suave.alt === null ? alvo : suave.alt + (alvo - suave.alt) * 0.3;
      const v = Math.round(suave.alt * 2) / 2; if (v !== m[k]) { m[k] = v; mudou = true; }
    }
    const lado = cx - 0.5; if (Math.abs(lado) > 0.12) yaw += lado * 0.06;
  } else suave.alt = null;
  // Punho fechado por um instante = despejar uma vez (abre a mão para despejar de novo).
  const agora = performance.now();
  if (modo === 'punho') { if (modoAnterior !== 'punho') { inicioPunho = agora; punhoUsado = false; } if (!punhoUsado && agora - inicioPunho > 350) { punhoUsado = true; despejar(); } }
  modoAnterior = modo;
  if (mudou) { cheio = 0; montar(); }
  const texto = { pinca: `🤏 <b>Pinça</b>: ${S.larg[1].toLowerCase()} ${br(m[S.larg[0]])} cm`, aberta: S.alt ? `✋ <b>Mão aberta</b>: altura ${br(m[S.alt[0]])} cm` : '✋ <b>Mão aberta</b>: vá para os lados para girar', punho: S.compara ? '✊ <b>Mão fechada</b>: despejando' : '✊ Mão fechada', outro: '✋ Mão vista. Faça a pinça, abra ou feche a mão.' }[modo];
  $('gesto').innerHTML = agora < recadoAte ? recado : texto;
}

function desenharMao(L) {
  const W = maos.width, H = maos.height;
  ctx.clearRect(0, 0, W, H);
  if (!L) return;
  ctx.lineWidth = 3 * devicePixelRatio; ctx.strokeStyle = 'rgba(79,209,255,.85)'; ctx.fillStyle = '#ffd166';
  // O vídeo usa object-fit: cover; aqui a mão é desenhada na mesma escala.
  const v = $('video'), vw = v.videoWidth || W, vh = v.videoHeight || H, esc = Math.max(W / vw, H / vh), ox = (W - vw * esc) / 2, oy = (H - vh * esc) / 2;
  const P = p => [ox + p.x * vw * esc, oy + p.y * vh * esc];
  ctx.beginPath(); LIGACOES.forEach(([a, b]) => { const [x1, y1] = P(L[a]), [x2, y2] = P(L[b]); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); }); ctx.stroke();
  L.forEach((p, i) => { const [x, y] = P(p); ctx.beginPath(); ctx.arc(x, y, (i === 4 || i === 8 ? 6 : 3.5) * devicePixelRatio, 0, 7); ctx.fill(); });
}

// ---------- câmera e laço principal ----------
let detector = null, fluxo = null, frente = false, ultimoTempo = -1, espelhoManual = null;
// Espelha quando a câmera é a da frente (celular) ou uma webcam de notebook/computador, que não informa o lado:
// assim a mão na tela se move para o mesmo lado da mão de verdade. Só a câmera de trás (celular) fica sem espelho.
function espelharAgora(lado) { espelho = espelhoManual !== null ? espelhoManual : lado !== 'environment'; $('video').classList.toggle('espelho', espelho); maos.classList.toggle('espelho', espelho); $('b-espelho').setAttribute('aria-pressed', String(espelho)); }
async function abrirCamera() {
  if (fluxo) fluxo.getTracks().forEach(t => t.stop());
  fluxo = await navigator.mediaDevices.getUserMedia({ video: { facingMode: frente ? 'user' : 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
  const v = $('video'); v.srcObject = fluxo; await v.play();
  const lado = (fluxo.getVideoTracks()[0].getSettings() || {}).facingMode; // 'user', 'environment' ou nada (webcam de computador)
  espelharAgora(lado); window.__ladoCamera = lado || 'nenhum';
}
async function criarDetector() {
  const arquivos = await FilesetResolver.forVisionTasks('aulas/vendor/mediapipe/wasm');
  const opcoes = delegate => ({ baseOptions: { modelAssetPath: 'aulas/vendor/mediapipe/hand_landmarker.task', delegate }, runningMode: 'VIDEO', numHands: 1, minHandDetectionConfidence: 0.6, minTrackingConfidence: 0.5 });
  try { return await HandLandmarker.createFromOptions(arquivos, opcoes('GPU')); }
  catch (e) { return await HandLandmarker.createFromOptions(arquivos, opcoes('CPU')); }
}
function quadro() {
  const v = $('video');
  if (detector && v.readyState >= 2 && v.currentTime !== ultimoTempo) {
    ultimoTempo = v.currentTime;
    let L = null;
    try { const r = detector.detectForVideo(v, performance.now()); L = r.landmarks && r.landmarks[0]; } catch (e) { /* quadro perdido */ }
    if (L) lerGesto(L); else $('gesto').innerHTML = performance.now() < recadoAte ? recado : 'Mostre a mão para a câmera ✋';
    desenharMao(L);
  }
  grupo.rotation.y = yaw;
  renderer.render(cena, camera);
  desenharRotulos();
  requestAnimationFrame(quadro);
}
$('b-ligar').addEventListener('click', async () => {
  const st = $('status'); $('b-ligar').disabled = true;
  try {
    st.textContent = 'Abrindo a câmera…'; await abrirCamera();
    st.textContent = 'Carregando o reconhecimento da mão (uns 15 MB, só na primeira vez)…'; detector = await criarDetector();
    $('capa').hidden = true;
  } catch (e) {
    $('b-ligar').disabled = false;
    st.textContent = e && e.name === 'NotAllowedError' ? 'Sem permissão para a câmera. Libere a câmera para o site e tente de novo.' : 'Não consegui ligar a câmera ou o reconhecimento da mão neste aparelho. Tente no Chrome (Android) ou Safari (iPhone).';
  }
});
$('b-espelho').addEventListener('click', () => { espelhoManual = !espelho; espelharAgora(); });
$('b-camera').addEventListener('click', async () => { frente = !frente; try { await abrirCamera(); } catch (e) { frente = !frente; } });

if (location.search.includes('teste')) window.__jarvis = { lerGesto, get m() { return m; }, get cheio() { return cheio; }, get yaw() { return yaw; }, set espelho(v) { espelho = v; }, trocar: t => document.querySelector(`[data-t="${t}"]`).click(), zerar: () => { suave.larg = suave.alt = null; modoAnterior = ''; } };
redimensionar(); quadro();
