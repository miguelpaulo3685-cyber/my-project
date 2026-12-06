// Curso de Função quadrática (Matemática · Módulo 3). Conteúdo próprio do M&M Estudos.
// Questão real do ENEM: prova do INEP, resolução nossa.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const m = n => br(n, 2).replace('-', '−');
  const plano = c => `<line x1="-10" y1="0" x2="10" y2="0" stroke="currentColor" stroke-width=".07" opacity=".5"/><line x1="0" y1="-10" x2="0" y2="10" stroke="currentColor" stroke-width=".07" opacity=".5"/>${c}`;
  const curva = (f, cor) => { const p = []; for (let x = -10; x <= 10; x += 0.2) { const y = f(x); if (Math.abs(y) < 30) p.push(`${x.toFixed(2)},${(-y).toFixed(2)}`); } return `<polyline points="${p.join(' ')}" fill="none" stroke="${cor}" stroke-width=".22"/>`; };

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>A parábola e o que a, b e c fazem</h1>
      <p class="au-abre">Bola chutada, jato de água, antena, ponte: tudo parábola. f(x) = ax² + bx + c, e cada coeficiente muda o desenho de um jeito que dá para prever.</p></header>
      <section class="cr-sim" aria-label="Coeficientes da parábola"><h3>Mexa em a, b e c</h3>
        ${ctl('q1-a', 'a', -2, 2, 1, 0.25)}${ctl('q1-b', 'b', -6, 6, -2)}${ctl('q1-c', 'c', -8, 8, -3)}
        <svg id="q1-svg" viewBox="-10 -10 20 20" style="width:100%;max-width:300px;display:block;margin:auto;background:var(--superficie-2);border-radius:8px"></svg>
        <div class="au-recado" id="q1-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>O papel de cada letra</h2>
        <div class="au-filme" data-filme="concavidade" aria-label="Animação: a positivo sorri, a negativo faz careta"></div>
        <ul class="au-pegadinhas"><li><b>a</b>: concavidade. a &gt; 0, boca para cima (tem mínimo); a &lt; 0, boca para baixo (tem máximo). Quanto maior |a|, mais fechada.</li><li><b>c</b>: onde corta o eixo y (f(0) = c).</li><li><b>b</b>: desloca o vértice para os lados. Se b = 0, o vértice fica no eixo y.</li></ul></section>
      <section class="au-bloco"><h2>Raízes = onde corta o eixo x</h2>
        <p>As raízes são as soluções de ax² + bx + c = 0 (Bhaskara). O Δ conta quantas: Δ &gt; 0, corta em 2 pontos; Δ = 0, encosta em 1; Δ &lt; 0, não toca o eixo x.</p>
        <p><b>Forma fatorada:</b> se as raízes são r₁ e r₂, f(x) = a(x − r₁)(x − r₂). Útil para montar a lei quando o ENEM dá onde a parábola corta o chão.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> a = boca (cima/baixo), c = corta y, Δ = quantas vezes corta x.</p></section>
      ${P(perg('f(x) = −2x² + 3x + 5 tem concavidade:', ['para cima, corta y em 5', 'para baixo, corta y em 5', 'para baixo, corta y em −2', 'para cima, corta y em 3'], 1, 'a = −2 < 0; c = 5.') + perg('Uma parábola com raízes 1 e 5 e a = 2 tem lei:', ['2(x − 1)(x − 5)', '2(x + 1)(x + 5)', '(x − 1)(x − 5)', '2x² + 6x + 5'], 0, 'f(x) = a(x − r₁)(x − r₂).'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>O vértice: máximo e mínimo</h1>
      <p class="au-abre">Altura máxima da bola, lucro máximo, custo mínimo, maior área com a mesma cerca. Toda questão de "máximo" ou "mínimo" com x² é o vértice da parábola.</p></header>
      <section class="cr-sim" aria-label="Lançamento de bola"><h3>Chute a bola: h(t) = −5t² + v·t</h3>
        ${ctl('q2-v', 'Velocidade inicial v (m/s)', 5, 30, 20)}
        <svg id="q2-svg" viewBox="-2 -50 64 54" style="width:100%;max-width:420px;display:block;margin:auto;background:var(--superficie-2);border-radius:8px"></svg>
        <div class="cr-trio"><div><small>Tempo da altura máxima</small><span class="cr-num" id="q2-tv"></span></div><div><small>Altura máxima</small><span class="cr-num" id="q2-hv"></span></div><div><small>Volta ao chão</small><span class="cr-num" id="q2-tc"></span></div></div></section>
      <section class="au-bloco"><h2>As fórmulas do vértice</h2>
        <div class="au-filme" data-filme="vertice" aria-label="Animação: vértice no meio das raízes"></div>
        <p><b>xᵥ = −b/2a</b> (é exatamente o ponto médio das raízes, por simetria) e <b>yᵥ = −Δ/4a</b> (ou simplesmente f(xᵥ)).</p>
        <p>h(t) = −5t² + 20t: tᵥ = −20/(2 · −5) = 2 s; hᵥ = h(2) = −20 + 40 = <b>20 m</b>. As raízes são 0 e 4: o vértice está no meio, em 2.</p></section>
      <section class="au-bloco"><h2>Qual dos dois a questão pede?</h2>
        <ul class="au-pegadinhas"><li>"<b>Em que instante</b>", "<b>quantas unidades</b>", "<b>qual preço</b>" → xᵥ.</li><li>"<b>Qual a altura máxima</b>", "<b>qual o lucro máximo</b>" → yᵥ.</li></ul>
        <p><b>Imagem:</b> se a &gt; 0, Im = [yᵥ, +∞); se a &lt; 0, Im = (−∞, yᵥ].</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> xᵥ = −b/2a (meio das raízes); yᵥ = f(xᵥ). Leia se pedem o x ou o y do vértice.</p></section>
      ${P(perg('O lucro de uma loja é L(x) = −x² + 40x − 300. O lucro máximo é:', ['R$ 100', 'R$ 20', 'R$ 400', 'R$ 300'], 0, 'xᵥ = 20; L(20) = −400 + 800 − 300 = 100.') + perg('f(x) = x² − 6x + 10 tem valor mínimo em x =', ['3', '−3', '1', '6'], 0, 'xᵥ = 6/2 = 3 (o valor mínimo é f(3) = 1).'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Otimização e sinal da função</h1>
      <p class="au-abre">Com 40 m de cerca, qual retângulo tem a maior área? Quando o lucro é positivo? Montar a função é metade do trabalho; o vértice e o sinal fazem o resto.</p></header>
      <section class="cr-sim" aria-label="Maior área com cerca fixa"><h3>40 m de cerca: escolha a largura</h3>
        ${ctl('q3-x', 'Largura x (m)', 1, 19, 6)}
        <div style="display:flex;justify-content:center;align-items:center;height:160px"><div id="q3-ret" style="border:3px solid ${COR.verde};background:color-mix(in srgb,${COR.verde} 18%,transparent);border-radius:4px;transition:all .15s;display:flex;align-items:center;justify-content:center;font-size:.85rem"></div></div>
        <p class="au-formula" id="q3-conta"></p><div class="au-recado" id="q3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Montar a função a otimizar</h2>
        <div class="au-filme" data-filme="cerca" aria-label="Animação: a área máxima é o quadrado"></div>
        <p>Perímetro 40: largura x, comprimento 20 − x. Área A(x) = x(20 − x) = −x² + 20x. Vértice: xᵥ = 10 → quadrado 10 × 10, área <b>100 m²</b>. Raízes 0 e 20 (retângulos "achatados", área zero).</p>
        <p><b>Preço e demanda:</b> se a cada R$ 1 de aumento vendo 10 unidades a menos, a receita (preço × quantidade) vira uma parábola. Monte e ache o vértice.</p></section>
      <section class="au-bloco"><h2>Estudo do sinal</h2>
        <p>Com raízes r₁ &lt; r₂ e a &gt; 0: f é negativa <b>entre</b> as raízes e positiva fora. Com a &lt; 0, o contrário. Exemplo: L(x) = −x² + 40x − 300 tem raízes 10 e 30; o lucro é positivo para 10 &lt; x &lt; 30.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> escreva a grandeza em função de uma variável, ache o vértice. Sinal: entre as raízes, sinal contrário ao de a.</p></section>
      ${P(perg('Com 60 m de cerca, a maior área retangular possível é:', ['225 m²', '900 m²', '200 m²', '3 600 m²'], 0, 'Quadrado de lado 15: 225 m².') + perg('Para quais x temos x² − 5x + 6 < 0?', ['2 < x < 3', 'x < 2 ou x > 3', 'x > 3', 'nenhum'], 0, 'Raízes 2 e 3; a > 0 → negativa entre elas.'))}`
  };

  const sims = {
    c1(raiz) {
      const a = $(raiz, 'q1-a'), b = $(raiz, 'q1-b'), c = $(raiz, 'q1-c');
      const des = () => {
        let A = +a.value; const B = +b.value, C = +c.value; if (A === 0) A = 0.25;
        $(raiz, 'q1-a-o').textContent = m(A); $(raiz, 'q1-b-o').textContent = m(B); $(raiz, 'q1-c-o').textContent = m(C);
        const D = B * B - 4 * A * C, xv = -B / (2 * A), yv = -D / (4 * A);
        const r = D >= 0 ? [(-B - Math.sqrt(D)) / (2 * A), (-B + Math.sqrt(D)) / (2 * A)] : [];
        $(raiz, 'q1-svg').innerHTML = plano(curva(x => A * x * x + B * x + C, COR.azul) + `<circle cx="0" cy="${-C}" r=".35" fill="${COR.amarelo}"/><circle cx="${xv}" cy="${-yv}" r=".4" fill="${COR.roxo}"/>` + r.map(x => `<circle cx="${x}" cy="0" r=".35" fill="${COR.verde}"/>`).join(''));
        $(raiz, 'q1-recado').textContent = `Boca para ${A > 0 ? 'cima (mínimo)' : 'baixo (máximo)'}. Corta y em ${m(C)} (amarelo). Vértice (${m(xv)}; ${m(yv)}) em roxo. Δ = ${m(D)}: ` + (D > 0 ? `raízes ${m(r[0])} e ${m(r[1])} (verde).` : D === 0 ? `raiz dupla em ${m(r[0])}.` : 'não corta o eixo x.');
      };
      [a, b, c].forEach(e => e.addEventListener('input', des)); des();
    },
    c2(raiz) {
      const v = $(raiz, 'q2-v');
      const des = () => {
        const V = +v.value; $(raiz, 'q2-v-o').textContent = V;
        const tv = V / 10, hv = V * V / 20, tc = V / 5;
        const sx = 60 / 6, sy = 46 / 45;
        const p = []; for (let t = 0; t <= tc + 1e-9; t += tc / 40) p.push(`${(t * sx).toFixed(2)},${(-(-5 * t * t + V * t) * sy).toFixed(2)}`);
        $(raiz, 'q2-svg').innerHTML = `<line x1="0" y1="0" x2="62" y2="0" stroke="currentColor" stroke-width=".3" opacity=".6"/><polyline points="${p.join(' ')}" fill="none" stroke="${COR.azul}" stroke-width=".6"/><line x1="${tv * sx}" y1="0" x2="${tv * sx}" y2="${-hv * sy}" stroke="${COR.roxo}" stroke-dasharray="1"/><circle cx="${tv * sx}" cy="${-hv * sy}" r="1.2" fill="${COR.roxo}"/><text x="${tv * sx + 1.5}" y="${-hv * sy - 1}" font-size="3" fill="currentColor">${br(hv, 1)} m</text>`;
        $(raiz, 'q2-tv').textContent = br(tv, 1) + ' s'; $(raiz, 'q2-hv').textContent = br(hv, 1) + ' m'; $(raiz, 'q2-tc').textContent = br(tc, 1) + ' s';
      };
      v.addEventListener('input', des); des();
    },
    c3(raiz) {
      const x = $(raiz, 'q3-x');
      const des = () => {
        const X = +x.value, Y = 20 - X, A = X * Y; $(raiz, 'q3-x-o').textContent = X;
        const r = $(raiz, 'q3-ret'); r.style.width = X * 12 + 'px'; r.style.height = Y * 7 + 'px'; r.textContent = `${A} m²`;
        $(raiz, 'q3-conta').textContent = `${X} m × ${Y} m = ${A} m² · A(x) = x(20 − x)`;
        $(raiz, 'q3-recado').textContent = X === 10 ? 'Máximo! O quadrado 10 × 10 dá 100 m², o vértice da parábola.' : `Faltam ${100 - A} m² para o máximo. Tente chegar mais perto de x = 10.`;
      };
      x.addEventListener('input', des); des();
    }
  };

  const filmes = {
    concavidade: { montar: p => ({ t: texto(p, 'a > 0', 26, 22, 'au-medio'), u: texto(p, '', 26, 56, 'au-grande'), v: texto(p, 'a < 0', 74, 22, 'au-medio'), w: texto(p, '', 74, 56, 'au-grande'), z: texto(p, '', 50, 88, 'au-pequeno') }), passos: [
      [2400, '<b>a positivo</b>: boca para cima. Tem ponto mais baixo (mínimo).', a => por(a.u, { html: N('∪', 'au-grande au-certo-txt') })],
      [2600, '<b>a negativo</b>: boca para baixo. Tem ponto mais alto (máximo).', a => por(a.w, { html: N('∩', 'au-grande au-cor-d') })],
      [2800, 'Bola chutada, lucro com preço alto demais: a &lt; 0, há um máximo.', a => por(a.z, { html: 'h(t) = −5t² + 20t → a = −5' })]] },
    vertice: { montar: p => ({ t: texto(p, 'h(t) = −5t² + 20t', 50, 16, 'au-medio'), u: texto(p, '', 50, 40, 'au-medio'), v: texto(p, '', 50, 64, 'au-medio'), w: texto(p, '', 50, 88, 'au-medio') }), passos: [
      [2200, 'Raízes: −5t(t − 4) = 0 → t = 0 e t = 4.', a => por(a.u, { html: N('raízes 0 e 4', 'au-medio') })],
      [2600, 'Por simetria, o vértice fica no meio: <b>t = 2</b> (= −b/2a).', a => por(a.v, { html: N('tᵥ = 2 s', 'au-medio au-cor-d') })],
      [2800, 'Altura máxima: h(2) = −20 + 40 = <b>20 m</b>.', a => por(a.w, { html: N('hᵥ = 20 m', 'au-medio au-certo-txt') })]] },
    cerca: { montar: p => ({ a: barra(p, '2 × 18 = 36', 6, 22, 20, COR.azul), b: barra(p, '6 × 14 = 84', 6, 46, 50, COR.azul), c: barra(p, '', 6, 70, 0, COR.verde), t: texto(p, '', 50, 92, 'au-pequeno') }), passos: [
      [2200, 'Perímetro 40: largura 2 dá área 36.'],
      [2400, 'Largura 6: área 84.'],
      [2800, 'Largura 10 (quadrado): <b>100 m²</b>, o máximo.', a => largura(a.c, 83, '10 × 10 = 100')],
      [2800, 'A(x) = x(20 − x): vértice em x = 10.', a => por(a.t, { html: 'xᵥ = −20/(2·−1) = 10' })]] }
  };

  const basico = [
    { t: 'f(x) = x² − 4x + 3. f(0) =', a: ['3', '0', '−4', '1'], c: 0, r: ['f(0) = c.', '<b>3</b>.'] },
    { t: 'As raízes de f(x) = x² − 4x + 3 são:', a: ['1 e 3', '−1 e −3', '2 e 2', '0 e 4'], c: 0, r: ['S = 4, P = 3.', '<b>1 e 3</b>.'] },
    { t: 'O vértice de f(x) = x² − 4x + 3 é:', a: ['(2; −1)', '(−2; 15)', '(4; 3)', '(2; 1)'], c: 0, r: ['xᵥ = 4/2 = 2; f(2) = 4 − 8 + 3 = −1.', '<b>(2; −1)</b>.'] },
    { t: 'f(x) = −x² + 6x tem valor máximo:', a: ['9', '3', '6', '36'], c: 0, r: ['xᵥ = 3; f(3) = −9 + 18.', '<b>9</b>.'] },
    { t: 'Quantas raízes reais tem f(x) = x² + 2x + 1?', a: ['1 (dupla)', '2', '0', 'infinitas'], c: 0, r: ['Δ = 4 − 4 = 0.', '<b>Uma raiz dupla</b> (x = −1).'] },
    { t: 'A imagem de f(x) = x² − 2x + 5 é:', a: ['y ≥ 4', 'y ≤ 4', 'y ≥ 5', 'todos os reais'], c: 0, r: ['a > 0; yᵥ = f(1) = 4.', '<b>y ≥ 4</b>.'] },
    { t: 'f(x) = 3x² − 12 corta o eixo x em:', a: ['±2', '±4', '±12', '0 e 4'], c: 0, r: ['3x² = 12 → x² = 4.', '<b>±2</b>.'] }
  ];
  const enem = [
    { t: 'A altura de um projétil é h(t) = −4t² + 32t (metros, segundos). A altura máxima é:', a: ['64 m', '4 m', '32 m', '128 m', '8 m'], c: 0, r: ['tᵥ = 32/8 = 4 s.', 'h(4) = −64 + 128 = <b>64 m</b>.'], armadilha: 'Responder o tempo (4) quando pedem a altura.' },
    { t: 'Um restaurante vende 200 refeições por dia a R$ 20. Para cada R$ 1 de aumento, vende 5 refeições a menos. Para faturar o máximo, o preço deve ser:', a: ['R$ 30', 'R$ 20', 'R$ 25', 'R$ 40', 'R$ 35'], c: 0, r: ['Aumento x: R(x) = (20 + x)(200 − 5x). Raízes: x = −20 e x = 40.', 'xᵥ = (−20 + 40)/2 = 10 → preço <b>R$ 30</b> (faturamento R$ 4 500).'] },
    { t: 'Um fazendeiro tem 100 m de tela para cercar um terreno retangular encostado num rio (o lado do rio não leva tela). A maior área possível é:', a: ['1 250 m²', '625 m²', '2 500 m²', '1 000 m²', '5 000 m²'], c: 0, r: ['Lados x, x e 100 − 2x: A = x(100 − 2x) = −2x² + 100x.', 'xᵥ = 25 → 25 × 50 = <b>1 250 m²</b>.'], armadilha: 'Usar o quadrado de 25 × 25 como se fossem 4 lados de tela.' },
    { t: 'O custo para produzir x peças é C(x) = x² − 80x + 3 000. O custo mínimo ocorre com:', a: ['40 peças', '80 peças', '1 400 peças', '20 peças', '3 000 peças'], c: 0, r: ['xᵥ = 80/2.', '<b>40 peças</b> (custo de R$ 1 400).'] },
    { t: 'Um jato de água descreve y = −x² + 4x (metros). A que distância horizontal da saída ele toca o chão?', a: ['4 m', '2 m', '8 m', '16 m', '1 m'], c: 0, r: ['y = 0: −x(x − 4) = 0.', 'x = 0 (saída) ou <b>x = 4 m</b>.'] }
  ];
  const dificil = [
    { t: 'Para que valores de m a função f(x) = x² − 6x + m não tem raízes reais?', a: ['m > 9', 'm < 9', 'm = 9', 'm > 0', 'm < −9'], c: 0, r: ['Δ < 0: 36 − 4m < 0.', '<b>m &gt; 9</b>.'] },
    { t: 'Uma parábola passa por (0; 6) e tem raízes 2 e 3. Sua lei é:', a: ['x² − 5x + 6', '−x² + 5x − 6', '2x² − 10x + 6', 'x² + 5x + 6', '6x² − 5x'], c: 0, r: ['f(x) = a(x − 2)(x − 3); f(0) = 6a = 6 → a = 1.', '<b>x² − 5x + 6</b>.'] },
    { t: 'O produto de dois números que somam 18 é máximo quando eles valem:', a: ['9 e 9', '1 e 17', '6 e 12', '0 e 18', '8 e 10'], c: 0, r: ['P(x) = x(18 − x): vértice em 9.', '<b>9 e 9</b> (produto 81).'] },
    { t: 'Os gráficos de y = x² e y = x + 2 se cruzam em quantos pontos?', a: ['2', '1', '0', '3', 'infinitos'], c: 0, r: ['x² = x + 2 → x² − x − 2 = 0 → Δ = 9.', '<b>2 pontos</b>: (−1; 1) e (2; 4).'] },
    { t: 'Um ônibus de excursão cobra R$ 100 por pessoa para 40 pessoas e dá R$ 2 de desconto por pessoa para cada pessoa além das 40 (até 60 lugares). Quantas pessoas maximizam a receita da empresa?', a: ['45', '60', '40', '50', '55'], c: 0, r: ['Com 40 + x pessoas: R = (40 + x)(100 − 2x). Raízes: −40 e 50.', 'xᵥ = 5 → <b>45 pessoas</b> (R$ 4 050).'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2016 · Questão 167', 'Um túnel deve ser lacrado com uma tampa de concreto. A seção transversal do túnel e a tampa de concreto têm contornos de um arco de parábola e mesmas dimensões. Para determinar o custo da obra, um engenheiro deve calcular a área sob o arco parabólico em questão. Usando o eixo horizontal no nível do chão e o eixo de simetria da parábola como eixo vertical, obteve a seguinte equação para a parábola:\n\ny = 9 − x², sendo x e y medidos em metros.\n\nSabe-se que a área sob uma parábola como esta é igual a 2/3 da área do retângulo cujas dimensões são, respectivamente, iguais à base e à altura da entrada do túnel.\n\nQual é a área da parte frontal da tampa de concreto, em metro quadrado?',
      ['18', '20', '36', '45', '54'], 2, ['Base: raízes de 9 − x² = 0 → x = ±3, então a base mede 6 m.', 'Altura: o vértice, y(0) = 9 m. Retângulo: 6 × 9 = 54 m².', '2/3 de 54 = <b>36 m²</b>. Resposta: C.'], 'Usar a base como 3 m (só um lado) ou esquecer os 2/3 (54).')
  ];

  cursoMM.definir('funcao-quadratica', {
    rotulo: 'Matemática · Módulo 3 · Curso completo', titulo: 'Função quadrática', icone: '⛰️',
    abre: 'A parábola e o papel de a, b e c, raízes e Δ, o vértice como máximo ou mínimo, problemas de otimização e estudo do sinal.',
    caps: [['c1', '∪', 'A parábola e seus coeficientes', 14], ['c2', '🏀', 'O vértice', 15], ['c3', '🏡', 'Otimização e sinal', 15]],
    paginas, sims, filmes, basico, enem, dificil, reais,
    final: [basico[2], basico[5], enem[0], enem[1], enem[2], dificil[0], dificil[4], reais[0]],
    revisao: { centro: 'FUNÇÃO QUADRÁTICA', mapa: [['a', 'boca para cima ou baixo'], ['c', 'corta o eixo y'], ['Δ', 'quantas raízes'], ['xᵥ', '−b/2a, meio das raízes'], ['yᵥ', 'f(xᵥ) ou −Δ/4a'], ['Sinal', 'entre raízes: contrário de a']],
      resumo: [['Máximo', 'a < 0'], ['Mínimo', 'a > 0'], ['"Quando", "quantos"', 'xᵥ'], ['"Qual o máximo"', 'yᵥ'], ['Forma fatorada', 'a(x − r₁)(x − r₂)'], ['Perímetro fixo', 'quadrado tem a maior área'], ['Preço × quantidade', 'receita é parábola']],
      armadilhas: ['Responder xᵥ quando pedem yᵥ (e vice-versa).', 'Errar o sinal em −b/2a.', 'Esquecer que o lado do rio não leva cerca.', 'Trocar o sinal da função entre as raízes.'] }
  });
})();
