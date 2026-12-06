// Curso de Sólidos em 3D: poliedros, Euler e planificações (Matemática · Módulo 6). Conteúdo próprio do M&M Estudos.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Poliedros: faces, arestas e vértices</h1>
      <p class="au-abre">Um dado tem 6 faces, 12 arestas e 8 vértices. Uma pirâmide tem outros números. Mas, para qualquer poliedro convexo, vale uma conta que Euler descobriu: V − A + F = 2.</p></header>
      <section class="cr-sim" aria-label="Prismas e pirâmides"><h3>Escolha o sólido e conte</h3>
        <div class="au-controle"><label for="d1-t">Tipo</label><select id="d1-t"><option value="prisma">Prisma</option><option value="piramide">Pirâmide</option></select></div>
        ${ctl('d1-n', 'Lados da base', 3, 10, 4)}
        <div class="cr-trio"><div><small>Vértices (V)</small><span class="cr-num" id="d1-v"></span></div><div><small>Arestas (A)</small><span class="cr-num" id="d1-a"></span></div><div><small>Faces (F)</small><span class="cr-num" id="d1-f"></span></div></div>
        <p class="au-formula" id="d1-conta"></p></section>
      <section class="au-bloco"><h2>Relação de Euler</h2>
        <div class="au-filme" data-filme="euler" aria-label="Animação: cubo 8 − 12 + 6 = 2"></div>
        <p><b>V − A + F = 2</b> (ou V + F = A + 2). Cubo: 8 − 12 + 6 = 2. Pirâmide de base hexagonal: 7 − 12 + 7 = 2.</p>
        <ul class="au-pegadinhas"><li><b>Prisma de base com n lados:</b> V = 2n, A = 3n, F = n + 2.</li><li><b>Pirâmide de base com n lados:</b> V = n + 1, A = 2n, F = n + 1.</li></ul></section>
      <section class="au-bloco"><h2>Contar arestas pelas faces</h2>
        <p>Cada aresta é compartilhada por <b>duas</b> faces. Um poliedro com 12 faces pentagonais tem 12 · 5/2 = 30 arestas. Com Euler: V = 30 − 12 + 2 = 20 (é o dodecaedro).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> V − A + F = 2. Arestas = (soma dos lados de todas as faces) ÷ 2.</p></section>
      ${P(perg('Um poliedro convexo tem 10 vértices e 15 arestas. Quantas faces?', ['7', '5', '25', '3'], 0, 'F = 2 − V + A = 2 − 10 + 15.') + perg('Um prisma de base pentagonal tem quantas arestas?', ['15', '10', '7', '12'], 0, '3n = 15.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Planificações</h1>
      <p class="au-abre">Desmonte uma caixa e abra no chão: isso é a planificação. O ENEM mostra moldes e pergunta qual monta o sólido, ou qual face fica oposta a qual num dado.</p></header>
      <section class="cr-sim" aria-label="Montar o dado"><h3>Dobre a planificação do cubo</h3>
        ${ctl('d2-d', 'Dobrar', 0, 100, 0)}
        <svg id="d2-svg" viewBox="-80 -60 160 120" style="width:100%;max-width:360px;display:block;margin:auto"></svg>
        <div class="au-recado" id="d2-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Moldes de cada sólido</h2>
        <div class="au-filme" data-filme="molde" aria-label="Animação: cilindro aberto é um retângulo e dois círculos"></div>
        <ul class="au-pegadinhas"><li><b>Cubo:</b> 6 quadrados (existem 11 moldes diferentes; a "cruz" é o mais comum).</li><li><b>Cilindro:</b> retângulo (largura 2πr) + 2 círculos.</li><li><b>Cone:</b> setor circular + 1 círculo.</li><li><b>Pirâmide:</b> base + triângulos em volta.</li><li><b>Prisma:</b> 2 bases + retângulos laterais.</li></ul></section>
      <section class="au-bloco"><h2>Faces opostas no dado</h2>
        <p>Numa planificação em cruz, faces separadas por <b>uma</b> face no meio (na mesma linha) ficam opostas. Num dado comum, faces opostas somam 7 (1-6, 2-5, 3-4). Duas faces que se tocam na planificação nunca são opostas.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> planificar = abrir as faces no plano. Opostas: separadas por uma face na mesma fileira.</p></section>
      ${P(perg('A planificação de um cilindro é formada por:', ['um retângulo e dois círculos', 'um setor e um círculo', 'três retângulos', 'dois triângulos e um retângulo'], 0, 'Lateral aberta é um retângulo.') + perg('A planificação de um cone é formada por:', ['um setor circular e um círculo', 'um triângulo e um círculo', 'um retângulo e um círculo', 'dois círculos'], 0, 'A lateral aberta é um setor.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Sólidos de revolução e seções</h1>
      <p class="au-abre">Gire um retângulo em torno de um lado: sai um cilindro. Um triângulo retângulo girando em torno de um cateto vira um cone. E cortar um sólido revela figuras planas: a seção.</p></header>
      <section class="cr-sim" aria-label="Sólido de revolução"><h3>Gire a figura em torno do eixo</h3>
        <div class="au-controle"><label for="d3-f">Figura</label><select id="d3-f"><option value="ret">Retângulo</option><option value="tri">Triângulo retângulo</option><option value="semi">Semicírculo</option></select></div>
        ${ctl('d3-g', 'Giro (°)', 0, 360, 120)}
        <svg id="d3-svg" viewBox="-60 -10 120 90" style="width:100%;max-width:340px;display:block;margin:auto"></svg>
        <div class="au-recado" id="d3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Girando figuras planas</h2>
        <div class="au-filme" data-filme="giro" aria-label="Animação: retângulo girando vira cilindro"></div>
        <ul class="au-pegadinhas"><li>Retângulo em torno de um lado → <b>cilindro</b> (o lado do eixo vira a altura; o outro, o raio).</li><li>Triângulo retângulo em torno de um cateto → <b>cone</b>.</li><li>Semicírculo em torno do diâmetro → <b>esfera</b>.</li><li>Trapézio retângulo em torno do lado perpendicular → <b>tronco de cone</b>.</li></ul></section>
      <section class="au-bloco"><h2>Seções planas</h2>
        <p>Cortar um cubo paralelo a uma face dá um quadrado; pela diagonal, um retângulo; cortando perto de um vértice, um triângulo; com o corte certo, até um hexágono. Cortar um cone paralelo à base dá um círculo menor; inclinado, uma elipse.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> girar figura plana = sólido de revolução. Cortar sólido = seção plana.</p></section>
      ${P(perg('Um triângulo retângulo de catetos 3 e 4 gira em torno do cateto de 4. O sólido é um cone de:', ['raio 3 e altura 4', 'raio 4 e altura 3', 'raio 5 e altura 4', 'raio 3 e altura 5'], 0, 'O cateto do eixo é a altura; o outro, o raio.') + perg('Cortando uma esfera por um plano, a seção é sempre:', ['um círculo', 'uma elipse', 'um quadrado', 'uma parábola'], 0, 'Toda seção plana de esfera é círculo.'))}`
  };

  const sims = {
    c1(raiz) {
      const t = $(raiz, 'd1-t'), n = $(raiz, 'd1-n');
      const des = () => {
        const Nn = +n.value, pr = t.value === 'prisma'; $(raiz, 'd1-n-o').textContent = Nn;
        const V = pr ? 2 * Nn : Nn + 1, A = pr ? 3 * Nn : 2 * Nn, F = pr ? Nn + 2 : Nn + 1;
        $(raiz, 'd1-v').textContent = V; $(raiz, 'd1-a').textContent = A; $(raiz, 'd1-f').textContent = F;
        $(raiz, 'd1-conta').textContent = `V − A + F = ${V} − ${A} + ${F} = ${V - A + F} ✓`;
      };
      t.addEventListener('input', des); n.addEventListener('input', des); des();
    },
    c2(raiz) {
      const d = $(raiz, 'd2-d');
      // planificação em cruz: faces 1 (centro), 2 (cima), 5 (baixo), 3 (esq), 4 (dir), 6 (abaixo do 5)
      const des = () => {
        const D = +d.value / 100, s = 22, enc = 1 - 0.55 * D;
        const sq = (x, y, w, h, n, cor) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${cor}" opacity=".55" stroke="currentColor" stroke-width=".5"/><text x="${x + w / 2}" y="${y + h / 2 + 3}" font-size="9" text-anchor="middle" fill="currentColor">${n}</text>`;
        const c = -s / 2, e = s * enc;
        $(raiz, 'd2-svg').innerHTML = sq(c, c, s, s, 1, COR.azul) + sq(c, c - e, s, e, 2, COR.verde) + sq(c, c + s, s, e, 5, COR.verde) + sq(c - e, c, e, s, 3, COR.amarelo) + sq(c + s, c, e, s, 4, COR.amarelo) + sq(c, c + s + e, s, e, 6, COR.roxo);
        $(raiz, 'd2-recado').textContent = D < 1 ? 'Na cruz, 2 e 5 ficam em lados opostos do 1; 3 e 4 também. O 6 fecha por cima, oposto ao 1.' : 'Dado fechado: opostos 1-6, 2-5, 3-4 (somam 7).';
      };
      d.addEventListener('input', des); des();
    },
    c3(raiz) {
      const f = $(raiz, 'd3-f'), g = $(raiz, 'd3-g');
      const des = () => {
        const F = f.value, G = +g.value; $(raiz, 'd3-g-o').textContent = G + '°';
        const k = Math.cos(G * Math.PI / 180);
        const forma = { ret: [[0, 10], [35, 10], [35, 70], [0, 70]], tri: [[0, 10], [0, 70], [35, 70]], semi: Array.from({ length: 31 }, (_, i) => { const a = -Math.PI / 2 + Math.PI * i / 30; return [30 * Math.cos(a), 40 + 30 * Math.sin(a)]; }) }[F];
        const poly = (pts, sx, cor, op) => `<polygon points="${pts.map(([x, y]) => `${(x * sx).toFixed(1)},${y}`).join(' ')}" fill="${cor}" opacity="${op}" stroke="${cor}" stroke-width=".6"/>`;
        let fantasmas = ''; for (let a = 0; a <= G; a += 30) fantasmas += poly(forma, Math.cos(a * Math.PI / 180), COR.azul, 0.12);
        $(raiz, 'd3-svg').innerHTML = `<line x1="0" y1="0" x2="0" y2="80" stroke="${COR.vermelho}" stroke-width=".8" stroke-dasharray="3"/>` + fantasmas + poly(forma, k, COR.verde, 0.6) + (G >= 180 ? poly(forma, -1, COR.verde, 0.3) : '');
        $(raiz, 'd3-recado').textContent = G < 360 ? `Girando... ${G}° de 360°.` : `Volta completa: ${{ ret: 'cilindro', tri: 'cone', semi: 'esfera' }[F]}.`;
      };
      f.addEventListener('input', des); g.addEventListener('input', des); des();
    }
  };

  const filmes = {
    euler: { montar: p => ({ t: texto(p, 'cubo', 50, 18, 'au-medio'), u: texto(p, '', 50, 44, 'au-medio'), v: texto(p, '', 50, 70, 'au-medio') }), passos: [
      [2200, 'Cubo: 8 vértices, 12 arestas, 6 faces.', a => por(a.u, { html: N('V = 8 · A = 12 · F = 6', 'au-medio') })],
      [2600, '8 − 12 + 6 = <b>2</b>.', a => por(a.v, { html: N('V − A + F = 2', 'au-medio au-certo-txt') })],
      [2600, 'Funciona para todo poliedro convexo.']] },
    molde: { montar: p => ({ a: barra(p, 'círculo', 30, 18, 20, COR.azul), b: barra(p, 'retângulo (2πr × h)', 10, 46, 60, COR.verde, 30), c: barra(p, 'círculo', 30, 78, 20, COR.azul) }), passos: [
      [2400, 'Abra a lata: tampa e fundo são <b>círculos</b>.'],
      [2600, 'A lateral desenrolada é um <b>retângulo</b> de largura 2πr e altura h.'],
      [2600, 'Área total = 2πr² + 2πrh.']] },
    giro: { montar: p => ({ t: texto(p, 'retângulo + eixo', 50, 20, 'au-medio'), u: texto(p, '', 50, 50, 'au-medio'), v: texto(p, '', 50, 78, 'au-pequeno') }), passos: [
      [2200, 'Um retângulo preso pelo lado ao eixo.'],
      [2600, 'Gire 360°: o lado de fora desenha um círculo.', a => por(a.u, { html: N('🔄', 'au-medio') })],
      [2800, 'Nasce um <b>cilindro</b>: o lado do eixo é a altura, o outro é o raio.', a => { por(a.u, { html: N('cilindro', 'au-medio au-certo-txt') }); por(a.v, { html: 'triângulo → cone · semicírculo → esfera' }); }]] }
  };

  const basico = [
    { t: 'Uma pirâmide de base quadrada tem quantos vértices?', a: ['5', '4', '8', '6'], c: 0, r: ['n + 1.', '<b>5</b>.'] },
    { t: 'Um prisma hexagonal tem quantas faces?', a: ['8', '6', '12', '18'], c: 0, r: ['n + 2.', '<b>8</b>.'] },
    { t: 'Um poliedro tem 6 vértices e 8 faces. Quantas arestas?', a: ['12', '14', '10', '16'], c: 0, r: ['A = V + F − 2.', '<b>12</b> (octaedro).'] },
    { t: 'Retângulo de 5 × 2 girando em torno do lado de 5 gera um cilindro de:', a: ['raio 2 e altura 5', 'raio 5 e altura 2', 'raio 2,5 e altura 2', 'raio 5 e altura 5'], c: 0, r: ['Lado do eixo = altura.', '<b>Raio 2, altura 5</b>.'] },
    { t: 'Num dado comum, a face oposta ao 2 é:', a: ['5', '3', '4', '6'], c: 0, r: ['Opostas somam 7.', '<b>5</b>.'] },
    { t: 'Quantos quadrados tem a planificação de um cubo?', a: ['6', '4', '8', '12'], c: 0, r: ['Uma por face.', '<b>6</b>.'] }
  ];
  const enem = [
    { t: 'Uma bola de futebol tradicional é um poliedro com 12 faces pentagonais e 20 hexagonais. Quantos vértices?', a: ['60', '90', '32', '62', '30'], c: 0, r: ['Arestas: (12 · 5 + 20 · 6)/2 = 90. Faces: 32.', 'V = 90 − 32 + 2 = <b>60</b>.'] },
    { t: 'Uma embalagem tem formato de prisma de base triangular. Para montá-la, o molde precisa ter:', a: ['2 triângulos e 3 retângulos', '3 triângulos e 2 retângulos', '4 triângulos', '1 triângulo e 3 retângulos', '2 triângulos e 2 retângulos'], c: 0, r: ['2 bases + 1 retângulo por lado da base.', '<b>2 triângulos e 3 retângulos</b>.'] },
    { t: 'Um copo de papel cônico é feito enrolando um setor circular. O raio do setor corresponde, no cone, à:', a: ['geratriz', 'altura', 'raio da base', 'diâmetro', 'circunferência'], c: 0, r: ['A borda reta do setor vai do vértice à borda do copo.', '<b>Geratriz</b>.'] },
    { t: 'Um cubo é cortado por um plano que passa pelos pontos médios de três arestas que saem do mesmo vértice. A seção é um:', a: ['triângulo equilátero', 'quadrado', 'retângulo', 'hexágono', 'pentágono'], c: 0, r: ['Os três lados da seção são diagonais de meias-faces iguais.', '<b>Triângulo equilátero</b>.'] }
  ];
  const dificil = [
    { t: 'Um poliedro convexo tem só faces triangulares e 12 vértices. Quantas faces?', a: ['20', '12', '30', '8', '18'], c: 0, r: ['A = 3F/2. Euler: 12 − 3F/2 + F = 2 → F/2 = 10.', '<b>F = 20</b> (icosaedro).'] },
    { t: 'Um trapézio retângulo girando em torno do lado perpendicular às bases gera um:', a: ['tronco de cone', 'cone', 'cilindro', 'esfera', 'prisma'], c: 0, r: ['As duas bases viram dois círculos de raios diferentes.', '<b>Tronco de cone</b>.'] },
    { t: 'Retirando um cubinho de cada canto de um cubo grande, o número de faces do sólido resultante é:', a: ['30', '6', '14', '24', '26'], c: 0, r: ['Cada canto retirado cria 3 faces novas e as 6 faces originais continuam (com recortes).', '6 + 8 · 3 = <b>30</b>.'] }
  ];

  cursoMM.definir('solidos-3d', {
    rotulo: 'Matemática · Módulo 6 · Curso completo', titulo: 'Sólidos em 3D', icone: '🧊',
    abre: 'Faces, arestas e vértices, a relação de Euler, contagem de arestas pelas faces, planificações, faces opostas do dado, sólidos de revolução e seções planas.',
    caps: [['c1', '🎲', 'Poliedros e Euler', 12], ['c2', '📐', 'Planificações', 12], ['c3', '🔄', 'Revolução e seções', 12]],
    paginas, sims, filmes, basico, enem, dificil, reais: [],
    final: [basico[2], basico[3], enem[0], enem[1], enem[2], dificil[0], dificil[1], dificil[2]],
    revisao: { centro: 'SÓLIDOS 3D', mapa: [['Euler', 'V − A + F = 2'], ['Arestas', 'soma dos lados ÷ 2'], ['Prisma', 'V 2n · A 3n · F n+2'], ['Pirâmide', 'V n+1 · A 2n · F n+1'], ['Revolução', 'girar figura plana'], ['Seção', 'cortar o sólido']],
      resumo: [['Cilindro aberto', 'retângulo + 2 círculos'], ['Cone aberto', 'setor + círculo'], ['Dado', 'opostas somam 7'], ['Retângulo girando', 'cilindro'], ['Triângulo retângulo girando', 'cone'], ['Semicírculo girando', 'esfera'], ['Seção da esfera', 'sempre círculo']],
      armadilhas: ['Contar cada aresta duas vezes (esquecer o ÷ 2).', 'Achar que faces vizinhas na planificação ficam opostas.', 'Trocar raio e altura no sólido de revolução.', 'Aplicar Euler sem conferir se o poliedro é convexo.'] }
  });
})();
