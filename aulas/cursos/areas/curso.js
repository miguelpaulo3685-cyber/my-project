// Curso de Áreas de figuras planas (Matemática · Módulo 5). Conteúdo próprio do M&M Estudos.
// Questões reais do ENEM: provas do INEP, resoluções nossas.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Área é contar quadradinhos</h1>
      <p class="au-abre">Área mede quantos quadradinhos de 1 × 1 cabem numa figura. Do retângulo saem todas as outras fórmulas: o paralelogramo é um retângulo torto, o triângulo é metade dele, o trapézio são dois triângulos.</p></header>
      <section class="cr-sim" aria-label="Paralelogramo e triângulo"><h3>Incline o retângulo: a área muda?</h3>
        ${ctl('a1-b', 'Base', 2, 10, 6)}${ctl('a1-h', 'Altura', 1, 6, 4)}${ctl('a1-i', 'Inclinação', 0, 6, 2)}
        <svg id="a1-svg" viewBox="-1 -1 22 9" style="width:100%;max-width:440px;display:block;margin:auto"></svg>
        <p class="au-formula" id="a1-conta"></p></section>
      <section class="au-bloco"><h2>Uma fórmula puxa a outra</h2>
        <div class="au-filme" data-filme="recorte" aria-label="Animação: paralelogramo vira retângulo"></div>
        <div class="au-quadro"><div><b>Retângulo</b>b · h</div><div><b>Quadrado</b>ℓ²</div><div><b>Paralelogramo</b>b · h</div><div><b>Triângulo</b>b · h / 2</div><div><b>Trapézio</b>(B + b) · h / 2</div><div><b>Losango</b>D · d / 2</div></div>
        <p>Cortar o triângulo da ponta do paralelogramo e encaixar do outro lado vira um retângulo: mesma base, mesma <b>altura</b> (perpendicular, não o lado inclinado!).</p></section>
      <section class="au-bloco"><h2>Triângulos especiais</h2>
        <p><b>Equilátero</b> de lado ℓ: A = ℓ²√3/4. <b>Retângulo</b>: catetos como base e altura, A = b · c/2. <b>Dados dois lados e o ângulo entre eles</b>: A = (a · b · sen θ)/2.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> base × altura (perpendicular). Triângulo é metade; trapézio usa a média das bases.</p></section>
      ${P(perg('Trapézio com bases 10 e 6 e altura 4. Área:', ['32', '64', '40', '24'], 0, '(10 + 6) · 4/2.') + perg('Losango com diagonais 8 e 5. Área:', ['20', '40', '13', '26'], 0, '8 · 5/2.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Círculo, coroa e setor</h1>
      <p class="au-abre">Corte um círculo em fatias finas e arrume em zigue-zague: vira quase um retângulo de altura r e base πr. Daí sai A = πr². E o ENEM adora a coroa circular: a área entre dois círculos.</p></header>
      <section class="cr-sim" aria-label="Coroa circular"><h3>Amplie a pista e calcule só a parte nova</h3>
        ${ctl('a2-r', 'Raio interno (m)', 1, 10, 3)}${ctl('a2-R', 'Raio externo (m)', 2, 14, 7)}
        <svg id="a2-svg" viewBox="-30 -30 60 60" style="width:100%;max-width:280px;display:block;margin:auto"></svg>
        <p class="au-formula" id="a2-conta"></p></section>
      <section class="au-bloco"><h2>A = πr²</h2>
        <div class="au-filme" data-filme="fatias" aria-label="Animação: círculo vira retângulo"></div>
        <p>Raio 3 m, π ≈ 3: A ≈ 27 m². <b>Cuidado:</b> dobrar o raio quadruplica a área. Se o problema dá o diâmetro, divida por 2 antes.</p>
        <ul class="au-pegadinhas"><li><b>Coroa:</b> π(R² − r²). Ampliar uma praça circular de diâmetro 6 m para 14 m: 3 · (49 − 9) = 120 m² novos.</li><li><b>Setor de α°:</b> (α/360) · πr². Uma fatia de 1/8 de pizza de raio 20: 3,14 · 400/8 ≈ 157 cm².</li></ul></section>
      <section class="au-bloco"><h2>Por que πr²?</h2>
        <p>O retângulo do zigue-zague tem altura r (o raio) e base igual a meia circunferência (πr). Área: πr · r = πr².</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> círculo πr²; coroa π(R² − r²); setor = fração do círculo. Diâmetro → divida por 2.</p></section>
      ${P(perg('Uma pizza de 30 cm de diâmetro tem área (π ≈ 3,14):', ['706,5 cm²', '2 826 cm²', '94,2 cm²', '1 413 cm²'], 0, 'r = 15; 3,14 · 225.') + perg('Dobrando o raio de um círculo, a área fica:', ['2 vezes maior', '4 vezes maior', 'π vezes maior', 'igual'], 1, 'Área ∝ r².'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Figuras compostas e escalas</h1>
      <p class="au-abre">Plantas de casa, terrenos irregulares, logotipos: o ENEM monta figuras juntando ou tirando pedaços simples. Some o que junta, subtraia o que falta. E lembre: ampliar k vezes multiplica a área por k².</p></header>
      <section class="cr-sim" aria-label="Placas maiores"><h3>Placas maiores, mesma área coberta: quantas placas?</h3>
        ${ctl('a3-l', 'Lado da placa (cm)', 10, 60, 20)}${ctl('a3-k', 'Multiplicar o lado por', 1, 4, 3)}
        <div style="display:flex;gap:16px;justify-content:center;align-items:flex-end"><div id="a3-a" style="display:grid;gap:1px"></div><div id="a3-b" style="display:grid;gap:1px"></div></div>
        <p class="au-formula" id="a3-conta"></p></section>
      <section class="au-bloco"><h2>Somar e subtrair</h2>
        <div class="au-filme" data-filme="composta" aria-label="Animação: área de um L"></div>
        <p>Um terreno em L: complete o retângulo grande e tire o canto que falta, ou divida em dois retângulos. Uma janela com arco: retângulo + semicírculo. Uma moldura: retângulo de fora − retângulo de dentro.</p></section>
      <section class="au-bloco"><h2>Área e custo</h2>
        <p>Pisos e tintas: área total ÷ área de uma peça (ou rendimento por m²), arredondando <b>para cima</b>. Sobra técnica (10%, perdas) é multiplicar por 1,1.</p>
        <p><b>Escala:</b> ampliar 3 vezes o lado → área × 9. Por isso placas com lado triplo cobrem a mesma área com 1/9 das peças.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> divida em figuras simples. Ampliação k → área × k². Material: arredonde para cima.</p></section>
      ${P(perg('Uma sala de 4 m × 5 m será coberta com pisos de 40 cm × 40 cm. Quantos pisos, no mínimo?', ['125', '50', '20', '500'], 0, '20 m² ÷ 0,16 m² = 125.') + perg('Uma moldura quadrada de 30 cm de lado tem uma abertura quadrada de 20 cm. A área da moldura é:', ['500 cm²', '100 cm²', '400 cm²', '900 cm²'], 0, '900 − 400.'))}`
  };

  const sims = {
    c1(raiz) {
      const b = $(raiz, 'a1-b'), h = $(raiz, 'a1-h'), i = $(raiz, 'a1-i');
      const des = () => {
        const B = +b.value, H = +h.value, I = +i.value; [b, h, i].forEach(e => { $(raiz, e.id + '-o').textContent = e.value; });
        const y0 = 7;
        $(raiz, 'a1-svg').innerHTML = `<polygon points="0,${y0} ${B},${y0} ${B + I},${y0 - H} ${I},${y0 - H}" fill="${COR.azul}" opacity=".45" stroke="${COR.azul}" stroke-width=".08"/>` +
          `<line x1="${I}" y1="${y0 - H}" x2="${I}" y2="${y0}" stroke="${COR.vermelho}" stroke-width=".08" stroke-dasharray=".2"/>` +
          `<polygon points="${B + I + 2},${y0} ${B + I + 2 + B},${y0} ${B + I + 2 + I},${y0 - H}" fill="${COR.verde}" opacity=".45" stroke="${COR.verde}" stroke-width=".08"/>`;
        $(raiz, 'a1-conta').textContent = `Paralelogramo (azul): ${B} × ${H} = ${B * H}, com qualquer inclinação. Triângulo (verde), mesma base e altura: ${B} × ${H} ÷ 2 = ${br(B * H / 2, 1)}.`;
      };
      [b, h, i].forEach(e => e.addEventListener('input', des)); des();
    },
    c2(raiz) {
      const r = $(raiz, 'a2-r'), R = $(raiz, 'a2-R');
      const des = () => {
        let ri = +r.value, re = +R.value; if (re <= ri) re = ri + 1; $(raiz, 'a2-r-o').textContent = ri; $(raiz, 'a2-R-o').textContent = re;
        const e = 28 / 14;
        $(raiz, 'a2-svg').innerHTML = `<circle cx="0" cy="0" r="${re * e}" fill="${COR.verde}" opacity=".45"/><circle cx="0" cy="0" r="${ri * e}" fill="${COR.cinza}" opacity=".7"/>`;
        $(raiz, 'a2-conta').textContent = `Coroa = π(${re}² − ${ri}²) = π · ${re * re - ri * ri} ≈ ${br(3 * (re * re - ri * ri), 0)} m² (π ≈ 3) ou ${br(Math.PI * (re * re - ri * ri), 1)} m² (π real)`;
      };
      r.addEventListener('input', des); R.addEventListener('input', des); des();
    },
    c3(raiz) {
      const l = $(raiz, 'a3-l'), k = $(raiz, 'a3-k');
      const des = () => {
        const L = +l.value, K = +k.value; $(raiz, 'a3-l-o').textContent = L; $(raiz, 'a3-k-o').textContent = K;
        const lado = 6 * K, cel = 9 / K;
        const a = $(raiz, 'a3-a'), bb = $(raiz, 'a3-b');
        a.style.gridTemplateColumns = `repeat(${lado},${cel * 2}px)`; a.innerHTML = Array(lado * lado).fill(`<i style="aspect-ratio:1;background:${COR.azul}"></i>`).join('');
        bb.style.gridTemplateColumns = `repeat(6,${cel * K * 2}px)`; bb.innerHTML = Array(36).fill(`<i style="aspect-ratio:1;background:${COR.verde}"></i>`).join('');
        $(raiz, 'a3-conta').textContent = `Placa de ${L} cm → ${L * K} cm (lado × ${K}): cada placa nova cobre ${K * K} antigas. Antes: ${lado * lado} placas; agora: ${36} → N/${K * K}.`;
      };
      l.addEventListener('input', des); k.addEventListener('input', des); des();
    }
  };

  const filmes = {
    recorte: { montar: p => ({ a: barra(p, 'paralelogramo', 10, 34, 60, COR.azul, 36), t: texto(p, '', 50, 74, 'au-medio'), u: texto(p, '', 50, 92, 'au-pequeno') }), passos: [
      [2200, 'Um paralelogramo de base b e altura h.'],
      [2600, 'Corte o triângulo de uma ponta e encaixe na outra.', a => { a.a.textContent = 'retângulo'; }],
      [2800, 'Virou um retângulo: <b>A = b · h</b>.', a => { por(a.t, { html: N('A = b · h', 'au-medio au-certo-txt') }); por(a.u, { html: 'altura é a perpendicular, não o lado inclinado' }); }]] },
    fatias: { montar: p => ({ t: texto(p, '🍕 círculo em 16 fatias', 50, 20, 'au-medio'), a: barra(p, '', 10, 50, 0, COR.amarelo, 30), u: texto(p, '', 50, 84, 'au-medio') }), passos: [
      [2200, 'Corte o círculo em fatias bem finas.'],
      [2600, 'Arrume em zigue-zague: quase um retângulo.', a => largura(a.a, 70, 'base πr · altura r')],
      [2800, 'Área = πr · r = <b>πr²</b>.', a => por(a.u, { html: N('A = πr²', 'au-medio au-certo-txt') })]] },
    composta: { montar: p => ({ a: barra(p, '10 × 6 = 60', 6, 30, 70, COR.azul, 36), b: barra(p, '', 52, 30, 0, COR.vermelho, 18), t: texto(p, '', 50, 78, 'au-medio') }), passos: [
      [2200, 'Terreno em L: complete o retângulo de 10 × 6 = 60.'],
      [2600, 'Tire o canto que falta: 4 × 3 = 12.', a => largura(a.b, 24, '− 12')],
      [2800, 'Área do L: 60 − 12 = <b>48</b>.', a => por(a.t, { html: N('48', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: 'Triângulo de base 12 e altura 5:', a: ['30', '60', '17', '34'], c: 0, r: ['12 · 5/2.', '<b>30</b>.'] },
    { t: 'Círculo de raio 4 (π ≈ 3,14):', a: ['50,24', '25,12', '12,56', '16'], c: 0, r: ['3,14 · 16.', '<b>50,24</b>.'] },
    { t: 'Triângulo equilátero de lado 4:', a: ['4√3', '8√3', '16', '2√3'], c: 0, r: ['ℓ²√3/4 = 16√3/4.', '<b>4√3</b>.'] },
    { t: 'Um quadrado tem perímetro 36 cm. Sua área é:', a: ['81 cm²', '36 cm²', '144 cm²', '324 cm²'], c: 0, r: ['Lado 9.', '<b>81 cm²</b>.'] },
    { t: 'Setor de 60° num círculo de raio 6 (π ≈ 3):', a: ['18', '108', '36', '6'], c: 0, r: ['(60/360) · 3 · 36.', '<b>18</b>.'] },
    { t: 'Paralelogramo com lados 8 e 5 e altura (relativa ao lado 8) igual a 4:', a: ['32', '40', '20', '26'], c: 0, r: ['b · h = 8 · 4 (o 5 é o lado inclinado).', '<b>32</b>.'] }
  ];
  const enem = [
    { t: 'Uma parede de 3 m × 5 m tem uma porta de 0,8 m × 2,1 m. Uma lata de tinta pinta 12 m². Quantas latas, no mínimo, para 2 demãos?', a: ['3', '2', '4', '1', '5'], c: 0, r: ['Área: 15 − 1,68 = 13,32 m². Duas demãos: 26,64 m².', '26,64 ÷ 12 = 2,22 → <b>3 latas</b>.'], armadilha: 'Arredondar para baixo (2) ou esquecer as demãos.' },
    { t: 'Uma janela tem formato de retângulo de 1 m × 1,2 m com um semicírculo em cima, de diâmetro 1 m. A área total de vidro é (π ≈ 3,14):', a: ['1,59 m²', '1,98 m²', '2,77 m²', '1,2 m²', '1,51 m²'], c: 0, r: ['Retângulo: 1,2. Semicírculo de raio 0,5: 3,14 · 0,25/2 ≈ 0,39.', 'Total ≈ <b>1,59 m²</b>.'] },
    { t: 'Uma pizza grande tem 40 cm de diâmetro e a média, 30 cm. A grande custa R$ 60 e a média, R$ 36. Qual compensa mais por cm²?', a: ['a grande', 'a média', 'são iguais', 'depende de π', 'não dá para saber'], c: 0, r: ['Áreas: grande π · 400, média π · 225. Razão 400/225 ≈ 1,78.', 'Preço: 60/36 ≈ 1,67 < 1,78 → <b>a grande</b> rende mais por real.'] },
    { t: 'Uma praça quadrada de 20 m de lado tem um canteiro circular central de raio 5 m. A área gramada (fora do canteiro) é (π ≈ 3,14):', a: ['321,5 m²', '400 m²', '78,5 m²', '368,6 m²', '242,9 m²'], c: 0, r: ['400 − 3,14 · 25 = 400 − 78,5.', '= <b>321,5 m²</b>.'] }
  ];
  const dificil = [
    { t: 'Os pontos médios dos lados de um quadrado de área 64 formam um novo quadrado. A área do novo quadrado é:', a: ['32', '16', '48', '64', '8'], c: 0, r: ['Os 4 cantos cortados somam metade do quadrado.', 'Novo quadrado: <b>32</b>.'] },
    { t: 'Um hexágono regular de lado 2 tem área:', a: ['6√3', '12', '3√3', '12√3', '24'], c: 0, r: ['6 triângulos equiláteros de lado 2: cada um √3.', '<b>6√3</b>.'] },
    { t: 'Um triângulo tem lados 5 e 8 e o ângulo entre eles é 30°. A área é:', a: ['10', '20', '40', '10√3', '13'], c: 0, r: ['A = a · b · sen θ / 2 = 5 · 8 · 0,5/2.', '= <b>10</b>.'] },
    { t: 'Um círculo está inscrito num quadrado de lado 10. A área entre o quadrado e o círculo é (π ≈ 3,14):', a: ['21,5', '78,5', '100', '50', '31,4'], c: 0, r: ['Raio 5: círculo 78,5.', '100 − 78,5 = <b>21,5</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2019 · Questão 142', 'Em um condomínio, uma área pavimentada, que tem a forma de um círculo com diâmetro medindo 6 m, é cercado por grama. A administração do condomínio deseja ampliar essa área, mantendo seu formato circular, e aumentando, em 8 m, o diâmetro dessa região, mantendo o revestimento da parte já existente. O condomínio dispõe, em estoque, de material suficiente para pavimentar mais 100 m² de área.\n\nO síndico do condomínio irá avaliar se esse material disponível será suficiente para pavimentar a região a ser ampliada.\n\nUtilize 3 como aproximação para π.\n\nA conclusão correta a que o síndico deverá chegar, considerando a nova área a ser pavimentada, é a de que o material disponível em estoque',
      ['será suficiente, pois a área da nova região a ser pavimentada mede 21 m².', 'será suficiente, pois a área da nova região a ser pavimentada mede 24 m².', 'será suficiente, pois a área da nova região a ser pavimentada mede 48 m².', 'não será suficiente, pois a área da nova região a ser pavimentada mede 108 m².', 'não será suficiente, pois a área da nova região a ser pavimentada mede 120 m².'], 4,
      ['Diâmetro novo: 6 + 8 = 14 m → raio 7. Raio antigo: 3.', 'Coroa: 3 · (7² − 3²) = 3 · 40 = 120 m².', '120 > 100: <b>não será suficiente</b>. Resposta: E.'], 'Somar 8 m ao raio em vez do diâmetro, ou calcular só o círculo novo (147 m²).'),
    cursoMM.real('ENEM 2013 · Questão 156', 'Uma fábrica de fórmicas produz placas quadradas de lados de medida igual a y centímetros. Essas placas são vendidas em caixas com N unidades e, na caixa, é especificada a área máxima S que pode ser coberta pelas N placas.\n\nDevido a uma demanda do mercado por placas maiores, a fábrica triplicou a medida dos lados de suas placas e conseguiu reuni-las em uma nova caixa, de tal forma que a área coberta S não fosse alterada.\n\nA quantidade X, de placas do novo modelo, em cada nova caixa será igual a:',
      ['N/9', 'N/6', 'N/3', '3N', '9N'], 0, ['Lado × 3 → área de cada placa × 9.', 'Para cobrir a mesma área S, são necessárias 9 vezes menos placas.', '<b>X = N/9</b>. Resposta: A.'], 'Achar que triplicar o lado triplica a área (N/3).')
  ];

  cursoMM.definir('areas', {
    rotulo: 'Matemática · Módulo 5 · Curso completo', titulo: 'Áreas de figuras planas', icone: '🟩',
    abre: 'De onde vêm as fórmulas de área, triângulos especiais, círculo, coroa e setor, figuras compostas, material e custo, e o efeito k² das ampliações.',
    caps: [['c1', '🟦', 'Polígonos', 13], ['c2', '⭕', 'Círculo, coroa e setor', 13], ['c3', '🏠', 'Compostas e escalas', 14]],
    paginas, sims, filmes, basico, enem, dificil, reais,
    final: [basico[2], basico[5], enem[0], enem[2], enem[3], dificil[0], reais[0], reais[1]],
    revisao: { centro: 'ÁREAS', mapa: [['Retângulo', 'b · h'], ['Triângulo', 'b · h / 2'], ['Trapézio', '(B + b)h/2'], ['Círculo', 'πr²'], ['Coroa', 'π(R² − r²)'], ['Escala k', 'área × k²']],
      resumo: [['Losango', 'D · d / 2'], ['Equilátero', 'ℓ²√3/4'], ['Hexágono', '6 equiláteros'], ['Setor', '(α/360)πr²'], ['Com seno', 'ab·sen θ/2'], ['Composta', 'soma ou subtrai'], ['Material', 'arredonda para cima']],
      armadilhas: ['Usar o lado inclinado como altura.', 'Usar o diâmetro no lugar do raio.', 'Achar que dobrar o lado dobra a área.', 'Esquecer de tirar portas e janelas ou as demãos.'] }
  });
})();
