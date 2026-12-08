// Curso de Múltiplos, divisores, primos, MMC e MDC (Matemática · Módulo 1). Conteúdo próprio do M&M Estudos.
// Questão real do ENEM: prova do INEP, resolução nossa.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const mdc = (a, b) => (b ? mdc(b, a % b) : a);
  const mmc = (a, b) => a / mdc(a, b) * b;
  const sup = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  const fatora = n => { const f = []; for (let p = 2; p * p <= n; p++) while (n % p === 0) { f.push(p); n /= p; } if (n > 1) f.push(n); return f; };
  const agrupa = f => { const m = new Map(); f.forEach(p => m.set(p, (m.get(p) || 0) + 1)); return [...m]; };
  const escreve = n => n < 2 ? String(n) : agrupa(fatora(n)).map(([p, e]) => e > 1 ? p + sup(e) : p).join(' · ');

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Múltiplos, divisores e critérios</h1>
      <p class="au-abre">"Divide certinho" é a ideia de divisor. Com retângulos dá para ver: os divisores de um número são todos os jeitos de arrumá-lo em linhas e colunas iguais.</p></header>
      <section class="cr-sim" aria-label="Retângulos de divisores"><h3>Arrume n quadradinhos em retângulos</h3>
        ${ctl('v1-n', 'n', 2, 60, 12)}
        <div id="v1-ret" style="display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end;min-height:120px"></div>
        <p class="au-formula" id="v1-conta"></p><div class="au-recado" id="v1-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Múltiplo e divisor são a mesma relação</h2>
        <div class="au-filme" data-filme="retangulos" aria-label="Animação: 12 quadradinhos em 1×12, 2×6, 3×4"></div>
        <p>12 = 3 × 4. Então 3 e 4 são <b>divisores</b> de 12, e 12 é <b>múltiplo</b> de 3 e de 4. Os divisores de 12 são 1, 2, 3, 4, 6 e 12: cada um tem um par (1·12, 2·6, 3·4). Os múltiplos de 3 são infinitos: 0, 3, 6, 9, 12...</p></section>
      <section class="au-bloco"><h2>Critérios de divisibilidade</h2>
        <div class="au-quadro"><div><b>por 2</b>termina em par</div><div><b>por 3</b>soma dos algarismos divisível por 3</div><div><b>por 4</b>os dois últimos formam múltiplo de 4</div><div><b>por 5</b>termina em 0 ou 5</div><div><b>por 6</b>por 2 e por 3</div><div><b>por 9</b>soma dos algarismos divisível por 9</div><div><b>por 10</b>termina em 0</div></div>
        <p>Exemplo: 4 518 → soma 18: divisível por 3 e por 9; termina em 8: por 2; logo também por 6.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> divisores aparecem aos pares; critérios evitam fazer a conta.</p></section>
      ${P(perg('Qual destes é divisível por 9?', ['1 234', '3 627', '4 500 001', '8 888'], 1, '3 + 6 + 2 + 7 = 18, divisível por 9.') + perg('Quantos divisores positivos tem 18?', ['3', '6', '9', '4'], 1, '1, 2, 3, 6, 9, 18.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Números primos e fatoração</h1>
      <p class="au-abre">Primos são os "átomos" dos números: todo número se escreve de um único jeito como produto de primos. Com a fatoração, dá para contar divisores sem listar um por um.</p></header>
      <section class="cr-sim" aria-label="Fatoração e número de divisores"><h3>Fatore e conte os divisores pela fórmula</h3>
        ${ctl('v2-n', 'n', 2, 360, 72)}
        <div class="cr-trio"><div><small>Fatorado</small><span class="cr-num" id="v2-f"></span></div><div><small>Nº de divisores</small><span class="cr-num" id="v2-d"></span></div><div><small>É primo?</small><span class="cr-num" id="v2-p"></span></div></div>
        <p class="au-formula" id="v2-conta"></p></section>
      <section class="au-bloco"><h2>Primos e a árvore de fatores</h2>
        <div class="au-filme" data-filme="arvore" aria-label="Animação: 72 = 2³ · 3²"></div>
        <p>Um <b>primo</b> tem exatamente dois divisores: 1 e ele mesmo (2, 3, 5, 7, 11, 13...). O 1 não é primo (tem um divisor só); o 2 é o único primo par. Para fatorar, divida pelo menor primo possível até chegar a 1: 72 → 36 → 18 → 9 → 3 → 1, dividindo por 2, 2, 2, 3, 3. Logo 72 = 2³ · 3².</p></section>
      <section class="au-bloco"><h2>Contar divisores</h2>
        <p>Se n = 2ᵃ · 3ᵇ · 5ᶜ..., cada divisor escolhe um expoente de 0 até a para o 2, de 0 até b para o 3, e assim por diante. São <b>(a + 1)(b + 1)(c + 1)...</b> divisores. 72 = 2³ · 3² → (3 + 1)(2 + 1) = <b>12</b> divisores.</p>
        <p><b>É primo?</b> Teste os primos até √n. 97: √97 &lt; 10; não é divisível por 2, 3, 5, 7 → primo.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> fatore; some 1 a cada expoente e multiplique para contar divisores.</p></section>
      ${P(perg('Fatoração de 60:', ['2 · 30', '2² · 3 · 5', '4 · 15', '2 · 3 · 10'], 1, 'Só primos: 60 = 2 · 2 · 3 · 5.') + perg('Quantos divisores tem 2⁴ · 5²?', ['8', '15', '6', '10'], 1, '(4 + 1)(2 + 1) = 15.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>MMC: quando as coisas voltam a coincidir</h1>
      <p class="au-abre">Dois ônibus saem juntos, um a cada 12 min e outro a cada 18 min. Quando saem juntos de novo? Problema de "coincidir de novo" é MMC.</p></header>
      <section class="cr-sim" aria-label="MMC como encontro"><h3>Dois ciclos: quando coincidem?</h3>
        ${ctl('v3-a', 'Ciclo A (min)', 2, 20, 12)}${ctl('v3-b', 'Ciclo B (min)', 2, 20, 18)}
        <div id="v3-linha" style="display:flex;flex-direction:column;gap:6px;font-size:.75rem"></div><p class="au-formula" id="v3-conta"></p></section>
      <section class="au-bloco"><h2>O primeiro encontro</h2>
        <div class="au-filme" data-filme="onibus" aria-label="Animação: ônibus de 12 e 18 min se encontram aos 36"></div>
        <p>Múltiplos de 12: 12, 24, <b>36</b>, 48... Múltiplos de 18: 18, <b>36</b>, 54... O primeiro comum é 36: saem juntos de novo depois de 36 min. O <b>MMC</b> é o menor múltiplo comum (sem contar o zero).</p></section>
      <section class="au-bloco"><h2>Calcular o MMC</h2>
        <p><b>Pela fatoração:</b> pegue <b>todos</b> os primos, cada um com o <b>maior</b> expoente. 12 = 2² · 3; 18 = 2 · 3² → MMC = 2² · 3² = 36.</p>
        <p><b>Decomposição simultânea:</b> divida os dois juntos pelos primos até zerar tudo em 1 e multiplique os divisores usados.</p>
        <p>Também é MMC: somar frações (denominador comum), eventos periódicos (remédios, semáforos, planetas), menor quantidade que dá para dividir em grupos de a ou de b.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> "coincidir de novo", "menor quantidade que serve para os dois": MMC. Todos os primos, maior expoente.</p></section>
      ${P(perg('MMC(8, 12) =', ['4', '24', '96', '48'], 1, '2³ e 2² · 3 → 2³ · 3 = 24.') + perg('Um remédio é tomado a cada 6 h e outro a cada 8 h. Tomados juntos às 7 h, voltam a coincidir às:', ['13 h', '15 h', '7 h do dia seguinte', '21 h'], 2, 'MMC = 24 h.'))}`,
    c4: `<header><div class="au-trilha">Aprender · Capítulo 4</div><h1>MDC: o maior pedaço igual</h1>
      <p class="au-abre">Cortar duas tábuas em pedaços iguais, do maior tamanho possível, sem sobra. Montar kits iguais com o máximo de itens. "Maior divisão igual sem sobra" é MDC.</p></header>
      <section class="cr-sim" aria-label="MDC como ladrilho"><h3>Qual o maior quadrado que ladrilha o retângulo?</h3>
        ${ctl('v4-a', 'Largura', 2, 30, 24)}${ctl('v4-b', 'Altura', 2, 30, 18)}
        <div id="v4-ret" style="display:grid;gap:1px;margin:8px auto;max-width:300px"></div><p class="au-formula" id="v4-conta"></p></section>
      <section class="au-bloco"><h2>O maior pedaço</h2>
        <div class="au-filme" data-filme="tabuas" aria-label="Animação: tábuas de 24 e 18 cortadas em pedaços de 6"></div>
        <p>Tábuas de 24 cm e 18 cm, pedaços iguais, o maior possível. O tamanho precisa dividir 24 e 18: divisores comuns são 1, 2, 3, 6. O maior é <b>6 cm</b>: 4 + 3 = 7 pedaços.</p></section>
      <section class="au-bloco"><h2>Calcular o MDC</h2>
        <p><b>Pela fatoração:</b> só os primos <b>comuns</b>, com o <b>menor</b> expoente. 24 = 2³ · 3; 18 = 2 · 3² → MDC = 2 · 3 = 6.</p>
        <p><b>Divisões sucessivas (Euclides):</b> MDC(24, 18) = MDC(18, 6) = MDC(6, 0) = 6. Rápido para números grandes.</p>
        <p><b>Relação de ouro:</b> MMC × MDC = a × b. 36 × 6 = 216 = 12 × 18. Se o MDC é 1, os números são <b>primos entre si</b> e o MMC é o produto.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> "maior pedaço", "maior número de grupos iguais": MDC. Só os comuns, menor expoente.</p></section>
      ${P(perg('MDC(36, 48) =', ['6', '12', '144', '4'], 1, '2² · 3² e 2⁴ · 3 → 2² · 3 = 12.') + perg('Com 30 lápis e 45 borrachas, quantos kits iguais (máximo) dá para montar sem sobra?', ['5', '15', '90', '3'], 1, 'MDC(30, 45) = 15 kits, cada um com 2 lápis e 3 borrachas.'))}`
  };

  const sims = {
    c1(raiz) {
      const n = $(raiz, 'v1-n');
      const des = () => {
        const Nn = +n.value; $(raiz, 'v1-n-o').textContent = Nn;
        const d = []; for (let k = 1; k <= Nn; k++) if (Nn % k === 0) d.push(k);
        const pares = d.filter(k => k * k <= Nn);
        const t = Math.max(4, Math.min(10, Math.floor(110 / Math.max(...pares.map(k => Nn / k)))));
        $(raiz, 'v1-ret').innerHTML = pares.map(k => `<div title="${k} × ${Nn / k}"><div style="display:grid;grid-template-columns:repeat(${Nn / k},${t}px);gap:1px">${Array(Nn).fill(`<i style="height:${t}px;background:${COR.azul};border-radius:1px"></i>`).join('')}</div><small>${k} × ${Nn / k}</small></div>`).join('');
        $(raiz, 'v1-conta').textContent = `Divisores de ${Nn}: ${d.join(', ')} (${d.length} divisores)`;
        $(raiz, 'v1-recado').textContent = d.length === 2 ? `${Nn} é primo: só dá para arrumar em uma fila.` : (Number.isInteger(Math.sqrt(Nn)) ? `${pares.length} retângulos. Os divisores vêm em pares, menos o ${Math.sqrt(Nn)}, que forma par com ele mesmo (${Math.sqrt(Nn)} × ${Math.sqrt(Nn)}): por isso a quantidade de divisores é ímpar.` : `${pares.length} retângulos diferentes → divisores em ${pares.length} pares.`);
      };
      n.addEventListener('input', des); des();
    },
    c2(raiz) {
      const n = $(raiz, 'v2-n');
      const des = () => {
        const Nn = +n.value; $(raiz, 'v2-n-o').textContent = Nn;
        const g = agrupa(fatora(Nn)), qtd = g.reduce((s, [, e]) => s * (e + 1), 1);
        $(raiz, 'v2-f').textContent = escreve(Nn); $(raiz, 'v2-d').textContent = qtd; $(raiz, 'v2-p').textContent = qtd === 2 ? 'sim' : 'não';
        $(raiz, 'v2-conta').textContent = 'Divisores: ' + g.map(([, e]) => `(${e} + 1)`).join(' × ') + ` = ${qtd}`;
      };
      n.addEventListener('input', des); des();
    },
    c3(raiz) {
      const a = $(raiz, 'v3-a'), b = $(raiz, 'v3-b');
      const des = () => {
        const A = +a.value, B = +b.value, M = mmc(A, B); $(raiz, 'v3-a-o').textContent = A; $(raiz, 'v3-b-o').textContent = B;
        const fim = Math.min(M, 400);
        const linha = (c, cor) => `<div style="position:relative;height:18px;background:var(--superficie-2);border-radius:4px">${Array.from({ length: Math.floor(fim / c) + 1 }, (_, k) => `<i style="position:absolute;left:calc(${100 * k * c / fim}% - 4px);top:3px;width:8px;height:12px;border-radius:3px;background:${k * c === M || k === 0 ? COR.verde : cor}"></i>`).join('')}</div>`;
        $(raiz, 'v3-linha').innerHTML = `A ${linha(A, COR.azul)}B ${linha(B, COR.amarelo)}`;
        $(raiz, 'v3-conta').textContent = `${A} = ${escreve(A)} · ${B} = ${escreve(B)} → MMC = ${escreve(M)} = ${M}: coincidem a cada ${M} min.`;
      };
      a.addEventListener('input', des); b.addEventListener('input', des); des();
    },
    c4(raiz) {
      const a = $(raiz, 'v4-a'), b = $(raiz, 'v4-b');
      const des = () => {
        const A = +a.value, B = +b.value, D = mdc(A, B); $(raiz, 'v4-a-o').textContent = A; $(raiz, 'v4-b-o').textContent = B;
        const r = $(raiz, 'v4-ret'); r.style.gridTemplateColumns = `repeat(${A / D},1fr)`; r.style.aspectRatio = `${A}/${B}`;
        r.innerHTML = Array.from({ length: (A / D) * (B / D) }, (_, k) => `<i style="background:${(k + Math.floor(k / (A / D))) % 2 ? COR.verde : COR.azul};opacity:.8"></i>`).join('');
        $(raiz, 'v4-conta').textContent = `MDC(${A}, ${B}) = ${D}: quadrados de lado ${D}, ${A / D} × ${B / D} = ${(A / D) * (B / D)} peças. MMC × MDC = ${mmc(A, B)} × ${D} = ${A * B} = ${A} × ${B}.`;
      };
      a.addEventListener('input', des); b.addEventListener('input', des); des();
    }
  };

  const filmes = {
    retangulos: { montar: p => ({ a: barra(p, '1 × 12', 6, 20, 88, COR.azul, 18), b: barra(p, '', 6, 44, 0, COR.verde, 30), c: barra(p, '', 6, 72, 0, COR.amarelo, 40) }), passos: [
      [2200, '12 quadradinhos numa fila: <b>1 × 12</b>.'],
      [2400, 'Em 2 linhas de 6: <b>2 × 6</b>.', a => largura(a.b, 44, '2 × 6')],
      [2400, 'Em 3 linhas de 4: <b>3 × 4</b>.', a => largura(a.c, 30, '3 × 4')],
      [3000, 'Divisores de 12: <b>1, 2, 3, 4, 6, 12</b>, sempre aos pares.']] },
    arvore: { montar: p => ({ t: texto(p, '72', 50, 16, 'au-medio'), u: texto(p, '', 50, 40, 'au-medio'), v: texto(p, '', 50, 64, 'au-medio'), w: texto(p, '', 50, 88, 'au-medio') }), passos: [
      [2000, 'Fatorar 72: divida sempre pelo menor primo.'],
      [2400, '72 ÷ 2 = 36 ÷ 2 = 18 ÷ 2 = 9.', a => por(a.u, { html: N('2 · 2 · 2 · 9', 'au-medio') })],
      [2400, '9 ÷ 3 = 3 ÷ 3 = 1.', a => por(a.v, { html: N('2 · 2 · 2 · 3 · 3', 'au-medio') })],
      [3000, '72 = <b>2³ · 3²</b>. Divisores: (3 + 1)(2 + 1) = 12.', a => por(a.w, { html: N('2³ · 3²', 'au-medio au-certo-txt') })]] },
    onibus: { montar: p => ({ a: barra(p, '12', 6, 28, 0, COR.azul), b: barra(p, '18', 6, 52, 0, COR.amarelo), t: texto(p, '', 50, 82, 'au-medio') }), passos: [
      [2200, 'Ônibus A a cada 12 min; B a cada 18.'],
      [2400, 'A: 12, 24, 36...', a => largura(a.a, 88, '12 · 24 · 36')],
      [2400, 'B: 18, 36...', a => largura(a.b, 88, '18 · 36')],
      [3000, 'Primeiro encontro: <b>36 min</b> = MMC(12, 18).', a => por(a.t, { html: N('MMC = 36', 'au-medio au-certo-txt') })]] },
    tabuas: { montar: p => ({ a: barra(p, '24 cm', 6, 28, 80, COR.azul), b: barra(p, '18 cm', 6, 52, 60, COR.amarelo), t: texto(p, '', 50, 82, 'au-medio') }), passos: [
      [2200, 'Duas tábuas: 24 cm e 18 cm.'],
      [2600, 'O pedaço precisa dividir as duas: 1, 2, 3 ou 6.', a => por(a.t, { html: N('divisores comuns: 1, 2, 3, 6', 'au-pequeno') })],
      [2800, 'O maior: <b>6 cm</b>. 24 vira 4 pedaços; 18 vira 3.', a => { a.a.textContent = '6 | 6 | 6 | 6'; a.b.textContent = '6 | 6 | 6'; }],
      [3000, 'MDC(24, 18) = <b>6</b>.', a => por(a.t, { html: N('MDC = 6', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: 'Qual destes é primo?', a: ['51', '57', '59', '91'], c: 2, r: ['51 = 3 · 17; 57 = 3 · 19; 91 = 7 · 13.', '<b>59</b> é primo.'] },
    { t: '7 380 é divisível por:', a: ['2, 3, 4, 5, 6, 9 e 10', 'só 2 e 5', '2, 5 e 10, mas não 3', '2 e 4 apenas'], c: 0, r: ['Termina em 0: 2, 5, 10. Soma 18: 3 e 9 (e 6). 80 é múltiplo de 4.', '<b>Todos</b>.'] },
    { t: 'Fatoração de 84:', a: ['2² · 3 · 7', '2 · 42', '4 · 21', '2³ · 7'], c: 0, r: ['84 = 2 · 2 · 3 · 7.', '<b>2² · 3 · 7</b>.'] },
    { t: 'Quantos divisores tem 100?', a: ['9', '4', '10', '6'], c: 0, r: ['100 = 2² · 5².', '(2 + 1)(2 + 1) = <b>9</b>.'] },
    { t: 'MMC(15, 20) =', a: ['5', '60', '300', '35'], c: 1, r: ['3 · 5 e 2² · 5 → 2² · 3 · 5.', '<b>60</b>.'] },
    { t: 'MDC(42, 56) =', a: ['7', '14', '2', '168'], c: 1, r: ['2 · 3 · 7 e 2³ · 7 → 2 · 7.', '<b>14</b>.'] },
    { t: 'MMC(a, b) = 60 e MDC(a, b) = 4. Se a = 12, b vale:', a: ['20', '5', '240', '48'], c: 0, r: ['a · b = 60 · 4 = 240.', 'b = 240 ÷ 12 = <b>20</b>.'] },
    { t: 'MDC de dois primos diferentes é:', a: ['1', 'o menor', 'o produto', '0'], c: 0, r: ['Não têm divisor comum além do 1.', '<b>1</b>.'] }
  ];
  const enem = [
    { t: 'Três semáforos abrem juntos às 8 h. Um abre a cada 40 s, outro a cada 60 s e outro a cada 90 s. Voltam a abrir juntos às:', a: ['8 h 06 min', '8 h 03 min', '8 h 12 min', '8 h 01 min 30 s', '8 h 10 min'], c: 0, r: ['MMC(40, 60, 90): 2³ · 5, 2² · 3 · 5, 2 · 3² · 5 → 2³ · 3² · 5 = 360 s.', '360 s = 6 min → <b>8 h 06 min</b>.'], armadilha: 'Usar o MDC (10 s) ou somar os tempos.' },
    { t: 'Um marceneiro tem tábuas de 180 cm, 252 cm e 324 cm e quer cortá-las em pedaços iguais, do maior tamanho possível, sem sobra. Quantos pedaços obterá?', a: ['21', '36', '7', '12', '18'], c: 0, r: ['MDC(180, 252, 324) = 36 cm.', '5 + 7 + 9 = <b>21 pedaços</b>.'], armadilha: 'Responder o tamanho (36) em vez da quantidade.' },
    { t: 'Uma escola tem 120 alunos do 1º ano, 150 do 2º e 180 do 3º. Para uma gincana, quer formar equipes com o mesmo número de alunos, todas de uma só série e com o maior número de alunos possível. Quantas equipes?', a: ['15', '30', '10', '45', '6'], c: 0, r: ['MDC(120, 150, 180) = 30 alunos por equipe.', '4 + 5 + 6 = <b>15 equipes</b>.'] },
    { t: 'Dois planetas fictícios dão a volta na estrela em 6 e 15 anos. Estão alinhados hoje. Voltam a se alinhar (na mesma posição) em:', a: ['30 anos', '90 anos', '3 anos', '21 anos', '60 anos'], c: 0, r: ['MMC(6, 15) = 30.', '<b>30 anos</b>.'] },
    { t: 'Um terreno retangular de 60 m por 84 m será dividido em lotes quadrados iguais, os maiores possíveis. Quantos lotes?', a: ['35', '12', '144', '420', '5'], c: 0, r: ['Lado: MDC(60, 84) = 12 m.', '5 × 7 = <b>35 lotes</b>.'] },
    { t: 'O menor número de balas que pode ser dividido igualmente entre 6, 8 ou 10 crianças, sem sobra, é:', a: ['120', '480', '24', '240', '60'], c: 0, r: ['MMC(6, 8, 10) = 2³ · 3 · 5.', '<b>120</b>.'] },
    { t: 'Quantos números de 1 a 100 são divisíveis por 4 ou por 6?', a: ['33', '41', '25', '16', '8'], c: 0, r: ['Por 4: 25. Por 6: 16. Pelos dois (por 12): 8.', '25 + 16 − 8 = <b>33</b>.'] }
  ];
  const dificil = [
    { t: 'Um número dividido por 6, 8 ou 9 sempre deixa resto 2. O menor número maior que 2 assim é:', a: ['74', '72', '146', '434', '70'], c: 0, r: ['Número − 2 é múltiplo de 6, 8 e 9: MMC = 72.', '72 + 2 = <b>74</b>.'] },
    { t: 'O menor número natural que tem exatamente 6 divisores é:', a: ['12', '32', '18', '20', '6'], c: 0, r: ['6 = (5 + 1) → 2⁵ = 32; ou 6 = (2 + 1)(1 + 1) → 2² · 3 = 12.', 'Menor: <b>12</b>.'] },
    { t: 'Quantos divisores positivos de 360 são pares?', a: ['18', '24', '12', '6', '20'], c: 0, r: ['360 = 2³ · 3² · 5. Pares: o 2 tem expoente 1, 2 ou 3.', '3 · 3 · 2 = <b>18</b>.'] },
    { t: 'Dois números têm MDC 6 e soma 48. Quantos pares (a, b) com a < b existem?', a: ['2', '1', '4', '3', '8'], c: 0, r: ['a = 6x, b = 6y, x + y = 8, x e y primos entre si e x < y.', '(1, 7) e (3, 5): <b>2 pares</b> (6 e 42; 18 e 30).'] },
    { t: 'Quantos zeros tem no final o número 25! (fatorial de 25)?', a: ['6', '5', '2', '25', '10'], c: 0, r: ['Cada zero vem de um par 2 · 5. Há menos 5 que 2.', 'Fatores 5: 25/5 = 5, e 25/25 = 1 → <b>6</b> zeros.'] },
    { t: 'Um número N = 2ˣ · 3ʸ tem 12 divisores e é múltiplo de 9 e de 8. O menor N é:', a: ['72', '108', '216', '36', '144'], c: 0, r: ['x ≥ 3 e y ≥ 2; (x + 1)(y + 1) = 12.', 'x = 3, y = 2 → 8 · 9 = <b>72</b>. (x = 2 não serve: não seria múltiplo de 8.)'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2014 · Questão 146', 'Durante a Segunda Guerra Mundial, para decifrarem as mensagens secretas, foi utilizada a técnica de decomposição em fatores primos. Um número N é dado pela expressão 2ˣ · 5ʸ · 7ᶻ, na qual x, y e z são números inteiros não negativos. Sabe-se que N é múltiplo de 10 e não é múltiplo de 7.\n\nO número de divisores de N, diferentes de N, é',
      ['x · y · z', '(x + 1) · (y + 1)', 'x · y · z − 1', '(x + 1) · (y + 1) · z', '(x + 1) · (y + 1) · (z + 1) − 1'], 4,
      ['Pela fórmula, N tem (x + 1)(y + 1)(z + 1) divisores.', 'Tirando o próprio N, sobra (x + 1)(y + 1)(z + 1) − 1.', 'Como N não é múltiplo de 7, z = 0, mas a expressão geral continua valendo: <b>(x + 1)(y + 1)(z + 1) − 1</b>. Resposta: E.'],
      'Marcar (x + 1)(y + 1) e esquecer de tirar o próprio N.')
  ];

  cursoMM.definir('divisores', {
    rotulo: 'Matemática · Módulo 1 · Curso completo', titulo: 'Múltiplos, divisores, MMC e MDC', icone: '🧱',
    abre: 'Divisores como retângulos, critérios, primos e fatoração, contar divisores pela fórmula, MMC para coincidências e MDC para o maior pedaço.',
    caps: [['c1', '🔲', 'Múltiplos, divisores e critérios', 13], ['c2', '🌳', 'Primos e fatoração', 15], ['c3', '🚌', 'MMC', 14], ['c4', '🪚', 'MDC', 14]],
    paginas, sims, filmes, basico, enem, dificil, reais,
    final: [basico[2], basico[3], enem[0], enem[1], enem[4], dificil[0], dificil[2], reais[0]],
    revisao: { centro: 'MMC E MDC', mapa: [['Divisores', 'aos pares'], ['Primo', 'exatamente 2 divisores'], ['Fatorar', 'divide pelo menor primo'], ['Nº de divisores', '(a+1)(b+1)...'], ['MMC', 'coincidir de novo'], ['MDC', 'maior pedaço igual']],
      resumo: [['MMC', 'todos os primos, maior expoente'], ['MDC', 'primos comuns, menor expoente'], ['MMC × MDC', 'a × b'], ['Primos entre si', 'MDC = 1'], ['Por 3 / por 9', 'soma dos algarismos'], ['Por 4', 'dois últimos algarismos'], ['É primo?', 'testa primos até √n']],
      armadilhas: ['Trocar MMC por MDC (encontro × pedaço).', 'Responder o tamanho do pedaço quando pedem a quantidade.', 'Achar que 1 é primo.', 'Esquecer de tirar o próprio número quando pedem "divisores diferentes de N".'] }
  });
})();
