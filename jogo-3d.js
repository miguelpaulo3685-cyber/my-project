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
  // Nave estilizada: fuselagem no torno, cabine de vidro, asas em flecha e o fogo do motor. Aponta para +x.
  function criarNave() {
    const nave = new THREE.Group();
    const casco = new THREE.MeshPhongMaterial({ color: 0xe9eefc, shininess: 60, specular: 0x9fb6ff });
    const detalhe = new THREE.MeshPhongMaterial({ color: 0x2bd4f0, shininess: 80, emissive: 0x06303a });
    const escuro = new THREE.MeshPhongMaterial({ color: 0x1a2350, shininess: 30 });
    const perfil = [[0, -1.7], [0.3, -1.6], [0.42, -0.7], [0.4, 0.5], [0.26, 1.25], [0, 1.75]].map(([x, y]) => new THREE.Vector2(x, y));
    const corpo = new THREE.Mesh(new THREE.LatheGeometry(perfil, 28), casco); nave.add(corpo);
    const cabine = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 14), detalhe); cabine.scale.set(0.8, 1.6, 0.8); cabine.position.set(0, 0.75, 0.26); nave.add(cabine);
    const asa = new THREE.Shape(); asa.moveTo(0, 0.4); asa.lineTo(1.35, -0.9); asa.lineTo(1.35, -1.25); asa.lineTo(0, -0.9);
    for (const lado of [1, -1]) {
      const m = new THREE.Mesh(new THREE.ExtrudeGeometry(asa, { depth: 0.06, bevelEnabled: false }), lado > 0 ? detalhe : detalhe);
      m.scale.x = lado; m.position.set(lado * 0.3, -0.35, -0.03); nave.add(m);
      const aleta = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.5, 0.4), escuro); aleta.position.set(lado * 1.6, -1.1, 0); nave.add(aleta);
    }
    const bocal = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 0.25, 20), escuro); bocal.position.y = -1.75; nave.add(bocal);
    const fogo = new THREE.Sprite(new THREE.SpriteMaterial({ map: texturaBrilho('rgba(255,138,61,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    fogo.scale.set(1.3, 2.2, 1); fogo.position.y = -2.3; nave.add(fogo);
    nave.userData.fogo = fogo;
    nave.rotation.z = -Math.PI / 2; // nariz para a direita
    const raizNave = new THREE.Group(); raizNave.add(nave); raizNave.userData.fogo = fogo;
    return raizNave;
  }
  // Ruído suave (value noise) para texturas: faixas que ondulam como nuvens de um gigante gasoso.
  function ruido2D(semente) {
    const T = new Float32Array(256 * 256); let x = semente * 9301 + 49297;
    for (let i = 0; i < T.length; i++) { x = (x * 9301 + 49297) % 233280; T[i] = x / 233280; }
    const v = (i, j) => T[(j & 255) * 256 + (i & 255)];
    const s = t => t * t * (3 - 2 * t);
    const base = (px, py) => { const i = Math.floor(px), j = Math.floor(py), fx = s(px - i), fy = s(py - j);
      const a = v(i, j) + (v(i + 1, j) - v(i, j)) * fx, b = v(i, j + 1) + (v(i + 1, j + 1) - v(i, j + 1)) * fx; return a + (b - a) * fy; };
    return (px, py, oit = 4) => { let soma = 0, amp = 0.5, f = 1; for (let o = 0; o < oit; o++) { soma += base(px * f, py * f) * amp; amp /= 2; f *= 2; } return soma; };
  }
  function texturaPlaneta() {
    const L = 512, A = 256, c = document.createElement('canvas'); c.width = L; c.height = A;
    const g = c.getContext('2d'), img = g.createImageData(L, A), n = ruido2D(7);
    const cores = [[243, 227, 182], [220, 186, 128], [246, 233, 196], [201, 159, 99], [236, 214, 166], [188, 142, 86], [244, 228, 190]];
    for (let y = 0; y < A; y++) for (let x = 0; x < L; x++) {
      const u = x / L * 8, w = y / A;
      const dist = n(u, w * 6) * 0.9 + n(u * 3, w * 20, 3) * 0.12; // ondulação das faixas
      let t = (w * 15 + dist * 0.8) % cores.length; const k = Math.floor(t), f = t - k;
      const c1 = cores[k % cores.length], c2 = cores[(k + 1) % cores.length], luz = 0.9 + n(u * 6, w * 40, 2) * 0.2;
      const o = (y * L + x) * 4;
      for (let q = 0; q < 3; q++) img.data[o + q] = Math.min(255, (c1[q] + (c2[q] - c1[q]) * f * f) * luz);
      img.data[o + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
  }
  // Anéis: faixas claras e escuras com a divisão de Cassini (falha transparente).
  function texturaAnel() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 4;
    const g = c.getContext('2d'), n = ruido2D(3);
    for (let x = 0; x < 512; x++) {
      const r = x / 512; let a = 0.25 + n(r * 40, 0.5, 3) * 0.75;
      if (r > 0.62 && r < 0.68) a *= 0.08; // divisão de Cassini
      if (r < 0.05 || r > 0.97) a *= (r < 0.05 ? r / 0.05 : (1 - r) / 0.03);
      const b = 190 + n(r * 25, 2.5, 2) * 60;
      g.fillStyle = `rgba(${b},${b * 0.88 | 0},${b * 0.68 | 0},${a.toFixed(3)})`; g.fillRect(x, 0, 1, 4);
    }
    return new THREE.CanvasTexture(c);
  }
  function criarAnel(dentro, fora) {
    const geo = new THREE.RingGeometry(dentro, fora, 128, 1);
    const pos = geo.attributes.position, uv = geo.attributes.uv, v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); uv.setXY(i, (v.length() - dentro) / (fora - dentro), 0.5); }
    return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: texturaAnel(), color: 0xd9ccb0, side: THREE.DoubleSide, transparent: true, depthWrite: false }));
  }
  // Brilho da atmosfera: casca um pouco maior que acende só na borda (efeito Fresnel).
  function criarAtmosfera(raio, cor) {
    return new THREE.Mesh(new THREE.SphereGeometry(raio * 1.14, 48, 32), new THREE.ShaderMaterial({
      uniforms: { cor: { value: new THREE.Color(cor) } },
      vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 p = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }',
      fragmentShader: 'uniform vec3 cor; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(clamp(-dot(vN, vV) / 0.48, 0.0, 1.0), 3.0); gl_FragColor = vec4(cor, f * 0.75); }',
      side: THREE.BackSide, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
    }));
  }
  const VEL_ESPACO = { calma: 6, normal: 16, turbo: 42 };
  function cenaEspaco(canvas) {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(DPR);
    const cena = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 400); camera.position.set(0, 0, 10);
    cena.fog = new THREE.Fog(0x070b1f, 40, 260); // estrelas longe somem aos poucos (sem a nuvem no meio)
    cena.add(new THREE.AmbientLight(0x4a5590, 0.35));
    const sol = new THREE.DirectionalLight(0xfff1dc, 1.35); sol.position.set(-8, 5, 4); cena.add(sol);
    // Estrelas que vêm na direção da câmera.
    const N = 1400, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - 0.5) * 120; pos[i * 3 + 1] = (Math.random() - 0.5) * 80; pos[i * 3 + 2] = -Math.random() * 300; }
    const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const estrelas = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.55, map: texturaBrilho('rgba(220,235,255,1)'), sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    cena.add(estrelas);
    // Planeta com faixas que ondulam, atmosfera brilhando na borda, anéis com a divisão de Cassini e uma lua.
    const planeta = new THREE.Group();
    const globo = new THREE.Mesh(new THREE.SphereGeometry(5, 64, 40), new THREE.MeshPhongMaterial({ map: texturaPlaneta(), shininess: 6, specular: 0x222222 }));
    planeta.add(globo, criarAtmosfera(5, 0xffd9a0));
    const anel = criarAnel(6.2, 10.5); anel.rotation.x = Math.PI / 3.1; planeta.add(anel);
    const lua = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 16), new THREE.MeshLambertMaterial({ color: 0xbfc5d2 }));
    planeta.add(lua);
    planeta.position.set(9, -6, -32); planeta.rotation.z = 0.35;
    cena.add(planeta);
    // A nave atravessa a tela de tempos em tempos (e pode ser inclinada com o dedo).
    const nave = criarNave(); nave.scale.setScalar(0.9); cena.add(nave);
    let t = 0, ultimo = performance.now(), ativo = true, quadro = 0, inclina = 0, alvo = 0;
    const CICLO = 6.5;
    function tamanho() { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); planeta.position.x = Math.min(18, 5 + 6.5 * camera.aspect); }
    function passo(agora) {
      quadro = 0; if (!ativo) return;
      const dt = Math.max(0, Math.min(0.05, (agora - ultimo) / 1000)); ultimo = agora; t += dt;
      const v = VEL_ESPACO[html.dataset.ritmo] || VEL_ESPACO.normal;
      const p = geo.attributes.position.array;
      for (let i = 0; i < N; i++) { p[i * 3 + 2] += v * dt; if (p[i * 3 + 2] > 10) p[i * 3 + 2] -= 300; }
      geo.attributes.position.needsUpdate = true;
      globo.rotation.y += dt * 0.06;
      lua.position.set(Math.cos(t * 0.35) * 13, Math.sin(t * 0.35) * 2.2, Math.sin(t * 0.35) * 13);
      // Passagem: entra pela esquerda, faz uma curva suave e some à direita; depois uma pausa.
      const fase = (t % CICLO) / 4.2, largura = 5.6 * camera.aspect + 4;
      if (fase <= 1) {
        const e = fase + Math.sin(fase * Math.PI * 2) * 0.06; // velocidade quase constante, com um leve embalo no meio
        nave.visible = true;
        nave.position.set(-largura + e * largura * 2, Math.sin(fase * Math.PI) * 1.6 - 0.6, 1.5 - Math.sin(fase * Math.PI) * 2);
        nave.rotation.set(Math.sin(fase * Math.PI * 2) * 0.5 + inclina * 0.6, -0.25, Math.sin(fase * Math.PI) * 0.18);
        nave.userData.fogo.scale.set(1.3, 2 + Math.sin(agora / 40) * 0.25, 1);
      } else nave.visible = false;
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
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50); camera.position.set(0, 1.2, 8.5); camera.lookAt(0, 0, 0);
    cena.add(new THREE.AmbientLight(0x8090d0, 0.6));
    const sol = new THREE.DirectionalLight(0xffffff, 1); sol.position.set(3, 5, 6); cena.add(sol);
    const nave = criarNave(); cena.add(nave);
    const ouro = new THREE.MeshPhongMaterial({ color: 0xffd666, emissive: 0x5a3a00, shininess: 90, specular: 0xffffff });
    const orbita = new THREE.Group(); cena.add(orbita);
    for (let i = 0; i < estrelas; i++) {
      const e = new THREE.Mesh(new THREE.ExtrudeGeometry(formaEstrela(0.36, 0.15), { depth: 0.08, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1 }), ouro);
      e.userData.angulo = (i / Math.max(1, estrelas)) * Math.PI * 2; orbita.add(e);
    }
    let angulo = 0.4, giro = 0.7, arrasto = null, vivo = true, quadro = 0, ultimo = performance.now();
    const w = canvas.clientWidth || 260, h = canvas.clientHeight || 200;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    function passo(agora) {
      if (!vivo) return;
      const dt = Math.min(0.05, (agora - ultimo) / 1000); ultimo = agora;
      if (!arrasto) { angulo += giro * dt; giro += (0.7 - giro) * Math.min(1, dt * 1.5); }
      nave.rotation.set(0.35, angulo, 0); nave.position.y = Math.sin(agora / 700) * 0.12;
      nave.userData.fogo.scale.set(1.3, 2 + Math.sin(agora / 40) * 0.25, 1);
      orbita.children.forEach((e, i) => { const a = e.userData.angulo + agora / 1400; e.position.set(Math.cos(a) * 2.6, Math.sin(a * 2) * 0.35 + 0.2, Math.sin(a) * 1.4); e.rotation.y = agora / 500 + i; });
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
