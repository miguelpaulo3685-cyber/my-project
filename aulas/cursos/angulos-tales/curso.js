// Curso de Ângulos, paralelas e Teorema de Tales (Matemática · Módulo 5). Conteúdo próprio do M&M Estudos.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const rad = g => g * Math.PI / 180;
  const arco = (cx, cy, r, a0, a1, cor) => { const x0 = cx + r * Math.cos(rad(a0)), y0 = cy - r * Math.sin(rad(a0)), x1 = cx + r * Math.cos(rad(a1)), y1 = cy - r * Math.sin(rad(a1)); return `<path d="M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${x1},${y1} Z" fill="${cor}" opacity=".35"/>`; };

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Ângulos: o quanto se gira</h1>
      <p class="au-abre">Um ângulo mede uma abertura, um giro. Uma volta completa tem 360°, meia volta 180°, um canto de folha 90°. Com isso dá para achar ângulos desconhecidos sem transferidor.</p></header>
      <section class="cr-sim" aria-label="Ângulos complementares e suplementares"><h3>Abra o ângulo e veja o que falta para 90° e 180°</h3>
        ${ctl('t1-a', 'Ângulo (°)', 0, 180, 50)}
        <svg id="t1-svg" viewBox="-60 -60 120 70" style="width:100%;max-width:360px;display:block;margin:auto"></svg>
        <div class="cr-trio"><div><small>Tipo</small><span class="cr-num" id="t1-t" style="font-size:.95rem"></span></div><div><small>Complemento (90 − x)</small><span class="cr-num" id="t1-c"></span></div><div><small>Suplemento (180 − x)</small><span class="cr-num" id="t1-s"></span></div></div></section>
      <section class="au-bloco"><h2>Nomes e relações</h2>
        <div class="au-filme" data-filme="giro" aria-label="Animação: giro de 0 a 360 graus"></div>
        <ul class="au-pegadinhas"><li><b>Agudo</b> (&lt; 90°), <b>reto</b> (90°), <b>obtuso</b> (entre 90° e 180°), <b>raso</b> (180°).</li><li><b>Complementares:</b> somam 90°. <b>Suplementares:</b> somam 180°.</li><li><b>Opostos pelo vértice:</b> duas retas que se cruzam formam ângulos opostos <b>iguais</b>.</li><li><b>Bissetriz:</b> divide o ângulo ao meio.</li></ul></section>
      <section class="au-bloco"><h2>Problemas com x</h2>
        <p>"O suplemento de um ângulo é o triplo do seu complemento": 180 − x = 3(90 − x) → 180 − x = 270 − 3x → 2x = 90 → <b>x = 45°</b>.</p>
        <p><b>Relógio:</b> o ponteiro das horas anda 30° por hora (360/12) e 0,5° por minuto. Às 3 h, o ângulo é 90°; às 3 h 30, é 75° (os ponteiros não ficam em 90° + 90°, porque o das horas andou 15°).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> volta 360°, raso 180°, reto 90°. Complemento: 90 − x; suplemento: 180 − x. Opostos pelo vértice são iguais.</p></section>
      ${P(perg('O complemento de 35° é:', ['55°', '145°', '65°', '35°'], 0, '90 − 35.') + perg('Duas retas se cruzam e um dos ângulos mede 70°. Os outros três medem:', ['70°, 110° e 110°', '110°, 110° e 110°', '20°, 70° e 20°', '70°, 70° e 220°'], 0, 'Oposto: 70°; vizinhos: 180 − 70 = 110°.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Paralelas cortadas por uma transversal</h1>
      <p class="au-abre">Duas paralelas cortadas por uma reta formam 8 ângulos, mas só existem dois valores: um agudo e um obtuso, que somam 180°. Reconhecer quem é igual a quem resolve a questão.</p></header>
      <section class="cr-sim" aria-label="Paralelas e transversal"><h3>Incline a transversal e acompanhe os 8 ângulos</h3>
        ${ctl('t2-a', 'Inclinação (°)', 20, 160, 60)}
        <svg id="t2-svg" viewBox="-60 -50 120 100" style="width:100%;max-width:360px;display:block;margin:auto"></svg>
        <p class="au-formula" id="t2-conta"></p></section>
      <section class="au-bloco"><h2>Os pares que valem o mesmo</h2>
        <div class="au-filme" data-filme="paralelas" aria-label="Animação: ângulos correspondentes e alternos"></div>
        <ul class="au-pegadinhas"><li><b>Correspondentes</b> (mesma posição em cada cruzamento): iguais.</li><li><b>Alternos internos</b> (entre as paralelas, lados opostos da transversal): iguais. É o "Z".</li><li><b>Alternos externos</b>: iguais.</li><li><b>Colaterais internos</b> (entre as paralelas, mesmo lado): suplementares, somam 180°. É o "C" ou "U".</li></ul></section>
      <section class="au-bloco"><h2>Soma dos ângulos do triângulo</h2>
        <p>Por que os ângulos de um triângulo somam 180°? Trace uma paralela a um lado passando pelo vértice oposto. Os dois ângulos da base reaparecem como alternos internos lá em cima, e os três juntos formam um ângulo raso: <b>180°</b>.</p>
        <p><b>Ângulo externo</b> de um triângulo = soma dos dois internos não adjacentes.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> com paralelas, só há dois valores de ângulo: x e 180° − x. "Z" iguais; "C" somam 180°.</p></section>
      ${P(perg('Paralelas cortadas por uma transversal: dois alternos internos medem 3x + 10 e 5x − 30. x =', ['20', '25', '10', '40'], 0, 'Iguais: 3x + 10 = 5x − 30 → x = 20 (ângulo de 70°).') + perg('Num triângulo, dois ângulos medem 48° e 67°. O terceiro mede:', ['65°', '115°', '75°', '55°'], 0, '180 − 115.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Teorema de Tales e sombras</h1>
      <p class="au-abre">Tales mediu a altura de uma pirâmide usando sombras: no mesmo instante, a razão altura/sombra é igual para tudo. Feixes de paralelas cortam transversais em partes proporcionais.</p></header>
      <section class="cr-sim" aria-label="Sombras proporcionais"><h3>Meça um prédio pela sombra</h3>
        ${ctl('t3-v', 'Altura da vara (m)', 1, 3, 2)}${ctl('t3-sv', 'Sombra da vara (m)', 1, 5, 3)}${ctl('t3-sp', 'Sombra do prédio (m)', 6, 60, 30)}
        <svg id="t3-svg" viewBox="0 0 200 110" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        <p class="au-formula" id="t3-conta"></p></section>
      <section class="au-bloco"><h2>O teorema</h2>
        <div class="au-filme" data-filme="tales" aria-label="Animação: feixe de paralelas"></div>
        <p>Um feixe de retas <b>paralelas</b> cortado por duas transversais determina segmentos <b>proporcionais</b>: a/b = c/d. Se numa transversal os pedaços são 2 e 3 e na outra o primeiro é 4, o segundo é 6.</p></section>
      <section class="au-bloco"><h2>Aplicações</h2>
        <p><b>Sombras:</b> raios de sol são paralelos. Altura/sombra é constante no mesmo horário: vara 2 m com sombra 3 m; prédio com sombra 30 m → altura 20 m.</p>
        <p><b>Terrenos entre ruas paralelas:</b> lotes com frentes proporcionais aos fundos.</p>
        <p><b>Semelhança:</b> Tales é a base da semelhança de triângulos, o próximo assunto.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> paralelas cortam transversais na mesma proporção. Sol: altura/sombra igual para todos.</p></section>
      ${P(perg('Num feixe de paralelas, uma transversal tem segmentos 4 e 6; na outra, o primeiro mede 10. O segundo mede:', ['15', '12', '6,67', '8'], 0, '4/6 = 10/x → x = 15.') + perg('Uma pessoa de 1,8 m projeta sombra de 1,2 m. No mesmo instante, uma árvore projeta 8 m. A árvore mede:', ['12 m', '5,3 m', '9,6 m', '14,4 m'], 0, '1,8/1,2 = h/8 → h = 12.'))}`
  };

  const sims = {
    c1(raiz) {
      const a = $(raiz, 't1-a');
      const des = () => {
        const A = +a.value; $(raiz, 't1-a-o').textContent = A + '°';
        $(raiz, 't1-svg').innerHTML = arco(0, 0, 50, 0, A, COR.azul) + (A < 90 ? arco(0, 0, 30, A, 90, COR.verde) : '') + arco(0, 0, 20, A, 180, COR.amarelo) +
          `<line x1="-55" y1="0" x2="55" y2="0" stroke="currentColor" stroke-width=".8"/><line x1="0" y1="0" x2="${55 * Math.cos(rad(A))}" y2="${-55 * Math.sin(rad(A))}" stroke="${COR.azul}" stroke-width="1.5"/><line x1="0" y1="0" x2="0" y2="-55" stroke="currentColor" stroke-width=".4" stroke-dasharray="2"/>`;
        $(raiz, 't1-t').textContent = A === 0 ? 'nulo' : A < 90 ? 'agudo' : A === 90 ? 'reto' : A < 180 ? 'obtuso' : 'raso';
        $(raiz, 't1-c').textContent = A <= 90 ? (90 - A) + '°' : 'não tem'; $(raiz, 't1-s').textContent = (180 - A) + '°';
      };
      a.addEventListener('input', des); des();
    },
    c2(raiz) {
      const a = $(raiz, 't2-a');
      const des = () => {
        const A = +a.value, B = 180 - A; $(raiz, 't2-a-o').textContent = A + '°';
        const dx = 60 * Math.cos(rad(A)), dy = 60 * Math.sin(rad(A));
        const rot = (x, y, v, cor) => `<text x="${x}" y="${y}" font-size="6" text-anchor="middle" fill="${cor}">${v}°</text>`;
        const cruz = (cy) => { const cx = -cy / Math.tan(rad(A)); return [rot(cx + 9, cy - 3, A, COR.azul), rot(cx - 9, cy - 3, B, COR.amarelo), rot(cx - 9, cy + 8, A, COR.azul), rot(cx + 9, cy + 8, B, COR.amarelo)].join(''); };
        $(raiz, 't2-svg').innerHTML = `<line x1="-60" y1="-20" x2="60" y2="-20" stroke="currentColor" stroke-width=".8"/><line x1="-60" y1="20" x2="60" y2="20" stroke="currentColor" stroke-width=".8"/><line x1="${-dx}" y1="${dy}" x2="${dx}" y2="${-dy}" stroke="${COR.verde}" stroke-width="1.2"/>` + cruz(-20) + cruz(20);
        $(raiz, 't2-conta').textContent = `Só dois valores: ${A}° (azul) e ${B}° (amarelo), e ${A}° + ${B}° = 180°. Mesma cor = mesmo valor.`;
      };
      a.addEventListener('input', des); des();
    },
    c3(raiz) {
      const v = $(raiz, 't3-v'), sv = $(raiz, 't3-sv'), sp = $(raiz, 't3-sp');
      const des = () => {
        const V = +v.value, SV = +sv.value, SP = +sp.value; $(raiz, 't3-v-o').textContent = V; $(raiz, 't3-sv-o').textContent = SV; $(raiz, 't3-sp-o').textContent = SP;
        const H = SP * V / SV, esc = Math.min(2.6, 95 / Math.max(H, 1), 120 / SP);
        const ch = 100, xp = 20;
        $(raiz, 't3-svg').innerHTML = `<line x1="0" y1="${ch}" x2="200" y2="${ch}" stroke="currentColor" stroke-width=".8"/>` +
          `<rect x="${xp - 8}" y="${ch - H * esc}" width="16" height="${H * esc}" fill="${COR.azul}" opacity=".7"/><line x1="${xp}" y1="${ch - H * esc}" x2="${xp + SP * esc}" y2="${ch}" stroke="${COR.amarelo}" stroke-width=".8" stroke-dasharray="2"/><line x1="${xp}" y1="${ch}" x2="${xp + SP * esc}" y2="${ch}" stroke="${COR.cinza}" stroke-width="3"/>` +
          `<line x1="170" y1="${ch}" x2="170" y2="${ch - V * esc * 3}" stroke="${COR.verde}" stroke-width="2"/><line x1="170" y1="${ch - V * esc * 3}" x2="${170 + SV * esc * 3}" y2="${ch}" stroke="${COR.amarelo}" stroke-width=".6" stroke-dasharray="2"/><text x="170" y="${ch + 8}" font-size="6" text-anchor="middle" fill="currentColor">vara (zoom 3×)</text>`;
        $(raiz, 't3-conta').textContent = `${V}/${SV} = h/${SP} → h = ${SP} × ${V} ÷ ${SV} = ${br(H, 2)} m`;
      };
      [v, sv, sp].forEach(e => e.addEventListener('input', des)); des();
    }
  };

  const filmes = {
    giro: { montar: p => ({ a: barra(p, '', 6, 30, 0, COR.azul), t: texto(p, '0°', 50, 62, 'au-medio'), u: texto(p, '', 50, 88, 'au-pequeno') }), passos: [
      [2000, 'Um giro começa em 0°.'],
      [2200, 'Um quarto de volta: <b>90°</b>, ângulo reto.', a => { largura(a.a, 22, '90°'); por(a.t, { html: N('90° reto', 'au-medio') }); }],
      [2200, 'Meia volta: <b>180°</b>, raso.', a => { largura(a.a, 44, '180°'); por(a.t, { html: N('180° raso', 'au-medio') }); }],
      [2600, 'Volta inteira: <b>360°</b>.', a => { largura(a.a, 88, '360°'); por(a.t, { html: N('360°', 'au-medio au-certo-txt') }); por(a.u, { html: 'complementares: 90° · suplementares: 180°' }); }]] },
    paralelas: { montar: p => ({ t: texto(p, 'r ∥ s cortadas por t', 50, 18, 'au-medio'), u: texto(p, '', 50, 44, 'au-medio'), v: texto(p, '', 50, 68, 'au-medio'), w: texto(p, '', 50, 90, 'au-medio') }), passos: [
      [2400, 'Correspondentes: mesma posição → <b>iguais</b>.', a => por(a.u, { html: N('correspondentes =', 'au-medio') })],
      [2400, 'Alternos internos (o "Z") → <b>iguais</b>.', a => por(a.v, { html: N('alternos =', 'au-medio au-cor-d') })],
      [2600, 'Colaterais internos (o "C") → <b>somam 180°</b>.', a => por(a.w, { html: N('colaterais: 180°', 'au-medio au-certo-txt') })]] },
    tales: { montar: p => ({ a: barra(p, '2', 6, 24, 20, COR.azul), b: barra(p, '3', 28, 24, 30, COR.azul), c: barra(p, '4', 6, 56, 40, COR.verde), d: barra(p, '', 48, 56, 0, COR.verde), t: texto(p, '', 50, 86, 'au-medio') }), passos: [
      [2200, 'Numa transversal, as paralelas cortam pedaços de 2 e 3.'],
      [2400, 'Na outra, o primeiro pedaço mede 4 (o dobro).'],
      [2800, 'O segundo também dobra: <b>6</b>. 2/3 = 4/6.', a => { largura(a.d, 46, '6'); por(a.t, { html: N('2/3 = 4/6', 'au-medio au-certo-txt') }); }]] }
  };

  const basico = [
    { t: 'O suplemento de 128° é:', a: ['52°', '62°', '38°', '232°'], c: 0, r: ['180 − 128.', '<b>52°</b>.'] },
    { t: 'Dois ângulos complementares: um é o dobro do outro. O maior mede:', a: ['60°', '30°', '120°', '45°'], c: 0, r: ['x + 2x = 90 → x = 30.', 'Maior: <b>60°</b>.'] },
    { t: 'Num triângulo isósceles, o ângulo do vértice mede 40°. Cada ângulo da base mede:', a: ['70°', '40°', '140°', '50°'], c: 0, r: ['(180 − 40)/2.', '<b>70°</b>.'] },
    { t: 'Colaterais internos medem 2x e x + 30. x =', a: ['50', '30', '60', '40'], c: 0, r: ['Somam 180: 3x + 30 = 180.', '<b>x = 50</b>.'] },
    { t: 'O ângulo externo de um triângulo mede 120° e um interno não adjacente, 50°. O outro interno não adjacente mede:', a: ['70°', '60°', '130°', '10°'], c: 0, r: ['Externo = soma dos dois não adjacentes.', '120 − 50 = <b>70°</b>.'] },
    { t: 'Que ângulo formam os ponteiros às 2 h em ponto?', a: ['60°', '30°', '120°', '90°'], c: 0, r: ['2 × 30°.', '<b>60°</b>.'] }
  ];
  const enem = [
    { t: 'Num mesmo instante, um poste de 6 m projeta sombra de 4 m e um prédio projeta sombra de 18 m. A altura do prédio é:', a: ['27 m', '12 m', '24 m', '20 m', '16 m'], c: 0, r: ['6/4 = h/18.', 'h = <b>27 m</b>.'] },
    { t: 'Três ruas paralelas cortam duas avenidas. Na avenida A, os quarteirões medem 120 m e 180 m; na B, o primeiro mede 100 m. O segundo quarteirão da B mede:', a: ['150 m', '160 m', '120 m', '216 m', '200 m'], c: 0, r: ['120/180 = 100/x.', 'x = <b>150 m</b>.'] },
    { t: 'Uma rampa sobe formando 15° com o chão. O ângulo entre a rampa e uma parede vertical, no topo, é:', a: ['75°', '15°', '105°', '90°', '165°'], c: 0, r: ['Triângulo retângulo: 90 + 15 + x = 180.', '<b>75°</b>.'] },
    { t: 'Um relógio marca 3 h 20 min. O menor ângulo entre os ponteiros é:', a: ['20°', '30°', '10°', '40°', '0°'], c: 0, r: ['Horas: 3 · 30 + 20 · 0,5 = 100°. Minutos: 20 · 6 = 120°.', 'Diferença: <b>20°</b>.'], armadilha: 'Esquecer que o ponteiro das horas também anda (daria 30°).' },
    { t: 'Três avenidas paralelas são cortadas por duas ruas. Na rua 1, os trechos entre as avenidas medem 40 m e 60 m. Na rua 2, a distância da 1ª à 3ª avenida é 150 m. O trecho da rua 2 entre a 1ª e a 2ª avenida mede:', a: ['60 m', '40 m', '90 m', '75 m', '100 m'], c: 0, r: ['Na rua 1, o trecho é 40 de 100 m no total: 40%.', 'Na rua 2: 40% de 150 = <b>60 m</b>.'], armadilha: 'Achar que o trecho é igual nas duas ruas (40 m).' }
  ];
  const dificil = [
    { t: 'O suplemento do complemento de um ângulo é 130°. O ângulo mede:', a: ['40°', '50°', '130°', '140°', '10°'], c: 0, r: ['180 − (90 − x) = 130 → 90 + x = 130.', '<b>x = 40°</b>.'] },
    { t: 'As bissetrizes de dois ângulos adjacentes suplementares formam um ângulo de:', a: ['90°', '45°', '180°', '60°', 'depende dos ângulos'], c: 0, r: ['Metade de x + metade de (180 − x) = 90.', '<b>90°</b> sempre.'] },
    { t: 'Num triângulo, os ângulos são proporcionais a 2, 3 e 4. O maior mede:', a: ['80°', '60°', '40°', '90°', '100°'], c: 0, r: ['2k + 3k + 4k = 180 → k = 20.', 'Maior: 4 · 20 = <b>80°</b>.'] },
    { t: 'Quantas vezes por dia os ponteiros das horas e dos minutos se sobrepõem?', a: ['22', '24', '12', '11', '48'], c: 0, r: ['Em 12 h, o ponteiro dos minutos dá 12 voltas e o das horas 1: alcança 11 vezes.', 'Em 24 h: <b>22</b>.'] }
  ];

  cursoMM.definir('angulos-tales', {
    rotulo: 'Matemática · Módulo 5 · Curso completo', titulo: 'Ângulos, paralelas e Tales', icone: '📐',
    abre: 'Tipos de ângulo, complemento e suplemento, opostos pelo vértice, paralelas cortadas por transversal, soma dos ângulos do triângulo, Tales e sombras.',
    caps: [['c1', '🧭', 'Ângulos', 12], ['c2', '🛤️', 'Paralelas e transversal', 14], ['c3', '🏛️', 'Tales e sombras', 13]],
    paginas, sims, filmes, basico, enem, dificil, reais: [],
    final: [basico[1], basico[4], enem[0], enem[1], enem[3], dificil[0], dificil[2], dificil[1]],
    revisao: { centro: 'ÂNGULOS E TALES', mapa: [['Complemento', '90 − x'], ['Suplemento', '180 − x'], ['Opostos pelo vértice', 'iguais'], ['Paralelas', '"Z" iguais, "C" somam 180°'], ['Triângulo', 'soma 180°'], ['Tales', 'paralelas → proporção']],
      resumo: [['Volta', '360°'], ['Externo do triângulo', 'soma dos 2 internos opostos'], ['Isósceles', 'ângulos da base iguais'], ['Ponteiro das horas', '30°/h e 0,5°/min'], ['Ponteiro dos minutos', '6°/min'], ['Sombras', 'altura/sombra constante'], ['Bissetriz', 'metade do ângulo']],
      armadilhas: ['Trocar complemento por suplemento.', 'Achar que colaterais são iguais (eles somam 180°).', 'Esquecer que o ponteiro das horas anda com os minutos.', 'Montar a proporção de Tales cruzando pedaços errados.'] }
  });
})();
