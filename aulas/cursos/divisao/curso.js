// Curso de Divisão (Matemática · Módulo 1). Conteúdo próprio do M&M Estudos.
(() => {
  const { por, N, COR, barra, largura, grade, pinta, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Repartir e caber: as duas perguntas da divisão</h1>
      <p class="au-abre">"Quanto fica para cada um?" e "quantas vezes cabe?" são as duas ideias da divisão. E o resto conta uma história que o ENEM adora.</p></header>
      <section class="cr-sim" aria-label="Distribuir em grupos"><h3>Distribua os itens em grupos iguais</h3>
        <div class="au-controle"><label for="d1-n">Itens</label><input id="d1-n" type="range" min="1" max="60" value="38"><output id="d1-on">38</output></div>
        <div class="au-controle"><label for="d1-g">Grupos</label><input id="d1-g" type="range" min="1" max="9" value="5"><output id="d1-og">5</output></div>
        <div id="d1-grupos" aria-hidden="true" style="display:flex;flex-wrap:wrap;gap:8px"></div>
        <p class="au-formula" id="d1-conta"></p></section>
      <section class="au-bloco"><h2>Repartir e medir</h2>
        <div class="au-filme" data-filme="repartir" aria-label="Animação: 12 bolinhas repartidas em 3 grupos"></div>
        <ul class="au-pegadinhas"><li><b>Repartir em partes iguais:</b> 12 balas para 3 crianças → 4 para cada.</li><li><b>Quantas vezes cabe (medir):</b> quantos pacotes de 4 balas eu faço com 12? → 3 pacotes.</li></ul>
        <p>Nomes: em 38 ÷ 5, 38 é o <b>dividendo</b>, 5 o <b>divisor</b>, 7 o <b>quociente</b> e 3 o <b>resto</b>.</p></section>
      <section class="au-bloco"><h2>A relação fundamental</h2>
        <p class="au-formula">dividendo = divisor × quociente + resto &nbsp;(resto &lt; divisor)</p>
        <p>38 = 5 × 7 + 3. O resto é sempre <b>menor que o divisor</b> (se fosse maior, caberia mais um). Quando o resto é zero, a divisão é <b>exata</b> e dizemos que 5 é divisor de 35.</p>
        <h3>O resto muda a resposta</h3>
        <div class="au-filme" data-filme="resto" aria-label="Animação: 38 pessoas em vans de 5 lugares"></div>
        <p>38 pessoas em vans de 5 lugares: 38 ÷ 5 = 7 com resto 3. São precisas <b>8 vans</b> (ninguém fica para trás). Mas com R$ 38 e figurinhas de R$ 5, compra-se só <b>7</b>. Leia o que a pergunta quer: arredondar para cima, para baixo, ou usar o resto.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> repartir ou caber; dividendo = divisor × quociente + resto; o contexto decide o que fazer com o resto.</p></section>
      ${P(perg('Quantos ônibus de 45 lugares para levar 200 alunos?', ['4', '5', '4,4', '6'], 1, '200 ÷ 45 = 4 com resto 20: precisa de mais um ônibus, 5.') + perg('Numa divisão, o divisor é 7, o quociente 12 e o resto 5. O dividendo é:', ['84', '89', '79', '24'], 1, '7 × 12 + 5 = 89.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>A conta de dividir e os decimais</h1>
      <p class="au-abre">O algoritmo da chave, passo a passo, e o que fazer quando o resto não é zero: continuar com vírgula, ou dividir decimais por decimais.</p></header>
      <section class="cr-sim" aria-label="Divisão passo a passo"><h3>Veja cada passo da conta de dividir</h3>
        <div class="cr-campos"><label>Dividendo<input id="d2-a" type="number" inputmode="numeric" value="7452"></label><label>Divisor<input id="d2-b" type="number" inputmode="numeric" value="6"></label></div>
        <div class="au-rolar"><table class="au-tabela" id="d2-tab"></table></div><div class="au-recado" id="d2-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>O método da chave</h2>
        <div class="au-filme" data-filme="chave" aria-label="Animação: 7 452 dividido por 6"></div>
        <ol class="au-passos"><li>Pegue a menor parte do dividendo, da esquerda, que seja maior ou igual ao divisor.</li><li>Quantas vezes o divisor cabe? Escreva no quociente e subtraia.</li><li>"Baixe" o próximo algarismo e repita até acabar.</li></ol>
        <p>7 452 ÷ 6: 7 ÷ 6 = 1 (sobra 1) → 14 ÷ 6 = 2 (sobra 2) → 25 ÷ 6 = 4 (sobra 1) → 12 ÷ 6 = 2. Quociente: <b>1 242</b>.</p></section>
      <section class="au-bloco"><h2>Continuando com vírgula e dividindo decimais</h2>
        <p>Se sobra resto, ponha a vírgula no quociente e acrescente zeros: 7 ÷ 4 = 1,75 (7,00 ÷ 4).</p>
        <p>Para dividir por um decimal, <b>multiplique os dois números pelo mesmo 10, 100, 1 000</b> até o divisor ficar inteiro: 12 ÷ 0,4 = 120 ÷ 4 = 30. Dividir por um número menor que 1 <b>aumenta</b> o resultado (cabe mais vezes).</p>
        <p>Dividir por 10, 100, 1 000: vírgula para a <b>esquerda</b> (35,2 ÷ 100 = 0,352).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> chave da esquerda para a direita; resto vira decimal com zeros; divisor decimal se resolve multiplicando os dois por 10.</p></section>
      ${P(perg('Quanto é 9 ÷ 0,3?', ['3', '30', '0,3', '2,7'], 1, '90 ÷ 3 = 30. Dividir por número menor que 1 aumenta.') + perg('Quanto é 846 ÷ 6?', ['141', '140', '146', '131'], 0, '8 ÷ 6 = 1 (sobra 2); 24 ÷ 6 = 4; 6 ÷ 6 = 1 → 141.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Divisão de cabeça, sinais, zero e média</h1>
      <p class="au-abre">Atalhos de divisão, a regra de sinais, por que não se divide por zero, e a divisão mais cobrada no ENEM: a média.</p></header>
      <section class="cr-sim" aria-label="Média de valores"><h3>Calcule uma média como divisão</h3>
        <div class="cr-campos"><label>Notas (separe por espaço)<input id="d3-v" type="text" value="6 8 7,5 9 4,5"></label></div>
        <p class="au-formula" id="d3-conta"></p><div class="au-recado" id="d3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Atalhos de cabeça</h2>
        <div class="au-filme" data-filme="simplifica" aria-label="Animação: 840 dividido por 24 simplificando"></div>
        <ul class="au-pegadinhas"><li><b>Simplificar antes:</b> divida os dois pelo mesmo número. 840 ÷ 24 = 420 ÷ 12 = 70 ÷ 2 = 35.</li><li><b>÷ 5</b> = × 2 ÷ 10: 340 ÷ 5 = 680 ÷ 10 = 68.</li>
          <li><b>÷ 25</b> = × 4 ÷ 100: 900 ÷ 25 = 3 600 ÷ 100 = 36.</li><li><b>Por partes:</b> 276 ÷ 4 = 200 ÷ 4 + 76 ÷ 4 = 50 + 19 = 69.</li></ul></section>
      <section class="au-bloco"><h2>Sinais e o zero</h2>
        <p>Mesma regra da multiplicação: sinais iguais → positivo; diferentes → negativo. (−20) ÷ (−4) = 5; 20 ÷ (−4) = −5.</p>
        <p><b>0 ÷ 5 = 0</b> (nada repartido entre 5). <b>5 ÷ 0 não existe</b>: não há número que multiplicado por 0 dê 5.</p>
        <h3>Média aritmética</h3><p>Média = <b>soma dos valores ÷ quantidade de valores</b>. Notas 6, 8, 7,5, 9 e 4,5: soma 35, cinco notas → média 7. É a divisão que mais aparece em gráficos e tabelas do ENEM.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> simplifique antes de dividir; sinais como na multiplicação; nunca por zero; média = soma ÷ quantidade.</p></section>
      ${P(perg('Quanto é 720 ÷ 45?', ['16', '15', '18', '14'], 0, 'Simplifique: 144 ÷ 9 = 16.') + perg('As idades 14, 16, 15 e 19 têm média:', ['15', '16', '64', '17'], 1, '(14 + 16 + 15 + 19) ÷ 4 = 64 ÷ 4 = 16.'))}`
  };

  const sims = {
    c1(raiz) {
      const n = $(raiz, 'd1-n'), g = $(raiz, 'd1-g');
      const des = () => {
        const Nn = +n.value, G = +g.value, q = Math.floor(Nn / G), r = Nn % G;
        $(raiz, 'd1-on').textContent = Nn; $(raiz, 'd1-og').textContent = G;
        const bola = c => `<i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${c};margin:1px"></i>`;
        $(raiz, 'd1-grupos').innerHTML = Array.from({ length: G }, () => `<div style="border:1px dashed var(--borda);border-radius:10px;padding:6px;max-width:90px">${bola(COR.azul).repeat(q)}</div>`).join('') + (r ? `<div style="padding:6px">sobra: ${bola(COR.vermelho).repeat(r)}</div>` : '');
        $(raiz, 'd1-conta').textContent = `${Nn} ÷ ${G} = ${q}, resto ${r}  ·  ${G} × ${q} + ${r} = ${Nn}`;
      };
      n.addEventListener('input', des); g.addEventListener('input', des); des();
    },
    c2(raiz) {
      const a = $(raiz, 'd2-a'), b = $(raiz, 'd2-b');
      const des = () => {
        const A = Math.floor(+a.value || 0), B = Math.floor(+b.value || 0);
        if (B <= 0) { $(raiz, 'd2-tab').innerHTML = ''; $(raiz, 'd2-recado').textContent = 'Não existe divisão por zero.'; return; }
        const dig = String(A).split(''); let resto = 0, quoc = '', linhas = [];
        dig.forEach(d => { const parte = resto * 10 + +d, q = Math.floor(parte / B); resto = parte - q * B; quoc += q; linhas.push(`<tr><td>${parte}</td><td>${parte} ÷ ${B} = ${q}</td><td>sobra ${resto}</td></tr>`); });
        $(raiz, 'd2-tab').innerHTML = '<tr><th>Parte</th><th>Cabe</th><th>Resto</th></tr>' + linhas.join('');
        $(raiz, 'd2-recado').textContent = `${br(A, 0)} ÷ ${B} = ${br(Math.floor(A / B), 0)}${resto ? `, resto ${resto} (ou ${br(A / B, 4)} com vírgula)` : ' (exata)'}`;
      };
      a.addEventListener('input', des); b.addEventListener('input', des); des();
    },
    c3(raiz) {
      const v = $(raiz, 'd3-v');
      const des = () => {
        const nums = v.value.split(/\s+/).map(x => parseFloat(x.replace(',', '.'))).filter(x => !isNaN(x));
        if (!nums.length) { $(raiz, 'd3-conta').textContent = ''; return; }
        const s = nums.reduce((a, b) => a + b, 0);
        $(raiz, 'd3-conta').textContent = `(${nums.map(x => br(x, 2)).join(' + ')}) ÷ ${nums.length} = ${br(s, 2)} ÷ ${nums.length} = ${br(s / nums.length, 2)}`;
        $(raiz, 'd3-recado').textContent = `A média ${br(s / nums.length, 2)} é o valor que todos teriam se o total fosse repartido igualmente.`;
      };
      v.addEventListener('input', des); des();
    }
  };

  const filmes = {
    repartir: { montar: p => ({ g: grade(p, 30, 50, 16, 4), t: texto(p, '12 ÷ 3', 72, 50) }), passos: [
      [2200, '12 bolinhas para repartir entre 3.', a => pinta(a.g, k => k < 12, 'au-on2', 20)],
      [2600, 'Uma linha para cada um: 4 bolinhas por linha.', a => pinta(a.g, k => k < 4, 'au-on', 60)],
      [2800, '<b>12 ÷ 3 = 4</b>. E também: o 3 "cabe" 4 vezes no 12.', a => { pinta(a.g, k => k < 12, 'au-on', 30); por(a.t, { html: N('12 ÷ 3 = 4', 'au-medio au-certo-txt') }); }]] },
    resto: { montar: p => ({ t: texto(p, '38 pessoas · vans de 5', 50, 24), u: texto(p, '', 50, 50, 'au-medio'), v: texto(p, '', 50, 78, 'au-medio') }), passos: [
      [2200, '38 pessoas, vans de 5 lugares.'],
      [2600, '38 ÷ 5 = 7, com resto <b>3</b>: sobram 3 pessoas.', a => por(a.u, { html: N('38 = 5 × 7 + 3', 'au-medio') })],
      [3000, 'Essas 3 precisam de mais uma van: <b>8 vans</b>.', a => por(a.v, { html: N('resposta: 8', 'au-medio au-certo-txt') })]] },
    chave: { montar: p => ({ t: texto(p, '7 452 ÷ 6', 50, 16), u: texto(p, '', 50, 40, 'au-medio'), v: texto(p, '', 50, 62, 'au-medio'), w: texto(p, '', 50, 86, 'au-medio') }), passos: [
      [2200, 'Da esquerda para a direita.'],
      [2400, '7 ÷ 6 = 1, sobra 1. Baixa o 4: 14.', a => por(a.u, { html: N('7 → 1, sobra 1', 'au-medio') })],
      [2400, '14 ÷ 6 = 2, sobra 2. Baixa o 5: 25. 25 ÷ 6 = 4, sobra 1.', a => por(a.v, { html: N('14 → 2 · 25 → 4', 'au-medio') })],
      [2800, 'Baixa o 2: 12 ÷ 6 = 2. Quociente <b>1 242</b>.', a => por(a.w, { html: N('= 1 242', 'au-medio au-certo-txt') })]] },
    simplifica: { montar: p => ({ t: texto(p, '840 ÷ 24', 50, 26), u: texto(p, '', 50, 52, 'au-medio'), v: texto(p, '', 50, 78, 'au-medio') }), passos: [
      [2200, 'Divida os dois pelo mesmo número.'],
      [2600, '÷ 2: 420 ÷ 12. ÷ 6: 70 ÷ 2.', a => por(a.u, { html: N('= 420 ÷ 12 = 70 ÷ 2', 'au-medio au-cor-d') })],
      [2800, '= <b>35</b>.', a => por(a.v, { html: N('= 35', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: 'Quanto é 96 ÷ 8?', a: ['11', '12', '13', '14'], c: 1, r: ['8 × 12 = 96.', '<b>12</b>.'] },
    { t: 'Qual o resto de 100 ÷ 7?', a: ['1', '2', '3', '0'], c: 1, r: ['7 × 14 = 98.', 'Resto 100 − 98 = <b>2</b>.'] },
    { t: 'Quanto é 7 ÷ 4?', a: ['1,75', '1,5', '1,3', '0,57'], c: 0, r: ['7,00 ÷ 4.', '<b>1,75</b>.'] },
    { t: 'Quanto é 15 ÷ 0,5?', a: ['7,5', '30', '3', '0,3'], c: 1, r: ['150 ÷ 5.', '<b>30</b>.'] },
    { t: 'Quanto é (−36) ÷ 9?', a: ['4', '−4', '27', '−27'], c: 1, r: ['Sinais diferentes: negativo.', '<b>−4</b>.'] },
    { t: 'Quanto é 0 ÷ 8?', a: ['0', '8', 'não existe', '1'], c: 0, r: ['Nada repartido entre 8: <b>0</b>.'] },
    { t: 'R$ 1 250 divididos igualmente entre 5 pessoas dão:', a: ['R$ 250', 'R$ 225', 'R$ 2 500', 'R$ 205'], c: 0, r: ['1 250 ÷ 5.', '<b>R$ 250</b>.'] },
    { t: 'A média de 12, 15, 18 e 15 é:', a: ['15', '60', '14', '16'], c: 0, r: ['Soma 60 ÷ 4.', '<b>15</b>.'] }
  ];
  const enem = [
    { t: 'Uma escola vai levar 287 alunos em ônibus de 42 lugares. Quantos ônibus são necessários?', a: ['6', '7', '8', '6,8', '5'], c: 1, r: ['287 ÷ 42 = 6 com resto 35.', 'Os 35 que sobram precisam de mais um: <b>7 ônibus</b>.'], armadilha: 'Responder 6 e deixar 35 alunos para trás.' },
    { t: 'Uma conta de R$ 348,60 será dividida igualmente entre 6 amigos. Cada um paga:', a: ['R$ 58,10', 'R$ 58,60', 'R$ 57,10', 'R$ 68,10', 'R$ 48,10'], c: 0, r: ['348,60 ÷ 6.', '<b>R$ 58,10</b>.'] },
    { t: 'Com R$ 50 e cadernos de R$ 7, quantos cadernos dá para comprar?', a: ['7', '8', '7,1', '6', '43'], c: 0, r: ['50 ÷ 7 = 7, resto 1.', 'O resto não compra mais um: <b>7 cadernos</b>.'] },
    { t: 'Um carro rodou 432 km com 36 litros. Seu consumo foi de:', a: ['12 km/L', '11 km/L', '13 km/L', '0,08 km/L', '15 km/L'], c: 0, r: ['432 ÷ 36.', '<b>12 km/L</b>.'] },
    { t: 'Nas cinco primeiras provas, um aluno tirou 6,0; 7,5; 5,0; 8,5 e 8,0. Sua média foi:', a: ['7,0', '6,5', '7,5', '35', '6,0'], c: 0, r: ['Soma: 35.', '35 ÷ 5 = <b>7,0</b>.'] },
    { t: 'Um rolo de 50 m de fita será cortado em pedaços de 0,8 m. Quantos pedaços inteiros saem?', a: ['62', '63', '40', '625', '60'], c: 0, r: ['50 ÷ 0,8 = 500 ÷ 8 = 62,5.', '<b>62 pedaços</b> inteiros (sobra 0,4 m).'] },
    { t: 'Uma torneira despeja 12 litros por minuto. Em quantos minutos enche uma caixa de 1 500 L?', a: ['125', '120', '150', '12,5', '18 000'], c: 0, r: ['1 500 ÷ 12.', '<b>125 minutos</b>.'] },
    { t: 'Numa turma, a média de 30 alunos foi 6,2. Qual foi a soma das notas?', a: ['186', '36,2', '4,8', '180', '196'], c: 0, r: ['Média = soma ÷ quantidade → soma = média × quantidade.', '6,2 × 30 = <b>186</b>.'] }
  ];
  const dificil = [
    { t: 'Numa divisão exata, o dividendo é 1 250 e o quociente é o dobro do divisor. O divisor é:', a: ['25', '50', '125', '625', '10'], c: 0, r: ['divisor × quociente = dividendo → d × 2d = 1 250 → d² = 625.', 'd = <b>25</b> (e o quociente, 50).'] },
    { t: 'O maior número que deixa resto 5 ao dividir 77 é:', a: ['72', '36', '24', '12', '8'], c: 0, r: ['77 − 5 = 72 deve ser múltiplo do divisor, e o divisor tem que ser maior que 5.', 'O maior divisor de 72 que funciona é o próprio <b>72</b> (77 = 72 × 1 + 5).'] },
    { t: 'A média de 5 números é 8. Retirando um deles, a média passa a 7. O número retirado é:', a: ['12', '8', '1', '15', '10'], c: 0, r: ['Soma dos 5: 40. Soma dos 4 restantes: 28.', 'Retirado: 40 − 28 = <b>12</b>.'] },
    { t: 'Hoje é sábado. Que dia da semana será daqui a 100 dias?', a: ['segunda-feira', 'domingo', 'sábado', 'terça-feira', 'sexta-feira'], c: 0, r: ['100 ÷ 7 = 14 semanas e resto 2.', 'Sábado + 2 dias = <b>segunda-feira</b>.'] },
    { t: 'Dividindo um número por 6, o resto é 4. Qual o resto da divisão do dobro desse número por 6?', a: ['2', '4', '8', '0', '1'], c: 0, r: ['n = 6q + 4 → 2n = 12q + 8 = 6(2q + 1) + 2.', 'Resto <b>2</b>.'] },
    { t: 'Uma turma de 25 alunos teve média 6. Outra, de 15 alunos, média 8. A média das duas juntas é:', a: ['6,75', '7', '7,25', '6,5', '14'], c: 0, r: ['Somas: 25 × 6 = 150 e 15 × 8 = 120. Total 270 em 40 alunos.', '270 ÷ 40 = <b>6,75</b>.'], armadilha: 'Fazer (6 + 8) ÷ 2 = 7: as turmas têm tamanhos diferentes.' }
  ];

  cursoMM.definir('divisao', {
    rotulo: 'Matemática · Módulo 1 · Curso completo', titulo: 'Divisão', icone: '➗',
    abre: 'Repartir e caber, o resto e o que fazer com ele, a conta de chave, decimais, atalhos de cabeça, sinais, zero e a média, com simulações e problemas no estilo do ENEM.',
    caps: [['c1', '🍬', 'Repartir, caber e o resto', 14], ['c2', '🧮', 'A conta de chave e os decimais', 15], ['c3', '🧠', 'Atalhos, sinais, zero e média', 14]],
    paginas, sims, filmes, basico, enem, dificil, reais: [],
    final: [basico[1], basico[3], enem[0], enem[2], enem[7], dificil[2], dificil[3], dificil[5]],
    revisao: { centro: 'DIVISÃO', mapa: [['Repartir', 'quanto para cada um'], ['Caber', 'quantas vezes cabe'], ['Resto', 'menor que o divisor'], ['Chave', 'da esquerda p/ direita'], ['Decimais', '× 10 nos dois'], ['Média', 'soma ÷ quantidade']],
      resumo: [['Relação', 'dividendo = divisor × quociente + resto'], ['Precisa de todos', 'arredonda para cima (ônibus, caixas)'], ['Só o que dá', 'arredonda para baixo (compras)'], ['Divisor decimal', 'multiplica os dois por 10, 100…'], ['÷ 10, 100', 'vírgula para a esquerda'], ['Sinais', 'iguais +, diferentes −'], ['÷ 0', 'não existe'], ['Média', 'soma ÷ quantidade; soma = média × quantidade']],
      armadilhas: ['Ignorar o resto quando todos precisam caber.', 'Arredondar para cima quando o resto não compra mais nada.', 'Achar que dividir por 0,5 diminui o número.', 'Fazer média das médias de grupos de tamanhos diferentes.'] }
  });
})();
