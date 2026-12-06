// Curso de Sequências, PA e PG (Matemática · Módulo 7). Conteúdo próprio do M&M Estudos.
// Questão real do ENEM: prova do INEP, resolução nossa.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const m = n => br(n, 2).replace('-', '−');

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Padrões e sequências que se repetem</h1>
      <p class="au-abre">Qual será a 2 015ª figura? Ninguém desenha 2 015 figuras. Se a sequência se repete em blocos, basta dividir pelo tamanho do bloco e olhar o resto.</p></header>
      <section class="cr-sim" aria-label="Sequência periódica"><h3>Bloco que se repete: qual é o termo da posição n?</h3>
        ${ctl('q1-b', 'Tamanho do bloco', 2, 8, 5)}${ctl('q1-n', 'Posição n', 1, 2030, 2026)}
        <div id="q1-seq" style="display:flex;flex-wrap:wrap;gap:3px;font-size:1.1rem"></div>
        <p class="au-formula" id="q1-conta"></p></section>
      <section class="au-bloco"><h2>Divida pelo período</h2>
        <div class="au-filme" data-filme="periodo" aria-label="Animação: dias da semana, 100 dias depois"></div>
        <p>Hoje é segunda. Que dia será daqui a 100 dias? A semana tem período 7: 100 = 7 · 14 + <b>2</b>. Andam 14 semanas inteiras e mais 2 dias: <b>quarta</b>.</p>
        <p>Regra: o termo da posição n é o mesmo da posição <b>resto de n ÷ período</b>. Se o resto for 0, é o <b>último</b> do bloco.</p></section>
      <section class="au-bloco"><h2>Termo geral</h2>
        <p>Muitas sequências têm fórmula: 1, 4, 9, 16... é n². 2, 5, 8, 11... soma 3: é 3n − 1. Descobrir a fórmula do termo geral permite achar o 100º sem listar.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> sequência periódica → resto da divisão pelo período (resto 0 = último do bloco).</p></section>
      ${P(perg('Num padrão ★●▲★●▲..., o 50º símbolo é:', ['★', '●', '▲', 'nenhum'], 1, '50 = 3 · 16 + 2 → 2º do bloco.') + perg('Se hoje é sábado, daqui a 30 dias será:', ['segunda', 'domingo', 'sábado', 'terça'], 0, '30 = 4 · 7 + 2: sábado + 2 = segunda.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Progressão aritmética: somar sempre o mesmo</h1>
      <p class="au-abre">Uma PA cresce em degraus iguais: a razão r. Poupar R$ 50 a mais a cada mês, uma fileira de cadeiras com 2 a mais que a anterior. E somar todos os termos tem um truque de 200 anos.</p></header>
      <section class="cr-sim" aria-label="PA e soma"><h3>Monte uma PA e some os termos</h3>
        ${ctl('q2-a', 'Primeiro termo a₁', -5, 20, 3)}${ctl('q2-r', 'Razão r', -4, 6, 2)}${ctl('q2-n', 'Número de termos n', 2, 20, 10)}
        <div id="q2-barras" style="display:flex;align-items:flex-end;gap:2px;height:110px"></div>
        <p class="au-formula" id="q2-conta"></p></section>
      <section class="au-bloco"><h2>Termo geral e soma</h2>
        <div class="au-filme" data-filme="gauss" aria-label="Animação: 1 + 100, 2 + 99... 50 pares de 101"></div>
        <p><b>aₙ = a₁ + (n − 1) · r</b>. De 3 em 3 a partir de 5: o 20º termo é 5 + 19 · 3 = 62.</p>
        <p><b>Sₙ = (a₁ + aₙ) · n / 2</b>. Somar 1 a 100: emparelhe o primeiro com o último (1 + 100), o segundo com o penúltimo (2 + 99)... são 50 pares de 101: <b>5 050</b>.</p></section>
      <section class="au-bloco"><h2>Reconhecer no ENEM</h2>
        <ul class="au-pegadinhas"><li>"Aumenta X a cada..." → PA de razão X.</li><li>Três termos em PA: o do meio é a média dos vizinhos (x − r, x, x + r).</li><li>Fileiras de cadeiras, degraus de pirâmide de latas, parcelas que crescem em valor fixo.</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> aₙ = a₁ + (n − 1)r; Sₙ = (a₁ + aₙ)n/2.</p></section>
      ${P(perg('Numa PA, a₁ = 7 e r = 4. a₁₅ =', ['63', '67', '60', '71'], 0, '7 + 14 · 4.') + perg('Soma dos 20 primeiros números ímpares:', ['400', '200', '420', '210'], 0, '(1 + 39) · 20/2 = 400.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Progressão geométrica: multiplicar sempre pelo mesmo</h1>
      <p class="au-abre">A PG multiplica por q a cada passo. É a irmã da função exponencial: bactérias, juros compostos, notícias falsas. E a soma infinita de uma PG que diminui dá um número finito.</p></header>
      <section class="cr-sim" aria-label="PG e soma infinita"><h3>Ande metade do que falta: chega ao fim?</h3>
        ${ctl('q3-q', 'Razão q', 0.1, 0.9, 0.5, 0.1)}${ctl('q3-n', 'Passos', 1, 20, 5)}
        <div style="position:relative;height:30px;background:var(--superficie-2);border-radius:6px;overflow:hidden"><i id="q3-bar" style="position:absolute;left:0;top:0;bottom:0;background:${COR.verde}"></i></div>
        <p class="au-formula" id="q3-conta"></p></section>
      <section class="au-bloco"><h2>Termo geral e somas</h2>
        <div class="au-filme" data-filme="pg" aria-label="Animação: 1/2 + 1/4 + 1/8... = 1"></div>
        <ul class="au-pegadinhas"><li><b>aₙ = a₁ · qⁿ⁻¹</b>. 3, 6, 12, 24... o 10º termo é 3 · 2⁹ = 1 536.</li><li><b>Soma finita:</b> Sₙ = a₁(qⁿ − 1)/(q − 1).</li><li><b>Soma infinita</b> (só se −1 &lt; q &lt; 1): S = a₁/(1 − q). 1/2 + 1/4 + 1/8 + ... = (1/2)/(1/2) = <b>1</b>.</li></ul></section>
      <section class="au-bloco"><h2>PA ou PG?</h2>
        <p>Diferença constante entre termos → PA. Quociente constante → PG. "Aumenta 10%" é PG de razão 1,1; "aumenta 10 unidades" é PA de razão 10. Três termos em PG: o do meio ao quadrado é o produto dos vizinhos (b² = ac).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> PG: aₙ = a₁qⁿ⁻¹. Soma infinita converge se |q| &lt; 1: S = a₁/(1 − q).</p></section>
      ${P(perg('PG: 2, 6, 18, ... O 6º termo é:', ['486', '162', '1 458', '36'], 0, '2 · 3⁵ = 486.') + perg('10 + 5 + 2,5 + 1,25 + ... (infinito) =', ['20', '18,75', '15', 'infinito'], 0, '10/(1 − 0,5) = 20.'))}`
  };

  const sims = {
    c1(raiz) {
      const b = $(raiz, 'q1-b'), n = $(raiz, 'q1-n'), simb = ['🔴', '🔵', '🟢', '🟡', '🟣', '🟠', '⚫', '⚪'];
      const des = () => {
        const B = +b.value, Nn = +n.value; $(raiz, 'q1-b-o').textContent = B; $(raiz, 'q1-n-o').textContent = Nn;
        const res = Nn % B, pos = res === 0 ? B : res;
        $(raiz, 'q1-seq').innerHTML = Array.from({ length: 2 * B }, (_, k) => `<span style="padding:2px;border-radius:6px;${k % B === pos - 1 ? `outline:2px solid ${COR.verde}` : ''}">${simb[k % B]}</span>`).join('') + ' …';
        $(raiz, 'q1-conta').textContent = `${Nn} = ${B} · ${Math.floor(Nn / B)} + ${res} → ${res === 0 ? 'resto 0: o último do bloco' : res + 'º do bloco'}: ${simb[pos - 1]}`;
      };
      b.addEventListener('input', des); n.addEventListener('input', des); des();
    },
    c2(raiz) {
      const a = $(raiz, 'q2-a'), r = $(raiz, 'q2-r'), n = $(raiz, 'q2-n');
      const des = () => {
        const A = +a.value, R = +r.value, Nn = +n.value; $(raiz, 'q2-a-o').textContent = m(A); $(raiz, 'q2-r-o').textContent = m(R); $(raiz, 'q2-n-o').textContent = Nn;
        const t = Array.from({ length: Nn }, (_, k) => A + k * R), mx = Math.max(...t.map(Math.abs), 1);
        $(raiz, 'q2-barras').innerHTML = t.map(v => `<i title="${v}" style="flex:1;min-height:1px;height:${100 * Math.abs(v) / mx}%;background:${v >= 0 ? COR.azul : COR.vermelho};border-radius:3px 3px 0 0"></i>`).join('');
        const an = A + (Nn - 1) * R;
        $(raiz, 'q2-conta').textContent = `a${Nn} = ${m(A)} + ${Nn - 1} · ${m(R)} = ${m(an)} · S = (${m(A)} + ${m(an)}) · ${Nn}/2 = ${m((A + an) * Nn / 2)}`;
      };
      [a, r, n].forEach(e => e.addEventListener('input', des)); des();
    },
    c3(raiz) {
      const q = $(raiz, 'q3-q'), n = $(raiz, 'q3-n');
      const des = () => {
        const Q = +q.value, Nn = +n.value; $(raiz, 'q3-q-o').textContent = br(Q, 1); $(raiz, 'q3-n-o').textContent = Nn;
        const a1 = 1 - Q, Sn = 1 - Q ** Nn;
        $(raiz, 'q3-bar').style.width = 100 * Sn + '%';
        $(raiz, 'q3-conta').textContent = `Cada passo anda ${br(1 - Q, 1)} do que falta. Depois de ${Nn} passos: ${br(100 * Sn, 3)}% do caminho. Soma infinita: ${br(a1, 2)}/(1 − ${br(Q, 1)}) = 1 → chega, só no limite.`;
      };
      q.addEventListener('input', des); n.addEventListener('input', des); des();
    }
  };

  const filmes = {
    periodo: { montar: p => ({ t: texto(p, 'hoje: segunda', 50, 20, 'au-medio'), u: texto(p, '', 50, 48, 'au-medio'), v: texto(p, '', 50, 76, 'au-medio') }), passos: [
      [2200, 'Daqui a 100 dias. A semana repete a cada 7.'],
      [2600, '100 = 7 · 14 + 2.', a => por(a.u, { html: N('100 = 7 · 14 + 2', 'au-medio') })],
      [2800, '14 semanas voltam à segunda; mais 2 dias: <b>quarta</b>.', a => por(a.v, { html: N('quarta', 'au-medio au-certo-txt') })]] },
    gauss: { montar: p => ({ t: texto(p, '1 + 2 + 3 + … + 100', 50, 20, 'au-medio'), u: texto(p, '', 50, 48, 'au-medio'), v: texto(p, '', 50, 76, 'au-medio') }), passos: [
      [2200, 'Junte o primeiro com o último: 1 + 100 = 101.'],
      [2400, '2 + 99 = 101; 3 + 98 = 101...', a => por(a.u, { html: N('50 pares de 101', 'au-medio') })],
      [2800, '50 · 101 = <b>5 050</b>. É a fórmula (a₁ + aₙ) · n / 2.', a => por(a.v, { html: N('5 050', 'au-medio au-certo-txt') })]] },
    pg: { montar: p => ({ a: barra(p, '1/2', 6, 40, 44, COR.verde), b: barra(p, '', 50, 40, 0, COR.azul), c: barra(p, '', 72, 40, 0, COR.amarelo), d: barra(p, '', 83, 40, 0, COR.roxo), t: texto(p, '', 50, 78, 'au-medio') }), passos: [
      [2200, 'Ande metade do caminho.'],
      [2200, 'Depois metade do que falta: 1/4.', a => largura(a.b, 22, '1/4')],
      [2200, 'Depois 1/8, 1/16...', a => { largura(a.c, 11, ''); largura(a.d, 5, ''); }],
      [2800, 'Infinitos passos, soma finita: <b>1</b>.', a => por(a.t, { html: N('S = a₁/(1 − q) = 1', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: 'Na PA 4, 9, 14, ..., o 30º termo é:', a: ['149', '154', '150', '145'], c: 0, r: ['4 + 29 · 5.', '<b>149</b>.'] },
    { t: 'Soma dos números de 1 a 50:', a: ['1 275', '2 550', '1 250', '1 225'], c: 0, r: ['51 · 50/2.', '<b>1 275</b>.'] },
    { t: 'x − 1, 2x e 11 estão em PA, nessa ordem. x =', a: ['10/3', '3', '5', '2'], c: 0, r: ['O termo do meio é a média dos vizinhos: 2x = (x − 1 + 11)/2.', '4x = x + 10 → <b>x = 10/3</b>.'] },
    { t: 'Na PG 5, 10, 20, ..., o 8º termo é:', a: ['640', '320', '1 280', '80'], c: 0, r: ['5 · 2⁷.', '<b>640</b>.'] },
    { t: 'Soma infinita 3 + 1 + 1/3 + 1/9 + ...:', a: ['4,5', '4', '6', 'infinito'], c: 0, r: ['3/(1 − 1/3) = 3/(2/3).', '<b>4,5</b>.'] },
    { t: 'Num padrão ABCDABCD..., a 99ª letra é:', a: ['C', 'D', 'A', 'B'], c: 0, r: ['99 = 4 · 24 + 3.', '<b>C</b>.'] }
  ];
  const enem = [
    { t: 'Uma pessoa guarda R$ 100 no primeiro mês e, a cada mês, R$ 20 a mais que no anterior. Em um ano, terá guardado:', a: ['R$ 2 520', 'R$ 1 440', 'R$ 2 400', 'R$ 3 240', 'R$ 1 320'], c: 0, r: ['PA: a₁ = 100, r = 20, a₁₂ = 320.', 'S = (100 + 320) · 12/2 = <b>R$ 2 520</b>.'] },
    { t: 'Um teatro tem 20 fileiras: a 1ª com 15 cadeiras e cada uma com 2 a mais que a anterior. Total de cadeiras:', a: ['680', '530', '600', '760', '340'], c: 0, r: ['a₂₀ = 15 + 19 · 2 = 53.', 'S = (15 + 53) · 20/2 = <b>680</b>.'] },
    { t: 'Uma notícia é compartilhada por 3 pessoas na 1ª hora; cada uma faz 3 novas pessoas compartilharem na hora seguinte. Na 6ª hora, quantas pessoas novas compartilham?', a: ['729', '243', '18', '1 092', '2 187'], c: 0, r: ['PG: 3, 9, 27, ... aₙ = 3ⁿ.', 'a₆ = 3⁶ = <b>729</b>.'] },
    { t: 'Uma bola cai de 8 m e, a cada quique, sobe metade da altura anterior. A distância vertical total percorrida até parar é:', a: ['24 m', '16 m', '8 m', '32 m', '12 m'], c: 0, r: ['Descida inicial: 8. Depois sobe e desce 4, 2, 1...: 2 · (4 + 2 + 1 + ...) = 2 · 8 = 16.', 'Total: 8 + 16 = <b>24 m</b>.'], armadilha: 'Contar só as descidas (16 m).' }
  ];
  const dificil = [
    { t: 'A soma dos n primeiros termos de uma PA é Sₙ = n² + 2n. A razão é:', a: ['2', '3', '1', '4', '5'], c: 0, r: ['a₁ = S₁ = 3. S₂ = 8 → a₂ = 5.', 'r = <b>2</b>.'] },
    { t: 'Inserindo 4 meios aritméticos entre 3 e 23, a razão da PA é:', a: ['4', '5', '20/3', '10', '2'], c: 0, r: ['São 6 termos: 23 = 3 + 5r.', 'r = <b>4</b>.'] },
    { t: 'Em uma PG, a₃ = 12 e a₆ = 96. a₁ =', a: ['3', '6', '1,5', '2', '4'], c: 0, r: ['a₆/a₃ = q³ = 8 → q = 2.', 'a₁ = 12/4 = <b>3</b>.'] },
    { t: 'A dízima 0,333... escrita como soma de PG infinita 3/10 + 3/100 + ... vale:', a: ['1/3', '3/10', '10/3', '1', '3'], c: 0, r: ['(3/10)/(1 − 1/10) = (3/10)/(9/10).', '= <b>1/3</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2019 · Questão 155', 'Após o Fórum Nacional Contra a Pirataria (FNCP) incluir a linha de autopeças em campanha veiculada contra a falsificação, as agências fiscalizadoras divulgaram que os cinco principais produtos de autopeças falsificados são: rolamento, pastilha de freio, caixa de direção, catalisador e amortecedor.\n\nDisponível em: www.oficinabrasil.com.br. Acesso em: 25 ago. 2014 (adaptado).\n\nApós uma grande apreensão, as peças falsas foram cadastradas utilizando-se a codificação 1: rolamento, 2: pastilha de freio, 3: caixa de direção, 4: catalisador e 5: amortecedor.\n\nAo final obteve-se a sequência 5, 4, 3, 2, 1, 2, 3, 4, 5, 4, 3, 2, 1, 2, 3, 4, 5, 4, 3, 2, 1, 2, 3, 4, … que apresenta um padrão de formação que consiste na repetição de um bloco de números.\n\nEssa sequência descreve a ordem em que os produtos apreendidos foram cadastrados.\n\nO 2 015º item cadastrado foi um(a)',
      ['rolamento.', 'catalisador.', 'amortecedor.', 'pastilha de freio.', 'caixa de direção.'], 4,
      ['O bloco que se repete é 5, 4, 3, 2, 1, 2, 3, 4: tem 8 termos (o 9º já é o 5 do novo bloco).', '2 015 = 8 · 251 + 7 → é o 7º termo do bloco: 3.', 'Código 3: <b>caixa de direção</b>. Resposta: E.'], 'Achar que o bloco tem 9 termos (5, 4, 3, 2, 1, 2, 3, 4, 5) ou 5 termos.')
  ];

  cursoMM.definir('pa-pg', {
    rotulo: 'Matemática · Módulo 7 · Curso completo', titulo: 'Sequências, PA e PG', icone: '🔢',
    abre: 'Sequências periódicas pelo resto da divisão, PA (termo geral e a soma de Gauss), PG (termo geral, soma finita e infinita) e como distinguir uma da outra.',
    caps: [['c1', '🔁', 'Padrões periódicos', 11], ['c2', '➕', 'Progressão aritmética', 14], ['c3', '✖️', 'Progressão geométrica', 14]],
    paginas, sims, filmes, basico, enem, dificil, reais,
    final: [basico[1], basico[3], enem[0], enem[1], enem[3], dificil[0], dificil[2], reais[0]],
    revisao: { centro: 'PA E PG', mapa: [['Periódica', 'resto da divisão'], ['PA', 'soma r'], ['aₙ (PA)', 'a₁ + (n − 1)r'], ['Sₙ (PA)', '(a₁ + aₙ)n/2'], ['PG', 'multiplica q'], ['S∞ (PG)', 'a₁/(1 − q)']],
      resumo: [['Resto 0', 'último do bloco'], ['3 termos em PA', 'meio = média'], ['aₙ (PG)', 'a₁qⁿ⁻¹'], ['Sₙ (PG)', 'a₁(qⁿ − 1)/(q − 1)'], ['3 termos em PG', 'b² = ac'], ['+10%', 'PG de q = 1,1'], ['+10 unidades', 'PA de r = 10']],
      armadilhas: ['Usar n em vez de n − 1 no termo geral.', 'Errar o tamanho do bloco que se repete.', 'Usar soma infinita com |q| ≥ 1.', 'Contar só as descidas da bola que quica.'] }
  });
})();
