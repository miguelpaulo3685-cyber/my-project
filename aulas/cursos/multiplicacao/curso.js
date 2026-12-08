// Curso de Multiplicação (Matemática · Módulo 1). Conteúdo próprio do M&M Estudos.
(() => {
  const { por, N, COR, barra, largura, grade, pinta, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Multiplicar é somar parcelas iguais, e muito mais</h1>
      <p class="au-abre">3 × 4 é "três grupos de quatro", mas também é a área de um retângulo e o número de combinações de 3 camisetas com 4 bermudas. As três ideias aparecem no ENEM.</p></header>
      <section class="cr-sim" aria-label="Retângulo de multiplicação"><h3>Monte um retângulo e conte os quadradinhos</h3>
        <div class="au-controle"><label for="m1-a">Linhas</label><input id="m1-a" type="range" min="1" max="12" value="6"><output id="m1-oa">6</output></div>
        <div class="au-controle"><label for="m1-b">Colunas</label><input id="m1-b" type="range" min="1" max="12" value="7"><output id="m1-ob">7</output></div>
        <div id="m1-ret" aria-hidden="true"></div><p class="au-formula" id="m1-conta"></p></section>
      <section class="au-bloco"><h2>Três ideias de multiplicação</h2>
        <div class="au-filme" data-filme="grupos" aria-label="Animação: três grupos de quatro"></div>
        <ul class="au-pegadinhas"><li><b>Soma de parcelas iguais:</b> 4 + 4 + 4 = 3 × 4 = 12.</li>
          <li><b>Disposição retangular (área):</b> 3 fileiras de 4 cadeiras = 12 cadeiras; um terreno de 3 m por 4 m tem 12 m².</li>
          <li><b>Combinações:</b> 3 camisetas e 4 bermudas formam 3 × 4 = 12 roupas diferentes (princípio multiplicativo, base da contagem).</li></ul>
        <p>Nomes: em 3 × 4 = 12, 3 e 4 são os <b>fatores</b> e 12 é o <b>produto</b>.</p></section>
      <section class="au-bloco"><h2>As propriedades</h2>
        <ul class="au-pegadinhas"><li><b>Comutativa:</b> 6 × 7 = 7 × 6 (gire o retângulo).</li>
          <li><b>Associativa:</b> (2 × 5) × 13 = 2 × (5 × 13) → comece pelo 2 × 5 = 10.</li>
          <li><b>Elemento neutro:</b> × 1 não muda. <b>Anulação:</b> × 0 dá 0.</li>
          <li><b>Distributiva:</b> 7 × 23 = 7 × 20 + 7 × 3 = 140 + 21 = 161. É a propriedade que mais ajuda no cálculo mental.</li></ul>
        <div class="au-filme" data-filme="distrib" aria-label="Animação: 7 vezes 23 dividido em 7 vezes 20 mais 7 vezes 3"></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> grupos iguais, retângulo ou combinações; reorganize os fatores para formar 10, 100, 1 000 e use a distributiva para quebrar contas grandes.</p></section>
      ${P(perg('Quanto é 4 × 37 × 25?', ['3 700', '370', '1 480', '925'], 0, 'Associativa: 4 × 25 = 100; 100 × 37 = 3 700.') + perg('Com 5 sabores de sorvete e 3 tipos de cobertura, quantas combinações de 1 sabor e 1 cobertura?', ['8', '15', '53', '125'], 1, 'Princípio multiplicativo: 5 × 3 = 15.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>A conta armada e os decimais</h1>
      <p class="au-abre">O algoritmo da multiplicação é a distributiva organizada em linhas. Entender isso explica por que a segunda linha "anda uma casa".</p></header>
      <section class="cr-sim" aria-label="Multiplicação por partes"><h3>Quebre a conta em partes (distributiva)</h3>
        <div class="cr-campos"><label>Primeiro fator<input id="m2-a" type="number" inputmode="numeric" value="47"></label><label>Segundo fator<input id="m2-b" type="number" inputmode="numeric" value="36"></label></div>
        <div class="au-rolar"><table class="au-tabela" id="m2-tab"></table></div><div class="au-recado" id="m2-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Por que a segunda linha anda uma casa</h2>
        <div class="au-filme" data-filme="armada" aria-label="Animação: 47 vezes 36 em duas linhas"></div>
        <p>47 × 36 = 47 × 6 + 47 × 30. A primeira linha é 47 × 6 = 282. A segunda é 47 × <b>30</b> = 1 410, e não 47 × 3: por isso ela começa uma casa à esquerda (o zero fica implícito). Somando: 282 + 1 410 = <b>1 692</b>.</p></section>
      <section class="au-bloco"><h2>Multiplicação com vírgula</h2>
        <p>Multiplique como se não houvesse vírgula e depois conte as casas decimais <b>dos dois fatores juntos</b>: 2,5 × 1,2 → 25 × 12 = 300 → 2 casas → <b>3,00</b>.</p>
        <p>Multiplicar por 10, 100, 1 000: a vírgula anda 1, 2, 3 casas para a direita (3,47 × 100 = 347). Por 0,1, 0,01: anda para a esquerda.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> conta armada = distributiva em linhas; com vírgula, conte as casas dos dois fatores; por potências de 10, mova a vírgula.</p></section>
      ${P(perg('Quanto é 23 × 15?', ['345', '335', '355', '245'], 0, '23 × 10 + 23 × 5 = 230 + 115 = 345.') + perg('Quanto é 0,4 × 0,3?', ['1,2', '0,12', '0,012', '12'], 1, '4 × 3 = 12; duas casas decimais no total: 0,12.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Multiplicação de cabeça, sinais e estimativas</h1>
      <p class="au-abre">Truques que transformam contas grandes em pequenas, a regra de sinais e a estimativa que salva tempo no ENEM.</p></header>
      <section class="cr-sim" aria-label="Truques de multiplicação"><h3>Escolha um truque e veja funcionando</h3>
        <div class="au-atalhos" role="group" id="m3-truques"><button type="button" data-modo="5" aria-pressed="true">× 5</button><button type="button" data-modo="9" aria-pressed="false">× 9</button><button type="button" data-modo="11" aria-pressed="false">× 11</button><button type="button" data-modo="25" aria-pressed="false">× 25</button></div>
        <div class="au-controle"><label for="m3-n">Número</label><input id="m3-n" type="range" min="2" max="99" value="48"><output id="m3-on">48</output></div>
        <p class="au-formula" id="m3-conta"></p></section>
      <section class="au-bloco"><h2>Truques que funcionam por causa das propriedades</h2>
        <ul class="au-pegadinhas"><li><b>× 5</b> = × 10 ÷ 2. 48 × 5 = 480 ÷ 2 = 240.</li><li><b>× 9</b> = × 10 − o número. 48 × 9 = 480 − 48 = 432.</li>
          <li><b>× 11</b> = × 10 + o número. 48 × 11 = 480 + 48 = 528.</li><li><b>× 25</b> = × 100 ÷ 4. 48 × 25 = 4 800 ÷ 4 = 1 200.</li>
          <li><b>Dobrar e dividir ao meio:</b> 16 × 35 = 8 × 70 = 4 × 140 = 560.</li></ul>
        <div class="au-filme" data-filme="metade" aria-label="Animação: 16 vezes 35 dobrando e dividindo"></div></section>
      <section class="au-bloco"><h2>Regra de sinais e estimativa</h2>
        <p>Sinais iguais dão <b>positivo</b>; sinais diferentes dão <b>negativo</b>: (−3) × (−4) = 12; (−3) × 4 = −12. Com vários fatores, conte os negativos: quantidade par → positivo; ímpar → negativo.</p>
        <p><b>Estimativa:</b> 49 × 21 ≈ 50 × 20 = 1 000. No ENEM, muitas alternativas ficam longe do valor estimado e podem ser descartadas sem fazer a conta inteira.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> os truques são a distributiva e a associativa disfarçadas; sinais iguais, positivo; estime antes de calcular.</p></section>
      ${P(perg('Quanto é (−2) × (−5) × (−3)?', ['30', '−30', '10', '−10'], 1, 'Três negativos (ímpar): resultado negativo. 2 × 5 × 3 = 30 → −30.') + perg('Quanto é 36 × 25?', ['900', '750', '9 000', '960'], 0, '36 × 100 ÷ 4 = 3 600 ÷ 4 = 900.'))}`
  };

  const sims = {
    c1(raiz) {
      const a = $(raiz, 'm1-a'), b = $(raiz, 'm1-b');
      const des = () => {
        const A = +a.value, B = +b.value;
        $(raiz, 'm1-oa').textContent = A; $(raiz, 'm1-ob').textContent = B;
        $(raiz, 'm1-ret').innerHTML = `<div style="display:grid;grid-template-columns:repeat(${B},16px);gap:2px">${'<i style="width:16px;height:16px;border-radius:3px;background:var(--marca)"></i>'.repeat(A * B)}</div>`;
        $(raiz, 'm1-conta').textContent = `${A} linhas × ${B} colunas = ${A * B} quadradinhos (= ${B} × ${A})`;
      };
      a.addEventListener('input', des); b.addEventListener('input', des); des();
    },
    c2(raiz) {
      const a = $(raiz, 'm2-a'), b = $(raiz, 'm2-b');
      const des = () => {
        const A = Math.floor(+a.value || 0), B = Math.floor(+b.value || 0);
        const partes = String(B).split('').reverse().map((d, k) => +d * 10 ** k).filter(x => x > 0).reverse();
        $(raiz, 'm2-tab').innerHTML = '<tr><th>Parte</th><th>Conta</th><th>Resultado</th></tr>' + partes.map(p => `<tr><td>${br(A, 0)} × ${br(p, 0)}</td><td>${br(A, 0)} × ${p / 10 ** (String(p).length - 1)} e anda ${String(p).length - 1} casa(s)</td><td>${br(A * p, 0)}</td></tr>`).join('') + `<tr><th colspan="2">Soma das partes</th><th>${br(A * B, 0)}</th></tr>`;
        $(raiz, 'm2-recado').textContent = `${br(A, 0)} × ${br(B, 0)} = ${partes.map(p => br(A * p, 0)).join(' + ')} = ${br(A * B, 0)}`;
      };
      a.addEventListener('input', des); b.addEventListener('input', des); des();
    },
    c3(raiz) {
      let t = '5'; const n = $(raiz, 'm3-n');
      const des = () => {
        const x = +n.value; $(raiz, 'm3-on').textContent = x;
        $(raiz, 'm3-conta').textContent = { 5: `${x} × 5 = ${x} × 10 ÷ 2 = ${x * 10} ÷ 2 = ${x * 5}`, 9: `${x} × 9 = ${x} × 10 − ${x} = ${x * 10} − ${x} = ${x * 9}`, 11: `${x} × 11 = ${x} × 10 + ${x} = ${x * 10} + ${x} = ${x * 11}`, 25: `${x} × 25 = ${x} × 100 ÷ 4 = ${x * 100} ÷ 4 = ${br(x * 25, 0)}` }[t];
      };
      $(raiz, 'm3-truques').addEventListener('click', e => { const b = e.target.closest('[data-modo]'); if (!b) return; t = b.dataset.modo; $(raiz, 'm3-truques').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); des(); });
      n.addEventListener('input', des); des();
    }
  };

  const filmes = {
    grupos: { montar: p => ({ g: grade(p, 30, 50, 14, 4), t: texto(p, '4 + 4 + 4', 72, 50) }), passos: [
      [2200, 'Um grupo de 4.', a => pinta(a.g, k => k < 4, 'au-on', 40)],
      [2400, 'Dois grupos de 4.', a => pinta(a.g, k => k < 8, 'au-on', 40)],
      [2400, 'Três grupos de 4: <b>3 × 4 = 12</b>. Também é um retângulo 3 por 4.', a => { pinta(a.g, k => k < 12, 'au-on', 40); por(a.t, { html: N('3 × 4 = 12', 'au-medio au-certo-txt') }); }]] },
    distrib: { montar: p => ({ a: barra(p, '7 × 20 = 140', 6, 34, 60, COR.azul), b: barra(p, '', 6, 58, 0, COR.amarelo), t: texto(p, '7 × 23', 50, 84, 'au-medio') }), passos: [
      [2400, 'Quebre 23 em 20 + 3. Primeiro, <b>7 × 20 = 140</b>.'],
      [2400, 'Depois <b>7 × 3 = 21</b>.', a => largura(a.b, 9, '21')],
      [2800, 'Some: 140 + 21 = <b>161</b>.', a => por(a.t, { html: N('7 × 23 = 161', 'au-medio au-certo-txt') })]] },
    armada: { montar: p => ({ t: texto(p, '47 × 36', 50, 18), u: texto(p, '', 50, 42, 'au-medio'), v: texto(p, '', 50, 62, 'au-medio'), w: texto(p, '', 50, 86, 'au-medio') }), passos: [
      [2200, 'Quebre 36 em 6 + 30.'],
      [2400, '1ª linha: 47 × 6 = <b>282</b>.', a => por(a.u, { html: N('47 × 6 = 282', 'au-medio') })],
      [2400, '2ª linha: 47 × 30 = <b>1 410</b> (por isso anda uma casa).', a => por(a.v, { html: N('47 × 30 = 1 410', 'au-medio') })],
      [2800, 'Soma: 282 + 1 410 = <b>1 692</b>.', a => por(a.w, { html: N('= 1 692', 'au-medio au-certo-txt') })]] },
    metade: { montar: p => ({ t: texto(p, '16 × 35', 50, 26), u: texto(p, '', 50, 52, 'au-medio'), v: texto(p, '', 50, 78, 'au-medio') }), passos: [
      [2200, 'Metade de um, dobro do outro: o produto não muda.'],
      [2600, '16 × 35 = 8 × 70 = 4 × 140.', a => por(a.u, { html: N('8 × 70 = 4 × 140', 'au-medio au-cor-d') })],
      [2800, '= <b>560</b>.', a => por(a.v, { html: N('= 560', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: 'Quanto é 8 × 7?', a: ['54', '56', '63', '48'], c: 1, r: ['Tabuada do 8: 8 × 7 = <b>56</b>.'] },
    { t: 'Quanto é 34 × 12?', a: ['408', '398', '418', '340'], c: 0, r: ['34 × 10 + 34 × 2 = 340 + 68.', '<b>408</b>.'] },
    { t: 'Quanto é 1,5 × 4?', a: ['6', '0,6', '60', '5,4'], c: 0, r: ['15 × 4 = 60; uma casa decimal.', '<b>6,0</b>.'] },
    { t: 'Quanto é 2,47 × 100?', a: ['24,7', '247', '2 470', '0,0247'], c: 1, r: ['× 100: vírgula duas casas para a direita.', '<b>247</b>.'] },
    { t: 'Quanto é (−6) × 7?', a: ['42', '−42', '13', '−13'], c: 1, r: ['Sinais diferentes: negativo.', '<b>−42</b>.'] },
    { t: 'Um auditório tem 18 fileiras de 24 cadeiras. Quantas cadeiras?', a: ['432', '422', '342', '412'], c: 0, r: ['18 × 24 = 18 × 20 + 18 × 4 = 360 + 72.', '<b>432</b>.'] },
    { t: 'Quanto é 5 × 17 × 2?', a: ['170', '85', '340', '107'], c: 0, r: ['5 × 2 = 10 primeiro.', '10 × 17 = <b>170</b>.'] },
    { t: 'Com 4 camisas e 3 calças, quantas combinações de roupa?', a: ['7', '12', '43', '64'], c: 1, r: ['Princípio multiplicativo: 4 × 3.', '<b>12</b>.'] }
  ];
  const enem = [
    { t: 'Uma pessoa toma 2 comprimidos por dia, por 3 semanas. Cada caixa tem 10 comprimidos. Quantas caixas precisa comprar?', a: ['4', '5', '6', '7', '3'], c: 1, r: ['Comprimidos: 2 × 21 dias = 42.', '42 ÷ 10 = 4,2 → precisa de <b>5 caixas</b>.'], armadilha: 'Responder 4 e ficar sem os 2 últimos comprimidos.' },
    { t: 'Um terreno retangular mede 12,5 m por 30 m. Sua área é:', a: ['375 m²', '42,5 m²', '37,5 m²', '3 750 m²', '85 m²'], c: 0, r: ['Área = 12,5 × 30.', '125 × 3 = 375 → <b>375 m²</b>.'] },
    { t: 'Um celular custa 12 parcelas de R$ 89,90. O total pago é:', a: ['R$ 1 078,80', 'R$ 1 068,80', 'R$ 1 088,80', 'R$ 978,80', 'R$ 1 079,90'], c: 0, r: ['89,90 × 12 = 89,90 × 10 + 89,90 × 2 = 899 + 179,80.', '<b>R$ 1 078,80</b>.'] },
    { t: 'Placas de carro com 3 letras (de 26) e 4 algarismos (de 10). O número de placas possíveis é:', a: ['26³ × 10⁴', '26 × 3 + 10 × 4', '(26 + 10)⁷', '26 × 10', '3 × 4'], c: 0, r: ['Princípio multiplicativo: 26 × 26 × 26 × 10 × 10 × 10 × 10.', '= <b>26³ × 10⁴</b> (175 760 000).'] },
    { t: 'Um carro consome 1 litro a cada 12 km e o litro custa R$ 6,20. Uma viagem de 360 km custa:', a: ['R$ 186,00', 'R$ 30,00', 'R$ 216,00', 'R$ 2 232,00', 'R$ 176,00'], c: 0, r: ['Litros: 360 ÷ 12 = 30.', '30 × 6,20 = <b>R$ 186,00</b>.'] },
    { t: 'Um prédio tem 15 andares, 4 apartamentos por andar e, em média, 3 moradores por apartamento. Quantos moradores, em média?', a: ['180', '22', '60', '45', '120'], c: 0, r: ['15 × 4 = 60 apartamentos.', '60 × 3 = <b>180</b>.'] },
    { t: 'A temperatura cai 3 °C por hora e às 18 h estava em 5 °C. Às 22 h estará em:', a: ['−7 °C', '−12 °C', '17 °C', '−17 °C', '7 °C'], c: 0, r: ['4 horas × (−3) = −12.', '5 − 12 = <b>−7 °C</b>.'] },
    { t: 'Um pacote tem 8 caixas, cada caixa 12 latas, e cada lata 350 mL. O pacote tem quantos litros?', a: ['33,6 L', '336 L', '3,36 L', '96 L', '42 L'], c: 0, r: ['Latas: 8 × 12 = 96. mL: 96 × 350 = 33 600.', '33 600 mL = <b>33,6 L</b>.'] }
  ];
  const dificil = [
    { t: 'O produto de dois números é 384. Dobrando um deles e dividindo o outro por 4, o novo produto é:', a: ['192', '768', '96', '384', '1 536'], c: 0, r: ['× 2 e ÷ 4 → o produto fica × 2 ÷ 4 = ÷ 2.', '384 ÷ 2 = <b>192</b>.'] },
    { t: 'Quanto é 999 × 37?', a: ['36 963', '37 963', '36 663', '36 973', '35 963'], c: 0, r: ['999 × 37 = 1 000 × 37 − 37 = 37 000 − 37.', '<b>36 963</b>.'] },
    { t: 'Qual é o algarismo das unidades de 7 × 17 × 27 × 37?', a: ['1', '3', '7', '9', '0'], c: 0, r: ['Só as unidades importam: 7 × 7 × 7 × 7.', '7 × 7 = 49 (→ 9); 9 × 7 = 63 (→ 3); 3 × 7 = 21 (→ <b>1</b>).'] },
    { t: 'Senhas de 4 algarismos distintos (de 0 a 9). Quantas existem?', a: ['5 040', '10 000', '40', '3 024', '6 561'], c: 0, r: ['1º: 10 opções, 2º: 9, 3º: 8, 4º: 7.', '10 × 9 × 8 × 7 = <b>5 040</b>.'] },
    { t: '(−1) × (−2) × (−3) × … × (−10) é:', a: ['3 628 800', '−3 628 800', '−55', '55', '0'], c: 0, r: ['São 10 fatores negativos (par): resultado positivo.', '10! = <b>3 628 800</b>.'] },
    { t: 'Um retângulo tem lados 23 cm e 17 cm. Aumentando cada lado em 1 cm, a área aumenta:', a: ['41 cm²', '40 cm²', '2 cm²', '1 cm²', '24 cm²'], c: 0, r: ['Nova área: 24 × 18 = 432. Antes: 23 × 17 = 391.', 'Aumento: <b>41 cm²</b> (= 23 + 17 + 1).'] }
  ];

  cursoMM.definir('multiplicacao', {
    rotulo: 'Matemática · Módulo 1 · Curso completo', titulo: 'Multiplicação', icone: '✖️',
    abre: 'Grupos iguais, retângulos e combinações, as propriedades (com a distributiva), a conta armada com decimais, truques de cálculo mental, sinais e estimativa.',
    caps: [['c1', '🟩', 'Três ideias e as propriedades', 14], ['c2', '🧮', 'Conta armada e decimais', 14], ['c3', '🧠', 'Cálculo mental, sinais e estimativa', 14]],
    paginas, sims, filmes, basico, enem, dificil, reais: [],
    final: [basico[1], basico[2], enem[0], enem[3], enem[7], dificil[0], dificil[2], dificil[3]],
    revisao: { centro: 'MULTIPLICAÇÃO', mapa: [['Grupos iguais', '4 + 4 + 4 = 3 × 4'], ['Retângulo', 'linhas × colunas'], ['Combinações', 'princípio multiplicativo'], ['Distributiva', '7 × 23 = 140 + 21'], ['Decimais', 'conta as casas dos 2'], ['Sinais', 'iguais +, diferentes −']],
      resumo: [['Conta armada', 'uma linha por algarismo, andando uma casa'], ['Com vírgula', 'multiplica sem vírgula e conta as casas'], ['× 10, 100, 1 000', 'vírgula anda para a direita'], ['× 5 / × 25', '× 10 ÷ 2 / × 100 ÷ 4'], ['× 9 / × 11', '× 10 − n / × 10 + n'], ['Vários negativos', 'par → +, ímpar → −'], ['Combinações', 'multiplica as opções de cada etapa']],
      armadilhas: ['Esquecer de andar uma casa na segunda linha.', 'Contar as casas decimais de um fator só.', 'Errar o sinal com vários negativos.', 'Arredondar para baixo quando precisa de mais uma caixa.'] }
  });
})();
