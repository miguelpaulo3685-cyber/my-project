(() => {
  const { COR, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const botoes = (nome, lista) => `<div class="au-atalhos" role="group" aria-label="${nome}">${lista.map(([v, t]) => `<button type="button" data-${nome}="${v}">${t}</button>`).join('')}</div>`;
  const trio = (ids) => `<div class="cr-trio">${ids.map(([id, rot]) => `<div><small>${rot}</small><span class="cr-num" id="${id}"></span></div>`).join('')}</div>`;
  const escolher = (raiz, nome, valor) => raiz.querySelectorAll(`[data-${nome}]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[nome] === String(valor))));
  const seta = (x1, y1, x2, y2, cor, rot = '') => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const ux = (x2 - x1) / L, uy = (y2 - y1) / L, p = 7;
    return `<line x1="${x1}" y1="${y1}" x2="${x2 - ux * p}" y2="${y2 - uy * p}" stroke="${cor}" stroke-width="3"/><polygon points="${x2},${y2} ${x2 - ux * p - uy * 5},${y2 - uy * p + ux * 5} ${x2 - ux * p + uy * 5},${y2 - uy * p - ux * 5}" fill="${cor}"/>` + (rot ? `<text x="${x2 + ux * 6}" y="${y2 + uy * 6 + 4}" font-size="11" fill="${cor}" text-anchor="${ux > 0.3 ? 'start' : ux < -0.3 ? 'end' : 'middle'}">${rot}</text>` : '');
  };

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Inércia e força resultante</h1>
      <p class="au-abre">O ônibus freia e você vai para a frente. Ninguém te empurrou: seu corpo só continuou fazendo o que fazia. Essa é a primeira lei de Newton, e é por causa dela que existe cinto de segurança.</p></header>
      <section class="au-bloco"><h2>1ª lei: a inércia</h2>
        <p>Se a <b>força resultante</b> sobre um corpo é zero, ele mantém o que está fazendo: parado continua parado; em movimento continua em <b>linha reta com velocidade constante</b> (MRU). Força não é necessária para manter o movimento; é necessária para <b>mudá-lo</b>.</p>
        <p><b>Força resultante</b> é a soma das forças levando em conta direção e sentido. Mesmo sentido: soma. Sentidos opostos: subtrai. Perpendiculares: Pitágoras (30 N e 40 N dão 50 N).</p>
        <ul class="au-pegadinhas"><li>Carro a 100 km/h constantes numa reta: resultante <b>zero</b> (motor e atritos se equilibram).</li><li>Paraquedista em velocidade terminal: resistência do ar igual ao peso, resultante zero.</li><li>Quanto maior a massa, maior a inércia: mais difícil mudar o movimento.</li></ul>
        <p><b>Exemplo 1 (resolvido).</b> Duas pessoas puxam uma caixa em sentidos opostos com 70 N e 50 N: resultante <b>20 N</b> no sentido da maior.</p></section>
      <section class="cr-sim" aria-label="Forças numa caixa"><h3>Cabo de guerra com uma caixa de 10 kg</h3>
        <p class="pista">Antes de mexer: com as duas forças iguais, a caixa que já estava andando para?</p>
        ${ctl('n1-d', 'Força para a direita (N)', 0, 100, 60, 5)}${ctl('n1-e', 'Força para a esquerda (N)', 0, 100, 40, 5)}
        <svg id="n1-svg" viewBox="0 0 320 80" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['n1-r', 'Resultante'], ['n1-a', 'Aceleração'], ['n1-o', 'O que acontece']])}
        <div class="au-recado" id="n1-recado" aria-live="polite"></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> resultante zero → repouso ou MRU. Força muda o movimento, não o mantém.</p></section>
      ${P(perg('Num ônibus que freia bruscamente, o passageiro em pé é lançado para a frente por causa:', ['da inércia', 'de uma força que o empurra para a frente', 'da gravidade', 'do atrito com o chão'], 0, 'O corpo tende a manter a velocidade.') + perg('Um carro anda numa reta a 80 km/h constantes. A força resultante sobre ele é:', ['zero', 'para a frente', 'para trás', 'igual ao peso'], 0, 'Velocidade constante em linha reta: resultante nula.'))}`,

    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>A 2ª lei: F = m · a</h1>
      <p class="au-abre">Revisão: força resultante muda o movimento. Mas quanto? Empurrar um carrinho de supermercado vazio ou cheio com a mesma força dá resultados bem diferentes.</p></header>
      <section class="au-bloco"><h2>F<sub>R</sub> = m · a</h2>
        <p>A aceleração é proporcional à força resultante e inversamente proporcional à massa. Unidade: <b>1 N = 1 kg · m/s²</b>. A aceleração tem a mesma direção e sentido da resultante.</p>
        <p><b>Peso</b> é a força com que a Terra puxa o corpo: <b>P = m · g</b> (g ≈ 10 m/s²). Massa (kg) é a quantidade de matéria e não muda; peso (N) depende do lugar. Na Lua, g ≈ 1,6 m/s².</p>
        <p><b>Exemplo 1 (resolvido).</b> Um carrinho de 20 kg empurrado com 60 N, com 20 N de atrito: F<sub>R</sub> = 40 N; a = 40/20 = <b>2 m/s²</b>.</p>
        <p><b>Exemplo 2 (sua vez).</b> Um carro de 1 000 kg vai de 20 m/s a 0 em 4 s. A força média de frenagem é … (resposta: a = 5 m/s², F = 5 000 N).</p></section>
      <section class="cr-sim" aria-label="Força, massa e aceleração"><h3>Empurre o carrinho</h3>
        <p class="pista">Antes de mexer: dobrando a massa e mantendo a força, o que acontece com a aceleração?</p>
        ${botoes('astro', [['10', 'Terra'], ['1.6', 'Lua'], ['3.7', 'Marte']])}
        ${ctl('n2-f', 'Força resultante (N)', 0, 100, 40, 5)}${ctl('n2-m', 'Massa (kg)', 1, 50, 10)}
        <svg id="n2-svg" viewBox="0 0 320 80" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['n2-a', 'Aceleração'], ['n2-v', 'Velocidade após 3 s'], ['n2-p', 'Peso aqui']])}
        <div class="au-recado" id="n2-recado" aria-live="polite"></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> F<sub>R</sub> = m·a. Peso P = m·g muda de planeta para planeta; a massa não.</p></section>
      ${P(perg('Uma força resultante de 10 N age sobre um corpo de 2 kg. A aceleração é:', ['5 m/s²', '20 m/s²', '0,2 m/s²', '12 m/s²'], 0, 'a = F/m.') + perg('Um astronauta de 80 kg vai à Lua. Lá, sua massa é:', ['80 kg', '13 kg', '128 kg', '0'], 0, 'Massa não depende do lugar; o peso sim.'))}`,

    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Ação e reação e as forças do dia a dia</h1>
      <p class="au-abre">Revisão: F = m·a. Para andar, você empurra o chão para trás e o chão te empurra para a frente. Para o foguete subir, ele empurra os gases para baixo. As forças sempre vêm em pares.</p></header>
      <section class="au-bloco"><h2>3ª lei: ação e reação</h2>
        <p>Se A faz força em B, B faz em A uma força de <b>mesmo valor</b>, <b>mesma direção</b> e <b>sentido oposto</b>. Elas agem em <b>corpos diferentes</b>, por isso <b>não se anulam</b>.</p>
        <ul class="au-pegadinhas"><li><b>Peso (P):</b> a Terra puxa você; a reação é você puxando a Terra.</li><li><b>Normal (N):</b> a superfície empurra o corpo, perpendicular a ela. Não é a reação do peso! Numa mesa, N = P só porque o corpo está em equilíbrio.</li><li><b>Tração (T):</b> força de fios e cordas, sempre puxando.</li></ul></section>
      <section class="cr-sim" aria-label="Balança no elevador"><h3>Uma balança no elevador</h3>
        <p class="pista">Antes de mexer: com o elevador subindo a velocidade constante, a balança marca mais do que no chão?</p>
        ${ctl('n3-m', 'Sua massa (kg)', 40, 100, 60, 5)}${ctl('n3-a', 'Aceleração do elevador (m/s², + para cima)', -10, 5, 2, 0.5)}
        <svg id="n3-svg" viewBox="0 0 320 130" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['n3-n', 'Força normal'], ['n3-b', 'Balança marca'], ['n3-s', 'Você sente']])}
        <div class="au-recado" id="n3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Peso aparente</h2>
        <p>A balança mede a <b>normal</b>, não o peso. No elevador: N − P = m·a → <b>N = m(g + a)</b>, com a positivo para cima. Acelerando para cima (ou freando na descida), a balança marca mais; acelerando para baixo (ou freando na subida), marca menos. Em queda livre (a = −g), marca zero: é a "ausência de peso" dos astronautas.</p>
        <p><b>Exemplo (resolvido).</b> Pessoa de 60 kg, elevador acelerando para cima a 2 m/s²: N = 60 × 12 = <b>720 N</b>; a balança marca 72 kg.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> ação e reação: mesmo valor, sentidos opostos, corpos diferentes. Balança mede a normal: N = m(g + a).</p></section>
      ${P(perg('As forças de ação e reação não se anulam porque:', ['agem em corpos diferentes', 'têm valores diferentes', 'têm o mesmo sentido', 'uma delas é sempre o peso'], 0, 'Para se anular, teriam de agir no mesmo corpo.') + perg('Um foguete acelera no espaço, onde não há ar para empurrar, porque:', ['empurra os gases para trás e os gases o empurram para a frente', 'a gravidade o puxa', 'o vácuo o suga', 'não acelera no vácuo'], 0, 'Ação e reação entre foguete e gases.'))}`,

    c4: `<header><div class="au-trilha">Aprender · Capítulo 4</div><h1>Atrito</h1>
      <p class="au-abre">Revisão: forças vêm em pares. O atrito é o par que nos deixa andar, frear e fazer curva. No gelo, ou com o pneu careca na chuva, ele some, e com ele o controle.</p></header>
      <section class="au-bloco"><h2>Estático e cinético</h2>
        <p>O atrito aparece entre superfícies em contato e se opõe ao <b>deslizamento</b> entre elas.</p>
        <ul class="au-pegadinhas"><li><b>Estático</b> (sem deslizar): se ajusta à força aplicada, até um máximo <b>μ<sub>e</sub> · N</b>. Se você empurra com 30 N e a caixa não sai do lugar, o atrito é 30 N, não o máximo.</li><li><b>Cinético</b> (deslizando): vale <b>μ<sub>c</sub> · N</b>, constante e um pouco menor que o máximo estático. Por isso é mais fácil manter a caixa andando do que tirá-la do lugar.</li><li>Ao andar, o pé empurra o chão para trás; o atrito no pé aponta <b>para a frente</b>.</li><li><b>Freio ABS</b>: evita que as rodas travem, usando o atrito estático (maior) em vez do cinético.</li></ul>
        <p><b>Exemplo 1 (resolvido).</b> Caixa de 20 kg (N = 200 N), μ<sub>c</sub> = 0,3, puxada com 100 N: atrito 60 N; a = 40/20 = <b>2 m/s²</b>.</p></section>
      <section class="cr-sim" aria-label="Puxando uma caixa"><h3>Puxe uma caixa de 20 kg</h3>
        <p class="pista">Antes de mexer: se a caixa não se mexe, o atrito é sempre o máximo possível?</p>
        ${botoes('sup', [['madeira', 'Madeira'], ['gelo', 'Gelo'], ['borracha', 'Borracha']])}
        ${ctl('n4-f', 'Força aplicada (N)', 0, 200, 60, 5)}
        <svg id="n4-svg" viewBox="0 0 320 80" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['n4-at', 'Atrito'], ['n4-s', 'Situação'], ['n4-a', 'Aceleração']])}
        <div class="au-recado" id="n4-recado" aria-live="polite"></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> estático: igual à força aplicada até μ<sub>e</sub>N. Cinético: μ<sub>c</sub>N. Atrito no pé de quem anda aponta para a frente.</p></section>
      ${P(perg('Uma caixa com normal de 200 N e μ<sub>c</sub> = 0,3 desliza. O atrito é:', ['60 N', '200 N', '0,3 N', '600 N'], 0, 'μ·N = 0,3 × 200.') + perg('Uma pessoa anda para a frente. O atrito do chão nos pés dela aponta:', ['para a frente', 'para trás', 'para cima', 'para baixo'], 0, 'O pé empurra o chão para trás; a reação é para a frente.'))}`,

    c5: `<header><div class="au-trilha">Aprender · Capítulo 5</div><h1>Plano inclinado e curvas</h1>
      <p class="au-abre">Revisão: atrito. Por que a rampa facilita subir um carrinho? Por que o carro derrapa na curva molhada? É só aplicar F = m·a na direção certa.</p></header>
      <section class="au-bloco"><h2>Decompondo o peso</h2>
        <p>Num plano inclinado de ângulo θ, o peso se divide em duas partes: <b>P·sen θ</b>, ao longo da rampa (puxa para baixo), e <b>P·cos θ</b>, contra a rampa (equilibrada pela normal: N = P·cos θ).</p>
        <p>Sem atrito: <b>a = g · sen θ</b>. Com atrito: a = g(sen θ − μ cos θ). O bloco só desliza se tg θ &gt; μ.</p>
        <p><b>Exemplo 1 (resolvido).</b> Para subir uma caixa de 50 kg com velocidade constante numa rampa de 30° sem atrito, basta 500 × 0,5 = <b>250 N</b>, metade do peso. A rampa diminui a força, não o trabalho.</p></section>
      <section class="cr-sim" aria-label="Plano inclinado"><h3>Bloco de 10 kg na rampa</h3>
        <p class="pista">Antes de mexer: a partir de que ângulo o bloco começa a escorregar com μ = 0,5?</p>
        ${ctl('n5-t', 'Ângulo da rampa (°)', 0, 60, 30)}${ctl('n5-u', 'Coeficiente de atrito μ', 0, 1, 0.5, 0.05)}
        <svg id="n5-svg" viewBox="0 0 320 150" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['n5-px', 'P·sen θ (desce)'], ['n5-at', 'Atrito máximo'], ['n5-a', 'Aceleração']])}
        <div class="au-recado" id="n5-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Resultante centrípeta</h2>
        <p>Em movimento circular, a resultante aponta para o centro: <b>F<sub>cp</sub> = m·v²/R</b>. Ela não é uma força nova; é o papel feito por outra força: o <b>atrito</b> no carro em curva plana, a <b>tração</b> no balanço, a <b>gravidade</b> na Lua.</p>
        <ul class="au-pegadinhas"><li>Carro em curva plana: atrito = m·v²/R. Velocidade máxima: v = √(μ·g·R). Pista molhada (μ menor) → velocidade máxima menor.</li><li>No ponto mais baixo do balanço: T − P = m·v²/R, então a corda aguenta mais que o peso.</li><li>No topo do looping, a velocidade mínima é √(g·R).</li></ul>
        <p><b>Exemplo 2 (sua vez).</b> Curva plana de raio 100 m, μ = 0,4. Velocidade máxima: √(0,4 × 10 × 100) = … (resposta: 20 m/s = 72 km/h).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> rampa: P·sen θ ao longo, N = P·cos θ. Curva: F<sub>cp</sub> = mv²/R, feita pelo atrito, pela tração ou pela gravidade.</p></section>
      ${P(perg('Sem atrito, um bloco desce um plano inclinado de 30° com aceleração (g = 10 m/s²):', ['5 m/s²', '10 m/s²', '8,7 m/s²', '3 m/s²'], 0, 'a = g·sen 30° = 10 × 0,5.') + perg('Num carro fazendo uma curva plana, a força que aponta para o centro é:', ['o atrito entre os pneus e o chão', 'o peso', 'a força centrífuga do motor', 'a normal'], 0, 'Sem atrito (óleo, gelo), o carro sai pela tangente.'))}`
  };

  const SUP = { madeira: [0.5, 0.3, 'madeira'], gelo: [0.1, 0.05, 'gelo'], borracha: [0.9, 0.7, 'borracha'] };
  const sims = {
    c1(raiz) {
      const d = $(raiz, 'n1-d'), e = $(raiz, 'n1-e');
      const des = () => {
        const fd = +d.value, fe = +e.value, R = fd - fe, a = R / 10;
        $(raiz, 'n1-d-o').textContent = fd + ' N'; $(raiz, 'n1-e-o').textContent = fe + ' N';
        $(raiz, 'n1-svg').innerHTML = `<rect x="135" y="20" width="50" height="40" rx="4" fill="${COR.cinza}" opacity=".6"/><text x="160" y="45" font-size="11" fill="currentColor" text-anchor="middle">10 kg</text><line x1="0" y1="60" x2="320" y2="60" stroke="currentColor" opacity=".4"/>` + seta(185, 32, 185 + fd * 1.1, 32, COR.azul) + seta(135, 32, 135 - fe * 1.1, 32, COR.vermelho) + (R ? seta(160, 72, 160 + R * 1.1, 72, COR.verde, 'R') : '');
        $(raiz, 'n1-r').textContent = Math.abs(R) + ' N' + (R > 0 ? ' →' : R < 0 ? ' ←' : ''); $(raiz, 'n1-a').textContent = br(Math.abs(a), 1) + ' m/s²';
        $(raiz, 'n1-o').textContent = R === 0 ? 'nada muda' : 'acelera';
        $(raiz, 'n1-recado').textContent = R === 0 ? 'Resultante zero: parada, a caixa continua parada; andando, continua andando em linha reta com a mesma velocidade. Isso é a inércia.' : `Resultante de ${Math.abs(R)} N para a ${R > 0 ? 'direita' : 'esquerda'}: a velocidade muda ${br(Math.abs(a), 1)} m/s a cada segundo nesse sentido.`;
      };
      [d, e].forEach(x => x.addEventListener('input', des)); des();
    },
    c2(raiz) {
      let g = 10;
      const f = $(raiz, 'n2-f'), m = $(raiz, 'n2-m');
      const nome = { 10: 'na Terra', 1.6: 'na Lua', 3.7: 'em Marte' };
      const des = () => {
        const F = +f.value, M = +m.value, a = F / M, lado = 20 + M * 0.8;
        $(raiz, 'n2-f-o').textContent = F + ' N'; $(raiz, 'n2-m-o').textContent = M + ' kg';
        $(raiz, 'n2-svg').innerHTML = `<line x1="0" y1="70" x2="320" y2="70" stroke="currentColor" opacity=".4"/><rect x="${150 - lado}" y="${70 - lado}" width="${lado}" height="${lado}" rx="4" fill="${COR.azul}" opacity=".6"/><text x="${150 - lado / 2}" y="${74 - lado / 2}" font-size="10" fill="currentColor" text-anchor="middle">${M} kg</text>` + seta(152, 70 - lado / 2, 152 + F * 1.5, 70 - lado / 2, COR.verde, 'F');
        $(raiz, 'n2-a').textContent = br(a, 2) + ' m/s²'; $(raiz, 'n2-v').textContent = br(a * 3, 1) + ' m/s'; $(raiz, 'n2-p').textContent = br(M * g, 0) + ' N';
        $(raiz, 'n2-recado').textContent = `a = F/m = ${F}/${M} = ${br(a, 2)} m/s². Peso ${nome[g]}: P = ${M} × ${br(g, 1)} = ${br(M * g, 0)} N. Troque o planeta: o peso muda, a massa e a aceleração (para a mesma força) não.`;
        escolher(raiz, 'astro', g);
      };
      raiz.querySelectorAll('[data-astro]').forEach(b => b.addEventListener('click', () => { g = +b.dataset.astro; des(); }));
      [f, m].forEach(x => x.addEventListener('input', des)); des();
    },
    c3(raiz) {
      const m = $(raiz, 'n3-m'), a = $(raiz, 'n3-a');
      const des = () => {
        const M = +m.value, A = +a.value, N = M * (10 + A);
        $(raiz, 'n3-m-o').textContent = M + ' kg'; $(raiz, 'n3-a-o').textContent = (A > 0 ? '+' : '') + br(A, 1) + ' m/s²';
        $(raiz, 'n3-svg').innerHTML = `<rect x="90" y="8" width="90" height="114" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="135" cy="40" r="9" fill="${COR.cinza}"/><rect x="127" y="50" width="16" height="44" rx="5" fill="${COR.cinza}"/><rect x="115" y="96" width="40" height="8" fill="${COR.amarelo}"/><text x="135" y="118" font-size="10" fill="currentColor" text-anchor="middle">balança</text>` + seta(160, 70, 160, 70 + M * 0.5, COR.vermelho, 'P') + (N > 0 ? seta(110, 100, 110, 100 - N * 0.05, COR.azul, 'N') : '') + (A ? seta(230, 65, 230, 65 - Math.sign(A) * (14 + Math.abs(A) * 4), COR.verde, 'a') : `<text x="230" y="68" font-size="11" fill="currentColor" text-anchor="middle">a = 0</text>`);
        $(raiz, 'n3-n').textContent = br(N, 0) + ' N'; $(raiz, 'n3-b').textContent = br(N / 10, 1) + ' kg';
        $(raiz, 'n3-s').textContent = A > 0 ? 'mais pesado' : A < 0 ? (A === -10 ? 'flutuando' : 'mais leve') : 'normal';
        $(raiz, 'n3-recado').textContent = `N = m(g + a) = ${M} × (10 ${A < 0 ? '−' : '+'} ${br(Math.abs(A), 1)}) = ${br(N, 0)} N. ` + (A === 0 ? 'Aceleração zero, parado ou com velocidade constante (subindo ou descendo): a balança marca seu peso normal.' : A === -10 ? 'Queda livre: a balança marca zero, como os astronautas em órbita.' : A > 0 ? 'Aceleração para cima: o elevador está começando a subir ou freando na descida.' : 'Aceleração para baixo: o elevador está começando a descer ou freando na subida.');
      };
      [m, a].forEach(x => x.addEventListener('input', des)); des();
    },
    c4(raiz) {
      let s = 'madeira';
      const f = $(raiz, 'n4-f');
      const des = () => {
        const [ue, uc, nome] = SUP[s], F = +f.value, N = 200, max = ue * N, move = F > max, at = move ? uc * N : F, a = move ? (F - at) / 20 : 0;
        $(raiz, 'n4-f-o').textContent = F + ' N';
        $(raiz, 'n4-svg').innerHTML = `<line x1="0" y1="60" x2="320" y2="60" stroke="currentColor" opacity=".5" stroke-width="2"/><rect x="135" y="20" width="50" height="40" rx="4" fill="${COR.cinza}" opacity=".6"/><text x="160" y="44" font-size="11" fill="currentColor" text-anchor="middle">20 kg</text>` + seta(185, 34, 185 + F * 0.6, 34, COR.azul, 'F') + seta(135, 48, 135 - at * 0.6, 48, COR.vermelho, 'atrito');
        $(raiz, 'n4-at').textContent = br(at, 0) + ' N'; $(raiz, 'n4-s').textContent = move ? 'desliza' : 'parada'; $(raiz, 'n4-a').textContent = br(a, 2) + ' m/s²';
        $(raiz, 'n4-recado').textContent = `Em ${nome}: μe = ${br(ue, 2)}, μc = ${br(uc, 2)}, normal = 200 N. ` + (move ? `Passou do máximo estático (${br(max, 0)} N): desliza com atrito cinético ${br(uc, 2)} × 200 = ${br(at, 0)} N; a = (${F} − ${br(at, 0)})/20 = ${br(a, 2)} m/s².` : `A caixa não sai do lugar: o atrito estático iguala os ${F} N aplicados. Ele aguenta até ${br(max, 0)} N.`);
        escolher(raiz, 'sup', s);
      };
      raiz.querySelectorAll('[data-sup]').forEach(b => b.addEventListener('click', () => { s = b.dataset.sup; des(); }));
      f.addEventListener('input', des); des();
    },
    c5(raiz) {
      const t = $(raiz, 'n5-t'), u = $(raiz, 'n5-u');
      const des = () => {
        const th = +t.value, mu = +u.value, r = th * Math.PI / 180, px = 100 * Math.sin(r), N = 100 * Math.cos(r), atm = mu * N, desce = px > atm + 1e-9, a = desce ? (px - atm) / 10 : 0;
        $(raiz, 'n5-t-o').textContent = th + '°'; $(raiz, 'n5-u-o').textContent = br(mu, 2);
        const x0 = 30, y0 = 135, L = 260, x1 = x0 + L * Math.cos(r), y1 = y0 - L * Math.sin(r);
        const cx = x0 + 0.6 * L * Math.cos(r), cy = y0 - 0.6 * L * Math.sin(r), ux = -Math.cos(r), uy = Math.sin(r), nx = -Math.sin(r), ny = -Math.cos(r);
        const bx = cx + nx * 14, by = cy + ny * 14;
        $(raiz, 'n5-svg').innerHTML = `<polygon points="${x0},${y0} ${x1},${y0} ${x1},${y1}" fill="${COR.cinza}" opacity=".3"/><line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="currentColor" stroke-width="2"/><rect x="${cx - 14}" y="${cy - 28}" width="28" height="28" fill="${COR.azul}" opacity=".7" transform="rotate(${-th} ${cx} ${cy})"/>` + seta(bx, by, bx, by + 40, COR.vermelho, 'P') + seta(bx, by, bx + ux * px * 0.4, by + uy * px * 0.4, COR.amarelo) + seta(bx, by, bx + nx * N * 0.4, by + ny * N * 0.4, COR.verde, 'N') + `<text x="${x0 + 34}" y="${y0 - 4}" font-size="11" fill="currentColor">${th}°</text>`;
        $(raiz, 'n5-px').textContent = br(px, 0) + ' N'; $(raiz, 'n5-at').textContent = br(atm, 0) + ' N'; $(raiz, 'n5-a').textContent = br(a, 2) + ' m/s²';
        const lim = Math.atan(mu) * 180 / Math.PI;
        $(raiz, 'n5-recado').textContent = `P·sen θ = ${br(px, 0)} N puxa rampa abaixo (amarelo); N = P·cos θ = ${br(N, 0)} N; atrito máximo = ${br(mu, 2)} × ${br(N, 0)} = ${br(atm, 0)} N. ` + (desce ? `Escorrega: a = (${br(px, 0)} − ${br(atm, 0)})/10 = ${br(a, 2)} m/s².` : `Fica parado. Com esse μ, só escorrega acima de ${br(lim, 0)}° (tg θ > μ).`);
      };
      [t, u].forEach(x => x.addEventListener('input', des)); des();
    }
  };

  const basico = [
    { t: 'Quando um ônibus freia bruscamente, os passageiros em pé são lançados para a frente. Isso se explica:', a: ['pela inércia (1ª lei)', 'pela ação e reação', 'por uma força para a frente', 'pela gravidade'], c: 0, r: ['Nenhuma força empurra o passageiro para a frente.', 'O corpo tende a manter a velocidade: <b>inércia</b>.'] },
    { t: 'Uma força resultante de 10 N age sobre um corpo de 2 kg. Sua aceleração é:', a: ['5 m/s²', '20 m/s²', '0,2 m/s²', '8 m/s²'], c: 0, r: ['a = F/m.', '10/2 = <b>5 m/s²</b>.'] },
    { t: 'O peso de uma pessoa de 60 kg na Terra (g = 10 m/s²) é:', a: ['600 N', '60 N', '6 N', '60 kg'], c: 0, r: ['P = m·g.', '60 × 10 = <b>600 N</b>.'] },
    { t: 'Um astronauta de 80 kg vai à Lua (g ≈ 1,6 m/s²). Lá, sua massa e seu peso são:', a: ['80 kg e 128 N', '13 kg e 128 N', '80 kg e 800 N', '128 kg e 80 N'], c: 0, r: ['A massa não muda.', 'Peso: 80 × 1,6 = <b>128 N</b>.'] },
    { t: 'Um corpo se move em linha reta com velocidade constante. A força resultante sobre ele é:', a: ['nula', 'no sentido do movimento', 'contra o movimento', 'igual ao peso'], c: 0, r: ['1ª lei.', 'MRU: resultante <b>nula</b>.'] },
    { t: 'Sobre as forças de ação e reação, é correto afirmar:', a: ['têm o mesmo valor e agem em corpos diferentes', 'se anulam sempre', 'a ação é sempre maior', 'agem no mesmo corpo'], c: 0, r: ['3ª lei.', 'Mesmo valor, sentidos opostos, <b>corpos diferentes</b>: não se anulam.'] },
    { t: 'Duas forças perpendiculares, de 30 N e 40 N, agem num corpo. A resultante é:', a: ['50 N', '70 N', '10 N', '35 N'], c: 0, r: ['Pitágoras: √(30² + 40²).', '<b>50 N</b>.'] },
    { t: 'Uma caixa de 10 kg é empurrada com 50 N, e o atrito vale 20 N. Sua aceleração é:', a: ['3 m/s²', '5 m/s²', '7 m/s²', '2 m/s²'], c: 0, r: ['F<sub>R</sub> = 50 − 20 = 30 N.', 'a = 30/10 = <b>3 m/s²</b>.'] },
    { t: 'Um bloco desliza com normal de 200 N, e o coeficiente de atrito cinético é 0,3. O atrito vale:', a: ['60 N', '200 N', '600 N', '0,3 N'], c: 0, r: ['F<sub>at</sub> = μ·N.', '0,3 × 200 = <b>60 N</b>.'] },
    { t: 'Um livro de 2 kg está em repouso sobre uma mesa horizontal. A força normal da mesa sobre ele vale:', a: ['20 N', '2 N', '0', '10 N'], c: 0, r: ['Em equilíbrio: N = P.', 'N = 2 × 10 = <b>20 N</b>.'] },
    { t: 'Uma pessoa está numa balança dentro de um elevador que sobe com velocidade constante. A balança marca:', a: ['o peso normal da pessoa', 'mais que o peso', 'menos que o peso', 'zero'], c: 0, r: ['Velocidade constante: a = 0.', 'N = m·g: o <b>peso normal</b>.'] },
    { t: 'Sem atrito, um bloco desce um plano inclinado de 30° (g = 10 m/s²) com aceleração:', a: ['5 m/s²', '10 m/s²', '3 m/s²', '8,7 m/s²'], c: 0, r: ['a = g·sen θ.', '10 × 0,5 = <b>5 m/s²</b>.'] }
  ];
  const enem = [
    { t: 'Em uma batida, o passageiro sem cinto continua se movendo para a frente e bate no painel. O cinto de segurança protege porque:', a: ['aplica a força que muda o movimento do passageiro junto com o carro, evitando que ele siga pela inércia', 'aumenta a inércia do passageiro', 'diminui a massa do passageiro', 'anula a gravidade', 'empurra o carro para trás'], c: 0, r: ['Pela 1ª lei, o corpo tende a manter a velocidade.', 'O cinto faz a <b>força para frear o passageiro</b> junto com o carro, distribuída no tronco.'] },
    { t: 'Um foguete consegue acelerar no espaço, onde não há ar. Isso acontece porque:', a: ['ele empurra os gases para trás e os gases o empurram para a frente', 'a gravidade o empurra', 'os gases empurram o ar do espaço', 'o vácuo puxa o foguete', 'a inércia o acelera'], c: 0, r: ['3ª lei.', 'Foguete empurra gases, <b>gases empurram foguete</b>.'] },
    { t: 'Uma pessoa de 60 kg está numa balança dentro de um elevador que acelera para cima a 2 m/s² (g = 10 m/s²). A balança, graduada em kg, marca:', a: ['72 kg', '60 kg', '48 kg', '62 kg', '120 kg'], c: 0, r: ['N = m(g + a) = 60 × 12 = 720 N.', 'A balança divide por 10: <b>72 kg</b>.'] },
    { t: 'O freio ABS evita que as rodas travem numa frenagem brusca. Isso reduz a distância de frenagem porque:', a: ['as rodas girando sem deslizar usam o atrito estático, cujo máximo é maior que o cinético', 'o atrito cinético é maior que o estático', 'o carro fica mais leve', 'a normal aumenta', 'elimina o atrito'], c: 0, r: ['Roda travada desliza: atrito cinético.', 'Sem travar: <b>atrito estático, maior</b>, e o motorista mantém o controle da direção.'] },
    { t: 'Um cavalo puxa uma carroça. Pela 3ª lei, a carroça puxa o cavalo com força igual e oposta. Mesmo assim, o conjunto anda para a frente porque:', a: ['o chão empurra os cascos do cavalo para a frente com uma força maior que o atrito que segura a carroça', 'a força do cavalo é maior que a da carroça', 'ação e reação se anulam', 'a carroça é mais leve', 'o cavalo tem mais inércia'], c: 0, r: ['Ação e reação agem em corpos diferentes.', 'Para o conjunto, a força externa que importa é o <b>atrito do chão nos cascos</b>.'] },
    { t: 'Dois blocos encostados, A (3 kg) e B (2 kg), estão numa mesa sem atrito. Uma força de 20 N empurra A, que empurra B. A força que A faz em B vale:', a: ['8 N', '20 N', '12 N', '4 N', '10 N'], c: 0, r: ['Conjunto: a = 20/5 = 4 m/s².', 'Em B: F = m<sub>B</sub>·a = 2 × 4 = <b>8 N</b>.'], armadilha: 'Achar que os 20 N passam inteiros para B.' },
    { t: 'Um carro de 1 000 kg a 20 m/s freia até parar em 4 s. A força média de frenagem é:', a: ['5 000 N', '20 000 N', '80 000 N', '500 N', '2 500 N'], c: 0, r: ['a = 20/4 = 5 m/s².', 'F = 1 000 × 5 = <b>5 000 N</b>.'] },
    { t: 'Um carro de 1 000 kg faz uma curva plana de raio 100 m a 20 m/s. A força de atrito que o mantém na curva vale:', a: ['4 000 N', '200 N', '20 000 N', '10 000 N', '2 000 N'], c: 0, r: ['F<sub>cp</sub> = m·v²/R.', '1 000 × 400/100 = <b>4 000 N</b>.'] },
    { t: 'Um paraquedista atinge a velocidade terminal e desce com velocidade constante. Nessa fase:', a: ['a resistência do ar tem o mesmo valor do peso', 'a resistência do ar é maior que o peso', 'o peso é zero', 'a resultante aponta para baixo', 'ele está acelerando'], c: 0, r: ['Velocidade constante: resultante zero.', 'Resistência do ar = <b>peso</b>.'] },
    { t: 'Uma caixa de 50 kg precisa subir, com velocidade constante, uma rampa sem atrito de 30° (g = 10 m/s²). A força paralela à rampa necessária é:', a: ['250 N', '500 N', '433 N', '50 N', '1 000 N'], c: 0, r: ['F = P·sen 30°.', '500 × 0,5 = <b>250 N</b>: metade do peso.'] },
    { t: 'Uma balança de banheiro, calibrada na Terra (g = 10 m/s²), é levada à Lua (g = 1,6 m/s²). Um astronauta de 70 kg sobe nela. A balança marca:', a: ['11,2 kg', '70 kg', '43,8 kg', '112 kg', '7 kg'], c: 0, r: ['Ela mede a normal: 70 × 1,6 = 112 N.', 'Divide pelo g da Terra: <b>11,2 kg</b>.'] },
    { t: 'Um bloco A, de 4 kg, é puxado por uma força de 60 N numa mesa sem atrito e arrasta, por uma corda, um bloco B de 2 kg. A tração na corda é:', a: ['20 N', '60 N', '40 N', '30 N', '10 N'], c: 0, r: ['Conjunto: a = 60/6 = 10 m/s².', 'Corda puxa só B: T = 2 × 10 = <b>20 N</b>.'] }
  ];
  const dificil = [
    { t: 'O cabo de um elevador se rompe e ele cai em queda livre. Uma pessoa sobre uma balança dentro dele vê a balança marcar:', a: ['zero', 'o dobro do peso', 'o peso normal', 'metade do peso', 'um valor negativo'], c: 0, r: ['a = −g → N = m(g − g) = 0.', 'Balança marca <b>zero</b>.'] },
    { t: 'Um bloco de 5 kg desce um plano inclinado de 37° (sen = 0,6; cos = 0,8) com μ<sub>c</sub> = 0,5 (g = 10 m/s²). Sua aceleração é:', a: ['2 m/s²', '6 m/s²', '4 m/s²', '10 m/s²', '1 m/s²'], c: 0, r: ['a = g(sen θ − μ cos θ).', '10 × (0,6 − 0,4) = <b>2 m/s²</b>.'] },
    { t: 'Dois blocos, de 3 kg e 2 kg, estão pendurados nas pontas de um fio que passa por uma polia fixa ideal (g = 10 m/s²). A aceleração e a tração no fio são:', a: ['2 m/s² e 24 N', '10 m/s² e 50 N', '2 m/s² e 30 N', '5 m/s² e 20 N', '1 m/s² e 25 N'], c: 0, r: ['a = (30 − 20)/5 = 2 m/s².', 'No bloco leve: T − 20 = 2 × 2 → <b>T = 24 N</b>.'] },
    { t: 'Uma caixa de 10 kg está numa mesa com μ<sub>e</sub> = 0,4 e μ<sub>c</sub> = 0,3. Alguém a empurra horizontalmente com 30 N. O atrito sobre a caixa vale:', a: ['30 N', '40 N', '0', '70 N', '10 N'], c: 0, r: ['Máximo estático: 0,4 × 100 = 40 N > 30 N: a caixa não se move.', 'O atrito estático iguala a força aplicada: <b>30 N</b>.'], armadilha: 'Usar μ·N (40 N ou 30 N pelo cinético) sem ver se a caixa desliza.' },
    { t: 'Uma força de 50 N puxa uma caixa de 10 kg, formando 37° acima da horizontal (sen = 0,6; cos = 0,8), num chão sem atrito. A normal e a aceleração são:', a: ['70 N e 4 m/s²', '100 N e 5 m/s²', '130 N e 4 m/s²', '70 N e 5 m/s²', '100 N e 3 m/s²'], c: 0, r: ['Componente vertical: 30 N para cima → N = 100 − 30 = 70 N.', 'Horizontal: 40 N → a = <b>4 m/s²</b>.'] },
    { t: 'Numa curva plana de raio 100 m, o coeficiente de atrito entre pneu e asfalto é 0,4 (g = 10 m/s²). A maior velocidade possível na curva é:', a: ['72 km/h', '40 km/h', '144 km/h', '36 km/h', '20 km/h'], c: 0, r: ['μ·m·g = m·v²/R → v = √(μgR) = √400 = 20 m/s.', '20 × 3,6 = <b>72 km/h</b>, qualquer que seja a massa.'] },
    { t: 'Uma pessoa de 50 kg numa balança dentro de um elevador vê a balança marcar 40 kg (g = 10 m/s²). O elevador:', a: ['tem aceleração de 2 m/s² para baixo: desce acelerando ou sobe freando', 'sobe acelerando a 2 m/s²', 'está parado', 'desce com velocidade constante', 'cai em queda livre'], c: 0, r: ['N = 400 N; 400 = 50(10 + a) → a = −2 m/s².', 'Aceleração <b>para baixo</b>: desce acelerando ou sobe freando.'] },
    { t: 'Num looping de raio 10 m (g = 10 m/s²), a menor velocidade no topo para o carrinho completar a volta é:', a: ['10 m/s', '100 m/s', '20 m/s', '5 m/s', '0'], c: 0, r: ['No limite, só o peso faz a centrípeta: m·g = m·v²/R.', 'v = √(gR) = <b>10 m/s</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2013 · Questão 76', 'Uma pessoa necessita da força de atrito em seus pés para se deslocar sobre uma superfície. Logo, uma pessoa que sobe uma rampa em linha reta será auxiliada pela força de atrito exercida pelo chão em seus pés.\n\nEm relação ao movimento dessa pessoa, quais são a direção e o sentido da força de atrito mencionada no texto?',
      ['Perpendicular ao plano e no mesmo sentido do movimento.', 'Paralelo ao plano e no sentido contrário ao movimento.', 'Paralelo ao plano e no mesmo sentido do movimento', 'Horizontal e no mesmo sentido do movimento.', 'Vertical e sentido para cima.'], 2,
      ['O atrito é sempre paralelo à superfície de contato, aqui a rampa.', 'O pé empurra o chão para trás; pela 3ª lei, o chão empurra o pé <b>para a frente</b>, no sentido do movimento. Resposta: C.'], 'Achar que atrito é sempre contra o movimento: ele é contra o deslizamento do pé.'),
    cursoMM.real('ENEM 2022 · Questão 112', 'Um pai faz um balanço utilizando dois segmentos paralelos e iguais da mesma corda para fixar uma tábua a uma barra horizontal. Por segurança, opta por um tipo de corda cuja tensão de ruptura seja 25% superior à tensão máxima calculada nas seguintes condições:\n\n• O ângulo máximo atingido pelo balanço em relação à vertical é igual a 90°;\n• Os filhos utilizarão o balanço até que tenham uma massa de 24 kg.\n\nAlém disso, ele aproxima o movimento do balanço para o movimento circular uniforme, considera que a aceleração da gravidade é igual a 10 m/s² e despreza forças dissipativas.\n\nQual é a tensão de ruptura da corda escolhida?',
      ['120 N', '300 N', '360 N', '450 N', '900 N'], 3,
      ['No ponto mais baixo, partindo de 90°: v² = 2gL, então m·v²/L = 2mg. Resultante centrípeta: T − mg = 2mg → T = 3mg = 720 N.', 'Dividida pelas duas cordas: 360 N cada; com 25% a mais: <b>450 N</b>. Resposta: D.'], 'Parar em 360 N e esquecer a margem de 25%.')
  ];

  cursoMM.definir('leis-newton', {
    rotulo: 'Física · Módulo 2 · Curso completo', titulo: 'Leis de Newton', icone: '🍏',
    abre: 'Inércia e força resultante, F = m·a, massa e peso, ação e reação, normal, tração, peso aparente no elevador, atrito estático e cinético, plano inclinado e resultante centrípeta nas curvas.',
    caps: [['c1', '🚌', 'Inércia e força resultante', 12], ['c2', '🛒', 'A 2ª lei: F = m·a', 13], ['c3', '🚀', 'Ação e reação e as forças do dia a dia', 15], ['c4', '🧊', 'Atrito', 14], ['c5', '🎢', 'Plano inclinado e curvas', 16]],
    paginas, sims, basico, enem, dificil, reais,
    final: [basico[1], basico[7], enem[0], enem[2], enem[5], enem[6], enem[9], dificil[1], dificil[3], reais[0]],
    revisao: { centro: 'NEWTON', mapa: [['1ª lei', 'resultante zero: repouso ou MRU'], ['2ª lei', 'F<sub>R</sub> = m·a'], ['3ª lei', 'pares em corpos diferentes'], ['Peso', 'P = m·g'], ['Elevador', 'N = m(g + a)'], ['Atrito', 'até μ<sub>e</sub>N; deslizando μ<sub>c</sub>N'], ['Curva', 'F<sub>cp</sub> = mv²/R']],
      resumo: [['Massa × peso', 'kg não muda; N depende do g'], ['Normal', 'não é reação do peso'], ['Atrito ao andar', 'para a frente'], ['ABS', 'usa o atrito estático'], ['Rampa', 'P·sen θ ao longo; N = P·cos θ'], ['Queda livre', 'balança marca zero'], ['Curva plana', 'v<sub>máx</sub> = √(μgR)']],
      armadilhas: ['Achar que é preciso força para manter o movimento.', 'Achar que ação e reação se anulam.', 'Confundir massa (kg) com peso (N).', 'Usar μ·N quando o corpo nem se move.', 'Achar que a força centrípeta é uma força a mais no desenho.'] }
  });
})();
