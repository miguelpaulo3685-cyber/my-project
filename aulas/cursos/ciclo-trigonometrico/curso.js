// Curso de Leis dos senos e cossenos e ciclo trigonométrico (Matemática · Módulo 7). Conteúdo próprio do M&M Estudos.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const rad = g => g * Math.PI / 180;
  const m = n => br(n, 3).replace('-', '−');

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Lei dos cossenos: Pitágoras para qualquer triângulo</h1>
      <p class="au-abre">Pitágoras só funciona com ângulo reto. Quando o ângulo é outro, a lei dos cossenos corrige a conta: se o ângulo abre, o lado oposto cresce; se fecha, encolhe.</p></header>
      <section class="cr-sim" aria-label="Lei dos cossenos"><h3>Dois lados fixos: abra o ângulo entre eles</h3>
        ${ctl('l1-b', 'Lado b', 2, 10, 5)}${ctl('l1-c', 'Lado c', 2, 10, 8)}${ctl('l1-a', 'Ângulo entre eles (°)', 10, 170, 60)}
        <svg id="l1-svg" viewBox="-5 -5 120 80" style="width:100%;max-width:400px;display:block;margin:auto"></svg>
        <p class="au-formula" id="l1-conta"></p></section>
      <section class="au-bloco"><h2>a² = b² + c² − 2bc · cos A</h2>
        <div class="au-filme" data-filme="cossenos" aria-label="Animação: ângulo de 90 graus vira Pitágoras"></div>
        <p>Use quando conhece <b>dois lados e o ângulo entre eles</b> (ou os três lados e quer um ângulo). Com A = 90°, cos 90° = 0 e sobra Pitágoras. Com A = 60°, cos 60° = 1/2: a² = b² + c² − bc.</p>
        <p>Exemplo: lados 5 e 8 com 60° entre eles. a² = 25 + 64 − 40 = 49 → a = 7.</p></section>
      <section class="au-bloco"><h2>Ângulo obtuso</h2>
        <p>Se A &gt; 90°, cos A é negativo: o termo −2bc cos A vira <b>soma</b>, e o lado oposto fica maior que em Pitágoras. Com 120° (cos = −1/2): a² = b² + c² + bc.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> dois lados e o ângulo entre eles → lei dos cossenos. Ângulo maior que 90° aumenta o lado oposto.</p></section>
      ${P(perg('Lados 3 e 5 com ângulo de 120° entre eles. O terceiro lado mede:', ['7', '√19', '8', '√34'], 0, '9 + 25 + 15 = 49.') + perg('Num triângulo de lados 3, 4 e 5, o ângulo oposto ao 5 mede:', ['90°', '60°', '45°', '120°'], 0, '25 = 9 + 16 − 24 cos A → cos A = 0.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Lei dos senos</h1>
      <p class="au-abre">Num triângulo, o maior ângulo fica em frente ao maior lado. A lei dos senos transforma essa ideia em conta: cada lado dividido pelo seno do ângulo oposto dá sempre o mesmo número.</p></header>
      <section class="cr-sim" aria-label="Lei dos senos"><h3>Mude dois ângulos e um lado: os outros lados saem</h3>
        ${ctl('l2-a', 'Ângulo A (°)', 15, 120, 45)}${ctl('l2-b', 'Ângulo B (°)', 15, 120, 60)}${ctl('l2-l', 'Lado a (oposto a A)', 3, 12, 8)}
        <table class="au-tabela" id="l2-tab"></table><p class="au-formula" id="l2-conta"></p></section>
      <section class="au-bloco"><h2>a / sen A = b / sen B = c / sen C = 2R</h2>
        <div class="au-filme" data-filme="senos" aria-label="Animação: lado sobre seno do oposto"></div>
        <p>Use quando conhece <b>dois ângulos e um lado</b> (ou dois lados e um ângulo oposto a um deles). Exemplo: A = 30°, B = 45°, a = 10. b = 10 · sen 45°/sen 30° = 10 · (√2/2)/(1/2) = <b>10√2</b>.</p>
        <p>O número comum é o diâmetro 2R da circunferência que passa pelos três vértices.</p></section>
      <section class="au-bloco"><h2>Qual lei usar?</h2>
        <ul class="au-pegadinhas"><li>Dois lados e o ângulo <b>entre</b> eles → <b>cossenos</b>.</li><li>Três lados → <b>cossenos</b> (para achar ângulo).</li><li>Dois ângulos e um lado → <b>senos</b> (o terceiro ângulo é 180° menos os outros).</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> lado/sen(oposto) é constante. Lado com ângulo oposto conhecido → senos.</p></section>
      ${P(perg('A = 30°, a = 6. O diâmetro da circunferência circunscrita é:', ['12', '6', '3', '6√3'], 0, '2R = 6/sen 30° = 12.') + perg('Num triângulo, A = 45°, B = 60° e a = 2√2. b =', ['2√3', '√6', '4', '2'], 0, 'b = 2√2 · (√3/2)/(√2/2) = 2√3.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>O ciclo trigonométrico e os fenômenos que se repetem</h1>
      <p class="au-abre">Marés, roda-gigante, batimentos, temperatura ao longo do ano: tudo sobe e desce periodicamente. No ciclo trigonométrico, seno e cosseno passam a valer para qualquer ângulo, e viram ondas.</p></header>
      <section class="cr-sim" aria-label="Ciclo e onda"><h3>Gire o ponto no círculo e veja a onda do seno nascer</h3>
        ${ctl('l3-a', 'Ângulo (°)', 0, 360, 135)}
        <svg id="l3-svg" viewBox="-30 -30 160 60" style="width:100%;max-width:460px;display:block;margin:auto"></svg>
        <div class="cr-trio"><div><small>sen</small><span class="cr-num" id="l3-s"></span></div><div><small>cos</small><span class="cr-num" id="l3-c"></span></div><div><small>Quadrante</small><span class="cr-num" id="l3-q"></span></div></div></section>
      <section class="au-bloco"><h2>Seno é altura, cosseno é sombra</h2>
        <div class="au-filme" data-filme="ciclo" aria-label="Animação: ponto girando no círculo de raio 1"></div>
        <p>No círculo de raio 1, o ponto do ângulo θ tem coordenadas <b>(cos θ, sen θ)</b>. Sinais: 1º quadrante (+, +), 2º (−, +), 3º (−, −), 4º (+, −). Ângulos maiores que 360° dão voltas: sen 390° = sen 30°.</p>
        <p><b>Radianos:</b> 180° = π rad. 90° = π/2; 60° = π/3; 30° = π/6.</p></section>
      <section class="au-bloco"><h2>Funções periódicas no ENEM</h2>
        <p>Modelos do tipo <b>f(t) = A + B · sen(kt)</b>: A é o valor médio, B a amplitude (o quanto oscila), período = 2π/k (ou 360°/k). Valor máximo A + B; mínimo A − B.</p>
        <p>Exemplo: altura de uma cabine na roda-gigante h(t) = 20 + 18 · sen(πt/10). Máximo 38 m, mínimo 2 m, período 20 min.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> ponto no círculo = (cos, sen). A + B·sen: máximo A + B, mínimo A − B.</p></section>
      ${P(perg('sen 150° =', ['1/2', '−1/2', '√3/2', '−√3/2'], 0, '2º quadrante, seno positivo; ref. 30°.') + perg('A temperatura de uma cidade segue T(t) = 22 + 6 sen(...). A temperatura mínima é:', ['16 °C', '22 °C', '28 °C', '6 °C'], 0, 'A − B = 22 − 6.'))}`
  };

  const sims = {
    c1(raiz) {
      const b = $(raiz, 'l1-b'), c = $(raiz, 'l1-c'), a = $(raiz, 'l1-a');
      const des = () => {
        const B = +b.value, C = +c.value, A = +a.value; $(raiz, 'l1-b-o').textContent = B; $(raiz, 'l1-c-o').textContent = C; $(raiz, 'l1-a-o').textContent = A + '°';
        const px = C, py = 0, qx = B * Math.cos(rad(A)), qy = B * Math.sin(rad(A));
        const minx = Math.min(0, qx), e = Math.min(110 / (Math.max(px, qx) - minx), 70 / Math.max(qy, 1)), ox = -minx * e + 2;
        const T = (x, y) => `${ox + x * e},${72 - y * e}`;
        const L = Math.sqrt(B * B + C * C - 2 * B * C * Math.cos(rad(A)));
        $(raiz, 'l1-svg').innerHTML = `<polygon points="${T(0, 0)} ${T(px, py)} ${T(qx, qy)}" fill="${COR.azul}" opacity=".25" stroke="currentColor" stroke-width=".6"/><line x1="${T(px, py).split(',')[0]}" y1="${T(px, py).split(',')[1]}" x2="${T(qx, qy).split(',')[0]}" y2="${T(qx, qy).split(',')[1]}" stroke="${COR.vermelho}" stroke-width="1.6"/><text x="${ox + 4}" y="70" font-size="5" fill="currentColor">${A}°</text>`;
        $(raiz, 'l1-conta').textContent = `a² = ${B}² + ${C}² − 2·${B}·${C}·cos ${A}° = ${B * B + C * C} − ${2 * B * C}·(${m(Math.cos(rad(A)))}) = ${br(L * L, 2)} → a ≈ ${br(L, 2)} (lado vermelho)`;
      };
      [b, c, a].forEach(e => e.addEventListener('input', des)); des();
    },
    c2(raiz) {
      const a = $(raiz, 'l2-a'), b = $(raiz, 'l2-b'), l = $(raiz, 'l2-l');
      const des = () => {
        let A = +a.value, B = +b.value; const La = +l.value;
        if (A + B > 170) B = 170 - A;
        const C = 180 - A - B; $(raiz, 'l2-a-o').textContent = A + '°'; $(raiz, 'l2-b-o').textContent = B + '°'; $(raiz, 'l2-l-o').textContent = La;
        const k = La / Math.sin(rad(A));
        $(raiz, 'l2-tab').innerHTML = `<tr><th>Ângulo</th><td>A = ${A}°</td><td>B = ${B}°</td><td>C = ${C}°</td></tr><tr><th>Lado oposto</th><td>a = ${La}</td><td>b ≈ ${br(k * Math.sin(rad(B)), 2)}</td><td>c ≈ ${br(k * Math.sin(rad(C)), 2)}</td></tr>`;
        $(raiz, 'l2-conta').textContent = `Constante: a/sen A = ${La}/${m(Math.sin(rad(A)))} ≈ ${br(k, 2)} = 2R. Maior ângulo, maior lado.`;
      };
      [a, b, l].forEach(e => e.addEventListener('input', des)); des();
    },
    c3(raiz) {
      const a = $(raiz, 'l3-a');
      const des = () => {
        const A = +a.value; $(raiz, 'l3-a-o').textContent = A + '°';
        const s = Math.sin(rad(A)), c = Math.cos(rad(A)), R = 24;
        const onda = Array.from({ length: A + 1 }, (_, g) => `${40 + g * 90 / 360},${-R * Math.sin(rad(g))}`).join(' ');
        $(raiz, 'l3-svg').innerHTML = `<circle cx="0" cy="0" r="${R}" fill="none" stroke="currentColor" stroke-width=".4"/><line x1="-28" y1="0" x2="132" y2="0" stroke="currentColor" stroke-width=".3" opacity=".6"/><line x1="0" y1="-28" x2="0" y2="28" stroke="currentColor" stroke-width=".3" opacity=".6"/>` +
          `<line x1="0" y1="0" x2="${R * c}" y2="${-R * s}" stroke="${COR.amarelo}" stroke-width=".8"/><line x1="${R * c}" y1="0" x2="${R * c}" y2="${-R * s}" stroke="${COR.vermelho}" stroke-width="1.2"/><line x1="0" y1="0" x2="${R * c}" y2="0" stroke="${COR.verde}" stroke-width="1.2"/>` +
          `<circle cx="${R * c}" cy="${-R * s}" r="1.6" fill="${COR.azul}"/><line x1="${R * c}" y1="${-R * s}" x2="${40 + A * 90 / 360}" y2="${-R * s}" stroke="${COR.azul}" stroke-width=".3" stroke-dasharray="1.5"/><polyline points="${onda}" fill="none" stroke="${COR.vermelho}" stroke-width="1"/>`;
        $(raiz, 'l3-s').textContent = m(s); $(raiz, 'l3-c').textContent = m(c);
        $(raiz, 'l3-q').textContent = A % 90 === 0 ? 'sobre um eixo' : ['1º (+, +)', '2º (−, +)', '3º (−, −)', '4º (+, −)'][Math.floor(A / 90) % 4];
      };
      a.addEventListener('input', des); des();
    }
  };

  const filmes = {
    cossenos: { montar: p => ({ t: texto(p, 'a² = b² + c² − 2bc cos A', 50, 22, 'au-medio'), u: texto(p, '', 50, 50, 'au-medio'), v: texto(p, '', 50, 78, 'au-medio') }), passos: [
      [2400, 'Se A = 90°, cos A = 0: o último termo some.', a => por(a.u, { html: N('a² = b² + c² (Pitágoras!)', 'au-medio') })],
      [2600, 'Se A < 90°, cos A > 0: subtrai, o lado fica menor.', a => por(a.v, { html: N('ângulo fecha → lado encolhe', 'au-medio au-cor-d') })],
      [2600, 'Se A > 90°, cos A < 0: soma, o lado fica maior.', a => por(a.v, { html: N('ângulo abre → lado cresce', 'au-medio au-certo-txt') })]] },
    senos: { montar: p => ({ t: texto(p, 'a / sen A = b / sen B', 50, 22, 'au-medio'), u: texto(p, '', 50, 50, 'au-medio'), v: texto(p, '', 50, 78, 'au-medio') }), passos: [
      [2400, 'A = 30°, B = 45°, a = 10.'],
      [2600, 'b = 10 · sen 45° / sen 30°.', a => por(a.u, { html: N('b = 10 · (√2/2)/(1/2)', 'au-medio') })],
      [2800, 'b = <b>10√2</b> ≈ 14,1: maior ângulo, maior lado.', a => por(a.v, { html: N('b = 10√2', 'au-medio au-certo-txt') })]] },
    ciclo: { montar: p => ({ t: texto(p, 'círculo de raio 1', 50, 20, 'au-medio'), u: texto(p, '', 50, 48, 'au-medio'), v: texto(p, '', 50, 76, 'au-medio') }), passos: [
      [2200, 'Um ponto gira no círculo de raio 1.'],
      [2600, 'Sua <b>altura</b> é o seno; sua <b>sombra</b> no eixo x é o cosseno.', a => por(a.u, { html: N('(cos θ, sen θ)', 'au-medio') })],
      [2800, 'Girando sem parar, a altura sobe e desce: uma <b>onda</b>.', a => por(a.v, { html: N('〰 seno', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: 'Lados 4 e 6 com 60° entre eles. O terceiro lado:', a: ['2√7', '√52', '10', '2√13'], c: 0, r: ['16 + 36 − 24 = 28.', '<b>2√7</b>.'] },
    { t: 'Num triângulo, A = 30°, B = 90° e a = 5. b =', a: ['10', '5√3', '5/2', '5√2'], c: 0, r: ['b = 5 · sen 90°/sen 30° = 5/0,5.', '<b>10</b>.'] },
    { t: 'cos 180° =', a: ['−1', '0', '1', '1/2'], c: 0, r: ['Ponto (−1, 0).', '<b>−1</b>.'] },
    { t: 'sen 270° =', a: ['−1', '0', '1', '−1/2'], c: 0, r: ['Ponto (0, −1).', '<b>−1</b>.'] },
    { t: '120° em radianos:', a: ['2π/3', 'π/3', '3π/2', '4π/3'], c: 0, r: ['120/180 · π.', '<b>2π/3</b>.'] },
    { t: 'f(t) = 10 + 3 sen t. Valor máximo:', a: ['13', '10', '30', '7'], c: 0, r: ['sen t máximo = 1.', '<b>13</b>.'] }
  ];
  const enem = [
    { t: 'Dois navios saem do mesmo porto, um a 30 km para o norte e outro a 40 km numa direção que forma 60° com a do primeiro. A distância entre eles é (√13 ≈ 3,6):', a: ['36 km', '50 km', '70 km', '10 km', '25 km'], c: 0, r: ['d² = 900 + 1 600 − 2 · 30 · 40 · 1/2 = 1 300.', 'd = 10√13 ≈ <b>36 km</b>.'] },
    { t: 'O nível do mar num porto segue h(t) = 3 + 1,5 · cos(πt/6), com t em horas. A diferença entre maré alta e maré baixa é:', a: ['3 m', '1,5 m', '4,5 m', '6 m', '12 m'], c: 0, r: ['Máximo 4,5 m; mínimo 1,5 m.', 'Diferença: <b>3 m</b> (o dobro da amplitude).'] },
    { t: 'Uma roda-gigante de 40 m de diâmetro tem o centro a 22 m do chão. A altura mínima de uma cabine é:', a: ['2 m', '22 m', '42 m', '20 m', '0 m'], c: 0, r: ['Raio 20: centro − raio.', '22 − 20 = <b>2 m</b>.'] },
    { t: 'Para medir a distância entre duas árvores A e B separadas por um lago, uma pessoa em C mede CA = 60 m, CB = 80 m e o ângulo ACB = 90°. AB =', a: ['100 m', '140 m', '70 m', '20 m', '120 m'], c: 0, r: ['Com 90°, a lei dos cossenos vira Pitágoras.', '<b>100 m</b>.'] }
  ];
  const dificil = [
    { t: 'Num triângulo, os lados medem 5, 7 e 8. O ângulo oposto ao lado 7 mede:', a: ['60°', '45°', '30°', '90°', '120°'], c: 0, r: ['49 = 25 + 64 − 80 cos A → cos A = 40/80 = 1/2.', '<b>60°</b>.'] },
    { t: 'O período de f(t) = 5 + 2 sen(4t) (t em radianos) é:', a: ['π/2', '2π', '4π', 'π/4', '8π'], c: 0, r: ['Período = 2π/k = 2π/4.', '<b>π/2</b>.'] },
    { t: 'sen 1 110° é igual a:', a: ['1/2', '√3/2', '−1/2', '0', '1'], c: 0, r: ['1 110 = 3 · 360 + 30.', 'sen 30° = <b>1/2</b>.'] }
  ];

  cursoMM.definir('ciclo-trigonometrico', {
    rotulo: 'Matemática · Módulo 7 · Curso completo', titulo: 'Leis dos senos, cossenos e o ciclo', icone: '🎡',
    abre: 'Lei dos cossenos como Pitágoras generalizado, lei dos senos, quando usar cada uma, o ciclo trigonométrico, radianos e funções periódicas como marés e roda-gigante.',
    caps: [['c1', '📏', 'Lei dos cossenos', 13], ['c2', '🔺', 'Lei dos senos', 12], ['c3', '🎡', 'Ciclo e periodicidade', 15]],
    paginas, sims, filmes, basico, enem, dificil, reais: [],
    final: [basico[0], basico[1], basico[4], enem[0], enem[1], enem[2], dificil[0], dificil[1]],
    revisao: { centro: 'LEIS E CICLO', mapa: [['Cossenos', 'a² = b² + c² − 2bc cos A'], ['Senos', 'a/sen A = 2R'], ['Usar cossenos', '2 lados + ângulo entre'], ['Usar senos', '2 ângulos + lado'], ['Ciclo', '(cos, sen)'], ['Periódica', 'A ± B']],
      resumo: [['A = 90°', 'vira Pitágoras'], ['cos > 90°', 'negativo'], ['180°', 'π rad'], ['Sinais', '1º ++, 2º −+, 3º −−, 4º +−'], ['Voltas', 'tira múltiplos de 360°'], ['Período', '2π/k'], ['Máx / mín', 'A + B / A − B']],
      armadilhas: ['Esquecer o sinal negativo do cosseno de ângulo obtuso.', 'Usar lei dos senos sem o ângulo oposto ao lado conhecido.', 'Confundir amplitude com a diferença entre máximo e mínimo.', 'Misturar graus e radianos.'] }
  });
})();
