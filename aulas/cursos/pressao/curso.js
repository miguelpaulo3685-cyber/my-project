(() => {
  const { COR, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const botoes = (nome, lista) => `<div class="au-atalhos" role="group" aria-label="${nome}">${lista.map(([v, t]) => `<button type="button" data-${nome}="${v}">${t}</button>`).join('')}</div>`;
  const trio = (ids) => `<div class="cr-trio">${ids.map(([id, rot]) => `<div><small>${rot}</small><span class="cr-num" id="${id}"></span></div>`).join('')}</div>`;
  const escolher = (raiz, nome, valor) => raiz.querySelectorAll(`[data-${nome}]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[nome] === String(valor))));
  const pa = p => p >= 1e6 ? br(p / 1e6, 1) + ' MPa' : p >= 1e3 ? br(p / 1e3, 1) + ' kPa' : br(p, 0) + ' Pa';

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Densidade e pressão</h1>
      <p class="au-abre">Uma pessoa de salto fino afunda na grama; com tênis, não. O peso é o mesmo: muda a área. Antes de falar de líquidos, duas ideias: densidade e pressão.</p></header>
      <section class="au-bloco"><h2>Densidade: d = m / V</h2>
        <p>Densidade é quanta massa cabe em cada unidade de volume. Água: <b>1 g/cm³ = 1 kg/L = 1 000 kg/m³</b>. Óleo: cerca de 0,9; gelo: 0,92; ferro: 7,9; mercúrio: 13,6.</p>
        <p><b>Exemplo 1 (resolvido).</b> Uma peça de 600 g ocupa 200 cm³: d = 600/200 = <b>3 g/cm³</b>.</p></section>
      <section class="au-bloco"><h2>Pressão: p = F / A</h2>
        <p>Pressão é força dividida pela área em que ela se espalha, em pascal (Pa = N/m²). A mesma força numa área pequena dá pressão grande: faca afiada, prego, salto agulha, injeção. Numa área grande, pressão pequena: raquete de neve, pneu largo de trator, cama de pregos.</p>
        <p><b>Exemplo 2 (sua vez).</b> Uma pessoa de 600 N apoia-se num salto de 1 cm² (10⁻⁴ m²). p = 600 / 10⁻⁴ = … (resposta: 6 × 10⁶ Pa, mais que a pata de um elefante).</p></section>
      <section class="cr-sim" aria-label="Pressão no chão"><h3>A mesma pessoa, apoios diferentes</h3>
        <p class="pista">Antes de mexer: trocar o tênis pelo salto muda o peso ou a pressão?</p>
        ${botoes('apoio', [['salto', 'Salto fino'], ['tenis', 'Tênis'], ['esqui', 'Esqui']])}
        ${ctl('h1-m', 'Massa da pessoa (kg)', 30, 100, 60, 5)}
        ${trio([['h1-f', 'Peso'], ['h1-a', 'Área de apoio'], ['h1-p', 'Pressão no chão']])}
        <div class="au-recado" id="h1-recado" aria-live="polite"></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> d = m/V (água = 1 g/cm³). p = F/A: menos área, mais pressão.</p></section>
      ${P(perg('1 g/cm³ equivale a:', ['1 000 kg/m³', '1 kg/m³', '100 kg/m³', '0,001 kg/m³'], 0, '1 g/cm³ = 1 kg/L = 1 000 kg/m³.') + perg('Uma faca afiada corta melhor que uma cega porque:', ['a área é menor, então a pressão é maior com a mesma força', 'a força é maior', 'a área é maior', 'o peso da faca aumenta'], 0, 'p = F/A.'))}`,

    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Pressão nos líquidos (Stevin)</h1>
      <p class="au-abre">Revisão: p = F/A e água tem densidade 1 000 kg/m³. Mergulhando fundo, o ouvido dói. Por quê? Porque há uma coluna de água cada vez mais alta pesando sobre você.</p></header>
      <section class="au-bloco"><h2>p = p₀ + d · g · h</h2>
        <p>A pressão num ponto do líquido é a pressão da superfície (p₀, normalmente a atmosférica) mais o peso da coluna de líquido acima, por unidade de área: <b>d · g · h</b>. Ela depende só da <b>profundidade</b> e da densidade, não da forma do recipiente nem da quantidade de líquido.</p>
        <p>Na água: d·g = 1 000 × 10 = 10 000 Pa por metro. A cada <b>10 m</b> de profundidade, a pressão aumenta cerca de <b>1 atm</b> (10⁵ Pa).</p>
        <p><b>Exemplo 1 (resolvido).</b> Mergulhador a 20 m: p<sub>água</sub> = 1 000 × 10 × 20 = 2 × 10⁵ Pa (2 atm). Total: 1 atm do ar + 2 atm = <b>3 atm</b>.</p>
        <p><b>Exemplo 2 (sua vez).</b> Uma caixa d'água está 5 m acima da torneira. A pressão a mais na torneira é 1 000 × 10 × 5 = … (resposta: 5 × 10⁴ Pa, meia atmosfera).</p></section>
      <section class="cr-sim" aria-label="Pressão com a profundidade"><h3>Desça no líquido</h3>
        <p class="pista">Antes de mexer: a 10 m de profundidade na água, a pressão total é quantas vezes a da superfície?</p>
        ${botoes('liq', [['1000', 'Água'], ['1030', 'Água do mar'], ['13600', 'Mercúrio']])}
        ${ctl('h2-h', 'Profundidade (m)', 0, 50, 10)}
        <svg id="h2-svg" viewBox="0 0 320 110" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['h2-ph', 'Só do líquido'], ['h2-pt', 'Total (com o ar)'], ['h2-atm', 'Em atmosferas']])}
        <div class="au-recado" id="h2-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Vasos comunicantes e barragens</h2>
        <p>Pontos na <b>mesma altura</b> do mesmo líquido em repouso têm a <b>mesma pressão</b>. Por isso, em vasos ligados por baixo, a água fica no mesmo nível (é como o pedreiro nivela com a mangueira). Com dois líquidos que não se misturam num tubo em U, as alturas ficam inversas às densidades: d₁h₁ = d₂h₂.</p>
        <p>A pressão cresce com a profundidade: a barragem é mais grossa embaixo, e a caixa d'água fica no alto para dar pressão às torneiras.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> p = p₀ + d·g·h. Na água, +1 atm a cada 10 m. Mesma altura no mesmo líquido = mesma pressão.</p></section>
      ${P(perg('Três recipientes de formatos diferentes têm água até a mesma altura. A pressão no fundo é:', ['igual nos três', 'maior no mais largo', 'maior no que tem mais água', 'maior no mais estreito'], 0, 'Só a profundidade importa.') + perg('Num tubo em U, a coluna de óleo (d = 0,8 g/cm³) tem 10 cm acima da linha de separação. A coluna de água do outro lado tem:', ['8 cm', '10 cm', '12,5 cm', '0,8 cm'], 0, 'd₁h₁ = d₂h₂: 0,8 × 10 = 1 × h.'))}`,

    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Pressão atmosférica</h1>
      <p class="au-abre">Revisão: a pressão é o peso da coluna acima de você. Acima de todos nós há uma coluna de ar de dezenas de quilômetros. Ela empurra o suco pelo canudo e segura a ventosa no azulejo.</p></header>
      <section class="au-bloco"><h2>Quanto vale 1 atm</h2>
        <p>Ao nível do mar, <b>1 atm ≈ 1,0 × 10⁵ Pa</b>. Torricelli mediu: a atmosfera sustenta uma coluna de <b>76 cm de mercúrio</b>. Com água, que é 13,6 vezes menos densa, a coluna teria cerca de <b>10 m</b>. Por isso nenhuma bomba de sucção puxa água de um poço com mais de 10 m.</p>
        <p>Quanto mais alto, menos ar acima: a pressão diminui. Em La Paz (3 600 m), é cerca de 2/3 da do nível do mar, e a água ferve a uns 87 °C.</p></section>
      <section class="cr-sim" aria-label="Experimento de Torricelli"><h3>O experimento de Torricelli</h3>
        <p class="pista">Antes de mexer: no alto de uma montanha, a coluna de mercúrio fica mais alta ou mais baixa?</p>
        ${botoes('torr', [['13600', 'Mercúrio'], ['1000', 'Água']])}
        ${ctl('h3-alt', 'Altitude (m)', 0, 5000, 0, 250)}
        <svg id="h3-svg" viewBox="0 0 320 120" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['h3-p', 'Pressão do ar'], ['h3-col', 'Altura da coluna'], ['h3-atm', 'Em atmosferas']])}
        <div class="au-recado" id="h3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Quem "puxa" é o ar de fora</h2>
        <p>Ninguém "chupa" o suco: ao sugar, você <b>diminui a pressão dentro da boca</b>, e a pressão atmosférica, maior, <b>empurra</b> o suco para cima. Com um canudo dentro do copo e outro fora, o ar entra pelo de fora e a pressão na boca não cai: o suco não sobe. A ventosa funciona igual: sem ar embaixo, o ar de fora a aperta contra a parede.</p>
        <p><b>Exemplo (resolvido).</b> Um barômetro marca 68 cmHg no alto de uma serra: p = 68/76 ≈ <b>0,89 atm</b>.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> 1 atm ≈ 10⁵ Pa ≈ 76 cmHg ≈ 10 m de água. O ar de fora empurra; ninguém puxa.</p></section>
      ${P(perg('O suco sobe no canudo porque:', ['a pressão atmosférica empurra o suco quando a pressão na boca diminui', 'a boca puxa o suco', 'o suco é menos denso que o ar', 'o canudo atrai o líquido'], 0, 'O ar de fora empurra.') + perg('A maior altura que uma bomba de sucção consegue elevar a água, ao nível do mar, é cerca de:', ['10 m', '76 cm', '100 m', '1 m'], 0, '1 atm equilibra cerca de 10 m de água.'))}`,

    c4: `<header><div class="au-trilha">Aprender · Capítulo 4</div><h1>Princípio de Pascal e prensa hidráulica</h1>
      <p class="au-abre">Revisão: num líquido, a pressão depende da profundidade. Agora, o que acontece quando você aperta um líquido preso? Um macaco hidráulico levanta um carro com a força do seu braço.</p></header>
      <section class="au-bloco"><h2>Pascal: o acréscimo de pressão vai inteiro</h2>
        <p>Um aumento de pressão aplicado num líquido em equilíbrio se transmite <b>integralmente</b> a todos os pontos dele. Na prensa hidráulica, a mesma pressão age nos dois êmbolos: <b>F₁/A₁ = F₂/A₂</b>. Êmbolo grande, força grande.</p>
        <p><b>Não existe almoço grátis:</b> o volume que sai de um lado entra no outro, A₁·d₁ = A₂·d₂. Se a força é multiplicada por 10, o deslocamento é dividido por 10. O trabalho (F × d) é o mesmo.</p>
        <p><b>Exemplo 1 (resolvido).</b> Elevador hidráulico com pistão 5 vezes maior que a tubulação; cadeirante, cadeira e plataforma somam 100 kg (1 000 N). Força no fluido: 1 000/5 = <b>200 N</b>.</p>
        <p><b>Exemplo 2 (sua vez).</b> Se o êmbolo pequeno desce 20 cm e o grande tem 10 vezes a área, o grande sobe … (resposta: 2 cm).</p></section>
      <section class="cr-sim" aria-label="Prensa hidráulica"><h3>Levante um carro com a mão</h3>
        <p class="pista">Antes de mexer: dobrando a área do êmbolo grande, a força que você precisa fazer cai pela metade ou a um quarto?</p>
        ${ctl('h4-r', 'Área grande ÷ área pequena', 2, 100, 20)}${ctl('h4-m', 'Massa do carro (kg)', 500, 2000, 1000, 100)}
        <svg id="h4-svg" viewBox="0 0 320 110" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['h4-f2', 'Peso do carro'], ['h4-f1', 'Sua força'], ['h4-d', 'Para subir 10 cm, desça']])}
        <div class="au-recado" id="h4-recado" aria-live="polite"></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> F₁/A₁ = F₂/A₂ (Pascal). Ganha força, perde deslocamento: A₁d₁ = A₂d₂.</p></section>
      ${P(perg('Numa prensa, A₂ = 10·A₁. Uma força de 50 N no êmbolo pequeno equilibra no grande:', ['500 N', '5 N', '50 N', '5 000 N'], 0, 'F₂ = F₁ × A₂/A₁.') + perg('O freio hidráulico do carro funciona pelo princípio de:', ['Pascal', 'Arquimedes', 'Stevin', 'Torricelli'], 0, 'O pedal aumenta a pressão, que chega igual às quatro rodas.'))}`,

    c5: `<header><div class="au-trilha">Aprender · Capítulo 5</div><h1>Empuxo: boiar ou afundar</h1>
      <p class="au-abre">Revisão: a pressão cresce com a profundidade. Embaixo de um objeto mergulhado, a pressão é maior que em cima: a água empurra para cima. Essa força explica por que um navio de aço boia e uma pedrinha afunda.</p></header>
      <section class="au-bloco"><h2>Arquimedes: E = d<sub>líquido</sub> · V<sub>submerso</sub> · g</h2>
        <p>Todo corpo mergulhado num fluido recebe uma força para cima igual ao <b>peso do fluido deslocado</b>. Depende da densidade do <b>líquido</b> e do volume <b>submerso</b>, não do material do corpo.</p>
        <ul class="au-pegadinhas"><li>d<sub>corpo</sub> &gt; d<sub>líquido</sub>: afunda.</li><li>d<sub>corpo</sub> = d<sub>líquido</sub>: fica parado em qualquer ponto (peixe, submarino equilibrado).</li><li>d<sub>corpo</sub> &lt; d<sub>líquido</sub>: boia, com a fração <b>d<sub>corpo</sub>/d<sub>líquido</sub></b> do volume submersa.</li></ul>
        <p><b>Exemplo 1 (resolvido).</b> Iceberg: gelo 0,92 g/cm³, água do mar 1,03. Fração submersa = 0,92/1,03 ≈ <b>89%</b>: só a "ponta do iceberg" aparece.</p>
        <p><b>Peso aparente:</b> dentro da água, o corpo "pesa" P − E. Uma pedra de 30 N que marca 20 N na água recebe E = 10 N; então desloca 1 L e tem densidade 3 kg/L.</p></section>
      <section class="cr-sim" aria-label="Boiar ou afundar"><h3>Ponha um bloco no líquido</h3>
        <p class="pista">Antes de mexer: um ovo que afunda na água doce pode boiar em água com muito sal?</p>
        ${botoes('flu', [['1000', 'Água doce'], ['1030', 'Água do mar'], ['1200', 'Água com muito sal'], ['900', 'Óleo']])}
        ${ctl('h5-d', 'Densidade do bloco (kg/m³)', 300, 1500, 600, 50)}
        <svg id="h5-svg" viewBox="0 0 320 120" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['h5-res', 'O bloco'], ['h5-frac', 'Parte submersa'], ['h5-e', 'Empuxo (bloco de 1 L)']])}
        <div class="au-recado" id="h5-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Navios, submarinos e balões</h2>
        <p>O navio de aço boia porque é oco: sua <b>densidade média</b> (aço + ar dentro) é menor que a da água. O submarino enche tanques de água para afundar (aumenta a densidade média) e os esvazia com ar comprimido para subir. O balão sobe porque o ar quente (ou o hélio) é menos denso que o ar em volta: o empuxo do ar supera o peso.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> E = d<sub>líq</sub>·V<sub>sub</sub>·g. Boia se a densidade média do corpo for menor; fração submersa = d<sub>corpo</sub>/d<sub>líq</sub>.</p></section>
      ${P(perg('Um bloco de madeira (0,6 g/cm³) boia na água com que fração do volume submersa?', ['60%', '40%', '100%', '6%'], 0, 'd<sub>corpo</sub>/d<sub>líq</sub> = 0,6.') + perg('Um navio de aço flutua porque:', ['sua densidade média, com o ar no casco, é menor que a da água', 'o aço é menos denso que a água', 'a água do mar não exerce empuxo em metais', 'o motor o mantém na superfície'], 0, 'O que conta é a densidade média do conjunto.'))}`
  };

  const APOIOS = { salto: [2e-4, 'salto fino (2 cm²)'], tenis: [0.03, 'tênis (300 cm²)'], esqui: [0.3, 'esqui (3 000 cm²)'] };

  const sims = {
    c1(raiz) {
      let apoio = 'salto';
      const m = $(raiz, 'h1-m');
      const des = () => {
        const M = +m.value, F = M * 10, [A, nome] = APOIOS[apoio], p = F / A;
        $(raiz, 'h1-m-o').textContent = M + ' kg';
        $(raiz, 'h1-f').textContent = br(F, 0) + ' N'; $(raiz, 'h1-a').textContent = br(A * 1e4, 0) + ' cm²'; $(raiz, 'h1-p').textContent = pa(p);
        $(raiz, 'h1-recado').textContent = `p = F/A = ${br(F, 0)} N / ${br(A, 4)} m² = ${pa(p)}. O peso é o mesmo em qualquer apoio; muda a área. ` + (apoio === 'salto' ? 'Área minúscula: afunda na grama e marca o piso de madeira.' : apoio === 'esqui' ? 'Área enorme: não afunda na neve.' : 'Compare com o salto e com o esqui.');
        escolher(raiz, 'apoio', apoio);
      };
      raiz.querySelectorAll('[data-apoio]').forEach(b => b.addEventListener('click', () => { apoio = b.dataset.apoio; des(); }));
      m.addEventListener('input', des); des();
    },
    c2(raiz) {
      let d = 1000;
      const h = $(raiz, 'h2-h');
      const des = () => {
        const H = +h.value, ph = d * 10 * H, pt = 1e5 + ph;
        $(raiz, 'h2-h-o').textContent = H + ' m';
        const y = 15 + H / 50 * 85;
        $(raiz, 'h2-svg').innerHTML = `<rect x="40" y="15" width="240" height="85" fill="${d > 2000 ? '#9aa3ad' : COR.azul}" opacity=".35"/><line x1="40" y1="15" x2="280" y2="15" stroke="${COR.azul}" stroke-width="2"/><circle cx="160" cy="${y}" r="7" fill="${COR.amarelo}"/><line x1="290" y1="15" x2="290" y2="${y}" stroke="currentColor" stroke-width="1.5"/><text x="296" y="${(15 + y) / 2 + 4}" font-size="11" fill="currentColor">${H} m</text>`;
        $(raiz, 'h2-ph').textContent = pa(ph); $(raiz, 'h2-pt').textContent = pa(pt); $(raiz, 'h2-atm').textContent = br(pt / 1e5, 2) + ' atm';
        $(raiz, 'h2-recado').textContent = `p = p₀ + d·g·h = 10⁵ + ${d} × 10 × ${H} = ${pa(pt)}. ` + (d === 13600 ? 'Mercúrio é 13,6 vezes mais denso: 76 cm dele já valem 1 atm.' : 'Na água, cada 10 m somam cerca de 1 atm.');
        escolher(raiz, 'liq', d);
      };
      raiz.querySelectorAll('[data-liq]').forEach(b => b.addEventListener('click', () => { d = +b.dataset.liq; des(); }));
      h.addEventListener('input', des); des();
    },
    c3(raiz) {
      let d = 13600;
      const alt = $(raiz, 'h3-alt');
      const des = () => {
        const A = +alt.value, p = 1.013e5 * Math.exp(-A / 8400), col = p / (d * 9.8);
        $(raiz, 'h3-alt-o').textContent = br(A, 0) + ' m';
        const escala = d === 13600 ? 100 / 0.8 : 100 / 11, alto = Math.min(100, col * escala);
        $(raiz, 'h3-svg').innerHTML = `<rect x="140" y="10" width="20" height="100" fill="none" stroke="currentColor"/><rect x="141" y="${110 - alto}" width="18" height="${alto}" fill="${d === 13600 ? '#9aa3ad' : COR.azul}"/><rect x="100" y="104" width="100" height="12" fill="${d === 13600 ? '#9aa3ad' : COR.azul}" opacity=".6"/><text x="170" y="${110 - alto + 4}" font-size="11" fill="currentColor">${d === 13600 ? br(col * 100, 1) + ' cm' : br(col, 2) + ' m'}</text>`;
        $(raiz, 'h3-p').textContent = pa(p); $(raiz, 'h3-col').textContent = d === 13600 ? br(col * 100, 1) + ' cm' : br(col, 2) + ' m'; $(raiz, 'h3-atm').textContent = br(p / 1.013e5, 2) + ' atm';
        $(raiz, 'h3-recado').textContent = `A coluna sobe até o peso dela igualar a pressão do ar: h = p/(d·g). ` + (A === 0 ? 'Ao nível do mar: 76 cm de mercúrio ou cerca de 10 m de água.' : `A ${br(A, 0)} m de altitude há menos ar em cima: a coluna fica mais baixa.`);
        escolher(raiz, 'torr', d);
      };
      raiz.querySelectorAll('[data-torr]').forEach(b => b.addEventListener('click', () => { d = +b.dataset.torr; des(); }));
      alt.addEventListener('input', des); des();
    },
    c4(raiz) {
      const r = $(raiz, 'h4-r'), m = $(raiz, 'h4-m');
      const des = () => {
        const R = +r.value, M = +m.value, F2 = M * 10, F1 = F2 / R;
        $(raiz, 'h4-r-o').textContent = R + ' vezes'; $(raiz, 'h4-m-o').textContent = M + ' kg';
        const lg = Math.min(150, 20 + Math.sqrt(R) * 13);
        $(raiz, 'h4-svg').innerHTML = `<path d="M30 40 V95 H${160 + lg} V40" fill="none" stroke="currentColor" stroke-width="2"/><rect x="32" y="55" width="${Math.max(10, lg / Math.sqrt(R))}" height="40" fill="${COR.azul}" opacity=".4"/><rect x="160" y="55" width="${lg}" height="40" fill="${COR.azul}" opacity=".4"/><rect x="${32}" y="48" width="${Math.max(10, lg / Math.sqrt(R))}" height="7" fill="${COR.amarelo}"/><rect x="160" y="48" width="${lg}" height="7" fill="${COR.amarelo}"/><rect x="${160 + lg / 2 - 22}" y="22" width="44" height="24" rx="5" fill="${COR.vermelho}"/><text x="${160 + lg / 2}" y="38" font-size="10" text-anchor="middle" fill="#fff">carro</text>`;
        $(raiz, 'h4-f2').textContent = br(F2, 0) + ' N'; $(raiz, 'h4-f1').textContent = br(F1, 0) + ' N'; $(raiz, 'h4-d').textContent = br(10 * R, 0) + ' cm';
        $(raiz, 'h4-recado').textContent = `F₁ = F₂ × A₁/A₂ = ${br(F2, 0)}/${R} = ${br(F1, 0)} N (como levantar ${br(F1 / 10, 0)} kg). Mas para o carro subir 10 cm, o êmbolo pequeno desce ${br(10 * R, 0)} cm: por isso o macaco exige muitas bombadas.`;
      };
      [r, m].forEach(e => e.addEventListener('input', des)); des();
    },
    c5(raiz) {
      let dl = 1000;
      const db = $(raiz, 'h5-d');
      const des = () => {
        const D = +db.value; $(raiz, 'h5-d-o').textContent = D + ' kg/m³';
        const boia = D < dl, frac = boia ? D / dl : 1, E = dl * 0.001 * frac * 10;
        const topo = boia ? 50 - 40 * (1 - frac) : 70;
        $(raiz, 'h5-svg').innerHTML = `<rect x="20" y="50" width="280" height="60" fill="${COR.azul}" opacity=".3"/><line x1="20" y1="50" x2="300" y2="50" stroke="${COR.azul}" stroke-width="2"/><rect x="140" y="${D === dl ? 60 : topo}" width="40" height="40" fill="#c9783d"/>`;
        $(raiz, 'h5-res').textContent = D > dl ? 'afunda' : D === dl ? 'fica parado' : 'boia'; $(raiz, 'h5-frac').textContent = br(frac * 100, 0) + '%'; $(raiz, 'h5-e').textContent = br(E, 1) + ' N';
        $(raiz, 'h5-recado').textContent = D > dl ? `Bloco (${D}) mais denso que o líquido (${dl}): o empuxo máximo, ${br(dl * 0.01, 1)} N, não vence o peso de ${br(D * 0.01, 1)} N.` : D === dl ? 'Densidades iguais: o bloco fica parado em qualquer profundidade.' : `Boia com ${br(frac * 100, 0)}% submerso (${D}/${dl}). O empuxo (${br(E, 1)} N) iguala o peso.`;
        escolher(raiz, 'flu', dl);
      };
      raiz.querySelectorAll('[data-flu]').forEach(b => b.addEventListener('click', () => { dl = +b.dataset.flu; des(); }));
      db.addEventListener('input', des); des();
    }
  };

  const basico = [
    { t: 'Uma peça de 600 g ocupa 200 cm³. Sua densidade é:', a: ['3 g/cm³', '0,33 g/cm³', '120 000 g/cm³', '400 g/cm³'], c: 0, r: ['d = m/V = 600/200.', '<b>3 g/cm³</b>.'] },
    { t: '1 g/cm³ corresponde a:', a: ['1 000 kg/m³', '1 kg/m³', '10 kg/m³', '0,001 kg/m³'], c: 0, r: ['1 g/cm³ = 1 kg/L e 1 m³ = 1 000 L.', '<b>1 000 kg/m³</b>.'] },
    { t: 'Uma força de 600 N age sobre 0,02 m². A pressão é:', a: ['30 000 Pa', '12 Pa', '600 Pa', '3 000 Pa'], c: 0, r: ['p = F/A = 600/0,02.', '<b>30 000 Pa</b>.'] },
    { t: 'A mesma pessoa afunda mais na areia de salto fino do que de tênis porque, com o salto:', a: ['a área é menor e a pressão é maior', 'o peso é maior', 'a área é maior', 'a força é menor'], c: 0, r: ['Mesma força, menos área.', '<b>Pressão maior</b>.'] },
    { t: 'Um mergulhador está a 20 m de profundidade na água. A pressão total sobre ele é cerca de:', a: ['3 atm', '2 atm', '20 atm', '1 atm'], c: 0, r: ['Água: +1 atm a cada 10 m → 2 atm.', 'Mais 1 atm do ar: <b>3 atm</b>.'], armadilha: 'Esquecer a pressão atmosférica na superfície.' },
    { t: 'Três recipientes de formatos diferentes têm água até a mesma altura. A pressão no fundo:', a: ['é igual nos três', 'é maior no de maior volume', 'é maior no mais estreito', 'depende da área do fundo'], c: 0, r: ['p = p₀ + d·g·h.', 'Só a altura importa: <b>igual</b>.'] },
    { t: 'A pressão atmosférica ao nível do mar equilibra uma coluna de água de cerca de:', a: ['10 m', '76 cm', '1 m', '100 m'], c: 0, r: ['Água é 13,6 vezes menos densa que o mercúrio.', '0,76 × 13,6 ≈ <b>10 m</b>.'] },
    { t: 'Numa prensa hidráulica, a área do êmbolo grande é 10 vezes a do pequeno. Uma força de 50 N no pequeno equilibra, no grande:', a: ['500 N', '5 N', '50 N', '60 N'], c: 0, r: ['F₂ = F₁ × A₂/A₁.', '<b>500 N</b>.'] },
    { t: 'Um objeto de 2 L está totalmente submerso na água (g = 10 m/s²). O empuxo sobre ele é:', a: ['20 N', '2 N', '200 N', '2 000 N'], c: 0, r: ['E = d·V·g = 1 000 × 0,002 × 10.', '<b>20 N</b>.'] },
    { t: 'Um bloco de madeira de densidade 0,6 g/cm³ boia na água com qual fração submersa?', a: ['60%', '40%', '6%', '100%'], c: 0, r: ['Fração submersa = d<sub>corpo</sub>/d<sub>líquido</sub>.', '<b>60%</b>.'] },
    { t: 'Um navio de aço flutua porque:', a: ['sua densidade média, contando o ar no casco, é menor que a da água', 'o aço é menos denso que a água', 'a água salgada anula o peso', 'o empuxo não depende do volume'], c: 0, r: ['O que importa é o conjunto.', 'Casco oco → <b>densidade média menor</b>.'] },
    { t: 'Ao tomar suco de canudinho, o suco sobe porque:', a: ['a pressão atmosférica o empurra quando a pressão na boca diminui', 'a boca o atrai', 'o suco fica mais leve', 'o canudo tem empuxo'], c: 0, r: ['Sugar diminui a pressão na boca.', 'O <b>ar de fora</b> empurra o suco.'] }
  ];
  const enem = [
    { t: 'Raquetes presas aos pés permitem andar sobre neve fofa sem afundar porque:', a: ['distribuem o peso numa área maior, diminuindo a pressão', 'diminuem o peso da pessoa', 'aumentam o empuxo da neve', 'aumentam a pressão sobre a neve', 'derretem a neve embaixo'], c: 0, r: ['p = F/A com A grande.', '<b>Pressão menor</b>: a neve aguenta.'] },
    { t: 'A caixa-d\'água de uma casa fica 5 m acima de uma torneira. A pressão da água na torneira (fechada), além da atmosférica, é de (g = 10 m/s²):', a: ['5 × 10⁴ Pa', '5 × 10² Pa', '5 Pa', '5 × 10⁶ Pa', '1 × 10⁵ Pa'], c: 0, r: ['p = d·g·h = 1 000 × 10 × 5.', '<b>5 × 10⁴ Pa</b> (meia atmosfera).'] },
    { t: 'Uma ventosa fica presa num azulejo liso depois de apertada contra ele. Isso acontece porque:', a: ['quase não há ar entre ela e o azulejo, e a pressão atmosférica de fora a mantém presa', 'a borracha cola no azulejo', 'há vácuo, que puxa a ventosa', 'a gravidade aumenta perto da parede', 'a ventosa fica com carga elétrica'], c: 0, r: ['Do lado de dentro, pressão quase nula; de fora, 1 atm.', 'É o <b>ar de fora</b> que empurra.'], armadilha: 'Dizer que o vácuo "puxa".' },
    { t: 'Com um macaco hidráulico, uma pessoa levanta um carro aplicando uma força pequena. Em compensação:', a: ['ela precisa deslocar o êmbolo pequeno por uma distância muito maior do que o carro sobe', 'o carro sobe mais rápido', 'a energia é criada pelo óleo', 'a pressão é maior no êmbolo grande', 'o peso do carro diminui'], c: 0, r: ['Volume que sai = volume que entra: A₁d₁ = A₂d₂.', 'Ganha força, <b>perde deslocamento</b>; o trabalho se conserva.'] },
    { t: 'Um ovo afunda num copo de água, mas flutua quando se dissolve bastante sal na água. Isso ocorre porque o sal:', a: ['aumenta a densidade da água, que passa a ser maior que a do ovo', 'diminui a densidade da água', 'diminui a massa do ovo', 'aumenta o volume do ovo', 'reage com a casca do ovo'], c: 0, r: ['Empuxo depende da densidade do líquido.', 'Água salgada mais densa que o ovo → <b>flutua</b>.'] },
    { t: 'A densidade do gelo é 0,92 g/cm³ e a da água do mar, 1,03 g/cm³. A fração do volume de um iceberg que fica submersa é de cerca de:', a: ['89%', '11%', '92%', '50%', '97%'], c: 0, r: ['Fração submersa = 0,92/1,03.', '≈ <b>89%</b>: só cerca de 11% aparece.'] },
    { t: 'Para afundar, um submarino:', a: ['enche tanques com água, aumentando sua densidade média', 'esvazia tanques, diminuindo seu peso', 'aumenta seu volume', 'liga os motores para baixo sem mudar a densidade', 'diminui o empuxo esvaziando tanques'], c: 0, r: ['Mais água a bordo, mesmo volume externo.', 'Densidade média maior que a da água → <b>afunda</b>.'] },
    { t: 'Uma pedra pesa 30 N no ar e 20 N quando totalmente mergulhada na água (g = 10 m/s²). Sua densidade é:', a: ['3 g/cm³', '1,5 g/cm³', '2 g/cm³', '0,67 g/cm³', '10 g/cm³'], c: 0, r: ['Empuxo = 30 − 20 = 10 N → volume deslocado de 1 L.', 'Massa 3 kg em 1 L: <b>3 g/cm³</b>.'] },
    { t: 'As barragens de hidrelétricas são construídas mais grossas na base do que no topo porque:', a: ['a pressão da água aumenta com a profundidade', 'a água é mais densa no fundo', 'o empuxo é maior no topo', 'a pressão atmosférica é maior na base', 'a base recebe a luz do Sol'], c: 0, r: ['p = p₀ + d·g·h.', 'No fundo, a <b>pressão é maior</b>.'] },
    { t: 'Na decolagem de um avião, o ouvido de alguns passageiros "estala". A causa é:', a: ['a diferença entre a pressão do ar dentro do ouvido e a pressão da cabine, que diminui ao subir', 'o aumento da temperatura na cabine', 'o barulho dos motores', 'o aumento da gravidade', 'a umidade do ar'], c: 0, r: ['Subindo, a pressão da cabine cai.', 'O ar preso no ouvido fica com <b>pressão maior</b> até se equilibrar.'] },
    { t: 'Uma pessoa de 600 N apoia todo o peso num salto de 1 cm² de área. A pressão sobre o piso é:', a: ['6 × 10⁶ Pa', '600 Pa', '6 × 10⁴ Pa', '60 Pa', '6 × 10² Pa'], c: 0, r: ['1 cm² = 10⁻⁴ m².', 'p = 600/10⁻⁴ = <b>6 × 10⁶ Pa</b>.'], armadilha: 'Não converter cm² para m².' },
    { t: 'Um balão de ar quente sobe porque:', a: ['o ar quente é menos denso que o ar externo, e o empuxo do ar supera o peso do balão', 'o fogo empurra o balão para cima', 'o ar quente não tem peso', 'a pressão atmosférica aumenta com a altura', 'o empuxo só age em gases quentes'], c: 0, r: ['Empuxo também existe no ar.', 'Densidade média do balão &lt; do ar: <b>sobe</b>.'] }
  ];
  const dificil = [
    { t: 'Num tubo em U com água, despeja-se óleo (0,8 g/cm³) num dos ramos até formar uma coluna de 10 cm acima da linha de separação. A coluna de água do outro ramo, acima da mesma linha, mede:', a: ['8 cm', '10 cm', '12,5 cm', '2 cm', '18 cm'], c: 0, r: ['Mesma pressão na linha de separação: d₁h₁ = d₂h₂.', '0,8 × 10 = 1 × h → <b>8 cm</b>.'] },
    { t: 'Numa prensa, o êmbolo grande tem área 10 vezes maior. Se o pequeno desce 20 cm, o grande sobe:', a: ['2 cm', '200 cm', '20 cm', '10 cm', '0,2 cm'], c: 0, r: ['A₁·d₁ = A₂·d₂ → d₂ = 20/10.', '<b>2 cm</b>.'] },
    { t: 'Um objeto de 1 kg e volume 400 cm³ é mergulhado totalmente na água, preso a um dinamômetro (g = 10 m/s²). O dinamômetro marca:', a: ['6 N', '10 N', '4 N', '14 N', '0 N'], c: 0, r: ['Peso 10 N; empuxo = 1 000 × 4 × 10⁻⁴ × 10 = 4 N.', 'Peso aparente = 10 − 4 = <b>6 N</b>.'] },
    { t: 'Um bloco flutua na água com 75% do volume submerso e, num líquido X, com 60% submerso. A densidade de X é:', a: ['1,25 g/cm³', '0,8 g/cm³', '0,45 g/cm³', '1,35 g/cm³', '0,6 g/cm³'], c: 0, r: ['Densidade do bloco = 0,75 g/cm³.', 'Em X: 0,75 / d<sub>X</sub> = 0,6 → d<sub>X</sub> = <b>1,25 g/cm³</b>.'] },
    { t: 'No fundo de um lago, a 30 m de profundidade, a pressão total é de cerca de:', a: ['4 × 10⁵ Pa', '3 × 10⁵ Pa', '1 × 10⁵ Pa', '3 × 10⁶ Pa', '30 Pa'], c: 0, r: ['Água: 3 atm; ar: 1 atm.', '4 atm = <b>4 × 10⁵ Pa</b>.'] },
    { t: 'No alto de uma serra, um barômetro de mercúrio marca 68 cm. A pressão atmosférica ali é de cerca de:', a: ['0,89 atm', '1,12 atm', '0,68 atm', '1 atm', '0,76 atm'], c: 0, r: ['Ao nível do mar, 76 cmHg = 1 atm.', '68/76 ≈ <b>0,89 atm</b>.'] },
    { t: 'Um cubo de gelo boia num copo cheio de água até a borda. Quando o gelo derrete, a água:', a: ['fica no mesmo nível, sem transbordar', 'transborda', 'desce', 'sobe e depois desce', 'congela de novo'], c: 0, r: ['O gelo desloca exatamente a água de massa igual à dele.', 'Derretido, ocupa esse mesmo volume: <b>o nível não muda</b>.'], armadilha: 'Achar que o gelo derretido "acrescenta" água.' },
    { t: 'Um balão de hélio de 0,5 m³ pesa 2 N com o gás. No ar (densidade 1,2 kg/m³, g = 10 m/s²), a maior massa extra que ele consegue erguer é:', a: ['0,4 kg', '0,6 kg', '0,2 kg', '6 kg', '4 kg'], c: 0, r: ['Empuxo = 1,2 × 0,5 × 10 = 6 N.', 'Sobram 6 − 2 = 4 N → <b>0,4 kg</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2025 · Questão 118', 'A laje de um depósito de bebidas tem 50 m² de área útil de armazenamento e foi projetada para suportar pressões de até 10⁴ Pa. O gerente do estabelecimento pretende armazenar um produto cuja densidade é 1 250 kg/m³. Considere a aceleração da gravidade igual a 10 m/s².\n\nA altura máxima, em metro, de empilhamento do produto que essa laje é capaz de suportar é',
      ['0,16 m.', '0,50 m.', '0,80 m.', '1,60 m.', '8,00 m.'], 2,
      ['Uma pilha de altura h e densidade d pressiona como uma coluna de líquido: p = d · g · h (a área se cancela).', 'h = p/(d·g) = 10⁴ / (1 250 × 10) = <b>0,8 m</b>. Resposta: C.'], 'Usar a área de 50 m² na conta: ela não importa.'),
    cursoMM.real('ENEM 2018 · Questão 134', 'Talvez você já tenha bebido suco usando dois canudinhos iguais. Entretanto, pode-se verificar que, se colocar um canudo imerso no suco e outro do lado de fora do líquido, fazendo a sucção simultaneamente em ambos, você terá dificuldade em bebê-lo.\n\nEssa dificuldade ocorre porque o(a)',
      ['Força necessária para a sucção do ar e do suco simultaneamente dobra de valor', 'Densidade do ar é menor que a do suco, portanto, o volume de ar aspirado é muito maior que o volume de suco.', 'Velocidade com que o suco sobe deve ser constante nos dois canudos, o que é impossível com um dos canudos de fora.', 'Peso da coluna de suco é consideravelmente maior que o peso da coluna de ar, o que dificulta a sucção do líquido.', 'Pressão no interior da boca assume praticamente o mesmo valor daquela que atua sobre o suco.'], 4,
      ['O suco só sobe se a pressão na boca ficar menor que a atmosférica, que empurra o suco.', 'Com o canudo de fora, o ar entra e a pressão na boca fica <b>igual à atmosférica</b>: nada empurra o suco. Resposta: E.'], 'Pensar que a boca "puxa" o suco.'),
    cursoMM.real('ENEM 2013 · Questão 61', 'Para oferecer acessibilidade aos portadores de dificuldades de locomoção, é utilizado, em ônibus e automóveis, o elevador hidráulico. Nesse dispositivo é usada uma bomba elétrica, para forçar um fluido a passar de uma tubulação estreita para outra mais larga, e dessa forma acionar um pistão que movimenta a plataforma. Considere um elevador hidráulico cuja área da cabeça do pistão seja cinco vezes maior do que a área da tubulação que sai da bomba. Desprezando o atrito e considerando uma aceleração gravitacional de 10 m/s², deseja-se elevar uma pessoa de 65 kg em uma cadeira de rodas de 15 kg sobre a plataforma de 20 kg\n\nQual deve ser a força exercida pelo motor da bomba sobre o fluido, para que o cadeirante seja elevado com velocidade constante?',
      ['20 N.', '100 N.', '200 N.', '1 000 N.', '5 000 N.'], 2,
      ['Massa total: 65 + 15 + 20 = 100 kg → peso de 1 000 N (com velocidade constante, a força iguala o peso).', 'Pascal: F₁ = F₂ × A₁/A₂ = 1 000/5 = <b>200 N</b>. Resposta: C.'], 'Esquecer a plataforma ou a cadeira na soma.'),
    cursoMM.real('ENEM 2012 · Questão 77', 'Um consumidor desconfia que a balança do supermercado não está aferindo corretamente a massa dos produtos. Ao chegar a casa resolve conferir se a balança estava descalibrada. Para isso, utiliza um recipiente provido de escala volumétrica, contendo 1,0 litro d’água. Ele coloca uma porção dos legumes que comprou dentro do recipiente e observa que a água atinge a marca de 1,5 litro e também que a porção não ficara totalmente submersa, com 1/3 de seu volume fora d’água. Para concluir o teste, o consumidor, com ajuda da internet, verifica que a densidade dos legumes, em questão, é a metade da densidade da água, onde, ρágua = 1 g/cm³. No supermercado a balança registrou a massa da porção de legumes igual a 0,500 kg (meio quilograma).\n\nConsiderando que o método adotado tenha boa precisão, o consumidor concluiu que a balança estava descalibrada e deveria ter registrado a massa da porção de legumes igual a',
      ['0,073 kg.', '0,167 kg.', '0,250 kg.', '0,375 kg.', '0,750 kg.'], 3,
      ['A água subiu 0,5 L: esse é o volume submerso, que é 2/3 do total. Volume total = 0,5 × 3/2 = 0,75 L = 750 cm³.', 'Massa = d · V = 0,5 × 750 = 375 g = <b>0,375 kg</b>. Resposta: D.'], 'Usar 0,5 L como volume total (0,250 kg).')
  ];

  cursoMM.definir('pressao', {
    rotulo: 'Física · Módulo 4 · Curso completo', titulo: 'Hidrostática', icone: '🛞',
    abre: 'Densidade e pressão, pressão nos líquidos (Stevin) e vasos comunicantes, pressão atmosférica e Torricelli, princípio de Pascal e prensa hidráulica, empuxo e flutuação.',
    caps: [['c1', '👠', 'Densidade e pressão', 14], ['c2', '🤿', 'Pressão nos líquidos (Stevin)', 15], ['c3', '🥤', 'Pressão atmosférica', 14], ['c4', '🚗', 'Pascal e prensa hidráulica', 14], ['c5', '🚢', 'Empuxo: boiar ou afundar', 16]],
    paginas, sims, basico, enem, dificil, reais,
    final: [basico[4], basico[9], enem[2], enem[3], enem[7], dificil[0], dificil[2], dificil[6], reais[0], reais[3]],
    revisao: { centro: 'FLUIDOS', mapa: [['d = m/V', 'água: 1 g/cm³'], ['p = F/A', 'menos área, mais pressão'], ['Stevin', 'p = p₀ + d·g·h'], ['1 atm', '10⁵ Pa = 76 cmHg = 10 m de água'], ['Pascal', 'F₁/A₁ = F₂/A₂'], ['Arquimedes', 'E = d<sub>líq</sub>·V<sub>sub</sub>·g']],
      resumo: [['Na água', '+1 atm a cada 10 m'], ['Mesma altura', 'mesma pressão'], ['Tubo em U', 'd₁h₁ = d₂h₂'], ['Prensa', 'ganha força, perde deslocamento'], ['Flutua', 'fração submersa = d<sub>corpo</sub>/d<sub>líq</sub>'], ['Peso aparente', 'P − E'], ['Canudo e ventosa', 'o ar de fora empurra']],
      armadilhas: ['Esquecer a pressão atmosférica na pressão total.', 'Achar que a forma do recipiente muda a pressão no fundo.', 'Dizer que o vácuo "puxa".', 'Usar a densidade do corpo no empuxo (é a do líquido).', 'Esquecer de converter cm² em m².', 'Achar que a prensa cria energia.'] }
  });
})();
