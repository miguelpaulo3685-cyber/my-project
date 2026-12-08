// Curso de Média, moda, mediana e dispersão (Matemática · Módulo 4). Conteúdo próprio do M&M Estudos.
// Questões reais do ENEM: provas do INEP, resoluções nossas.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const media = v => v.reduce((s, x) => s + x, 0) / v.length;
  const mediana = v => { const o = [...v].sort((a, b) => a - b), n = o.length; return n % 2 ? o[(n - 1) / 2] : (o[n / 2 - 1] + o[n / 2]) / 2; };
  const moda = v => { const c = new Map(); v.forEach(x => c.set(x, (c.get(x) || 0) + 1)); const mx = Math.max(...c.values()); return mx === 1 ? 'não há' : [...c].filter(([, k]) => k === mx).map(([x]) => x).sort((a, b) => a - b).join(' e '); };
  const dp = v => { const m = media(v); return Math.sqrt(v.reduce((s, x) => s + (x - m) ** 2, 0) / v.length); };

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Média: o ponto de equilíbrio</h1>
      <p class="au-abre">A média é o valor que todos teriam se o total fosse dividido igualmente. Numa régua com pesos, ela é o ponto onde a régua fica em equilíbrio.</p></header>
      <section class="cr-sim" aria-label="Média como equilíbrio"><h3>Mude as notas e veja o ponto de equilíbrio</h3>
        ${ctl('m1-a', 'Nota 1', 0, 10, 4)}${ctl('m1-b', 'Nota 2', 0, 10, 6)}${ctl('m1-c', 'Nota 3', 0, 10, 7)}${ctl('m1-d', 'Nota 4', 0, 10, 9)}
        <svg id="m1-svg" viewBox="-4 0 108 40" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        <p class="au-formula" id="m1-conta"></p></section>
      <section class="au-bloco"><h2>Média aritmética e ponderada</h2>
        <div class="au-filme" data-filme="nivelar" aria-label="Animação: nivelar as colunas na média"></div>
        <p><b>Aritmética:</b> soma ÷ quantidade. Notas 4, 6, 7, 9 → 26/4 = 6,5. <b>Truque:</b> soma = média × quantidade. Se a média de 5 provas é 7, a soma é 35.</p>
        <p><b>Ponderada:</b> cada valor tem um peso. Prova (peso 3) nota 8 e trabalho (peso 1) nota 4: (8·3 + 4·1)/(3 + 1) = 28/4 = <b>7</b>. É assim que se calcula nota do ENEM com pesos no SISU.</p></section>
      <section class="au-bloco"><h2>Questões de "que nota preciso?"</h2>
        <p>Média 6 em 4 provas, já tirei 5, 7 e 4. Soma necessária: 6 × 4 = 24. Tenho 16. Preciso de <b>8</b>.</p>
        <p><b>Tirar ou incluir um valor:</b> média de 10 alunos é 7 (soma 70). Entra um aluno com nota 4: soma 74, média 74/11 ≈ 6,7.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> média = soma/quantidade. Problemas de média viram problemas de soma.</p></section>
      ${P(perg('As notas foram 5, 8, 6 e x, com média 7. x =', ['9', '7', '8', '10'], 0, 'Soma 28; 5 + 8 + 6 = 19; x = 9.') + perg('Média ponderada de 6 (peso 2) e 9 (peso 1):', ['7', '7,5', '8', '6,5'], 0, '(12 + 9)/3 = 7.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Mediana e moda: quando a média engana</h1>
      <p class="au-abre">Numa empresa, 9 pessoas ganham R$ 2 000 e o dono ganha R$ 82 000. A média é R$ 10 000, mas ninguém ganha isso. A mediana conta a verdade.</p></header>
      <section class="cr-sim" aria-label="Valor extremo"><h3>Puxe o salário do dono e veja quem se mexe</h3>
        ${ctl('m2-x', 'Salário do dono (mil R$)', 2, 100, 82)}
        <div id="m2-barras" style="display:flex;align-items:flex-end;gap:4px;height:120px"></div>
        <div class="cr-trio"><div><small>Média</small><span class="cr-num" id="m2-me"></span></div><div><small>Mediana</small><span class="cr-num" id="m2-md"></span></div><div><small>Moda</small><span class="cr-num" id="m2-mo"></span></div></div></section>
      <section class="au-bloco"><h2>Mediana: o do meio</h2>
        <div class="au-filme" data-filme="meio" aria-label="Animação: ordenar e achar o meio"></div>
        <p><b>Ordene</b> os dados. Quantidade ímpar: a mediana é o do meio. Par: a média dos dois do meio. 3, 8, 5, 9, 1 → 1, 3, <b>5</b>, 8, 9 → mediana 5. Com 10 dados, ela é a média do 5º e do 6º.</p>
        <p>A mediana <b>não liga para extremos</b>: trocar o maior valor por um enorme não a muda.</p></section>
      <section class="au-bloco"><h2>Moda: o mais frequente</h2>
        <p>O valor que mais aparece. Pode haver duas modas (bimodal) ou nenhuma. É a única que serve para dados não numéricos: "a cor mais vendida".</p>
        <p><b>Qual usar?</b> Dados com valores extremos (salários, preços de imóveis): mediana. Dados equilibrados: média. Preferência/tamanho mais pedido: moda.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> ordene antes da mediana. Valores extremos puxam a média, não a mediana.</p></section>
      ${P(perg('Mediana de 7, 2, 9, 4, 6, 3:', ['5', '6', '4', '5,2'], 0, 'Ordenado: 2, 3, 4, 6, 7, 9 → (4 + 6)/2 = 5.') + perg('Para representar a renda típica de um bairro com algumas mansões, é melhor usar:', ['a média', 'a mediana', 'o maior valor', 'a soma'], 1, 'A mediana resiste aos valores extremos.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Dispersão: o quanto os dados se espalham</h1>
      <p class="au-abre">Duas turmas com média 7: numa, todos tiraram 7; na outra, metade tirou 4 e metade 10. A média é igual, mas são turmas muito diferentes. O desvio padrão mede isso.</p></header>
      <section class="cr-sim" aria-label="Desvio padrão"><h3>Espalhe as notas mantendo a média</h3>
        ${ctl('m3-s', 'Espalhamento', 0, 5, 2)}
        <svg id="m3-svg" viewBox="-4 0 108 40" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        <div class="cr-trio"><div><small>Notas</small><span class="cr-num" id="m3-n" style="font-size:.85rem"></span></div><div><small>Média</small><span class="cr-num" id="m3-m"></span></div><div><small>Desvio padrão</small><span class="cr-num" id="m3-d"></span></div></div></section>
      <section class="au-bloco"><h2>Amplitude, variância e desvio padrão</h2>
        <div class="au-filme" data-filme="desvio" aria-label="Animação: distâncias até a média"></div>
        <ul class="au-pegadinhas"><li><b>Amplitude:</b> maior − menor. Simples, mas só olha dois valores.</li><li><b>Variância:</b> média dos quadrados das distâncias até a média.</li><li><b>Desvio padrão:</b> raiz da variância. Mesma unidade dos dados.</li></ul>
        <p>Notas 4, 6, 8: média 6; distâncias −2, 0, 2; quadrados 4, 0, 4; variância 8/3 ≈ 2,67; desvio ≈ <b>1,63</b>.</p></section>
      <section class="au-bloco"><h2>Como o ENEM cobra</h2>
        <p>Quase sempre sem conta pesada: "qual atleta é mais <b>regular</b>?" → o de <b>menor desvio padrão</b>. "Mais homogêneo", "mais constante", "menos variação": menor desvio.</p>
        <p><b>Propriedades:</b> somar a mesma constante a todos não muda o desvio (desloca tudo); multiplicar todos por k multiplica o desvio por k.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> desvio padrão pequeno = dados juntinhos da média = mais regular.</p></section>
      ${P(perg('Dois atletas têm média 10 s. A tem desvio 0,2 s e B, 0,8 s. O mais regular é:', ['A', 'B', 'iguais', 'não dá para saber'], 0, 'Menor desvio = mais regular.') + perg('Somando 2 pontos à nota de todos os alunos, o desvio padrão:', ['aumenta 2', 'não muda', 'dobra', 'diminui'], 1, 'Deslocar todos não muda o espalhamento.'))}`
  };

  const reta = (vals, m) => `<line x1="0" y1="26" x2="100" y2="26" stroke="currentColor" stroke-width=".5" opacity=".6"/>` + Array.from({ length: 11 }, (_, k) => `<text x="${k * 10}" y="36" font-size="3.5" text-anchor="middle" fill="currentColor">${k}</text>`).join('') +
    vals.map((v, i) => `<circle cx="${v * 10}" cy="${20 - 5 * vals.slice(0, i).filter(x => x === v).length}" r="2.3" fill="${COR.azul}"/>`).join('') + `<polygon points="${m * 10 - 3},31 ${m * 10 + 3},31 ${m * 10},26" fill="${COR.verde}"/>`;

  const sims = {
    c1(raiz) {
      const ids = ['m1-a', 'm1-b', 'm1-c', 'm1-d'].map(i => $(raiz, i));
      const des = () => {
        const v = ids.map(e => +e.value); ids.forEach(e => { $(raiz, e.id + '-o').textContent = e.value; });
        const m = media(v);
        $(raiz, 'm1-svg').innerHTML = reta(v, m);
        $(raiz, 'm1-conta').textContent = `(${v.join(' + ')}) ÷ 4 = ${v.reduce((s, x) => s + x, 0)} ÷ 4 = ${br(m, 2)}. Distâncias à esquerda e à direita se compensam: ${br(v.filter(x => x < m).reduce((s, x) => s + m - x, 0), 2)} = ${br(v.filter(x => x > m).reduce((s, x) => s + x - m, 0), 2)}.`;
      };
      ids.forEach(e => e.addEventListener('input', des)); des();
    },
    c2(raiz) {
      const x = $(raiz, 'm2-x');
      const des = () => {
        const X = +x.value; $(raiz, 'm2-x-o').textContent = X;
        const v = [2, 2, 2, 2, 2, 2, 2, 2, 2, X], mx = Math.max(...v);
        $(raiz, 'm2-barras').innerHTML = v.map((s, i) => `<i title="R$ ${s} mil" style="flex:1;min-height:2px;height:${100 * s / mx}%;background:${i === 9 ? COR.vermelho : COR.azul};border-radius:3px 3px 0 0"></i>`).join('');
        $(raiz, 'm2-me').textContent = 'R$ ' + br(media(v), 1) + ' mil'; $(raiz, 'm2-md').textContent = 'R$ ' + br(mediana(v), 1) + ' mil'; $(raiz, 'm2-mo').textContent = 'R$ ' + moda(v) + ' mil';
      };
      x.addEventListener('input', des); des();
    },
    c3(raiz) {
      const s = $(raiz, 'm3-s');
      const des = () => {
        const S = +s.value; $(raiz, 'm3-s-o').textContent = S;
        const v = [5 - S, 5 - Math.round(S / 2), 5, 5 + Math.round(S / 2), 5 + S];
        $(raiz, 'm3-svg').innerHTML = reta(v, media(v));
        $(raiz, 'm3-n').textContent = v.join(', '); $(raiz, 'm3-m').textContent = br(media(v), 1); $(raiz, 'm3-d').textContent = br(dp(v), 2);
      };
      s.addEventListener('input', des); des();
    }
  };

  const filmes = {
    nivelar: { montar: p => ({ a: barra(p, '4', 6, 22, 16, COR.azul), b: barra(p, '6', 6, 40, 24, COR.azul), c: barra(p, '7', 6, 58, 28, COR.azul), d: barra(p, '9', 6, 76, 36, COR.azul), t: texto(p, '', 82, 50, 'au-medio') }), passos: [
      [2200, 'Notas 4, 6, 7 e 9.'],
      [2600, 'Tire das maiores e dê às menores até ficarem iguais.', a => { [a.a, a.b, a.c, a.d].forEach(x => largura(x, 26, '6,5')); }],
      [2800, 'Todas viram <b>6,5</b>: a média. Soma 26 ÷ 4.', a => por(a.t, { html: N('6,5', 'au-medio au-certo-txt') })]] },
    meio: { montar: p => ({ t: texto(p, '3 · 8 · 5 · 9 · 1', 50, 22, 'au-medio'), u: texto(p, '', 50, 50, 'au-medio'), v: texto(p, '', 50, 78, 'au-medio') }), passos: [
      [2200, 'Dados fora de ordem.'],
      [2600, 'Primeiro, <b>ordene</b>.', a => por(a.u, { html: N('1 · 3 · 5 · 8 · 9', 'au-medio') })],
      [2800, '5 valores: o do meio é o 3º. <b>Mediana = 5</b>.', a => por(a.v, { html: N('mediana 5', 'au-medio au-certo-txt') })],
      [2600, 'Se o 9 virasse 900, a mediana continuaria 5.']] },
    desvio: { montar: p => ({ t: texto(p, '4 · 6 · 8 → média 6', 50, 18, 'au-medio'), u: texto(p, '', 50, 42, 'au-medio'), v: texto(p, '', 50, 66, 'au-medio'), w: texto(p, '', 50, 90, 'au-medio') }), passos: [
      [2200, 'Distância de cada um até a média: −2, 0, +2.', a => por(a.u, { html: N('−2 · 0 · +2', 'au-medio') })],
      [2400, 'Eleve ao quadrado (para o sinal não cancelar): 4, 0, 4.', a => por(a.v, { html: N('variância = 8/3 ≈ 2,67', 'au-medio au-cor-d') })],
      [2800, 'Raiz: desvio padrão ≈ <b>1,63</b>.', a => por(a.w, { html: N('σ ≈ 1,63', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: 'Média de 12, 15, 18 e 15:', a: ['15', '14', '16', '60'], c: 0, r: ['60/4.', '<b>15</b>.'] },
    { t: 'Mediana de 4, 9, 2, 7, 5:', a: ['5', '7', '5,4', '4'], c: 0, r: ['2, 4, 5, 7, 9.', '<b>5</b>.'] },
    { t: 'Moda de 3, 5, 5, 7, 3, 5, 8:', a: ['5', '3', '3 e 5', 'não há'], c: 0, r: ['5 aparece 3 vezes.', '<b>5</b>.'] },
    { t: 'A média de 6 números é 8. A soma deles é:', a: ['48', '14', '1,33', '6'], c: 0, r: ['8 × 6.', '<b>48</b>.'] },
    { t: 'Amplitude de 12, 7, 20, 15:', a: ['13', '8', '20', '5'], c: 0, r: ['20 − 7.', '<b>13</b>.'] },
    { t: 'Média ponderada: 5 (peso 1), 7 (peso 2), 9 (peso 3):', a: ['7,67', '7', '21', '8'], c: 0, r: ['(5 + 14 + 27)/6 = 46/6.', '≈ <b>7,67</b>.'] },
    { t: 'Multiplicando todos os dados por 3, o desvio padrão:', a: ['fica 3 vezes maior', 'não muda', 'aumenta 3', 'fica 9 vezes maior'], c: 0, r: ['Escala tudo por 3.', '<b>3 vezes maior</b> (a variância fica 9 vezes).'] }
  ];
  const enem = [
    { t: 'Um aluno precisa de média 6 nas 4 provas do bimestre. Tirou 5,5, 4,0 e 7,5. Quanto precisa na última?', a: ['7,0', '6,0', '5,7', '8,0', '6,5'], c: 0, r: ['Soma necessária: 24. Tem 17.', 'Precisa de <b>7,0</b>.'] },
    { t: 'Numa empresa de 20 funcionários, a média salarial é R$ 3 000. Contratou um gerente por R$ 9 300. A nova média é:', a: ['R$ 3 300', 'R$ 6 150', 'R$ 3 150', 'R$ 3 465', 'R$ 3 000'], c: 0, r: ['Soma: 60 000 + 9 300 = 69 300.', '69 300/21 = <b>R$ 3 300</b>.'] },
    { t: 'Os tempos (s) de um corredor em 5 provas: 12,1; 11,8; 12,4; 11,8; 12,0. A moda e a mediana são:', a: ['11,8 e 12,0', '12,0 e 11,8', '11,8 e 12,02', '12,4 e 12,0', '11,8 e 11,8'], c: 0, r: ['Ordenado: 11,8; 11,8; 12,0; 12,1; 12,4.', 'Moda <b>11,8</b> (2 vezes); mediana <b>12,0</b> (3º valor).'] },
    { t: 'Dois candidatos tiveram as notas: A: 7, 7, 7, 7 e B: 4, 10, 4, 10. Sobre média (M) e desvio padrão (DP):', a: ['mesma M; DP de A menor', 'M de B maior', 'mesma M e mesmo DP', 'mesma M; DP de B menor', 'M de A maior'], c: 0, r: ['Ambos têm média 7.', 'A tem DP = 0 (todos iguais); B tem DP = 3. <b>A é mais regular</b>.'] },
    { t: 'Num vestibular, a nota final é a média ponderada: Matemática peso 3, Redação peso 2, Linguagens peso 1. Com 600, 800 e 700, a nota é:', a: ['683,3', '700', '650', '733,3', '716,7'], c: 0, r: ['(1 800 + 1 600 + 700)/6 = 4 100/6.', '≈ <b>683,3</b>.'] }
  ];
  const dificil = [
    { t: 'A média de 5 números é 10. Retirando um deles, a média dos 4 restantes passa a ser 9. O número retirado foi:', a: ['14', '1', '10', '9', '19'], c: 0, r: ['Soma de 5: 50. Soma de 4: 36.', 'Retirado: <b>14</b>.'] },
    { t: 'Numa turma, a média dos meninos foi 6 e a das meninas 8; a média geral foi 7,2. Que fração da turma são meninas?', a: ['60%', '40%', '50%', '72%', '80%'], c: 0, r: ['Fração de meninas f: 8f + 6(1 − f) = 7,2 → 2f = 1,2.', 'f = 0,6 = <b>60%</b>.'] },
    { t: 'Um conjunto de 7 números tem mediana 10. Acrescentando os números 2 e 30, a nova mediana:', a: ['continua 10', 'vira 16', 'vira 14', 'vira 6', 'não dá para saber'], c: 0, r: ['Um valor entra abaixo e outro acima: o do meio continua o mesmo.', 'Com 9 valores, o 5º é o antigo 4º: <b>10</b>.'] },
    { t: 'As idades de um grupo têm média 20 e desvio padrão 2. Daqui a 5 anos, média e desvio serão:', a: ['25 e 2', '25 e 7', '20 e 2', '100 e 10', '25 e 2,5'], c: 0, r: ['Todos somam 5: a média soma 5.', 'O espalhamento não muda: <b>25 e 2</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2025 · Questão 142', 'Uma empresa de tecnologia vai padronizar a velocidade de conexão de internet que oferece a seus clientes em dez cidades. A direção da empresa decide que seu novo padrão de velocidade de referência será a mediana dos valores das velocidades de referência de conexões nessas dez cidades. Esses valores, em megabyte por segundo (MB/s), são:\n\nC1: 390 · C2: 380 · C3: 320 · C4: 390 · C5: 340 · C6: 380 · C7: 390 · C8: 400 · C9: 350 · C10: 360\n\nA velocidade de referência, em megabyte por segundo, a ser adotada por essa empresa é',
      ['360.', '370.', '380.', '390.', '400.'], 2, ['Ordene: 320, 340, 350, 360, 380, 380, 390, 390, 390, 400.', 'São 10 valores: a mediana é a média do 5º e do 6º, (380 + 380)/2.', '<b>380 MB/s</b>. Resposta: C.'], 'Marcar a moda (390) ou não ordenar antes.'),
    cursoMM.real('ENEM 2009 · Questão 161', 'Suponha que a etapa final de uma gincana escolar consista em um desafio de conhecimentos. Cada equipe escolheria 10 alunos para realizar uma prova objetiva, e a pontuação da equipe seria dada pela mediana das notas obtidas pelos alunos. As provas valiam, no máximo, 10 pontos cada. Ao final, a vencedora foi a equipe Ômega, com 7,8 pontos, seguida pela equipe Delta, com 7,6 pontos. Um dos alunos da equipe Gama, a qual ficou na terceira e última colocação, não pôde comparecer, tendo recebido nota zero na prova. As notas obtidas pelos 10 alunos da equipe Gama foram 10; 6,5; 8; 10; 7; 6,5; 7; 8; 6; 0.\n\nSe o aluno da equipe Gama que faltou tivesse comparecido, essa equipe',
      ['teria a pontuação igual a 6,5 se ele obtivesse nota 0.', 'seria a vencedora se ele obtivesse nota 10.', 'seria a segunda colocada se ele obtivesse nota 8.', 'permaneceria na terceira posição, independentemente da nota obtida pelo aluno.', 'empataria com a equipe Ômega na primeira colocação se o aluno obtivesse nota 9.'], 3,
      ['Hoje, ordenado: 0; 6; 6,5; 6,5; 7; 7; 8; 8; 10; 10 → mediana (7 + 7)/2 = 7.', 'No melhor caso, o 0 vira 10: 6; 6,5; 6,5; 7; 7; 8; 8; 10; 10; 10 → mediana (7 + 8)/2 = 7,5.', '7,5 ainda é menor que 7,6: a Gama <b>fica em terceiro de qualquer jeito</b>. Resposta: D.'], 'Calcular a média em vez da mediana.'),
    cursoMM.real('ENEM 2018 · Questão 156', 'Um rapaz estuda em uma escola que fica longe de sua casa, e por isso precisa utilizar o transporte público. Como é muito observador, todos os dias ele anota a hora exata (sem considerar os segundos) em que o ônibus passa pelo ponto de espera. Também notou que nunca consegue chegar ao ponto de ônibus antes de 6 h 15 min da manhã. Analisando os dados coletados durante o mês de fevereiro, o qual teve 21 dias letivos, ele concluiu que 6 h 21 min foi o que mais se repetiu, e que a mediana do conjunto de dados é 6 h 22 min.\n\nA probabilidade de que, em algum dos dias letivos de fevereiro, esse rapaz tenha apanhado o ônibus antes de 6 h 21 min da manhã é, no máximo,',
      ['4/21', '5/21', '6/21', '7/21', '8/21'], 3,
      ['Com 21 dados ordenados, a mediana é o 11º: 6 h 22. Então do 1º ao 10º os horários vão até 6 h 21, e há pelo menos um 6 h 21 (a moda).', 'Se k dias forem antes de 6 h 21, sobram 10 − k posições para o 6 h 21. Antes de 6 h 21 só existem 6 minutos possíveis (6 h 15 a 6 h 20); com k = 8, o 6 h 21 apareceria 2 vezes e algum outro minuto também 2 vezes (8 dias em 6 minutos): a moda deixaria de ser única. Com k = 7, o 6 h 21 aparece 3 vezes e os outros no máximo 2: funciona.', 'No máximo 7 dias: <b>7/21</b>. Resposta: D.'], 'Contar só as posições antes da mediana (10/21, que nem está nas alternativas) sem usar a moda.')
  ];

  cursoMM.definir('medias', {
    rotulo: 'Matemática · Módulo 4 · Curso completo', titulo: 'Média, moda, mediana e dispersão', icone: '⚖️',
    abre: 'Média como equilíbrio, média ponderada, "que nota preciso", mediana e moda contra valores extremos, e desvio padrão para medir regularidade.',
    caps: [['c1', '⚖️', 'Média aritmética e ponderada', 13], ['c2', '🎯', 'Mediana e moda', 14], ['c3', '📏', 'Dispersão', 14]],
    paginas, sims, filmes, basico, enem, dificil, reais,
    final: [basico[1], basico[5], enem[0], enem[1], enem[3], dificil[0], dificil[1], reais[0]],
    revisao: { centro: 'ESTATÍSTICA', mapa: [['Média', 'soma ÷ quantidade'], ['Ponderada', 'Σ valor·peso ÷ Σ pesos'], ['Mediana', 'ordena, pega o meio'], ['Moda', 'o mais frequente'], ['Extremos', 'puxam a média'], ['Desvio padrão', 'menor = mais regular']],
      resumo: [['Soma', 'média × quantidade'], ['Mediana com n par', 'média dos dois do meio'], ['Variância', 'média dos quadrados das distâncias'], ['Desvio', '√variância'], ['+ k em todos', 'média + k, desvio igual'], ['× k em todos', 'média e desvio × k'], ['Salários', 'use a mediana']],
      armadilhas: ['Calcular a mediana sem ordenar.', 'Usar média simples quando há pesos.', 'Achar que média igual significa grupos iguais.', 'Confundir moda com mediana.'] }
  });
})();
