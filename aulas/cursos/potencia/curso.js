// Curso de Potenciação e notação científica (Matemática · Módulo 1). Conteúdo próprio do M&M Estudos.
// Questão real do ENEM: prova do INEP, resolução nossa.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const sup = n => String(n).replace(/-/g, '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>O que é potência e por que ela explode</h1>
      <p class="au-abre">Potência é multiplicação repetida. Parece inocente, mas ela cresce tão rápido que dobrar um papel 42 vezes chegaria à Lua.</p></header>
      <section class="cr-sim" aria-label="Crescimento de uma potência"><h3>Escolha a base e o expoente</h3>
        ${ctl('p1-b', 'Base', 2, 10, 2)}${ctl('p1-e', 'Expoente', 0, 12, 5)}
        <div id="p1-barras" style="display:flex;align-items:flex-end;gap:3px;height:120px"></div>
        <p class="au-formula" id="p1-conta"></p></section>
      <section class="au-bloco"><h2>Base, expoente, potência</h2>
        <div class="au-filme" data-filme="dobra" aria-label="Animação: um papel dobrado várias vezes"></div>
        <p>Em <b>2⁵ = 32</b>, o 2 é a <b>base</b> (o número que se repete), o 5 é o <b>expoente</b> (quantas vezes) e 32 é a <b>potência</b>. 2⁵ = 2 × 2 × 2 × 2 × 2. Não é 2 × 5!</p>
        <p>Cada dobra de um papel dobra a espessura: depois de n dobras, ela é 2ⁿ vezes maior. Com 10 dobras, já são 1 024 camadas.</p></section>
      <section class="au-bloco"><h2>Casos especiais</h2>
        <ul class="au-pegadinhas"><li><b>a¹ = a</b> e <b>a⁰ = 1</b> (para a ≠ 0). Por quê? 2³ = 8, 2² = 4, 2¹ = 2: cada passo divide por 2. O próximo, 2⁰, é 2 ÷ 2 = 1.</li><li><b>Base negativa:</b> (−2)² = 4, mas (−2)³ = −8. Expoente par deixa positivo; ímpar mantém o sinal.</li><li><b>Cuidado:</b> −2² = −4 (o expoente só vale para o 2), mas (−2)² = 4.</li><li><b>Fração:</b> (2/3)² = 4/9. Base entre 0 e 1 <b>diminui</b> ao elevar.</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> expoente conta quantas vezes a base se multiplica; a⁰ = 1; sinal: par fica +.</p></section>
      ${P(perg('3⁴ =', ['12', '81', '64', '7'], 1, '3 × 3 × 3 × 3 = 81.') + perg('Quanto vale −3² + (−3)²?', ['0', '18', '−18', '9'], 0, '−3² = −9; (−3)² = 9. Soma: 0.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>As propriedades das potências</h1>
      <p class="au-abre">Cinco regras resolvem quase toda conta com potência. E cada uma sai de contar fatores: não precisa decorar às cegas.</p></header>
      <section class="cr-sim" aria-label="Produto de potências"><h3>Multiplique potências de mesma base contando os fatores</h3>
        ${ctl('p2-m', 'm', 1, 6, 3)}${ctl('p2-n', 'n', 1, 6, 2)}
        <div id="p2-fat" style="font-size:1.1rem;line-height:2;word-break:break-word"></div><p class="au-formula" id="p2-conta"></p></section>
      <section class="au-bloco"><h2>Contando fatores</h2>
        <div class="au-filme" data-filme="fatores" aria-label="Animação: 2³ × 2² = 2⁵"></div>
        <p>2³ × 2² = (2·2·2)·(2·2) = 2⁵. Os expoentes se <b>somam</b>. Na divisão, os fatores se cancelam: 2⁵ ÷ 2² = 2³, os expoentes se <b>subtraem</b>.</p></section>
      <section class="au-bloco"><h2>As cinco regras</h2>
        <div class="au-quadro"><div><b>aᵐ · aⁿ</b>= aᵐ⁺ⁿ</div><div><b>aᵐ ÷ aⁿ</b>= aᵐ⁻ⁿ</div><div><b>(aᵐ)ⁿ</b>= aᵐ·ⁿ</div><div><b>(a·b)ⁿ</b>= aⁿ·bⁿ</div><div><b>a⁻ⁿ</b>= 1/aⁿ</div><div><b>(a/b)⁻ⁿ</b>= (b/a)ⁿ</div></div>
        <p><b>Expoente negativo</b> não deixa o número negativo: 2⁻³ = 1/2³ = 1/8. Sai de 2⁰ ÷ 2³ = 2⁰⁻³.</p>
        <p><b>Não existe regra para soma:</b> 2³ + 2² = 8 + 4 = 12, e não 2⁵. Mas dá para colocar em evidência: 2³ + 2³ = 2 · 2³ = 2⁴.</p>
        <p><b>Bases diferentes:</b> transforme numa só. 4³ · 8 = (2²)³ · 2³ = 2⁶ · 2³ = 2⁹.</p>
        <h3>Expressões numéricas: a ordem</h3><p>1º parênteses (depois colchetes e chaves), 2º <b>potências e raízes</b>, 3º × e ÷ (da esquerda para a direita), 4º + e −. Exemplo: 2 + 3 · 2³ = 2 + 3 · 8 = 2 + 24 = <b>26</b> (e não 5³ = 125). Com (2 + 3) · 2³ = 5 · 8 = 40.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> mesma base: × soma, ÷ subtrai, potência de potência multiplica. Soma não tem atalho.</p></section>
      ${P(perg('5⁷ ÷ 5⁴ × 5 =', ['5²', '5⁴', '5¹²', '5³'], 1, '7 − 4 + 1 = 4.') + perg('2¹⁰ + 2¹⁰ =', ['2²⁰', '4¹⁰', '2¹¹', '4²⁰'], 2, '2 · 2¹⁰ = 2¹¹.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Potências de 10 e notação científica</h1>
      <p class="au-abre">Vírus de 0,00011 mm e galáxias a 2 500 000 000 000 000 000 km: a ciência escreve isso em uma linha com potências de 10. O ENEM cobra todo ano.</p></header>
      <section class="cr-sim" aria-label="Notação científica"><h3>Escolha uma medida e veja em notação científica</h3>
        ${ctl('p3-k', 'Medida', 0, 7, 2)}
        <div class="cr-trio"><div><small>O que é</small><span class="cr-num" id="p3-nome" style="font-size:.95rem"></span></div><div><small>Por extenso</small><span class="cr-num" id="p3-ext" style="font-size:.85rem;word-break:break-all"></span></div><div><small>Científica</small><span class="cr-num" id="p3-cie"></span></div></div>
        <div class="au-recado" id="p3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>A regra da vírgula</h2>
        <div class="au-filme" data-filme="cientifica" aria-label="Animação: 0,00011 vira 1,1 × 10⁻⁴"></div>
        <p>Notação científica: <b>a × 10ⁿ</b>, com <b>1 ≤ a &lt; 10</b> (um algarismo não nulo antes da vírgula). Conte quantas casas a vírgula andou:</p>
        <ul class="au-pegadinhas"><li>Andou para a <b>esquerda</b> (número grande): expoente <b>positivo</b>. 45 000 = 4,5 × 10⁴.</li><li>Andou para a <b>direita</b> (número pequeno): expoente <b>negativo</b>. 0,00011 = 1,1 × 10⁻⁴.</li></ul></section>
      <section class="au-bloco"><h2>Contas em notação científica</h2>
        <p><b>×:</b> multiplica os números e soma os expoentes: (3 × 10⁵)(4 × 10³) = 12 × 10⁸ = <b>1,2 × 10⁹</b> (ajuste para ficar entre 1 e 10). <b>÷:</b> divide e subtrai: (8 × 10⁶) ÷ (2 × 10⁻²) = 4 × 10⁸.</p>
        <p><b>Prefixos:</b> quilo 10³, mega 10⁶, giga 10⁹, tera 10¹²; mili 10⁻³, micro 10⁻⁶, nano 10⁻⁹. <b>Ordem de grandeza:</b> a potência de 10 mais próxima (se a ≥ 3,16, sobe uma).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> 1 ≤ a &lt; 10. Número pequeno → expoente negativo, contando as casas até depois do primeiro algarismo não nulo.</p></section>
      ${P(perg('0,0062 em notação científica:', ['6,2 × 10³', '6,2 × 10⁻³', '62 × 10⁻⁴', '0,62 × 10⁻²'], 1, 'A vírgula anda 3 casas para a direita: 10⁻³. (62 × 10⁻⁴ é o mesmo valor, mas não é notação científica.)') + perg('(2 × 10⁴) × (5 × 10³) =', ['10 × 10⁷', '1 × 10⁸', '7 × 10⁷', '1 × 10¹²'], 1, '10 × 10⁷ = 1 × 10⁸ (ajustado).'))}`
  };

  const medidas = [
    ['Distância Terra–Sol (km)', '150 000 000', 1.5, 8], ['Habitantes do Brasil', '203 000 000', 2.03, 8], ['Vírus da gripe (mm)', '0,00011', 1.1, -4],
    ['Bactéria (m)', '0,000002', 2, -6], ['Bytes em 1 terabyte (aprox.)', '1 000 000 000 000', 1, 12], ['Velocidade da luz (m/s)', '300 000 000', 3, 8],
    ['Massa de um grão de areia (g)', '0,0007', 7, -4], ['Fio de cabelo (m)', '0,00008', 8, -5]
  ];

  const sims = {
    c1(raiz) {
      const b = $(raiz, 'p1-b'), e = $(raiz, 'p1-e');
      const des = () => {
        const B = +b.value, E = +e.value; $(raiz, 'p1-b-o').textContent = B; $(raiz, 'p1-e-o').textContent = E;
        const v = Array.from({ length: E + 1 }, (_, k) => B ** k), max = v[v.length - 1];
        $(raiz, 'p1-barras').innerHTML = v.map((x, k) => `<i title="${B}${sup(k)} = ${x.toLocaleString('pt-BR')}" style="flex:1;min-height:2px;height:${100 * x / max}%;background:${k === E ? COR.verde : COR.azul};border-radius:3px 3px 0 0"></i>`).join('');
        $(raiz, 'p1-conta').textContent = `${B}${sup(E)} = ${E ? Array(E).fill(B).join(' × ') : '1 (expoente zero)'}${E > 1 ? ' = ' + (B ** E).toLocaleString('pt-BR') : ''}. Cada barra é ${B} vezes a anterior.`;
      };
      b.addEventListener('input', des); e.addEventListener('input', des); des();
    },
    c2(raiz) {
      const m = $(raiz, 'p2-m'), n = $(raiz, 'p2-n');
      const des = () => {
        const M = +m.value, Nn = +n.value; $(raiz, 'p2-m-o').textContent = M; $(raiz, 'p2-n-o').textContent = Nn;
        const f = (k, c) => Array(k).fill(`<b style="color:${c}">2</b>`).join(' · ');
        $(raiz, 'p2-fat').innerHTML = `(${f(M, COR.azul)}) · (${f(Nn, COR.amarelo)})`;
        $(raiz, 'p2-conta').textContent = `2${sup(M)} · 2${sup(Nn)} = 2${sup(M + Nn)} = ${(2 ** (M + Nn)).toLocaleString('pt-BR')} → ${M} + ${Nn} = ${M + Nn} fatores`;
      };
      m.addEventListener('input', des); n.addEventListener('input', des); des();
    },
    c3(raiz) {
      const k = $(raiz, 'p3-k');
      const des = () => {
        const [nome, ext, a, e] = medidas[+k.value]; $(raiz, 'p3-k-o').textContent = +k.value + 1;
        $(raiz, 'p3-nome').textContent = nome; $(raiz, 'p3-ext').textContent = ext; $(raiz, 'p3-cie').textContent = `${br(a, 2)} × 10${sup(e)}`;
        $(raiz, 'p3-recado').textContent = e > 0 ? `Número grande: a vírgula andou ${e} casas para a esquerda → expoente +${e}.` : `Número pequeno: a vírgula andou ${-e} casas para a direita → expoente ${e}.`;
      };
      k.addEventListener('input', des); des();
    }
  };

  const filmes = {
    dobra: { montar: p => ({ a: barra(p, '1', 6, 30, 2, COR.azul), t: texto(p, '0 dobras', 50, 60, 'au-medio'), u: texto(p, '', 50, 84, 'au-pequeno') }), passos: [
      [2000, 'Uma folha: 1 camada.'],
      [2200, '1 dobra: 2 camadas.', a => { largura(a.a, 4, '2'); por(a.t, { html: N('2¹ = 2', 'au-medio') }); }],
      [2200, '3 dobras: 2 × 2 × 2 = 8.', a => { largura(a.a, 12, '8'); por(a.t, { html: N('2³ = 8', 'au-medio') }); }],
      [2400, '6 dobras: 64 camadas.', a => { largura(a.a, 40, '64'); por(a.t, { html: N('2⁶ = 64', 'au-medio') }); }],
      [3000, '10 dobras: <b>1 024</b>. Cada dobra dobra tudo: isso é crescimento exponencial.', a => { largura(a.a, 88, '1 024'); por(a.t, { html: N('2¹⁰ = 1 024', 'au-medio au-certo-txt') }); }]] },
    fatores: { montar: p => ({ t: texto(p, '2³ · 2²', 50, 22, 'au-medio'), u: texto(p, '', 50, 50, 'au-medio'), v: texto(p, '', 50, 78, 'au-medio') }), passos: [
      [2200, 'Escreva cada potência como fatores.'],
      [2600, '(2·2·2) · (2·2).', a => por(a.u, { html: N('(2·2·2)·(2·2)', 'au-medio') })],
      [2800, 'São 3 + 2 = <b>5 fatores</b>: 2⁵.', a => por(a.v, { html: N('2⁵ = 32', 'au-medio au-certo-txt') })],
      [2800, 'Multiplicou com mesma base? <b>Soma os expoentes.</b>']] },
    cientifica: { montar: p => ({ t: texto(p, '0,00011 mm', 50, 22, 'au-medio'), u: texto(p, '', 50, 50, 'au-medio'), v: texto(p, '', 50, 78, 'au-medio') }), passos: [
      [2200, 'O diâmetro de um vírus: 0,00011 mm.'],
      [2800, 'Ande com a vírgula até ficar <b>um algarismo não nulo</b> antes dela: 1,1.', a => por(a.u, { html: N('0,0001,1 → 1,1', 'au-medio') })],
      [2800, 'Foram <b>4 casas para a direita</b>.', a => por(a.u, { html: N('4 casas →', 'au-medio au-cor-d') })],
      [3000, 'Número pequeno: expoente negativo. <b>1,1 × 10⁻⁴ mm</b>.', a => por(a.v, { html: N('1,1 × 10⁻⁴', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: '2⁶ =', a: ['12', '64', '32', '36'], c: 1, r: ['2·2·2·2·2·2.', '<b>64</b>.'] },
    { t: '7⁰ =', a: ['0', '7', '1', '70'], c: 2, r: ['Todo número não nulo elevado a 0 é <b>1</b>.'] },
    { t: '(−1)¹⁰¹ =', a: ['1', '−1', '101', '−101'], c: 1, r: ['Expoente ímpar mantém o sinal.', '<b>−1</b>.'] },
    { t: '3⁻² =', a: ['−9', '−6', '1/9', '9'], c: 2, r: ['1/3² = <b>1/9</b>.'] },
    { t: '(2³)² =', a: ['2⁵', '2⁶', '2⁹', '4⁶'], c: 1, r: ['Potência de potência: multiplica.', '<b>2⁶</b> = 64.'] },
    { t: '10⁵ ÷ 10⁸ =', a: ['10³', '10⁻³', '10¹³', '10⁴⁰'], c: 1, r: ['5 − 8 = −3.', '<b>10⁻³</b> = 0,001.'] },
    { t: '3 400 000 em notação científica:', a: ['34 × 10⁵', '3,4 × 10⁶', '3,4 × 10⁵', '0,34 × 10⁷'], c: 1, r: ['A vírgula anda 6 casas para a esquerda.', '<b>3,4 × 10⁶</b>.'] },
    { t: '(1/2)³ =', a: ['3/2', '1/6', '1/8', '3/8'], c: 2, r: ['1³/2³.', '<b>1/8</b>.'] },
    { t: '10 − 2 · 3² + 4 =', a: ['76', '−4', '68', '−8'], c: 1, r: ['Potência primeiro: 3² = 9; depois 2 · 9 = 18.', '10 − 18 + 4 = <b>−4</b>.'] }
  ];
  const enem = [
    { t: 'Uma bactéria se divide em duas a cada 20 minutos. Partindo de uma, quantas haverá depois de 3 horas?', a: ['512', '18', '256', '1 024', '27'], c: 0, r: ['3 h = 9 períodos de 20 min.', '2⁹ = <b>512</b>.'], armadilha: 'Multiplicar 2 × 9 = 18 em vez de elevar.' },
    { t: 'Um HD tem 2 TB. Sabendo que 1 TB = 10¹² bytes e um arquivo tem 5 MB (5 × 10⁶ bytes), quantos arquivos cabem?', a: ['4 × 10⁵', '4 × 10⁶', '2,5 × 10⁵', '10⁶', '4 × 10¹⁸'], c: 0, r: ['2 × 10¹² ÷ (5 × 10⁶) = 0,4 × 10⁶.', '= <b>4 × 10⁵</b> arquivos.'] },
    { t: 'A distância da Terra ao Sol é cerca de 1,5 × 10⁸ km e a luz anda 3 × 10⁵ km/s. A luz do Sol chega em:', a: ['500 s', '50 s', '5 000 s', '4,5 × 10¹³ s', '0,5 s'], c: 0, r: ['1,5 × 10⁸ ÷ (3 × 10⁵) = 0,5 × 10³.', '= <b>500 s</b> (pouco mais de 8 min).'] },
    { t: 'Um nanômetro é 10⁻⁹ m. Uma partícula de 250 nm mede, em metros:', a: ['2,5 × 10⁻⁷', '2,5 × 10⁻¹¹', '2,5 × 10⁷', '25 × 10⁻⁹', '2,5 × 10⁻⁶'], c: 0, r: ['250 × 10⁻⁹ = 2,5 × 10² × 10⁻⁹.', '= <b>2,5 × 10⁻⁷ m</b>.'] },
    { t: 'Numa corrente de mensagens, cada pessoa envia a 3 novas pessoas. Quantas recebem a mensagem na 6ª rodada?', a: ['729', '18', '243', '2 187', '216'], c: 0, r: ['Rodada n: 3ⁿ pessoas.', '3⁶ = <b>729</b>.'] },
    { t: 'O valor de 2²⁰ ÷ 4⁹ é:', a: ['4', '2', '2¹¹', '1/2', '16'], c: 0, r: ['4⁹ = (2²)⁹ = 2¹⁸.', '2²⁰⁻¹⁸ = 2² = <b>4</b>.'] },
    { t: 'A ordem de grandeza de 4 800 000 é:', a: ['10⁶', '10⁷', '10⁵', '10⁸', '10⁴'], c: 1, r: ['4,8 × 10⁶, e 4,8 ≥ 3,16.', 'Sobe uma: <b>10⁷</b>.'] }
  ];
  const dificil = [
    { t: '2¹⁰⁰ + 2¹⁰⁰ + 2¹⁰⁰ + 2¹⁰⁰ =', a: ['2¹⁰²', '2⁴⁰⁰', '8¹⁰⁰', '2¹⁰⁴', '4¹⁰⁰'], c: 0, r: ['4 · 2¹⁰⁰ = 2² · 2¹⁰⁰.', '= <b>2¹⁰²</b>.'] },
    { t: 'Se 2ˣ = 5, quanto vale 2ˣ⁺³?', a: ['40', '8', '15', '125', '13'], c: 0, r: ['2ˣ⁺³ = 2ˣ · 2³.', '5 × 8 = <b>40</b>.'] },
    { t: 'Qual é o maior: 2⁴⁰, 3³⁰ ou 5²⁰?', a: ['3³⁰', '2⁴⁰', '5²⁰', 'iguais', 'não dá para saber'], c: 0, r: ['Escreva tudo com expoente 10: 2⁴⁰ = 16¹⁰, 3³⁰ = 27¹⁰, 5²⁰ = 25¹⁰.', 'Maior: <b>3³⁰</b>.'] },
    { t: 'Quantos algarismos tem 2¹⁰ × 5¹²?', a: ['12', '13', '11', '22', '10'], c: 0, r: ['2¹⁰ × 5¹⁰ × 5² = 10¹⁰ × 25.', '25 seguido de 10 zeros: <b>12 algarismos</b>.'] },
    { t: '(0,001)² × 10⁷ =', a: ['10', '0,1', '100', '10⁻¹³', '1'], c: 0, r: ['(10⁻³)² = 10⁻⁶.', '10⁻⁶ × 10⁷ = <b>10</b>.'] },
    { t: 'O último algarismo de 3²⁰²⁶ é:', a: ['9', '3', '7', '1', '0'], c: 0, r: ['Os finais de 3ⁿ repetem 3, 9, 7, 1 (ciclo de 4).', '2026 = 4 × 506 + 2 → 2º do ciclo: <b>9</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2019 · Questão 140', 'A gripe é uma infecção respiratória aguda de curta duração causada pelo vírus influenza. Ao entrar no nosso organismo pelo nariz, esse vírus multiplica-se, disseminando-se para a garganta e demais partes das vias respiratórias, incluindo os pulmões. O vírus influenza é uma partícula esférica que tem um diâmetro interno de 0,00011 mm.\n\nDisponível em: www.gripenet.pt. Acesso em: 2 nov. 2013 (adaptado).\n\nEm notação científica, o diâmetro interno do vírus influenza, em mm, é',
      ['1,1 × 10⁻¹', '1,1 × 10⁻²', '1,1 × 10⁻³', '1,1 × 10⁻⁴', '1,1 × 10⁻⁵'], 3,
      ['Ande com a vírgula até ficar 1,1: 0,00011 → 1,1.', 'Foram 4 casas para a direita: expoente −4.', '<b>1,1 × 10⁻⁴</b>. Resposta: D.'], 'Contar só os zeros depois da vírgula (3) e marcar 10⁻³.')
  ];

  cursoMM.definir('potencia', {
    rotulo: 'Matemática · Módulo 1 · Curso completo', titulo: 'Potenciação e notação científica', icone: '🚀',
    abre: 'Multiplicação repetida, as cinco propriedades, expressões numéricas, expoente zero e negativo, potências de 10 e a notação científica que o ENEM cobra todo ano.',
    caps: [['c1', '🚀', 'O que é potência', 13], ['c2', '🧩', 'As propriedades', 15], ['c3', '🔬', 'Notação científica', 15]],
    paginas, sims, filmes, basico, enem, dificil, reais,
    final: [basico[3], basico[6], enem[0], enem[2], enem[5], dificil[0], dificil[1], reais[0]],
    revisao: { centro: 'POTÊNCIA', mapa: [['aⁿ', 'a multiplicado n vezes'], ['a⁰ = 1', 'a ≠ 0'], ['a⁻ⁿ', '1/aⁿ'], ['Mesma base', '× soma, ÷ subtrai'], ['(aᵐ)ⁿ', 'multiplica'], ['Científica', 'a × 10ⁿ, 1 ≤ a < 10']],
      resumo: [['aᵐ · aⁿ', 'aᵐ⁺ⁿ'], ['aᵐ ÷ aⁿ', 'aᵐ⁻ⁿ'], ['(aᵐ)ⁿ', 'aᵐⁿ'], ['(−a)ⁿ', '+ se n par, − se ímpar'], ['Número pequeno', 'expoente negativo'], ['Prefixos', 'k 10³ · M 10⁶ · G 10⁹ · m 10⁻³ · µ 10⁻⁶ · n 10⁻⁹'], ['Ordem de grandeza', 'a ≥ 3,16 sobe uma']],
      armadilhas: ['2⁵ = 10 (multiplicar base pelo expoente).', '−2² = 4 (o sinal fica de fora).', '2³ + 2² = 2⁵ (soma não tem regra).', '0,00011 = 1,1 × 10⁻³ (contar só os zeros).'] }
  });
})();
