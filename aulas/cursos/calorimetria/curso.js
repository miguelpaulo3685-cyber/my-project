(() => {
  const { COR, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const botoes = (nome, lista) => `<div class="au-atalhos" role="group" aria-label="${nome}">${lista.map(([v, t]) => `<button type="button" data-${nome}="${v}">${t}</button>`).join('')}</div>`;
  const trio = (ids) => `<div class="cr-trio">${ids.map(([id, rot]) => `<div><small>${rot}</small><span class="cr-num" id="${id}"></span></div>`).join('')}</div>`;
  const escolher = (raiz, nome, valor) => raiz.querySelectorAll(`[data-${nome}]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[nome] === String(valor))));
  const graus = t => br(t, 1).replace('-', '−') + ' °C';

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Temperatura, calor e escalas</h1>
      <p class="au-abre">A colher de metal parece mais fria que a de madeira, mas as duas estão na mesma temperatura. Para não cair nessa, é preciso separar duas ideias que o dia a dia mistura: temperatura e calor.</p></header>
      <section class="au-bloco"><h2>Temperatura não é calor</h2>
        <p><b>Temperatura</b> mede o grau de agitação das partículas de um corpo. <b>Calor</b> é energia em trânsito, que passa sozinha do corpo mais quente para o mais frio. Um corpo não "tem" calor: ele tem energia interna, e troca calor.</p>
        <p>Quando dois corpos param de trocar calor, eles chegaram ao <b>equilíbrio térmico</b>: estão na <b>mesma temperatura</b>. É por isso que um termômetro funciona: ele entra em equilíbrio com o seu corpo.</p>
        <p>A colher de metal parece mais fria porque o metal <b>conduz</b> melhor e tira calor da sua mão mais depressa. A sensação de "frio" mede a rapidez da troca, não a temperatura (capítulo 5).</p></section>
      <section class="cr-sim" aria-label="Termômetro em três escalas"><h3>Leia a mesma temperatura em três escalas</h3>
        <p class="pista">Antes de mexer: existe uma temperatura em que Celsius e Fahrenheit marcam o mesmo número?</p>
        ${ctl('t1-c', 'Temperatura (°C)', -50, 120, 37)}
        <svg id="t1-svg" viewBox="0 0 320 80" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['t1-f', 'Fahrenheit'], ['t1-k', 'Kelvin'], ['t1-x', 'Situação']])}
        <div class="au-recado" id="t1-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Converter escalas sem decorar</h2>
        <p>Toda escala tem dois pontos fixos: o gelo fundindo e a água fervendo (ao nível do mar). Na Celsius, 0 e 100; na Fahrenheit, 32 e 212; na Kelvin, 273 e 373. A conversão é uma proporção:</p>
        <p class="au-formula">C/5 = (F − 32)/9 = (K − 273)/5</p>
        <p>Variações: <b>ΔC = ΔK</b> e <b>ΔF = 1,8 · ΔC</b>. Kelvin não tem número negativo: 0 K (−273 °C) é o zero absoluto.</p>
        <p><b>Exemplo 1 (resolvido).</b> 37 °C em Fahrenheit: 37/5 = (F − 32)/9 → F − 32 = 66,6 → F = <b>98,6 °F</b>.</p>
        <p><b>Exemplo 2 (sua vez).</b> Um termômetro marca 104 °F. Em Celsius: C/5 = (104 − 32)/9 = 8 → C = … (resposta: 40 °C, febre alta).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> temperatura = agitação; calor = energia que passa do quente para o frio até o equilíbrio. C/5 = (F − 32)/9 = (K − 273)/5.</p></section>
      ${P(perg('Dois corpos estão em equilíbrio térmico quando:', ['têm a mesma temperatura', 'têm a mesma quantidade de calor', 'têm a mesma massa', 'são do mesmo material'], 0, 'Equilíbrio térmico = mesma temperatura, sem troca de calor.') + perg('Uma variação de 10 °C corresponde a uma variação de:', ['10 K e 18 °F', '283 K e 50 °F', '10 K e 10 °F', '18 K e 10 °F'], 0, 'ΔK = ΔC; ΔF = 1,8 · ΔC.'))}`,

    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Calor sensível</h1>
      <p class="au-abre">Revisão: calor é energia em trânsito. Agora, quanto calor muda a temperatura de um corpo? Na praia, a areia queima o pé ao meio-dia e a água do mar continua fresca, recebendo o mesmo sol.</p></header>
      <section class="cr-sim" aria-label="Mesma energia, materiais diferentes"><h3>Dê a mesma energia a materiais diferentes</h3>
        <p class="pista">Antes de mexer: com a mesma energia e a mesma massa, quem esquenta mais, a água ou o ferro?</p>
        ${botoes('mat', [['agua', 'Água'], ['oleo', 'Óleo'], ['areia', 'Areia'], ['ferro', 'Ferro']])}
        ${ctl('t2-m', 'Massa (g)', 100, 1000, 500, 100)}${ctl('t2-q', 'Energia recebida (cal)', 1000, 20000, 5000, 1000)}
        <svg id="t2-svg" viewBox="0 0 320 70" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['t2-c', 'Calor específico'], ['t2-cap', 'Capacidade térmica'], ['t2-dt', 'Variação de temperatura']])}
        <div class="au-recado" id="t2-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Q = m · c · Δθ</h2>
        <p>Calor <b>sensível</b> é o que muda a temperatura. A quantidade depende da massa m, da variação de temperatura Δθ e do <b>calor específico</b> c, que diz quanta energia 1 g do material precisa para subir 1 °C. A água tem c = 1 cal/(g·°C), um dos maiores da natureza; a areia, cerca de 0,2.</p>
        <p><b>Capacidade térmica</b> é o mesmo para o corpo inteiro: <b>C = m · c</b> (em cal/°C). Uma piscina e um copo de água têm o mesmo c, mas capacidades térmicas muito diferentes.</p>
        <p><b>Exemplo 1 (resolvido).</b> Aquecer 200 g de água de 20 °C a 50 °C: Q = 200 × 1 × 30 = <b>6 000 cal</b>. Em joules: 1 cal ≈ 4,2 J, então 25 200 J.</p>
        <p><b>Exemplo 2 (sua vez).</b> Os mesmos 6 000 cal em 200 g de areia (c = 0,2): Δθ = Q/(m·c) = 6 000/40 = … (resposta: 150 °C de variação, cinco vezes mais que a água).</p></section>
      <section class="au-bloco"><h2>Por que o litoral tem clima ameno</h2>
        <p>De dia, a terra esquenta mais depressa que o mar (c menor): o ar sobre a terra sobe e a <b>brisa vem do mar para a terra</b>. À noite, a terra esfria mais depressa e a brisa inverte. Cidades longe do mar têm dias mais quentes e noites mais frias, porque falta a "água reguladora".</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> Q = m·c·Δθ. Calor específico alto (água) = esquenta e esfria devagar.</p></section>
      ${P(perg('Quanto calor é preciso para aquecer 500 g de água de 10 °C a 30 °C?', ['10 000 cal', '500 cal', '20 cal', '15 000 cal'], 0, 'Q = 500 × 1 × 20.') + perg('De dia, na praia, a brisa sopra do mar para a terra porque:', ['a terra esquenta mais rápido, por ter calor específico menor', 'o mar esquenta mais rápido', 'a água tem calor específico menor', 'a areia reflete todo o calor'], 0, 'Terra quente → ar sobe → o ar do mar ocupa o lugar.'))}`,

    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Mudança de estado e calor latente</h1>
      <p class="au-abre">Revisão: calor sensível muda a temperatura (Q = m·c·Δθ). Mas a água fervendo na panela fica parada em 100 °C, por mais que o fogo esteja alto. Para onde vai essa energia?</p></header>
      <section class="cr-sim" aria-label="Curva de aquecimento da água"><h3>Aqueça 100 g de gelo a −20 °C até virar vapor</h3>
        <p class="pista">Antes de mexer: enquanto o gelo derrete, a temperatura sobe ou fica parada?</p>
        ${ctl('t3-q', 'Energia fornecida (mil cal)', 0, 74, 5)}
        <svg id="t3-svg" viewBox="0 0 320 170" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['t3-t', 'Temperatura'], ['t3-f', 'Estado'], ['t3-e', 'Fase da curva']])}
        <div class="au-recado" id="t3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Q = m · L</h2>
        <p>Durante a mudança de estado, a temperatura <b>fica constante</b>: a energia vai para separar as partículas, não para agitá-las mais. Esse é o calor <b>latente</b>: <b>Q = m · L</b>. Para a água: fusão L<sub>F</sub> = 80 cal/g; vaporização L<sub>V</sub> = 540 cal/g. Na volta (solidificar, condensar), a mesma energia é <b>liberada</b>.</p>
        <p><b>Exemplo 1 (resolvido).</b> Derreter 100 g de gelo a 0 °C: Q = 100 × 80 = <b>8 000 cal</b>. Aquecer essa água de 0 a 100 °C: 10 000 cal. Vaporizar tudo: 54 000 cal, muito mais do que todo o resto.</p>
        <p><b>Exemplo 2 (sua vez).</b> Quanto calor o corpo perde quando evaporam 10 g de suor? Q = 10 × 540 = … (resposta: 5 400 cal; é por isso que suar resfria).</p></section>
      <section class="au-bloco"><h2>Pressão e ponto de ebulição</h2>
        <p>A água ferve quando a pressão do vapor dela iguala a pressão em volta. <b>Mais pressão → ferve a uma temperatura maior</b> (panela de pressão: cerca de 120 °C, cozinha mais rápido). <b>Menos pressão → ferve abaixo de 100 °C</b> (montanha, seringa puxada: a água ferve até "fria").</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> na mudança de estado a temperatura para; Q = m·L. Mais pressão, ponto de ebulição mais alto.</p></section>
      ${P(perg('Durante a fusão do gelo a 0 °C, ao receber calor, a temperatura da mistura:', ['fica constante', 'sobe devagar', 'sobe depressa', 'cai'], 0, 'A energia vai para mudar o estado (calor latente).') + perg('A panela de pressão cozinha mais rápido porque:', ['a pressão maior eleva a temperatura de ebulição', 'a pressão maior abaixa a temperatura de ebulição', 'a tampa impede o calor latente', 'o vapor esfria o alimento'], 0, 'A água ferve a cerca de 120 °C lá dentro.'))}`,

    c4: `<header><div class="au-trilha">Aprender · Capítulo 4</div><h1>Trocas de calor e equilíbrio</h1>
      <p class="au-abre">Revisão: Q = m·c·Δθ para mudar a temperatura e Q = m·L para mudar o estado. Agora junte tudo: água quente do aquecedor solar com água fria da caixa. Que temperatura sai no chuveiro?</p></header>
      <section class="cr-sim" aria-label="Misturar água quente e fria"><h3>Misture água quente e fria</h3>
        <p class="pista">Antes de mexer: misturando massas iguais, a temperatura final fica no meio, mais perto da quente ou mais perto da fria?</p>
        ${ctl('t4-mq', 'Água quente (g)', 100, 1000, 300, 50)}${ctl('t4-tq', 'Temperatura da quente (°C)', 40, 90, 70, 5)}
        ${ctl('t4-mf', 'Água fria (g)', 100, 1000, 600, 50)}${ctl('t4-tf', 'Temperatura da fria (°C)', 0, 30, 25, 5)}
        <svg id="t4-svg" viewBox="0 0 320 60" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['t4-t', 'Temperatura final'], ['t4-c', 'Calor cedido pela quente'], ['t4-r', 'Calor recebido pela fria']])}
        <div class="au-recado" id="t4-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>O que um cede, o outro recebe</h2>
        <p>Num sistema isolado (calorímetro ideal, garrafa térmica), a energia se conserva: <b>Q<sub>cedido</sub> = Q<sub>recebido</sub></b>, ou, com sinais, <b>ΣQ = 0</b>. Monte uma equação com Q = m·c·Δθ para cada corpo e resolva para a temperatura final.</p>
        <p><b>Exemplo 1 (resolvido).</b> Aquecedor solar a 70 °C, caixa a 25 °C, banho a 30 °C. A quente cede m<sub>q</sub> × 40; a fria recebe m<sub>f</sub> × 5. Igualando: m<sub>q</sub>/m<sub>f</sub> = 5/40 = <b>0,125</b> (1 parte de quente para 8 de fria).</p>
        <p><b>Exemplo 2 (sua vez).</b> Um metal de 100 g a 100 °C cai em 200 g de água a 20 °C; tudo termina a 25 °C. A água recebeu 200 × 1 × 5 = 1 000 cal; o metal cedeu 100 × c × 75. c = … (resposta: cerca de 0,13 cal/(g·°C)).</p></section>
      <section class="au-bloco"><h2>Quando há gelo no meio</h2>
        <p>Primeiro descubra se o calor disponível derrete todo o gelo. Se a água pode ceder <b>menos</b> do que o gelo precisa para derreter, o equilíbrio fica em <b>0 °C</b> com sobra de gelo. Se pode ceder mais, todo o gelo derrete e a mistura termina acima de 0 °C.</p>
        <p><b>Aquecedores:</b> energia = potência × tempo. Um aquecedor de P watts fornece P·Δt joules; com Q = m·c·Δθ (em joules, c da água = 4 200 J/(kg·°C)) sai o tempo de aquecimento.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> ΣQ = 0. Com gelo, confira antes se ele derrete inteiro.</p></section>
      ${P(perg('Misturando 1 L de água a 80 °C com 1 L a 20 °C (sem perdas), a temperatura final é:', ['50 °C', '100 °C', '60 °C', '40 °C'], 0, 'Massas iguais: média simples.') + perg('100 g de gelo a 0 °C são postos em 100 g de água a 50 °C. A água pode ceder 5 000 cal até 0 °C, e derreter o gelo pede 8 000 cal. O equilíbrio fica:', ['a 0 °C, com parte do gelo ainda sólido', 'a 25 °C, só água', 'a 0 °C, só água', 'abaixo de 0 °C'], 0, 'O calor não basta para derreter tudo: sobram 37,5 g de gelo a 0 °C.'))}`,

    c5: `<header><div class="au-trilha">Aprender · Capítulo 5</div><h1>Propagação do calor e dilatação</h1>
      <p class="au-abre">Revisão: o calor passa do quente para o frio até o equilíbrio. Agora, por que caminho ele passa, como a garrafa térmica atrapalha esse caminho e por que os trilhos do trem têm folgas.</p></header>
      <section class="au-bloco"><h2>Os três caminhos do calor</h2>
        <ul class="au-pegadinhas"><li><b>Condução:</b> de partícula em partícula, sem transportar matéria. Metais conduzem bem; madeira, isopor e ar parado, mal (isolantes). O fluxo é proporcional à condutividade k, à área e à diferença de temperatura, e inversamente proporcional à espessura: φ = k·A·Δθ/e.</li><li><b>Convecção:</b> o fluido quente, menos denso, sobe; o frio desce. Só em líquidos e gases. Por isso o ar-condicionado fica no alto e o aquecedor, embaixo.</li><li><b>Irradiação:</b> ondas eletromagnéticas (infravermelho). É a única que atravessa o vácuo: é assim que o calor do Sol chega. Superfícies escuras absorvem e emitem mais; espelhadas refletem.</li></ul>
        <p><b>Garrafa térmica:</b> vácuo entre as paredes (corta condução e convecção) e paredes espelhadas (cortam a irradiação). <b>Efeito estufa:</b> o vidro (ou o CO₂) deixa a luz visível entrar e segura o infravermelho que sai.</p></section>
      <section class="cr-sim" aria-label="Dilatação de uma barra"><h3>Esquente um trilho</h3>
        <p class="pista">Antes de mexer: um trilho de 100 m de aço, num dia 40 °C mais quente, cresce milímetros ou centímetros?</p>
        ${botoes('dil', [['aco', 'Aço'], ['aluminio', 'Alumínio'], ['vidro', 'Vidro comum']])}
        ${ctl('t5-l', 'Comprimento (m)', 1, 100, 12)}${ctl('t5-dt', 'Aquecimento (°C)', 0, 60, 40, 5)}
        ${trio([['t5-a', 'Coeficiente α'], ['t5-dl', 'Quanto cresce'], ['t5-v', 'Volume cresce']])}
        <div class="au-recado" id="t5-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Dilatação: ΔL = L₀ · α · Δθ</h2>
        <p>Aquecido, quase todo material aumenta de tamanho. Linear: <b>ΔL = L₀·α·Δθ</b>; superficial: β = 2α; volumétrica: <b>ΔV = V₀·γ·Δθ</b>, com γ = 3α. Uma placa com um furo, aquecida, tem o <b>furo maior</b>: tudo dilata como se fosse uma foto ampliada.</p>
        <p><b>Exemplo (resolvido).</b> Trilho de aço de 12 m (α = 1,2 × 10⁻⁵ /°C), aquecido 40 °C: ΔL = 12 × 1,2 × 10⁻⁵ × 40 = 5,76 × 10⁻³ m ≈ <b>5,8 mm</b>. Por isso há juntas de dilatação em trilhos, pontes e calçadas.</p>
        <p><b>A água é diferente:</b> entre 0 °C e 4 °C ela <b>encolhe</b> ao ser aquecida; a 4 °C tem a maior densidade. Por isso lagos congelam só na superfície e a vida continua embaixo, e o gelo boia.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> condução (contato), convecção (fluido que sobe e desce), irradiação (onda, até no vácuo). ΔL = L₀·α·Δθ; o furo também dilata.</p></section>
      ${P(perg('O calor do Sol chega à Terra por:', ['irradiação', 'condução', 'convecção', 'condução e convecção'], 0, 'Entre o Sol e a Terra há vácuo; só a onda eletromagnética atravessa.') + perg('Uma chapa de metal com um furo é aquecida. O furo:', ['aumenta', 'diminui', 'não muda', 'some'], 0, 'A chapa inteira se amplia, inclusive o furo.'))}`
  };

  const CALOR = { agua: [1, 'água'], oleo: [0.5, 'óleo'], areia: [0.2, 'areia'], ferro: [0.11, 'ferro'] };
  const ALFA = { aco: [1.2e-5, 'aço'], aluminio: [2.4e-5, 'alumínio'], vidro: [9e-6, 'vidro comum'] };

  const sims = {
    c1(raiz) {
      const c = $(raiz, 't1-c');
      const des = () => {
        const C = +c.value, F = 1.8 * C + 32, K = C + 273;
        $(raiz, 't1-c-o').textContent = graus(C);
        const x = 20 + (C + 50) / 170 * 280;
        $(raiz, 't1-svg').innerHTML = `<rect x="20" y="30" width="280" height="14" rx="7" fill="var(--superficie-2)"/><rect x="20" y="30" width="${x - 20}" height="14" rx="7" fill="${C < 0 ? COR.azul : C < 40 ? COR.verde : COR.vermelho}"/><circle cx="${x}" cy="37" r="11" fill="${C < 0 ? COR.azul : C < 40 ? COR.verde : COR.vermelho}"/>`
          + [[0, 'gelo'], [100, 'água ferve']].map(([v, t]) => { const xx = 20 + (v + 50) / 170 * 280; return `<line x1="${xx}" y1="22" x2="${xx}" y2="52" stroke="currentColor" opacity=".5"/><text x="${xx}" y="68" font-size="11" text-anchor="middle" fill="currentColor">${t}</text>`; }).join('');
        $(raiz, 't1-f').textContent = br(F, 1).replace('-', '−') + ' °F'; $(raiz, 't1-k').textContent = br(K, 0) + ' K';
        $(raiz, 't1-x').textContent = C <= 0 ? 'gelo' : C >= 100 ? 'vapor' : C >= 37.5 ? (C <= 42 ? 'febre' : 'quente') : 'líquido';
        $(raiz, 't1-recado').textContent = C === -40 ? 'Aqui: −40 °C = −40 °F. É o único ponto em que as duas escalas coincidem.' : `C/5 = (F − 32)/9 → ${br(C, 0)}/5 = (${br(F, 1)} − 32)/9. Procure a temperatura em que Celsius e Fahrenheit marcam o mesmo número.`;
      };
      c.addEventListener('input', des); des();
    },
    c2(raiz) {
      let mat = 'agua';
      const m = $(raiz, 't2-m'), q = $(raiz, 't2-q');
      const des = () => {
        const M = +m.value, Q = +q.value, [cc, nome] = CALOR[mat], dt = Q / (M * cc);
        $(raiz, 't2-m-o').textContent = M + ' g'; $(raiz, 't2-q-o').textContent = br(Q, 0) + ' cal';
        const larg = Math.min(280, dt * 4);
        $(raiz, 't2-svg').innerHTML = `<rect x="20" y="25" width="280" height="18" rx="9" fill="var(--superficie-2)"/><rect x="20" y="25" width="${Math.max(4, larg)}" height="18" rx="9" fill="${dt > 60 ? COR.vermelho : COR.amarelo}"/><text x="20" y="62" font-size="11" fill="currentColor">${dt > 70 ? 'passou do que a barra mostra' : 'cada traço de 4 px = 1 °C'}</text>`;
        $(raiz, 't2-c').textContent = br(cc, 2) + ' cal/g°C'; $(raiz, 't2-cap').textContent = br(M * cc, 0) + ' cal/°C'; $(raiz, 't2-dt').textContent = '+' + br(dt, 1) + ' °C';
        $(raiz, 't2-recado').textContent = `Δθ = Q/(m·c) = ${br(Q, 0)}/(${M} × ${br(cc, 2)}) = ${br(dt, 1)} °C. ` + (mat === 'agua' ? 'A água tem o maior calor específico daqui: é a que menos esquenta. Troque para areia ou ferro.' : `${nome[0].toUpperCase() + nome.slice(1)} esquenta ${br(1 / cc, 1)} vezes mais que a mesma massa de água com a mesma energia.`);
        escolher(raiz, 'mat', mat);
      };
      raiz.querySelectorAll('[data-mat]').forEach(b => b.addEventListener('click', () => { mat = b.dataset.mat; des(); }));
      [m, q].forEach(e => e.addEventListener('input', des)); des();
    },
    c3(raiz) {
      const q = $(raiz, 't3-q');
      const FASES = [[1000, -20, 0, 'gelo esquentando', 'sólido'], [8000, 0, 0, 'fusão (calor latente)', 'sólido + líquido'], [10000, 0, 100, 'água esquentando', 'líquido'], [54000, 100, 100, 'vaporização (calor latente)', 'líquido + vapor']];
      const TOTAL = 73000, X = qq => 30 + qq / TOTAL * 280, Y = t => 140 - (t + 20) / 120 * 120;
      const des = () => {
        const Q = Math.min(TOTAL, +q.value * 1000); $(raiz, 't3-q-o').textContent = br(Q / 1000, 0) + ' mil cal';
        let soma = 0, T = -20, fase = FASES[0];
        const pts = [`${X(0)},${Y(-20)}`];
        for (const f of FASES) { pts.push(`${X(soma + f[0])},${Y(f[2])}`); if (Q >= soma) { fase = f; T = f[1] + (f[2] - f[1]) * Math.min(1, (Q - soma) / f[0]); } soma += f[0]; }
        if (Q >= TOTAL) fase = [0, 100, 100, 'tudo virou vapor', 'vapor'];
        $(raiz, 't3-svg').innerHTML = `<line x1="30" y1="140" x2="310" y2="140" stroke="currentColor" opacity=".5"/><line x1="30" y1="10" x2="30" y2="140" stroke="currentColor" opacity=".5"/>`
          + [[0, '0 °C'], [100, '100 °C']].map(([t, r]) => `<text x="26" y="${Y(t) + 4}" font-size="10" text-anchor="end" fill="currentColor">${r}</text>`).join('')
          + `<polyline points="${pts.join(' ')}" fill="none" stroke="${COR.cinza}" stroke-width="2" stroke-dasharray="4 3"/><circle cx="${X(Q)}" cy="${Y(T)}" r="6" fill="${COR.vermelho}"/><text x="170" y="160" font-size="10" text-anchor="middle" fill="currentColor">energia fornecida →</text>`;
        $(raiz, 't3-t').textContent = graus(T); $(raiz, 't3-f').textContent = fase[4]; $(raiz, 't3-e').textContent = fase[3];
        $(raiz, 't3-recado').textContent = fase[1] === fase[2] && Q < TOTAL ? `Patamar: a energia entra e a temperatura fica em ${graus(T)}. Ela está mudando o estado (Q = m·L).` : Q >= TOTAL ? 'Fim: 73 mil cal, e 54 mil só para vaporizar. Vaporizar custa muito mais que esquentar.' : `A temperatura sobe: calor sensível (Q = m·c·Δθ).`;
      };
      q.addEventListener('input', des); des();
    },
    c4(raiz) {
      const ids = ['t4-mq', 't4-tq', 't4-mf', 't4-tf'].map(i => $(raiz, i));
      const des = () => {
        const [mq, tq, mf, tf] = ids.map(e => +e.value);
        $(raiz, 't4-mq-o').textContent = mq + ' g'; $(raiz, 't4-tq-o').textContent = tq + ' °C'; $(raiz, 't4-mf-o').textContent = mf + ' g'; $(raiz, 't4-tf-o').textContent = tf + ' °C';
        const T = (mq * tq + mf * tf) / (mq + mf), ced = mq * (tq - T);
        const x = v => 20 + v / 90 * 280;
        $(raiz, 't4-svg').innerHTML = `<rect x="20" y="22" width="280" height="10" rx="5" fill="var(--superficie-2)"/><circle cx="${x(tf)}" cy="27" r="8" fill="${COR.azul}"/><circle cx="${x(tq)}" cy="27" r="8" fill="${COR.vermelho}"/><circle cx="${x(T)}" cy="27" r="9" fill="${COR.verde}"/><text x="${x(T)}" y="52" font-size="11" text-anchor="middle" fill="currentColor">${br(T, 1)} °C</text>`;
        $(raiz, 't4-t').textContent = br(T, 1) + ' °C'; $(raiz, 't4-c').textContent = br(ced, 0) + ' cal'; $(raiz, 't4-r').textContent = br(ced, 0) + ' cal';
        $(raiz, 't4-recado').textContent = `ΣQ = 0: ${mq} × (${tq} − T) = ${mf} × (T − ${tf}) → T = ${br(T, 1)} °C. A temperatura final fica mais perto da água que tem mais massa.`;
      };
      ids.forEach(e => e.addEventListener('input', des)); des();
    },
    c5(raiz) {
      let mat = 'aco';
      const l = $(raiz, 't5-l'), dt = $(raiz, 't5-dt');
      const des = () => {
        const L = +l.value, D = +dt.value, [a, nome] = ALFA[mat], dl = L * a * D;
        $(raiz, 't5-l-o').textContent = L + ' m'; $(raiz, 't5-dt-o').textContent = '+' + D + ' °C';
        $(raiz, 't5-a').textContent = br(a * 1e5, 1) + ' × 10⁻⁵'; $(raiz, 't5-dl').textContent = br(dl * 1000, 1) + ' mm'; $(raiz, 't5-v').textContent = '+' + br(3 * a * D * 100, 2) + '%';
        $(raiz, 't5-recado').textContent = `ΔL = L₀·α·Δθ = ${L} × ${br(a * 1e5, 1)} × 10⁻⁵ × ${D} = ${br(dl * 1000, 1)} mm de ${nome}. Pouco por metro, mas em 100 m de trilho ou de ponte vira centímetros: daí as juntas de dilatação.`;
        escolher(raiz, 'dil', mat);
      };
      raiz.querySelectorAll('[data-dil]').forEach(b => b.addEventListener('click', () => { mat = b.dataset.dil; des(); }));
      [l, dt].forEach(e => e.addEventListener('input', des)); des();
    }
  };

  const basico = [
    { t: '25 °C correspondem a:', a: ['298 K', '248 K', '77 K', '25 K'], c: 0, r: ['K = C + 273.', '<b>298 K</b>.'] },
    { t: '100 °C correspondem a:', a: ['212 °F', '180 °F', '132 °F', '373 °F'], c: 0, r: ['F = 1,8 × 100 + 32.', '<b>212 °F</b>.'] },
    { t: 'Quanto calor é preciso para aquecer 200 g de água de 20 °C a 50 °C?', a: ['6 000 cal', '200 cal', '10 000 cal', '4 000 cal'], c: 0, r: ['Q = m·c·Δθ = 200 × 1 × 30.', '<b>6 000 cal</b>.'] },
    { t: 'A capacidade térmica de 500 g de água é:', a: ['500 cal/°C', '1 cal/°C', '0,5 cal/°C', '50 cal/°C'], c: 0, r: ['C = m·c = 500 × 1.', '<b>500 cal/°C</b>.'] },
    { t: 'Quanto calor derrete 100 g de gelo a 0 °C? (L<sub>F</sub> = 80 cal/g)', a: ['8 000 cal', '80 cal', '100 cal', '800 cal'], c: 0, r: ['Q = m·L = 100 × 80.', '<b>8 000 cal</b>.'] },
    { t: 'Quanto calor vaporiza 10 g de água a 100 °C? (L<sub>V</sub> = 540 cal/g)', a: ['5 400 cal', '540 cal', '1 000 cal', '54 cal'], c: 0, r: ['Q = 10 × 540.', '<b>5 400 cal</b>.'] },
    { t: 'Misturam-se 100 g de água a 80 °C com 100 g de água a 20 °C. A temperatura final é:', a: ['50 °C', '100 °C', '60 °C', '30 °C'], c: 0, r: ['Massas iguais da mesma substância: média.', '<b>50 °C</b>.'] },
    { t: 'Uma barra de aço de 2 m (α = 1,2 × 10⁻⁵ /°C) é aquecida 50 °C. Ela aumenta:', a: ['1,2 mm', '12 mm', '0,12 mm', '1,2 cm'], c: 0, r: ['ΔL = 2 × 1,2 × 10⁻⁵ × 50 = 1,2 × 10⁻³ m.', '<b>1,2 mm</b>.'] },
    { t: 'No vácuo, o calor só se propaga por:', a: ['irradiação', 'condução', 'convecção', 'nenhum processo'], c: 0, r: ['Condução e convecção precisam de matéria.', '<b>Irradiação</b> (ondas eletromagnéticas).'] },
    { t: 'O ar-condicionado é instalado no alto da parede porque:', a: ['o ar frio, mais denso, desce e espalha o frio pela sala', 'o ar frio sobe', 'o calor vem do chão', 'assim ele gasta menos por irradiação'], c: 0, r: ['Convecção: frio desce, quente sobe.', 'No alto, o ar frio <b>desce</b> e cria a circulação.'] },
    { t: 'Sabendo que 1 cal ≈ 4,2 J, 1 000 cal correspondem a:', a: ['4 200 J', '238 J', '420 J', '42 J'], c: 0, r: ['1 000 × 4,2.', '<b>4 200 J</b>.'] },
    { t: 'Dois corpos atingem o equilíbrio térmico quando passam a ter:', a: ['a mesma temperatura', 'a mesma massa', 'o mesmo calor específico', 'a mesma quantidade de calor'], c: 0, r: ['No equilíbrio não há mais troca de calor.', '<b>Mesma temperatura</b>.'], armadilha: 'Dizer "mesma quantidade de calor": corpo não guarda calor.' }
  ];
  const enem = [
    { t: 'De dia, a areia da praia fica muito mais quente que a água do mar, mesmo recebendo o mesmo sol. Isso ocorre porque a areia tem:', a: ['calor específico menor que o da água', 'calor específico maior que o da água', 'condutividade térmica maior', 'densidade menor', 'temperatura de fusão maior'], c: 0, r: ['Mesma energia e c menor → Δθ maior (Δθ = Q/m·c).', 'A areia tem <b>calor específico menor</b>.'] },
    { t: 'Em cidades no alto de montanhas, a água ferve abaixo de 100 °C e o feijão demora mais para cozinhar. A panela de pressão resolve porque:', a: ['aumenta a pressão e, com ela, a temperatura de ebulição', 'diminui a pressão e a temperatura de ebulição', 'aumenta o calor latente de vaporização', 'evita que a água chegue a ferver', 'concentra o calor por irradiação'], c: 0, r: ['Ponto de ebulição sobe com a pressão.', 'Dentro da panela a água ferve a cerca de <b>120 °C</b>.'] },
    { t: 'A garrafa térmica tem parede dupla com vácuo entre as paredes, e as faces internas espelhadas. O vácuo e o espelhamento dificultam, respectivamente:', a: ['condução e convecção; irradiação', 'irradiação; condução', 'convecção; condução', 'condução; convecção e irradiação', 'irradiação; convecção'], c: 0, r: ['Sem matéria, não há condução nem convecção.', 'O espelho reflete o infravermelho: corta a <b>irradiação</b>.'] },
    { t: 'Um aquecedor elétrico de 2 000 W, sem perdas, aquece 10 L de água de 20 °C a 60 °C. Considere c = 4 200 J/(kg·°C). O tempo gasto é de aproximadamente:', a: ['14 min', '3 min', '140 min', '1,4 min', '30 min'], c: 0, r: ['Q = 10 × 4 200 × 40 = 1 680 000 J.', 't = Q/P = 1 680 000/2 000 = 840 s = <b>14 min</b>.'], armadilha: 'Esquecer de passar os segundos para minutos.' },
    { t: 'Um copo de vidro grosso pode trincar quando se derrama água fervente dentro dele. Isso acontece porque:', a: ['a parte interna dilata antes da externa, já que o vidro conduz mal o calor', 'o vidro encolhe com o calor', 'a água fervente congela o vidro por fora', 'o vidro conduz o calor muito bem', 'a pressão da água quebra o copo'], c: 0, r: ['Vidro é mau condutor: a face de dentro esquenta e dilata antes da de fora.', 'A <b>dilatação desigual</b> gera tensão e trinca.'] },
    { t: 'Em lagos de regiões frias, a água congela na superfície, mas continua líquida no fundo, a cerca de 4 °C. Isso se deve ao fato de que:', a: ['a água tem densidade máxima a 4 °C, e o gelo é menos denso que a água', 'o gelo é mais denso que a água', 'o fundo recebe calor do Sol por condução', 'a água a 0 °C afunda', 'o gelo conduz bem o calor'], c: 0, r: ['Água a 4 °C é a mais densa e fica no fundo.', 'O gelo, <b>menos denso</b>, boia e isola o resto do lago.'] },
    { t: 'Para um banho a 40 °C, misturam-se 3 L de água a 70 °C com água fria a 20 °C. São necessários de água fria:', a: ['4,5 L', '3 L', '1,5 L', '6 L', '2 L'], c: 0, r: ['3 × (70 − 40) = m × (40 − 20) → 90 = 20m.', 'm = <b>4,5 L</b>.'] },
    { t: 'O suor ajuda a regular a temperatura do corpo porque:', a: ['ao evaporar, absorve calor latente da pele', 'a água tem calor específico pequeno', 'o suor é um isolante térmico', 'ao evaporar, libera calor para a pele', 'impede a convecção do ar'], c: 0, r: ['Vaporizar exige calor latente (540 cal/g).', 'Esse calor sai da <b>pele</b>, que esfria.'] },
    { t: 'O efeito estufa acontece porque o vidro (ou certos gases da atmosfera):', a: ['deixa passar a luz visível e retém grande parte do infravermelho emitido de dentro', 'bloqueia a luz visível e deixa passar o infravermelho', 'aumenta a condução do calor', 'produz calor por si mesmo', 'impede a convecção do ar externo'], c: 0, r: ['A luz entra, aquece o interior, e o interior emite infravermelho.', 'O infravermelho fica <b>preso</b>.'] },
    { t: 'Um turista nos Estados Unidos lê no termômetro da filha 104 °F. Em Celsius, a temperatura é de:', a: ['40 °C', '72 °C', '58 °C', '37 °C', '104 °C'], c: 0, r: ['C/5 = (104 − 32)/9 = 8.', 'C = <b>40 °C</b> (febre alta).'], armadilha: 'Só subtrair 32 (72 °C).' },
    { t: 'Os trilhos de aço de uma ferrovia têm 12 m e são instalados a 10 °C. No verão, chegam a 50 °C. A folga mínima entre dois trilhos deve ser de cerca de (α = 1,2 × 10⁻⁵ /°C):', a: ['5,8 mm', '0,58 mm', '58 mm', '1,2 mm', '12 mm'], c: 0, r: ['ΔL = 12 × 1,2 × 10⁻⁵ × 40 = 5,76 × 10⁻³ m.', '≈ <b>5,8 mm</b>.'] },
    { t: 'Um ventilador dá sensação de frescor num dia quente, embora não diminua a temperatura do ar. Isso ocorre porque ele:', a: ['acelera a evaporação do suor e a troca de calor da pele com o ar', 'resfria o ar por irradiação', 'diminui a temperatura do ar por condução', 'produz ar frio', 'aumenta a umidade da pele'], c: 0, r: ['O ar em movimento leva o vapor e o ar aquecido junto à pele.', 'Mais <b>evaporação</b> e mais convecção: a pele perde calor mais rápido.'] }
  ];
  const dificil = [
    { t: 'Num calorímetro ideal, 100 g de um metal a 100 °C são colocados em 200 g de água a 20 °C. O equilíbrio ocorre a 25 °C. O calor específico do metal é de aproximadamente:', a: ['0,13 cal/(g·°C)', '0,5 cal/(g·°C)', '1 cal/(g·°C)', '0,07 cal/(g·°C)', '0,25 cal/(g·°C)'], c: 0, r: ['Água recebe 200 × 1 × 5 = 1 000 cal.', 'Metal cede 100 × c × 75 = 7 500c = 1 000 → c ≈ <b>0,13</b>.'] },
    { t: '50 g de gelo a 0 °C são colocados em 200 g de água a 40 °C, num recipiente isolado. A temperatura final é:', a: ['16 °C', '0 °C', '20 °C', '32 °C', '8 °C'], c: 0, r: ['Derreter o gelo: 4 000 cal; a água pode ceder até 8 000. Todo o gelo derrete.', '200 × (40 − T) = 4 000 + 50 × T → 8 000 − 200T = 4 000 + 50T → T = <b>16 °C</b>.'], armadilha: 'Esquecer que a água do gelo derretido também precisa esquentar.' },
    { t: '100 g de gelo a 0 °C são colocados em 100 g de água a 50 °C, num recipiente isolado. No equilíbrio, há:', a: ['37,5 g de gelo a 0 °C', 'só água a 25 °C', 'só água a 0 °C', '62,5 g de gelo a 0 °C', 'só água a 10 °C'], c: 0, r: ['A água cede no máximo 5 000 cal ao chegar a 0 °C; derreter tudo pediria 8 000.', 'Derretem 5 000/80 = 62,5 g; sobram <b>37,5 g de gelo</b> a 0 °C.'] },
    { t: 'Uma escala X marca 10 °X no gelo fundente e 210 °X na água fervente. A temperatura de 40 °C corresponde a:', a: ['90 °X', '80 °X', '50 °X', '100 °X', '60 °X'], c: 0, r: ['40 °C é 40% do caminho entre os pontos fixos.', '10 + 0,4 × 200 = <b>90 °X</b>.'] },
    { t: 'Um anel de metal está justo num pino do mesmo metal. Para soltá-lo, o mais eficiente é:', a: ['aquecer o anel, porque o furo dele aumenta', 'resfriar o anel, porque o furo aumenta', 'aquecer o anel e o pino igualmente', 'aquecer só o pino', 'resfriar os dois igualmente'], c: 0, r: ['Aquecido, o anel dilata como uma foto ampliada: o furo cresce.', '<b>Aquecer só o anel</b> folga o encaixe.'], armadilha: 'Achar que o furo "fecha" ao aquecer.' },
    { t: 'Um forno de micro-ondas de 800 W aproveita só 50% da energia para aquecer 200 g de água de 20 °C a 70 °C (c = 4,2 J/(g·°C)). O tempo necessário é de cerca de:', a: ['105 s', '52 s', '210 s', '42 s', '800 s'], c: 0, r: ['Q = 200 × 4,2 × 50 = 42 000 J. Potência útil: 400 W.', 't = 42 000/400 = <b>105 s</b>.'] },
    { t: 'Um tanque com 50 L de gasolina (γ = 1 × 10⁻³ /°C) é abastecido de manhã e esquenta 20 °C ao longo do dia. Desprezando a dilatação do tanque, o volume que transbordaria é:', a: ['1 L', '0,1 L', '10 L', '0,5 L', '2 L'], c: 0, r: ['ΔV = V₀·γ·Δθ = 50 × 10⁻³ × 20.', '<b>1 L</b>.'] },
    { t: 'O fluxo de calor por condução numa parede é φ = k·A·Δθ/e. Se a área da parede e a espessura forem dobradas, mantidos o material e as temperaturas, o fluxo:', a: ['não muda', 'dobra', 'cai pela metade', 'quadruplica', 'cai a um quarto'], c: 0, r: ['A × 2 no numerador e e × 2 no denominador.', 'Os efeitos se cancelam: <b>não muda</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2013 · Questão 89', 'Aquecedores solares usados em residências têm o objetivo de elevar a temperatura da água até 70 °C. No entanto, a temperatura ideal da água para um banho é de 30 °C. Por isso, deve-se misturar a água aquecida com a água à temperatura ambiente de um outro reservatório, que se encontra a 25 °C.\n\nQual a razão entre a massa de água quente e a massa de água fria na mistura para um banho à temperatura ideal?',
      ['0,111.', '0,125.', '0,357.', '0,428.', '0,833.'], 1,
      ['Calor cedido pela quente = calor recebido pela fria: m<sub>q</sub> × (70 − 30) = m<sub>f</sub> × (30 − 25).', 'm<sub>q</sub>/m<sub>f</sub> = 5/40 = <b>0,125</b>. Resposta: B.'], 'Inverter a razão (8) ou usar 70 − 25 em vez de 70 − 30.'),
    cursoMM.real('ENEM 2016 · Questão 84', 'Num experimento, um professor deixa duas bandejas de mesma massa, uma de plástico e outra de alumínio, sobre a mesa do laboratório. Após algumas horas, ele pede aos alunos que avaliem a temperatura das duas bandejas, usando para isso o tato. Seus alunos afirmam, categoricamente, que a bandeja de alumínio encontra-se numa temperatura mais baixa. Intrigado, ele propõe uma segunda atividade, em que coloca um cubo de gelo sobre cada uma das bandejas, que estão em equilíbrio térmico com o ambiente, e os questiona em qual delas a taxa de derretimento do gelo será maior.\n\nO aluno que responder corretamente ao questionamento do professor dirá que o derretimento ocorrerá',
      ['Mais rapidamente na bandeja de alumínio, pois ela tem uma maior condutividade térmica que a de plástico.', 'Mais rapidamente na bandeja de plástico, pois ela tem inicialmente uma temperatura mais alta que a de alumínio.', 'Mais rapidamente na bandeja de plástico, pois ela tem uma maior capacidade térmica que a de alumínio.', 'Mais rapidamente na bandeja de alumínio, pois ela tem um calor específico menor que a de plástico.', 'Com a mesma rapidez nas duas bandejas, pois apresentarão a mesma variação de temperatura.'], 0,
      ['As duas bandejas estão na mesma temperatura (equilíbrio com o ambiente). O alumínio só "parece" mais frio porque tira calor da mão mais depressa.', 'Pelo mesmo motivo, ele leva calor ao gelo mais depressa: <b>maior condutividade térmica</b>. Resposta: A.'], 'Acreditar no tato (B): a sensação mede a rapidez da troca, não a temperatura.'),
    cursoMM.real('ENEM 2019 · Questão 102', 'O objetivo de recipientes isolantes térmicos é minimizar as trocas de calor com o ambiente externo. Essa troca de calor é proporcional à condutividade térmica k e à área interna das faces do recipiente, bem como à diferença de temperatura entre o ambiente externo e o interior do recipiente, além de ser inversamente proporcional à espessura das faces.\n\nA fim de avaliar a qualidade de dois recipientes A (40 cm x 40 cm x 40 cm) e B (60 cm x 40 cm x 40 cm) de faces de mesma espessura, uma estudante compara suas condutividades térmicas kA e kB. Para isso suspende, dentro de cada recipiente, blocos idênticos de gelo a 0°C, de modo que suas superfícies estejam em contato apenas com o ar. Após um intervalo de tempo, ela abre os recipientes enquanto ambos ainda contêm um pouco de gelo e verifica que a massa de gelo que se fundiu no recipiente B foi o dobro da que se fundiu no recipiente A.\n\nA razão kA/kB é mais próxima de',
      ['0,50.', '0,67.', '0,75.', '1,33.', '2,00.'], 1,
      ['Áreas internas: A tem 6 faces de 40 × 40 = 9 600 cm². B tem 2 faces de 40 × 40 e 4 de 60 × 40: 3 200 + 9 600 = 12 800 cm².', 'O gelo derretido é proporcional ao calor que entrou: k × área. Como B derreteu o dobro: k<sub>B</sub> × 12 800 = 2 × k<sub>A</sub> × 9 600.', 'k<sub>A</sub>/k<sub>B</sub> = 12 800/19 200 ≈ <b>0,67</b>. Resposta: B.'], 'Usar só a razão dos volumes ou das maiores faces.'),
    cursoMM.real('ENEM 2023 · Questão 122', 'Em uma indústria alimentícia, para produção de doce de leite, utiliza-se um tacho de parede oca com uma entrada para vapor de água a 120 °C e uma saída para água líquida em equilíbrio com o vapor a 100 °C. Ao passar pela parte oca do tacho, o vapor de água transforma-se em líquido, liberando energia. A parede transfere essa energia para o interior do tacho, resultando na evaporação de água e consequente concentração do produto.\n\nNo processo de concentração do produto, é utilizada energia proveniente',
      ['Somente do calor latente de vaporização.', 'Somente do calor latente de condensação.', 'Do calor sensível e do calor latente de vaporização.', 'Do calor sensível e do calor latente de condensação.', 'Do calor latente de condensação e do calor latente de vaporização.'], 3,
      ['O vapor entra a 120 °C e esfria até 100 °C: libera calor <b>sensível</b>.', 'A 100 °C, ele vira líquido: libera calor <b>latente de condensação</b>. Resposta: D.'], 'Escolher a vaporização: ela acontece no doce, que recebe a energia, e não no vapor, que a fornece.'),
    cursoMM.real('ENEM 2009 · Questão 38', 'Durante uma ação de fiscalização em postos de combustíveis, foi encontrado um mecanismo inusitado para enganar o consumidor. Durante o inverno, o responsável por um posto de combustível compra álcool por R$ 0,50/litro, a uma temperatura de 5 °C. Para revender o líquido aos motoristas, instalou um mecanismo na bomba de combustível para aquecê-lo, para que atinja a temperatura de 35 °C, sendo o litro de álcool revendido a R$ 1,60. Diariamente o posto compra 20 mil litros de álcool a 5 ºC e os revende.\n\nCom relação à situação hipotética descrita no texto e dado que o coeficiente de dilatação volumétrica do álcool é de 1×10⁻³ ºC⁻¹, desprezando-se o custo da energia gasta no aquecimento do combustível, o ganho financeiro que o dono do posto teria obtido devido ao aquecimento do álcool após uma semana de vendas estaria entre',
      ['R$ 500,00 e R$ 1.000,00.', 'R$ 1.050,00 e R$ 1.250,00.', 'R$ 4.000,00 e R$ 5.000,00.', 'R$ 6.000,00 e R$ 6.900,00.', 'R$ 7.000,00 e R$ 7.950,00.'], 3,
      ['ΔV por dia = 20 000 × 10⁻³ × 30 = 600 L a mais.', 'Vendidos a R$ 1,60: R$ 960 por dia; em 7 dias, <b>R$ 6 720</b>. Resposta: D.'], 'Usar o preço de compra (R$ 0,50) ou esquecer de multiplicar por 7 dias.'),
    cursoMM.real('ENEM 2010 · Questão 58', 'Sob pressão normal (ao nível do mar), a água entra em ebulição à temperatura de 100 °C. Tendo por base essa afirmação, um garoto residente em uma cidade litorânea fez a seguinte experiência:\n\n– Colocou uma caneca metálica contendo água no fogareiro do fogão de sua casa.\n– Quando a água começou a ferver, encostou, cuidadosamente, a extremidade mais estreita de uma seringa de injeção, desprovida de agulha, na superfície do líquido e, erguendo o êmbolo da seringa, aspirou certa quantidade de água para seu interior, tampando-a em seguida.\n– Verificando após alguns instantes que a água da seringa havia parado de ferver, ele ergueu o êmbolo da seringa, constatando, intrigado, que a água voltou a ferver após um pequeno deslocamento do êmbolo.\n\nConsiderando o procedimento anterior, a água volta a ferver porque esse deslocamento',
      ['Permite a entrada de calor do ambiente externo para o interior da seringa.', 'Provoca, por atrito, um aquecimento da água contida na seringa.', 'Produz um aumento de volume que aumenta o ponto de ebulição da água.', 'Proporciona uma queda de pressão no interior da seringa que diminui o ponto de ebulição da água.', 'Possibilita uma diminuição da densidade da água que facilita sua ebulição.'], 3,
      ['Ao puxar o êmbolo com a seringa tampada, o volume aumenta e a <b>pressão cai</b>.', 'Com menos pressão, a água ferve abaixo de 100 °C: a água morna da seringa volta a ferver. Resposta: D.'])
  ];

  cursoMM.definir('calorimetria', {
    rotulo: 'Física · Módulo 5 · Curso completo', titulo: 'Calorimetria e trocas de calor', icone: '🌡️',
    abre: 'Temperatura e escalas, calor sensível e calor específico, mudanças de estado e calor latente, trocas de calor e equilíbrio, propagação do calor e dilatação.',
    caps: [['c1', '🌡️', 'Temperatura, calor e escalas', 14], ['c2', '🏖️', 'Calor sensível', 15], ['c3', '🧊', 'Mudança de estado e calor latente', 15], ['c4', '🚿', 'Trocas de calor e equilíbrio', 16], ['c5', '🛤️', 'Propagação do calor e dilatação', 16]],
    paginas, sims, basico, enem, dificil, reais,
    final: [basico[1], basico[6], enem[0], enem[3], enem[6], dificil[1], dificil[2], dificil[4], reais[1], reais[3]],
    revisao: { centro: 'CALOR', mapa: [['Temperatura', 'agitação das partículas'], ['Calor', 'energia que passa do quente ao frio'], ['Q = m·c·Δθ', 'muda a temperatura'], ['Q = m·L', 'muda o estado, T parada'], ['ΣQ = 0', 'equilíbrio térmico'], ['Propagação', 'condução, convecção, irradiação'], ['ΔL = L₀·α·Δθ', 'dilatação']],
      resumo: [['Escalas', 'C/5 = (F − 32)/9 = (K − 273)/5'], ['Variação', 'ΔC = ΔK; ΔF = 1,8·ΔC'], ['Água', 'c = 1 cal/g°C; L<sub>F</sub> = 80; L<sub>V</sub> = 540 cal/g'], ['Mistura sem gelo', 'cedido = recebido'], ['Com gelo', 'confira antes se derrete tudo'], ['Mais pressão', 'ferve a mais de 100 °C'], ['Vácuo', 'só passa irradiação'], ['Furo na chapa', 'aumenta ao aquecer'], ['Água entre 0 e 4 °C', 'encolhe ao aquecer']],
      armadilhas: ['Confundir temperatura com calor (ou com a sensação do tato).', 'Esquecer que a água do gelo derretido também esquenta.', 'Achar que a temperatura sobe durante a mudança de estado.', 'Usar Δθ errado: final menos inicial para cada corpo.', 'Achar que o furo de uma chapa diminui ao aquecer.', 'Esquecer de converter cal e J, ou segundos e minutos.'] }
  });
})();
