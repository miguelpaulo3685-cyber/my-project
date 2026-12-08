// Curso de Números decimais (Matemática · Módulo 1). Conteúdo próprio do M&M Estudos.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const casas = ['milhar', 'centena', 'dezena', 'unidade', 'décimo', 'centésimo', 'milésimo'];

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>A vírgula e o valor de cada casa</h1>
      <p class="au-abre">O número decimal é a continuação do sistema de dezenas para depois da vírgula: cada casa à direita vale 10 vezes menos.</p></header>
      <section class="cr-sim" aria-label="Quadro de casas decimais"><h3>Mova a vírgula e veja o número mudar 10 vezes</h3>
        ${ctl('d1-v', 'Casas depois da vírgula', 0, 3, 2)}
        <div id="d1-quadro" style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center;font-size:.8rem"></div>
        <div class="cr-trio"><div><small>Número</small><span class="cr-num" id="d1-n"></span></div><div><small>Em fração</small><span class="cr-num" id="d1-f"></span></div><div><small>Lê-se</small><span class="cr-num" id="d1-l" style="font-size:.9rem"></span></div></div></section>
      <section class="au-bloco"><h2>Décimos, centésimos, milésimos</h2>
        <div class="au-filme" data-filme="quadrado" aria-label="Animação: um inteiro dividido em 10 e em 100"></div>
        <p>Divida um inteiro em 10 partes: cada uma é <b>0,1</b> (um décimo). Divida cada décimo em 10: <b>0,01</b> (um centésimo). Mais uma vez: <b>0,001</b> (um milésimo). Então 3,47 = 3 inteiros + 4 décimos + 7 centésimos = 347/100.</p></section>
      <section class="au-bloco"><h2>Comparar decimais</h2>
        <p>Compare casa por casa, da esquerda para a direita. <b>0,5 &gt; 0,45</b>, porque 5 décimos vencem 4 décimos. A pegadinha: "45 é maior que 5" não vale aqui. Iguale as casas para enxergar: 0,50 &gt; 0,45.</p>
        <p>Zeros à direita depois da vírgula não mudam nada: 2,5 = 2,50 = 2,500. Zeros entre a vírgula e o número mudam tudo: 0,05 ≠ 0,5.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> cada casa à direita vale 10 vezes menos. Para comparar, iguale o número de casas.</p></section>
      ${P(perg('Qual é o maior?', ['0,7', '0,68', '0,699', '0,6999'], 0, '0,700 vence todos: 7 décimos.') + perg('0,045 em fração é:', ['45/100', '45/1000', '45/10', '4,5/100'], 1, '3 casas: milésimos → 45/1000.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Somar, subtrair, multiplicar e dividir</h1>
      <p class="au-abre">Cada conta tem uma regra para a vírgula. Errar a vírgula é errar por 10, 100 ou 1 000 vezes, e o ENEM coloca essas respostas erradas nas alternativas.</p></header>
      <section class="cr-sim" aria-label="Multiplicação de decimais"><h3>Multiplique e conte as casas</h3>
        ${ctl('d2-a', 'Primeiro número', 0.1, 9.9, 1.5, 0.1)}${ctl('d2-b', 'Segundo número', 0.01, 0.99, 0.25, 0.01)}
        <p class="au-formula" id="d2-conta"></p><div class="au-recado" id="d2-recado"></div></section>
      <section class="au-bloco"><h2>As quatro regras da vírgula</h2>
        <div class="au-filme" data-filme="virgula" aria-label="Animação: 1,5 × 0,25 = 0,375"></div>
        <ul class="au-pegadinhas"><li><b>+ e −:</b> vírgula embaixo de vírgula. 12,5 + 3,75 → 12,50 + 3,75 = 16,25.</li><li><b>×:</b> multiplica como se não houvesse vírgula e devolve <b>a soma das casas</b>: 1,5 × 0,25 → 15 × 25 = 375, 1 + 2 = 3 casas → 0,375.</li><li><b>÷:</b> iguale as casas e corte as vírgulas: 7,2 ÷ 0,08 = 720 ÷ 8 = 90.</li><li><b>× ou ÷ por 10, 100, 1 000:</b> só ande com a vírgula. 3,6 × 100 = 360; 3,6 ÷ 100 = 0,036.</li></ul></section>
      <section class="au-bloco"><h2>Confira pela estimativa</h2><p>Antes de confiar na conta, estime: 1,5 × 0,25 é "um e meio vezes um quarto", perto de 0,4. Se a sua resposta deu 3,75 ou 37,5, a vírgula andou errado. Dividir por um número <b>menor que 1</b> aumenta o resultado: 7,2 ÷ 0,08 = 90 (bem maior que 7,2).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> + e −: alinha vírgulas. ×: soma as casas. ÷: iguala as casas e corta. Sempre estime.</p></section>
      ${P(perg('0,3 × 0,2 =', ['0,6', '0,06', '6', '0,006'], 1, '3 × 2 = 6; 1 + 1 = 2 casas → 0,06.') + perg('4,5 ÷ 0,15 =', ['3', '30', '0,3', '300'], 1, '450 ÷ 15 = 30.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Decimal, fração e porcentagem</h1>
      <p class="au-abre">0,25, 1/4 e 25% são o mesmo número. Trocar de roupa conforme a conta é o que torna o cálculo fácil. E há decimais que nunca terminam.</p></header>
      <section class="cr-sim" aria-label="Fração para decimal"><h3>Divida e veja se o decimal termina ou se repete</h3>
        ${ctl('d3-n', 'Numerador', 1, 12, 1)}${ctl('d3-d', 'Denominador', 2, 12, 3)}
        <div class="cr-trio"><div><small>Fração</small><span class="cr-num" id="d3-f"></span></div><div><small>Decimal</small><span class="cr-num" id="d3-dec"></span></div><div><small>Porcentagem</small><span class="cr-num" id="d3-p"></span></div></div>
        <div class="au-recado" id="d3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Dízimas periódicas</h2>
        <div class="au-filme" data-filme="dizima" aria-label="Animação: 1/3 = 0,333..."></div>
        <p>1/3 = 0,333... O 3 se repete para sempre: é uma <b>dízima periódica</b>. Acontece quando o denominador (simplificado) tem fatores primos diferentes de 2 e 5. Com só 2 e 5 (como 4, 8, 20, 25), o decimal termina.</p>
        <p><b>Fração geratriz:</b> 0,777... = 7/9; 0,2323... = 23/99; período de 3 algarismos, 999. Truque: x = 0,777...; 10x = 7,777...; subtraindo, 9x = 7.</p></section>
      <section class="au-bloco"><h2>Tabela de bolso</h2>
        <div class="au-quadro"><div><b>1/2</b>0,5 · 50%</div><div><b>1/4</b>0,25 · 25%</div><div><b>3/4</b>0,75 · 75%</div><div><b>1/5</b>0,2 · 20%</div><div><b>1/8</b>0,125 · 12,5%</div><div><b>1/3</b>0,333... · ≈33,3%</div></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> decimal → porcentagem: × 100. Fração → decimal: divide. Dízima → fração: período sobre noves.</p></section>
      ${P(perg('0,4545... é igual a:', ['45/100', '45/99 = 5/11', '4/9', '9/20'], 1, 'Período 45, dois algarismos: 45/99 = 5/11.') + perg('Qual destas frações dá decimal exato?', ['1/6', '3/40', '2/9', '5/12'], 1, '40 = 2³ × 5: só 2 e 5. 3/40 = 0,075.'))}`
  };

  const sims = {
    c1(raiz) {
      const v = $(raiz, 'd1-v'), dig = [3, 4, 7, 5];
      const nomes = ['', 'décimo', 'centésimo', 'milésimo'];
      const des = () => {
        const k = +v.value; $(raiz, 'd1-v-o').textContent = k + (k === 1 ? ' casa' : ' casas');
        const inteiro = dig.slice(0, 4 - k).join('') || '0', dec = dig.slice(4 - k).join('');
        const num = dec ? `${inteiro},${dec}` : inteiro;
        const ip = dig.slice(0, 4 - k), dp = dig.slice(4 - k);
        const cel = [...Array(4 - ip.length).fill(''), ...ip, ...dp, ...Array(3 - dp.length).fill('')];
        $(raiz, 'd1-quadro').innerHTML = casas.map((c, i) => `<div><small style="display:block;opacity:.7">${c}</small><b style="display:block;padding:6px;border-radius:6px;background:${i < 4 ? 'var(--superficie-2)' : 'color-mix(in srgb,' + COR.azul + ' 25%,transparent)'}">${cel[i] || ''}</b></div>`).join('');
        $(raiz, 'd1-n').textContent = num;
        $(raiz, 'd1-f').textContent = k ? `${dig.join('').replace(/^0+/, '')}/${10 ** k}` : num;
        $(raiz, 'd1-l').textContent = k ? `${+inteiro} inteiros e ${+dec} ${nomes[k]}s` : `${num} inteiros`;
      };
      v.addEventListener('input', des); des();
    },
    c2(raiz) {
      const a = $(raiz, 'd2-a'), b = $(raiz, 'd2-b');
      const des = () => {
        const A = Math.round(+a.value * 10) / 10, B = Math.round(+b.value * 100) / 100;
        $(raiz, 'd2-a-o').textContent = br(A, 1); $(raiz, 'd2-b-o').textContent = br(B, 2);
        const ia = Math.round(A * 10), ib = Math.round(B * 100);
        $(raiz, 'd2-conta').textContent = `${br(A, 1)} × ${br(B, 2)} → ${ia} × ${ib} = ${ia * ib}; 1 + 2 = 3 casas → ${br(A * B, 3)}`;
        $(raiz, 'd2-recado').textContent = B < 1 ? `Multiplicar por ${br(B, 2)} (menor que 1) diminui: ${br(A * B, 3)} < ${br(A, 1)}.` : '';
      };
      a.addEventListener('input', des); b.addEventListener('input', des); des();
    },
    c3(raiz) {
      const n = $(raiz, 'd3-n'), d = $(raiz, 'd3-d');
      const mdc = (x, y) => (y ? mdc(y, x % y) : x);
      const des = () => {
        const Nn = +n.value, D = +d.value; $(raiz, 'd3-n-o').textContent = Nn; $(raiz, 'd3-d-o').textContent = D;
        let r = D / mdc(Nn, D); while (r % 2 === 0) r /= 2; while (r % 5 === 0) r /= 5;
        const exato = r === 1;
        // divisão longa para achar o período
        let resto = Nn % D, vistos = new Map(), dig = '', pos = 0, ini = -1;
        while (resto && pos < 12) { if (vistos.has(resto)) { ini = vistos.get(resto); break; } vistos.set(resto, pos); resto *= 10; dig += Math.floor(resto / D); resto %= D; pos++; }
        const inteiro = Math.floor(Nn / D);
        const dec = ini >= 0 ? `${inteiro},${dig.slice(0, ini)}${dig.slice(ini).repeat(3)}...` : (dig ? `${inteiro},${dig}` : `${inteiro}`);
        $(raiz, 'd3-f').textContent = `${Nn}/${D}`; $(raiz, 'd3-dec').textContent = dec; $(raiz, 'd3-p').textContent = (exato ? '' : '≈ ') + br(100 * Nn / D, 2) + '%';
        $(raiz, 'd3-recado').textContent = exato ? `Decimal exato: o denominador simplificado só tem fatores 2 e 5.` : `Dízima periódica: período "${dig.slice(ini)}". O denominador tem fator diferente de 2 e 5.`;
      };
      n.addEventListener('input', des); d.addEventListener('input', des); des();
    }
  };

  const filmes = {
    quadrado: { montar: p => ({ a: barra(p, '1 inteiro', 6, 24, 88, COR.azul), b: barra(p, '', 6, 48, 0, COR.verde), c: barra(p, '', 6, 72, 0, COR.amarelo) }), passos: [
      [2200, 'Um inteiro.'],
      [2600, 'Divida em 10: cada parte é <b>0,1</b>.', a => largura(a.b, 8.8, '0,1')],
      [2600, 'Divida um décimo em 10: <b>0,01</b>.', a => largura(a.c, 1.5, '')],
      [2800, 'Cada casa à direita vale <b>10 vezes menos</b>.', a => { a.c.textContent = ''; }]] },
    virgula: { montar: p => ({ t: texto(p, '1,5 × 0,25', 50, 22, 'au-medio'), u: texto(p, '', 50, 48, 'au-medio'), v: texto(p, '', 50, 74, 'au-medio') }), passos: [
      [2200, 'Para multiplicar, esqueça as vírgulas.'],
      [2600, '15 × 25 = <b>375</b>.', a => por(a.u, { html: N('15 × 25 = 375', 'au-medio') })],
      [2800, 'Casas: 1 (do 1,5) + 2 (do 0,25) = <b>3 casas</b>.', a => por(a.v, { html: N('3 casas', 'au-medio au-cor-d') })],
      [3000, 'Resultado: <b>0,375</b>. Estimativa: um e meio vezes um quarto ≈ 0,4. Confere.', a => por(a.v, { html: N('0,375', 'au-medio au-certo-txt') })]] },
    dizima: { montar: p => ({ t: texto(p, '1 ÷ 3', 50, 22, 'au-medio'), u: texto(p, '', 50, 50, 'au-medio'), v: texto(p, '', 50, 78, 'au-pequeno') }), passos: [
      [2200, '1 ÷ 3: o 3 não cabe no 1. Põe vírgula e acrescenta zero: 10 ÷ 3 = 3, resto 1.', a => por(a.u, { html: N('0,3', 'au-medio') })],
      [2600, 'Resto 1 de novo: o mesmo passo se repete.', a => por(a.u, { html: N('0,33', 'au-medio') })],
      [2600, 'E de novo, para sempre.', a => por(a.u, { html: N('0,333...', 'au-medio au-cor-d') })],
      [3000, 'Quando um resto volta, o decimal entra em ciclo: <b>dízima periódica</b>.', a => por(a.v, { html: 'resto repetido → período' })]] }
  };

  const basico = [
    { t: '2,75 + 0,6 =', a: ['2,81', '3,35', '8,75', '3,81'], c: 1, r: ['Alinhe: 2,75 + 0,60.', '<b>3,35</b>.'] },
    { t: '5 − 1,28 =', a: ['3,72', '4,28', '3,82', '4,72'], c: 0, r: ['5,00 − 1,28.', '<b>3,72</b>.'] },
    { t: '0,4 × 0,05 =', a: ['0,2', '0,02', '0,002', '2'], c: 1, r: ['4 × 5 = 20; 3 casas → 0,020.', '<b>0,02</b>.'] },
    { t: '6 ÷ 0,2 =', a: ['3', '30', '1,2', '0,3'], c: 1, r: ['60 ÷ 2.', '<b>30</b>.'] },
    { t: '0,08 em porcentagem:', a: ['80%', '8%', '0,8%', '0,08%'], c: 1, r: ['× 100.', '<b>8%</b>.'] },
    { t: 'Ordem crescente:', a: ['0,3; 0,25; 0,205', '0,205; 0,25; 0,3', '0,25; 0,205; 0,3', '0,3; 0,205; 0,25'], c: 1, r: ['Com 3 casas: 0,300; 0,250; 0,205.', '<b>0,205 &lt; 0,25 &lt; 0,3</b>.'] },
    { t: '3/8 em decimal:', a: ['0,38', '0,375', '0,83', '2,66'], c: 1, r: ['3 ÷ 8.', '<b>0,375</b>.'] },
    { t: '0,555... em fração:', a: ['5/9', '1/2', '55/100', '5/10'], c: 0, r: ['Período 5: <b>5/9</b>.'] }
  ];
  const enem = [
    { t: 'O litro da gasolina custa R$ 6,29. Quanto se paga por 35 litros?', a: ['R$ 220,15', 'R$ 22,02', 'R$ 2 201,50', 'R$ 210,15', 'R$ 229,15'], c: 0, r: ['629 × 35 = 22 015; 2 casas.', '<b>R$ 220,15</b>.'], armadilha: 'Posicionar a vírgula errado (22,02 ou 2 201,50). Estime: 6 × 35 ≈ 210.' },
    { t: 'Um atleta fez 100 m em 9,58 s e outro em 9,63 s. A diferença foi de:', a: ['0,05 s', '0,5 s', '0,005 s', '5 s', '0,15 s'], c: 0, r: ['9,63 − 9,58.', '<b>0,05 s</b>: 5 centésimos.'] },
    { t: 'Um remédio deve ser dado na dose de 0,15 mL por kg. Para uma criança de 22 kg, a dose é:', a: ['3,3 mL', '33 mL', '0,33 mL', '1,5 mL', '2,2 mL'], c: 0, r: ['0,15 × 22 = 3,30.', '<b>3,3 mL</b>.'] },
    { t: 'Quantos frascos de 0,25 L são preenchidos com 4,5 L de suco?', a: ['18', '1,8', '180', '11,25', '12'], c: 0, r: ['4,5 ÷ 0,25 = 450 ÷ 25.', '<b>18</b>.'] },
    { t: 'Um tempo de 2,4 horas equivale a:', a: ['2 h 40 min', '2 h 24 min', '2 h 4 min', '2 h 14 min', '2 h 30 min'], c: 1, r: ['0,4 h × 60 = 24 min.', '<b>2 h 24 min</b>.'], armadilha: 'Ler 0,4 h como 40 min. Hora não é decimal.' },
    { t: 'Numa balança, quatro objetos têm 1,05 kg, 1,5 kg, 1,055 kg e 1,15 kg. O mais leve tem:', a: ['1,05 kg', '1,5 kg', '1,055 kg', '1,15 kg', 'todos iguais'], c: 0, r: ['Com 3 casas: 1,050; 1,500; 1,055; 1,150.', 'Mais leve: <b>1,05 kg</b>.'] },
    { t: 'Uma conta de R$ 87,60 foi dividida igualmente entre 4 amigos. Cada um pagou:', a: ['R$ 21,90', 'R$ 21,09', 'R$ 22,15', 'R$ 219,00', 'R$ 21,40'], c: 0, r: ['87,60 ÷ 4.', '<b>R$ 21,90</b>.'] },
    { t: 'Uma pessoa caminha 0,75 km por dia útil. Em 4 semanas de 5 dias úteis, caminha:', a: ['15 km', '1,5 km', '150 km', '21 km', '3 km'], c: 0, r: ['20 dias × 0,75.', '<b>15 km</b>.'] }
  ];
  const dificil = [
    { t: 'O valor de 0,2 × 0,3 ÷ 0,06 é:', a: ['1', '0,1', '10', '0,01', '100'], c: 0, r: ['0,2 × 0,3 = 0,06.', '0,06 ÷ 0,06 = <b>1</b>.'] },
    { t: '0,1222... em fração é:', a: ['11/90', '12/99', '122/999', '1/9', '11/99'], c: 0, r: ['x = 0,1222...; 100x = 12,22...; 10x = 1,22...', '90x = 11 → <b>11/90</b>.'] },
    { t: '0,999... é igual a:', a: ['1', 'um pouco menos que 1', '9/10', '99/100', 'não tem valor'], c: 0, r: ['Período 9: 9/9.', '= <b>1</b>. (Ou: 1/3 = 0,333..., × 3 = 0,999... = 1.)'] },
    { t: 'Um celular custa R$ 1 249,90 à vista ou 12 × R$ 112,49. Quanto se paga a mais no parcelado?', a: ['R$ 99,98', 'R$ 9,98', 'R$ 100,02', 'R$ 112,49', 'R$ 89,98'], c: 0, r: ['12 × 112,49 = 1 349,88.', '1 349,88 − 1 249,90 = <b>R$ 99,98</b>.'] },
    { t: 'Se 1 polegada = 2,54 cm, uma tela de 50 polegadas (diagonal) mede, em metros:', a: ['1,27', '12,7', '0,127', '127', '2,54'], c: 0, r: ['50 × 2,54 = 127 cm.', '= <b>1,27 m</b>.'] },
    { t: 'Qual destas frações dá uma dízima periódica?', a: ['7/12', '7/16', '7/20', '7/25', '7/40'], c: 0, r: ['12 = 2² × 3: o fator 3 gera dízima.', '<b>7/12</b> = 0,58333...'] }
  ];

  cursoMM.definir('decimais', {
    rotulo: 'Matemática · Módulo 1 · Curso completo', titulo: 'Números decimais', icone: '🔢',
    abre: 'O valor de cada casa, as regras da vírgula nas quatro contas, decimal, fração e porcentagem, e as dízimas periódicas.',
    caps: [['c1', '🔢', 'A vírgula e o valor das casas', 13], ['c2', '🧮', 'As quatro contas', 15], ['c3', '♾️', 'Fração, porcentagem e dízimas', 15]],
    paginas, sims, filmes, basico, enem, dificil, reais: [],
    final: [basico[2], basico[3], basico[5], enem[0], enem[4], enem[5], dificil[1], dificil[3]],
    revisao: { centro: 'DECIMAIS', mapa: [['Casas', 'cada uma 10× menor'], ['Comparar', 'iguale as casas'], ['+ e −', 'vírgula sob vírgula'], ['×', 'soma as casas'], ['÷', 'iguala casas e corta'], ['Dízima', 'período sobre noves']],
      resumo: [['0,1 / 0,01 / 0,001', 'décimo / centésimo / milésimo'], ['× 10, 100...', 'vírgula para a direita'], ['÷ 10, 100...', 'vírgula para a esquerda'], ['Decimal → %', '× 100'], ['Termina?', 'denominador só com 2 e 5'], ['0,ab ab...', 'ab/99'], ['Horas', '0,4 h = 24 min']],
      armadilhas: ['Achar 0,45 maior que 0,5.', 'Errar a contagem de casas na multiplicação.', 'Ler 2,4 h como 2 h 40 min.', 'Esquecer que dividir por menos de 1 aumenta.'] }
  });
})();
