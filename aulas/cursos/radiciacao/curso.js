// Curso de Radiciação (Matemática · Módulo 1). Conteúdo próprio do M&M Estudos.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Raiz: a conta de volta da potência</h1>
      <p class="au-abre">Se 5² = 25, a raiz quadrada de 25 é 5. A raiz responde: "que número, elevado ao índice, dá isto?". E a quadrada tem um desenho: o lado de um quadrado.</p></header>
      <section class="cr-sim" aria-label="Raiz como lado do quadrado"><h3>Escolha a área do quadrado e descubra o lado</h3>
        ${ctl('r1-a', 'Área', 1, 100, 36)}
        <div style="display:flex;justify-content:center;align-items:center;height:170px"><div id="r1-q" style="background:color-mix(in srgb,${COR.verde} 30%,transparent);border:2px solid ${COR.verde};border-radius:4px;transition:all .2s"></div></div>
        <p class="au-formula" id="r1-conta"></p><div class="au-recado" id="r1-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Índice, radicando, raiz</h2>
        <div class="au-filme" data-filme="quadrado" aria-label="Animação: quadrado de área 49 tem lado 7"></div>
        <p>Em <b>∛8 = 2</b>, o 3 é o <b>índice</b>, o 8 é o <b>radicando</b> e 2 é a <b>raiz</b>. Na raiz quadrada o índice 2 não se escreve: √49 = 7, porque 7² = 49. Raiz cúbica é a aresta de um cubo: ∛27 = 3, porque 3 × 3 × 3 = 27.</p></section>
      <section class="au-bloco"><h2>Quadrados perfeitos e sinais</h2>
        <div class="au-quadro"><div><b>√1 √4 √9</b>1 · 2 · 3</div><div><b>√16 √25 √36</b>4 · 5 · 6</div><div><b>√49 √64 √81</b>7 · 8 · 9</div><div><b>√100 √121 √144</b>10 · 11 · 12</div><div><b>√169 √196 √225</b>13 · 14 · 15</div><div><b>∛8 ∛27 ∛64 ∛125</b>2 · 3 · 4 · 5</div></div>
        <ul class="au-pegadinhas"><li>√25 = <b>5</b> (só o positivo). Já a equação x² = 25 tem duas soluções: ±5.</li><li>Raiz de índice par de número negativo não existe nos reais: √−4 ✗. Índice ímpar existe: ∛−8 = −2.</li><li>√ de um número entre 0 e 1 <b>aumenta</b>: √0,25 = 0,5.</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> √a é o lado do quadrado de área a; ⁿ√a é o número que elevado a n dá a.</p></section>
      ${P(perg('√144 + ∛64 =', ['16', '20', '12', '208'], 0, '12 + 4 = 16.') + perg('Um terreno quadrado tem 400 m². Quanto mede de cerca em volta?', ['20 m', '80 m', '100 m', '200 m'], 1, 'Lado: √400 = 20 m. Perímetro: 4 × 20 = 80 m.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Estimar e simplificar raízes</h1>
      <p class="au-abre">√50 não dá exato, mas fica entre 7 e 8. Saber estimar e simplificar raízes elimina alternativas no ENEM em segundos.</p></header>
      <section class="cr-sim" aria-label="Estimativa de raiz"><h3>Encontre a raiz entre dois quadrados perfeitos</h3>
        ${ctl('r2-n', 'Número', 2, 200, 50)}
        <div style="position:relative;height:56px;margin:10px 0"><div style="position:absolute;left:0;right:0;top:26px;height:4px;background:var(--superficie-2);border-radius:2px"></div><div id="r2-pt" style="position:absolute;top:14px;width:16px;height:28px;border-radius:4px;background:${COR.verde};transform:translateX(-50%)"></div><span id="r2-ea" style="position:absolute;left:0;top:38px;font-size:.8rem"></span><span id="r2-eb" style="position:absolute;right:0;top:38px;font-size:.8rem"></span></div>
        <p class="au-formula" id="r2-conta"></p><p class="au-formula" id="r2-simp"></p></section>
      <section class="au-bloco"><h2>Simplificar: tirar quadrados de dentro</h2>
        <div class="au-filme" data-filme="simplifica" aria-label="Animação: raiz de 72 = 6 raiz de 2"></div>
        <p>√72: procure o maior quadrado perfeito que divide 72. 72 = 36 × 2. Então √72 = √36 × √2 = <b>6√2</b>. Pela fatoração: 72 = 2³ · 3² = 2² · 3² · 2; cada par sai da raiz como um número só.</p></section>
      <section class="au-bloco"><h2>Estimar sem calculadora</h2>
        <p>√50: 7² = 49 e 8² = 64, então 7 &lt; √50 &lt; 8, e bem perto de 7 (≈ 7,07). Guarde: <b>√2 ≈ 1,41</b>, <b>√3 ≈ 1,73</b>, <b>√5 ≈ 2,24</b>.</p>
        <p><b>Raiz de decimal:</b> √0,09 = 0,3 (porque 0,3² = 0,09). √0,9 não é 0,3! √0,9 ≈ 0,95. Conte as casas: o radicando precisa ter casas em número par.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> estime entre quadrados vizinhos; simplifique tirando quadrados perfeitos de dentro da raiz.</p></section>
      ${P(perg('√48 simplificada:', ['4√3', '2√12', '3√4', '16√3'], 0, '48 = 16 × 3 → 4√3. (2√12 é igual, mas ainda dá para simplificar.)') + perg('√90 está entre:', ['8 e 9', '9 e 10', '10 e 11', '45 e 46'], 1, '81 < 90 < 100.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Contas com raízes e expoente fracionário</h1>
      <p class="au-abre">√a × √b = √(ab), mas √a + √b não é √(a + b). Saber qual regra vale, e por quê, é o que separa acerto de chute. E toda raiz é uma potência disfarçada.</p></header>
      <section class="cr-sim" aria-label="Soma de raízes não é raiz da soma"><h3>Teste: √a + √b é igual a √(a + b)?</h3>
        ${ctl('r3-a', 'a', 1, 100, 9)}${ctl('r3-b', 'b', 1, 100, 16)}
        <div class="cr-trio"><div><small>√a + √b</small><span class="cr-num" id="r3-s"></span></div><div><small>√(a + b)</small><span class="cr-num" id="r3-r"></span></div><div><small>√a · √b = √(ab)</small><span class="cr-num" id="r3-p"></span></div></div>
        <div class="au-recado" id="r3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>O triângulo 3-4-5</h2>
        <div class="au-filme" data-filme="soma" aria-label="Animação: raiz de 9 mais raiz de 16 diferente de raiz de 25"></div>
        <p>√9 + √16 = 3 + 4 = 7, mas √(9 + 16) = √25 = 5. Num triângulo de catetos 3 e 4, andar pelos lados (7) é mais longo que pela diagonal (5). <b>Raiz não se distribui na soma.</b></p></section>
      <section class="au-bloco"><h2>O que vale</h2>
        <ul class="au-pegadinhas"><li><b>√a · √b = √(ab)</b>: √2 · √8 = √16 = 4.</li><li><b>√a ÷ √b = √(a/b)</b>: √50 ÷ √2 = √25 = 5.</li><li><b>Somar só raízes iguais</b>: 3√2 + 5√2 = 8√2 (como 3x + 5x). √2 + √3 não junta.</li><li><b>Racionalizar</b>: tirar a raiz do denominador. 1/√2 = √2/2 (multiplica em cima e embaixo por √2).</li></ul>
        <h3>Expoente fracionário</h3><p><b>a^(1/n) = ⁿ√a</b> e <b>a^(m/n) = ⁿ√(aᵐ)</b>. Exemplo: 8^(2/3) = (∛8)² = 2² = 4. Assim todas as regras de potência valem para raízes.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> raiz distribui em × e ÷, nunca em + e −. Raiz = expoente fracionário.</p></section>
      ${P(perg('√3 · √12 =', ['√15', '6', '36', '3√2'], 1, '√36 = 6.') + perg('16^(3/4) =', ['12', '8', '64', '4'], 1, '⁴√16 = 2; 2³ = 8.'))}`
  };

  const quad = n => { let f = 1, r = n; for (let k = Math.floor(Math.sqrt(n)); k > 1; k--) if (n % (k * k) === 0) { f = k; r = n / (k * k); break; } return [f, r]; };

  const sims = {
    c1(raiz) {
      const a = $(raiz, 'r1-a');
      const des = () => {
        const A = +a.value, l = Math.sqrt(A); $(raiz, 'r1-a-o').textContent = A;
        const q = $(raiz, 'r1-q'); q.style.width = q.style.height = (l * 15) + 'px';
        const exata = Number.isInteger(l);
        $(raiz, 'r1-conta').textContent = `área ${A} → lado √${A} ${exata ? '= ' + l : '≈ ' + br(l, 2)}`;
        $(raiz, 'r1-recado').textContent = exata ? `${A} é quadrado perfeito: ${l} × ${l} = ${A}.` : `Não é exato: fica entre ${Math.floor(l)} (${Math.floor(l) ** 2}) e ${Math.ceil(l)} (${Math.ceil(l) ** 2}).`;
      };
      a.addEventListener('input', des); des();
    },
    c2(raiz) {
      const n = $(raiz, 'r2-n');
      const des = () => {
        const Nn = +n.value, r = Math.sqrt(Nn), lo = Math.floor(r), hi = lo + 1; $(raiz, 'r2-n-o').textContent = Nn;
        const frac = Number.isInteger(r) ? 0 : (Nn - lo * lo) / (hi * hi - lo * lo);
        $(raiz, 'r2-pt').style.left = (100 * frac) + '%';
        $(raiz, 'r2-ea').textContent = `${lo}² = ${lo * lo}`; $(raiz, 'r2-eb').textContent = `${hi}² = ${hi * hi}`;
        $(raiz, 'r2-conta').textContent = Number.isInteger(r) ? `√${Nn} = ${r} (exata)` : `${lo} < √${Nn} < ${hi} → √${Nn} ≈ ${br(r, 2)}`;
        const [f, s] = quad(Nn);
        $(raiz, 'r2-simp').textContent = Number.isInteger(r) ? '' : f > 1 ? `Simplificando: ${Nn} = ${f * f} × ${s} → √${Nn} = ${f}√${s}` : `√${Nn} não simplifica (nenhum quadrado perfeito divide ${Nn}).`;
      };
      n.addEventListener('input', des); des();
    },
    c3(raiz) {
      const a = $(raiz, 'r3-a'), b = $(raiz, 'r3-b');
      const f = x => Number.isInteger(x) ? String(x) : '≈ ' + br(x, 2);
      const des = () => {
        const A = +a.value, B = +b.value; $(raiz, 'r3-a-o').textContent = A; $(raiz, 'r3-b-o').textContent = B;
        const s = Math.sqrt(A) + Math.sqrt(B), r = Math.sqrt(A + B);
        $(raiz, 'r3-s').textContent = f(s); $(raiz, 'r3-r').textContent = f(r); $(raiz, 'r3-p').textContent = f(Math.sqrt(A * B));
        $(raiz, 'r3-recado').textContent = `√${A} + √${B} ${f(s)} é maior que √${A + B} ${f(r)}: soma de raízes nunca é a raiz da soma (com a e b positivos). Já o produto confere sempre.`;
      };
      a.addEventListener('input', des); b.addEventListener('input', des); des();
    }
  };

  const filmes = {
    quadrado: { montar: p => ({ q: barra(p, '', 30, 40, 0, COR.verde, 60), t: texto(p, 'área 49', 50, 80, 'au-medio') }), passos: [
      [2200, 'Um quadrado de <b>área 49</b>.', a => largura(a.q, 40, '49')],
      [2600, 'Que lado, vezes ele mesmo, dá 49?', a => por(a.t, { html: N('lado × lado = 49', 'au-medio') })],
      [2800, '7 × 7 = 49. O lado é <b>√49 = 7</b>.', a => por(a.t, { html: N('√49 = 7', 'au-medio au-certo-txt') })]] },
    simplifica: { montar: p => ({ t: texto(p, '√72', 50, 22, 'au-medio'), u: texto(p, '', 50, 50, 'au-medio'), v: texto(p, '', 50, 78, 'au-medio') }), passos: [
      [2200, 'Procure o maior quadrado perfeito que divide 72.'],
      [2600, '72 = <b>36</b> × 2.', a => por(a.u, { html: N('√(36 × 2)', 'au-medio') })],
      [2800, '√36 sai da raiz como 6.', a => por(a.u, { html: N('√36 × √2', 'au-medio au-cor-d') })],
      [3000, '√72 = <b>6√2</b> ≈ 6 × 1,41 ≈ 8,5.', a => por(a.v, { html: N('6√2', 'au-medio au-certo-txt') })]] },
    soma: { montar: p => ({ a: barra(p, '√9 = 3', 6, 24, 30, COR.azul), b: barra(p, '√16 = 4', 36, 24, 40, COR.amarelo), c: barra(p, '', 6, 52, 0, COR.verde), t: texto(p, '', 50, 82, 'au-medio') }), passos: [
      [2400, '√9 + √16 = 3 + 4 = <b>7</b>.'],
      [2600, '√(9 + 16) = √25 = <b>5</b>.', a => largura(a.c, 50, '√25 = 5')],
      [3000, 'Diferentes! Raiz <b>não</b> se distribui na soma.', a => por(a.t, { html: N('7 ≠ 5', 'au-medio au-errado-txt') })]] }
  };

  const basico = [
    { t: '√81 =', a: ['9', '±9', '40,5', '27'], c: 0, r: ['9² = 81. O símbolo √ dá só o positivo: <b>9</b>.'] },
    { t: '∛125 =', a: ['5', '25', '41,6', '15'], c: 0, r: ['5³ = 125: <b>5</b>.'] },
    { t: '√0,49 =', a: ['0,07', '0,7', '7', '0,24'], c: 1, r: ['0,7² = 0,49: <b>0,7</b>.'] },
    { t: '√75 simplificada:', a: ['5√3', '3√5', '25√3', '15√5'], c: 0, r: ['75 = 25 × 3.', '<b>5√3</b>.'] },
    { t: '2√5 + 3√5 − √5 =', a: ['4√5', '5√5', '4√15', '√20'], c: 0, r: ['Como 2x + 3x − x.', '<b>4√5</b>.'] },
    { t: '√2 · √18 =', a: ['√20', '6', '36', '9'], c: 1, r: ['√36 = <b>6</b>.'] },
    { t: '27^(1/3) =', a: ['9', '3', '1/9', '81'], c: 1, r: ['∛27 = <b>3</b>.'] },
    { t: '6/√3 racionalizado:', a: ['2√3', '6√3', '√2', '3√6'], c: 0, r: ['6√3/3.', '= <b>2√3</b>.'] }
  ];
  const enem = [
    { t: 'Um jardim quadrado tem 169 m². Quantos metros de tela são necessários para cercá-lo?', a: ['52', '13', '42,25', '26', '84,5'], c: 0, r: ['Lado: √169 = 13 m.', 'Perímetro: 4 × 13 = <b>52 m</b>.'], armadilha: 'Dividir a área por 4 (42,25) em vez de achar o lado.' },
    { t: 'Uma caixa-d’água cúbica tem capacidade de 8 000 L (8 m³). A aresta mede:', a: ['2 m', '20 m', '4 m', '2,8 m', '89 m'], c: 0, r: ['Aresta: ∛8.', '= <b>2 m</b>.'] },
    { t: 'A tela de um celular é retangular, 9 cm × 12 cm. A diagonal mede:', a: ['15 cm', '21 cm', '10,5 cm', '225 cm', '13 cm'], c: 0, r: ['d = √(9² + 12²) = √(81 + 144) = √225.', '<b>15 cm</b>.'], armadilha: 'Somar os lados (21) ou fazer √81 + √144.' },
    { t: 'A velocidade (km/h) de um carro antes de frear pode ser estimada por v = √(250 · d), sendo d a marca de frenagem em metros. Para d = 40 m:', a: ['100 km/h', '10 000 km/h', '50 km/h', '290 km/h', '80 km/h'], c: 0, r: ['250 × 40 = 10 000.', '√10 000 = <b>100 km/h</b>.'] },
    { t: 'Um quadrado tem diagonal 10√2 cm. Sua área é:', a: ['100 cm²', '200 cm²', '50 cm²', '10 cm²', '141 cm²'], c: 0, r: ['Diagonal = lado · √2 → lado = 10.', 'Área: <b>100 cm²</b>.'] },
    { t: 'O valor aproximado de √200 é:', a: ['14,1', '100', '20', '44,7', '10,1'], c: 0, r: ['√200 = √100 · √2 = 10√2.', '≈ 10 × 1,41 = <b>14,1</b>.'] },
    { t: 'Uma área quadrada foi ampliada para ter o quádruplo da área. O lado ficou:', a: ['2 vezes maior', '4 vezes maior', '16 vezes maior', '√2 vezes maior', 'igual'], c: 0, r: ['Área × 4 → lado × √4.', '<b>2 vezes maior</b>.'] }
  ];
  const dificil = [
    { t: '√(16 + 9) − √16 − √9 =', a: ['−2', '0', '2', '5', '−7'], c: 0, r: ['√25 − 4 − 3 = 5 − 7.', '= <b>−2</b>.'] },
    { t: '(√5 + √3)(√5 − √3) =', a: ['2', '8', '√2', '2√15', '4'], c: 0, r: ['Produto notável: (√5)² − (√3)².', '5 − 3 = <b>2</b>.'] },
    { t: '1/(√3 − 1) racionalizado:', a: ['(√3 + 1)/2', '√3 + 1', '(√3 − 1)/2', '√3/2', '1/2'], c: 0, r: ['Multiplique por (√3 + 1): denominador 3 − 1 = 2.', '<b>(√3 + 1)/2</b>.'] },
    { t: '√(√81) =', a: ['3', '9', '√9 não existe', '81', '±3'], c: 0, r: ['√81 = 9; √9 = <b>3</b>.'] },
    { t: 'Ordene: 2√3, 3√2 e 4.', a: ['2√3 < 4 < 3√2', '3√2 < 2√3 < 4', '4 < 2√3 < 3√2', '2√3 < 3√2 < 4', 'iguais'], c: 0, r: ['Eleve ao quadrado: 12, 18 e 16.', '<b>2√3 &lt; 4 &lt; 3√2</b>.'] },
    { t: '4^(−1/2) =', a: ['1/2', '−2', '2', '−1/2', '1/16'], c: 0, r: ['4^(1/2) = 2; expoente negativo inverte.', '<b>1/2</b>.'] }
  ];

  cursoMM.definir('radiciacao', {
    rotulo: 'Matemática · Módulo 1 · Curso completo', titulo: 'Radiciação', icone: '√',
    abre: 'A raiz como conta de volta da potência e lado do quadrado, estimativa, simplificação, contas com raízes, racionalização e expoente fracionário.',
    caps: [['c1', '⬛', 'Raiz e quadrados perfeitos', 13], ['c2', '🎯', 'Estimar e simplificar', 14], ['c3', '🧮', 'Contas e expoente fracionário', 16]],
    paginas, sims, filmes, basico, enem, dificil, reais: [],
    final: [basico[3], basico[5], enem[0], enem[2], enem[6], dificil[0], dificil[1], dificil[4]],
    revisao: { centro: 'RADICIAÇÃO', mapa: [['√a', 'lado do quadrado de área a'], ['ⁿ√a', 'que número elevado a n dá a'], ['Estimar', 'entre quadrados vizinhos'], ['Simplificar', 'tira quadrados de dentro'], ['× e ÷', 'juntam numa raiz só'], ['a^(m/n)', 'ⁿ√(aᵐ)']],
      resumo: [['√a · √b', '√(ab)'], ['√a + √b', 'NÃO é √(a+b)'], ['k√a + m√a', '(k+m)√a'], ['1/√a', '√a/a'], ['√2 · √3 · √5', '≈ 1,41 · 1,73 · 2,24'], ['Índice par de negativo', 'não existe nos reais'], ['Área × k', 'lado × √k']],
      armadilhas: ['√(9 + 16) = 3 + 4.', '√25 = ±5 (o símbolo dá só o positivo).', '√0,9 = 0,3.', 'Dividir a área por 4 para achar o lado.'] }
  });
})();
