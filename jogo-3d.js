// Conta Turbo, visuais "atletismo" e "espaco" com 3D (jogo.html?tema=atletismo&3d=1 ou ?tema=espaco&3d=1). Usa o Three.js r128 guardado em
// aulas/vendor/. Só é carregado por jogo.js depois que o jogo está pronto e se o aparelho aguenta (pode3D).
// Duas cenas: a pista de estádio no topo (corre na velocidade escolhida; arrastar inclina a câmera) e a medalha
// do resultado (gira sozinha; arrastar gira com o dedo). Pausa fora da tela e com a aba escondida.
(function (raiz) {
  'use strict';
  const THREE = raiz.THREE;
  const html = document.documentElement;
  const DPR = Math.min(raiz.devicePixelRatio || 1, 1.5);
  const VELOCIDADE = { calma: 0.18, normal: 0.42, turbo: 0.95 }; // voltas de textura por segundo

  // Textura da pista: tartan com raias brancas, numeradas na largada.
  function texturaDaPista() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 1024;
    const g = c.getContext('2d');
    g.fillStyle = '#b9472d'; g.fillRect(0, 0, 512, 1024);
    for (let i = 0; i < 2400; i++) { // granulado do emborrachado
      g.fillStyle = Math.random() < 0.5 ? 'rgba(0,0,0,.07)' : 'rgba(255,255,255,.05)';
      g.fillRect(Math.random() * 512, Math.random() * 1024, 2, 2);
    }
    g.fillStyle = '#f6f1e9';
    for (let r = 0; r <= 6; r++) g.fillRect(16 + r * 80 - 3, 0, 6, 1024);
    g.font = '900 64px "Big Shoulders Display", Impact, sans-serif'; g.textAlign = 'center';
    for (let r = 0; r < 6; r++) g.fillText(String(r + 1), 56 + r * 80, 980);
    g.fillRect(16, 900, 480, 8); // linha de largada
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 3);
    t.anisotropy = 4;
    return t;
  }

  function cenaDaPista(canvas) {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(DPR);
    const cena = new THREE.Scene();
    cena.fog = new THREE.Fog(0x2b1f3a, 18, 70);
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 120);
    camera.position.set(0, 2.3, 7);
    const tex = texturaDaPista();
    const pista = new THREE.Mesh(new THREE.PlaneGeometry(12, 120), new THREE.MeshBasicMaterial({ map: tex }));
    pista.rotation.x = -Math.PI / 2; pista.position.z = -50;
    cena.add(pista);
    const grama = new THREE.Mesh(new THREE.PlaneGeometry(200, 160), new THREE.MeshBasicMaterial({ color: 0x1f5a38 }));
    grama.rotation.x = -Math.PI / 2; grama.position.set(0, -0.02, -60);
    cena.add(grama);
    // Barreiras que vêm na direção da câmera.
    const barreiras = [];
    const branco = new THREE.MeshBasicMaterial({ color: 0xf6f1e9 }), preto = new THREE.MeshBasicMaterial({ color: 0x16181b });
    for (let i = 0; i < 6; i++) {
      const b = new THREE.Group();
      const trave = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.16, 0.08), i % 2 ? branco : preto);
      trave.position.y = 0.95; b.add(trave);
      for (const x of [-0.7, 0.7]) { const pe = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.95, 0.06), branco); pe.position.set(x, 0.47, 0); b.add(pe); }
      b.position.set([-4.69, -2.81, -0.94, 0.94, 2.81, 4.69][(i * 2) % 6], 0, -10 - i * 9); // no meio de uma raia
      cena.add(b); barreiras.push(b);
    }
    // Refletores do estádio ao fundo.
    const luzes = new THREE.Points(
      new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-14, 9, -60, -9, 10, -64, 9, 10, -64, 14, 9, -60, -20, 8, -48, 20, 8, -48], 3)),
      new THREE.PointsMaterial({ color: 0xfff2c4, size: 1.6, sizeAttenuation: true }));
    cena.add(luzes);

    let inclina = 0, alvo = 0, ultimo = performance.now(), ativo = true, quadro = 0;
    function tamanho() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    }
    function passo(agora) {
      quadro = 0;
      if (!ativo) return;
      const dt = Math.min(0.05, (agora - ultimo) / 1000); ultimo = agora;
      const v = VELOCIDADE[html.dataset.ritmo] || VELOCIDADE.normal;
      tex.offset.y += v * dt;
      for (const b of barreiras) { b.position.z += v * dt * 40; if (b.position.z > 8) b.position.z -= 54; }
      inclina += (alvo - inclina) * Math.min(1, dt * 6);
      camera.position.x = inclina * 1.6; camera.lookAt(inclina * 0.6, 0.6, -12);
      renderer.render(cena, camera);
      quadro = requestAnimationFrame(passo);
    }
    function ligar(sim) { ativo = sim; if (sim && !quadro) { ultimo = performance.now(); quadro = requestAnimationFrame(passo); } }
    // Arrastar inclina a câmera (até ±1).
    let inicio = null;
    canvas.addEventListener('pointerdown', e => { inicio = { x: e.clientX, a: alvo }; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => { if (inicio) alvo = Math.max(-1, Math.min(1, inicio.a + (e.clientX - inicio.x) / 160)); });
    const soltar = () => { inicio = null; alvo = 0; };
    canvas.addEventListener('pointerup', soltar); canvas.addEventListener('pointercancel', soltar);
    new ResizeObserver(tamanho).observe(canvas);
    new IntersectionObserver(([e]) => { visivel = e.isIntersecting; conferir(); }).observe(canvas);
    document.addEventListener('visibilitychange', () => ligar(!document.hidden && (!html.dataset.tela || html.dataset.tela === 'tela-inicio')));
    new MutationObserver(() => ligar(!document.hidden && (!html.dataset.tela || html.dataset.tela === 'tela-inicio'))).observe(html, { attributes: true, attributeFilter: ['data-tela'] });
    tamanho(); ligar(true);
    canvas.classList.add('pronta');
  }

  // Medalha: disco com borda (torno), estrela em relevo e fita verde e amarela.
  const CORES = { 1: 0xa8612b, 2: 0xb9c2cc, 3: 0xc9971a };
  const BRILHO = { 1: 0xffd2a8, 2: 0xffffff, 3: 0xfff0b8 };
  let medalhaAtual = null;
  function medalha(canvas, estrelas) {
    if (medalhaAtual) { medalhaAtual(); medalhaAtual = null; }
    if (!estrelas) { canvas.classList.remove('pronta'); return; }
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(DPR);
    const cena = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50); camera.position.set(0, 0.2, 6.2);
    cena.add(new THREE.AmbientLight(0xffffff, 0.3));
    const sol = new THREE.DirectionalLight(0xffffff, 0.9); sol.position.set(3, 4, 5); cena.add(sol);
    const contra = new THREE.PointLight(0xffe6b0, 0.8); contra.position.set(-4, -2, 3); cena.add(contra);
    const metal = new THREE.MeshPhongMaterial({ color: CORES[estrelas], shininess: 70, specular: BRILHO[estrelas] });
    const grupo = new THREE.Group();
    const perfil = [[0, -0.12], [1.18, -0.12], [1.3, -0.04], [1.3, 0.04], [1.18, 0.12], [1.05, 0.12], [1.02, 0.07], [0, 0.07]].map(([x, y]) => new THREE.Vector2(x, y));
    const disco = new THREE.Mesh(new THREE.LatheGeometry(perfil, 64), metal);
    disco.rotation.x = Math.PI / 2; grupo.add(disco);
    const forma = new THREE.Shape();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.28 : 0.7, a = Math.PI / 2 + i * Math.PI / 5; forma[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
    const estrela = new THREE.Mesh(new THREE.ExtrudeGeometry(forma, { depth: 0.08, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }), metal);
    estrela.position.z = 0.06; grupo.add(estrela);
    const traseira = estrela.clone(); traseira.rotation.y = Math.PI; traseira.position.z = -0.06; grupo.add(traseira);
    const fita = new THREE.Group();
    for (const [x, cor] of [[-0.32, 0x157a35], [0.32, 0xd9ad00]]) {
      const lado = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 2.2), new THREE.MeshLambertMaterial({ color: cor, side: THREE.DoubleSide }));
      lado.position.set(x, 2.1, -0.15); lado.rotation.z = x < 0 ? -0.18 : 0.18; fita.add(lado);
    }
    cena.add(fita); cena.add(grupo);

    let giro = 0.6, angulo = -1.2, arrasto = null, vivo = true, quadro = 0, ultimo = performance.now();
    const w = canvas.clientWidth || 220, h = canvas.clientHeight || 220;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    function passo(agora) {
      if (!vivo) return;
      const dt = Math.min(0.05, (agora - ultimo) / 1000); ultimo = agora;
      if (!arrasto) { angulo += giro * dt; giro += (0.6 - giro) * Math.min(1, dt * 1.5); }
      grupo.rotation.y = angulo; grupo.position.y = Math.sin(agora / 900) * 0.05;
      renderer.render(cena, camera);
      quadro = requestAnimationFrame(passo);
    }
    const baixo = e => { arrasto = { x: e.clientX, a: angulo, t: performance.now() }; canvas.setPointerCapture(e.pointerId); };
    const move = e => { if (!arrasto) return; const novo = arrasto.a + (e.clientX - arrasto.x) / 60; giro = (novo - angulo) / Math.max(0.016, (performance.now() - arrasto.t) / 1000); angulo = novo; arrasto.t = performance.now(); };
    const solta = () => { arrasto = null; giro = Math.max(-12, Math.min(12, giro)); };
    canvas.addEventListener('pointerdown', baixo); canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', solta); canvas.addEventListener('pointercancel', solta);
    quadro = requestAnimationFrame(passo);
    canvas.classList.add('pronta');
    medalhaAtual = () => {
      vivo = false; cancelAnimationFrame(quadro);
      canvas.removeEventListener('pointerdown', baixo); canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', solta); canvas.removeEventListener('pointercancel', solta);
      cena.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
      renderer.dispose();
    };
  }

  // ===================== Espaço =====================
  function formaEstrela(r1, r2) {
    const f = new THREE.Shape();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? r2 : r1, a = Math.PI / 2 + i * Math.PI / 5; f[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
    return f;
  }
  function texturaBrilho(cor) {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.25, cor); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }
  // Brilho que soma luz sem apagar o fundo da página (o canvas é transparente): soma a cor e não mexe no alfa.
  function aditivo(m) {
    m.blending = THREE.CustomBlending; m.blendEquation = THREE.AddEquation;
    m.blendSrc = THREE.SrcAlphaFactor; m.blendDst = THREE.OneFactor;
    m.blendSrcAlpha = THREE.ZeroFactor; m.blendDstAlpha = THREE.OneFactor;
    m.transparent = true; m.depthWrite = false; return m;
  }
  // Ruído suave (value noise) para as texturas procedurais.
  function ruido2D(semente) {
    const T = new Float32Array(256 * 256); let x = semente * 9301 + 49297;
    for (let i = 0; i < T.length; i++) { x = (x * 9301 + 49297) % 233280; T[i] = x / 233280; }
    const v = (i, j) => T[(j & 255) * 256 + (i & 255)];
    const s = t => t * t * (3 - 2 * t);
    const base = (px, py) => { const i = Math.floor(px), j = Math.floor(py), fx = s(px - i), fy = s(py - j);
      const a = v(i, j) + (v(i + 1, j) - v(i, j)) * fx, b = v(i, j + 1) + (v(i + 1, j + 1) - v(i, j + 1)) * fx; return a + (b - a) * fy; };
    return (px, py, oit = 4) => { let soma = 0, amp = 0.5, f = 1; for (let o = 0; o < oit; o++) { soma += base(px * f, py * f) * amp; amp /= 2; f *= 2; } return soma; };
  }

  // Fogo do motor: cone com shader. Perto do bocal é quase branco-azulado, depois laranja, e some na ponta;
  // um ruído que corre para trás faz a chama tremular, e a borda do cone fica macia (sem contorno duro).
  const FOGO_VS = 'varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 p = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }';
  const FOGO_FS = [
    'uniform float tempo; uniform float forca; uniform vec3 corPerto; uniform vec3 corLonge; varying vec2 vUv; varying vec3 vN; varying vec3 vV;',
    'float h(float n){ return fract(sin(n) * 43758.5453); }',
    'float r(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); float n = i.x + i.y*57.0; return mix(mix(h(n),h(n+1.0),f.x), mix(h(n+57.0),h(n+58.0),f.x), f.y); }',
    'void main(){',
    '  float t = vUv.y;', // 0 no bocal, 1 na ponta
    '  float n = r(vec2(vUv.x * 8.0, t * 6.0 - tempo * 14.0)) * 0.6 + r(vec2(vUv.x * 17.0, t * 13.0 - tempo * 23.0)) * 0.4;',
    '  float corpo = pow(1.0 - t, 1.7) * (0.55 + 0.6 * n);',
    '  float lado = pow(abs(dot(normalize(vN), normalize(vV))), 1.6);',
    '  vec3 c = mix(corLonge, corPerto, smoothstep(0.25, 0.95, 1.0 - t));',
    '  gl_FragColor = vec4(c, clamp(corpo * lado * forca, 0.0, 1.0));',
    '}'].join('\n');
  function criarFogo(raio, comprimento, corPerto, corLonge) {
    const geo = new THREE.ConeGeometry(raio, comprimento, 24, 6, true);
    geo.rotateX(-Math.PI / 2); geo.translate(0, 0, -comprimento / 2); // base no bocal (z = 0), ponta para trás
    return new THREE.Mesh(geo, aditivo(new THREE.ShaderMaterial({
      uniforms: { tempo: { value: 0 }, forca: { value: 1 }, corPerto: { value: new THREE.Color(corPerto) }, corLonge: { value: new THREE.Color(corLonge) } },
      vertexShader: FOGO_VS, fragmentShader: FOGO_FS, side: THREE.DoubleSide
    })));
  }

  // Nave: caça espacial com fuselagem achatada, cabine de vidro, asas delta com bordas arredondadas,
  // dois motores laterais e um central, deriva, faixa laranja e luzes de navegação que piscam. Nariz para +z.
  function criarNave() {
    const raizNave = new THREE.Group();
    const casco = new THREE.MeshPhongMaterial({ color: 0xf1f4ff, specular: 0xc8d6ff, shininess: 90 });
    const grafite = new THREE.MeshPhongMaterial({ color: 0x5664a8, emissive: 0x0d1430, specular: 0x9fb0f0, shininess: 60 });
    const laranja = new THREE.MeshPhongMaterial({ color: 0xff8a3d, emissive: 0x3a1500, specular: 0xffd0a0, shininess: 70 });
    const vidro = new THREE.MeshPhongMaterial({ color: 0x0b1840, emissive: 0x05203a, specular: 0xffffff, shininess: 160 });
    const metal = new THREE.MeshPhongMaterial({ color: 0x8a92b4, specular: 0xffffff, shininess: 110 });
    const quente = new THREE.MeshBasicMaterial({ color: 0xffc58a });
    const add = (geo, mat, x = 0, y = 0, z = 0, sy = 1) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.scale.y = sy; raizNave.add(m); return m; };
    // Fuselagem (perfil girado no torno, depois achatada em cima e embaixo).
    const perfil = [[0, -1.95], [0.3, -1.93], [0.43, -1.55], [0.48, -0.6], [0.47, 0.3], [0.39, 1.0], [0.25, 1.6], [0.1, 2.05], [0, 2.2]];
    const fus = new THREE.LatheGeometry(perfil.map(([r, y]) => new THREE.Vector2(r, y)), 40); fus.rotateX(Math.PI / 2);
    add(fus, casco, 0, 0, 0, 0.8);
    const faixa = new THREE.CylinderGeometry(0.485, 0.485, 0.18, 40, 1, true); faixa.rotateX(Math.PI / 2);
    add(faixa, laranja, 0, 0, -0.15, 0.8);
    const ponta = new THREE.CylinderGeometry(0.255, 0.39, 0.14, 40, 1, true); ponta.rotateX(Math.PI / 2);
    add(ponta, laranja, 0, 0, 1.3, 0.8);
    // Cabine.
    const cab = add(new THREE.SphereGeometry(0.3, 28, 18), vidro, 0, 0.27, 0.72); cab.scale.set(0.72, 0.58, 1.9);
    // Asas delta (extrudadas com chanfro) e a ponteira laranja.
    // Cada asa é desenhada já do seu lado (espelhar com escala inverteria a luz de uma delas).
    const geoDaAsa = lado => {
      const a = new THREE.Shape(); a.moveTo(lado * 0.3, 0.75); a.lineTo(lado * 2.05, -1.05); a.lineTo(lado * 2.1, -1.42); a.lineTo(lado * 0.3, -1.5); a.closePath();
      const g = new THREE.ExtrudeGeometry(a, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.03, bevelSegments: 2 });
      g.rotateX(Math.PI / 2); g.translate(0, -0.02, 0); return g;
    };
    add(geoDaAsa(1), grafite, 0, -0.06, 0).rotation.z = 0.07;
    add(geoDaAsa(-1), grafite, 0, -0.06, 0).rotation.z = -0.07;
    const luzes = [];
    for (const lado of [1, -1]) {
      add(new THREE.BoxGeometry(0.07, 0.08, 0.5), laranja, lado * 2.1, 0.08, -1.2);
      luzes.push(add(new THREE.SphereGeometry(0.055, 10, 8), new THREE.MeshBasicMaterial({ color: lado > 0 ? 0x5ef0b0 : 0xff4d6a }), lado * 2.12, 0.08, -0.92));
      // Motor lateral (nacele) com bocal e brilho quente lá dentro.
      const nac = new THREE.CylinderGeometry(0.19, 0.23, 1.5, 28); nac.rotateX(Math.PI / 2);
      add(nac, metal, lado * 0.66, -0.1, -1.1);
      const anelNac = new THREE.TorusGeometry(0.2, 0.035, 8, 28); add(anelNac, laranja, lado * 0.66, -0.1, -0.36);
      const boc = new THREE.CylinderGeometry(0.2, 0.16, 0.2, 28, 1, true); boc.rotateX(Math.PI / 2);
      add(boc, grafite, lado * 0.66, -0.1, -1.94);
      add(new THREE.CircleGeometry(0.17, 24), quente, lado * 0.66, -0.1, -1.9).rotation.y = Math.PI;
    }
    add(new THREE.CircleGeometry(0.28, 28), quente, 0, 0, -1.94, 0.8).rotation.y = Math.PI;
    // Deriva (aleta de cima).
    const der = new THREE.Shape(); der.moveTo(-1.9, 0); der.lineTo(-0.85, 0); der.lineTo(-1.45, 0.8); der.lineTo(-1.85, 0.82); der.closePath();
    const geoDer = new THREE.ExtrudeGeometry(der, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1 });
    geoDer.rotateY(-Math.PI / 2); geoDer.translate(0.025, 0.22, 0);
    add(geoDer, grafite);
    add(new THREE.BoxGeometry(0.07, 0.07, 0.42), laranja, 0, 1.04, -1.65);
    // Chamas: duas dos motores laterais e uma maior do central, cada uma com um núcleo azulado e um brilho no bocal.
    const fogos = [], bocais = [];
    const brilho = texturaBrilho('rgba(255,150,70,1)');
    [[0.66, -0.1, -1.98, 0.17, 2.2], [-0.66, -0.1, -1.98, 0.17, 2.2], [0, 0, -1.98, 0.24, 2.7]].forEach(([x, y, z, r, c]) => {
      const fora = criarFogo(r, c, 0xffd9a0, 0xff5a1a); fora.position.set(x, y, z); raizNave.add(fora); fogos.push([fora, c]);
      const nucleo = criarFogo(r * 0.55, c * 0.5, 0xeaf6ff, 0x7fc8ff); nucleo.position.set(x, y, z); raizNave.add(nucleo); fogos.push([nucleo, c * 0.5]);
      const s = new THREE.Sprite(aditivo(new THREE.SpriteMaterial({ map: brilho, opacity: 0.4 })));
      s.scale.setScalar(r * 3.4); s.position.set(x, y, z - 0.1); raizNave.add(s);
      bocais.push(new THREE.Vector3(x, y, z - 0.2));
    });
    raizNave.userData.bocais = bocais;
    raizNave.userData.atualizar = (tempo, forca = 1) => {
      fogos.forEach(([f], i) => {
        f.material.uniforms.tempo.value = tempo + i * 0.37; f.material.uniforms.forca.value = forca;
        f.scale.set(1, 1, (0.88 + 0.08 * Math.sin(tempo * 37 + i * 1.7) + 0.05 * Math.sin(tempo * 89 + i)) * (0.6 + 0.4 * forca));
      });
      const pisca = (tempo % 1.4) < 0.12;
      luzes.forEach(l => { l.visible = pisca; });
    };
    return raizNave;
  }

  // Saturno: faixas finas e suaves por latitude, polos um pouco mais escuros, ondulação leve.
  function texturaSaturno() {
    const L = 512, A = 256, c = document.createElement('canvas'); c.width = L; c.height = A;
    const g = c.getContext('2d'), img = g.createImageData(L, A), n = ruido2D(11);
    const pal = [[196, 166, 118], [222, 198, 150], [239, 221, 178], [214, 183, 130], [233, 213, 168]];
    for (let y = 0; y < A; y++) for (let x = 0; x < L; x++) {
      const u = x / L, lat = y / A;
      const l = lat + (n(u * 8, lat * 4, 3) - 0.5) * 0.014;
      let b = 0.5 + 0.2 * Math.sin(l * 61) + 0.16 * Math.sin(l * 23 + 1.3) + 0.1 * Math.sin(l * 137 + 0.4);
      b = Math.max(0, Math.min(0.999, b)) * (pal.length - 1);
      const k = Math.floor(b), f = b - k, c1 = pal[k], c2 = pal[k + 1];
      const polo = Math.pow(Math.abs(l - 0.5) * 2, 5) * 0.55, grao = 0.96 + 0.08 * n(u * 60, l * 90, 1);
      const o = (y * L + x) * 4;
      for (let q = 0; q < 3; q++) img.data[o + q] = Math.min(255, ((c1[q] + (c2[q] - c1[q]) * f) * (1 - polo) + [118, 128, 146][q] * polo) * grao);
      img.data[o + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
  }
  // Anéis de Saturno: anel C (fraco), B (o mais claro), a divisão de Cassini, anel A e a falha de Encke.
  function texturaAnel() {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 4;
    const g = c.getContext('2d'), n = ruido2D(3);
    for (let x = 0; x < 1024; x++) {
      const r = x / 1024, fino = 0.75 + 0.25 * n(r * 160, 0.5, 2);
      let a, cor;
      if (r < 0.22) { a = 0.12 + r * 0.9; cor = [150, 132, 110]; }            // C
      else if (r < 0.58) { a = 0.78 + 0.18 * n(r * 50, 1.5, 2); cor = [236, 216, 172]; } // B
      else if (r < 0.65) { a = 0.06; cor = [120, 100, 80]; }                  // Cassini
      else if (r < 0.9) { a = 0.55 + 0.15 * n(r * 40, 2.5, 2); cor = [214, 192, 150]; } // A
      else if (r < 0.915) { a = 0.05; cor = [120, 100, 80]; }                 // Encke
      else { a = 0.45 * (1 - (r - 0.915) / 0.085); cor = [205, 185, 145]; }
      g.fillStyle = `rgba(${cor.map(v => Math.round(v * fino)).join(',')},${(a * fino).toFixed(3)})`; g.fillRect(x, 0, 1, 4);
    }
    return new THREE.CanvasTexture(c);
  }
  // O anel recebe a sombra do planeta: o pedaço atrás do planeta (do lado oposto ao sol) fica escuro.
  function criarAnel(dentro, fora, sol) {
    return new THREE.Mesh(new THREE.RingGeometry(dentro, fora, 160, 1), new THREE.ShaderMaterial({
      uniforms: { mapa: { value: texturaAnel() }, centro: { value: new THREE.Vector3() }, raio: { value: 5 }, sol: { value: sol }, dentro: { value: dentro }, fora: { value: fora } },
      vertexShader: 'varying vec3 vW; varying float vR; void main(){ vR = length(position.xy); vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: [
        'uniform sampler2D mapa; uniform vec3 centro; uniform float raio; uniform vec3 sol; uniform float dentro; uniform float fora; varying vec3 vW; varying float vR;',
        'void main(){',
        '  vec4 c = texture2D(mapa, vec2((vR - dentro) / (fora - dentro), 0.5));',
        '  vec3 d = vW - centro; float ao = dot(d, sol); float perto = length(d - sol * ao);',
        '  float sombra = ao < 0.0 ? mix(0.18, 1.0, smoothstep(raio * 0.96, raio * 1.04, perto)) : 1.0;',
        '  gl_FragColor = vec4(c.rgb * sombra * 1.05, c.a);',
        '}'].join('\n'),
      side: THREE.DoubleSide, transparent: true, depthWrite: false
    }));
  }
  // Brilho da atmosfera: casca maior que acende só perto da borda do planeta.
  function criarAtmosfera(raio, cor, forca) {
    return new THREE.Mesh(new THREE.SphereGeometry(raio * 1.1, 48, 32), aditivo(new THREE.ShaderMaterial({
      uniforms: { cor: { value: new THREE.Color(cor) }, forca: { value: forca } },
      vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 p = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }',
      fragmentShader: 'uniform vec3 cor; uniform float forca; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(clamp(-dot(vN, vV) / 0.42, 0.0, 1.0), 4.0); gl_FragColor = vec4(cor, f * forca); }',
      side: THREE.BackSide
    })));
  }
  function luzesDoEspaco(cena) {
    cena.add(new THREE.HemisphereLight(0xb4c6ff, 0x3a2a5a, 0.75));
    const sol = new THREE.DirectionalLight(0xfff1dc, 1.25); sol.position.set(-8, 5, 4); cena.add(sol);
    const contra = new THREE.DirectionalLight(0x5ee7ff, 0.6); contra.position.set(6, 2, -8); cena.add(contra); // brilho ciano nas bordas
    return sol;
  }

  const VEL_ESPACO = { calma: 6, normal: 16, turbo: 42 };
  // Ponto de uma curva de Bézier cúbica (a, b, c, d) em f.
  const bezier = (a, b, c, d, f, saida) => {
    const g = 1 - f;
    return saida.set(
      g * g * g * a.x + 3 * g * g * f * b.x + 3 * g * f * f * c.x + f * f * f * d.x,
      g * g * g * a.y + 3 * g * g * f * b.y + 3 * g * f * f * c.y + f * f * f * d.y,
      g * g * g * a.z + 3 * g * g * f * b.z + 3 * g * f * f * c.z + f * f * f * d.z);
  };
  function cenaEspaco(canvas) {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(DPR);
    const cena = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 400); camera.position.set(0, 0, 10);
    cena.fog = new THREE.Fog(0x070b1f, 40, 260); // estrelas longe somem aos poucos
    const sol = luzesDoEspaco(cena);
    const brilho = texturaBrilho('rgba(220,235,255,1)');
    // Estrelas que vêm na direção da câmera.
    const N = 1400, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - 0.5) * 120; pos[i * 3 + 1] = (Math.random() - 0.5) * 80; pos[i * 3 + 2] = -Math.random() * 300; }
    const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3));
    cena.add(new THREE.Points(geo, aditivo(new THREE.PointsMaterial({ color: 0xffffff, size: 0.55, map: brilho, sizeAttenuation: true }))));
    // Saturno: faixas, atmosfera discreta, anéis com sombra do planeta e uma lua.
    const planeta = new THREE.Group();
    const globo = new THREE.Mesh(new THREE.SphereGeometry(5, 72, 48), new THREE.MeshPhongMaterial({ map: texturaSaturno(), shininess: 4, specular: 0x111111 }));
    const dirSol = sol.position.clone().normalize();
    const anel = criarAnel(6.3, 11.6, dirSol); anel.rotation.x = Math.PI / 2.9;
    planeta.add(globo, criarAtmosfera(5, 0xffe2b0, 0.5), anel);
    const lua = new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 16), new THREE.MeshPhongMaterial({ color: 0xc4cad6, shininess: 4 }));
    planeta.add(lua);
    planeta.position.set(9, -6, -34); planeta.rotation.z = 0.32;
    cena.add(planeta);
    // Nave e o rastro de faíscas que ela deixa.
    const nave = criarNave(); nave.scale.setScalar(0.85); cena.add(nave);
    const antes = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]; let temAntes = false;
    const R = 360, rPos = new Float32Array(R * 3), rCor = new Float32Array(R * 3), rVel = new Float32Array(R * 3), rVida = new Float32Array(R);
    const rGeo = new THREE.BufferGeometry();
    rGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3)); rGeo.setAttribute('color', new THREE.BufferAttribute(rCor, 3));
    const rastro = new THREE.Points(rGeo, aditivo(new THREE.PointsMaterial({ size: 0.34, map: texturaBrilho('rgba(255,170,90,1)'), vertexColors: true, sizeAttenuation: true })));
    rastro.frustumCulled = false; cena.add(rastro);
    let proxima = 0;
    const tmp = new THREE.Vector3(), frente = new THREE.Vector3(), alvoVista = new THREE.Vector3();
    const P = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
    let t = 0, ultimo = performance.now(), ativo = true, quadro = 0, inclina = 0, alvo = 0;
    const CICLO = 7.5, DURA = 4.6;
    function tamanho() {
      const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
      planeta.position.x = Math.min(19, 5 + 7 * camera.aspect);
      // Trajetória: entra por trás da borda esquerda, passa perto da tela fazendo curva e some ao longe à direita.
      const meia = 5.2 * camera.aspect;
      const dy = camera.aspect < 1.2 ? -2.4 : 0; // no celular em pé, passa mais embaixo (o título ocupa o alto)
      P[0].set(-meia - 6, -3.4 + dy, -1); P[1].set(-meia * 0.35, 0.4 + dy, 5); P[2].set(meia * 0.45, 2.2 + dy, 2.5); P[3].set(meia + 10, 4.2 + dy, -16);
      planeta.updateMatrixWorld(); anel.material.uniforms.centro.value.setFromMatrixPosition(planeta.matrixWorld);
    }
    function passo(agora) {
      quadro = 0; if (!ativo) return;
      const dt = Math.max(0, Math.min(0.05, (agora - ultimo) / 1000)); ultimo = agora; t += dt;
      const v = VEL_ESPACO[html.dataset.ritmo] || VEL_ESPACO.normal;
      const p = geo.attributes.position.array;
      for (let i = 0; i < N; i++) { p[i * 3 + 2] += v * dt; if (p[i * 3 + 2] > 10) p[i * 3 + 2] -= 300; }
      geo.attributes.position.needsUpdate = true;
      globo.rotation.y += dt * 0.05;
      lua.position.set(Math.cos(t * 0.3) * 14, Math.sin(t * 0.3) * 1.5, Math.sin(t * 0.3) * 14);
      // Passagem da nave pela curva, sempre olhando para onde vai e inclinando na curva.
      const fase = (t % CICLO) / DURA;
      if (fase <= 1) {
        const f = fase * 0.55 + 0.45 * fase * fase * (3 - 2 * fase);
        bezier(P[0], P[1], P[2], P[3], f, nave.position);
        bezier(P[0], P[1], P[2], P[3], Math.min(1, f + 0.01), alvoVista);
        if (alvoVista.distanceToSquared(nave.position) > 1e-6) nave.lookAt(alvoVista);
        nave.rotateZ(-0.55 * Math.sin(fase * Math.PI) + inclina * 0.5);
        nave.visible = true;
        nave.userData.atualizar(t, 1);
        // Solta faíscas dos bocais.
        nave.updateMatrixWorld(); frente.set(0, 0, 1).transformDirection(nave.matrixWorld);
        // Faíscas espalhadas entre a posição do quadro anterior e a atual: o rastro sai contínuo, sem pontilhado.
        nave.userData.bocais.forEach((b, n) => {
          tmp.copy(b); nave.localToWorld(tmp);
          for (let k = 0; k < 3; k++) {
            const i = proxima; proxima = (proxima + 1) % R;
            const f = temAntes ? Math.random() : 1;
            rPos[i * 3] = antes[n].x + (tmp.x - antes[n].x) * f; rPos[i * 3 + 1] = antes[n].y + (tmp.y - antes[n].y) * f; rPos[i * 3 + 2] = antes[n].z + (tmp.z - antes[n].z) * f;
            rVel[i * 3] = -frente.x * 2 + (Math.random() - 0.5) * 0.5; rVel[i * 3 + 1] = -frente.y * 2 + (Math.random() - 0.5) * 0.5; rVel[i * 3 + 2] = -frente.z * 2 + (Math.random() - 0.5) * 0.5;
            rVida[i] = 0.7 + Math.random() * 0.3;
          }
          antes[n].copy(tmp);
        });
        temAntes = true;
      } else { nave.visible = false; temAntes = false; }
      for (let i = 0; i < R; i++) {
        if (rVida[i] <= 0) { rCor[i * 3] = rCor[i * 3 + 1] = rCor[i * 3 + 2] = 0; continue; }
        rVida[i] -= dt * 2.2;
        const vida = Math.max(0, rVida[i]), k = vida * vida;
        rPos[i * 3] += rVel[i * 3] * dt; rPos[i * 3 + 1] += rVel[i * 3 + 1] * dt; rPos[i * 3 + 2] += rVel[i * 3 + 2] * dt;
        rCor[i * 3] = k; rCor[i * 3 + 1] = k * (0.35 + 0.4 * vida); rCor[i * 3 + 2] = k * 0.15 * vida;
      }
      rGeo.attributes.position.needsUpdate = true; rGeo.attributes.color.needsUpdate = true;
      inclina += (alvo - inclina) * Math.min(1, dt * 6);
      camera.position.x = inclina * 1.5; camera.lookAt(inclina * 0.5, 0, -10);
      renderer.render(cena, camera);
      quadro = requestAnimationFrame(passo);
    }
    function ligar(sim) { ativo = sim; if (sim && !quadro) { ultimo = performance.now(); quadro = requestAnimationFrame(passo); } }
    let inicio = null;
    canvas.addEventListener('pointerdown', e => { inicio = { x: e.clientX, a: alvo }; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => { if (inicio) alvo = Math.max(-1, Math.min(1, inicio.a + (e.clientX - inicio.x) / 160)); });
    const soltar = () => { inicio = null; alvo = 0; };
    canvas.addEventListener('pointerup', soltar); canvas.addEventListener('pointercancel', soltar);
    const naInicio = () => !html.dataset.tela || html.dataset.tela === 'tela-inicio';
    let visivel = true;
    const conferir = () => ligar(visivel && !document.hidden && naInicio());
    new ResizeObserver(tamanho).observe(canvas);
    new IntersectionObserver(([e]) => { visivel = e.isIntersecting; conferir(); }).observe(canvas);
    document.addEventListener('visibilitychange', conferir);
    new MutationObserver(conferir).observe(html, { attributes: true, attributeFilter: ['data-tela'] });
    tamanho(); ligar(true);
    canvas.classList.add('pronta');
  }
  // Resultado: a nave gira (arrastar gira com o dedo) com as estrelas ganhas em órbita.
  function naveResultado(canvas, estrelas) {
    if (medalhaAtual) { medalhaAtual(); medalhaAtual = null; }
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(DPR);
    const cena = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50); camera.position.set(0, 2.2, 9); camera.lookAt(0, 0, 0);
    luzesDoEspaco(cena);
    const nave = criarNave(); nave.scale.setScalar(0.85); cena.add(nave);
    const ouro = new THREE.MeshPhongMaterial({ color: 0xffd666, emissive: 0x5a3a00, shininess: 90, specular: 0xffffff });
    const orbita = new THREE.Group(); cena.add(orbita);
    for (let i = 0; i < estrelas; i++) {
      const e = new THREE.Mesh(new THREE.ExtrudeGeometry(formaEstrela(0.36, 0.15), { depth: 0.08, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1 }), ouro);
      e.userData.angulo = (i / Math.max(1, estrelas)) * Math.PI * 2; orbita.add(e);
    }
    let angulo = -0.6, giro = 0.6, arrasto = null, vivo = true, quadro = 0, ultimo = performance.now(), t = 0;
    const w = canvas.clientWidth || 260, h = canvas.clientHeight || 200;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    function passo(agora) {
      if (!vivo) return;
      const dt = Math.max(0, Math.min(0.05, (agora - ultimo) / 1000)); ultimo = agora; t += dt;
      if (!arrasto) { angulo += giro * dt; giro += (0.6 - giro) * Math.min(1, dt * 1.5); }
      nave.rotation.set(0.12, angulo, Math.sin(t * 1.3) * 0.12); nave.position.y = Math.sin(t * 1.4) * 0.12;
      nave.userData.atualizar(t, 0.8);
      orbita.children.forEach((e, i) => { const a = e.userData.angulo + t * 0.7; e.position.set(Math.cos(a) * 3, Math.sin(a * 2) * 0.3 + 0.3, Math.sin(a) * 1.6); e.rotation.y = t * 2 + i; });
      renderer.render(cena, camera);
      quadro = requestAnimationFrame(passo);
    }
    const baixo = e => { arrasto = { x: e.clientX, a: angulo, t: performance.now() }; canvas.setPointerCapture(e.pointerId); };
    const move = e => { if (!arrasto) return; const novo = arrasto.a + (e.clientX - arrasto.x) / 60; giro = (novo - angulo) / Math.max(0.016, (performance.now() - arrasto.t) / 1000); angulo = novo; arrasto.t = performance.now(); };
    const solta = () => { arrasto = null; giro = Math.max(-12, Math.min(12, giro)); };
    canvas.addEventListener('pointerdown', baixo); canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', solta); canvas.addEventListener('pointercancel', solta);
    quadro = requestAnimationFrame(passo);
    canvas.classList.add('pronta');
    medalhaAtual = () => {
      vivo = false; cancelAnimationFrame(quadro);
      canvas.removeEventListener('pointerdown', baixo); canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', solta); canvas.removeEventListener('pointercancel', solta);
      cena.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } });
      renderer.dispose();
    };
  }

  raiz.ContaTurbo3D = {
    iniciar() {
      const tema = html.dataset.tema;
      if (!THREE || (tema !== 'atletismo' && tema !== 'espaco')) return;
      const espaco = tema === 'espaco';
      try { (espaco ? cenaEspaco : cenaDaPista)(document.getElementById('cena-3d')); } catch (e) { html.dataset.cena3d = 'off'; return; }
      document.addEventListener('ct:medalha', e => {
        try { (espaco ? naveResultado : medalha)(document.getElementById('medalha-3d'), e.detail.estrelas); } catch (erro) { /* fica a versão em CSS */ }
      });
      // Ao sair do resultado, a cena 3D do resultado é desmontada (libera a memória do celular).
      new MutationObserver(() => { if (html.dataset.tela !== 'tela-fase' && medalhaAtual) { medalhaAtual(); medalhaAtual = null; } })
        .observe(html, { attributes: true, attributeFilter: ['data-tela'] });
    }
  };
})(this);
