aulasMM.aulas['solidos-3d'] = raiz => {
  const $ = id => raiz.querySelector('#au-' + id);
  const br = (n, c = 1) => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: c });
  const PI = 3.14;
  // Sólidos: medidas [chave, nome, mín, máx, inicial], volume, área total, fórmula e o sólido de comparação.
  const SOLIDOS = {
    cubo: { nome: 'Cubo', ic: '🧊', med: [['a', 'Aresta', 2, 8, 5]], vol: m => m.a ** 3, area: m => 6 * m.a ** 2, formula: 'V = a³', planifica: true },
    prisma: { nome: 'Prisma', ic: '🔺', med: [['l', 'Lado da base', 2, 8, 5], ['h', 'Altura', 2, 10, 7]], vol: m => Math.sqrt(3) / 4 * m.l ** 2 * m.h, area: m => Math.sqrt(3) / 2 * m.l ** 2 + 3 * m.l * m.h, formula: 'V = área da base × altura (base: triângulo equilátero)' },
    cilindro: { nome: 'Cilindro', ic: '🥫', med: [['r', 'Raio', 1, 5, 3], ['h', 'Altura', 2, 10, 6]], vol: m => PI * m.r ** 2 * m.h, area: m => 2 * PI * m.r ** 2 + 2 * PI * m.r * m.h, formula: 'V = π · r² · h' },
    cone: { nome: 'Cone', ic: '🍦', med: [['r', 'Raio', 1, 5, 3], ['h', 'Altura', 2, 10, 6]], vol: m => PI * m.r ** 2 * m.h / 3, area: m => PI * m.r ** 2 + PI * m.r * Math.hypot(m.r, m.h), formula: 'V = π · r² · h ÷ 3', compara: 'cilindro' },
    piramide: { nome: 'Pirâmide', ic: '🔻', med: [['a', 'Lado da base', 2, 8, 5], ['h', 'Altura', 2, 10, 6]], vol: m => m.a ** 2 * m.h / 3, area: m => m.a ** 2 + 2 * m.a * Math.hypot(m.a / 2, m.h), formula: 'V = a² · h ÷ 3', compara: 'prisma de base quadrada' },
    esfera: { nome: 'Esfera', ic: '⚽', med: [['r', 'Raio', 1, 5, 3]], vol: m => 4 / 3 * PI * m.r ** 3, area: m => 4 * PI * m.r ** 2, formula: 'V = 4/3 · π · r³' }
  };
  let tipo = 'cone', medidas = {}, dentro = false, comparar = true, cheio = 1, abrir = 0;
  let vivo = true, pedido = 0, giro = !aulasMM.calmo, ro = null, renderer = null, T = null;
  const palco = $('palco');

  // ---------- painel (funciona mesmo antes do 3D carregar) ----------
  function painel() {
    const S = SOLIDOS[tipo];
    $('solidos').innerHTML = Object.entries(SOLIDOS).map(([id, s]) => `<button type="button" data-t="${id}" aria-pressed="${id === tipo}"><b>${s.ic}</b>${s.nome}</button>`).join('');
    $('solidos').querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => trocar(b.dataset.t)));
    $('medidas').innerHTML = S.med.map(([k, nome, mi, ma]) => `<div class="au-controle"><label for="au-m-${k}">${nome}</label><input id="au-m-${k}" type="range" min="${mi}" max="${ma}" step="0.5" value="${medidas[k]}"><output id="au-om-${k}">${br(medidas[k])} cm</output></div>`).join('');
    S.med.forEach(([k]) => $('m-' + k).addEventListener('input', e => { medidas[k] = Number(e.target.value); $('om-' + k).textContent = br(medidas[k]) + ' cm'; cheio = 0; atualizar(); }));
    $('b-comparar').disabled = !S.compara; $('b-comparar').setAttribute('aria-pressed', String(comparar && !!S.compara));
    $('b-dentro').setAttribute('aria-pressed', String(dentro));
    $('c-abrir').hidden = !S.planifica;
  }
  function atualizar() {
    const S = SOLIDOS[tipo], v = S.vol(medidas);
    $('vol').textContent = `${br(v)} cm³`;
    $('area').textContent = `${br(S.area(medidas))} cm²`;
    $('formula').textContent = `${S.formula} · ${br(v / 1000, 2)} litro${v >= 2000 ? 's' : ''}`;
    $('b-despejar').disabled = !(comparar && S.compara) || cheio >= 3;
    const n = S.nome.toLowerCase();
    let r;
    if (S.planifica && abrir > 0) r = abrir < 1 ? 'Abrindo o cubo pelas arestas…' : 'Planificação do cubo: <b>6 quadrados</b> iguais. Área total = 6 × a².';
    else if (comparar && S.compara) r = cheio === 0 ? `Em volta do ${n} está um <b>${S.compara}</b> com a mesma base e a mesma altura. Toque em <b>Despejar</b> para encher com a água de um ${n} cheio.`
      : cheio < 3 ? `${cheio} ${n}${cheio > 1 ? 's' : ''} de água: o ${S.compara} está em <b>${cheio}/3</b>. Continue despejando.`
      : `Com <b>3 ${n}s</b> cheios, o ${S.compara} enche. Por isso o volume do ${n} é o do ${S.compara} <b>÷ 3</b>.`;
    else if (tipo === 'esfera') r = 'Dobre o raio e veja: o volume fica <b>8 vezes</b> maior, porque o raio está ao cubo.';
    else if (tipo === 'cilindro') r = 'Dobre o raio e veja o volume ficar <b>4 vezes</b> maior: no ENEM, o r² pega muita gente.';
    else r = 'Gire o sólido e mude as medidas: o volume é recalculado na hora.';
    $('recado').innerHTML = r;
    if (T) { montar(); pedir(); }
  }
  function trocar(t) {
    tipo = t; medidas = Object.fromEntries(SOLIDOS[t].med.map(([k, , , , v]) => [k, v]));
    comparar = false; cheio = 0; abrir = 0; $('abrir').value = 0; $('o-abrir').textContent = '0%';
    painel(); atualizar(); if (arAberto) abrirAR();
  }
  $('b-dentro').addEventListener('click', () => { dentro = !dentro; painel(); atualizar(); });
  $('b-comparar').addEventListener('click', () => { comparar = !comparar; cheio = 0; painel(); atualizar(); if (arAberto) abrirAR(); });
  $('b-despejar').addEventListener('click', () => { cheio = Math.min(3, cheio + 1); atualizar(); });
  $('abrir').addEventListener('input', e => { abrir = Number(e.target.value) / 100; $('o-abrir').textContent = Math.round(abrir * 100) + '%'; atualizar(); });
  medidas = Object.fromEntries(SOLIDOS[tipo].med.map(([k, , , , v]) => [k, v]));
  painel(); atualizar();

  // ---------- cena 3D (three.js, baixado só aqui) ----------
  let cena, camera, mesa, matSolido, matFantasma, matAgua, matLinha, dist = 6.2, yaw = 0.7, pitch = 0.42;
  const ESC = 0.32;
  function geometria(t, m) {
    if (t === 'cubo') return new T.BoxGeometry(m.a * ESC, m.a * ESC, m.a * ESC);
    if (t === 'prisma') return new T.CylinderGeometry(m.l / Math.sqrt(3) * ESC, m.l / Math.sqrt(3) * ESC, m.h * ESC, 3);
    if (t === 'cilindro') return new T.CylinderGeometry(m.r * ESC, m.r * ESC, m.h * ESC, 48);
    if (t === 'cone') return new T.ConeGeometry(m.r * ESC, m.h * ESC, 48);
    if (t === 'piramide') { const g = new T.ConeGeometry(m.a / Math.SQRT2 * ESC, m.h * ESC, 4); g.rotateY(Math.PI / 4); return g; }
    return new T.SphereGeometry(m.r * ESC, 48, 32);
  }
  const altura = (t, m) => (t === 'esfera' ? 2 * m.r : t === 'cubo' ? m.a : m.h) * ESC;
  const comBordas = (geo, mat) => { const g = new T.Group(); g.add(new T.Mesh(geo, mat)); g.add(new T.LineSegments(new T.EdgesGeometry(geo, 25), matLinha)); return g; };
  // Planificação do cubo: base parada, quatro faces presas nas arestas da base e a tampa presa na face de trás.
  function rede(a, t) {
    const g = new T.Group(), L = a * ESC, face = () => comBordas(new T.PlaneGeometry(L, L), matSolido), ang = t * Math.PI / 2;
    const base = face(); base.rotation.x = -Math.PI / 2; g.add(base);
    const lados = [[0, L / 2, 'x', 1], [0, -L / 2, 'x', -1], [L / 2, 0, 'z', -1], [-L / 2, 0, 'z', 1]].map(([x, z, eixo, s]) => {
      const piv = new T.Group(); piv.position.set(x, 0, z); const f = face(); f.position.y = L / 2; if (eixo === 'z') f.rotation.y = Math.PI / 2;
      piv.add(f); piv.rotation[eixo] = s * ang; g.add(piv); return piv;
    });
    const tampaPiv = new T.Group(); tampaPiv.position.y = L; const tampa = face(); tampa.rotation.x = -Math.PI / 2; tampa.position.z = L / 2;
    tampaPiv.add(tampa); tampaPiv.rotation.x = -ang; lados[1].add(tampaPiv);
    return g;
  }
  function limpar(obj) { obj.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  function montar() {
    while (mesa.children.length) { limpar(mesa.children[0]); mesa.remove(mesa.children[0]); }
    const S = SOLIDOS[tipo], m = medidas, h = altura(tipo, m);
    matSolido.transparent = dentro || (comparar && !!S.compara); matSolido.opacity = dentro ? 0.35 : comparar && S.compara ? 0.6 : 1; matSolido.needsUpdate = true;
    if (S.planifica && abrir > 0) { mesa.add(rede(m.a, abrir)); return; }
    const solido = comBordas(geometria(tipo, m), matSolido); solido.position.y = h / 2; mesa.add(solido);
    if (comparar && S.compara) {
      const fan = tipo === 'cone' ? new T.CylinderGeometry(m.r * ESC, m.r * ESC, m.h * ESC, 48) : new T.BoxGeometry(m.a * ESC, m.h * ESC, m.a * ESC);
      const g = comBordas(fan, matFantasma); g.position.y = h / 2; mesa.add(g);
      if (cheio > 0) {
        const nivel = Math.min(1, cheio / 3) * m.h * ESC, k = 0.985;
        const geo = tipo === 'cone' ? new T.CylinderGeometry(m.r * ESC * k, m.r * ESC * k, nivel, 48) : new T.BoxGeometry(m.a * ESC * k, nivel, m.a * ESC * k);
        const w = new T.Mesh(geo, matAgua); w.position.y = nivel / 2; mesa.add(w);
      }
    }
  }
  function desenhar() {
    pedido = 0; if (!vivo) return;
    const h = altura(tipo, medidas);
    camera.position.set(dist * Math.cos(pitch) * Math.sin(yaw), h / 2 + dist * Math.sin(pitch), dist * Math.cos(pitch) * Math.cos(yaw)); camera.lookAt(0, h / 2, 0);
    renderer.render(cena, camera);
  }
  const pedir = () => { if (!pedido && vivo) pedido = requestAnimationFrame(desenhar); };
  function ligar3D() {
    T = window.THREE;
    try { renderer = new T.WebGLRenderer({ antialias: true, alpha: true }); }
    catch (e) { $('dica').textContent = 'Este aparelho não conseguiu abrir o 3D. Os cálculos ao lado continuam funcionando.'; T = null; return; }
    renderer.setPixelRatio(Math.min(2, devicePixelRatio)); palco.prepend(renderer.domElement);
    cena = new T.Scene(); camera = new T.PerspectiveCamera(40, 1, 0.1, 100);
    cena.add(new T.HemisphereLight(0xffffff, 0x334433, 0.85));
    const sol = new T.DirectionalLight(0xffffff, 0.9); sol.position.set(4, 8, 5); cena.add(sol);
    const grade = new T.GridHelper(12, 12, 0x2f8f57, 0x2f8f57); grade.material.opacity = 0.25; grade.material.transparent = true; cena.add(grade);
    mesa = new T.Group(); cena.add(mesa);
    matSolido = new T.MeshStandardMaterial({ color: 0xe9b949, roughness: 0.55, metalness: 0.05, side: T.DoubleSide });
    matFantasma = new T.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.12, roughness: 0.2, side: T.DoubleSide, depthWrite: false });
    matAgua = new T.MeshStandardMaterial({ color: 0x3b8fe0, transparent: true, opacity: 0.75, roughness: 0.1 });
    matLinha = new T.LineBasicMaterial({ color: 0x1d5c36 });
    ro = new ResizeObserver(() => { const w = palco.clientWidth, h = palco.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); pedir(); });
    ro.observe(palco);
    $('dica').textContent = 'arraste para girar · pinça para aproximar';
    // Girar com o dedo ou o mouse; aproximar com pinça ou rodinha.
    const toques = new Map(); let pinca = 0;
    palco.addEventListener('pointerdown', e => { palco.setPointerCapture(e.pointerId); toques.set(e.pointerId, [e.clientX, e.clientY]); giro = false; $('dica').hidden = true; });
    palco.addEventListener('pointermove', e => {
      if (!toques.has(e.pointerId)) return;
      const [x0, y0] = toques.get(e.pointerId); toques.set(e.pointerId, [e.clientX, e.clientY]);
      if (toques.size === 2) { const [p, q] = [...toques.values()], d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (pinca) dist = Math.min(18, Math.max(3.5, dist * pinca / d)); pinca = d; pedir(); return; }
      yaw -= (e.clientX - x0) * 0.008; pitch = Math.min(1.35, Math.max(-0.2, pitch + (e.clientY - y0) * 0.006)); pedir();
    });
    const soltar = e => { toques.delete(e.pointerId); if (toques.size < 2) pinca = 0; };
    palco.addEventListener('pointerup', soltar); palco.addEventListener('pointercancel', soltar);
    palco.addEventListener('wheel', e => { e.preventDefault(); dist = Math.min(18, Math.max(3.5, dist * (e.deltaY > 0 ? 1.08 : 0.93))); pedir(); }, { passive: false });
    montar(); pedir();
    (function rodar() { if (!giro || !vivo) return; yaw += 0.004; pedir(); requestAnimationFrame(rodar); })();
  }
  arquivoDaAula('aulas/vendor/three-r128.min.js').then(() => { if (vivo) ligar3D(); })
    .catch(() => { $('dica').textContent = 'Não consegui carregar o 3D agora. Confira a internet; os cálculos continuam funcionando.'; });

  // ---------- realidade aumentada: <model-viewer>, baixado só quando o aluno pede ----------
  let arAberto = false;
  function abrirAR() {
    arAberto = true;
    const S = SOLIDOS[tipo], arquivo = tipo === 'cone' && comparar ? 'cone-cilindro' : tipo;
    $('ar').innerHTML = `<model-viewer class="au-3d-ar" src="aulas/3d/${arquivo}.glb" alt="${S.nome} em 3D" ar ar-modes="webxr scene-viewer quick-look" ar-scale="auto"
        camera-controls touch-action="pan-y" auto-rotate shadow-intensity="1" exposure="1.1">
        <button slot="ar-button" class="au-seguir au-3d-botao-ar">📱 Abrir a câmera e pôr na mesa</button>
      </model-viewer>
      <p class="au-legenda" id="au-ar-recado">${S.nome} em tamanho de maquete (cerca de 10 a 14 cm). Gire com o dedo aqui ou toque no botão para ver na sua mesa.</p>`;
    const mv = $('ar').querySelector('model-viewer');
    mv.addEventListener('ar-status', e => { if (e.detail.status === 'failed') $('ar-recado').textContent = 'A realidade aumentada não abriu neste aparelho. O modelo continua aqui para você girar.'; });
    customElements.whenDefined('model-viewer').then(() => { if (!mv.canActivateAR) $('ar-recado').textContent = `${S.nome} em 3D. Este aparelho ou navegador não tem realidade aumentada: abra no celular (Chrome no Android ou Safari no iPhone) para pôr na mesa.`; });
  }
  $('b-ar').addEventListener('click', () => {
    $('b-ar').disabled = true; $('b-ar').textContent = 'Abrindo…';
    arquivoDaAula('aulas/vendor/model-viewer-4.1.0.min.js').then(() => { $('b-ar').hidden = true; abrirAR(); })
      .catch(() => { $('b-ar').disabled = false; $('b-ar').textContent = '📱 Tentar de novo'; });
  });

  return () => { vivo = false; giro = false; cancelAnimationFrame(pedido); if (ro) ro.disconnect(); if (renderer) { if (mesa) limpar(mesa); renderer.dispose(); } };
};
