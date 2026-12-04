// Conta Turbo, visual "atletismo" com 3D (jogo.html?tema=atletismo&3d=1). Usa o Three.js r128 guardado em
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
    new IntersectionObserver(([e]) => ligar(e.isIntersecting && !document.hidden && html.dataset.tela === 'tela-inicio')).observe(canvas);
    document.addEventListener('visibilitychange', () => ligar(!document.hidden && html.dataset.tela === 'tela-inicio'));
    new MutationObserver(() => ligar(!document.hidden && html.dataset.tela === 'tela-inicio')).observe(html, { attributes: true, attributeFilter: ['data-tela'] });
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

  raiz.ContaTurbo3D = {
    iniciar() {
      if (!THREE || html.dataset.tema !== 'atletismo') return;
      try { cenaDaPista(document.getElementById('cena-3d')); } catch (e) { html.dataset.cena3d = 'off'; return; }
      document.addEventListener('ct:medalha', e => {
        try { medalha(document.getElementById('medalha-3d'), e.detail.estrelas); } catch (erro) { /* fica a medalha em CSS */ }
      });
      // Ao sair do resultado, a medalha 3D é desmontada (libera a memória do celular).
      new MutationObserver(() => { if (html.dataset.tela !== 'tela-fase' && medalhaAtual) { medalhaAtual(); medalhaAtual = null; } })
        .observe(html, { attributes: true, attributeFilter: ['data-tela'] });
    }
  };
})(this);
