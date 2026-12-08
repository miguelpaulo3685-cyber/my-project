// Curso de Função exponencial e logaritmo (Matemática · Módulo 3). Conteúdo próprio do M&M Estudos.
// Questão real do ENEM: prova do INEP, resolução nossa.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const eixos = (W, H) => `<line x1="0" y1="${H}" x2="${W}" y2="${H}" stroke="currentColor" stroke-width=".6" opacity=".5"/><line x1="0" y1="0" x2="0" y2="${H}" stroke="currentColor" stroke-width=".6" opacity=".5"/>`;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Crescer multiplicando</h1>
      <p class="au-abre">Uma reta soma o mesmo valor a cada passo. A exponencial multiplica pelo mesmo fator. No começo parece devagar; depois, ninguém segura. Juros, bactérias, vírus e dívidas funcionam assim.</p></header>
      <section class="cr-sim" aria-label="Linear contra exponencial"><h3>Corrida: somar 10 por dia ou dobrar por dia?</h3>
        ${ctl('x1-d', 'Dia', 0, 10, 4)}
        <svg id="x1-svg" viewBox="-4 -4 208 108" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        <div class="cr-trio"><div><small>Soma 10 (começa em 10)</small><span class="cr-num" id="x1-l"></span></div><div><small>Dobra (começa em 1)</small><span class="cr-num" id="x1-e"></span></div><div><small>Quem ganha</small><span class="cr-num" id="x1-g" style="font-size:.95rem"></span></div></div></section>
      <section class="au-bloco"><h2>f(x) = k · aˣ</h2>
        <div class="au-filme" data-filme="bacterias" aria-label="Animação: bactérias dobrando"></div>
        <p><b>k</b> é o valor inicial (x = 0) e <b>a</b> é o fator a cada passo. a &gt; 1: cresce; 0 &lt; a &lt; 1: decresce (meia-vida, desvalorização). Crescer 50% ao ano = multiplicar por <b>1,5</b>; perder 20% = multiplicar por <b>0,8</b>.</p>
        <p>Produção de 8 000 que cresce 50% ao ano: P(t) = 8 000 · 1,5ᵗ⁻¹ (t = 1 é o primeiro ano, por isso o −1 no expoente).</p></section>
      <section class="au-bloco"><h2>O gráfico</h2>
        <ul class="au-pegadinhas"><li>Sempre positivo: nunca toca o eixo x (aproxima-se dele).</li><li>Corta o eixo y em k.</li><li>Meia-vida: a cada período, cai à metade: k · (1/2)ᵗ.</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> exponencial = multiplica pelo mesmo fator. Aumento de i% → fator (1 + i); queda de i% → (1 − i).</p></section>
      ${P(perg('Uma cidade tem 20 000 habitantes e cresce 10% ao ano. Depois de 2 anos terá:', ['24 000', '24 200', '22 000', '40 000'], 1, '20 000 · 1,1² = 24 200.') + perg('Um carro de R$ 50 000 perde 20% do valor por ano. A lei é:', ['V = 50 000 · 0,8ᵗ', 'V = 50 000 · 0,2ᵗ', 'V = 50 000 − 0,8t', 'V = 50 000 · 1,2ᵗ'], 0, 'Perder 20% = ficar com 80%.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Equações exponenciais</h1>
      <p class="au-abre">"Em quantos anos a população dobra?" O x está no expoente. Quando dá para escrever os dois lados na mesma base, basta igualar os expoentes.</p></header>
      <section class="cr-sim" aria-label="Meia-vida"><h3>Meia-vida: quanto sobra de um material radioativo?</h3>
        ${ctl('x2-m', 'Massa inicial (g)', 50, 800, 400, 50)}${ctl('x2-h', 'Meia-vida (anos)', 1, 30, 5)}${ctl('x2-t', 'Tempo (anos)', 0, 60, 15)}
        <div id="x2-barras" style="display:flex;align-items:flex-end;gap:3px;height:110px"></div><p class="au-formula" id="x2-conta"></p></section>
      <section class="au-bloco"><h2>Mesma base, iguala expoentes</h2>
        <div class="au-filme" data-filme="base" aria-label="Animação: 2^x = 32 → x = 5"></div>
        <p>2ˣ = 32 → 2ˣ = 2⁵ → <b>x = 5</b>. 9ˣ = 27 → (3²)ˣ = 3³ → 2x = 3 → x = 3/2. (1/4)ˣ = 16 → 2⁻²ˣ = 2⁴ → x = −2.</p></section>
      <section class="au-bloco"><h2>Problemas de tempo</h2>
        <p>Meia-vida de 5 anos, 400 g. Quando sobram 25 g? 400 · (1/2)^(t/5) = 25 → (1/2)^(t/5) = 1/16 = (1/2)⁴ → t/5 = 4 → <b>t = 20 anos</b>. Truque: 400 → 200 → 100 → 50 → 25 são 4 meias-vidas.</p>
        <p>Quando a base não fecha (1,1ᵗ = 2), é preciso logaritmo: próximo capítulo.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> escreva tudo como potência da mesma base e iguale os expoentes. Meia-vida: conte as metades.</p></section>
      ${P(perg('5ˣ⁻¹ = 125 →', ['x = 4', 'x = 3', 'x = 2', 'x = 25'], 0, '5ˣ⁻¹ = 5³ → x − 1 = 3.') + perg('Uma colônia dobra a cada 3 h. Começando com 100, quando chega a 1 600?', ['12 h', '16 h', '48 h', '9 h'], 0, '100 → 200 → 400 → 800 → 1 600: 4 dobras × 3 h.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Logaritmo: o expoente procurado</h1>
      <p class="au-abre">Logaritmo é uma pergunta: "a que expoente devo elevar a base para obter este número?". log₂ 8 = 3 porque 2³ = 8. Escalas de terremoto, pH e decibéis usam log.</p></header>
      <section class="cr-sim" aria-label="Logaritmo"><h3>Escolha a base e o número</h3>
        <div class="au-controle"><label for="x3-b">Base</label><select id="x3-b"><option>2</option><option>3</option><option selected>10</option></select></div>
        ${ctl('x3-k', 'Expoente escondido', -3, 6, 3)}
        <div class="cr-trio"><div><small>Número</small><span class="cr-num" id="x3-n"></span></div><div><small>Logaritmo</small><span class="cr-num" id="x3-l"></span></div><div><small>Porque</small><span class="cr-num" id="x3-p"></span></div></div>
        <p class="au-formula" id="x3-esc"></p></section>
      <section class="au-bloco"><h2>Definição e propriedades</h2>
        <div class="au-filme" data-filme="log" aria-label="Animação: log de 1000 na base 10 é 3"></div>
        <p><b>logₐ b = x ⇔ aˣ = b</b> (a &gt; 0, a ≠ 1, b &gt; 0). log sem base escrita = base 10: log 1 000 = 3.</p>
        <div class="au-quadro"><div><b>log(a · b)</b>= log a + log b</div><div><b>log(a / b)</b>= log a − log b</div><div><b>log aⁿ</b>= n · log a</div><div><b>logₐ a</b>= 1</div><div><b>logₐ 1</b>= 0</div><div><b>Mudança de base</b>logₐ b = log b / log a</div></div></section>
      <section class="au-bloco"><h2>Resolver com log</h2>
        <p>1,1ᵗ = 2 → t · log 1,1 = log 2 → t = 0,301/0,041 ≈ <b>7,3 anos</b> para dobrar a 10% ao ano. O ENEM sempre dá os logs necessários.</p>
        <p><b>Escalas logarítmicas:</b> na escala Richter, cada ponto a mais é 10 vezes mais amplitude; pH 4 é 10 vezes mais ácido que pH 5.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> log responde "qual expoente?". Produto vira soma, potência desce multiplicando.</p></section>
      ${P(perg('log₃ 81 =', ['4', '27', '3', '9'], 0, '3⁴ = 81.') + perg('Sendo log 2 ≈ 0,3, log 8 ≈', ['0,9', '2,4', '0,6', '0,03'], 0, 'log 2³ = 3 · 0,3.'))}`
  };

  const sims = {
    c1(raiz) {
      const d = $(raiz, 'x1-d');
      const W = 200, H = 100, px = x => x * W / 10, py = y => H - Math.min(y, 1100) * H / 1100;
      const des = () => {
        const D = +d.value; $(raiz, 'x1-d-o').textContent = D;
        const lin = x => 10 + 10 * x, ex = x => 2 ** x;
        const pl = f => Array.from({ length: 41 }, (_, k) => k / 4).map(x => `${px(x)},${py(f(x))}`).join(' ');
        $(raiz, 'x1-svg').innerHTML = eixos(W, H) + `<polyline points="${pl(lin)}" fill="none" stroke="${COR.azul}" stroke-width="1.4"/><polyline points="${pl(ex)}" fill="none" stroke="${COR.vermelho}" stroke-width="1.4"/><line x1="${px(D)}" y1="0" x2="${px(D)}" y2="${H}" stroke="${COR.verde}" stroke-dasharray="2"/>`;
        $(raiz, 'x1-l').textContent = lin(D); $(raiz, 'x1-e').textContent = ex(D);
        $(raiz, 'x1-g').textContent = ex(D) > lin(D) ? 'dobrar (e dispara)' : ex(D) === lin(D) ? 'empate' : 'somar, por enquanto';
      };
      d.addEventListener('input', des); des();
    },
    c2(raiz) {
      const mm = $(raiz, 'x2-m'), h = $(raiz, 'x2-h'), t = $(raiz, 'x2-t');
      const des = () => {
        const M = +mm.value, Hh = +h.value, T = +t.value; $(raiz, 'x2-m-o').textContent = M + ' g'; $(raiz, 'x2-h-o').textContent = Hh; $(raiz, 'x2-t-o').textContent = T;
        const resta = M * 0.5 ** (T / Hh);
        $(raiz, 'x2-barras').innerHTML = Array.from({ length: 13 }, (_, k) => { const tt = k * 5, v = M * 0.5 ** (tt / Hh); return `<i title="${tt} anos: ${br(v, 1)} g" style="flex:1;min-height:1px;height:${100 * v / M}%;background:${tt <= T ? COR.verde : 'var(--superficie-2)'};border-radius:3px 3px 0 0"></i>`; }).join('');
        $(raiz, 'x2-conta').textContent = `m = ${M} · (1/2)^(${T}/${Hh}) = ${br(resta, 2)} g (${br(T / Hh, 2)} meias-vidas). Barras a cada 5 anos.`;
      };
      [mm, h, t].forEach(e => e.addEventListener('input', des)); des();
    },
    c3(raiz) {
      const b = $(raiz, 'x3-b'), k = $(raiz, 'x3-k');
      const des = () => {
        const B = +b.value, K = +k.value; $(raiz, 'x3-k-o').textContent = String(K).replace('-', '−');
        const n = B ** K, ns = K >= 0 ? n.toLocaleString('pt-BR') : `1/${(B ** -K).toLocaleString('pt-BR')}`;
        const nome = B === 10 ? 'log' : 'log' + { 2: '₂', 3: '₃' }[B];
        $(raiz, 'x3-n').textContent = ns; $(raiz, 'x3-l').textContent = `${nome} ${ns} = ${String(K).replace('-', '−')}`;
        $(raiz, 'x3-p').textContent = `${B}^${String(K).replace('-', '−')} = ${ns}`;
        $(raiz, 'x3-esc').textContent = B === 10 ? `Na escala logarítmica, ${ns} fica na posição ${String(K).replace('-', '−')}: cada passo é × 10.` : `Cada passo no expoente multiplica por ${B}.`;
      };
      b.addEventListener('input', des); k.addEventListener('input', des); des();
    }
  };

  const filmes = {
    bacterias: { montar: p => ({ t: texto(p, '🦠', 50, 30, 'au-medio'), u: texto(p, '', 50, 62, 'au-medio'), v: texto(p, '', 50, 88, 'au-pequeno') }), passos: [
      [2000, 'Uma bactéria. Ela se divide a cada hora.'],
      [2200, '1 hora: 2.', a => { a.t.textContent = '🦠🦠'; por(a.u, { html: N('2¹ = 2', 'au-medio') }); }],
      [2200, '3 horas: 8.', a => { a.t.textContent = '🦠'.repeat(8); por(a.u, { html: N('2³ = 8', 'au-medio') }); }],
      [2400, '5 horas: 32.', a => { a.t.textContent = '🦠'.repeat(16) + '…'; por(a.u, { html: N('2⁵ = 32', 'au-medio') }); }],
      [3000, 'Em 24 horas: mais de <b>16 milhões</b>. Multiplicar pelo mesmo fator é explosivo.', a => { por(a.u, { html: N('2²⁴ ≈ 16,8 milhões', 'au-medio au-certo-txt') }); por(a.v, { html: 'f(t) = 1 · 2ᵗ' }); }]] },
    base: { montar: p => ({ t: texto(p, '2ˣ = 32', 50, 22, 'au-medio'), u: texto(p, '', 50, 50, 'au-medio'), v: texto(p, '', 50, 78, 'au-medio') }), passos: [
      [2200, 'Escreva 32 como potência de 2.'],
      [2600, '32 = 2⁵.', a => por(a.u, { html: N('2ˣ = 2⁵', 'au-medio') })],
      [2800, 'Mesma base: iguale os expoentes. <b>x = 5</b>.', a => por(a.v, { html: N('x = 5', 'au-medio au-certo-txt') })]] },
    log: { montar: p => ({ t: texto(p, 'log 1 000 = ?', 50, 22, 'au-medio'), u: texto(p, '', 50, 50, 'au-medio'), v: texto(p, '', 50, 78, 'au-medio') }), passos: [
      [2200, 'A pergunta: 10 elevado a quanto dá 1 000?'],
      [2600, '10 · 10 · 10 = 1 000: são 3 fatores.', a => por(a.u, { html: N('10³ = 1 000', 'au-medio') })],
      [2800, 'Então <b>log 1 000 = 3</b>. O log é o expoente.', a => por(a.v, { html: N('log 1 000 = 3', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: '2ˣ = 64 →', a: ['6', '8', '32', '5'], c: 0, r: ['2⁶ = 64.', '<b>x = 6</b>.'] },
    { t: '4ˣ = 8 →', a: ['3/2', '2', '2/3', '1/2'], c: 0, r: ['2²ˣ = 2³.', '<b>x = 3/2</b>.'] },
    { t: 'log₂ 32 =', a: ['5', '16', '6', '1/5'], c: 0, r: ['2⁵ = 32.', '<b>5</b>.'] },
    { t: 'log 0,01 =', a: ['−2', '2', '−1', '0,01'], c: 0, r: ['10⁻² = 0,01.', '<b>−2</b>.'] },
    { t: 'log 5 + log 20 =', a: ['2', '25', '100', '1'], c: 0, r: ['log(5 · 20) = log 100.', '<b>2</b>.'] },
    { t: 'Uma aplicação rende 2% ao mês. O fator mensal é:', a: ['1,02', '1,2', '0,02', '2'], c: 0, r: ['1 + 0,02.', '<b>1,02</b>.'] },
    { t: 'f(x) = 3 · 2ˣ. f(4) =', a: ['48', '24', '1 296', '96'], c: 0, r: ['3 · 16.', '<b>48</b>.'] }
  ];
  const enem = [
    { t: 'Uma substância tem meia-vida de 8 horas. De 640 mg, quanto resta após 1 dia?', a: ['80 mg', '160 mg', '320 mg', '40 mg', '213 mg'], c: 0, r: ['24 h = 3 meias-vidas.', '640 → 320 → 160 → <b>80 mg</b>.'] },
    { t: 'Um investimento de R$ 1 000 rende 10% ao ano, compostos. Usando log 2 ≈ 0,30 e log 1,1 ≈ 0,04, em quantos anos (aproximadamente) o valor dobra?', a: ['7,5', '10', '5', '20', '3'], c: 0, r: ['1,1ᵗ = 2 → t · 0,04 = 0,30.', 't ≈ <b>7,5 anos</b>.'], armadilha: 'Pensar em juros simples (10 anos).' },
    { t: 'Um terremoto de magnitude 7 tem amplitude quantas vezes maior que um de magnitude 5 (escala logarítmica de base 10)?', a: ['100', '2', '20', '1,4', '1 000'], c: 0, r: ['Cada ponto = × 10.', '2 pontos: 10² = <b>100 vezes</b>.'] },
    { t: 'O número de usuários de um app é N(t) = 500 · 3ᵗ, t em meses. Em que mês chega a 40 500?', a: ['4º', '3º', '81º', '5º', '27º'], c: 0, r: ['3ᵗ = 81 = 3⁴.', '<b>t = 4</b>.'] },
    { t: 'Uma solução tem pH 3 e outra pH 6. A primeira é mais ácida quantas vezes ([H⁺] = 10⁻ᵖᴴ)?', a: ['1 000', '2', '3', '300', '30'], c: 0, r: ['10⁻³ ÷ 10⁻⁶ = 10³.', '<b>1 000 vezes</b>.'] }
  ];
  const dificil = [
    { t: '2ˣ⁺¹ + 2ˣ = 48 →', a: ['4', '3', '5', '24', '16'], c: 0, r: ['2 · 2ˣ + 2ˣ = 3 · 2ˣ = 48 → 2ˣ = 16.', '<b>x = 4</b>.'] },
    { t: 'Sendo log 2 = 0,30 e log 3 = 0,48, log 12 vale:', a: ['1,08', '0,78', '1,44', '0,144', '1,26'], c: 0, r: ['12 = 2² · 3: 2 · 0,30 + 0,48.', '= <b>1,08</b>.'] },
    { t: 'log₂ (x − 1) = 3 →', a: ['9', '7', '8', '4', '10'], c: 0, r: ['x − 1 = 2³ = 8.', '<b>x = 9</b>.'] },
    { t: 'Uma cultura tem 1 000 bactérias e cresce 20% por hora. Usando log 2 ≈ 0,30, log 3 ≈ 0,48, em quantas horas (aprox.) chega a 2 000?', a: ['3,75', '5', '2,5', '10', '6'], c: 0, r: ['1,2ᵗ = 2. log 1,2 = log(12/10) = 1,08 − 1 = 0,08.', 't = 0,30/0,08 ≈ <b>3,75 h</b>.'] },
    { t: 'O valor de log₄ 8 é:', a: ['3/2', '2', '2/3', '1/2', '32'], c: 0, r: ['4ˣ = 8 → 2²ˣ = 2³.', '<b>3/2</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2015 · Questão 152', 'O acréscimo de tecnologias no sistema produtivo industrial tem por objetivo reduzir custos e aumentar a produtividade. No primeiro ano de funcionamento, uma indústria fabricou 8 000 unidades de um determinado produto. No ano seguinte, investiu em tecnologia adquirindo novas máquinas e aumentou a produção em 50%. Estima-se que esse aumento percentual se repita nos próximos anos, garantindo um crescimento anual de 50%. Considere P a quantidade anual de produtos fabricados no ano t de funcionamento da indústria.\n\nSe a estimativa for alcançada, qual é a expressão que determina o número de unidades produzidas P em função de t, para t ≥ 1?',
      ['P(t) = 0,5 · t⁻¹ + 8 000', 'P(t) = 50 · t⁻¹ + 8 000', 'P(t) = 4 000 · t⁻¹ + 8 000', 'P(t) = 8 000 · (0,5)ᵗ⁻¹', 'P(t) = 8 000 · (1,5)ᵗ⁻¹'], 4,
      ['Crescer 50% ao ano = multiplicar por 1,5 a cada ano.', 'No ano 1 a produção é 8 000 (expoente 0), por isso o expoente é t − 1.', '<b>P(t) = 8 000 · 1,5ᵗ⁻¹</b>. Resposta: E.'], 'Usar o fator 0,5 (isso seria perder 50% ao ano).')
  ];

  cursoMM.definir('exponencial-log', {
    rotulo: 'Matemática · Módulo 3 · Curso completo', titulo: 'Exponencial e logaritmo', icone: '🦠',
    abre: 'Crescer multiplicando, fator de aumento e de queda, meia-vida, equações exponenciais, o logaritmo como expoente procurado e as escalas logarítmicas.',
    caps: [['c1', '🦠', 'Crescer multiplicando', 13], ['c2', '☢️', 'Equações e meia-vida', 14], ['c3', '🔎', 'Logaritmo', 16]],
    paginas, sims, filmes, basico, enem, dificil, reais,
    final: [basico[1], basico[4], enem[0], enem[1], enem[2], dificil[0], dificil[1], reais[0]],
    revisao: { centro: 'EXPONENCIAL E LOG', mapa: [['k · aˣ', 'k inicial, a fator'], ['Aumento i%', 'fator 1 + i'], ['Queda i%', 'fator 1 − i'], ['Mesma base', 'iguala expoentes'], ['logₐ b', 'expoente de a que dá b'], ['Escala log', 'cada ponto × 10']],
      resumo: [['Meia-vida', 'k · (1/2)^(t/h)'], ['log(ab)', 'log a + log b'], ['log(a/b)', 'log a − log b'], ['log aⁿ', 'n · log a'], ['logₐ 1', '0'], ['Base não fecha', 'aplica log nos dois lados'], ['Gráfico', 'nunca toca o eixo x']],
      armadilhas: ['Usar fator 0,5 para crescimento de 50%.', 'Esquecer o t − 1 quando o ano 1 é o inicial.', 'Pensar em juros simples numa situação exponencial.', 'Achar que log(a + b) = log a + log b.'] }
  });
})();
