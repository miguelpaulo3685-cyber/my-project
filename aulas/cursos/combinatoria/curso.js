// Curso de Análise combinatória (Matemática · Módulo 4). Conteúdo próprio do M&M Estudos.
// Questões reais do ENEM: provas do INEP, resoluções nossas.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const fat = n => (n <= 1 ? 1 : n * fat(n - 1));
  const C = (n, k) => fat(n) / (fat(k) * fat(n - k));
  const A = (n, k) => fat(n) / fat(n - k);
  const f = n => n.toLocaleString('pt-BR');

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>O princípio multiplicativo</h1>
      <p class="au-abre">3 camisetas e 4 bermudas dão 12 roupas diferentes. Quando uma escolha é feita em etapas independentes, multiplica-se o número de opções de cada etapa. Toda a combinatória sai daqui.</p></header>
      <section class="cr-sim" aria-label="Árvore de possibilidades"><h3>Monte looks: quantas combinações?</h3>
        ${ctl('c1-a', 'Camisetas', 1, 5, 3)}${ctl('c1-b', 'Bermudas', 1, 4, 2)}${ctl('c1-c', 'Tênis', 1, 3, 2)}
        <div id="c1-arv" style="display:flex;flex-wrap:wrap;gap:4px;font-size:.8rem"></div><p class="au-formula" id="c1-conta"></p></section>
      <section class="au-bloco"><h2>A árvore</h2>
        <div class="au-filme" data-filme="arvore" aria-label="Animação: árvore de 3 × 2 escolhas"></div>
        <p>Cada camiseta abre um galho para cada bermuda: 3 × 2 = 6 caminhos. Com 2 tênis, cada caminho se divide de novo: 6 × 2 = 12. <b>Princípio fundamental da contagem (PFC):</b> etapas independentes → multiplique.</p></section>
      <section class="au-bloco"><h2>Senhas e placas</h2>
        <p>Senha de 4 dígitos (0 a 9) com repetição: 10 × 10 × 10 × 10 = <b>10 000</b>. Sem repetição: 10 × 9 × 8 × 7 = 5 040. Placa com 3 letras e 4 números: 26³ × 10⁴.</p>
        <p><b>Comece pela restrição:</b> número de 3 algarismos, par e distinto. Comece pelo último (que tem restrição) e cuidado com o zero na frente.</p>
        <p><b>"Ou" soma, "e" multiplica:</b> ir de ônibus (3 linhas) <b>ou</b> metrô (2 linhas) = 5 jeitos. Ir de ônibus <b>e depois</b> metrô = 6.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> desenhe os tracinhos das etapas, escreva quantas opções cabem em cada um e multiplique. Restrições primeiro.</p></section>
      ${P(perg('Um restaurante tem 4 entradas, 5 pratos e 3 sobremesas. Quantas refeições completas diferentes?', ['12', '60', '20', '35'], 1, '4 × 5 × 3.') + perg('Quantas senhas de 3 letras distintas (26 letras)?', ['17 576', '15 600', '78', '2 600'], 1, '26 × 25 × 24.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Permutações e anagramas</h1>
      <p class="au-abre">De quantos jeitos 5 pessoas fazem uma fila? 5 × 4 × 3 × 2 × 1 = 120. Esse produto tem nome, fatorial, e cresce mais rápido que qualquer potência.</p></header>
      <section class="cr-sim" aria-label="Anagramas"><h3>Anagramas: digite uma palavra</h3>
        <div class="au-controle"><label for="c2-p">Palavra</label><input id="c2-p" type="text" value="ARARA" maxlength="10" autocomplete="off" style="text-transform:uppercase"></div>
        <div class="cr-trio"><div><small>Letras</small><span class="cr-num" id="c2-n"></span></div><div><small>Repetições</small><span class="cr-num" id="c2-r" style="font-size:.9rem"></span></div><div><small>Anagramas</small><span class="cr-num" id="c2-a"></span></div></div>
        <p class="au-formula" id="c2-conta"></p></section>
      <section class="au-bloco"><h2>Fatorial e permutação</h2>
        <div class="au-filme" data-filme="fila" aria-label="Animação: 3 pessoas em fila, 6 jeitos"></div>
        <p><b>n! = n · (n − 1) · ... · 1</b>, com 0! = 1. Permutar n objetos distintos: <b>Pₙ = n!</b>. Anagramas de AMOR: 4! = 24.</p></section>
      <section class="au-bloco"><h2>Com repetição e com restrição</h2>
        <p><b>Letras repetidas:</b> divida pelas trocas que não mudam nada. ARARA tem 5 letras com A×3 e R×2: 5!/(3! · 2!) = <b>10</b>.</p>
        <p><b>Grudadas:</b> "anagramas de LIVRO com L e I juntas": trate LI como um bloco → 4! · 2! (o bloco pode ser LI ou IL) = 48.</p>
        <p><b>Começando com vogal:</b> fixe a posição com restrição primeiro.</p>
        <p><b>Permutação circular:</b> n pessoas numa mesa redonda: (n − 1)!, porque girar não muda a disposição.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> ordenar tudo = n!. Repetidas: divida pelos fatoriais das repetições. Juntas: vire bloco.</p></section>
      ${P(perg('Anagramas de BANANA:', ['720', '60', '120', '36'], 1, '6!/(3! · 2!) = 720/12 = 60.') + perg('De quantos jeitos 5 amigos sentam numa mesa redonda?', ['120', '24', '60', '5'], 1, '(5 − 1)! = 24.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>A ordem importa? Arranjo ou combinação</h1>
      <p class="au-abre">Escolher presidente e vice entre 10 é diferente de escolher uma dupla de 10. Na primeira, trocar a ordem muda o resultado; na segunda, não. Essa é a pergunta que decide tudo.</p></header>
      <section class="cr-sim" aria-label="Arranjo e combinação"><h3>Escolha k de n: com ordem e sem ordem</h3>
        ${ctl('c3-n', 'n (total)', 2, 12, 6)}${ctl('c3-k', 'k (escolhidos)', 1, 6, 3)}
        <div class="cr-trio"><div><small>Com ordem (arranjo)</small><span class="cr-num" id="c3-a"></span></div><div><small>Sem ordem (combinação)</small><span class="cr-num" id="c3-c"></span></div><div><small>Cada grupo foi contado</small><span class="cr-num" id="c3-x"></span></div></div>
        <p class="au-formula" id="c3-conta"></p></section>
      <section class="au-bloco"><h2>O teste da troca</h2>
        <div class="au-filme" data-filme="troca" aria-label="Animação: Ana e Bia, presidente e vice"></div>
        <p>Pegue uma resposta e troque dois elementos de lugar. <b>Mudou</b> (presidente Ana, vice Bia ≠ presidente Bia, vice Ana)? A ordem importa: <b>arranjo</b>, Aₙ,ₖ = n!/(n − k)!. <b>Não mudou</b> (a dupla Ana e Bia é a mesma)? <b>Combinação</b>, Cₙ,ₖ = n!/(k!(n − k)!).</p></section>
      <section class="au-bloco"><h2>Exemplos típicos</h2>
        <ul class="au-pegadinhas"><li><b>Combinação:</b> comissões, grupos, times, apertos de mão, saladas de frutas, jogos da Mega-Sena, diagonais e triângulos com pontos.</li><li><b>Arranjo:</b> pódios, cargos diferentes, senhas, números, placas.</li></ul>
        <p>Combinação = arranjo ÷ k!, porque cada grupo de k aparece k! vezes no arranjo. C₁₀,₂ = 90/2 = 45 duplas.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> troque dois elementos: se muda, é arranjo; se não muda, é combinação (divida por k!).</p></section>
      ${P(perg('Numa turma de 20, de quantos modos se escolhe uma comissão de 3 alunos?', ['6 840', '1 140', '60', '8 000'], 1, 'C₂₀,₃ = 20 · 19 · 18 / 6 = 1 140.') + perg('8 corredores disputam ouro, prata e bronze. Quantos pódios possíveis?', ['56', '336', '512', '24'], 1, 'A₈,₃ = 8 · 7 · 6 = 336.'))}`,
    c4: `<header><div class="au-trilha">Aprender · Capítulo 4</div><h1>Problemas com restrições</h1>
      <p class="au-abre">"Pelo menos um", "nunca juntos", "exatamente dois". As questões de combinatória do ENEM são sobre restrições. Duas ferramentas resolvem quase todas: dividir em casos e contar o complementar.</p></header>
      <section class="cr-sim" aria-label="Pelo menos um"><h3>Comissão de 3 com pelo menos 1 mulher</h3>
        ${ctl('c4-h', 'Homens', 1, 8, 5)}${ctl('c4-m', 'Mulheres', 1, 8, 4)}
        <ol class="au-passos" id="c4-passos"></ol></section>
      <section class="au-bloco"><h2>Complementar: total menos o proibido</h2>
        <div class="au-filme" data-filme="complementar" aria-label="Animação: total menos só homens"></div>
        <p>"Pelo menos uma mulher" = todas as comissões <b>menos</b> as que têm só homens. Com 5 homens e 4 mulheres: C₉,₃ − C₅,₃ = 84 − 10 = <b>74</b>. Muito mais rápido que somar os casos 1, 2 e 3 mulheres.</p></section>
      <section class="au-bloco"><h2>Dividir em casos</h2>
        <p>"Exatamente 2 mulheres": C₄,₂ × C₅,₁ = 6 × 5 = 30 (escolhe as mulheres <b>e</b> o homem: multiplica). Casos diferentes que não se misturam se <b>somam</b>.</p>
        <p><b>"Não podem ficar juntos":</b> total − juntos. Dois canhotos não podem formar dupla: todas as divisões em duplas menos as que juntam os dois.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> "pelo menos" e "nunca juntos" → complementar. "Exatamente" → escolhe cada grupo e multiplica.</p></section>
      ${P(perg('Com 6 rapazes e 4 moças, quantas comissões de 3 têm pelo menos uma moça?', ['100', '120', '96', '20'], 0, 'C₁₀,₃ − C₆,₃ = 120 − 20 = 100.') + perg('De quantos modos 5 pessoas fazem fila com A e B sempre juntos?', ['48', '24', '120', '72'], 0, 'Bloco AB: 4! · 2! = 48.'))}`
  };

  const sims = {
    c1(raiz) {
      const a = $(raiz, 'c1-a'), b = $(raiz, 'c1-b'), c = $(raiz, 'c1-c');
      const cam = ['🔴', '🔵', '🟢', '🟡', '🟣'], ber = ['⬛', '⬜', '🟫', '🟧'], ten = ['👟', '🥾', '👞'];
      const des = () => {
        const Aa = +a.value, B = +b.value, Cc = +c.value; [a, b, c].forEach(e => { $(raiz, e.id + '-o').textContent = e.value; });
        const looks = []; for (let i = 0; i < Aa; i++) for (let j = 0; j < B; j++) for (let k = 0; k < Cc; k++) looks.push(cam[i] + ber[j] + ten[k]);
        $(raiz, 'c1-arv').innerHTML = looks.map(l => `<span style="padding:2px 4px;border-radius:6px;background:var(--superficie-2)">${l}</span>`).join('');
        $(raiz, 'c1-conta').textContent = `${Aa} × ${B} × ${Cc} = ${Aa * B * Cc} looks diferentes`;
      };
      [a, b, c].forEach(e => e.addEventListener('input', des)); des();
    },
    c2(raiz) {
      const p = $(raiz, 'c2-p');
      const des = () => {
        const w = (p.value || '').toUpperCase().replace(/[^A-ZÁÉÍÓÚÂÊÔÃÕÇ]/g, '').slice(0, 10);
        const cont = new Map(); [...w].forEach(l => cont.set(l, (cont.get(l) || 0) + 1));
        const rep = [...cont].filter(([, k]) => k > 1);
        const n = w.length, tot = n ? fat(n) / rep.reduce((s, [, k]) => s * fat(k), 1) : 0;
        $(raiz, 'c2-n').textContent = n; $(raiz, 'c2-r').textContent = rep.length ? rep.map(([l, k]) => `${l}×${k}`).join(' ') : 'nenhuma';
        $(raiz, 'c2-a').textContent = f(tot);
        $(raiz, 'c2-conta').textContent = n ? `${n}!${rep.length ? ' / (' + rep.map(([, k]) => k + '!').join(' · ') + ')' : ''} = ${f(fat(n))}${rep.length ? ' / ' + f(rep.reduce((s, [, k]) => s * fat(k), 1)) : ''} = ${f(tot)}` : 'Digite uma palavra.';
      };
      p.addEventListener('input', des); des();
    },
    c3(raiz) {
      const n = $(raiz, 'c3-n'), k = $(raiz, 'c3-k');
      const des = () => {
        const Nn = +n.value; k.max = Math.min(6, Nn); const K = Math.min(+k.value, Nn); $(raiz, 'c3-n-o').textContent = Nn; $(raiz, 'c3-k-o').textContent = K;
        $(raiz, 'c3-a').textContent = f(A(Nn, K)); $(raiz, 'c3-c').textContent = f(C(Nn, K)); $(raiz, 'c3-x').textContent = `${K}! = ${fat(K)} vezes`;
        $(raiz, 'c3-conta').textContent = `A = ${Array.from({ length: K }, (_, i) => Nn - i).join(' × ')} = ${f(A(Nn, K))}; C = A ÷ ${K}! = ${f(C(Nn, K))}`;
      };
      n.addEventListener('input', des); k.addEventListener('input', des); des();
    },
    c4(raiz) {
      const h = $(raiz, 'c4-h'), m = $(raiz, 'c4-m');
      const des = () => {
        const H = +h.value, M = +m.value; $(raiz, 'c4-h-o').textContent = H; $(raiz, 'c4-m-o').textContent = M;
        const tot = C(H + M, 3), sh = H >= 3 ? C(H, 3) : 0;
        $(raiz, 'c4-passos').innerHTML = [`Total de comissões: C${H + M},3 = ${f(tot)}`, `Só homens (proibidas): ${H >= 3 ? `C${H},3 = ${sh}` : 'impossível com menos de 3 homens = 0'}`, `Pelo menos 1 mulher: ${f(tot)} − ${sh} = <b>${f(tot - sh)}</b>`, `Conferindo por casos: 1 mulher ${f(M * C(H, 2))} + 2 mulheres ${f(C(M, 2) * H)} + 3 mulheres ${f(M >= 3 ? C(M, 3) : 0)} = ${f(M * C(H, 2) + C(M, 2) * H + (M >= 3 ? C(M, 3) : 0))}`].map(t => `<li>${t}</li>`).join('');
      };
      h.addEventListener('input', des); m.addEventListener('input', des); des();
    }
  };

  const filmes = {
    arvore: { montar: p => ({ a: barra(p, 'camiseta 🔴', 6, 20, 0, COR.vermelho), b: barra(p, 'camiseta 🔵', 6, 44, 0, COR.azul), c: barra(p, 'camiseta 🟢', 6, 68, 0, COR.verde), t: texto(p, '', 50, 90, 'au-medio') }), passos: [
      [2200, '3 camisetas.', a => { largura(a.a, 30, '🔴'); largura(a.b, 30, '🔵'); largura(a.c, 30, '🟢'); }],
      [2600, 'Cada uma combina com 2 bermudas: 2 galhos para cada.', a => { largura(a.a, 60, '🔴⬛ · 🔴⬜'); largura(a.b, 60, '🔵⬛ · 🔵⬜'); largura(a.c, 60, '🟢⬛ · 🟢⬜'); }],
      [2800, '3 × 2 = <b>6 looks</b>. Etapas independentes: multiplica.', a => por(a.t, { html: N('3 × 2 = 6', 'au-medio au-certo-txt') })]] },
    fila: { montar: p => ({ t: texto(p, 'A B C', 50, 20, 'au-medio'), u: texto(p, '', 50, 48, 'au-pequeno'), v: texto(p, '', 50, 76, 'au-medio') }), passos: [
      [2200, '1º lugar: 3 opções. 2º: sobram 2. 3º: sobra 1.', a => por(a.u, { html: '3 × 2 × 1' })],
      [2600, 'ABC · ACB · BAC · BCA · CAB · CBA.', a => por(a.u, { html: 'ABC · ACB · BAC · BCA · CAB · CBA' })],
      [2800, '3! = <b>6</b> filas.', a => por(a.v, { html: N('3! = 6', 'au-medio au-certo-txt') })]] },
    troca: { montar: p => ({ t: texto(p, 'Ana e Bia', 50, 18, 'au-medio'), u: texto(p, '', 50, 46, 'au-pequeno'), v: texto(p, '', 50, 74, 'au-pequeno') }), passos: [
      [2400, 'Cargos: presidente Ana / vice Bia ≠ presidente Bia / vice Ana.', a => por(a.u, { html: N('ordem importa → arranjo', 'au-medio au-cor-d') })],
      [2600, 'Dupla para um trabalho: Ana e Bia = Bia e Ana.', a => por(a.v, { html: N('ordem não importa → combinação', 'au-medio au-certo-txt') })],
      [2600, 'Na combinação, divide pelas k! ordens de cada grupo.']] },
    complementar: { montar: p => ({ a: barra(p, 'todas: C(9,3) = 84', 6, 30, 84, COR.azul), b: barra(p, '', 6, 54, 0, COR.vermelho), t: texto(p, '', 50, 84, 'au-medio') }), passos: [
      [2200, 'Todas as comissões de 3 entre 9 pessoas: 84.'],
      [2600, 'Proibidas: só homens, C(5,3) = 10.', a => largura(a.b, 10, '10')],
      [2800, '84 − 10 = <b>74</b> com pelo menos uma mulher.', a => por(a.t, { html: N('74', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: '5! =', a: ['25', '120', '60', '15'], c: 1, r: ['5 · 4 · 3 · 2 · 1.', '<b>120</b>.'] },
    { t: 'Quantos números de 3 algarismos distintos podem ser formados com 1, 2, 3, 4, 5?', a: ['60', '125', '10', '15'], c: 0, r: ['5 · 4 · 3.', '<b>60</b>.'] },
    { t: 'Anagramas de CASA:', a: ['24', '12', '6', '4'], c: 1, r: ['4!/2!.', '<b>12</b>.'] },
    { t: 'C₇,₂ =', a: ['42', '21', '14', '49'], c: 1, r: ['7 · 6/2.', '<b>21</b>.'] },
    { t: 'Numa festa com 10 pessoas, cada uma aperta a mão de todas as outras uma vez. Quantos apertos?', a: ['45', '90', '100', '20'], c: 0, r: ['Pares sem ordem: C₁₀,₂.', '<b>45</b>.'] },
    { t: 'Quantos anagramas de PATO começam com vogal?', a: ['12', '6', '24', '18'], c: 0, r: ['1ª letra: A ou O (2); resto: 3!.', '2 · 6 = <b>12</b>.'] },
    { t: 'Um cofre tem senha de 3 dígitos (0 a 9), podendo repetir. Quantas senhas?', a: ['1 000', '720', '999', '30'], c: 0, r: ['10 · 10 · 10.', '<b>1 000</b>.'] }
  ];
  const enem = [
    { t: 'Uma lanchonete monta sanduíches com 1 tipo de pão (3 opções), 1 recheio (5 opções) e 2 molhos diferentes entre 4. Quantos sanduíches diferentes?', a: ['90', '60', '180', '120', '24'], c: 0, r: ['Molhos: C₄,₂ = 6 (a ordem dos molhos não importa).', '3 · 5 · 6 = <b>90</b>.'], armadilha: 'Contar os molhos com ordem (4 · 3 = 12) e chegar a 180.' },
    { t: 'Numa eleição de grêmio, 12 alunos concorrem a presidente, vice e tesoureiro (cargos distintos). Quantas chapas possíveis?', a: ['1 320', '220', '1 728', '36', '660'], c: 0, r: ['Cargos diferentes: ordem importa.', '12 · 11 · 10 = <b>1 320</b>.'] },
    { t: 'Quantos triângulos podem ser formados com vértices em 8 pontos de uma circunferência?', a: ['56', '336', '24', '512', '28'], c: 0, r: ['Escolher 3 pontos (ordem não importa).', 'C₈,₃ = <b>56</b>.'] },
    { t: 'Uma pessoa vai pintar 4 paredes, cada uma de uma cor, tendo 6 cores e sem repetir. De quantos modos?', a: ['360', '15', '1 296', '24', '720'], c: 0, r: ['Paredes diferentes: ordem importa.', '6 · 5 · 4 · 3 = <b>360</b>.'] },
    { t: 'Na Mega-Sena se escolhem 6 dezenas de 60. Uma aposta com 7 dezenas equivale a quantas apostas simples?', a: ['7', '42', '6', '49', '13'], c: 0, r: ['Quantos grupos de 6 cabem em 7 dezenas: C₇,₆.', '= <b>7</b>.'] }
  ];
  const dificil = [
    { t: 'Quantos números pares de 3 algarismos distintos existem (de 100 a 999)?', a: ['328', '360', '450', '320', '288'], c: 0, r: ['Terminando em 0: 9 · 8 = 72. Terminando em 2, 4, 6 ou 8: 4 · 8 · 8 = 256 (o 1º não pode ser 0 nem o último).', '72 + 256 = <b>328</b>.'] },
    { t: 'Quantos anagramas de LIVRO têm as vogais I e O juntas?', a: ['48', '24', '120', '12', '96'], c: 0, r: ['Bloco IO: 4 elementos → 4!; bloco pode ser IO ou OI.', '24 · 2 = <b>48</b>.'] },
    { t: 'De um grupo de 5 professores e 6 alunos, quantas comissões de 4 com exatamente 2 professores?', a: ['150', '330', '60', '25', '300'], c: 0, r: ['C₅,₂ · C₆,₂ = 10 · 15.', '= <b>150</b>.'] },
    { t: 'Um polígono convexo de 10 lados tem quantas diagonais?', a: ['35', '45', '70', '90', '20'], c: 0, r: ['Pares de vértices: C₁₀,₂ = 45, menos os 10 lados.', '= <b>35</b>.'] },
    { t: 'Quantos caminhos mínimos existem numa grade de 4 quarteirões para a direita e 3 para cima?', a: ['35', '12', '7', '24', '210'], c: 0, r: ['Todo caminho tem 7 passos: 4 D e 3 C. Anagramas de DDDDCCC.', '7!/(4! · 3!) = <b>35</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2019 · Questão 156', 'Durante suas férias, oito amigos, dos quais dois são canhotos, decidem realizar um torneio de vôlei de praia.\n\nEles precisam formar quatro duplas para a realização do torneio. Nenhuma dupla pode ser formada por dois jogadores canhotos.\n\nDe quantas maneiras diferentes podem ser formadas essas quatro duplas?',
      ['69', '70', '90', '104', '105'], 2,
      ['Total de divisões de 8 pessoas em 4 duplas: o 1º escolhe parceiro (7), o próximo livre (5), depois 3, depois 1: 7 · 5 · 3 · 1 = 105.', 'Proibidas: os dois canhotos juntos. Os outros 6 formam 3 duplas: 5 · 3 · 1 = 15.', '105 − 15 = <b>90</b>. Resposta: C.'], 'Esquecer de tirar as divisões com os canhotos juntos (105).'),
    cursoMM.real('ENEM 2025 · Questão 175', 'Um pai comprou oito presentes diferentes (dentre os quais, uma bicicleta e um celular) para dar a seus três filhos. Ele pretende distribuir os presentes de modo que o filho mais velho e o mais novo recebam três presentes cada um, e o do meio receba os dois presentes restantes. O mais velho ganhará, entre seus presentes, ou uma bicicleta ou um celular, mas não ambos.\n\nDe quantas maneiras distintas a distribuição dos presentes pode ser feita?',
      ['36', '53', '300', '360', '560'], 2,
      ['Mais velho: escolhe bicicleta ou celular (2 modos) e mais 2 entre os 6 presentes comuns: 2 · C₆,₂ = 2 · 15 = 30.', 'Sobram 5 presentes. O mais novo leva 3: C₅,₃ = 10. O do meio leva os 2 restantes (1 modo).', '30 · 10 = <b>300</b>. Resposta: C.'], 'Esquecer o fator 2 (bicicleta ou celular) e chegar a 150, ou somar em vez de multiplicar.')
  ];

  cursoMM.definir('combinatoria', {
    rotulo: 'Matemática · Módulo 4 · Curso completo', titulo: 'Análise combinatória', icone: '🎲',
    abre: 'Princípio multiplicativo, fatorial, anagramas com repetição, o teste da troca para arranjo e combinação, e restrições com complementar e casos.',
    caps: [['c1', '🌳', 'Princípio multiplicativo', 13], ['c2', '🔤', 'Permutações e anagramas', 14], ['c3', '🔀', 'Arranjo ou combinação', 15], ['c4', '🚫', 'Restrições', 15]],
    paginas, sims, filmes, basico, enem, dificil, reais,
    final: [basico[2], basico[4], enem[0], enem[1], dificil[0], dificil[2], reais[0], reais[1]],
    revisao: { centro: 'COMBINATÓRIA', mapa: [['PFC', 'etapas: multiplica'], ['"Ou"', 'soma'], ['n!', 'ordenar tudo'], ['Repetidas', 'divide pelos fatoriais'], ['Ordem importa', 'arranjo'], ['Não importa', 'combinação']],
      resumo: [['Aₙ,ₖ', 'n!/(n − k)!'], ['Cₙ,ₖ', 'n!/(k!(n − k)!)'], ['Circular', '(n − 1)!'], ['Juntos', 'bloco × trocas internas'], ['Pelo menos um', 'total − nenhum'], ['Exatamente', 'escolhe cada grupo e multiplica'], ['Caminhos na grade', 'anagrama de D e C']],
      armadilhas: ['Usar arranjo para grupos (comissões, times).', 'Esquecer o zero na primeira posição de um número.', 'Somar casos que deviam multiplicar ("e").', 'Não começar pela posição com restrição.'] }
  });
})();
