// Curso de Contas com frações (Matemática · Módulo 1). Conteúdo próprio do M&M Estudos.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const mdc = (a, b) => (b ? mdc(b, a % b) : a);
  const mmc = (a, b) => a / mdc(a, b) * b;
  const simp = (n, d) => { const k = mdc(Math.abs(n), d) || 1; return `${n / k}/${d / k}`; };
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const tira = (n, d, cor) => `<div style="display:grid;grid-template-columns:repeat(${d},1fr);gap:2px;height:24px">${Array.from({ length: d }, (_, k) => `<i style="border-radius:3px;background:${k < n ? cor : 'var(--superficie-2)'}"></i>`).join('')}</div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Somar e subtrair frações</h1>
      <p class="au-abre">Só dá para somar pedaços do mesmo tamanho. Por isso, antes de somar, a gente corta tudo no mesmo tamanho: o denominador comum.</p></header>
      <section class="cr-sim" aria-label="Soma de frações"><h3>Some a/b + c/d e veja os pedaços se igualarem</h3>
        ${ctl('s1-a', 'a', 1, 5, 1)}${ctl('s1-b', 'b', 2, 6, 2)}${ctl('s1-c', 'c', 1, 5, 1)}${ctl('s1-d', 'd', 2, 6, 3)}
        <div id="s1-tiras" style="display:flex;flex-direction:column;gap:6px"></div><p class="au-formula" id="s1-conta"></p></section>
      <section class="au-bloco"><h2>Por que não se soma "em cima com em cima, embaixo com embaixo"</h2>
        <div class="au-filme" data-filme="meioterco" aria-label="Animação: 1/2 + 1/3 = 5/6"></div>
        <p>1/2 + 1/3 não é 2/5: 2/5 é <b>menor</b> que 1/2, e somar não pode diminuir. Metade e terço são pedaços de tamanhos diferentes. Cortando tudo em sextos: 1/2 = 3/6 e 1/3 = 2/6. Agora sim: 3/6 + 2/6 = <b>5/6</b>.</p></section>
      <section class="au-bloco"><h2>O método</h2>
        <ol class="au-passos"><li>Mesmo denominador? Soma (ou subtrai) os numeradores e repete o denominador: 2/7 + 3/7 = 5/7.</li><li>Diferentes? Ache o <b>MMC</b> dos denominadores (o menor número que os dois dividem).</li><li>Reescreva cada fração com esse denominador: divide o MMC pelo denominador e multiplica pelo numerador.</li><li>Some os numeradores e simplifique no fim.</li></ol>
        <p>Exemplo: 5/6 − 3/4. MMC(6, 4) = 12. 5/6 = 10/12; 3/4 = 9/12. Resultado: <b>1/12</b>.</p>
        <p><b>Inteiro com fração:</b> 2 + 3/5 = 10/5 + 3/5 = 13/5. <b>Atalho para 2 frações:</b> a/b + c/d = (ad + bc)/bd (depois simplifique).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> some e subtraia só pedaços de mesmo tamanho; o MMC é o menor tamanho comum.</p></section>
      ${P(perg('2/3 + 1/4 =', ['3/7', '11/12', '3/12', '9/12'], 1, 'MMC 12: 8/12 + 3/12 = 11/12.') + perg('3 − 5/8 =', ['2/8', '19/8', '−2/8', '3/8'], 1, '3 = 24/8; 24/8 − 5/8 = 19/8.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Multiplicar frações</h1>
      <p class="au-abre">Multiplicar é a conta mais fácil com frações: em cima vezes em cima, embaixo vezes embaixo. E "de" vira "vezes".</p></header>
      <section class="cr-sim" aria-label="Multiplicação de frações como área"><h3>A fração de uma fração é uma área</h3>
        ${ctl('s2-a', 'a', 1, 4, 1)}${ctl('s2-b', 'b', 2, 5, 2)}${ctl('s2-c', 'c', 1, 4, 3)}${ctl('s2-d', 'd', 2, 5, 4)}
        <div id="s2-grade" style="display:grid;gap:2px;max-width:260px;aspect-ratio:1;margin:8px auto"></div><p class="au-formula" id="s2-conta"></p></section>
      <section class="au-bloco"><h2>"Metade de três quartos"</h2>
        <div class="au-filme" data-filme="area" aria-label="Animação: 1/2 de 3/4 = 3/8"></div>
        <p>Pinte 3/4 de um quadrado na vertical. Agora pegue <b>metade</b> disso, cortando na horizontal. A parte pintada duas vezes ocupa 3 de 8 quadradinhos: 1/2 × 3/4 = <b>3/8</b>. A área da fração de uma fração é o produto.</p></section>
      <section class="au-bloco"><h2>O método e o atalho</h2>
        <p>a/b × c/d = (a × c)/(b × d). Inteiro: 5 × 2/3 = 10/3.</p>
        <p><b>Cancele antes de multiplicar</b> (simplificação cruzada): 4/9 × 3/8 → o 4 cancela com o 8 (vira 1 e 2) e o 3 com o 9 (vira 1 e 3): 1/3 × 1/2 = <b>1/6</b>. Números menores, menos erro.</p>
        <p>Multiplicar por uma fração <b>menor que 1</b> diminui o número: 3/4 de 80 = 60. Isso confunde quem acha que "vezes sempre aumenta".</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> "de" = ×. Em cima com em cima, embaixo com embaixo, cancelando antes.</p></section>
      ${P(perg('2/3 × 9/10 =', ['18/30', '3/5', 'As duas estão certas', '11/13'], 2, '18/30 simplifica para 3/5: as duas representam o mesmo número.') + perg('Quanto é 2/5 de 3/4 de 200?', ['60', '150', '80', '120'], 0, '3/4 de 200 = 150; 2/5 de 150 = 60.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Dividir frações</h1>
      <p class="au-abre">"Quantas vezes cabe" é a pergunta da divisão. Com frações, a resposta vem de um truque com motivo: multiplicar pelo inverso.</p></header>
      <section class="cr-sim" aria-label="Quantas vezes cabe"><h3>Quantos copos de 1/k litro enchem n litros?</h3>
        ${ctl('s3-n', 'Litros (n)', 1, 4, 2)}${ctl('s3-k', 'Copo de 1/k L, k =', 2, 5, 4)}
        <div id="s3-tiras" style="display:flex;flex-direction:column;gap:6px"></div><p class="au-formula" id="s3-conta"></p></section>
      <section class="au-bloco"><h2>Por que inverter</h2>
        <div class="au-filme" data-filme="copos" aria-label="Animação: 3 ÷ 1/4 = 12 copos"></div>
        <p>3 ÷ 1/4 pergunta: quantos quartos cabem em 3 inteiros? Cada inteiro tem 4 quartos, então são 3 × 4 = <b>12</b>. Dividir por 1/4 é o mesmo que multiplicar por 4. Em geral: <b>dividir por a/b = multiplicar por b/a</b>.</p></section>
      <section class="au-bloco"><h2>O método</h2>
        <ol class="au-passos"><li>Mantém a primeira fração.</li><li>Troca ÷ por ×.</li><li>Inverte a segunda.</li><li>Multiplica e simplifica.</li></ol>
        <p>Exemplo: 3/5 ÷ 9/10 = 3/5 × 10/9 = 30/45 = <b>2/3</b>. Fração dividida por inteiro: 4/7 ÷ 2 = 4/7 × 1/2 = 2/7.</p>
        <p><b>Fração de fração em pé:</b> (2/3)/(4/9) é o mesmo que 2/3 ÷ 4/9 = 2/3 × 9/4 = 3/2.</p>
        <p>Dividir por uma fração <b>menor que 1</b> aumenta o número (cabem muitas vezes).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> dividir por uma fração é multiplicar pelo inverso dela.</p></section>
      ${P(perg('5/6 ÷ 5/12 =', ['2', '1/2', '25/72', '12/6'], 0, '5/6 × 12/5 = 60/30 = 2.') + perg('Uma fita de 6 m é cortada em pedaços de 3/4 m. Quantos pedaços?', ['8', '4,5', '24', '9'], 0, '6 ÷ 3/4 = 6 × 4/3 = 8.'))}`,
    c4: `<header><div class="au-trilha">Aprender · Capítulo 4</div><h1>Expressões e problemas com frações</h1>
      <p class="au-abre">Agora as quatro contas juntas, na ordem certa, e os problemas clássicos do ENEM: torneiras, trabalho em conjunto e frações sucessivas.</p></header>
      <section class="cr-sim" aria-label="Duas torneiras"><h3>Duas torneiras juntas: quanto tempo?</h3>
        ${ctl('s4-a', 'A sozinha enche em (h)', 2, 12, 3)}${ctl('s4-b', 'B sozinha enche em (h)', 2, 12, 6)}
        <div class="au-partes" role="img"><i id="s4-ia"></i><i id="s4-ib"></i></div><p class="au-formula" id="s4-conta"></p></section>
      <section class="au-bloco"><h2>Trabalho em conjunto</h2>
        <div class="au-filme" data-filme="torneiras" aria-label="Animação: torneiras de 3 h e 6 h juntas enchem em 2 h"></div>
        <p>A enche em 3 h: por hora enche <b>1/3</b>. B enche em 6 h: <b>1/6</b> por hora. Juntas, por hora: 1/3 + 1/6 = 3/6 = 1/2 do tanque. Então enchem em <b>2 h</b>. Some as <b>velocidades</b> (frações por hora), nunca os tempos.</p></section>
      <section class="au-bloco"><h2>Ordem das operações</h2><p>Mesma regra dos inteiros: parênteses, depois × e ÷, depois + e −. Exemplo: 1/2 + 1/3 × 3/4 = 1/2 + 1/4 = <b>3/4</b> (multiplica antes de somar).</p>
        <h3>Frações sucessivas</h3><p>"Gastou 1/3 e depois 2/5 do resto": o que sobra é 2/3 × 3/5 = 2/5 do total. Multiplique as frações que <b>sobram</b>.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> trabalho em conjunto soma frações por hora; frações sucessivas multiplicam o que sobra.</p></section>
      ${P(perg('1 − 1/2 × 2/3 =', ['1/6', '2/3', '1/3', '0'], 1, 'Primeiro 1/2 × 2/3 = 1/3; 1 − 1/3 = 2/3.') + perg('Um pintor faz um muro em 4 h; outro, em 12 h. Juntos:', ['3 h', '8 h', '16 h', '2 h'], 0, '1/4 + 1/12 = 4/12 = 1/3 por hora → 3 h.'))}`
  };

  const sims = {
    c1(raiz) {
      const ids = ['s1-a', 's1-b', 's1-c', 's1-d'].map(i => $(raiz, i));
      const des = () => {
        const [a, b, c, d] = ids.map(e => +e.value); ids.forEach(e => { $(raiz, e.id + '-o').textContent = e.value; });
        const m = mmc(b, d), A = a * m / b, C = c * m / d;
        $(raiz, 's1-tiras').innerHTML = tira(a, b, COR.azul) + tira(c, d, COR.amarelo) + `<small>cortando tudo em ${m} partes:</small>` + `<div style="display:grid;grid-template-columns:repeat(${m},1fr);gap:2px;height:24px">${Array.from({ length: Math.max(m, A + C) }, (_, k) => `<i style="border-radius:3px;background:${k < A ? COR.azul : k < A + C ? COR.amarelo : 'var(--superficie-2)'}"></i>`).join('')}</div>`;
        const r = simp(A + C, m);
        $(raiz, 's1-conta').textContent = `${a}/${b} + ${c}/${d} = ${A}/${m} + ${C}/${m} = ${A + C}/${m}` + (r !== `${A + C}/${m}` ? ` = ${r}` : '') + (A + C > m ? ' (passa de 1 inteiro)' : '');
      };
      ids.forEach(e => e.addEventListener('input', des)); des();
    },
    c2(raiz) {
      const ids = ['s2-a', 's2-b', 's2-c', 's2-d'].map(i => $(raiz, i));
      const des = () => {
        const [, b, , d] = ids.map(e => +e.value); ids[0].max = b; ids[2].max = d;
        const a = Math.min(+ids[0].value, b), c = Math.min(+ids[2].value, d);
        [a, b, c, d].forEach((v, k) => { $(raiz, ids[k].id + '-o').textContent = v; });
        const g = $(raiz, 's2-grade'); g.style.gridTemplateColumns = `repeat(${d},1fr)`;
        g.innerHTML = Array.from({ length: b * d }, (_, k) => { const lin = Math.floor(k / d), col = k % d, x = col < c, y = lin < a; return `<i style="border-radius:2px;background:${x && y ? COR.verde : x ? COR.azul : y ? COR.amarelo : 'var(--superficie-2)'}"></i>`; }).join('');
        $(raiz, 's2-conta').textContent = `${a}/${b} de ${c}/${d} = ${a * c}/${b * d}` + (simp(a * c, b * d) !== `${a * c}/${b * d}` ? ` = ${simp(a * c, b * d)}` : '') + ` (verde: ${a * c} de ${b * d} quadradinhos)`;
      };
      ids.forEach(e => e.addEventListener('input', des)); des();
    },
    c3(raiz) {
      const n = $(raiz, 's3-n'), k = $(raiz, 's3-k');
      const des = () => {
        const Nn = +n.value, K = +k.value; $(raiz, 's3-n-o').textContent = Nn; $(raiz, 's3-k-o').textContent = K;
        $(raiz, 's3-tiras').innerHTML = Array.from({ length: Nn }, () => tira(K, K, COR.azul)).join('');
        $(raiz, 's3-conta').textContent = `${Nn} ÷ 1/${K} = ${Nn} × ${K} = ${Nn * K} copos`;
      };
      n.addEventListener('input', des); k.addEventListener('input', des); des();
    },
    c4(raiz) {
      const a = $(raiz, 's4-a'), b = $(raiz, 's4-b');
      const des = () => {
        const A = +a.value, B = +b.value; $(raiz, 's4-a-o').textContent = A + ' h'; $(raiz, 's4-b-o').textContent = B + ' h';
        const t = A * B / (A + B), pa = B / (A + B);
        const ia = $(raiz, 's4-ia'), ib = $(raiz, 's4-ib');
        ia.style.width = 100 * pa + '%'; ia.style.background = COR.azul; ia.textContent = 'A ' + br(100 * pa, 0) + '%';
        ib.style.width = 100 * (1 - pa) + '%'; ib.style.background = COR.amarelo; ib.textContent = 'B ' + br(100 * (1 - pa), 0) + '%';
        const num = A + B, den = A * B, h = Math.floor(t), min = Math.round((t - h) * 60);
        $(raiz, 's4-conta').textContent = `1/${A} + 1/${B} = ${simp(num, den)} do tanque por hora → juntas: ${br(t, 2)} h` + (min ? ` (${h} h ${min} min)` : '');
      };
      a.addEventListener('input', des); b.addEventListener('input', des); des();
    }
  };

  const filmes = {
    meioterco: { montar: p => ({ a: barra(p, '1/2', 6, 18, 44, COR.azul), b: barra(p, '1/3', 6, 40, 29, COR.amarelo), c: barra(p, '', 6, 64, 0, COR.verde), t: texto(p, '', 50, 88, 'au-medio') }), passos: [
      [2400, 'Metade e um terço: pedaços de <b>tamanhos diferentes</b>.'],
      [2600, '"2/5" daria <b>menos</b> que a metade sozinha. Impossível.', a => por(a.t, { html: N('2/5 ✗', 'au-medio au-errado-txt') })],
      [2800, 'Em sextos: 1/2 = 3/6 e 1/3 = 2/6.', a => { a.a.textContent = '3/6'; a.b.textContent = '2/6'; por(a.t, { html: '' }); }],
      [3000, 'Agora sim: 3/6 + 2/6 = <b>5/6</b>.', a => { largura(a.c, 73, '5/6'); por(a.t, { html: N('5/6 ✓', 'au-medio au-certo-txt') }); }]] },
    area: { montar: p => ({ a: barra(p, '', 6, 30, 0, COR.azul), b: barra(p, '', 6, 52, 0, COR.verde), t: texto(p, '', 50, 82, 'au-medio') }), passos: [
      [2200, 'Um inteiro.'],
      [2600, 'Pinte <b>3/4</b> dele.', a => largura(a.a, 66, '3/4')],
      [2800, 'Agora pegue <b>metade</b> do pintado.', a => largura(a.b, 33, '1/2 de 3/4')],
      [3000, '1/2 × 3/4 = <b>3/8</b> do inteiro.', a => por(a.t, { html: N('= 3/8', 'au-medio au-certo-txt') })]] },
    copos: { montar: p => ({ a: barra(p, '', 6, 22, 88, COR.azul), t: texto(p, '3 litros', 50, 48, 'au-medio'), u: texto(p, '', 50, 72, 'au-medio'), v: texto(p, '', 50, 92, 'au-pequeno') }), passos: [
      [2200, '3 litros de suco, copos de <b>1/4 de litro</b>.'],
      [2600, 'Cada litro enche 4 copos.', a => por(a.u, { html: N('1 L = 4 copos', 'au-medio') })],
      [2800, '3 ÷ 1/4 = 3 × 4 = <b>12 copos</b>.', a => por(a.u, { html: N('12 copos', 'au-medio au-certo-txt') })],
      [2800, 'Dividir por 1/4 é multiplicar por 4.', a => por(a.v, { html: '÷ a/b = × b/a' })]] },
    torneiras: { montar: p => ({ a: barra(p, 'A: 1/3 por h', 6, 22, 0, COR.azul), b: barra(p, 'B: 1/6 por h', 6, 44, 0, COR.amarelo), t: texto(p, '', 50, 74, 'au-medio') }), passos: [
      [2400, 'A enche o tanque em 3 h: <b>1/3</b> por hora.', a => largura(a.a, 29, '1/3 por h')],
      [2400, 'B enche em 6 h: <b>1/6</b> por hora.', a => largura(a.b, 15, '1/6 por h')],
      [2800, 'Juntas, por hora: 1/3 + 1/6 = <b>1/2</b> do tanque.', a => por(a.t, { html: N('1/2 por hora', 'au-medio') })],
      [3000, 'Então enchem em <b>2 h</b> (e não 9 h, nem 4,5 h).', a => por(a.t, { html: N('2 h', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: '3/8 + 1/8 =', a: ['4/16', '1/2', '3/64', '4/64'], c: 1, r: ['4/8.', 'Simplifica: <b>1/2</b>.'] },
    { t: '1/2 + 2/5 =', a: ['3/7', '9/10', '3/10', '2/10'], c: 1, r: ['MMC 10: 5/10 + 4/10.', '<b>9/10</b>.'] },
    { t: '7/6 − 2/3 =', a: ['5/3', '1/2', '5/6', '1/3'], c: 1, r: ['2/3 = 4/6. 7/6 − 4/6 = 3/6.', '<b>1/2</b>.'] },
    { t: '3/4 × 8/9 =', a: ['2/3', '24/13', '11/13', '3/2'], c: 0, r: ['Cancele: 3 com 9, 8 com 4 → 1/1 × 2/3.', '<b>2/3</b>.'] },
    { t: '2/7 ÷ 4/21 =', a: ['3/2', '8/147', '2/3', '4/3'], c: 0, r: ['2/7 × 21/4 = 42/28.', '<b>3/2</b>.'] },
    { t: '4 ÷ 2/3 =', a: ['8/3', '6', '1/6', '2/3'], c: 1, r: ['4 × 3/2 = 12/2.', '<b>6</b>.'] },
    { t: '1/2 + 1/2 × 1/2 =', a: ['1/2', '3/4', '1/4', '1'], c: 1, r: ['Multiplica antes: 1/4.', '1/2 + 1/4 = <b>3/4</b>.'] },
    { t: '2 e 1/3 − 1 e 1/2 =', a: ['5/6', '1 e 1/6', '1/6', '1'], c: 0, r: ['7/3 − 3/2 = 14/6 − 9/6.', '<b>5/6</b>.'] }
  ];
  const enem = [
    { t: 'Uma torneira enche um tanque em 4 h e outra em 6 h. Abertas juntas, enchem o tanque em:', a: ['2 h 24 min', '5 h', '2 h', '10 h', '2 h 40 min'], c: 0, r: ['Por hora: 1/4 + 1/6 = 5/12.', 'Tempo: 12/5 h = 2,4 h = <b>2 h 24 min</b>.'], armadilha: 'Somar os tempos ou tirar a média (5 h).' },
    { t: 'Uma receita usa 2/3 de xícara de farinha. Para fazer 4 receitas e meia, quantas xícaras?', a: ['3', '2 e 2/3', '4 e 1/3', '6', '3 e 1/2'], c: 0, r: ['9/2 × 2/3 = 18/6.', '<b>3 xícaras</b>.'] },
    { t: 'Um terreno foi dividido: 1/4 para a casa, 2/5 para o jardim e o resto, 210 m², para a horta. A área total é:', a: ['600 m²', '420 m²', '525 m²', '840 m²', '350 m²'], c: 0, r: ['Casa + jardim = 5/20 + 8/20 = 13/20. Horta = 7/20.', '7/20 = 210 → 1/20 = 30 → total <b>600 m²</b>.'] },
    { t: 'Um garrafão tem 5 L de água. Quantos copos de 1/4 de litro, cheios, dá para servir?', a: ['20', '1,25', '9', '25', '10'], c: 0, r: ['5 ÷ 1/4 = 5 × 4.', '<b>20 copos</b>.'] },
    { t: 'João pintou 2/7 de um muro na segunda e 1/3 do muro na terça. Que fração falta pintar?', a: ['8/21', '13/21', '3/10', '2/5', '1/7'], c: 0, r: ['Pintou 6/21 + 7/21 = 13/21.', 'Falta <b>8/21</b>.'] },
    { t: 'Ana faz um trabalho em 6 dias e Bia faz o mesmo em 3 dias. Juntas, em quantos dias terminam?', a: ['2', '4,5', '9', '1,5', '3'], c: 0, r: ['1/6 + 1/3 = 1/2 por dia.', '<b>2 dias</b>.'] },
    { t: 'Uma pessoa gasta 1/5 do salário com transporte e 3/8 do que sobra com alimentação. Que fração do salário sobra?', a: ['1/2', '17/40', '23/40', '3/5', '2/5'], c: 0, r: ['Sobra após transporte: 4/5. Sobra após alimentação: 5/8 disso.', '4/5 × 5/8 = <b>1/2</b>.'] },
    { t: 'Uma fita de 7 e 1/2 m vai ser cortada em pedaços de 5/8 m. Quantos pedaços?', a: ['12', '10', '15', '4,7', '8'], c: 0, r: ['15/2 ÷ 5/8 = 15/2 × 8/5 = 120/10.', '<b>12</b>.'] }
  ];
  const dificil = [
    { t: 'Uma torneira enche um tanque em 3 h e um ralo o esvazia em 5 h. Com os dois abertos, o tanque vazio enche em:', a: ['7 h 30 min', '8 h', '2 h', '1 h 52 min', '15 h'], c: 0, r: ['Por hora: 1/3 − 1/5 = 2/15.', 'Tempo: 15/2 h = <b>7 h 30 min</b>.'] },
    { t: 'Juntos, A e B fazem um serviço em 4 h. Sozinho, A faria em 6 h. Sozinho, B faria em:', a: ['12 h', '10 h', '2 h', '8 h', '5 h'], c: 0, r: ['B por hora: 1/4 − 1/6 = 1/12.', 'B sozinho: <b>12 h</b>.'] },
    { t: 'Valor de (1/2 + 1/3) ÷ (1/2 − 1/3):', a: ['5', '1', '5/36', '1/5', '6'], c: 0, r: ['5/6 ÷ 1/6.', '= <b>5</b>.'] },
    { t: 'Um aluno leu 1/4 de um livro no sábado, 1/3 do que faltava no domingo e ainda faltam 120 páginas. O livro tem:', a: ['240', '180', '360', '200', '300'], c: 0, r: ['Sobra: 3/4 × 2/3 = 1/2 do livro.', '1/2 = 120 → <b>240</b> páginas.'] },
    { t: '1/(1 + 1/(1 + 1/2)) é igual a:', a: ['3/5', '2/3', '5/3', '1/2', '3/2'], c: 0, r: ['De dentro para fora: 1 + 1/2 = 3/2; 1/(3/2) = 2/3.', '1 + 2/3 = 5/3; 1/(5/3) = <b>3/5</b>.'] },
    { t: 'Três torneiras enchem um tanque em 2 h, 3 h e 6 h. Juntas, enchem em:', a: ['1 h', '11 h', '3 h 40 min', '30 min', '2 h'], c: 0, r: ['1/2 + 1/3 + 1/6 = 6/6 = 1 tanque por hora.', '<b>1 h</b>.'] }
  ];

  cursoMM.definir('contas-fracoes', {
    rotulo: 'Matemática · Módulo 1 · Curso completo', titulo: 'Contas com frações', icone: '➗',
    abre: 'Somar com MMC, multiplicar como área, dividir pelo inverso e resolver torneiras, trabalho em conjunto e frações sucessivas.',
    caps: [['c1', '➕', 'Somar e subtrair', 15], ['c2', '✖️', 'Multiplicar', 13], ['c3', '➗', 'Dividir', 13], ['c4', '🚰', 'Expressões e problemas', 16]],
    paginas, sims, filmes, basico, enem, dificil, reais: [],
    final: [basico[1], basico[4], basico[6], enem[0], enem[2], enem[6], dificil[1], dificil[3]],
    revisao: { centro: 'CONTAS COM FRAÇÕES', mapa: [['Somar', 'MMC e soma numeradores'], ['Multiplicar', 'cima × cima, baixo × baixo'], ['"De"', 'vira vezes'], ['Dividir', '× pelo inverso'], ['Torneiras', 'soma as frações por hora'], ['Sucessivas', 'multiplica o que sobra']],
      resumo: [['a/b + c/d', 'MMC, reescreve, soma'], ['a/b × c/d', 'ac/bd (cancele antes)'], ['a/b ÷ c/d', 'a/b × d/c'], ['Inteiro + fração', 'inteiro vira fração'], ['Juntos', '1/t = 1/a + 1/b'], ['Ralo', 'subtrai a fração por hora'], ['Ordem', '× e ÷ antes de + e −']],
      armadilhas: ['Somar numeradores e denominadores (1/2 + 1/3 = 2/5).', 'Somar ou tirar média dos tempos das torneiras.', 'Inverter a primeira fração em vez da segunda.', 'Somar antes de multiplicar numa expressão.'] }
  });
})();
