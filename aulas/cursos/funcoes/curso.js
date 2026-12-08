// Curso de Funções e leitura de gráficos (Matemática · Módulo 3). Conteúdo próprio do M&M Estudos.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  // temperatura ao longo de um dia (gráfico de exemplo)
  const temp = [14, 13, 12, 12, 13, 15, 18, 21, 24, 26, 27, 27, 26, 24, 22, 20, 18, 16, 15];
  const svgEixos = (w, h) => `<line x1="0" y1="${h}" x2="${w}" y2="${h}" stroke="currentColor" stroke-width=".6" opacity=".5"/><line x1="0" y1="0" x2="0" y2="${h}" stroke="currentColor" stroke-width=".6" opacity=".5"/>`;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>O que é uma função</h1>
      <p class="au-abre">Uma função é uma máquina: entra um número, sai exatamente um número. O preço do táxi é função dos quilômetros; a conta de luz, do consumo.</p></header>
      <section class="cr-sim" aria-label="Máquina de função"><h3>Coloque um x na máquina f(x) = 2x + 3</h3>
        ${ctl('f1-x', 'x (entrada)', -5, 10, 4)}
        <div style="display:flex;align-items:center;justify-content:center;gap:10px;font-size:1.3rem;margin:12px 0"><span class="cr-num" id="f1-in"></span><span>→</span><span style="padding:10px 16px;border-radius:12px;background:${COR.azul};color:#fff">× 2, + 3</span><span>→</span><span class="cr-num" id="f1-out"></span></div>
        <table class="au-tabela" id="f1-tab"></table></section>
      <section class="au-bloco"><h2>Entrada, saída e a regra</h2>
        <div class="au-filme" data-filme="maquina" aria-label="Animação: máquina f(x) = 2x + 3"></div>
        <p><b>x</b> é a variável independente (você escolhe); <b>y = f(x)</b> é a dependente (sai pela regra). f(4) = 2 · 4 + 3 = 11 lê-se "f de 4 é 11". Para ser função, <b>cada x tem uma única saída</b>: um táxi não pode cobrar dois preços pela mesma corrida.</p></section>
      <section class="au-bloco"><h2>Domínio, imagem e lei</h2>
        <ul class="au-pegadinhas"><li><b>Domínio:</b> os x permitidos (quantidade de pessoas não pode ser 2,5 nem negativa).</li><li><b>Imagem:</b> os y que de fato saem.</li><li><b>Lei de formação:</b> a regra. Para montar, procure o padrão: fixo + taxa × quantidade.</li></ul>
        <p>Exemplo: uma academia cobra R$ 80 de matrícula e R$ 60 por mês. Total após x meses: <b>f(x) = 80 + 60x</b>. f(6) = 440.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> função = regra que dá uma saída para cada entrada. f(a) = troque x por a.</p></section>
      ${P(perg('Se f(x) = 3x − 1, f(5) =', ['14', '15', '16', '2'], 0, '3 · 5 − 1 = 14.') + perg('Se f(x) = x² − 4, para qual x positivo f(x) = 21?', ['5', '25', '√17', '4'], 0, 'x² = 25 → x = 5.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Ler um gráfico como o ENEM pede</h1>
      <p class="au-abre">Metade das questões de função no ENEM é leitura de gráfico: onde cresce, onde é máximo, quando passa de um valor. Leia os eixos antes de tudo.</p></header>
      <section class="cr-sim" aria-label="Leitura de gráfico de temperatura"><h3>Passe pelo dia e leia a temperatura</h3>
        ${ctl('f2-h', 'Hora', 0, 18, 9)}
        <svg id="f2-svg" viewBox="-4 -4 200 108" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        <div class="cr-trio"><div><small>Hora</small><span class="cr-num" id="f2-o"></span></div><div><small>Temperatura</small><span class="cr-num" id="f2-t"></span></div><div><small>Neste trecho</small><span class="cr-num" id="f2-c" style="font-size:.95rem"></span></div></div></section>
      <section class="au-bloco"><h2>O roteiro de leitura</h2>
        <div class="au-filme" data-filme="leitura" aria-label="Animação: lendo eixos, máximo e crescimento"></div>
        <ol class="au-passos"><li><b>Eixos:</b> o que cada um mede e em que unidade (horas? milhares?).</li><li><b>Ponto:</b> para ler f(a), suba do x = a até a curva e vá para o eixo y.</li><li><b>Crescente / decrescente:</b> subindo da esquerda para a direita = crescente.</li><li><b>Máximo e mínimo:</b> o ponto mais alto e o mais baixo (e em que x acontecem).</li><li><b>Zeros:</b> onde a curva corta o eixo x (f(x) = 0).</li></ol></section>
      <section class="au-bloco"><h2>Pegadinhas de gráfico</h2>
        <ul class="au-pegadinhas"><li>Eixo y que não começa no zero exagera as diferenças.</li><li>"Maior crescimento" é o trecho mais <b>inclinado</b>, não o ponto mais alto.</li><li>Pergunta sobre o valor de x (quando) × sobre o valor de y (quanto).</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> eixos primeiro; crescente sobe para a direita; máximo é o ponto mais alto; zero corta o eixo x.</p></section>
      ${P(perg('No gráfico da temperatura, em que hora ela foi máxima?', ['10 h e 11 h', '18 h', '0 h', '6 h'], 0, 'O pico, 27 °C, acontece às 10 h e às 11 h.') + perg('Entre 0 h e 3 h, a temperatura foi:', ['crescente', 'decrescente', 'constante', 'máxima'], 1, 'Caiu de 14 °C para 12 °C.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Taxa de variação e tipos de função</h1>
      <p class="au-abre">Quanto o y muda quando o x anda 1? Essa taxa diz o tipo de função: constante, crescimento em linha reta, curva que acelera ou que freia.</p></header>
      <section class="cr-sim" aria-label="Taxa de variação"><h3>Compare as taxas: linear, quadrática e exponencial</h3>
        ${ctl('f3-x', 'x', 0, 8, 3)}
        <svg id="f3-svg" viewBox="-4 -4 168 108" style="width:100%;max-width:400px;display:block;margin:auto"></svg>
        <table class="au-tabela" id="f3-tab"></table></section>
      <section class="au-bloco"><h2>Taxa média de variação</h2>
        <div class="au-filme" data-filme="taxa" aria-label="Animação: taxa média de variação"></div>
        <p><b>Taxa = Δy/Δx = (y₂ − y₁)/(x₂ − x₁)</b>. Se a temperatura foi de 12 °C (3 h) a 24 °C (8 h), a taxa média é 12/5 = 2,4 °C por hora.</p></section>
      <section class="au-bloco"><h2>Os formatos que você precisa reconhecer</h2>
        <ul class="au-pegadinhas"><li><b>Taxa constante → reta</b> (função afim): o y muda sempre o mesmo valor.</li><li><b>Taxa que cresce de forma constante → parábola</b> (quadrática).</li><li><b>Multiplica pelo mesmo fator → exponencial</b>: dobra, dobra, dobra.</li><li><b>Proporção inversa → hipérbole</b>: dobra o x, cai à metade o y. Aparece sempre que um <b>produto é constante</b> (x · y = k).</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> olhe como o y muda: soma fixa = reta; multiplicação fixa = exponencial.</p></section>
      ${P(perg('Uma planta mede 10 cm e cresce 2 cm por semana. O gráfico altura × tempo é:', ['uma reta', 'uma parábola', 'uma exponencial', 'uma hipérbole'], 0, 'Taxa constante → reta.') + perg('Uma dívida cresce 10% ao mês. O gráfico é:', ['reta', 'exponencial', 'constante', 'decrescente'], 1, 'Multiplica por 1,1 a cada mês.'))}`
  };

  const sims = {
    c1(raiz) {
      const x = $(raiz, 'f1-x');
      const des = () => {
        const X = +x.value; $(raiz, 'f1-x-o').textContent = X;
        $(raiz, 'f1-in').textContent = String(X).replace('-', '−'); $(raiz, 'f1-out').textContent = String(2 * X + 3).replace('-', '−');
        $(raiz, 'f1-tab').innerHTML = '<tr><th>x</th>' + [-1, 0, 1, 2, X].map(v => `<td>${String(v).replace('-', '−')}</td>`).join('') + '</tr><tr><th>f(x)</th>' + [-1, 0, 1, 2, X].map(v => `<td>${String(2 * v + 3).replace('-', '−')}</td>`).join('') + '</tr>';
      };
      x.addEventListener('input', des); des();
    },
    c2(raiz) {
      const h = $(raiz, 'f2-h');
      const W = 190, H = 100, px = i => i * W / 18, py = t => H - (t - 10) * H / 20;
      const des = () => {
        const i = +h.value; $(raiz, 'f2-h-o').textContent = i + ' h';
        const pts = temp.map((t, k) => `${px(k)},${py(t)}`).join(' ');
        $(raiz, 'f2-svg').innerHTML = svgEixos(W, H) + `<polyline points="${pts}" fill="none" stroke="${COR.azul}" stroke-width="1.6"/>` +
          `<line x1="${px(i)}" y1="${H}" x2="${px(i)}" y2="${py(temp[i])}" stroke="${COR.verde}" stroke-dasharray="2"/><line x1="0" y1="${py(temp[i])}" x2="${px(i)}" y2="${py(temp[i])}" stroke="${COR.verde}" stroke-dasharray="2"/><circle cx="${px(i)}" cy="${py(temp[i])}" r="2.4" fill="${COR.verde}"/>` +
          [0, 6, 12, 18].map(k => `<text x="${px(k)}" y="${H + 8}" font-size="6" text-anchor="middle" fill="currentColor">${k}h</text>`).join('');
        const viz = temp[Math.min(18, i + 1)] - temp[Math.max(0, i - 1)];
        $(raiz, 'f2-o').textContent = i + ' h'; $(raiz, 'f2-t').textContent = temp[i] + ' °C';
        $(raiz, 'f2-c').textContent = temp[i] === 27 ? 'máximo' : temp[i] === 12 ? 'mínimo' : viz > 0 ? 'crescendo' : viz < 0 ? 'caindo' : 'estável';
      };
      h.addEventListener('input', des); des();
    },
    c3(raiz) {
      const x = $(raiz, 'f3-x');
      const fs = [['linear 2x + 1', v => 2 * v + 1, COR.azul], ['quadrática x²', v => v * v, COR.amarelo], ['exponencial 2ˣ', v => 2 ** v, COR.vermelho]];
      const W = 160, H = 100, px = v => v * W / 8, py = y => H - Math.min(y, 70) * H / 70;
      const des = () => {
        const X = +x.value; $(raiz, 'f3-x-o').textContent = X;
        $(raiz, 'f3-svg').innerHTML = svgEixos(W, H) + fs.map(([, f, c]) => `<polyline points="${Array.from({ length: 33 }, (_, k) => k / 4).map(v => `${px(v)},${py(f(v))}`).join(' ')}" fill="none" stroke="${c}" stroke-width="1.5"/><circle cx="${px(X)}" cy="${py(f(X))}" r="2.2" fill="${c}"/>`).join('');
        $(raiz, 'f3-tab').innerHTML = '<tr><th>Função</th><th>f(x)</th><th>f(x+1) − f(x)</th></tr>' + fs.map(([n, f]) => `<tr><td>${n}</td><td>${f(X)}</td><td>${f(X + 1) - f(X)}</td></tr>`).join('');
      };
      x.addEventListener('input', des); des();
    }
  };

  const filmes = {
    maquina: { montar: p => ({ t: texto(p, 'x = 4', 14, 46, 'au-medio'), m: barra(p, '× 2 + 3', 34, 46, 32, COR.azul, 40), u: texto(p, '', 86, 46, 'au-medio'), v: texto(p, '', 50, 84, 'au-pequeno') }), passos: [
      [2200, 'Entra <b>x = 4</b>.'],
      [2600, 'A regra: dobra e soma 3. 4 × 2 = 8; 8 + 3 = 11.', a => por(a.u, { html: N('11', 'au-medio au-certo-txt') })],
      [2800, '<b>f(4) = 11</b>. Para cada entrada, uma única saída.', a => por(a.v, { html: 'f(4) = 11' })]] },
    leitura: { montar: p => ({ a: barra(p, '1. eixos e unidades', 6, 18, 0, COR.azul), b: barra(p, '2. subir do x até a curva', 6, 40, 0, COR.verde), c: barra(p, '3. sobe ou desce?', 6, 62, 0, COR.amarelo), d: barra(p, '4. máximo, mínimo, zeros', 6, 84, 0, COR.roxo) }), passos: [
      [2200, 'Primeiro: o que cada eixo mede.', a => largura(a.a, 70, '1. eixos e unidades')],
      [2200, 'Para ler f(a): suba do a até a curva e vá ao eixo y.', a => largura(a.b, 70, '2. subir do x até a curva')],
      [2200, 'Subindo para a direita: crescente.', a => largura(a.c, 70, '3. sobe ou desce?')],
      [2600, 'Por fim: pontos mais alto, mais baixo e onde corta o eixo x.', a => largura(a.d, 70, '4. máximo, mínimo, zeros')]] },
    taxa: { montar: p => ({ t: texto(p, '(3 h; 12 °C) → (8 h; 24 °C)', 50, 22, 'au-medio'), u: texto(p, '', 50, 50, 'au-medio'), v: texto(p, '', 50, 78, 'au-medio') }), passos: [
      [2200, 'Dois pontos do gráfico.'],
      [2600, 'Δy = 24 − 12 = 12 °C; Δx = 8 − 3 = 5 h.', a => por(a.u, { html: N('Δy/Δx = 12/5', 'au-medio') })],
      [2800, 'Taxa média: <b>2,4 °C por hora</b>.', a => por(a.v, { html: N('2,4 °C/h', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: 'f(x) = 5 − 2x. f(−3) =', a: ['11', '−1', '1', '−11'], c: 0, r: ['5 − 2 · (−3) = 5 + 6.', '<b>11</b>.'] },
    { t: 'f(x) = x² + 1. f(2) + f(−2) =', a: ['10', '0', '5', '8'], c: 0, r: ['5 + 5.', '<b>10</b>.'] },
    { t: 'Uma corrida de táxi custa R$ 6 + R$ 3 por km. A função do preço é:', a: ['P = 6x + 3', 'P = 3x + 6', 'P = 9x', 'P = 6 + x/3'], c: 1, r: ['Fixo 6, taxa 3.', '<b>P = 3x + 6</b>.'] },
    { t: 'Se f(x) = 4x − 8, o zero da função é:', a: ['2', '−8', '−2', '8'], c: 0, r: ['4x − 8 = 0.', '<b>x = 2</b>.'] },
    { t: 'De (2; 10) a (6; 30), a taxa média de variação é:', a: ['5', '20', '4', '0,2'], c: 0, r: ['20/4.', '<b>5</b>.'] },
    { t: 'Qual relação NÃO é função de x?', a: ['cada aluno → sua idade', 'cada número → seu dobro', 'cada pessoa → os seus telefones (alguém pode ter 2)', 'cada carro → sua placa'], c: 2, r: ['Uma entrada com duas saídas.', '<b>Telefones</b>.'] },
    { t: 'f(x) = 2x + 1. Para que x temos f(x) = 15?', a: ['7', '31', '8', '6'], c: 0, r: ['2x + 1 = 15.', '<b>x = 7</b>.'] }
  ];
  const enem = [
    { t: 'Uma empresa de energia cobra R$ 15 fixos mais R$ 0,80 por kWh. Uma conta de R$ 135 corresponde a um consumo de:', a: ['150 kWh', '168,75 kWh', '108 kWh', '120 kWh', '187,5 kWh'], c: 0, r: ['15 + 0,8x = 135 → 0,8x = 120.', '<b>x = 150 kWh</b>.'], armadilha: 'Dividir 135 por 0,8 sem tirar o fixo.' },
    { t: 'O número de visitantes de um museu é dado por V(t) = 300 + 40t, com t em meses desde a reabertura. Em que mês os visitantes chegam a 780?', a: ['12º', '10º', '15º', '19º', '8º'], c: 0, r: ['300 + 40t = 780 → 40t = 480.', '<b>t = 12</b>.'] },
    { t: 'A tabela mostra a altura de uma planta: 1ª semana 8 cm, 2ª 11 cm, 3ª 14 cm, 4ª 17 cm. Mantido o padrão, na 10ª semana ela terá:', a: ['35 cm', '38 cm', '32 cm', '30 cm', '41 cm'], c: 0, r: ['Cresce 3 cm por semana: h(n) = 8 + 3(n − 1).', 'h(10) = 8 + 27 = <b>35 cm</b>.'] },
    { t: 'O lucro de uma loja, em milhares de reais, foi: jan 20, fev 26, mar 24, abr 32, mai 30. Em qual mês houve o maior aumento em relação ao mês anterior?', a: ['abril', 'fevereiro', 'maio', 'março', 'janeiro'], c: 0, r: ['Variações: fev +6, mar −2, abr +8, mai −2.', 'Maior: <b>abril</b> (+8). Abril também foi o maior lucro, mas o que conta é o aumento.'] },
    { t: 'O custo para produzir x peças é C(x) = 2 000 + 15x e cada peça é vendida por R$ 40. Quantas peças são necessárias para lucro de R$ 3 000?', a: ['200', '80', '120', '125', '75'], c: 0, r: ['Lucro = 40x − (2 000 + 15x) = 25x − 2 000.', '25x − 2 000 = 3 000 → <b>x = 200</b>.'] },
    { t: 'Um carro desvaloriza de modo que seu valor cai pela metade a cada 4 anos. O gráfico valor × tempo é:', a: ['uma curva decrescente que se aproxima de zero', 'uma reta decrescente', 'uma reta crescente', 'uma parábola com concavidade para cima que volta a subir', 'constante'], c: 0, r: ['Multiplica por 1/2 a cada período: exponencial decrescente.', '<b>Curva que desce e se aproxima de zero</b>, sem chegar.'] }
  ];
  const dificil = [
    { t: 'Se f(x + 1) = 2x + 5, então f(4) =', a: ['11', '13', '9', '7', '15'], c: 0, r: ['x + 1 = 4 → x = 3.', 'f(4) = 2 · 3 + 5 = <b>11</b>.'] },
    { t: 'f(x) = 3x − 2 e g(x) = x². Quanto vale f(g(2))?', a: ['10', '16', '4', '14', '36'], c: 0, r: ['g(2) = 4.', 'f(4) = 12 − 2 = <b>10</b>.'] },
    { t: 'A inversa de f(x) = 2x + 6 é:', a: ['(x − 6)/2', '2x − 6', '1/(2x + 6)', 'x/2 + 6', '(x + 6)/2'], c: 0, r: ['y = 2x + 6 → troque: x = 2y + 6.', 'y = <b>(x − 6)/2</b>.'] },
    { t: 'Uma função satisfaz f(a + b) = f(a) + f(b) e f(1) = 3. Quanto vale f(5)?', a: ['15', '8', '243', '3', '5'], c: 0, r: ['f(2) = f(1) + f(1) = 6, e assim por diante.', 'f(5) = 5 · 3 = <b>15</b>.'] },
    { t: 'O domínio de f(x) = √(x − 3) nos reais é:', a: ['x ≥ 3', 'x > 3', 'x ≤ 3', 'todos os reais', 'x ≠ 3'], c: 0, r: ['Raiz quadrada exige radicando ≥ 0.', 'x − 3 ≥ 0 → <b>x ≥ 3</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2017 · Questão 162', 'O fisiologista inglês Archibald Vivian Hill propôs, em seus estudos, que a velocidade V de contração de um músculo ao ser submetido a um peso p é dada pela equação (p + a) (v + b) = K, com a, b e K constantes.\n\nUm fisioterapeuta, com o intuito de maximizar o efeito benéfico dos exercícios que recomendaria a um de seus pacientes, quis estudar essa equação e a classificou de acordo com o tipo de curva: semirreta oblíqua, semirreta horizontal, ramo de parábola, arco de circunferência ou ramo de hipérbole.\n\nO fisioterapeuta analisou a dependência entre v e p na equação de Hill e a classificou de acordo com sua representação geométrica no plano cartesiano, utilizando o par de coordenadas (p, V). Admita que K > 0.\n\nDisponível em: http://rspb.royalsocietypublishing.org. Acesso em: 14 jul. 2015 (adaptado).\n\nO gráfico da equação que o fisioterapeuta utilizou para maximizar o efeito dos exercícios é do tipo',
      ['semirreta oblíqua.', 'semirreta horizontal.', 'ramo de parábola.', 'arco de circunferência.', 'ramo de hipérbole.'], 4,
      ['Isolando: v + b = K/(p + a), ou seja, v = K/(p + a) − b.', 'É uma relação de proporção inversa (o produto de dois fatores é constante), deslocada nos eixos.', 'O gráfico de y = K/x é uma <b>hipérbole</b>; como p e v são positivos, aparece só um ramo. Resposta: E.'], 'Ver o produto e pensar em parábola (x²).')
  ];

  cursoMM.definir('funcoes', {
    rotulo: 'Matemática · Módulo 3 · Curso completo', titulo: 'Funções e leitura de gráficos', icone: '📈',
    abre: 'A função como máquina, domínio e imagem, montar a lei, ler gráficos como o ENEM pede e reconhecer cada tipo de função pela taxa de variação.',
    caps: [['c1', '⚙️', 'O que é uma função', 12], ['c2', '👀', 'Ler gráficos', 15], ['c3', '📐', 'Taxa de variação e formatos', 14]],
    paginas, sims, filmes, basico, enem, dificil, reais,
    final: [basico[2], basico[4], enem[0], enem[3], enem[4], dificil[0], dificil[1], dificil[2]],
    revisao: { centro: 'FUNÇÕES', mapa: [['Função', '1 saída por entrada'], ['f(a)', 'troque x por a'], ['Domínio', 'x permitidos'], ['Gráfico', 'eixos primeiro'], ['Taxa', 'Δy/Δx'], ['Formatos', 'reta, parábola, exponencial']],
      resumo: [['Fixo + taxa × x', 'reta'], ['Zero da função', 'f(x) = 0'], ['Crescente', 'sobe para a direita'], ['Maior aumento', 'trecho mais inclinado'], ['Multiplica fixo', 'exponencial'], ['f(g(x))', 'calcula g primeiro'], ['Inversa', 'troca x e y e isola']],
      armadilhas: ['Confundir o maior valor com o maior aumento.', 'Ler o eixo errado (x no lugar de y).', 'Esquecer o valor fixo ao montar a lei.', 'Achar que todo gráfico crescente é reta.'] }
  });
})();
