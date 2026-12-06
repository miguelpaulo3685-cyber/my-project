// Curso de Frações (Matemática · Módulo 1). Conteúdo próprio do M&M Estudos.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const mdc = (a, b) => (b ? mdc(b, a % b) : a);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const tira = (n, d, cor) => `<div style="display:grid;grid-template-columns:repeat(${d},1fr);gap:2px;height:28px">${Array.from({ length: d }, (_, k) => `<i style="border-radius:3px;background:${k < n ? cor : 'var(--superficie-2)'}"></i>`).join('')}</div>`;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>O que uma fração quer dizer</h1>
      <p class="au-abre">Uma fração é um pedaço de um inteiro, uma divisão e uma razão, tudo ao mesmo tempo. Entender as três leituras resolve metade dos problemas do ENEM.</p></header>
      <section class="cr-sim" aria-label="Fração em tiras"><h3>Monte uma fração e veja o pedaço</h3>
        <div class="au-controle"><label for="f1-n">Numerador</label><input id="f1-n" type="range" min="0" max="12" value="3"><output id="f1-on">3</output></div>
        <div class="au-controle"><label for="f1-d">Denominador</label><input id="f1-d" type="range" min="1" max="12" value="4"><output id="f1-od">4</output></div>
        <div id="f1-tira"></div><div class="cr-trio"><div><small>Fração</small><span class="cr-num" id="f1-f">3/4</span></div><div><small>Decimal</small><span class="cr-num" id="f1-dec">0,75</span></div><div><small>Porcentagem</small><span class="cr-num" id="f1-p">75%</span></div></div>
        <div class="au-recado" id="f1-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Numerador e denominador</h2>
        <div class="au-filme" data-filme="pizza" aria-label="Animação: uma pizza em 8 fatias, 3 comidas"></div>
        <p>Em <b>3/4</b>, o <b>denominador</b> (4) diz em quantas partes iguais o inteiro foi dividido; o <b>numerador</b> (3) diz quantas partes estamos pegando. As partes precisam ser <b>iguais</b>: um bolo cortado em 4 pedaços de tamanhos diferentes não tem "quartos".</p></section>
      <section class="au-bloco"><h2>Três leituras da mesma fração</h2>
        <ul class="au-pegadinhas"><li><b>Parte de um todo:</b> comi 3 de 8 fatias = 3/8 da pizza.</li><li><b>Divisão:</b> 3/4 = 3 ÷ 4 = 0,75. Toda fração é uma divisão.</li><li><b>Razão / parte de uma quantidade:</b> 3/4 de 200 alunos = 200 ÷ 4 × 3 = 150.</li></ul>
        <h3>Tipos de fração</h3><p><b>Própria</b> (numerador menor: 2/5, menos que 1 inteiro); <b>imprópria</b> (numerador maior: 7/4, mais que 1); <b>aparente</b> (vira inteiro: 8/4 = 2). Imprópria pode virar <b>número misto</b>: 7/4 = 1 inteiro e 3/4.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> denominador divide, numerador conta. "Fração de uma quantidade": divide pelo denominador e multiplica pelo numerador.</p></section>
      ${P(perg('Quanto é 2/5 de 350?', ['70', '140', '175', '875'], 1, '350 ÷ 5 = 70; × 2 = 140.') + perg('7/3 escrito como número misto é:', ['2 e 1/3', '3 e 1/7', '1 e 4/3', '2 e 3/7'], 0, '7 ÷ 3 = 2 com resto 1: 2 inteiros e 1/3.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Frações equivalentes e simplificação</h1>
      <p class="au-abre">2/4, 3/6 e 50/100 são o mesmo pedaço com nomes diferentes. Saber trocar o nome é a chave para comparar, somar e simplificar.</p></header>
      <section class="cr-sim" aria-label="Frações equivalentes"><h3>Multiplique em cima e embaixo pelo mesmo número</h3>
        <div class="au-controle"><label for="f2-k">Multiplicar por</label><input id="f2-k" type="range" min="1" max="6" value="2"><output id="f2-ok">× 2</output></div>
        <div id="f2-tiras" style="display:flex;flex-direction:column;gap:8px"></div><p class="au-formula" id="f2-conta"></p></section>
      <section class="au-bloco"><h2>Mesmo pedaço, outro nome</h2>
        <div class="au-filme" data-filme="equiv" aria-label="Animação: 1/2 igual a 2/4 igual a 4/8"></div>
        <p>Multiplicar (ou dividir) o numerador e o denominador pelo <b>mesmo número</b> não muda o valor: 1/2 = 2/4 = 4/8. Você só corta o inteiro em mais pedaços e pega proporcionalmente mais.</p></section>
      <section class="au-bloco"><h2>Simplificar</h2><p>Divida os dois termos pelo mesmo número até não dar mais: 36/48 ÷ 12 = 3/4. O mais rápido é dividir pelo <b>MDC</b> de uma vez (próximas aulas). A fração que não simplifica mais é <b>irredutível</b>.</p>
        <h3>Comparar frações</h3><ul class="au-pegadinhas"><li>Mesmo denominador: maior numerador, maior fração (5/8 &gt; 3/8).</li><li>Mesmo numerador: <b>menor</b> denominador, maior fração (1/3 &gt; 1/5: pedaços maiores).</li><li>Diferentes: iguale os denominadores (3/4 = 9/12 e 2/3 = 8/12 → 3/4 é maior) ou transforme em decimal.</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> × ou ÷ pelo mesmo número em cima e embaixo não muda a fração. Para comparar, deixe os denominadores iguais.</p></section>
      ${P(perg('Qual fração é equivalente a 3/5?', ['6/15', '9/15', '5/3', '3/10'], 1, '3/5 × 3/3 = 9/15.') + perg('Qual é maior: 5/6 ou 7/9?', ['5/6', '7/9', 'São iguais'], 0, '5/6 = 15/18 e 7/9 = 14/18: 5/6 é maior.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Frações no dia a dia e na reta</h1>
      <p class="au-abre">Frações aparecem em receitas, pesquisas, tempo e dinheiro. E muitos problemas do ENEM pedem a fração do que sobrou, não do total.</p></header>
      <section class="cr-sim" aria-label="Fração do que sobrou"><h3>Gaste uma fração, depois uma fração do resto</h3>
        <div class="au-controle"><label for="f3-a">Gastou</label><input id="f3-a" type="range" min="2" max="5" value="4"><output id="f3-oa">1/4</output></div>
        <div class="au-controle"><label for="f3-b">Do resto, gastou</label><input id="f3-b" type="range" min="2" max="4" value="3"><output id="f3-ob">1/3</output></div>
        <div class="au-partes" role="img"><i id="f3-g1"></i><i id="f3-g2"></i><i id="f3-s"></i></div><p class="au-formula" id="f3-conta"></p></section>
      <section class="au-bloco"><h2>A fração do que sobrou</h2>
        <div class="au-filme" data-filme="sobrou" aria-label="Animação: gastou 1/4 do salário e 1/3 do resto"></div>
        <p>Gastou 1/4 do salário com aluguel e <b>1/3 do que sobrou</b> com mercado. Sobrou 3/4; 1/3 de 3/4 = 1/4. Gastou ao todo 1/4 + 1/4 = 1/2; sobrou <b>1/2</b>. Quem faz 1/4 + 1/3 = 7/12 erra, porque o 1/3 não é do salário inteiro.</p></section>
      <section class="au-bloco"><h2>Frações na reta, no tempo e no dinheiro</h2><p>Na reta, 3/4 fica entre 0 e 1, a três quartos do caminho; 5/4 passa do 1. Tempo: 1/4 de hora = 15 min, 3/4 de hora = 45 min. Dinheiro: 1/5 de R$ 100 = R$ 20.</p>
        <p><b>Achar o todo pela parte:</b> se 2/5 da turma são 14 alunos, 1/5 são 7 e a turma toda (5/5) tem 35.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> "do resto" muda o todo de referência; para achar o todo, ache uma parte unitária (1/5) e multiplique.</p></section>
      ${P(perg('3/4 de hora são quantos minutos?', ['34', '45', '40', '75'], 1, '60 ÷ 4 × 3 = 45 min.') + perg('3/7 de uma turma são 12 alunos. A turma tem:', ['28', '21', '36', '84'], 0, '1/7 = 4 alunos; 7/7 = 28.'))}`
  };

  const sims = {
    c1(raiz) {
      const n = $(raiz, 'f1-n'), d = $(raiz, 'f1-d');
      const des = () => {
        const Nn = +n.value, D = +d.value;
        $(raiz, 'f1-on').textContent = Nn; $(raiz, 'f1-od').textContent = D;
        const inteiros = Math.max(1, Math.ceil(Nn / D));
        $(raiz, 'f1-tira').innerHTML = Array.from({ length: inteiros }, (_, k) => tira(Math.min(D, Math.max(0, Nn - k * D)), D, COR.verde)).join('<div style="height:6px"></div>');
        $(raiz, 'f1-f').textContent = `${Nn}/${D}`; $(raiz, 'f1-dec').textContent = br(Nn / D, 3); $(raiz, 'f1-p').textContent = br(100 * Nn / D, 1) + '%';
        $(raiz, 'f1-recado').textContent = Nn < D ? `Própria: ${Nn} de ${D} partes iguais, menos que 1 inteiro.` : Nn % D === 0 ? `Aparente: ${Nn}/${D} = ${Nn / D} inteiro(s).` : `Imprópria: ${Math.floor(Nn / D)} inteiro(s) e ${Nn % D}/${D}.`;
      };
      n.addEventListener('input', des); d.addEventListener('input', des); des();
    },
    c2(raiz) {
      const k = $(raiz, 'f2-k');
      const des = () => {
        const K = +k.value; $(raiz, 'f2-ok').textContent = '× ' + K;
        $(raiz, 'f2-tiras').innerHTML = tira(3, 4, COR.azul) + tira(3 * K, 4 * K, COR.verde);
        $(raiz, 'f2-conta').textContent = `3/4 = ${3 * K}/${4 * K}: o mesmo pedaço, cortado em ${4 * K} partes`;
      };
      k.addEventListener('input', des); des();
    },
    c3(raiz) {
      const a = $(raiz, 'f3-a'), b = $(raiz, 'f3-b');
      const des = () => {
        const A = +a.value, B = +b.value;
        const g1 = 1 / A, g2 = (1 - g1) / B, s = 1 - g1 - g2;
        $(raiz, 'f3-oa').textContent = `1/${A}`; $(raiz, 'f3-ob').textContent = `1/${B}`;
        [['f3-g1', g1, COR.vermelho, '1ª'], ['f3-g2', g2, COR.amarelo, '2ª'], ['f3-s', s, COR.verde, 'sobra']].forEach(([id, v, c, t]) => { const el = $(raiz, id); el.style.width = (100 * v) + '%'; el.style.background = c; el.textContent = t; });
        const num = (A - 1) * (B - 1), den = A * B, d = mdc(num, den);
        $(raiz, 'f3-conta').textContent = `sobra = ${A - 1}/${A} × ${B - 1}/${B} = ${num / d}/${den / d} (${br(100 * s, 1)}%). Somar 1/${A} + 1/${B} daria errado.`;
      };
      a.addEventListener('input', des); b.addEventListener('input', des); des();
    }
  };

  const filmes = {
    pizza: { montar: p => ({ t: texto(p, '🍕 8 fatias iguais', 50, 26), u: texto(p, '', 50, 52, 'au-medio'), v: texto(p, '', 50, 78, 'au-medio') }), passos: [
      [2200, 'Uma pizza cortada em <b>8 fatias iguais</b>: o denominador é 8.'],
      [2600, 'Você comeu <b>3</b>: o numerador é 3.', a => por(a.u, { html: N('comeu 3/8', 'au-medio au-cor-d') })],
      [2800, 'Sobraram 5 de 8: <b>5/8</b>. Juntos: 3/8 + 5/8 = 8/8 = 1 pizza.', a => por(a.v, { html: N('sobrou 5/8', 'au-medio au-certo-txt') })]] },
    equiv: { montar: p => ({ a: barra(p, '1/2', 6, 24, 44, COR.azul), b: barra(p, '', 6, 46, 0, COR.verde), c: barra(p, '', 6, 68, 0, COR.amarelo), t: texto(p, '', 50, 90, 'au-pequeno') }), passos: [
      [2200, 'Metade de uma tira: <b>1/2</b>.'],
      [2400, 'Corte cada metade em 2: <b>2/4</b>. Mesmo tamanho.', a => largura(a.b, 44, '2/4')],
      [2400, 'Corte de novo: <b>4/8</b>. Ainda a metade.', a => largura(a.c, 44, '4/8')],
      [2800, '× 2 em cima e embaixo não muda o valor.', a => por(a.t, { html: N('1/2 = 2/4 = 4/8', 'au-medio au-certo-txt') })]] },
    sobrou: { montar: p => ({ a: barra(p, '', 6, 30, 0, COR.vermelho), b: barra(p, '', 6, 30, 0, COR.amarelo), t: texto(p, 'salário inteiro', 50, 62, 'au-pequeno'), u: texto(p, '', 50, 84, 'au-medio') }), passos: [
      [2200, 'O salário inteiro.'],
      [2600, 'Aluguel: <b>1/4</b>. Sobraram 3/4.', a => { largura(a.a, 22, '1/4'); }],
      [2800, 'Mercado: 1/3 <b>do que sobrou</b> = 1/3 de 3/4 = <b>1/4</b> do salário.', a => { a.b.style.left = '28%'; largura(a.b, 22, '1/4'); }],
      [3000, 'Sobrou <b>1/2</b> do salário, e não 1 − 1/4 − 1/3.', a => por(a.u, { html: N('sobrou 1/2', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: 'Quanto é 3/8 de 64?', a: ['24', '21', '8', '40'], c: 0, r: ['64 ÷ 8 = 8; × 3.', '<b>24</b>.'] },
    { t: 'Simplifique 18/24.', a: ['3/4', '2/3', '9/12', '6/8'], c: 0, r: ['Divida por 6 (MDC).', '<b>3/4</b>.'] },
    { t: 'Qual fração representa 0,25?', a: ['1/4', '2/5', '25/10', '1/25'], c: 0, r: ['0,25 = 25/100 = <b>1/4</b>.'] },
    { t: 'Qual é maior: 2/3 ou 3/5?', a: ['2/3', '3/5', 'iguais'], c: 0, r: ['2/3 = 10/15 e 3/5 = 9/15.', '<b>2/3</b>.'] },
    { t: '15/4 como número misto:', a: ['3 e 3/4', '4 e 1/4', '3 e 1/4', '1 e 11/4'], c: 0, r: ['15 ÷ 4 = 3, resto 3.', '<b>3 e 3/4</b>.'] },
    { t: '1/5 de uma hora são quantos minutos?', a: ['5', '12', '20', '15'], c: 1, r: ['60 ÷ 5.', '<b>12 min</b>.'] },
    { t: 'Quanto é 3/4 em porcentagem?', a: ['34%', '75%', '43%', '7,5%'], c: 1, r: ['3 ÷ 4 = 0,75.', '<b>75%</b>.'] },
    { t: '2/9 de um número é 10. O número é:', a: ['45', '20', '90', '22'], c: 0, r: ['1/9 = 5; 9/9 = 45.', '<b>45</b>.'] }
  ];
  const enem = [
    { t: 'De um salário de R$ 2 400, 1/3 vai para o aluguel e 1/4 do restante para o mercado. Sobra:', a: ['R$ 1 200', 'R$ 1 000', 'R$ 1 400', 'R$ 600', 'R$ 800'], c: 0, r: ['Aluguel: 800; sobra 1 600.', 'Mercado: 1/4 de 1 600 = 400. Sobra: 1 600 − 400 = <b>R$ 1 200</b>.'], armadilha: 'Calcular 1/4 do salário inteiro (600) em vez do restante.' },
    { t: 'Numa pesquisa com 1 200 pessoas, 3/8 preferem praia e 1/4 preferem montanha. Quantas não escolheram nenhuma das duas?', a: ['450', '300', '750', '600', '400'], c: 0, r: ['Praia: 450. Montanha: 300. Total: 750.', 'Nenhuma: 1 200 − 750 = <b>450</b>.'] },
    { t: 'Um tanque de 60 L está com 3/5 da capacidade. Quantos litros faltam para enchê-lo?', a: ['24', '36', '12', '20', '40'], c: 0, r: ['Está com 36 L; falta 2/5.', '2/5 de 60 = <b>24 L</b>.'] },
    { t: 'Um atleta já correu 2/3 de uma prova de 12 km. Quantos km faltam?', a: ['4', '8', '6', '3', '9'], c: 0, r: ['Falta 1/3 de 12.', '<b>4 km</b>.'] },
    { t: 'Numa turma, 3/5 dos alunos são meninas e há 12 meninos. Quantos alunos tem a turma?', a: ['30', '20', '24', '36', '18'], c: 0, r: ['Meninos = 2/5 = 12 → 1/5 = 6.', 'Turma: 5 × 6 = <b>30</b>.'] },
    { t: 'Uma receita para 6 pessoas pede 3/4 de xícara de açúcar. Para 8 pessoas, quanto açúcar?', a: ['1 xícara', '1 e 1/4 xícara', '3/8 de xícara', '1 e 1/2 xícara', '2/3 de xícara'], c: 0, r: ['Por pessoa: 3/4 ÷ 6 = 1/8 de xícara.', '8 × 1/8 = <b>1 xícara</b>.'] },
    { t: 'Ordene do menor para o maior: 3/4, 2/3, 5/8.', a: ['5/8, 2/3, 3/4', '2/3, 5/8, 3/4', '3/4, 2/3, 5/8', '5/8, 3/4, 2/3', '2/3, 3/4, 5/8'], c: 0, r: ['Denominador 24: 18/24, 16/24, 15/24.', '<b>5/8 &lt; 2/3 &lt; 3/4</b>.'] },
    { t: 'Uma pessoa dorme 1/3 do dia e trabalha 3/8. Quantas horas sobram para o resto?', a: ['7', '8', '9', '17', '5'], c: 0, r: ['Dorme 8 h, trabalha 9 h.', '24 − 17 = <b>7 h</b>.'] }
  ];
  const dificil = [
    { t: 'Gastei 1/3 do que tinha, depois 1/4 do que sobrou, e ainda tenho R$ 60. Quanto eu tinha?', a: ['R$ 120', 'R$ 144', 'R$ 90', 'R$ 240', 'R$ 100'], c: 0, r: ['Depois do 1º gasto sobram 2/3; depois do 2º, 3/4 disso: 2/3 × 3/4 = 1/2.', 'Metade é 60 → tinha <b>R$ 120</b>.'] },
    { t: 'Uma torneira enche um tanque em 6 h. Em 2 h e 30 min, que fração do tanque ela enche?', a: ['5/12', '1/3', '2/5', '5/6', '3/8'], c: 0, r: ['Por hora: 1/6. Em 2,5 h: 2,5/6.', '= 5/12.'] },
    { t: 'Qual fração fica exatamente entre 1/3 e 1/2?', a: ['5/12', '2/5', '1/4', '3/5', '2/7'], c: 0, r: ['Média: (1/3 + 1/2) ÷ 2 = (5/6) ÷ 2.', '= <b>5/12</b>.'] },
    { t: 'Numa eleição, o candidato A teve 2/5 dos votos, B teve 1/3 e o resto foi de C, com 1 200 votos. Quantos votos houve?', a: ['4 500', '3 600', '1 800', '6 000', '3 000'], c: 0, r: ['A + B = 2/5 + 1/3 = 11/15. C = 4/15 = 1 200.', '1/15 = 300 → total <b>4 500</b>.'] },
    { t: 'Aumentando o numerador e o denominador de 3/5 em 1 unidade, a fração:', a: ['aumenta', 'diminui', 'fica igual', 'dobra', 'vira 1'], c: 0, r: ['4/6 = 2/3 ≈ 0,667 &gt; 3/5 = 0,6.', 'Para frações próprias, somar o mesmo nos dois termos a aproxima de 1: <b>aumenta</b>.'] },
    { t: 'Um livro tem 240 páginas. No 1º dia li 1/4; no 2º, 1/3 do que faltava. Quantas páginas faltam?', a: ['120', '100', '140', '80', '60'], c: 0, r: ['1º dia: 60; faltam 180.', '2º dia: 1/3 de 180 = 60; faltam <b>120</b>.'] }
  ];

  cursoMM.definir('fracoes', {
    rotulo: 'Matemática · Módulo 1 · Curso completo', titulo: 'Frações', icone: '🍕',
    abre: 'O que uma fração quer dizer, as três leituras, equivalência, simplificação e comparação, e os problemas de "fração do resto" que o ENEM adora.',
    caps: [['c1', '🍕', 'O que uma fração quer dizer', 14], ['c2', '🟰', 'Equivalência, simplificar e comparar', 15], ['c3', '🧾', 'Frações no dia a dia e "do resto"', 15]],
    paginas, sims, filmes, basico, enem, dificil, reais: [],
    final: [basico[0], basico[3], enem[0], enem[4], enem[6], dificil[0], dificil[3], dificil[5]],
    revisao: { centro: 'FRAÇÕES', mapa: [['Denominador', 'em quantas partes'], ['Numerador', 'quantas partes pego'], ['Divisão', '3/4 = 3 ÷ 4'], ['Equivalentes', '× o mesmo em cima e embaixo'], ['Comparar', 'iguale os denominadores'], ['Do resto', 'muda o todo']],
      resumo: [['a/b de uma quantidade', '÷ b, × a'], ['Achar o todo', 'acha 1/b e multiplica por b'], ['Simplificar', 'divide os dois pelo MDC'], ['Comparar', 'mesmo denominador ou decimal'], ['Imprópria → misto', 'divide: quociente inteiros, resto em cima'], ['Fração do que sobrou', 'multiplica as frações que sobram'], ['Em porcentagem', 'divide e × 100']],
      armadilhas: ['Somar frações de "todos" diferentes (do salário e do resto).', 'Achar que 1/5 é maior que 1/3 porque 5 &gt; 3.', 'Cortar o inteiro em partes desiguais.', 'Responder o que foi gasto quando a pergunta é o que sobrou.'] }
  });
})();
