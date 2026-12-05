// Curso de Subtração (Matemática · Módulo 1). Conteúdo próprio do M&M Estudos.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Três jeitos de pensar a subtração</h1>
      <p class="au-abre">Tirar, comparar e completar: são três perguntas diferentes que a mesma conta responde. Reconhecer qual delas o problema faz é metade da questão.</p></header>
      <section class="cr-sim" aria-label="Diferença entre dois números"><h3>Compare dois valores na reta</h3>
        <div class="au-controle"><label for="b1-a">Maior</label><input id="b1-a" type="range" min="10" max="200" value="150"><output id="b1-oa">150</output></div>
        <div class="au-controle"><label for="b1-b">Menor</label><input id="b1-b" type="range" min="0" max="200" value="85"><output id="b1-ob">85</output></div>
        <div class="au-partes" role="img"><i id="b1-pb"></i><i id="b1-pd"></i></div>
        <p class="au-formula" id="b1-conta"></p><div class="au-recado" id="b1-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Tirar, comparar, completar</h2>
        <div class="au-filme" data-filme="tres" aria-label="Animação: as três ideias da subtração"></div>
        <ul class="au-pegadinhas"><li><b>Tirar:</b> tinha 150, gastou 85, sobrou quanto? 150 − 85 = 65.</li>
          <li><b>Comparar:</b> João tem 150, Ana tem 85. Quanto a mais João tem? A diferença: 65.</li>
          <li><b>Completar:</b> tenho 85, preciso de 150. Quanto falta? 65.</li></ul>
        <p>Nos três casos a conta é a mesma. Os nomes: em 150 − 85 = 65, 150 é o <b>minuendo</b>, 85 o <b>subtraendo</b> e 65 a <b>diferença</b> (ou resto).</p></section>
      <section class="au-bloco"><h2>Subtração é a operação inversa da soma</h2><p>Se 150 − 85 = 65, então 65 + 85 = 150. Use isso para <b>conferir</b> qualquer subtração: some a diferença com o subtraendo e veja se volta ao minuendo.</p>
        <p>Diferente da soma, a subtração <b>não é comutativa</b> (10 − 3 ≠ 3 − 10) nem associativa ((10 − 3) − 2 ≠ 10 − (3 − 2)). A ordem importa.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> "quanto sobra", "quanto a mais" e "quanto falta" são subtrações. Confira somando de volta.</p></section>
      ${P(perg('Uma camiseta custa R$ 59 e uma bermuda, R$ 87. Quanto a bermuda custa a mais?', ['R$ 28', 'R$ 32', 'R$ 146', 'R$ 38'], 0, 'Comparar: 87 − 59 = 28.') + perg('Se 300 − x = 128, quanto vale x?', ['428', '172', '182', '228'], 1, 'Inversa: x = 300 − 128 = 172. Confira: 172 + 128 = 300.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>A conta armada e o "empresta um"</h1>
      <p class="au-abre">Quando o algarismo de cima é menor, a conta pede uma troca: uma dezena vira dez unidades. Entender a troca evita o erro mais comum, que é subtrair "ao contrário".</p></header>
      <section class="cr-sim" aria-label="Subtração armada"><h3>Arme e veja as trocas</h3>
        <div class="cr-campos"><label>De cima<input id="b2-a" type="number" inputmode="numeric" value="5003"></label><label>De baixo<input id="b2-b" type="number" inputmode="numeric" value="1768"></label></div>
        <div class="au-rolar"><table class="au-tabela" id="b2-tab"></table></div><div class="au-recado" id="b2-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Por que "pedir emprestado" funciona</h2>
        <div class="au-filme" data-filme="empresta" aria-label="Animação: 52 menos 17 com troca de uma dezena"></div>
        <p>Em 52 − 17, não dá para tirar 7 de 2. Desmanche uma das 5 dezenas: sobram 4 dezenas e as unidades viram 12. Agora 12 − 7 = 5 e 4 − 1 = 3: <b>35</b>.</p>
        <p><b>O erro clássico</b> é fazer 7 − 2 = 5 "porque é o maior menos o menor" e responder 45. Em cada coluna, é sempre o de cima menos o de baixo.</p></section>
      <section class="au-bloco"><h2>Zeros no meio e decimais</h2><p>Com zeros, a troca atravessa várias colunas: em 5 003 − 1 768, desmanche 1 milhar em 10 centenas, uma centena em 10 dezenas e uma dezena em 10 unidades. Resultado: 3 235.</p>
        <p>Atalho para zeros: 5 003 − 1 768 = (5 003 − 3) − (1 768 − 3) = 5 000 − 1 765 = <b>3 235</b>. Tirar o mesmo número dos dois não muda a diferença.</p>
        <p>Com decimais: vírgula embaixo de vírgula e complete com zeros. 20 − 7,35 = 20,00 − 7,35 = 12,65 (é o troco de uma nota de 20).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> em cada coluna, de cima menos de baixo; se não der, troque uma unidade da posição à esquerda.</p></section>
      ${P(perg('Quanto é 702 − 358?', ['344', '456', '354', '446'], 0, 'Troca atravessando o zero: 702 − 358 = 344. Confira: 344 + 358 = 702.') + perg('Pagou com R$ 50 uma conta de R$ 32,75. Troco:', ['R$ 17,25', 'R$ 18,25', 'R$ 27,35', 'R$ 17,35'], 0, '50,00 − 32,75 = 17,25.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Subtração de cabeça, negativos e variação</h1>
      <p class="au-abre">Estratégias para subtrair sem papel, o que acontece quando o resultado fica abaixo de zero, e a subtração que o ENEM mais cobra: a variação entre dois valores.</p></header>
      <section class="cr-sim" aria-label="Termômetro"><h3>Variação de temperatura</h3>
        <div class="au-controle"><label for="b3-i">De manhã</label><input id="b3-i" type="range" min="-10" max="35" value="-3"><output id="b3-oi">−3 °C</output></div>
        <div class="au-controle"><label for="b3-f">À tarde</label><input id="b3-f" type="range" min="-10" max="35" value="12"><output id="b3-of">12 °C</output></div>
        <p class="au-formula" id="b3-conta"></p><div class="au-recado" id="b3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Três estratégias de cálculo mental</h2>
        <div class="au-filme" data-filme="pulo" aria-label="Animação: 83 menos 47 completando"></div>
        <ol><li><b>Completar (contar para a frente):</b> 83 − 47: de 47 até 50 são 3, de 50 até 83 são 33 → 36.</li>
          <li><b>Compensação:</b> 83 − 47 = 86 − 50 = 36 (somar o mesmo nos dois mantém a diferença).</li>
          <li><b>Por partes:</b> 83 − 47 = 83 − 40 − 7 = 43 − 7 = 36.</li></ol></section>
      <section class="au-bloco"><h2>Quando o resultado é negativo</h2><p>3 − 8 = −5: faltam 5 para chegar a zero. Na reta numérica, subtrair é andar para a esquerda. Temperaturas, saldo bancário e altitudes abaixo do mar usam negativos.</p>
        <p><b>Variação</b> = valor final − valor inicial. De −3 °C para 12 °C, a variação é 12 − (−3) = 12 + 3 = <b>15 °C</b>. Subtrair um negativo é somar. Variação positiva: subiu; negativa: caiu.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> complete contando para a frente, compense somando o mesmo nos dois, e lembre que variação é final menos inicial (e menos com menos dá mais).</p></section>
      ${P(perg('A temperatura foi de −5 °C para 7 °C. A variação foi de:', ['2 °C', '12 °C', '−12 °C', '−2 °C'], 1, '7 − (−5) = 7 + 5 = 12 °C.') + perg('Quanto é 1 000 − 386?', ['614', '724', '624', '714'], 0, 'Compensação: 999 − 385 = 614.'))}`
  };

  const sims = {
    c1(raiz) {
      const a = $(raiz, 'b1-a'), b = $(raiz, 'b1-b');
      const des = () => {
        let A = +a.value, B = +b.value; if (B > A) { B = A; b.value = A; }
        $(raiz, 'b1-oa').textContent = A; $(raiz, 'b1-ob').textContent = B;
        $(raiz, 'b1-pb').style.width = (100 * B / A) + '%'; $(raiz, 'b1-pd').style.width = (100 * (A - B) / A) + '%';
        $(raiz, 'b1-pb').textContent = B; $(raiz, 'b1-pd').textContent = A - B; $(raiz, 'b1-pd').style.background = COR.verde;
        $(raiz, 'b1-conta').textContent = `${A} − ${B} = ${A - B}  ·  confere: ${A - B} + ${B} = ${A}`;
        $(raiz, 'b1-recado').textContent = `A parte verde é a diferença: o que sobra, o que um tem a mais, ou o que falta para ${B} chegar a ${A}.`;
      };
      a.addEventListener('input', des); b.addEventListener('input', des); des();
    },
    c2(raiz) {
      const a = $(raiz, 'b2-a'), b = $(raiz, 'b2-b');
      const des = () => {
        const A = Math.floor(+a.value || 0), B = Math.floor(+b.value || 0);
        if (B > A) { $(raiz, 'b2-tab').innerHTML = ''; $(raiz, 'b2-recado').textContent = 'O de cima precisa ser maior (senão o resultado é negativo, assunto do capítulo 3).'; return; }
        const da = String(A).split('').reverse().map(Number), db = String(B).split('').reverse().map(Number), linhas = [];
        const nomes = ['unidades', 'dezenas', 'centenas', 'milhares', 'dezenas de milhar'];
        let pega = 0;
        for (let k = 0; k < da.length; k++) {
          let x = da[k] - pega, y = db[k] || 0, troca = '';
          if (x < y) { x += 10; pega = 1; troca = 'troca 1 da coluna da esquerda'; } else pega = 0;
          linhas.push(`<tr><td>${nomes[k] || ''}</td><td>${x} − ${y} = ${x - y}</td><td>${troca}</td></tr>`);
        }
        $(raiz, 'b2-tab').innerHTML = '<tr><th>Coluna</th><th>Conta</th><th>Troca</th></tr>' + linhas.join('');
        $(raiz, 'b2-recado').textContent = `${br(A, 0)} − ${br(B, 0)} = ${br(A - B, 0)}. Confere: ${br(A - B, 0)} + ${br(B, 0)} = ${br(A, 0)}.`;
      };
      a.addEventListener('input', des); b.addEventListener('input', des); des();
    },
    c3(raiz) {
      const i = $(raiz, 'b3-i'), f = $(raiz, 'b3-f');
      const s = n => (n < 0 ? '−' + Math.abs(n) : n);
      const des = () => {
        const I = +i.value, F = +f.value, v = F - I;
        $(raiz, 'b3-oi').textContent = s(I) + ' °C'; $(raiz, 'b3-of').textContent = s(F) + ' °C';
        $(raiz, 'b3-conta').textContent = `variação = ${s(F)} − (${s(I)}) = ${s(v)} °C`;
        $(raiz, 'b3-recado').textContent = v > 0 ? `Subiu ${v} °C.` : v < 0 ? `Caiu ${-v} °C.` : 'Não mudou.';
      };
      i.addEventListener('input', des); f.addEventListener('input', des); des();
    }
  };

  const filmes = {
    tres: { montar: p => ({ a: barra(p, '150', 6, 26, 75, COR.azul), b: barra(p, '', 6, 50, 0, COR.amarelo), t: texto(p, '', 50, 80, 'au-medio') }), passos: [
      [2200, 'Tinha <b>150</b>.'],
      [2600, 'Tirou <b>85</b>.', a => largura(a.b, 42.5, '85')],
      [2800, 'Sobrou, tem a mais ou falta: <b>65</b>. A mesma conta para as três perguntas.', a => por(a.t, { html: N('150 − 85 = 65', 'au-medio au-certo-txt') })]] },
    empresta: { montar: p => ({ t: texto(p, '52 − 17', 50, 22), u: texto(p, '', 50, 48, 'au-medio'), v: texto(p, '', 50, 76, 'au-medio') }), passos: [
      [2200, 'Não dá para tirar 7 de 2.'],
      [2800, 'Desmanche 1 dezena: ficam <b>4 dezenas</b> e <b>12 unidades</b>.', a => por(a.u, { html: N('52 = 40 + 12', 'au-medio au-cor-d') })],
      [3000, '12 − 7 = 5 e 4 − 1 = 3: <b>35</b>. Confere: 35 + 17 = 52.', a => por(a.v, { html: N('= 35', 'au-medio au-certo-txt') })]] },
    pulo: { montar: p => ({ t: texto(p, '83 − 47', 50, 22), u: texto(p, '', 50, 48, 'au-medio'), v: texto(p, '', 50, 76, 'au-medio') }), passos: [
      [2200, 'Conte de 47 até 83.'],
      [2600, 'De 47 a 50: <b>3</b>. De 50 a 83: <b>33</b>.', a => por(a.u, { html: N('3 + 33', 'au-medio') })],
      [2800, 'Faltam <b>36</b>: é a diferença.', a => por(a.v, { html: N('83 − 47 = 36', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: 'Quanto é 92 − 38?', a: ['54', '64', '66', '56'], c: 0, r: ['Troca: 12 − 8 = 4; 8 − 3 = 5.', '<b>54</b>.'] },
    { t: 'Quanto é 4 000 − 1 275?', a: ['2 725', '3 275', '2 825', '3 725'], c: 0, r: ['Compensação: 3 999 − 1 274 = 2 725.', '<b>2 725</b>.'] },
    { t: 'Quanto é 15 − 6,4?', a: ['8,6', '9,6', '9,4', '21,4'], c: 0, r: ['15,0 − 6,4.', '<b>8,6</b>.'] },
    { t: 'Faltam quantos reais para 128 chegar a 300?', a: ['172', '182', '428', '162'], c: 0, r: ['Completar: 300 − 128.', '<b>172</b>.'] },
    { t: 'Quanto é 5 − 9?', a: ['4', '−4', '14', '−14'], c: 1, r: ['Passa 4 abaixo de zero.', '<b>−4</b>.'] },
    { t: 'Quanto é 8 − (−3)?', a: ['5', '11', '−11', '−5'], c: 1, r: ['Subtrair negativo é somar: 8 + 3.', '<b>11</b>.'] },
    { t: 'Qual conta confere 640 − 275 = 365?', a: ['365 − 275', '365 + 275', '640 + 275', '640 − 365 + 275'], c: 1, r: ['Inversa: diferença + subtraendo = minuendo.', '<b>365 + 275 = 640</b>.'] },
    { t: 'Ana nasceu em 2009. Que idade completa em 2026?', a: ['16', '17', '18', '15'], c: 1, r: ['2026 − 2009.', '<b>17 anos</b>.'] }
  ];
  const enem = [
    { t: 'O saldo de uma conta era R$ 1 250,00. Foram feitos pagamentos de R$ 380,50 e R$ 512,90. O saldo final é:', a: ['R$ 356,60', 'R$ 366,60', 'R$ 456,60', 'R$ 893,40', 'R$ 346,60'], c: 0, r: ['Pagamentos: 380,50 + 512,90 = 893,40.', '1 250,00 − 893,40 = <b>R$ 356,60</b>.'] },
    { t: 'Numa cidade, a temperatura mínima foi −4 °C e a máxima, 9 °C. A amplitude térmica foi:', a: ['5 °C', '13 °C', '−13 °C', '36 °C', '9 °C'], c: 1, r: ['Amplitude = máxima − mínima.', '9 − (−4) = <b>13 °C</b>.'] },
    { t: 'Uma empresa tinha 3 245 funcionários, contratou 187 e demitiu 412. Ficou com:', a: ['3 020', '3 844', '3 470', '2 646', '3 120'], c: 0, r: ['3 245 + 187 = 3 432.', '3 432 − 412 = <b>3 020</b>.'] },
    { t: 'Um avião voava a 10 600 m e desceu até 3 850 m. Quantos metros desceu?', a: ['6 750', '7 750', '6 850', '14 450', '6 650'], c: 0, r: ['10 600 − 3 850.', '<b>6 750 m</b>.'] },
    { t: 'Um reservatório de 5 000 L tinha 3 120 L. Quantos litros faltam para enchê-lo?', a: ['1 880', '1 980', '2 120', '8 120', '1 780'], c: 0, r: ['Completar: 5 000 − 3 120.', '<b>1 880 L</b>.'] },
    { t: 'O ponto mais alto do Brasil tem 2 995 m e o fundo de uma mina, −350 m. A diferença de altitude entre eles é:', a: ['2 645 m', '3 345 m', '−3 345 m', '3 245 m', '2 745 m'], c: 1, r: ['2 995 − (−350) = 2 995 + 350.', '<b>3 345 m</b>.'] },
    { t: 'Em 2010 uma cidade tinha 48 732 habitantes; em 2020, 51 205. O crescimento foi de:', a: ['2 473', '2 573', '3 473', '2 527', '99 937'], c: 0, r: ['51 205 − 48 732.', '<b>2 473</b> habitantes.'] },
    { t: 'Um produto custava R$ 89,90 e entrou em promoção por R$ 64,99. O desconto em reais foi:', a: ['R$ 24,91', 'R$ 25,91', 'R$ 24,09', 'R$ 25,09', 'R$ 23,91'], c: 0, r: ['89,90 − 64,99 = 24,91.', '<b>R$ 24,91</b>.'] }
  ];
  const dificil = [
    { t: 'A diferença entre dois números é 47 e a soma é 213. O maior é:', a: ['130', '83', '166', '120', '128'], c: 0, r: ['Some soma + diferença: 213 + 47 = 260 = 2 × maior.', 'Maior: <b>130</b> (e o menor, 83).'] },
    { t: 'Numa subtração, minuendo + subtraendo + diferença = 500. O minuendo é:', a: ['250', '500', '125', '200', '300'], c: 0, r: ['Subtraendo + diferença = minuendo.', 'Então 2 × minuendo = 500 → <b>250</b>.'] },
    { t: 'Se somarmos 8 ao minuendo e 8 ao subtraendo, a diferença:', a: ['aumenta 8', 'diminui 8', 'aumenta 16', 'não muda', 'dobra'], c: 3, r: ['(a + 8) − (b + 8) = a − b.', 'A diferença <b>não muda</b>: é a base da compensação.'] },
    { t: 'Um elevador estava no 7º andar, desceu 9 andares e subiu 4. Considerando o térreo como andar 0, onde parou?', a: ['2º andar', '1º subsolo (−1)', '2º subsolo (−2)', 'térreo', '3º andar'], c: 0, r: ['7 − 9 = −2 (2º subsolo).', '−2 + 4 = <b>2º andar</b>.'] },
    { t: 'Um número de 3 algarismos menos o número formado pelos mesmos algarismos em ordem inversa dá 396. Se o algarismo das unidades é 2, o das centenas é:', a: ['6', '4', '5', '8', '3'], c: 0, r: ['Para abc − cba, a diferença é 99 × (a − c).', '396 = 99 × 4 → a − c = 4 → a = 2 + 4 = <b>6</b>.'] },
    { t: 'Em quatro meses, o saldo de uma loja variou +1 200, −850, −430 e +300. O saldo inicial era 500. O saldo final é:', a: ['720', '520', '−220', '1 220', '220'], c: 0, r: ['Soma das variações: 1 200 − 850 − 430 + 300 = 220.', '500 + 220 = <b>720</b>.'] }
  ];

  cursoMM.definir('subtracao', {
    rotulo: 'Matemática · Módulo 1 · Curso completo', titulo: 'Subtração', icone: '➖',
    abre: 'Tirar, comparar e completar, a conta armada com trocas, decimais, cálculo mental, números negativos e variação, com simulações e problemas no estilo do ENEM.',
    caps: [['c1', '🔀', 'Três jeitos de pensar a subtração', 13], ['c2', '🧮', 'A conta armada e as trocas', 14], ['c3', '🌡️', 'Cálculo mental, negativos e variação', 15]],
    paginas, sims, filmes, basico, enem, dificil, reais: [],
    final: [basico[0], basico[5], enem[0], enem[1], enem[5], dificil[0], dificil[2], dificil[5]],
    revisao: { centro: 'SUBTRAÇÃO', mapa: [['Três ideias', 'tirar · comparar · completar'], ['Inversa', 'confere somando'], ['Trocas', 'de cima menos de baixo'], ['Compensar', 'soma o mesmo nos dois'], ['Negativos', 'abaixo de zero'], ['Variação', 'final − inicial']],
      resumo: [['Quanto sobra / a mais / falta', 'subtração'], ['Conferir', 'diferença + subtraendo = minuendo'], ['Coluna sem dar', 'troca 1 da coluna da esquerda'], ['Zeros no meio', '5 003 − 1 768 = 5 000 − 1 765'], ['Decimais', 'vírgula embaixo de vírgula'], ['Menos com menos', '8 − (−3) = 8 + 3'], ['Variação', 'final − inicial (positiva subiu, negativa caiu)']],
      armadilhas: ['Fazer "o maior menos o menor" em cada coluna, ignorando a troca.', 'Subtrair um negativo como se fosse positivo.', 'Esquecer uma das etapas (entradas e saídas).', 'Inverter final e inicial na variação.'] }
  });
})();
