// Curso de Função afim (Matemática · Módulo 3). Conteúdo próprio do M&M Estudos.
// Questões reais do ENEM: provas do INEP, resoluções nossas.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const m = n => br(n, 2).replace('-', '−');
  const plano = (conteudo) => `<line x1="-10" y1="0" x2="10" y2="0" stroke="currentColor" stroke-width=".07" opacity=".5"/><line x1="0" y1="-10" x2="0" y2="10" stroke="currentColor" stroke-width=".07" opacity=".5"/>${conteudo}`;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>f(x) = ax + b: o que cada letra faz</h1>
      <p class="au-abre">A função afim é a mais cobrada do ENEM: tarifa fixa mais valor por unidade. O b diz onde a reta começa; o a diz quão rápido ela sobe.</p></header>
      <section class="cr-sim" aria-label="Coeficientes da reta"><h3>Mexa no a e no b</h3>
        ${ctl('a1-a', 'a (taxa / inclinação)', -3, 3, 1, 0.5)}${ctl('a1-b', 'b (valor inicial)', -6, 6, 2)}
        <svg id="a1-svg" viewBox="-10 -10 20 20" style="width:100%;max-width:300px;display:block;margin:auto;background:var(--superficie-2);border-radius:8px"></svg>
        <p class="au-formula" id="a1-conta"></p><div class="au-recado" id="a1-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Coeficiente linear e angular</h2>
        <div class="au-filme" data-filme="degraus" aria-label="Animação: a reta sobe a a cada passo"></div>
        <p><b>b (coeficiente linear)</b>: o valor quando x = 0. É onde a reta corta o eixo y. Na conta de táxi, é a bandeirada.</p>
        <p><b>a (coeficiente angular)</b>: quanto o y muda quando o x aumenta 1. a &gt; 0: crescente; a &lt; 0: decrescente; a = 0: constante (reta horizontal).</p></section>
      <section class="au-bloco"><h2>Zero da função</h2>
        <p>O zero (ou raiz) é o x em que f(x) = 0: onde a reta corta o eixo x. ax + b = 0 → <b>x = −b/a</b>. Exemplo: f(x) = 2x − 6 → zero em x = 3.</p>
        <p><b>Linear</b> é o caso b = 0 (f(x) = ax): passa pela origem e x e y são <b>diretamente proporcionais</b>.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> b = valor inicial (corta o eixo y); a = taxa por unidade (inclinação); zero em −b/a.</p></section>
      ${P(perg('Em f(x) = −4x + 12, a função é:', ['crescente, corta y em 12', 'decrescente, corta y em 12', 'decrescente, corta y em −4', 'crescente, corta y em −4'], 1, 'a = −4 < 0; b = 12.') + perg('O zero de f(x) = 5x + 20 é:', ['4', '−4', '20', '−20'], 1, '5x + 20 = 0 → x = −4.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Achar a lei a partir de dados</h1>
      <p class="au-abre">O ENEM dá dois pontos, uma tabela ou um texto e pede a expressão. Com dois pontos, a reta fica inteiramente determinada.</p></header>
      <section class="cr-sim" aria-label="Reta por dois pontos"><h3>Escolha dois pontos e veja a lei sair</h3>
        ${ctl('a2-x1', 'x₁', -8, 8, 1)}${ctl('a2-y1', 'y₁', -8, 8, 3)}${ctl('a2-x2', 'x₂', -8, 8, 4)}${ctl('a2-y2', 'y₂', -8, 8, 9)}
        <svg id="a2-svg" viewBox="-10 -10 20 20" style="width:100%;max-width:300px;display:block;margin:auto;background:var(--superficie-2);border-radius:8px"></svg>
        <ol class="au-passos" id="a2-passos"></ol></section>
      <section class="au-bloco"><h2>Dois pontos → a e b</h2>
        <div class="au-filme" data-filme="pontos" aria-label="Animação: reta por (1, 3) e (4, 9)"></div>
        <ol class="au-passos"><li><b>a = Δy/Δx</b> = (y₂ − y₁)/(x₂ − x₁). De (1; 3) a (4; 9): a = 6/3 = 2.</li><li>Ache b substituindo um ponto: 3 = 2 · 1 + b → b = 1.</li><li>Lei: <b>f(x) = 2x + 1</b>. Confira no outro ponto: 2 · 4 + 1 = 9 ✓.</li></ol></section>
      <section class="au-bloco"><h2>Do texto para a lei</h2>
        <p>"Uma assinatura custa R$ 40 por mês mais R$ 0,20 por mensagem": f(x) = 0,20x + 40. O valor <b>fixo</b> é o b; o valor <b>por unidade</b> é o a. Em tabelas, se o y cresce sempre o mesmo valor, é afim e esse valor é o a.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> a = Δy/Δx; depois substitui um ponto para achar b. Fixo = b, por unidade = a.</p></section>
      ${P(perg('A reta passa por (0; 5) e (2; 11). A lei é:', ['f(x) = 3x + 5', 'f(x) = 5x + 3', 'f(x) = 6x + 5', 'f(x) = 2x + 11'], 0, 'b = 5 (ponto com x = 0); a = 6/2 = 3.') + perg('Tabela: x = 1, 2, 3 → y = 7, 4, 1. A lei é:', ['y = −3x + 10', 'y = 3x + 4', 'y = −3x + 7', 'y = x + 6'], 0, 'a = −3; 7 = −3 + b → b = 10.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Comparar planos e o ponto de equilíbrio</h1>
      <p class="au-abre">Qual plano compensa? A partir de quantas unidades a empresa lucra? Duas retas, um cruzamento, e a resposta está no lado certo dele.</p></header>
      <section class="cr-sim" aria-label="Custo e receita"><h3>Custo × receita: onde começa o lucro?</h3>
        ${ctl('a3-cf', 'Custo fixo (R$)', 0, 600, 300, 50)}${ctl('a3-cu', 'Custo por peça (R$)', 1, 20, 5)}${ctl('a3-p', 'Preço de venda (R$)', 2, 30, 15)}
        <svg id="a3-svg" viewBox="-4 -4 208 108" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        <p class="au-formula" id="a3-conta"></p><div class="au-recado" id="a3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Ponto de equilíbrio</h2>
        <div class="au-filme" data-filme="equilibrio" aria-label="Animação: custo e receita se cruzam"></div>
        <p>Custo C(x) = 300 + 5x; receita R(x) = 15x. Lucro L(x) = R − C = 10x − 300. Sem prejuízo: L ≥ 0 → <b>x ≥ 30</b>. À esquerda do cruzamento, prejuízo; à direita, lucro.</p></section>
      <section class="au-bloco"><h2>Inequação do 1º grau</h2>
        <p>"Mais barato que", "no mínimo", "não ter prejuízo" viram desigualdades. Resolva como equação, com um cuidado: <b>multiplicar ou dividir por número negativo inverte o sinal</b>. −2x &gt; 6 → x &lt; −3.</p>
        <p>Cuidado com "quantidade mínima": se o cálculo dá x ≥ 33,3, a resposta é <b>34</b> peças (inteiro).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> lucro = receita − custo; o cruzamento é o equilíbrio. Dividiu por negativo, inverte a desigualdade.</p></section>
      ${P(perg('Plano A: R$ 50 + R$ 1/min. Plano B: R$ 2/min. A partir de quantos minutos A é melhor?', ['mais de 50', 'mais de 25', 'mais de 100', 'mais de 2'], 0, '50 + x < 2x → x > 50.') + perg('Resolvendo 3 − 2x ≥ 9:', ['x ≥ −3', 'x ≤ −3', 'x ≥ 3', 'x ≤ 3'], 1, '−2x ≥ 6 → divide por −2 e inverte: x ≤ −3.'))}`
  };

  const sims = {
    c1(raiz) {
      const a = $(raiz, 'a1-a'), b = $(raiz, 'a1-b');
      const des = () => {
        const A = +a.value, B = +b.value; $(raiz, 'a1-a-o').textContent = m(A); $(raiz, 'a1-b-o').textContent = m(B);
        const zero = A ? -B / A : null;
        $(raiz, 'a1-svg').innerHTML = plano(`<line x1="-10" y1="${-(A * -10 + B)}" x2="10" y2="${-(A * 10 + B)}" stroke="${COR.azul}" stroke-width=".22"/><circle cx="0" cy="${-B}" r=".4" fill="${COR.amarelo}"/>` + (zero !== null && Math.abs(zero) <= 10 ? `<circle cx="${zero}" cy="0" r=".4" fill="${COR.verde}"/>` : ''));
        $(raiz, 'a1-conta').textContent = `f(x) = ${A ? m(A) + 'x' : ''}${B ? (B > 0 && A ? ' + ' : B < 0 ? ' − ' : '') + br(Math.abs(B), 0) : A ? '' : '0'}`;
        $(raiz, 'a1-recado').textContent = (A > 0 ? `Crescente: a cada 1 em x, sobe ${m(A)}.` : A < 0 ? `Decrescente: a cada 1 em x, desce ${m(-A)}.` : 'Constante: reta horizontal.') + ` Corta o eixo y em ${m(B)} (amarelo)` + (zero !== null ? ` e o eixo x em ${m(zero)} (verde).` : '.');
      };
      a.addEventListener('input', des); b.addEventListener('input', des); des();
    },
    c2(raiz) {
      const ids = ['a2-x1', 'a2-y1', 'a2-x2', 'a2-y2'].map(i => $(raiz, i));
      const des = () => {
        const [x1, y1, x2, y2] = ids.map(e => +e.value); ids.forEach(e => { $(raiz, e.id + '-o').textContent = m(+e.value); });
        const pts = `<circle cx="${x1}" cy="${-y1}" r=".45" fill="${COR.amarelo}"/><circle cx="${x2}" cy="${-y2}" r=".45" fill="${COR.amarelo}"/>`;
        if (x1 === x2) { $(raiz, 'a2-svg').innerHTML = plano(pts); $(raiz, 'a2-passos').innerHTML = '<li>Mesmo x nos dois pontos: reta vertical, não é função.</li>'; return; }
        const A = (y2 - y1) / (x2 - x1), B = y1 - A * x1;
        $(raiz, 'a2-svg').innerHTML = plano(`<line x1="-10" y1="${-(A * -10 + B)}" x2="10" y2="${-(A * 10 + B)}" stroke="${COR.azul}" stroke-width=".22"/>` + pts);
        $(raiz, 'a2-passos').innerHTML = [`a = (${m(y2)} − ${y1 < 0 ? '(' + m(y1) + ')' : m(y1)}) / (${m(x2)} − ${x1 < 0 ? '(' + m(x1) + ')' : m(x1)}) = ${m(y2 - y1)}/${m(x2 - x1)} = ${m(A)}`, `${m(y1)} = ${m(A)} · ${x1 < 0 ? '(' + m(x1) + ')' : m(x1)} + b → b = ${m(B)}`, `f(x) = ${m(A)}x ${B < 0 ? '−' : '+'} ${m(Math.abs(B))}`].map(t => `<li>${t}</li>`).join('');
      };
      ids.forEach(e => e.addEventListener('input', des)); des();
    },
    c3(raiz) {
      const cf = $(raiz, 'a3-cf'), cu = $(raiz, 'a3-cu'), p = $(raiz, 'a3-p');
      const W = 200, H = 100, X = 100, Y = 2000, px = x => x * W / X, py = y => H - Math.min(y, Y) * H / Y;
      const des = () => {
        const F = +cf.value, U = +cu.value, Pp = +p.value; $(raiz, 'a3-cf-o').textContent = F; $(raiz, 'a3-cu-o').textContent = U; $(raiz, 'a3-p-o').textContent = Pp;
        const eq = Pp > U ? F / (Pp - U) : null;
        $(raiz, 'a3-svg').innerHTML = `<line x1="0" y1="${H}" x2="${W}" y2="${H}" stroke="currentColor" stroke-width=".6" opacity=".5"/><line x1="0" y1="0" x2="0" y2="${H}" stroke="currentColor" stroke-width=".6" opacity=".5"/>` +
          `<line x1="0" y1="${py(F)}" x2="${W}" y2="${py(F + U * X)}" stroke="${COR.vermelho}" stroke-width="1.4"/><line x1="0" y1="${py(0)}" x2="${W}" y2="${py(Pp * X)}" stroke="${COR.verde}" stroke-width="1.4"/>` +
          (eq !== null && eq <= X ? `<circle cx="${px(eq)}" cy="${py(Pp * eq)}" r="2.6" fill="${COR.amarelo}"/>` : '') +
          `<text x="${W - 2}" y="8" font-size="6" text-anchor="end" fill="${COR.verde}">receita</text><text x="${W - 2}" y="16" font-size="6" text-anchor="end" fill="${COR.vermelho}">custo</text>`;
        $(raiz, 'a3-conta').textContent = `C(x) = ${F} + ${U}x · R(x) = ${Pp}x · L(x) = ${Pp - U}x − ${F}`;
        $(raiz, 'a3-recado').textContent = eq === null ? 'Preço menor ou igual ao custo por peça: nunca dá lucro.' : `Equilíbrio em x = ${br(eq, 2)}. Sem prejuízo a partir de ${Math.ceil(eq)} peças.`;
      };
      [cf, cu, p].forEach(e => e.addEventListener('input', des)); des();
    }
  };

  const filmes = {
    degraus: { montar: p => ({ a: barra(p, 'b = 2', 6, 80, 10, COR.amarelo), b: barra(p, '', 18, 64, 0, COR.azul), c: barra(p, '', 30, 48, 0, COR.azul), d: barra(p, '', 42, 32, 0, COR.azul), t: texto(p, '', 76, 20, 'au-medio') }), passos: [
      [2200, 'Começa em <b>b = 2</b> (x = 0).'],
      [2200, 'x = 1: sobe <b>a</b>.', a => largura(a.b, 10, '+a')],
      [2200, 'x = 2: sobe mais <b>a</b>.', a => largura(a.c, 10, '+a')],
      [2200, 'x = 3: mais <b>a</b>. Degraus iguais = reta.', a => largura(a.d, 10, '+a')],
      [2600, 'f(x) = ax + b.', a => por(a.t, { html: N('ax + b', 'au-medio au-certo-txt') })]] },
    pontos: { montar: p => ({ t: texto(p, '(1; 3) e (4; 9)', 50, 18, 'au-medio'), u: texto(p, '', 50, 44, 'au-medio'), v: texto(p, '', 50, 68, 'au-medio'), w: texto(p, '', 50, 90, 'au-medio') }), passos: [
      [2200, 'Dois pontos da reta.'],
      [2600, 'a = (9 − 3)/(4 − 1) = 6/3 = 2.', a => por(a.u, { html: N('a = 2', 'au-medio') })],
      [2600, 'Substitui (1; 3): 3 = 2 + b → b = 1.', a => por(a.v, { html: N('b = 1', 'au-medio au-cor-d') })],
      [2800, '<b>f(x) = 2x + 1</b>.', a => por(a.w, { html: N('f(x) = 2x + 1', 'au-medio au-certo-txt') })]] },
    equilibrio: { montar: p => ({ c: barra(p, 'custo 300 + 5x', 6, 30, 0, COR.vermelho), r: barra(p, 'receita 15x', 6, 54, 0, COR.verde), t: texto(p, '', 50, 84, 'au-medio') }), passos: [
      [2400, 'Custo começa em 300 e sobe 5 por peça.', a => largura(a.c, 70, 'custo 300 + 5x')],
      [2400, 'Receita começa em 0 e sobe 15 por peça.', a => largura(a.r, 70, 'receita 15x')],
      [2800, 'Cruzam quando 15x = 300 + 5x → <b>x = 30</b>.', a => por(a.t, { html: N('equilíbrio: 30 peças', 'au-medio au-certo-txt') })],
      [2600, 'Antes de 30: prejuízo. Depois: lucro de R$ 10 por peça.']] }
  };

  const basico = [
    { t: 'f(x) = 3x − 7. f(4) =', a: ['5', '19', '−5', '12'], c: 0, r: ['12 − 7.', '<b>5</b>.'] },
    { t: 'Em f(x) = 8 − 2x, o coeficiente angular é:', a: ['8', '−2', '2', '6'], c: 1, r: ['Multiplica o x.', '<b>−2</b>.'] },
    { t: 'A reta passa por (2; 7) e (5; 16). O coeficiente angular é:', a: ['3', '9', '1/3', '4,5'], c: 0, r: ['9/3.', '<b>3</b>.'] },
    { t: 'Zero de f(x) = −3x + 15:', a: ['5', '−5', '15', '3'], c: 0, r: ['−3x + 15 = 0.', '<b>x = 5</b>.'] },
    { t: 'f é afim com f(0) = 4 e f(1) = 7. f(10) =', a: ['34', '74', '40', '30'], c: 0, r: ['b = 4, a = 3.', '30 + 4 = <b>34</b>.'] },
    { t: '2x − 5 < 3x + 1 →', a: ['x > −6', 'x < −6', 'x > 6', 'x < 6'], c: 0, r: ['−x < 6 → x > −6 (inverteu).', '<b>x &gt; −6</b>.'] },
    { t: 'Qual função é decrescente?', a: ['f(x) = 2x', 'f(x) = x + 9', 'f(x) = 5 − x', 'f(x) = 3'], c: 2, r: ['a = −1 < 0.', '<b>5 − x</b>.'] }
  ];
  const enem = [
    { t: 'Um reservatório tem 1 200 L e perde 40 L por hora por um vazamento. A lei do volume V em função das horas t e o tempo para esvaziar são:', a: ['V = 1 200 − 40t; 30 h', 'V = 40t − 1 200; 30 h', 'V = 1 200 + 40t; 30 h', 'V = 1 200 − 40t; 48 h', 'V = 1 200t − 40; 30 h'], c: 0, r: ['Começa em 1 200 e cai 40 por hora.', 'V = 0 → t = <b>30 h</b>.'] },
    { t: 'Uma locadora cobra R$ 90 por dia mais R$ 0,50 por km; outra, R$ 60 por dia mais R$ 0,80 por km. Para 1 dia, a partir de quantos km a primeira é mais vantajosa?', a: ['mais de 100 km', 'mais de 30 km', 'mais de 60 km', 'mais de 150 km', 'mais de 200 km'], c: 0, r: ['90 + 0,5x < 60 + 0,8x → 30 < 0,3x.', '<b>x &gt; 100 km</b>.'] },
    { t: 'Uma vela de 20 cm queima 1,5 cm por hora. Depois de quanto tempo ela terá 8 cm?', a: ['8 h', '12 h', '5,3 h', '13,3 h', '6 h'], c: 0, r: ['20 − 1,5t = 8 → 1,5t = 12.', '<b>t = 8 h</b>.'] },
    { t: 'Em uma cidade, a temperatura cai 0,6 °C a cada 100 m de altitude. Se ao nível do mar faz 28 °C, a 1 500 m faz:', a: ['19 °C', '27,1 °C', '9 °C', '22 °C', '18,4 °C'], c: 0, r: ['T(h) = 28 − 0,006h.', 'T(1 500) = 28 − 9 = <b>19 °C</b>.'], armadilha: 'Usar 0,6 por metro em vez de por 100 m.' },
    { t: 'Um taxista cobra R$ 4,50 de bandeirada. Uma corrida de 8 km custou R$ 26,50. Quanto custaria uma de 12 km?', a: ['R$ 37,50', 'R$ 39,75', 'R$ 33,00', 'R$ 42,00', 'R$ 36,00'], c: 0, r: ['Por km: (26,50 − 4,50)/8 = 2,75.', '4,50 + 2,75 · 12 = <b>R$ 37,50</b>.'], armadilha: 'Fazer regra de três direta (26,50 → 8 km), que ignora a bandeirada (dá R$ 39,75).' }
  ];
  const dificil = [
    { t: 'f é afim, f(2) = 5 e f(6) = 17. Quanto vale f(f(1))?', a: ['5', '2', '8', '11', '14'], c: 0, r: ['a = 12/4 = 3; 5 = 6 + b → b = −1. f(x) = 3x − 1.', 'f(1) = 2; f(2) = <b>5</b>.'] },
    { t: 'Uma empresa tem custo fixo de R$ 8 000 e custo de R$ 12 por unidade, vendendo cada uma por R$ 28. Para lucro de pelo menos R$ 4 000, deve vender no mínimo:', a: ['750', '500', '334', '250', '1 000'], c: 0, r: ['16x − 8 000 ≥ 4 000 → 16x ≥ 12 000.', '<b>x ≥ 750</b>.'] },
    { t: 'As retas y = 2x + 1 e y = −x + 7 se cruzam no ponto:', a: ['(2; 5)', '(3; 4)', '(1; 3)', '(6; 1)', '(−2; −3)'], c: 0, r: ['2x + 1 = −x + 7 → x = 2.', 'y = 5: <b>(2; 5)</b>.'] },
    { t: 'A área do triângulo formado pela reta y = −2x + 8 com os eixos coordenados é:', a: ['16', '32', '8', '4', '64'], c: 0, r: ['Corta y em 8 e x em 4.', 'Área = 4 · 8 / 2 = <b>16</b>.'] },
    { t: 'Uma função afim tem f(3) = 0 e é decrescente. Para quais x temos f(x) > 0?', a: ['x < 3', 'x > 3', 'x = 3', 'todos os reais', 'nenhum'], c: 0, r: ['Decrescente: à esquerda da raiz, ela está acima do eixo.', '<b>x &lt; 3</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2023 · Questão 162', 'Para concretar a laje de sua residência, uma pessoa contratou uma construtora. Tal empresa informa que o preço y do concreto bombeado é composto de duas partes: uma fixa, chamada de taxa de bombeamento, e uma variável, que depende do volume x de concreto utilizado. Sabe-se que a taxa de bombeamento custa R$ 500,00 e que o metro cúbico do concreto bombeado é de R$ 250,00.\n\nA expressão que representa o preço y em função do volume x, em metro cúbico, é',
      ['y = 250x', 'y = 500x', 'y = 750x', 'y = 250x + 500', 'y = 500x + 250'], 3, ['A parte fixa (taxa de bombeamento) é o b: 500.', 'O valor por m³ é o a: 250.', '<b>y = 250x + 500</b>. Resposta: D.'], 'Trocar o fixo com o valor por unidade (alternativa E).'),
    cursoMM.real('ENEM 2011 · Questão 180', 'Uma indústria fabrica um único tipo de produto e sempre vende tudo o que produz. O custo total para fabricar uma quantidade q de produtos é dado por uma função, simbolizada por CT, enquanto o faturamento que a empresa obtém com a venda da quantidade q também é uma função, simbolizada por FT. O lucro total (LT) obtido pela venda da quantidade q de produtos é dado pela expressão LT(q) = FT(q) – CT(q).\n\nConsiderando-se as funções FT(q) = 5q e CT(q) = 2q + 12 como faturamento e custo, qual a quantidade mínima de produtos que a indústria terá de fabricar para não ter prejuízo?',
      ['0', '1', '3', '4', '5'], 3, ['LT(q) = 5q − (2q + 12) = 3q − 12.', 'Sem prejuízo: 3q − 12 ≥ 0 → q ≥ 4.', '<b>4 produtos</b>. Resposta: D.'], 'Esquecer o parêntese e fazer 5q − 2q + 12.')
  ];

  cursoMM.definir('funcao-afim', {
    rotulo: 'Matemática · Módulo 3 · Curso completo', titulo: 'Função afim', icone: '📐',
    abre: 'O que a e b fazem na reta, zero da função, achar a lei por dois pontos ou pelo texto, comparar planos, ponto de equilíbrio e inequações.',
    caps: [['c1', '📏', 'O a e o b', 13], ['c2', '📍', 'Achar a lei', 14], ['c3', '⚖️', 'Planos, lucro e inequações', 15]],
    paginas, sims, filmes, basico, enem, dificil, reais,
    final: [basico[2], basico[5], enem[1], enem[4], dificil[1], dificil[2], reais[0], reais[1]],
    revisao: { centro: 'FUNÇÃO AFIM', mapa: [['b', 'valor inicial, corta y'], ['a', 'taxa, inclinação'], ['Zero', 'x = −b/a'], ['Dois pontos', 'a = Δy/Δx'], ['Equilíbrio', 'receita = custo'], ['Inequação', 'negativo inverte']],
      resumo: [['Fixo + por unidade', 'f(x) = ax + b'], ['a > 0 / a < 0', 'crescente / decrescente'], ['b = 0', 'linear, proporcional'], ['Achar b', 'substitui um ponto'], ['Lucro', 'receita − custo'], ['Mínimo inteiro', 'arredonda para cima'], ['Duas retas', 'iguale para achar o cruzamento']],
      armadilhas: ['Trocar o fixo pelo valor por unidade.', 'Usar regra de três com valor fixo no meio.', 'Não inverter o sinal ao dividir por negativo.', 'Esquecer o parêntese no custo ao calcular o lucro.'] }
  });
})();
