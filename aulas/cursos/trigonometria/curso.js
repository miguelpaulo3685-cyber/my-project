// Curso de Trigonometria no triângulo retângulo (Matemática · Módulo 7). Conteúdo próprio do M&M Estudos.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const rad = g => g * Math.PI / 180;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Seno, cosseno e tangente</h1>
      <p class="au-abre">Em todo triângulo retângulo com um ângulo de 30°, o cateto oposto é metade da hipotenusa, seja ele pequeno ou gigante. Essas razões fixas para cada ângulo são o seno, o cosseno e a tangente.</p></header>
      <section class="cr-sim" aria-label="Razões trigonométricas"><h3>Mude o ângulo e o tamanho: as razões só dependem do ângulo</h3>
        ${ctl('g1-a', 'Ângulo θ (°)', 5, 85, 30)}${ctl('g1-h', 'Hipotenusa', 2, 10, 8)}
        <svg id="g1-svg" viewBox="-5 -5 110 70" style="width:100%;max-width:400px;display:block;margin:auto"></svg>
        <div class="cr-trio"><div><small>sen θ = oposto/hip</small><span class="cr-num" id="g1-s"></span></div><div><small>cos θ = adjacente/hip</small><span class="cr-num" id="g1-c"></span></div><div><small>tg θ = oposto/adjacente</small><span class="cr-num" id="g1-t"></span></div></div></section>
      <section class="au-bloco"><h2>As três razões</h2>
        <div class="au-filme" data-filme="razoes" aria-label="Animação: oposto, adjacente e hipotenusa"></div>
        <p>Olhando a partir do ângulo θ: <b>cateto oposto</b> fica em frente; <b>cateto adjacente</b> encosta nele; a <b>hipotenusa</b> é o maior lado.</p>
        <div class="au-quadro"><div><b>sen θ</b>oposto / hipotenusa</div><div><b>cos θ</b>adjacente / hipotenusa</div><div><b>tg θ</b>oposto / adjacente</div></div>
        <p>Macete: <b>SOH CAH TOA</b> (Seno Oposto Hipotenusa, Cosseno Adjacente Hipotenusa, Tangente Oposto Adjacente).</p></section>
      <section class="au-bloco"><h2>Relações entre elas</h2>
        <p><b>tg θ = sen θ / cos θ</b>. <b>sen² θ + cos² θ = 1</b> (é Pitágoras dividido pela hipotenusa²). E o seno de um ângulo é o cosseno do complementar: sen 30° = cos 60°.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> a razão só depende do ângulo. Escolha a razão que liga o lado que você tem ao lado que quer.</p></section>
      ${P(perg('Num triângulo retângulo, hipotenusa 10 e cateto oposto a θ igual a 6. sen θ =', ['0,6', '0,8', '0,75', '1,67'], 0, '6/10.') + perg('No mesmo triângulo, tg θ =', ['0,75', '0,6', '1,33', '0,8'], 0, 'Adjacente = 8 (Pitágoras); 6/8.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Os ângulos notáveis: 30°, 45° e 60°</h1>
      <p class="au-abre">Três ângulos aparecem em quase toda questão. Seus valores saem de duas figuras simples: metade de um triângulo equilátero e metade de um quadrado. Entendendo as figuras, você nunca esquece a tabela.</p></header>
      <section class="cr-sim" aria-label="Ângulos notáveis"><h3>Escolha a figura de origem</h3>
        <div class="au-controle"><label for="g2-f">Figura</label><select id="g2-f"><option value="eq">Metade do equilátero (30° e 60°)</option><option value="q">Metade do quadrado (45°)</option></select></div>
        <svg id="g2-svg" viewBox="-5 -5 110 100" style="width:100%;max-width:320px;display:block;margin:auto"></svg>
        <table class="au-tabela"><tr><th></th><th>30°</th><th>45°</th><th>60°</th></tr><tr><th>sen</th><td>1/2</td><td>√2/2</td><td>√3/2</td></tr><tr><th>cos</th><td>√3/2</td><td>√2/2</td><td>1/2</td></tr><tr><th>tg</th><td>√3/3</td><td>1</td><td>√3</td></tr></table>
        <div class="au-recado" id="g2-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>De onde vêm os valores</h2>
        <div class="au-filme" data-filme="equilatero" aria-label="Animação: equilátero de lado 2 cortado ao meio"></div>
        <p><b>Equilátero de lado 2</b> cortado pela altura: hipotenusa 2, base 1, altura √3. Ângulos 30°, 60° e 90°. sen 30° = 1/2; cos 30° = √3/2; tg 60° = √3.</p>
        <p><b>Quadrado de lado 1</b> cortado pela diagonal: catetos 1 e 1, hipotenusa √2. sen 45° = cos 45° = 1/√2 = √2/2; tg 45° = 1.</p></section>
      <section class="au-bloco"><h2>Para decorar sem sofrer</h2>
        <p>Senos de 30°, 45°, 60°: √1/2, √2/2, √3/2 (a raiz sobe 1, 2, 3). Os cossenos são os mesmos ao contrário. Valores úteis: √2 ≈ 1,41; √3 ≈ 1,73.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> 30° e 60°: metade do equilátero. 45°: metade do quadrado. Senos sobem √1, √2, √3 sobre 2.</p></section>
      ${P(perg('cos 60° =', ['1/2', '√3/2', '√2/2', '√3'], 0, 'Igual a sen 30°.') + perg('Uma escada de 6 m faz 60° com o chão. A que altura toca a parede?', ['3√3 m', '3 m', '6√3 m', '2√3 m'], 0, '6 · sen 60° = 6 · √3/2.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Alturas, rampas e distâncias inacessíveis</h1>
      <p class="au-abre">Como medir a altura de um prédio sem subir nele? Com a distância até ele e o ângulo em que você enxerga o topo. A tangente faz o resto. Rampas de acessibilidade, aviões decolando e rios entram aqui.</p></header>
      <section class="cr-sim" aria-label="Altura do prédio"><h3>Meça o prédio com um transferidor</h3>
        ${ctl('g3-d', 'Distância ao prédio (m)', 10, 100, 40)}${ctl('g3-a', 'Ângulo de elevação (°)', 10, 75, 35)}${ctl('g3-o', 'Altura dos olhos (m)', 0, 2, 2)}
        <svg id="g3-svg" viewBox="0 0 200 110" style="width:100%;max-width:440px;display:block;margin:auto"></svg>
        <p class="au-formula" id="g3-conta"></p></section>
      <section class="au-bloco"><h2>Ângulo de elevação</h2>
        <div class="au-filme" data-filme="predio" aria-label="Animação: tangente dá a altura"></div>
        <p>Do chão, a 40 m de um prédio, você vê o topo a 45°: altura = 40 · tg 45° = <b>40 m</b>. Não esqueça de somar a altura dos olhos se o ângulo foi medido de pé.</p>
        <p><b>Rampa:</b> inclinação de 8% significa subir 8 cm a cada 100 cm de horizontal (tg θ = 0,08). Avião decolando a 30° percorre 2 km na pista inclinada e sobe 2 · sen 30° = 1 km.</p></section>
      <section class="au-bloco"><h2>Dois ângulos, dois pontos</h2>
        <p>Quando não dá para chegar à base, mede-se o ângulo de dois pontos diferentes: duas tangentes e um sistema. Do ponto A vê-se o topo a 30°; andando 20 m na direção da torre, a 60°. Altura: 10√3 ≈ 17,3 m.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> altura = distância · tg(ângulo). Inclinação em % = tangente.</p></section>
      ${P(perg('A 30 m de uma árvore, vê-se o topo sob 30°, com os olhos no chão. A altura da árvore é:', ['10√3 m', '15 m', '30√3 m', '20 m'], 0, '30 · tg 30° = 30 · √3/3.') + perg('Uma rampa sobe 1 m em 12 m de horizontal. A inclinação é cerca de:', ['8,3%', '12%', '1%', '83%'], 0, '1/12 ≈ 0,083.'))}`
  };

  const sims = {
    c1(raiz) {
      const a = $(raiz, 'g1-a'), h = $(raiz, 'g1-h');
      const des = () => {
        const A = +a.value, H = +h.value; $(raiz, 'g1-a-o').textContent = A + '°'; $(raiz, 'g1-h-o').textContent = H;
        const op = H * Math.sin(rad(A)), ad = H * Math.cos(rad(A)), e = Math.min(95 / ad, 55 / op, 10);
        const x = ad * e, y = op * e;
        $(raiz, 'g1-svg').innerHTML = `<polygon points="0,60 ${x},60 ${x},${60 - y}" fill="${COR.azul}" opacity=".2" stroke="currentColor" stroke-width=".6"/><rect x="${x - 4}" y="56" width="4" height="4" fill="none" stroke="currentColor" stroke-width=".4"/>` +
          `<line x1="${x}" y1="60" x2="${x}" y2="${60 - y}" stroke="${COR.vermelho}" stroke-width="1.6"/><line x1="0" y1="60" x2="${x}" y2="60" stroke="${COR.verde}" stroke-width="1.6"/><line x1="0" y1="60" x2="${x}" y2="${60 - y}" stroke="${COR.amarelo}" stroke-width="1.6"/>` +
          `<text x="8" y="57" font-size="5" fill="currentColor">θ</text><text x="${x + 2}" y="${60 - y / 2}" font-size="4.5" fill="${COR.vermelho}">oposto ${br(op, 2)}</text><text x="${x / 2}" y="66" font-size="4.5" text-anchor="middle" fill="${COR.verde}">adjacente ${br(ad, 2)}</text><text x="${x / 2 - 6}" y="${60 - y / 2 - 3}" font-size="4.5" text-anchor="end" fill="${COR.amarelo}">hip ${H}</text>`;
        $(raiz, 'g1-s').textContent = br(Math.sin(rad(A)), 3); $(raiz, 'g1-c').textContent = br(Math.cos(rad(A)), 3); $(raiz, 'g1-t').textContent = br(Math.tan(rad(A)), 3);
      };
      a.addEventListener('input', des); h.addEventListener('input', des); des();
    },
    c2(raiz) {
      const f = $(raiz, 'g2-f');
      const des = () => {
        if (f.value === 'eq') {
          $(raiz, 'g2-svg').innerHTML = `<polygon points="0,90 100,90 50,3.4" fill="${COR.azul}" opacity=".15" stroke="currentColor" stroke-width=".5"/><polygon points="50,90 100,90 50,3.4" fill="${COR.amarelo}" opacity=".45" stroke="currentColor" stroke-width=".8"/>` +
            `<text x="75" y="97" font-size="6" text-anchor="middle" fill="currentColor">1</text><text x="44" y="50" font-size="6" fill="currentColor">√3</text><text x="80" y="45" font-size="6" fill="currentColor">2</text><text x="53" y="14" font-size="5" fill="currentColor">30°</text><text x="88" y="87" font-size="5" fill="currentColor">60°</text>`;
          $(raiz, 'g2-recado').textContent = 'Lado 2, base 1, altura √3. sen 30° = 1/2 (oposto ao 30° é o 1); sen 60° = √3/2.';
        } else {
          $(raiz, 'g2-svg').innerHTML = `<rect x="10" y="10" width="80" height="80" fill="${COR.azul}" opacity=".15" stroke="currentColor" stroke-width=".5"/><polygon points="10,90 90,90 90,10" fill="${COR.verde}" opacity=".45" stroke="currentColor" stroke-width=".8"/>` +
            `<text x="50" y="97" font-size="6" text-anchor="middle" fill="currentColor">1</text><text x="93" y="52" font-size="6" fill="currentColor">1</text><text x="44" y="46" font-size="6" fill="currentColor">√2</text><text x="20" y="86" font-size="5" fill="currentColor">45°</text>`;
          $(raiz, 'g2-recado').textContent = 'Catetos 1 e 1, hipotenusa √2. sen 45° = cos 45° = 1/√2 = √2/2; tg 45° = 1.';
        }
      };
      f.addEventListener('input', des); des();
    },
    c3(raiz) {
      const d = $(raiz, 'g3-d'), a = $(raiz, 'g3-a'), o = $(raiz, 'g3-o');
      const des = () => {
        const D = +d.value, A = +a.value, O = +o.value; $(raiz, 'g3-d-o').textContent = D; $(raiz, 'g3-a-o').textContent = A + '°'; $(raiz, 'g3-o-o').textContent = O;
        const H = D * Math.tan(rad(A)) + O, e = Math.min(170 / D, 100 / H), x0 = 15, ch = 105;
        $(raiz, 'g3-svg').innerHTML = `<line x1="0" y1="${ch}" x2="200" y2="${ch}" stroke="currentColor" stroke-width=".8"/><rect x="${x0 + D * e}" y="${ch - H * e}" width="14" height="${H * e}" fill="${COR.azul}" opacity=".6"/>` +
          `<line x1="${x0}" y1="${ch - O * e}" x2="${x0 + D * e}" y2="${ch - H * e}" stroke="${COR.amarelo}" stroke-width="1" stroke-dasharray="3"/><line x1="${x0}" y1="${ch - O * e}" x2="${x0 + D * e}" y2="${ch - O * e}" stroke="${COR.verde}" stroke-width=".6"/><text x="${x0 + 14}" y="${ch - O * e - 2}" font-size="6" fill="currentColor">${A}°</text><text x="${x0 - 2}" y="${ch - O * e}" font-size="8" text-anchor="end">🧍</text>`;
        $(raiz, 'g3-conta').textContent = `h = ${D} · tg ${A}° + ${O} = ${D} · ${br(Math.tan(rad(A)), 3)} + ${O} ≈ ${br(H, 1)} m`;
      };
      [d, a, o].forEach(e => e.addEventListener('input', des)); des();
    }
  };

  const filmes = {
    razoes: { montar: p => ({ a: barra(p, 'oposto', 6, 26, 0, COR.vermelho), b: barra(p, 'adjacente', 6, 50, 0, COR.verde), c: barra(p, 'hipotenusa', 6, 74, 0, COR.amarelo) }), passos: [
      [2200, 'Do ângulo θ, o lado em frente é o <b>oposto</b>.', a => largura(a.a, 40, 'oposto')],
      [2200, 'O cateto que encosta em θ é o <b>adjacente</b>.', a => largura(a.b, 60, 'adjacente')],
      [2400, 'O maior lado, em frente ao ângulo reto, é a <b>hipotenusa</b>.', a => largura(a.c, 75, 'hipotenusa')],
      [2600, 'sen = O/H · cos = A/H · tg = O/A.']] },
    equilatero: { montar: p => ({ t: texto(p, 'equilátero de lado 2', 50, 18, 'au-medio'), u: texto(p, '', 50, 44, 'au-medio'), v: texto(p, '', 50, 70, 'au-medio'), w: texto(p, '', 50, 92, 'au-pequeno') }), passos: [
      [2200, 'Corte ao meio pela altura.'],
      [2400, 'Fica base 1, hipotenusa 2; altura: √(4 − 1) = √3.', a => por(a.u, { html: N('1 · √3 · 2', 'au-medio') })],
      [2600, 'Ângulos de 30° (em cima) e 60° (embaixo).', a => por(a.v, { html: N('sen 30° = 1/2 · sen 60° = √3/2', 'au-medio au-certo-txt') })],
      [2400, 'Nada para decorar: só lembrar da figura.', a => por(a.w, { html: 'tg 30° = 1/√3 = √3/3 · tg 60° = √3' })]] },
    predio: { montar: p => ({ t: texto(p, '🧍 ——— 40 m ——— 🏢', 50, 26, 'au-medio'), u: texto(p, '', 50, 54, 'au-medio'), v: texto(p, '', 50, 82, 'au-medio') }), passos: [
      [2200, 'Você está a 40 m e vê o topo a 45°.'],
      [2600, 'tg 45° = altura / 40.', a => por(a.u, { html: N('tg 45° = h/40', 'au-medio') })],
      [2800, 'tg 45° = 1 → <b>h = 40 m</b> (mais a altura dos olhos, se houver).', a => por(a.v, { html: N('h = 40 m', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: 'sen 30° + cos 60° =', a: ['1', '√3', '1/2', '√3/2'], c: 0, r: ['1/2 + 1/2.', '<b>1</b>.'] },
    { t: 'tg 45° =', a: ['1', '√2/2', '0', '√3'], c: 0, r: ['Catetos iguais.', '<b>1</b>.'] },
    { t: 'Hipotenusa 12 e ângulo de 30°. O cateto oposto ao 30° mede:', a: ['6', '6√3', '12√3', '4√3'], c: 0, r: ['12 · sen 30°.', '<b>6</b>.'] },
    { t: 'Se sen θ = 0,8 (θ agudo), cos θ =', a: ['0,6', '0,2', '0,8', '1,25'], c: 0, r: ['sen² + cos² = 1 → cos² = 0,36.', '<b>0,6</b>.'] },
    { t: 'Cateto adjacente 10 e ângulo de 60°. O cateto oposto mede:', a: ['10√3', '5', '20', '10√3/3'], c: 0, r: ['10 · tg 60°.', '<b>10√3</b>.'] },
    { t: 'sen 25° é igual a:', a: ['cos 65°', 'cos 25°', 'sen 65°', 'tg 25°'], c: 0, r: ['Complementares: sen x = cos(90° − x).', '<b>cos 65°</b>.'] }
  ];
  const enem = [
    { t: 'Um avião decola num ângulo constante de 30° com a pista. Depois de percorrer 4 km em linha reta, sua altura é:', a: ['2 km', '4 km', '2√3 km', '3,5 km', '1 km'], c: 0, r: ['Altura = 4 · sen 30°.', '<b>2 km</b>.'] },
    { t: 'Uma rampa de acessibilidade deve ter inclinação máxima de 8,33% (1 : 12). Para vencer um degrau de 60 cm, o comprimento horizontal mínimo é:', a: ['7,2 m', '5 m', '0,72 m', '12 m', '6 m'], c: 0, r: ['Horizontal = 12 × altura.', '12 · 0,6 = <b>7,2 m</b>.'] },
    { t: 'De um ponto no chão, a 50 m da base de uma torre, vê-se o topo sob 60°. A altura da torre é (√3 ≈ 1,73):', a: ['86,5 m', '50 m', '28,9 m', '100 m', '43,3 m'], c: 0, r: ['50 · tg 60° = 50√3.', '≈ <b>86,5 m</b>.'] },
    { t: 'Uma pipa está presa por um fio esticado de 50 m, que faz 45° com o chão. A altura da pipa, desprezando a altura da mão, é (√2 ≈ 1,41):', a: ['35,3 m', '50 m', '25 m', '70,5 m', '43,3 m'], c: 0, r: ['50 · sen 45° = 25√2.', '≈ <b>35,3 m</b>.'] }
  ];
  const dificil = [
    { t: 'De um ponto A, vê-se o topo de uma torre sob 30°. Andando 20 m em direção à torre, vê-se sob 60°. A altura da torre é:', a: ['10√3 m', '20√3 m', '10 m', '20 m', '30 m'], c: 0, r: ['h = x · tg 60° = x√3 e h = (x + 20) · √3/3.', 'x√3 = (x + 20)√3/3 → 3x = x + 20 → x = 10. h = <b>10√3 m</b>.'] },
    { t: 'Se tg θ = 3/4 (θ agudo), sen θ + cos θ =', a: ['7/5', '1', '7/4', '12/25', '5/7'], c: 0, r: ['Triângulo 3-4-5: sen = 3/5, cos = 4/5.', 'Soma: <b>7/5</b>.'] },
    { t: 'Um losango tem lado 10 e um ângulo interno de 60°. A diagonal menor mede:', a: ['10', '10√3', '5', '20', '5√3'], c: 0, r: ['Com 60°, a diagonal menor forma dois triângulos equiláteros.', 'Diagonal menor = lado = <b>10</b>.'] }
  ];

  cursoMM.definir('trigonometria', {
    rotulo: 'Matemática · Módulo 7 · Curso completo', titulo: 'Seno, cosseno e tangente', icone: '📐',
    abre: 'As razões trigonométricas no triângulo retângulo, de onde vêm os valores de 30°, 45° e 60°, e problemas de altura, rampa, decolagem e distâncias inacessíveis.',
    caps: [['c1', '📐', 'As três razões', 13], ['c2', '⭐', 'Ângulos notáveis', 13], ['c3', '🏢', 'Alturas e rampas', 14]],
    paginas, sims, filmes, basico, enem, dificil, reais: [],
    final: [basico[2], basico[3], enem[0], enem[1], enem[2], dificil[0], dificil[1], dificil[2]],
    revisao: { centro: 'TRIGONOMETRIA', mapa: [['sen', 'oposto/hip'], ['cos', 'adjacente/hip'], ['tg', 'oposto/adjacente'], ['30° e 60°', 'metade do equilátero'], ['45°', 'metade do quadrado'], ['Altura', 'distância · tg']],
      resumo: [['sen 30°', '1/2'], ['sen 45°', '√2/2'], ['sen 60°', '√3/2'], ['tg 60°', '√3'], ['sen² + cos²', '1'], ['sen x', 'cos(90° − x)'], ['Inclinação %', 'tangente × 100']],
      armadilhas: ['Trocar oposto com adjacente.', 'Usar sen onde a questão dá o cateto (é tg).', 'Esquecer a altura dos olhos.', 'Confundir inclinação em % com ângulo em graus.'] }
  });
})();
