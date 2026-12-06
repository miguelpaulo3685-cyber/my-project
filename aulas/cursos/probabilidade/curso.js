// Curso de Probabilidade (Matemática · Módulo 4). Conteúdo próprio do M&M Estudos.
// Questões reais do ENEM: provas do INEP, resoluções nossas.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const pct = x => br(100 * x, 1) + '%';

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Casos favoráveis sobre casos possíveis</h1>
      <p class="au-abre">Probabilidade é uma fração: quantos resultados te servem, dividido por quantos podem acontecer, desde que todos sejam igualmente prováveis. E ela só aparece de verdade depois de muitas repetições.</p></header>
      <section class="cr-sim" aria-label="Lançar dados muitas vezes"><h3>Lance um dado muitas vezes e veja a frequência chegar a 1/6</h3>
        ${ctl('p1-n', 'Lançamentos', 1, 2000, 30)}
        <div id="p1-barras" style="display:flex;align-items:flex-end;gap:6px;height:120px"></div>
        <p class="au-formula" id="p1-conta"></p><button type="button" class="au-alt" id="p1-de-novo" style="max-width:220px">Lançar de novo</button></section>
      <section class="au-bloco"><h2>A definição</h2>
        <div class="au-filme" data-filme="urna" aria-label="Animação: urna com 3 vermelhas e 7 azuis"></div>
        <p><b>P(A) = casos favoráveis / casos possíveis</b>. Urna com 3 bolas vermelhas e 7 azuis: P(vermelha) = 3/10 = 30%. Sempre <b>0 ≤ P ≤ 1</b>: 0 é impossível, 1 é certo.</p>
        <p><b>Complementar:</b> P(não A) = 1 − P(A). Probabilidade de não sair 6 num dado: 5/6.</p></section>
      <section class="au-bloco"><h2>Espaço amostral</h2>
        <p>Liste (ou conte) todos os resultados possíveis. Dois dados: 6 × 6 = 36 resultados. Soma 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6/36 = <b>1/6</b>, a soma mais provável.</p>
        <p>Cuidado: "soma 2" e "soma 7" não são igualmente prováveis! As somas não formam o espaço equiprovável; os pares ordenados formam.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> P = favoráveis/possíveis com resultados equiprováveis. P(não A) = 1 − P(A).</p></section>
      ${P(perg('Num sorteio entre os números 1 a 50, a probabilidade de sair múltiplo de 7 é:', ['7/50', '1/7', '8/50', '7/49'], 0, 'Múltiplos: 7, 14, 21, 28, 35, 42, 49 → 7.') + perg('Lançando dois dados, a probabilidade de soma 11 é:', ['1/36', '2/36', '1/11', '11/36'], 1, '(5,6) e (6,5).'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>"E" multiplica, "ou" soma</h1>
      <p class="au-abre">Sair cara E depois cara: metade da metade. Tirar um rei OU uma dama: some as chances. As duas regras resolvem a maioria das questões, com dois cuidados.</p></header>
      <section class="cr-sim" aria-label="Árvore de probabilidades"><h3>Uma pergunta para 3 alunos: alguém sabe responder?</h3>
        ${ctl('p2-p', 'Chance de cada um saber (%)', 5, 95, 30)}${ctl('p2-n', 'Número de alunos', 1, 6, 3)}
        <div class="au-partes" role="img"><i id="p2-s"></i><i id="p2-ns"></i></div>
        <p class="au-formula" id="p2-conta"></p></section>
      <section class="au-bloco"><h2>Eventos independentes: multiplique</h2>
        <div class="au-filme" data-filme="moedas" aria-label="Animação: duas caras seguidas"></div>
        <p>P(A e B) = P(A) · P(B) quando um não afeta o outro. Duas caras seguidas: 1/2 · 1/2 = 1/4. <b>Sem reposição</b>, o segundo depende do primeiro: tirar 2 vermelhas de uma urna com 3 vermelhas e 7 azuis: 3/10 · 2/9 = 1/15.</p>
        <p><b>"Pelo menos um"</b> → complementar: 1 − P(nenhum). Pelo menos um de 3 alunos sabe (30% cada): 1 − 0,7³ = 1 − 0,343 = <b>65,7%</b>.</p></section>
      <section class="au-bloco"><h2>"Ou": some, mas não conte duas vezes</h2>
        <p>P(A ou B) = P(A) + P(B) − P(A e B). Carta de copas ou rei, num baralho de 52: 13/52 + 4/52 − 1/52 = 16/52 (o rei de copas estava nos dois).</p>
        <p><b>Exatamente k sucessos em n tentativas</b> (binomial): C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ. O C(n, k) conta em que posições os sucessos aparecem.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> "e" → multiplica (atenção à reposição); "ou" → soma e tira a interseção; "pelo menos um" → 1 − nenhum.</p></section>
      ${P(perg('Lançando uma moeda 3 vezes, a probabilidade de sair pelo menos uma cara é:', ['1/8', '3/8', '7/8', '1/2'], 2, '1 − (1/2)³ = 7/8.') + perg('Retirando 2 cartas sem reposição de um baralho de 52, P(dois ases) =', ['1/169', '1/221', '4/52', '2/52'], 1, '4/52 · 3/51 = 12/2 652 = 1/221.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Probabilidade condicional</h1>
      <p class="au-abre">"Sabendo que..." muda o espaço amostral. Se você sabe que o aluno não fala inglês, o total deixa de ser a escola inteira e passa a ser só quem não fala inglês.</p></header>
      <section class="cr-sim" aria-label="Exame com falso positivo"><h3>Um exame deu positivo. Qual a chance de ter a doença?</h3>
        ${ctl('p3-d', 'Pessoas doentes (%)', 1, 30, 2)}${ctl('p3-s', 'Acerta nos doentes (%)', 50, 100, 95)}${ctl('p3-f', 'Falso positivo nos saudáveis (%)', 1, 30, 10)}
        <div id="p3-grade" style="display:grid;grid-template-columns:repeat(20,1fr);gap:2px;max-width:340px;margin:8px auto"></div>
        <p class="au-formula" id="p3-conta"></p><div class="au-recado" id="p3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Reduza o universo</h2>
        <div class="au-filme" data-filme="condicional" aria-label="Animação: 1 200 alunos, só os que não falam inglês"></div>
        <p><b>P(A | B) = P(A e B) / P(B)</b>: dentro do grupo B, que fração também é A. Na prática: troque o total pelo tamanho do grupo dado.</p>
        <p>1 200 alunos; 600 falam inglês, 500 espanhol, 300 nenhum. Falam algum: 900 → ambos: 600 + 500 − 900 = 200. Não falam inglês: 600, dos quais falam espanhol 500 − 200 = 300. P = 300/600 = <b>1/2</b>.</p></section>
      <section class="au-bloco"><h2>Árvore com cenários</h2>
        <p>Chove (30%) → atrasa 50%; não chove (70%) → atrasa 25%. P(atrasar) = 0,3 · 0,5 + 0,7 · 0,25 = 0,15 + 0,175 = <b>0,325</b>. Multiplique ao longo de cada galho e some os galhos que levam ao resultado.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> "sabendo que" = novo total. Árvore: multiplica no galho, soma entre galhos.</p></section>
      ${P(perg('Numa turma, 60% são meninas; 30% das meninas e 20% dos meninos usam óculos. Sorteando alguém de óculos, a chance de ser menina é:', ['18%', '69%', '30%', '60%'], 1, 'Meninas de óculos: 0,18; meninos: 0,08. 0,18/0,26 ≈ 69%.') + perg('Lançaram um dado e saiu número par. A probabilidade de ser 6 é:', ['1/6', '1/3', '1/2', '1/4'], 1, 'Novo universo: 2, 4, 6.'))}`
  };

  const sims = {
    c1(raiz) {
      const n = $(raiz, 'p1-n'); let res = [];
      const rolar = () => { res = Array.from({ length: 2000 }, () => 1 + Math.floor(Math.random() * 6)); };
      const des = () => {
        const Nn = +n.value; $(raiz, 'p1-n-o').textContent = Nn;
        const c = [0, 0, 0, 0, 0, 0]; res.slice(0, Nn).forEach(r => c[r - 1]++);
        $(raiz, 'p1-barras').innerHTML = c.map((k, i) => `<div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:100%;text-align:center"><small>${br(100 * k / Nn, 0)}%</small><i style="height:${Math.min(100, 300 * k / Nn)}%;background:${COR.azul};border-radius:3px 3px 0 0"></i><small>${i + 1}</small></div>`).join('');
        const desvio = Math.max(...c.map(k => Math.abs(k / Nn - 1 / 6)));
        $(raiz, 'p1-conta').textContent = `Ideal: 16,7% cada. Maior desvio agora: ${br(100 * desvio, 1)} pontos. Quanto mais lançamentos, mais perto do 1/6.`;
      };
      rolar(); n.addEventListener('input', des); $(raiz, 'p1-de-novo').addEventListener('click', () => { rolar(); des(); }); des();
    },
    c2(raiz) {
      const p = $(raiz, 'p2-p'), n = $(raiz, 'p2-n');
      const des = () => {
        const Pp = +p.value / 100, Nn = +n.value; $(raiz, 'p2-p-o').textContent = p.value + '%'; $(raiz, 'p2-n-o').textContent = Nn;
        const nenhum = (1 - Pp) ** Nn, alguem = 1 - nenhum;
        const s = $(raiz, 'p2-s'), ns = $(raiz, 'p2-ns');
        s.style.width = 100 * alguem + '%'; s.style.background = COR.verde; s.textContent = 'alguém sabe ' + pct(alguem);
        ns.style.width = 100 * nenhum + '%'; ns.style.background = COR.vermelho; ns.textContent = nenhum > 0.12 ? 'ninguém ' + pct(nenhum) : '';
        $(raiz, 'p2-conta').textContent = `P(ninguém) = ${br(1 - Pp, 2)}^${Nn} = ${br(nenhum, 3)} → P(pelo menos um) = 1 − ${br(nenhum, 3)} = ${pct(alguem)}`;
      };
      p.addEventListener('input', des); n.addEventListener('input', des); des();
    },
    c3(raiz) {
      const d = $(raiz, 'p3-d'), s = $(raiz, 'p3-s'), f = $(raiz, 'p3-f');
      const des = () => {
        const D = +d.value / 100, S = +s.value / 100, F = +f.value / 100; $(raiz, 'p3-d-o').textContent = d.value + '%'; $(raiz, 'p3-s-o').textContent = s.value + '%'; $(raiz, 'p3-f-o').textContent = f.value + '%';
        const tot = 1000, doentes = Math.round(tot * D), vp = Math.round(doentes * S), fp = Math.round((tot - doentes) * F);
        const cel = 200, dc = Math.round(cel * D), vpc = Math.round(dc * S), fpc = Math.round((cel - dc) * F);
        $(raiz, 'p3-grade').innerHTML = Array.from({ length: cel }, (_, i) => { const doente = i < dc, pos = doente ? i < vpc : i - dc < fpc; return `<i title="${doente ? 'doente' : 'saudável'}, ${pos ? 'positivo' : 'negativo'}" style="aspect-ratio:1;border-radius:2px;background:${doente ? (pos ? COR.vermelho : COR.roxo) : pos ? COR.amarelo : 'var(--superficie-2)'}"></i>`; }).join('');
        const pr = vp / (vp + fp || 1);
        $(raiz, 'p3-conta').textContent = `Em 1 000 pessoas: ${doentes} doentes → ${vp} positivos verdadeiros; ${tot - doentes} saudáveis → ${fp} falsos positivos. P(doente | positivo) = ${vp}/(${vp} + ${fp}) = ${pct(pr)}`;
        $(raiz, 'p3-recado').textContent = pr < 0.5 ? 'Surpresa: mesmo com um exame bom, a maioria dos positivos é falso, porque a doença é rara.' : 'Com a doença mais comum (ou menos falsos positivos), um positivo vale mais.';
      };
      [d, s, f].forEach(e => e.addEventListener('input', des)); des();
    }
  };

  const filmes = {
    urna: { montar: p => ({ t: texto(p, '🔴🔴🔴🔵🔵🔵🔵🔵🔵🔵', 50, 26, 'au-medio'), u: texto(p, '', 50, 56, 'au-medio'), v: texto(p, '', 50, 84, 'au-pequeno') }), passos: [
      [2200, 'Uma urna: 3 vermelhas e 7 azuis. Todas com a mesma chance.'],
      [2600, 'Favoráveis (vermelhas): 3. Possíveis: 10.', a => por(a.u, { html: N('3/10', 'au-medio') })],
      [2800, 'P(vermelha) = <b>30%</b>. P(não vermelha) = 70%.', a => { por(a.u, { html: N('30%', 'au-medio au-certo-txt') }); por(a.v, { html: 'P(não A) = 1 − P(A)' }); }]] },
    moedas: { montar: p => ({ a: barra(p, '1ª: cara 1/2', 6, 26, 0, COR.azul), b: barra(p, '', 6, 52, 0, COR.verde), t: texto(p, '', 50, 82, 'au-medio') }), passos: [
      [2200, '1ª moeda: cara em metade dos casos.', a => largura(a.a, 44, 'cara 1/2')],
      [2600, 'Desses, a 2ª dá cara em metade de novo.', a => largura(a.b, 22, '1/4')],
      [2800, 'Cara <b>e</b> cara: 1/2 × 1/2 = <b>1/4</b>.', a => por(a.t, { html: N('1/4', 'au-medio au-certo-txt') })]] },
    condicional: { montar: p => ({ a: barra(p, '1 200 alunos', 6, 24, 88, COR.cinza), b: barra(p, '', 6, 50, 0, COR.azul), c: barra(p, '', 6, 76, 0, COR.verde) }), passos: [
      [2200, 'O universo inicial: 1 200 alunos.'],
      [2600, '"Sabendo que não fala inglês": o universo vira 600.', a => largura(a.b, 44, '600 sem inglês')],
      [2800, 'Destes, 300 falam espanhol: <b>300/600 = 1/2</b>.', a => largura(a.c, 22, '300 espanhol')]] }
  };

  const basico = [
    { t: 'Num dado, P(número maior que 4) =', a: ['1/3', '1/2', '2/3', '1/6'], c: 0, r: ['5 e 6: 2 de 6.', '<b>1/3</b>.'] },
    { t: 'P(A) = 0,35. P(não A) =', a: ['0,65', '0,35', '1,35', '0'], c: 0, r: ['1 − 0,35.', '<b>0,65</b>.'] },
    { t: 'Duas moedas: P(uma cara e uma coroa) =', a: ['1/2', '1/4', '1/3', '3/4'], c: 0, r: ['CK e KC de 4 resultados.', '<b>1/2</b>.'] },
    { t: 'Urna com 4 brancas e 6 pretas. Tirando 2 com reposição, P(duas brancas) =', a: ['4/25', '2/15', '2/5', '16/10'], c: 0, r: ['0,4 · 0,4.', '<b>0,16 = 4/25</b>.'] },
    { t: 'A mesma urna, sem reposição: P(duas brancas) =', a: ['2/15', '4/25', '1/5', '12/100'], c: 0, r: ['4/10 · 3/9 = 12/90.', '<b>2/15</b>.'] },
    { t: 'Dois dados: P(soma 7) =', a: ['1/6', '7/36', '1/12', '1/7'], c: 0, r: ['6 pares em 36.', '<b>1/6</b>.'] },
    { t: 'Sabendo que saiu número ímpar num dado, P(ser primo) =', a: ['2/3', '1/2', '1/3', '3/6'], c: 0, r: ['Universo 1, 3, 5; primos: 3 e 5.', '<b>2/3</b>.'] }
  ];
  const enem = [
    { t: 'Uma rifa tem 200 números. João comprou 8 e Maria 12. A probabilidade de um dos dois ganhar é:', a: ['10%', '4%', '6%', '20%', '0,48%'], c: 0, r: ['Eventos excludentes: 8 + 12 = 20 números.', '20/200 = <b>10%</b>.'] },
    { t: 'Um casal planeja 3 filhos. Supondo P(menino) = 1/2, a probabilidade de terem exatamente 2 meninas é:', a: ['3/8', '1/8', '1/4', '1/2', '2/3'], c: 0, r: ['MMH, MHM, HMM: 3 ordens, cada uma 1/8.', '= <b>3/8</b>.'] },
    { t: 'Um sistema de alarme tem 2 sensores independentes; cada um falha com probabilidade 0,1. O alarme falha só se os dois falharem. A probabilidade de o alarme funcionar é:', a: ['0,99', '0,9', '0,81', '0,01', '0,8'], c: 0, r: ['Falhar: 0,1 · 0,1 = 0,01.', 'Funcionar: <b>0,99</b>.'] },
    { t: 'Numa caixa há 5 lâmpadas, 2 queimadas. Testando 2 ao acaso, a probabilidade de ambas funcionarem é:', a: ['3/10', '9/25', '2/5', '3/5', '1/10'], c: 0, r: ['3/5 · 2/4 = 6/20.', '= <b>3/10</b>.'] },
    { t: 'Numa cidade, 40% dos dias de inverno são chuvosos. Num dia chuvoso, o trânsito trava com 70% de chance; num seco, 20%. A probabilidade de o trânsito travar num dia qualquer é:', a: ['40%', '45%', '90%', '28%', '12%'], c: 0, r: ['0,4 · 0,7 + 0,6 · 0,2 = 0,28 + 0,12.', '= <b>0,40 = 40%</b>.'] }
  ];
  const dificil = [
    { t: 'Em 40% dos dias chove. Com chuva, o trânsito trava em 70% dos dias; sem chuva, em 20%. Sabendo que hoje o trânsito travou, a probabilidade de ter chovido é:', a: ['70%', '28%', '40%', '30%', '56%'], c: 0, r: ['P(trava) = 0,4 · 0,7 + 0,6 · 0,2 = 0,40; P(chuva e trava) = 0,28.', 'P(chuva | trava) = 0,28/0,40.', '= <b>70%</b>.'] },
    { t: 'Quantas vezes, no mínimo, é preciso lançar uma moeda para que a chance de sair pelo menos uma cara passe de 95%?', a: ['5', '4', '20', '3', '10'], c: 0, r: ['1 − (1/2)ⁿ > 0,95 → (1/2)ⁿ < 0,05.', '(1/2)⁴ = 0,0625; (1/2)⁵ = 0,03125 → <b>5</b>.'] },
    { t: 'Num grupo de 3 pessoas, a probabilidade de pelo menos duas fazerem aniversário no mesmo mês (meses equiprováveis) é:', a: ['17/72', '1/12', '55/72', '1/4', '3/12'], c: 0, r: ['Todos diferentes: 12/12 · 11/12 · 10/12 = 1 320/1 728 = 55/72.', '1 − 55/72 = <b>17/72</b> (≈ 23,6%).'] },
    { t: 'Um exame detecta 90% dos doentes e dá falso positivo em 5% dos saudáveis. Numa população com 1% de doentes, a chance de um positivo ser doente é aproximadamente:', a: ['15%', '90%', '95%', '50%', '1%'], c: 0, r: ['Em 10 000: 100 doentes → 90 positivos; 9 900 saudáveis → 495 positivos.', '90/585 ≈ <b>15%</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2015 · Questão 142', 'Em uma central de atendimento, cem pessoas receberam senhas numeradas de 1 até 100. Uma das senhas é sorteada ao acaso.\n\nQual é a probabilidade de a senha sorteada ser um número de 1 a 20?',
      ['1/100', '19/100', '20/100', '21/100', '80/100'], 2, ['Casos possíveis: 100 senhas.', 'Favoráveis: de 1 a 20, inclusive os dois: 20 senhas.', '<b>20/100</b>. Resposta: C.'], 'Fazer 20 − 1 = 19 e esquecer de contar as pontas.'),
    cursoMM.real('ENEM 2015 · Questão 168', 'Em uma escola, a probabilidade de um aluno compreender e falar inglês é de 30%. Três alunos dessa escola, que estão em fase final de seleção de intercâmbio, aguardam, em uma sala, serem chamados para uma entrevista. Mas, ao invés de chamá-los um a um, o entrevistador entra na sala e faz, oralmente, uma pergunta em inglês que pode ser respondida por qualquer um dos alunos.\n\nA probabilidade de o entrevistador ser entendido e ter sua pergunta oralmente respondida em inglês é',
      ['23,7%', '30,0%', '44,1%', '65,7%', '90,0%'], 3, ['Basta que pelo menos um saiba: use o complementar.', 'Nenhum sabe: 0,7 · 0,7 · 0,7 = 0,343.', 'Pelo menos um: 1 − 0,343 = 0,657 = <b>65,7%</b>. Resposta: D.'], 'Somar 30% + 30% + 30% = 90%.'),
    cursoMM.real('ENEM 2017 · Questão 179', 'Um morador de uma região metropolitana tem 50% de probabilidade de atrasar-se para o trabalho quando chove na região; caso não chova, sua probabilidade de atraso é de 25%. Para um determinado dia, o serviço de meteorologia estima em 30% a probabilidade da ocorrência de chuva nessa região.\n\nQual é a probabilidade de esse morador se atrasar para o serviço no dia para o qual foi dada a estimativa de chuva?',
      ['0,075', '0,150', '0,325', '0,600', '0,800'], 2, ['Galho "chove e atrasa": 0,3 · 0,5 = 0,15.', 'Galho "não chove e atrasa": 0,7 · 0,25 = 0,175.', 'Soma: <b>0,325</b>. Resposta: C.'], 'Considerar só o galho da chuva (0,150).'),
    cursoMM.real('ENEM 2013 · Questão 150', 'Numa escola com 1 200 alunos foi realizada uma pesquisa sobre o conhecimento desses em duas línguas estrangeiras, inglês e espanhol.\n\nNessa pesquisa constatou-se que 600 alunos falam inglês, 500 falam espanhol e 300 não falam qualquer um desses idiomas.\n\nEscolhendo-se um aluno dessa escola ao acaso e sabendo-se que ele não fala inglês, qual a probabilidade de que esse aluno fale espanhol?',
      ['1/2', '5/8', '1/4', '5/6', '5/14'], 0, ['Falam pelo menos um idioma: 1 200 − 300 = 900. Ambos: 600 + 500 − 900 = 200.', 'Não falam inglês: 600. Destes, falam espanhol: 500 − 200 = 300.', '300/600 = <b>1/2</b>. Resposta: A.'], 'Usar 500/600 sem tirar quem fala os dois idiomas.'),
    cursoMM.real('ENEM 2009 · Questão 145', 'O controle de qualidade de uma empresa fabricante de telefones celulares aponta que a probabilidade de um aparelho de determinado modelo apresentar defeito de fabricação é de 0,2%. Se uma loja acaba de vender 4 aparelhos desse modelo para um cliente, qual é a probabilidade de esse cliente sair da loja com exatamente dois aparelhos defeituosos?',
      ['2 × (0,2%)⁴', '4 × (0,2%)²', '6 × (0,2%)² × (99,8%)²', '4 × (0,2%)', '6 × (0,2%) × (99,8%)'], 2,
      ['Uma ordem específica (D, D, B, B): (0,2%)² · (99,8%)².', 'Em quantas posições ficam os 2 defeituosos entre 4: C₄,₂ = 6.', '<b>6 × (0,2%)² × (99,8%)²</b>. Resposta: C.'], 'Esquecer os aparelhos bons (99,8%)² ou o fator 6.')
  ];

  cursoMM.definir('probabilidade', {
    rotulo: 'Matemática · Módulo 4 · Curso completo', titulo: 'Probabilidade', icone: '🎯',
    abre: 'Favoráveis sobre possíveis, complementar, "e" multiplica e "ou" soma, com e sem reposição, binomial, condicional e o paradoxo do falso positivo.',
    caps: [['c1', '🎲', 'Favoráveis sobre possíveis', 13], ['c2', '🌳', '"E", "ou" e "pelo menos um"', 15], ['c3', '🔍', 'Probabilidade condicional', 15]],
    paginas, sims, filmes, basico, enem, dificil, reais,
    final: [basico[4], basico[6], enem[1], enem[4], dificil[0], dificil[1], reais[1], reais[3]],
    revisao: { centro: 'PROBABILIDADE', mapa: [['P(A)', 'favoráveis/possíveis'], ['Complementar', '1 − P(A)'], ['"E"', 'multiplica'], ['"Ou"', 'soma − interseção'], ['Pelo menos um', '1 − nenhum'], ['Sabendo que', 'novo universo']],
      resumo: [['Sem reposição', 'o total diminui'], ['Exatamente k de n', 'C(n,k) pᵏ (1 − p)ⁿ⁻ᵏ'], ['Árvore', 'multiplica no galho, soma galhos'], ['P(A|B)', 'P(A e B)/P(B)'], ['Dois dados', '36 pares'], ['Soma mais provável (2 dados)', '7'], ['Doença rara', 'positivo vale pouco']],
      armadilhas: ['Somar chances de eventos independentes ("e").', 'Esquecer que sem reposição o total muda.', 'Usar o total geral quando o enunciado diz "sabendo que".', 'Esquecer o fator C(n,k) em "exatamente k".'] }
  });
})();
