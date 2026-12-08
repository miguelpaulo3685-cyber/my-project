// Curso de Equações do 1º e 2º grau (Matemática · Módulo 3). Conteúdo próprio do M&M Estudos.
// Questão real do ENEM: prova do INEP, resolução nossa.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const sinal = (n, primeiro) => n < 0 ? (primeiro ? '−' : ' − ') + Math.abs(n) : (primeiro ? '' : ' + ') + n;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>A balança: equação do 1º grau</h1>
      <p class="au-abre">Uma equação é uma balança em equilíbrio. Tudo que você fizer de um lado, faz do outro, e ela continua equilibrada. Resolver é isolar o x sem desequilibrar.</p></header>
      <section class="cr-sim" aria-label="Balança de equação"><h3>Equilibre: ax + b = c</h3>
        ${ctl('e1-a', 'a (caixas x)', 1, 5, 3)}${ctl('e1-b', 'b (pesinhos)', 0, 10, 4)}${ctl('e1-x', 'Valor escondido de x', 1, 8, 5)}
        <div style="display:flex;justify-content:space-around;align-items:flex-end;min-height:80px;border-bottom:4px solid var(--texto);padding:6px" id="e1-pratos"></div>
        <ol class="au-passos" id="e1-passos"></ol></section>
      <section class="au-bloco"><h2>Operação inversa nos dois lados</h2>
        <div class="au-filme" data-filme="balanca" aria-label="Animação: 3x + 4 = 19, tirando 4 e dividindo por 3"></div>
        <p>3x + 4 = 19. Tire 4 dos dois pratos: 3x = 15. Divida os dois por 3: <b>x = 5</b>. "Passar para o outro lado trocando o sinal" é só o atalho disso: o + 4 vira − 4 do outro lado porque você subtraiu 4 dos dois.</p></section>
      <section class="au-bloco"><h2>Com x dos dois lados e parênteses</h2>
        <ol class="au-passos"><li>Elimine parênteses (distributiva) e frações (multiplique tudo pelo MMC).</li><li>Junte os x de um lado e os números do outro.</li><li>Divida pelo número que multiplica o x.</li><li><b>Confira</b> substituindo.</li></ol>
        <p>Exemplo: 2(x − 3) = x + 4 → 2x − 6 = x + 4 → 2x − x = 4 + 6 → <b>x = 10</b>. Conferindo: 2 · 7 = 14 e 10 + 4 = 14 ✓.</p>
        <p>Com fração: x/2 + x/3 = 10. MMC 6: 3x + 2x = 60 → x = 12.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> faça a mesma coisa dos dois lados. Desfaça na ordem inversa: primeiro + e −, depois × e ÷.</p></section>
      ${P(perg('5x − 7 = 2x + 8 →', ['x = 5', 'x = 1/3', 'x = 15', 'x = 3'], 0, '3x = 15 → x = 5.') + perg('x/4 − 1 = 2 →', ['x = 4', 'x = 12', 'x = 3/4', 'x = 1/4'], 1, 'x/4 = 3 → x = 12.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Traduzir o problema em equação</h1>
      <p class="au-abre">No ENEM, a conta é fácil; o difícil é montar a equação. Às vezes a questão nem pede o x: pede só qual equação representa a situação.</p></header>
      <section class="cr-sim" aria-label="Duas propostas de preço"><h3>Duas propostas: quando custam o mesmo?</h3>
        ${ctl('e2-fa', 'Fixo A (R$)', 0, 100, 50)}${ctl('e2-va', 'Por unidade A (R$)', 1, 10, 2)}${ctl('e2-fb', 'Fixo B (R$)', 0, 100, 10)}${ctl('e2-vb', 'Por unidade B (R$)', 1, 10, 4)}
        <p class="au-formula" id="e2-eq"></p><div class="au-recado" id="e2-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Dicionário português → matemática</h2>
        <div class="au-filme" data-filme="traduz" aria-label="Animação: o dobro de um número mais 5 é 21"></div>
        <div class="au-quadro"><div><b>o dobro de x</b>2x</div><div><b>a metade</b>x/2</div><div><b>o consecutivo</b>x + 1</div><div><b>excede em 3</b>x = y + 3</div><div><b>a terça parte de</b>x/3</div><div><b>dois números somam 30</b>x e 30 − x</div></div></section>
      <section class="au-bloco"><h2>Método</h2>
        <ol class="au-passos"><li>Chame de x <b>o que a pergunta pede</b> (ou o que facilita).</li><li>Escreva as outras quantidades em função de x.</li><li>Ache a frase que dá a igualdade ("é igual", "custa o mesmo", "total de").</li><li>Resolva e responda com unidade.</li></ol>
        <p>Exemplo: um pai tem 31 anos a mais que o filho e juntos somam 45. Filho x, pai x + 31: 2x + 31 = 45 → x = 7. Pai: 38.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> "custo fixo + preço por unidade × quantidade" aparece toda prova. Iguale quando pedirem "indiferente", "mesmo valor".</p></section>
      ${P(perg('A soma de três números consecutivos é 72. O maior é:', ['23', '24', '25', '26'], 2, 'x + (x+1) + (x+2) = 72 → x = 23; o maior é 25.') + perg('Táxi: R$ 5 de bandeirada + R$ 2,50 por km. Paguei R$ 40. Andei:', ['14 km', '16 km', '18 km', '12 km'], 0, '5 + 2,5x = 40 → x = 14.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Equação do 2º grau e a fórmula</h1>
      <p class="au-abre">Quando o x aparece ao quadrado, a balança não basta. A fórmula de Bhaskara resolve qualquer uma, e o Δ diz, antes da conta, quantas soluções existem.</p></header>
      <section class="cr-sim" aria-label="Parábola e raízes"><h3>Mexa em a, b e c e veja onde a parábola corta o eixo</h3>
        ${ctl('e3-a', 'a', -3, 3, 1)}${ctl('e3-b', 'b', -8, 8, -2)}${ctl('e3-c', 'c', -10, 10, -8)}
        <svg id="e3-svg" viewBox="-10 -10 20 20" style="width:100%;max-width:300px;display:block;margin:auto;background:var(--superficie-2);border-radius:8px"></svg>
        <p class="au-formula" id="e3-conta"></p><div class="au-recado" id="e3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Bhaskara passo a passo</h2>
        <div class="au-filme" data-filme="bhaskara" aria-label="Animação: x² − 2x − 8 = 0, raízes 4 e −2"></div>
        <p>ax² + bx + c = 0. Calcule <b>Δ = b² − 4ac</b>, depois <b>x = (−b ± √Δ) / 2a</b>.</p>
        <p>x² − 2x − 8 = 0: a = 1, b = −2, c = −8. Δ = 4 + 32 = 36. x = (2 ± 6)/2 → <b>x = 4 ou x = −2</b>.</p>
        <ul class="au-pegadinhas"><li>Δ &gt; 0: duas raízes reais diferentes.</li><li>Δ = 0: uma raiz (dupla).</li><li>Δ &lt; 0: nenhuma raiz real (a parábola não toca o eixo).</li></ul></section>
      <section class="au-bloco"><h2>Incompletas: sem fórmula</h2>
        <p><b>c = 0:</b> x² − 5x = 0 → x(x − 5) = 0 → x = 0 ou x = 5 (coloque o x em evidência). <b>b = 0:</b> x² − 9 = 0 → x² = 9 → x = ±3. Não esqueça o ±!</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> Δ = b² − 4ac decide quantas raízes; x = (−b ± √Δ)/2a. Incompletas: evidência ou raiz com ±.</p></section>
      ${P(perg('x² − 7x + 10 = 0 →', ['2 e 5', '−2 e −5', '1 e 10', '3 e 4'], 0, 'Δ = 49 − 40 = 9; x = (7 ± 3)/2.') + perg('x² + 4x + 5 = 0 tem quantas raízes reais?', ['2', '1', '0', 'infinitas'], 2, 'Δ = 16 − 20 = −4 < 0.'))}`,
    c4: `<header><div class="au-trilha">Aprender · Capítulo 4</div><h1>Soma e produto e problemas de 2º grau</h1>
      <p class="au-abre">Muitas equações se resolvem de cabeça: dois números com soma S e produto P. E os problemas de área, idade e lucro do ENEM viram 2º grau na hora.</p></header>
      <section class="cr-sim" aria-label="Soma e produto"><h3>Ache dois números com soma S e produto P</h3>
        ${ctl('e4-r1', 'Raiz 1', -6, 9, 3)}${ctl('e4-r2', 'Raiz 2', -6, 9, 5)}
        <p class="au-formula" id="e4-conta"></p></section>
      <section class="au-bloco"><h2>Por que funciona</h2>
        <div class="au-filme" data-filme="soma" aria-label="Animação: x² − 8x + 15 tem raízes 3 e 5"></div>
        <p>Se as raízes são r₁ e r₂, a equação (com a = 1) é (x − r₁)(x − r₂) = x² − (r₁ + r₂)x + r₁r₂. Então: <b>S = −b/a</b> e <b>P = c/a</b>. Para x² − 8x + 15: soma 8, produto 15 → 3 e 5.</p></section>
      <section class="au-bloco"><h2>Problemas que viram 2º grau</h2>
        <p><b>Área:</b> um terreno retangular tem 3 m a mais de comprimento que de largura e área 40 m². x(x + 3) = 40 → x² + 3x − 40 = 0 → x = 5 (a raiz −8 não serve: medida não é negativa).</p>
        <p><b>Descarte raízes que não fazem sentido</b>: comprimento, idade e quantidade de pessoas não podem ser negativos nem fracionários quando o contexto não permite.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> S = −b/a, P = c/a. Monte, resolva e descarte a raiz sem sentido.</p></section>
      ${P(perg('Dois números somam 10 e o produto é 21. São:', ['3 e 7', '2 e 8', '1 e 21', '4 e 6'], 0, '3 + 7 = 10 e 3 · 7 = 21.') + perg('A soma das raízes de 2x² − 6x + 1 = 0 é:', ['−3', '3', '1/2', '6'], 1, 'S = −b/a = 6/2 = 3.'))}`
  };

  const sims = {
    c1(raiz) {
      const a = $(raiz, 'e1-a'), b = $(raiz, 'e1-b'), x = $(raiz, 'e1-x');
      const cx = (n, cor, t) => Array(n).fill(`<i style="display:inline-block;width:26px;height:26px;margin:1px;border-radius:4px;background:${cor};color:#fff;font-size:.7rem;line-height:26px;text-align:center;font-style:normal">${t}</i>`).join('');
      const des = () => {
        const A = +a.value, B = +b.value, X = +x.value, C = A * X + B;
        [a, b, x].forEach(e => { $(raiz, e.id + '-o').textContent = e.value; });
        $(raiz, 'e1-pratos').innerHTML = `<div style="max-width:45%">${cx(A, COR.azul, 'x')}${cx(B, COR.amarelo, '1')}</div><div style="max-width:45%"><b style="font-size:1.4rem">${C}</b><br><small>pesinhos</small></div>`;
        $(raiz, 'e1-passos').innerHTML = [`${A}x${B ? ' + ' + B : ''} = ${C}`, B ? `Tire ${B} dos dois lados: ${A}x = ${C - B}` : 'Não há pesinhos para tirar.', A > 1 ? `Divida os dois lados por ${A}: x = ${(C - B) / A}` : `x = ${C - B}`, `Confira: ${A} · ${X}${B ? ' + ' + B : ''} = ${C} ✓`].map(t => `<li>${t}</li>`).join('');
      };
      [a, b, x].forEach(e => e.addEventListener('input', des)); des();
    },
    c2(raiz) {
      const ids = ['e2-fa', 'e2-va', 'e2-fb', 'e2-vb'].map(i => $(raiz, i));
      const des = () => {
        const [fa, va, fb, vb] = ids.map(e => +e.value); ids.forEach(e => { $(raiz, e.id + '-o').textContent = e.value; });
        $(raiz, 'e2-eq').textContent = `${fa} + ${va}x = ${fb} + ${vb}x`;
        const r = $(raiz, 'e2-recado');
        if (va === vb) r.textContent = fa === fb ? 'São idênticas: custam sempre o mesmo.' : `Mesmo preço por unidade: a de fixo menor (${fa < fb ? 'A' : 'B'}) é sempre mais barata.`;
        else { const x = (fb - fa) / (va - vb); r.textContent = x <= 0 ? `Não se cruzam para x > 0: ${fa + va < fb + vb ? 'A' : 'B'} é sempre mais barata.` : `${va - vb > 0 ? va - vb : vb - va}x = ${Math.abs(fb - fa)} → x = ${br(x, 2)}. Abaixo disso, a de fixo ${fa < fb ? 'menor (A)' : 'menor (B)'} ganha; acima, a de menor preço por unidade (${va < vb ? 'A' : 'B'}).`; }
      };
      ids.forEach(e => e.addEventListener('input', des)); des();
    },
    c3(raiz) {
      const a = $(raiz, 'e3-a'), b = $(raiz, 'e3-b'), c = $(raiz, 'e3-c');
      const des = () => {
        let A = +a.value; const B = +b.value, C = +c.value; if (A === 0) A = 1;
        $(raiz, 'e3-a-o').textContent = A; $(raiz, 'e3-b-o').textContent = B; $(raiz, 'e3-c-o').textContent = C;
        const pts = []; for (let x = -10; x <= 10; x += 0.25) { const y = A * x * x + B * x + C; if (Math.abs(y) < 40) pts.push(`${x},${-y}`); }
        const D = B * B - 4 * A * C;
        const r = D >= 0 ? [(-B + Math.sqrt(D)) / (2 * A), (-B - Math.sqrt(D)) / (2 * A)] : [];
        $(raiz, 'e3-svg').innerHTML = `<line x1="-10" y1="0" x2="10" y2="0" stroke="currentColor" stroke-width=".08" opacity=".5"/><line x1="0" y1="-10" x2="0" y2="10" stroke="currentColor" stroke-width=".08" opacity=".5"/><polyline points="${pts.join(' ')}" fill="none" stroke="${COR.azul}" stroke-width=".2"/>` + r.map(x => `<circle cx="${x}" cy="0" r=".35" fill="${COR.verde}"/>`).join('');
        $(raiz, 'e3-conta').textContent = `${A === 1 ? '' : A === -1 ? '−' : A}x²${B ? sinal(B) + 'x' : ''}${C ? sinal(C) : ''} = 0 · Δ = ${B < 0 ? "(" + String(B).replace("-", "−") + ")" : B}² − 4·${String(A).replace("-", "−")}·${C < 0 ? "(" + String(C).replace("-", "−") + ")" : C} = ${String(D).replace("-", "−")}`;
        $(raiz, 'e3-recado').textContent = D > 0 ? `Δ > 0: duas raízes, x = ${br(r[0], 2)} e x = ${br(r[1], 2)}.` : D === 0 ? `Δ = 0: uma raiz dupla, x = ${br(r[0], 2)}. A parábola só encosta no eixo.` : 'Δ < 0: nenhuma raiz real. A parábola não toca o eixo.';
      };
      [a, b, c].forEach(e => e.addEventListener('input', des)); des();
    },
    c4(raiz) {
      const r1 = $(raiz, 'e4-r1'), r2 = $(raiz, 'e4-r2');
      const des = () => {
        const p = +r1.value, q = +r2.value; $(raiz, 'e4-r1-o').textContent = p; $(raiz, 'e4-r2-o').textContent = q;
        const S = p + q, Pp = p * q;
        $(raiz, 'e4-conta').textContent = `Raízes ${p} e ${q} → S = ${S}, P = ${Pp} → x²${S ? sinal(-S) + 'x' : ''}${Pp ? sinal(Pp) : ''} = 0`;
      };
      r1.addEventListener('input', des); r2.addEventListener('input', des); des();
    }
  };

  const filmes = {
    balanca: { montar: p => ({ t: texto(p, '3x + 4 = 19', 50, 20, 'au-medio'), u: texto(p, '', 50, 46, 'au-medio'), v: texto(p, '', 50, 72, 'au-medio') }), passos: [
      [2200, 'A balança está equilibrada: 3 caixas e 4 pesinhos = 19.'],
      [2600, 'Tire 4 pesinhos <b>dos dois lados</b>.', a => por(a.u, { html: N('3x = 15', 'au-medio') })],
      [2600, 'Divida os <b>dois lados</b> por 3.', a => por(a.v, { html: N('x = 5', 'au-medio au-certo-txt') })],
      [2600, 'Confira: 3 · 5 + 4 = 19 ✓.']] },
    traduz: { montar: p => ({ t: texto(p, '"O dobro de um número, mais 5, dá 21"', 50, 18, 'au-pequeno'), u: texto(p, '', 50, 44, 'au-medio'), v: texto(p, '', 50, 70, 'au-medio') }), passos: [
      [2400, 'O número: <b>x</b>. O dobro: <b>2x</b>.'],
      [2600, 'Mais 5, dá 21:', a => por(a.u, { html: N('2x + 5 = 21', 'au-medio') })],
      [2800, '2x = 16 → <b>x = 8</b>.', a => por(a.v, { html: N('x = 8', 'au-medio au-certo-txt') })]] },
    bhaskara: { montar: p => ({ t: texto(p, 'x² − 2x − 8 = 0', 50, 16, 'au-medio'), u: texto(p, '', 50, 40, 'au-medio'), v: texto(p, '', 50, 64, 'au-medio'), w: texto(p, '', 50, 88, 'au-medio') }), passos: [
      [2200, 'a = 1, b = −2, c = −8.'],
      [2600, 'Δ = b² − 4ac = 4 + 32 = <b>36</b>.', a => por(a.u, { html: N('Δ = 36', 'au-medio') })],
      [2800, 'x = (−b ± √Δ)/2a = (2 ± 6)/2.', a => por(a.v, { html: N('(2 ± 6)/2', 'au-medio au-cor-d') })],
      [3000, '<b>x = 4</b> ou <b>x = −2</b>.', a => por(a.w, { html: N('4 e −2', 'au-medio au-certo-txt') })]] },
    soma: { montar: p => ({ t: texto(p, 'x² − 8x + 15 = 0', 50, 20, 'au-medio'), u: texto(p, '', 50, 48, 'au-medio'), v: texto(p, '', 50, 76, 'au-medio') }), passos: [
      [2200, 'Soma das raízes: −b/a = <b>8</b>. Produto: c/a = <b>15</b>.', a => por(a.u, { html: N('S = 8 · P = 15', 'au-medio') })],
      [2800, 'Dois números que multiplicados dão 15 e somados dão 8?'],
      [2800, '<b>3 e 5</b>. Sem fórmula.', a => por(a.v, { html: N('3 e 5', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: '4x + 9 = 1 →', a: ['x = −2', 'x = 2', 'x = 5/2', 'x = −5/2'], c: 0, r: ['4x = −8.', '<b>x = −2</b>.'] },
    { t: '3(x + 2) = 2(x − 1) →', a: ['x = −8', 'x = 8', 'x = −4', 'x = 1'], c: 0, r: ['3x + 6 = 2x − 2.', '<b>x = −8</b>.'] },
    { t: 'x/3 + x/6 = 5 →', a: ['x = 10', 'x = 30', 'x = 15', 'x = 2'], c: 0, r: ['MMC 6: 2x + x = 30.', '<b>x = 10</b>.'] },
    { t: 'x² = 49 →', a: ['x = 7', 'x = ±7', 'x = 24,5', 'x = −7'], c: 1, r: ['Duas raízes.', '<b>±7</b>.'] },
    { t: 'x² − 6x = 0 →', a: ['x = 6', 'x = 0 ou x = 6', 'x = ±6', 'x = 0 ou x = −6'], c: 1, r: ['x(x − 6) = 0.', '<b>0 ou 6</b>.'] },
    { t: 'Δ de 2x² − 3x − 2 = 0:', a: ['25', '−7', '1', '17'], c: 0, r: ['9 − 4·2·(−2) = 9 + 16.', '<b>25</b>.'] },
    { t: 'x² + x − 12 = 0 →', a: ['3 e −4', '−3 e 4', '2 e −6', '12 e −1'], c: 0, r: ['S = −1, P = −12.', '<b>3 e −4</b>.'] },
    { t: 'Um número somado ao seu triplo dá 48. O número é:', a: ['12', '16', '24', '9,6'], c: 0, r: ['x + 3x = 48.', '<b>12</b>.'] }
  ];
  const enem = [
    { t: 'Um plano de celular cobra R$ 30 fixos mais R$ 0,50 por minuto; outro cobra R$ 0,80 por minuto, sem fixo. A partir de quantos minutos o primeiro fica mais barato?', a: ['mais de 100', 'mais de 60', 'mais de 37,5', 'mais de 30', 'mais de 150'], c: 0, r: ['Iguais: 30 + 0,5x = 0,8x → 0,3x = 30 → x = 100.', 'Acima de <b>100 min</b>, o primeiro é mais barato.'] },
    { t: 'Numa loja, uma calça custa R$ 40 a mais que uma camisa. Duas camisas e uma calça custam R$ 220. A camisa custa:', a: ['R$ 60', 'R$ 90', 'R$ 70', 'R$ 45', 'R$ 100'], c: 0, r: ['2x + (x + 40) = 220 → 3x = 180.', '<b>R$ 60</b>.'] },
    { t: 'Um terreno retangular tem perímetro 50 m e o comprimento é 5 m maior que a largura. A área é:', a: ['150 m²', '125 m²', '250 m²', '100 m²', '156,25 m²'], c: 0, r: ['2x + 2(x + 5) = 50 → x = 10.', '10 × 15 = <b>150 m²</b>.'] },
    { t: 'Um grupo dividiu igualmente uma conta de R$ 240. Se houvesse 2 pessoas a mais, cada uma pagaria R$ 10 a menos. Quantas pessoas havia?', a: ['6', '8', '4', '10', '12'], c: 0, r: ['240/n − 240/(n + 2) = 10 → 480 = 10n(n + 2) → n² + 2n − 48 = 0.', 'n = 6 (a raiz −8 não serve). <b>6 pessoas</b>.'] },
    { t: 'Uma bola é lançada e sua altura (m) é h(t) = −5t² + 20t. Ela volta ao chão em:', a: ['4 s', '2 s', '20 s', '5 s', '10 s'], c: 0, r: ['h = 0: −5t(t − 4) = 0.', 't = 0 (lançamento) ou <b>t = 4 s</b>.'] },
    { t: 'Uma moldura de largura x contorna uma foto de 10 cm × 15 cm, e o conjunto tem área 266 cm². A largura da moldura é:', a: ['2 cm', '3 cm', '1 cm', '4 cm', '2,5 cm'], c: 0, r: ['(10 + 2x)(15 + 2x) = 266 → 4x² + 50x − 116 = 0 → 2x² + 25x − 58 = 0.', 'Δ = 625 + 464 = 1 089 = 33² → x = (−25 + 33)/4 = <b>2 cm</b>.'] }
  ];
  const dificil = [
    { t: 'A equação x² − 6x + k = 0 tem uma única raiz real quando k vale:', a: ['9', '6', '36', '−9', '3'], c: 0, r: ['Raiz única: Δ = 0 → 36 − 4k = 0.', '<b>k = 9</b>.'] },
    { t: 'Se as raízes de x² − 5x + 3 = 0 são r e s, quanto vale 1/r + 1/s?', a: ['5/3', '3/5', '5', '−5/3', '8'], c: 0, r: ['1/r + 1/s = (r + s)/(rs).', '= 5/3.'] },
    { t: 'x⁴ − 13x² + 36 = 0 tem quantas raízes reais?', a: ['4', '2', '0', '1', '3'], c: 0, r: ['Chame y = x²: y² − 13y + 36 = 0 → y = 4 ou 9.', 'x = ±2 ou ±3: <b>4 raízes</b>.'] },
    { t: 'Um número positivo é igual ao seu inverso somado a 3/2. O número é:', a: ['2', '1/2', '3/2', '−1/2', '1'], c: 0, r: ['x = 1/x + 3/2 → 2x² − 3x − 2 = 0.', 'x = 2 ou −1/2; positivo: <b>2</b>.'] },
    { t: 'A soma dos quadrados das raízes de x² − 7x + 12 = 0 é:', a: ['25', '49', '24', '7', '37'], c: 0, r: ['r² + s² = (r + s)² − 2rs = 49 − 24.', '= <b>25</b> (raízes 3 e 4: 9 + 16).'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2011 · Questão 159', 'O prefeito de uma cidade deseja construir uma rodovia para dar acesso a outro município. Para isso, foi aberta uma licitação na qual concorreram duas empresas. A primeira cobrou R$ 100 000,00 por km construído (n), acrescidos de um valor fixo de R$ 350 000,00, enquanto a segunda cobrou R$ 120 000,00 por km construído (n) acrescido de um valor fixo de R$ 150 000,00. As duas empresas apresentam o mesmo padrão de qualidade dos serviços prestados, mas apenas uma delas poderá ser contratada.\n\nDo ponto de vista econômico, qual equação possibilitaria encontrar a extensão da rodovia que tornaria indiferente para a prefeitura escolher qualquer uma das propostas apresentadas?',
      ['100n + 350 = 120n + 150', '100n + 150 = 120n + 350', '100(n + 350) = 120(n + 150)', '100(n + 350 000) = 120(n + 150 000)', '350(n + 100 000) = 150(n + 120 000)'], 0,
      ['Custo de cada empresa (em milhares de reais): 100n + 350 e 120n + 150.', '"Indiferente" = custos iguais: 100n + 350 = 120n + 150.', 'Resposta: A. (Resolvendo: n = 10 km.)'], 'Trocar os valores fixos entre as empresas (alternativa B).')
  ];

  cursoMM.definir('equacoes', {
    rotulo: 'Matemática · Módulo 3 · Curso completo', titulo: 'Equações do 1º e 2º grau', icone: '🟰',
    abre: 'A balança do 1º grau, como traduzir o enunciado em equação, Bhaskara e o Δ, soma e produto, e os problemas de área, conta dividida e lançamento.',
    caps: [['c1', '⚖️', 'A balança do 1º grau', 13], ['c2', '🗣️', 'Montar a equação', 14], ['c3', '📉', 'O 2º grau e Bhaskara', 16], ['c4', '🧠', 'Soma, produto e problemas', 14]],
    paginas, sims, filmes, basico, enem, dificil, reais,
    final: [basico[1], basico[2], basico[6], enem[0], enem[3], dificil[0], dificil[1], reais[0]],
    revisao: { centro: 'EQUAÇÕES', mapa: [['Balança', 'mesma coisa dos dois lados'], ['Montar', 'x = o que se pede'], ['Δ', 'b² − 4ac'], ['Bhaskara', '(−b ± √Δ)/2a'], ['S e P', '−b/a e c/a'], ['Descartar', 'raiz sem sentido']],
      resumo: [['ax + b = c', 'x = (c − b)/a'], ['Com frações', 'multiplica tudo pelo MMC'], ['Δ > 0 / = 0 / < 0', '2 / 1 / 0 raízes reais'], ['x² − k = 0', 'x = ±√k'], ['x² + bx = 0', 'x = 0 ou x = −b'], ['Fixo + variável', 'iguale para achar o empate'], ['Biquadrada', 'troque x² por y']],
      armadilhas: ['Esquecer o ± em x² = k.', 'Errar o sinal de b em −b (b negativo vira positivo).', 'Manter a raiz negativa num problema de medida.', 'Dividir só um lado da equação.'] }
  });
})();
