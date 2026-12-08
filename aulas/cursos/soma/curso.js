// Curso de Soma (Matemática · Módulo 1). Conteúdo próprio do M&M Estudos.
(() => {
  const { ator, por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>O que é somar, e por que a ordem não importa</h1>
      <p class="au-abre">Somar é juntar quantidades. Entender o sistema de dezenas e as propriedades da soma é o que faz a conta de cabeça ficar rápida.</p></header>
      <section class="cr-sim" aria-label="Blocos de dezenas e unidades"><h3>Junte dois números em blocos</h3>
        <div class="au-controle"><label for="s1-a">Primeiro</label><input id="s1-a" type="range" min="1" max="99" value="47"><output id="s1-oa">47</output></div>
        <div class="au-controle"><label for="s1-b">Segundo</label><input id="s1-b" type="range" min="1" max="99" value="38"><output id="s1-ob">38</output></div>
        <div id="s1-blocos" aria-hidden="true" style="display:flex;flex-wrap:wrap;gap:4px;min-height:60px;align-items:flex-end"></div>
        <p class="au-formula" id="s1-conta"></p><div class="au-recado" id="s1-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Dezenas e unidades</h2>
        <div class="au-filme" data-filme="decompor" aria-label="Animação: 47 mais 38 separando dezenas e unidades"></div>
        <p>Nosso sistema é <b>decimal</b>: cada posição vale 10 vezes a da direita. 47 são 4 dezenas e 7 unidades. Para somar, junte dezenas com dezenas e unidades com unidades: 47 + 38 = (40 + 30) + (7 + 8) = 70 + 15 = <b>85</b>. Quando as unidades passam de 9, formam mais uma dezena: é o famoso "vai um".</p></section>
      <section class="au-bloco"><h2>As propriedades da soma</h2>
        <ul class="au-pegadinhas">
          <li><b>Comutativa</b>: a ordem não muda o resultado. 8 + 25 = 25 + 8.</li>
          <li><b>Associativa</b>: dá para agrupar como quiser. (17 + 25) + 75 = 17 + (25 + 75) = 17 + 100 = 117.</li>
          <li><b>Elemento neutro</b>: somar zero não muda nada. 43 + 0 = 43.</li>
          <li><b>Fechamento</b>: somar dois números naturais dá sempre um número natural.</li>
        </ul>
        <p>As duas primeiras são o segredo da conta de cabeça: <b>procure pares que dão números redondos</b>. 36 + 58 + 64 + 42 = (36 + 64) + (58 + 42) = 100 + 100 = 200.</p>
        <div class="au-filme" data-filme="pares" aria-label="Animação: agrupando parcelas que somam 100"></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> some posição com posição e reorganize as parcelas para formar dezenas e centenas redondas.</p></section>
      ${P(perg('Quanto é 25 + 37 + 75?', ['127', '137', '147', '112'], 1, 'Agrupe 25 + 75 = 100; mais 37 = 137.') + perg('Qual propriedade garante que 9 + 16 = 16 + 9?', ['Associativa', 'Comutativa', 'Elemento neutro', 'Distributiva'], 1, 'Trocar a ordem das parcelas é a propriedade comutativa.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>A conta armada e o "vai um"</h1>
      <p class="au-abre">Para números grandes, a conta armada organiza as posições. Entender por que o "vai um" existe evita os erros clássicos.</p></header>
      <section class="cr-sim" aria-label="Conta armada"><h3>Arme uma conta e veja cada coluna</h3>
        <div class="cr-campos"><label>Primeiro número<input id="s2-a" type="number" inputmode="numeric" value="2758"></label><label>Segundo número<input id="s2-b" type="number" inputmode="numeric" value="1467"></label></div>
        <div class="au-rolar"><table class="au-tabela" id="s2-tab"></table></div><div class="au-recado" id="s2-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Coluna por coluna, da direita para a esquerda</h2>
        <div class="au-filme" data-filme="vaium" aria-label="Animação: 2758 mais 1467 coluna por coluna"></div>
        <ol class="au-passos"><li>Alinhe os números pela <b>direita</b> (unidade embaixo de unidade).</li><li>Some cada coluna começando pelas unidades.</li><li>Se a coluna der 10 ou mais, escreva só o algarismo das unidades e <b>leve 1</b> (uma dezena, centena…) para a próxima coluna.</li></ol>
        <p>O "vai um" não é mágica: 8 + 7 = 15 unidades = 1 dezena e 5 unidades. A dezena vai para a coluna das dezenas.</p></section>
      <section class="au-bloco"><h2>Números com vírgula</h2><p>Com decimais, a regra de ouro é <b>vírgula embaixo de vírgula</b>. Complete com zeros: 12,5 + 3,75 = 12,50 + 3,75 = 16,25. Alinhar pela direita sem olhar a vírgula é o erro número 1 em contas de dinheiro.</p></section>
      <section class="au-bloco"><h2>Estimar antes de calcular</h2><div class="au-filme" data-filme="estima" aria-label="Animação: arredondar para estimar uma soma"></div>
        <p>Arredonde para a dezena ou centena mais próxima e some: 2 758 + 1 467 ≈ 2 800 + 1 500 = 4 300. A conta exata (4 225) tem que estar perto. No ENEM, estimar elimina alternativas absurdas em segundos.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> alinhe pela direita (ou pela vírgula), some da direita para a esquerda levando as reservas, e confira com uma estimativa.</p></section>
      ${P(perg('Quanto é 3 486 + 2 759?', ['5 135', '6 245', '6 145', '5 245'], 1, 'Unidades 6 + 9 = 15 (vai 1); dezenas 8 + 5 + 1 = 14 (vai 1); centenas 4 + 7 + 1 = 12 (vai 1); milhares 3 + 2 + 1 = 6. Total 6 245.') + perg('Quanto é 8,7 + 12,45?', ['21,15', '20,52', '13,32', '21,52'], 0, 'Vírgula embaixo de vírgula: 8,70 + 12,45 = 21,15.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Soma de cabeça e problemas de soma</h1>
      <p class="au-abre">Estratégias que fazem a conta sair sem papel, e como enxergar a soma escondida em tabelas, contas de supermercado e trajetos.</p></header>
      <section class="cr-sim" aria-label="Treino de soma de cabeça"><h3>Desafio: some de cabeça usando a estratégia sugerida</h3>
        <div id="s3-jogo"></div></section>
      <section class="au-bloco"><h2>Três estratégias de cálculo mental</h2>
        <div class="au-filme" data-filme="compensa" aria-label="Animação: 199 mais 57 vira 200 mais 56"></div>
        <ol><li><b>Compensação:</b> arredonde uma parcela e corrija a outra. 199 + 57 = 200 + 56 = 256.</li>
          <li><b>Completar a dezena:</b> 47 + 8 = 47 + 3 + 5 = 50 + 5 = 55.</li>
          <li><b>Decompor:</b> 365 + 248 = 365 + 200 + 40 + 8 = 565 + 40 + 8 = 613.</li></ol></section>
      <section class="au-bloco"><h2>Somas em tabelas e gráficos</h2><p>O ENEM adora pedir "o total" de uma tabela: vendas por mês, gols por rodada, consumo por dia. Antes de somar tudo, veja se a pergunta pede um <b>recorte</b> (só o 1º semestre, só os fins de semana). E use a associativa: some primeiro os valores que formam números redondos.</p>
        <p>Outra pegadinha: "aumentou 15 em relação ao mês anterior" é soma no valor anterior, não no primeiro mês da tabela.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> arredonde e compense, complete dezenas, decomponha; em tabelas, leia o recorte antes de somar.</p></section>
      ${P(perg('Quanto é 298 + 436?', ['734', '724', '634', '744'], 0, 'Compensação: 300 + 434 = 734.') + perg('Uma loja vendeu 128, 172, 95 e 105 peças em quatro dias. Total:', ['490', '500', '510', '400'], 1, 'Pares redondos: (128 + 172) + (95 + 105) = 300 + 200 = 500.'))}`
  };

  const sims = {
    c1(raiz) {
      const a = $(raiz, 's1-a'), b = $(raiz, 's1-b');
      const des = () => {
        const A = +a.value, B = +b.value, S = A + B;
        $(raiz, 's1-oa').textContent = A; $(raiz, 's1-ob').textContent = B;
        const bloco = (n, cor) => `<i style="display:inline-block;width:10px;height:44px;border-radius:2px;background:${cor}"></i>`.repeat(Math.floor(n / 10)) + `<i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${cor}"></i>`.repeat(n % 10);
        $(raiz, 's1-blocos').innerHTML = bloco(A, COR.azul) + '<span style="width:14px"></span>' + bloco(B, COR.amarelo);
        const du = (A % 10) + (B % 10);
        $(raiz, 's1-conta').textContent = `(${A - A % 10} + ${B - B % 10}) + (${A % 10} + ${B % 10}) = ${A - A % 10 + B - B % 10} + ${du} = ${S}`;
        $(raiz, 's1-recado').textContent = du >= 10 ? `As unidades deram ${du}: 10 delas viram mais uma dezena ("vai um").` : 'As unidades não passaram de 9: nada a levar.';
      };
      a.addEventListener('input', des); b.addEventListener('input', des); des();
    },
    c2(raiz) {
      const a = $(raiz, 's2-a'), b = $(raiz, 's2-b');
      const des = () => {
        const A = Math.max(0, Math.floor(+a.value || 0)), B = Math.max(0, Math.floor(+b.value || 0));
        const da = String(A).split('').reverse(), db = String(B).split('').reverse(), n = Math.max(da.length, db.length);
        let vai = 0; const linhas = [], res = [];
        for (let k = 0; k < n; k++) { const s = (+da[k] || 0) + (+db[k] || 0) + vai; linhas.push(`<tr><td>${['unidades', 'dezenas', 'centenas', 'milhares', 'dezenas de milhar', 'centenas de milhar'][k] || '10^' + k}</td><td>${+da[k] || 0} + ${+db[k] || 0}${vai ? ' + 1' : ''} = ${s}</td><td>escreve ${s % 10}${s >= 10 ? ', vai 1' : ''}</td></tr>`); res.push(s % 10); vai = s >= 10 ? 1 : 0; }
        if (vai) res.push(1);
        $(raiz, 's2-tab').innerHTML = '<tr><th>Coluna</th><th>Soma</th><th>Resultado</th></tr>' + linhas.join('');
        $(raiz, 's2-recado').textContent = `${br(A, 0)} + ${br(B, 0)} = ${br(A + B, 0)}`;
      };
      a.addEventListener('input', des); b.addEventListener('input', des); des();
    },
    c3(raiz) {
      const desafios = [['199 + 57', 256, 'Compensação: 200 + 56'], ['47 + 8', 55, 'Complete a dezena: 47 + 3 + 5'], ['365 + 248', 613, 'Decomponha: 365 + 200 + 40 + 8'], ['25 + 48 + 75', 148, 'Pares redondos: 25 + 75 primeiro'], ['998 + 345', 1343, 'Compensação: 1 000 + 343']];
      let k = 0; const alvo = $(raiz, 's3-jogo');
      const des = (msg = '') => {
        const [c, r, dica] = desafios[k];
        alvo.innerHTML = `<p class="cr-num">${c} = ?</p><p class="pista" style="margin:4px 0 8px">${dica}</p><div class="cr-campos"><label>Sua resposta<input type="number" inputmode="numeric" id="s3-r"></label></div>
          <div class="au-atalhos"><button type="button" id="s3-ok">Conferir</button><button type="button" id="s3-prox">Próximo desafio</button></div><div class="au-recado" aria-live="polite">${msg}</div>`;
        $(raiz, 's3-ok').onclick = () => { const v = +$(raiz, 's3-r').value; alvo.querySelector('.au-recado').textContent = v === r ? `Isso! ${c} = ${r}.` : `Ainda não. ${dica} = ${r}.`; };
        $(raiz, 's3-prox').onclick = () => { k = (k + 1) % desafios.length; des(); };
      };
      des();
    }
  };

  const filmes = {
    decompor: { montar: p => ({ t: texto(p, '47 + 38', 50, 24), u: texto(p, '', 50, 50, 'au-medio'), v: texto(p, '', 50, 78, 'au-medio') }), passos: [
      [2200, 'Somar <b>47 + 38</b>.'],
      [2600, 'Dezenas com dezenas: 40 + 30 = <b>70</b>. Unidades com unidades: 7 + 8 = <b>15</b>.', a => por(a.u, { html: N('(40 + 30) + (7 + 8)', 'au-medio') })],
      [3000, '70 + 15 = <b>85</b>. As 15 unidades viraram 1 dezena + 5.', a => por(a.v, { html: N('70 + 15 = 85', 'au-medio au-certo-txt') })]] },
    pares: { montar: p => ({ t: texto(p, '36 + 58 + 64 + 42', 50, 26), u: texto(p, '', 50, 54, 'au-medio'), v: texto(p, '', 50, 80, 'au-medio') }), passos: [
      [2200, 'Uma soma de quatro parcelas.'],
      [2800, 'Reorganize: 36 com 64, 58 com 42.', a => por(a.u, { html: N('(36 + 64) + (58 + 42)', 'au-medio au-cor-d') })],
      [3000, '100 + 100 = <b>200</b>. Comutativa e associativa a seu favor.', a => por(a.v, { html: N('= 200', 'au-medio au-certo-txt') })]] },
    vaium: { montar: p => ({ t: texto(p, '2 758 + 1 467', 50, 20), u: texto(p, '', 50, 46, 'au-medio'), v: texto(p, '', 50, 72, 'au-medio') }), passos: [
      [2000, 'Arme a conta, alinhada pela direita.'],
      [2400, 'Unidades: 8 + 7 = 15 → escreve <b>5</b>, vai 1.', a => por(a.u, { html: N('8 + 7 = 15 → 5, vai 1', 'au-medio') })],
      [2400, 'Dezenas: 5 + 6 + 1 = 12 → escreve <b>2</b>, vai 1.', a => por(a.u, { html: N('5 + 6 + 1 = 12 → 2, vai 1', 'au-medio') })],
      [2400, 'Centenas: 7 + 4 + 1 = 12 → escreve <b>2</b>, vai 1.', a => por(a.u, { html: N('7 + 4 + 1 = 12 → 2, vai 1', 'au-medio') })],
      [3000, 'Milhares: 2 + 1 + 1 = <b>4</b>. Resultado: 4 225.', a => por(a.v, { html: N('= 4 225', 'au-medio au-certo-txt') })]] },
    estima: { montar: p => ({ t: texto(p, '2 758 + 1 467', 50, 26), u: texto(p, '', 50, 54, 'au-medio'), v: texto(p, '', 50, 80, 'au-medio') }), passos: [
      [2200, 'Antes de calcular, estime.'],
      [2600, 'Arredonde: 2 800 + 1 500 = <b>4 300</b>.', a => por(a.u, { html: N('≈ 2 800 + 1 500 = 4 300', 'au-medio au-cor-u') })],
      [2800, 'A conta exata, 4 225, está perto. Uma alternativa como 3 225 já cai fora.', a => por(a.v, { html: N('exato: 4 225 ✓', 'au-medio au-certo-txt') })]] },
    compensa: { montar: p => ({ t: texto(p, '199 + 57', 50, 26), u: texto(p, '', 50, 54, 'au-medio'), v: texto(p, '', 50, 80, 'au-medio') }), passos: [
      [2200, '199 está a 1 de 200.'],
      [2600, 'Tire 1 do 57 e dê para o 199: <b>200 + 56</b>.', a => por(a.u, { html: N('199 + 57 = 200 + 56', 'au-medio au-cor-d') })],
      [2800, '= <b>256</b>. Mesma soma, conta muito mais fácil.', a => por(a.v, { html: N('= 256', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: 'Quanto é 46 + 27?', a: ['63', '73', '83', '713'], c: 1, r: ['Unidades 6 + 7 = 13 (vai 1); dezenas 4 + 2 + 1 = 7.', '<b>73</b>.'] },
    { t: 'Quanto é 1 205 + 3 897?', a: ['4 092', '5 102', '5 002', '4 102'], c: 1, r: ['5 + 7 = 12 (vai 1); 0 + 9 + 1 = 10 (vai 1); 2 + 8 + 1 = 11 (vai 1); 1 + 3 + 1 = 5.', '<b>5 102</b>.'] },
    { t: 'Quanto é 15,8 + 4,35?', a: ['20,15', '19,93', '20,51', '58,15'], c: 0, r: ['Vírgula embaixo de vírgula: 15,80 + 4,35.', '<b>20,15</b>.'] },
    { t: 'Qual o valor de 35 + 48 + 65?', a: ['138', '148', '158', '128'], c: 1, r: ['35 + 65 = 100.', '100 + 48 = <b>148</b>.'] },
    { t: '(12 + 18) + 7 é igual a 12 + (18 + 7) por qual propriedade?', a: ['Comutativa', 'Associativa', 'Elemento neutro', 'Fechamento'], c: 1, r: ['Mudar o agrupamento é a <b>associativa</b>.'] },
    { t: 'Quanto é 399 + 245, usando compensação?', a: ['644', '634', '654', '544'], c: 0, r: ['400 + 244.', '<b>644</b>.'] },
    { t: 'Numa compra: R$ 12,90 + R$ 7,50 + R$ 3,60. Total:', a: ['R$ 23,00', 'R$ 24,00', 'R$ 22,90', 'R$ 23,90'], c: 1, r: ['12,90 + 3,60 = 16,50 (ou 7,50 + 3,60 = 11,10).', '16,50 + 7,50 = <b>R$ 24,00</b>.'] },
    { t: 'Um número somado com 0 resulta em 37. Que número é esse?', a: ['0', '37', '1', '36'], c: 1, r: ['Zero é o elemento neutro da soma.', '<b>37</b>.'] }
  ];
  const enem = [
    { t: 'Uma família gastou com mercado R$ 412,35 em janeiro, R$ 387,65 em fevereiro e R$ 450,00 em março. O gasto do trimestre foi:', a: ['R$ 1 240,00', 'R$ 1 250,00', 'R$ 1 150,00', 'R$ 1 249,00', 'R$ 1 260,00'], c: 1, r: ['412,35 + 387,65 = 800,00 (os centavos fecham).', '800 + 450 = <b>R$ 1 250,00</b>.'] },
    { t: 'Um ônibus saiu com 32 passageiros. Na 1ª parada subiram 15 e na 2ª subiram 27. Quantos passageiros chegaram, se ninguém desceu?', a: ['64', '74', '84', '59', '72'], c: 1, r: ['32 + 15 + 27.', '15 + 27 = 42; 32 + 42 = <b>74</b>.'] },
    { t: 'Uma atleta correu 8,5 km na segunda, 6,75 km na quarta e 10,25 km na sexta. Na semana correu:', a: ['24,5 km', '25,5 km', '24,25 km', '25 km', '23,5 km'], c: 1, r: ['6,75 + 10,25 = 17.', '17 + 8,5 = <b>25,5 km</b>.'] },
    { t: 'Numa tabela, as vendas mensais de um semestre foram 1 250, 980, 1 020, 1 750, 1 400 e 1 600. O total do 1º trimestre foi:', a: ['3 250', '8 000', '4 750', '3 150', '3 350'], c: 0, r: ['1º trimestre = 3 primeiros meses.', '1 250 + 980 + 1 020 = <b>3 250</b>.'], armadilha: 'Somar o semestre todo (8 000).' },
    { t: 'Um estoque tinha 2 846 peças e recebeu duas remessas, de 1 375 e de 1 779. O estoque passou a:', a: ['5 990', '6 000', '5 900', '6 010', '4 221'], c: 1, r: ['1 375 + 1 779 = 3 154.', '2 846 + 3 154 = <b>6 000</b>.'] },
    { t: 'Em um campeonato, um time fez 3 pontos por vitória e 1 por empate. Em 10 jogos teve 6 vitórias e 3 empates. Quantos pontos fez?', a: ['18', '21', '9', '24', '27'], c: 1, r: ['Vitórias: 6 × 3 = 18. Empates: 3 × 1 = 3.', '18 + 3 = <b>21</b>.'] },
    { t: 'A soma de três números consecutivos é 72. O maior deles é:', a: ['23', '24', '25', '26', '22'], c: 2, r: ['O do meio é 72 ÷ 3 = 24.', 'Os números: 23, 24, 25. O maior: <b>25</b>.'] },
    { t: 'Uma conta de luz teve consumo de 145 kWh em março e 18 kWh a mais em abril. A soma dos dois meses foi:', a: ['163 kWh', '308 kWh', '290 kWh', '326 kWh', '181 kWh'], c: 1, r: ['Abril: 145 + 18 = 163.', 'Soma: 145 + 163 = <b>308 kWh</b>.'], armadilha: 'Responder só o consumo de abril (163).' }
  ];
  const dificil = [
    { t: 'Quanto vale 1 + 2 + 3 + … + 100?', a: ['5 000', '5 050', '10 100', '5 100', '4 950'], c: 1, r: ['Junte o primeiro com o último: 1 + 100 = 101, 2 + 99 = 101… São 50 pares.', '50 × 101 = <b>5 050</b>.'] },
    { t: 'Num quadrado mágico 3 × 3 com os números de 1 a 9, cada linha soma o mesmo valor. Esse valor é:', a: ['12', '15', '18', '45', '9'], c: 1, r: ['1 + 2 + … + 9 = 45, repartidos em 3 linhas iguais.', '45 ÷ 3 = <b>15</b>.'] },
    { t: 'Ana tem R$ 37 a mais que Bia, e as duas juntas têm R$ 213. Quanto tem Ana?', a: ['R$ 88', 'R$ 125', 'R$ 106,50', 'R$ 176', 'R$ 115'], c: 1, r: ['Tirando os 37 de diferença: 213 − 37 = 176, que é o dobro do que Bia tem → Bia tem 88.', 'Ana: 88 + 37 = <b>R$ 125</b>.'] },
    { t: 'Quanto vale a soma dos números pares de 2 a 50?', a: ['650', '625', '1 275', '600', '676'], c: 0, r: ['São 25 números; junte o primeiro com o último: 2 + 50 = 52, 4 + 48 = 52… 12 pares e sobra o 26.', '12 × 52 + 26 = 624 + 26 = <b>650</b>. Ou: 2 × (1 + … + 25) = 2 × 325 = 650.'] },
    { t: 'Numa soma armada, ABC + ABC = 914, em que A, B e C são algarismos. Quanto vale A + B + C?', a: ['14', '12', '10', '16', '9'], c: 3, r: ['ABC + ABC = 2 × ABC = 914 → ABC = 457.', 'A + B + C = 4 + 5 + 7 = <b>16</b>.'] },
    { t: 'Uma escada tem degraus numerados de 1 a 20. A soma dos números dos degraus de 11 a 20 é:', a: ['155', '145', '210', '165', '100'], c: 0, r: ['1 a 20: 20 × 21 ÷ 2 = 210. 1 a 10: 55.', '210 − 55 = <b>155</b>.'] }
  ];

  cursoMM.definir('soma', {
    rotulo: 'Matemática · Módulo 1 · Curso completo', titulo: 'Soma', icone: '➕',
    abre: 'O sistema decimal, as propriedades, a conta armada com decimais, estimativa e cálculo mental, com simulações e problemas no estilo do ENEM.',
    caps: [['c1', '🧱', 'O que é somar e as propriedades', 14], ['c2', '🧮', 'A conta armada e o "vai um"', 14], ['c3', '🧠', 'Soma de cabeça e problemas', 14]],
    paginas, sims, filmes, basico, enem, dificil, reais: [],
    final: [basico[1], basico[2], enem[0], enem[3], enem[7], dificil[0], dificil[2], dificil[5]],
    revisao: { centro: 'SOMA', mapa: [['Decimal', 'dezena com dezena'], ['Vai um', '10 unidades = 1 dezena'], ['Comutativa', 'a ordem não importa'], ['Associativa', 'agrupe pares redondos'], ['Vírgula', 'embaixo de vírgula'], ['Estimar', 'arredonde e confira']],
      resumo: [['Conta armada', 'alinha pela direita, soma da direita para a esquerda'], ['Decimais', 'vírgula embaixo de vírgula'], ['Muitas parcelas', 'agrupe as que dão números redondos'], ['199 + 57', 'compensação: 200 + 56'], ['47 + 8', 'complete a dezena: 50 + 5'], ['1 + 2 + … + n', 'n × (n + 1) ÷ 2'], ['Tabelas', 'leia o recorte antes de somar']],
      armadilhas: ['Alinhar decimais pela direita em vez de pela vírgula.', 'Esquecer o "vai um".', 'Somar a tabela inteira quando a pergunta pede um recorte.', 'Responder um valor intermediário em vez do total pedido.'] }
  });
})();
