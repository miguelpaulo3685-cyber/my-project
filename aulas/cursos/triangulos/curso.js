// Curso de Semelhança de triângulos e Teorema de Pitágoras (Matemática · Módulo 5). Conteúdo próprio do M&M Estudos.
// Questão real do ENEM: prova do INEP, resolução nossa.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Semelhança: mesma forma, outro tamanho</h1>
      <p class="au-abre">Uma foto ampliada, um mapa, uma maquete: tudo semelhante ao original. Ângulos iguais, lados proporcionais. A razão entre os lados é a escala.</p></header>
      <section class="cr-sim" aria-label="Triângulos semelhantes"><h3>Amplie o triângulo e compare lados, perímetro e área</h3>
        ${ctl('s1-k', 'Razão de semelhança k', 0.5, 3, 2, 0.25)}
        <svg id="s1-svg" viewBox="0 0 220 120" style="width:100%;max-width:440px;display:block;margin:auto"></svg>
        <div class="cr-trio"><div><small>Lados</small><span class="cr-num" id="s1-l"></span></div><div><small>Perímetro</small><span class="cr-num" id="s1-p"></span></div><div><small>Área</small><span class="cr-num" id="s1-a"></span></div></div></section>
      <section class="au-bloco"><h2>Quando dois triângulos são semelhantes</h2>
        <div class="au-filme" data-filme="semelhanca" aria-label="Animação: triângulo pequeno dentro do grande"></div>
        <p>Basta ter <b>dois ângulos iguais</b> (o terceiro vem de graça, porque a soma é 180°). Caso clássico: uma reta paralela a um lado corta um triângulo menor, semelhante ao grande. Também valem: três lados proporcionais, ou dois lados proporcionais com o ângulo entre eles igual.</p></section>
      <section class="au-bloco"><h2>A razão k e o que ela faz</h2>
        <ul class="au-pegadinhas"><li>Lados, alturas e perímetros: multiplicados por <b>k</b>.</li><li>Áreas: multiplicadas por <b>k²</b>.</li><li>Volumes (sólidos semelhantes): por <b>k³</b>.</li></ul>
        <p>Dobrar a escala de um mapa deixa as áreas 4 vezes maiores. Reduzir lados em 20% (k = 0,8) deixa a área com 0,64 do original: reduzida em 36%.</p>
        <p><b>Monte a proporção com lados correspondentes</b> (os que ficam diante de ângulos iguais).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> dois ângulos iguais bastam. Comprimento × k, área × k², volume × k³.</p></section>
      ${P(perg('Dois triângulos semelhantes têm razão 3. Se o menor tem área 10 cm², o maior tem:', ['30 cm²', '90 cm²', '60 cm²', '270 cm²'], 1, 'Área × k² = × 9.') + perg('Uma reta paralela à base de um triângulo de altura 12 corta um triângulo menor de altura 4. A base do grande é 15; a do pequeno é:', ['5', '3', '7,5', '45'], 0, 'k = 4/12 = 1/3 → 15/3 = 5.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Teorema de Pitágoras</h1>
      <p class="au-abre">No triângulo retângulo, o quadrado construído sobre o maior lado tem exatamente a área dos outros dois juntos. Escadas, telas de TV, rampas e distâncias no mapa saem daí.</p></header>
      <section class="cr-sim" aria-label="Pitágoras com áreas"><h3>Mude os catetos e compare as áreas dos quadrados</h3>
        ${ctl('s2-a', 'Cateto a', 1, 12, 3)}${ctl('s2-b', 'Cateto b', 1, 12, 4)}
        <svg id="s2-svg" viewBox="-45 -110 160 160" style="width:100%;max-width:320px;display:block;margin:auto"></svg>
        <p class="au-formula" id="s2-conta"></p></section>
      <section class="au-bloco"><h2>a² + b² = c²</h2>
        <div class="au-filme" data-filme="pitagoras" aria-label="Animação: 9 + 16 = 25"></div>
        <p>Catetos a e b (formam o ângulo reto), hipotenusa c (oposta ao ângulo reto, o maior lado). <b>c² = a² + b²</b>. Catetos 3 e 4: c² = 9 + 16 = 25 → c = 5.</p>
        <p><b>Ternos pitagóricos</b> para reconhecer de cara: 3-4-5, 5-12-13, 8-15-17, 7-24-25 e seus múltiplos (6-8-10, 9-12-15...).</p></section>
      <section class="au-bloco"><h2>Aplicações diretas</h2>
        <ul class="au-pegadinhas"><li><b>Diagonal do quadrado</b> de lado ℓ: ℓ√2.</li><li><b>Altura do triângulo equilátero</b> de lado ℓ: ℓ√3/2.</li><li><b>Diagonal do retângulo</b> a × b: √(a² + b²).</li><li><b>Escada encostada:</b> chão, parede e escada formam um triângulo retângulo.</li><li><b>Distância entre dois pontos</b> no plano: √(Δx² + Δy²).</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> hipotenusa² = soma dos quadrados dos catetos. Só vale em triângulo retângulo.</p></section>
      ${P(perg('Uma escada de 5 m está encostada num muro com o pé a 3 m do muro. A que altura ela toca o muro?', ['4 m', '2 m', '8 m', '√34 m'], 0, '5² − 3² = 16 → 4 m.') + perg('A diagonal de um quadrado de lado 6 cm mede:', ['6√2 cm', '12 cm', '36 cm', '6√3 cm'], 0, 'ℓ√2.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Relações no triângulo retângulo e problemas</h1>
      <p class="au-abre">A altura relativa à hipotenusa divide o triângulo retângulo em dois triângulos menores, os três semelhantes entre si. Daí saem relações que o ENEM usa em rampas, telhados e projeções.</p></header>
      <section class="cr-sim" aria-label="Altura relativa à hipotenusa"><h3>Mova o pé da altura e veja h² = m · n</h3>
        ${ctl('s3-m', 'Projeção m', 1, 16, 4)}${ctl('s3-n', 'Projeção n', 1, 16, 9)}
        <svg id="s3-svg" viewBox="-2 -2 104 64" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        <p class="au-formula" id="s3-conta"></p></section>
      <section class="au-bloco"><h2>As relações métricas</h2>
        <div class="au-filme" data-filme="metricas" aria-label="Animação: três triângulos semelhantes"></div>
        <p>Hipotenusa a = m + n (as projeções dos catetos), altura h, catetos b e c:</p>
        <div class="au-quadro"><div><b>h²</b>= m · n</div><div><b>b²</b>= a · m</div><div><b>c²</b>= a · n</div><div><b>b · c</b>= a · h</div></div>
        <p>Todas vêm da semelhança. Se esquecer a fórmula, monte a proporção entre os triângulos.</p></section>
      <section class="au-bloco"><h2>Estratégia para problemas</h2>
        <ol class="au-passos"><li>Desenhe e marque o ângulo reto.</li><li>Procure triângulos com dois ângulos iguais (semelhantes) ou retângulos (Pitágoras).</li><li>Monte a equação e confira se o resultado faz sentido (hipotenusa é o maior lado).</li></ol>
        <p class="cr-ideia"><b>Ideia-chave:</b> altura sobre a hipotenusa cria três triângulos semelhantes: h² = m · n.</p></section>
      ${P(perg('Num triângulo retângulo, as projeções dos catetos sobre a hipotenusa medem 4 e 9. A altura relativa à hipotenusa mede:', ['6', '13', '36', '6,5'], 0, 'h² = 4 · 9 = 36.') + perg('Catetos 6 e 8. A altura relativa à hipotenusa mede:', ['4,8', '10', '7', '5'], 0, 'Hipotenusa 10; b · c = a · h → 48 = 10h.'))}`
  };

  const sims = {
    c1(raiz) {
      const k = $(raiz, 's1-k');
      const des = () => {
        const K = +k.value; $(raiz, 's1-k-o').textContent = br(K, 2);
        const tri = (x, y, s, cor) => `<polygon points="${x},${y} ${x + 4 * s},${y} ${x},${y - 3 * s}" fill="${cor}" opacity=".55" stroke="${cor}"/>`;
        const s0 = 10, s1 = 10 * K;
        $(raiz, 's1-svg').innerHTML = tri(10, 110, s0, COR.azul) + tri(70, 110, s1, COR.verde) + `<text x="30" y="118" font-size="6" fill="currentColor">3-4-5</text><text x="${70 + 2 * s1}" y="118" font-size="6" fill="currentColor" text-anchor="middle">${br(3 * K, 2)}-${br(4 * K, 2)}-${br(5 * K, 2)}</text>`;
        $(raiz, 's1-l').textContent = '× ' + br(K, 2); $(raiz, 's1-p').textContent = `12 → ${br(12 * K, 2)}`; $(raiz, 's1-a').textContent = `6 → ${br(6 * K * K, 2)} (× ${br(K * K, 3)})`;
      };
      k.addEventListener('input', des); des();
    },
    c2(raiz) {
      const a = $(raiz, 's2-a'), b = $(raiz, 's2-b');
      const des = () => {
        const A = +a.value, B = +b.value, C = Math.hypot(A, B); $(raiz, 's2-a-o').textContent = A; $(raiz, 's2-b-o').textContent = B;
        const e = 60 / Math.max(A + C, B + C, A + B), ax = A * e, by = B * e;
        const ux = by / (C * e), uy = -ax / (C * e); // normal externa da hipotenusa
        const h = C * e;
        const xs = [-by, 0, ax, ux * h, ax + ux * h], ys = [ax, 0, -by, -by + uy * h, uy * h];
        const x0 = Math.min(...xs) - 3, y0 = Math.min(...ys) - 3, w = Math.max(...xs) - x0 + 3, hh = Math.max(...ys) - y0 + 3;
        $(raiz, 's2-svg').setAttribute('viewBox', `${x0} ${y0} ${w} ${hh}`);
        $(raiz, 's2-svg').innerHTML = `<rect x="0" y="0" width="${ax}" height="${ax}" fill="${COR.azul}" opacity=".45"/>` +
          `<rect x="${-by}" y="${-by}" width="${by}" height="${by}" fill="${COR.amarelo}" opacity=".45"/>` +
          `<polygon points="${ax},0 0,${-by} ${ux * h},${-by + uy * h} ${ax + ux * h},${uy * h}" fill="${COR.verde}" opacity=".45"/>` +
          `<polygon points="0,0 ${ax},0 0,${-by}" fill="var(--superficie-2)" stroke="currentColor" stroke-width=".5"/>`;
        $(raiz, 's2-conta').textContent = `${A}² + ${B}² = ${A * A} + ${B * B} = ${A * A + B * B} = c² → c = ${Number.isInteger(C) ? C : '√' + (A * A + B * B) + ' ≈ ' + br(C, 2)}${Number.isInteger(C) ? ' (terno pitagórico!)' : ''}`;
      };
      a.addEventListener('input', des); b.addEventListener('input', des); des();
    },
    c3(raiz) {
      const m = $(raiz, 's3-m'), n = $(raiz, 's3-n');
      const des = () => {
        const M = +m.value, Nn = +n.value, H = Math.sqrt(M * Nn), A = M + Nn; $(raiz, 's3-m-o').textContent = M; $(raiz, 's3-n-o').textContent = Nn;
        const e = Math.min(100 / A, 58 / H), xm = M * e, xa = A * e, yh = H * e;
        $(raiz, 's3-svg').innerHTML = `<polygon points="0,60 ${xa},60 ${xm},${60 - yh}" fill="${COR.azul}" opacity=".25" stroke="currentColor" stroke-width=".4"/><line x1="${xm}" y1="60" x2="${xm}" y2="${60 - yh}" stroke="${COR.vermelho}" stroke-width=".8"/>` +
          `<text x="${xm / 2}" y="59" font-size="4" text-anchor="middle" fill="currentColor">m = ${M}</text><text x="${(xm + xa) / 2}" y="59" font-size="4" text-anchor="middle" fill="currentColor">n = ${Nn}</text><text x="${xm + 1.5}" y="${60 - yh / 2}" font-size="4" fill="${COR.vermelho}">h</text>`;
        $(raiz, 's3-conta').textContent = `h² = m · n = ${M} · ${Nn} = ${M * Nn} → h = ${Number.isInteger(H) ? H : '≈ ' + br(H, 2)} · catetos: b = √(a·m) = √${A * M} ≈ ${br(Math.sqrt(A * M), 2)}, c = √(a·n) = √${A * Nn} ≈ ${br(Math.sqrt(A * Nn), 2)}`;
      };
      m.addEventListener('input', des); n.addEventListener('input', des); des();
    }
  };

  const filmes = {
    semelhanca: { montar: p => ({ a: barra(p, 'pequeno: 3-4-5', 6, 28, 30, COR.azul), b: barra(p, '', 6, 54, 0, COR.verde), t: texto(p, '', 50, 84, 'au-medio') }), passos: [
      [2200, 'Um triângulo 3-4-5.'],
      [2600, 'Ampliado com k = 2: 6-8-10. Mesmos ângulos.', a => largura(a.b, 60, 'grande: 6-8-10')],
      [2800, 'Lados × 2, mas a área: 6 → <b>24</b> (× 4 = k²).', a => por(a.t, { html: N('área × k²', 'au-medio au-certo-txt') })]] },
    pitagoras: { montar: p => ({ a: barra(p, '3² = 9', 6, 24, 18, COR.azul), b: barra(p, '4² = 16', 26, 24, 32, COR.amarelo), c: barra(p, '', 6, 54, 0, COR.verde), t: texto(p, '', 50, 84, 'au-medio') }), passos: [
      [2400, 'Quadrados sobre os catetos: 9 e 16.'],
      [2600, 'Juntos: 25, exatamente o quadrado sobre a hipotenusa.', a => largura(a.c, 52, '5² = 25')],
      [2800, '<b>a² + b² = c²</b> → c = 5.', a => por(a.t, { html: N('9 + 16 = 25', 'au-medio au-certo-txt') })]] },
    metricas: { montar: p => ({ t: texto(p, 'altura sobre a hipotenusa', 50, 20, 'au-medio'), u: texto(p, '', 50, 48, 'au-medio'), v: texto(p, '', 50, 76, 'au-medio') }), passos: [
      [2400, 'A altura divide o triângulo em <b>dois menores</b>.'],
      [2600, 'Os três têm os mesmos ângulos: são <b>semelhantes</b>.', a => por(a.u, { html: N('3 triângulos semelhantes', 'au-medio') })],
      [2800, 'Da proporção h/m = n/h sai <b>h² = m · n</b>.', a => por(a.v, { html: N('h² = m · n', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: 'Catetos 5 e 12. Hipotenusa:', a: ['13', '17', '7', '√119'], c: 0, r: ['25 + 144 = 169.', '<b>13</b>.'] },
    { t: 'Hipotenusa 10 e um cateto 6. O outro cateto:', a: ['8', '4', '√136', '16'], c: 0, r: ['100 − 36 = 64.', '<b>8</b>.'] },
    { t: 'Altura de um triângulo equilátero de lado 10:', a: ['5√3', '10√3', '5', '5√2'], c: 0, r: ['ℓ√3/2.', '<b>5√3</b> ≈ 8,66.'] },
    { t: 'Dois triângulos semelhantes têm lados correspondentes 4 e 10. A razão entre as áreas (menor/maior) é:', a: ['4/25', '2/5', '16/25', '5/2'], c: 0, r: ['k = 2/5; áreas: k².', '<b>4/25</b>.'] },
    { t: 'Um poste de 8 m projeta sombra de 6 m. A distância do topo do poste à ponta da sombra é:', a: ['10 m', '14 m', '√28 m', '12 m'], c: 0, r: ['Triângulo 6-8-10.', '<b>10 m</b>.'] },
    { t: 'Qual destes NÃO é triângulo retângulo?', a: ['5, 6, 8', '6, 8, 10', '5, 12, 13', '9, 12, 15'], c: 0, r: ['25 + 36 = 61 ≠ 64.', '<b>5, 6, 8</b>.'] }
  ];
  const enem = [
    { t: 'Uma TV tem tela de 32 polegadas (diagonal) no formato 16 : 9. Aproximadamente, qual a largura em polegadas? (√337 ≈ 18,36)', a: ['27,9', '16', '18,4', '24', '30'], c: 0, r: ['Lados 16k e 9k: (16k)² + (9k)² = 32² → 337k² = 1 024 → k ≈ 32/18,36 ≈ 1,743.', 'Largura: 16 · 1,743 ≈ <b>27,9 pol</b>.'] },
    { t: 'Uma rampa deve vencer 1 m de altura com comprimento horizontal de 12 m. O comprimento da rampa é aproximadamente (√145 ≈ 12,04):', a: ['12,04 m', '13 m', '11 m', '12,5 m', '144 m'], c: 0, r: ['√(12² + 1²) = √145.', '≈ <b>12,04 m</b>.'] },
    { t: 'Uma pessoa anda 300 m para o norte e depois 400 m para o leste. A distância em linha reta até o ponto de partida é:', a: ['500 m', '700 m', '350 m', '100 m', '600 m'], c: 0, r: ['Terno 3-4-5 (× 100).', '<b>500 m</b>.'] },
    { t: 'Um mapa na escala 1 : 50 000 mostra um parque de 6 cm². A área real do parque é:', a: ['1,5 km²', '0,3 km²', '3 km²', '15 km²', '0,15 km²'], c: 0, r: ['1 cm = 500 m → 1 cm² = 250 000 m².', '6 × 250 000 = 1 500 000 m² = <b>1,5 km²</b>.'], armadilha: 'Usar a escala linear na área (6 × 500 m).' },
    { t: 'Para medir a largura de um rio, uma pessoa forma dois triângulos semelhantes: um pequeno, em terra, com lados 3 m (paralelo à margem) e 4 m (perpendicular), e um grande, cujo lado paralelo à margem mede 30 m. A largura do rio, correspondente ao lado de 4 m, é:', a: ['40 m', '22,5 m', '34 m', '120 m', '10 m'], c: 0, r: ['k = 30/3 = 10.', '4 · 10 = <b>40 m</b>.'] }
  ];
  const dificil = [
    { t: 'Uma escada de 10 m está apoiada num muro com o pé a 6 m. O pé escorrega e se afasta mais 2 m. O topo desce:', a: ['2 m', '1 m', '4 m', '8 m', '6 m'], c: 0, r: ['Antes: altura 8 (6-8-10). Depois: pé a 8 → altura 6.', 'Desceu <b>2 m</b>.'] },
    { t: 'A diagonal de um cubo de aresta 2 mede:', a: ['2√3', '2√2', '4', '√6', '6'], c: 0, r: ['Diagonal da face: 2√2. Diagonal do cubo: √((2√2)² + 2²) = √12.', '= <b>2√3</b>.'] },
    { t: 'Num triângulo retângulo, a hipotenusa mede 25 e uma projeção mede 9. O cateto adjacente a essa projeção mede:', a: ['15', '20', '12', '16', '9'], c: 0, r: ['b² = a · m = 25 · 9 = 225.', '<b>15</b>.'] },
    { t: 'A distância entre os pontos (1; 2) e (7; 10) é:', a: ['10', '14', '8', '6', '√28'], c: 0, r: ['Δx = 6, Δy = 8.', '√(36 + 64) = <b>10</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2013 · Questão 167', 'Suponha que uma peça, quando moldada em argila, possuía uma base retangular cujos lados mediam 30 cm e 15 cm. Após o cozimento, esses lados foram reduzidos em 20%.\n\nEm relação à área original, a área da base dessa peça, após o cozimento, ficou reduzida em',
      ['4%', '20%', '36%', '64%', '96%'], 2, ['Reduzir os lados em 20% é multiplicar cada um por k = 0,8.', 'A área é multiplicada por k² = 0,64: sobrou 64% da área.', 'Redução: 100% − 64% = <b>36%</b>. Resposta: C.'], 'Marcar 64% (o que sobrou) ou achar que a área também cai 20%.')
  ];

  cursoMM.definir('triangulos', {
    rotulo: 'Matemática · Módulo 5 · Curso completo', titulo: 'Semelhança e Pitágoras', icone: '🔺',
    abre: 'Triângulos semelhantes e a razão k (comprimento × k, área × k²), Pitágoras e ternos, diagonais e alturas, relações métricas e problemas com escadas, rampas e mapas.',
    caps: [['c1', '🔍', 'Semelhança', 14], ['c2', '📐', 'Pitágoras', 14], ['c3', '📏', 'Relações métricas e problemas', 14]],
    paginas, sims, filmes, basico, enem, dificil, reais,
    final: [basico[1], basico[3], enem[2], enem[3], enem[4], dificil[0], dificil[1], reais[0]],
    revisao: { centro: 'TRIÂNGULOS', mapa: [['Semelhantes', '2 ângulos iguais'], ['Lados', '× k'], ['Áreas', '× k²'], ['Pitágoras', 'a² + b² = c²'], ['Ternos', '3-4-5, 5-12-13'], ['h²', 'm · n']],
      resumo: [['Diagonal do quadrado', 'ℓ√2'], ['Altura do equilátero', 'ℓ√3/2'], ['Diagonal do cubo', 'a√3'], ['Distância no plano', '√(Δx² + Δy²)'], ['b²', 'a · m'], ['b · c', 'a · h'], ['Volume semelhante', '× k³']],
      armadilhas: ['Usar k em vez de k² nas áreas.', 'Aplicar Pitágoras em triângulo que não é retângulo.', 'Somar os catetos em vez dos quadrados.', 'Comparar lados que não são correspondentes.'] }
  });
})();
