(() => {
  const { COR, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const botoes = (nome, lista) => `<div class="au-atalhos" role="group" aria-label="${nome}">${lista.map(([v, t]) => `<button type="button" data-${nome}="${v}">${t}</button>`).join('')}</div>`;
  const trio = (ids) => `<div class="cr-trio">${ids.map(([id, rot]) => `<div><small>${rot}</small><span class="cr-num" id="${id}"></span></div>`).join('')}</div>`;
  const escolher = (raiz, nome, valor) => raiz.querySelectorAll(`[data-${nome}]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[nome] === String(valor))));
  const fio = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="2"/>`;
  const resistor = (x, y, rot, cor, vertical) => vertical
    ? `<rect x="${x - 9}" y="${y - 22}" width="18" height="44" rx="4" fill="${cor}"/><text x="${x + 14}" y="${y + 5}" font-size="12" fill="currentColor">${rot}</text>`
    : `<rect x="${x - 22}" y="${y - 9}" width="44" height="18" rx="4" fill="${cor}"/><text x="${x}" y="${y - 14}" font-size="12" text-anchor="middle" fill="currentColor">${rot}</text>`;
  const pilha = (x, y, rot) => `<line x1="${x - 7}" y1="${y - 14}" x2="${x - 7}" y2="${y + 14}" stroke="currentColor" stroke-width="3"/><line x1="${x + 7}" y1="${y - 8}" x2="${x + 7}" y2="${y + 8}" stroke="currentColor" stroke-width="5"/><text x="${x}" y="${y + 28}" font-size="12" text-anchor="middle" fill="currentColor">${rot}</text>`;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Corrente, tensão e resistência</h1>
      <p class="au-abre">Por que o fio da extensão esquenta, por que o chuveiro tem um fio enrolado e por que fio grosso aguenta mais. Tudo sai de três grandezas e de duas leis de Ohm.</p></header>
      <section class="au-bloco"><h2>As três grandezas</h2>
        <p><b>Corrente elétrica (i)</b> é a quantidade de carga que atravessa o fio por segundo: <b>i = Q / Δt</b>, em ampères (A = C/s). No metal, quem anda são os elétrons livres, devagar (milímetros por segundo). A lâmpada acende na hora porque o <b>campo elétrico</b> se espalha pelo fio quase na velocidade da luz e empurra todos os elétrons ao mesmo tempo.</p>
        <p><b>Tensão ou diferença de potencial (U)</b> é a energia que cada coulomb de carga recebe da pilha ou da tomada, em volts (V = J/C). É o "empurrão".</p>
        <p><b>Resistência (R)</b> é a dificuldade que o material oferece, em ohms (Ω). Ela transforma energia elétrica em calor: é o <b>efeito Joule</b> (capítulo 3).</p></section>
      <section class="cr-sim" aria-label="Fio: material, comprimento e espessura"><h3>Monte o fio e ligue em 12 V</h3>
        <p class="pista">Antes de mexer: se você dobrar o comprimento do fio, a corrente sobe, desce ou fica igual?</p>
        ${botoes('mat', [['cobre', 'Cobre'], ['aluminio', 'Alumínio'], ['nicromo', 'Níquel-cromo']])}
        ${ctl('c1-l', 'Comprimento L (m)', 1, 20, 4)}${ctl('c1-a', 'Área da seção A (mm²)', 0.5, 4, 1, 0.5)}
        <svg id="c1-svg" viewBox="0 0 320 70" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['c1-r', 'Resistência'], ['c1-i', 'Corrente em 12 V'], ['c1-p', 'Calor por segundo']])}
        <div class="au-recado" id="c1-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>1ª lei de Ohm: U = R · i</h2>
        <p>Num resistor <b>ôhmico</b>, a corrente é proporcional à tensão: dobrou U, dobra i. O gráfico U × i é uma reta que passa pela origem, e a inclinação é R. Em componentes não ôhmicos (lâmpada incandescente quente, LED, diodo), a curva não é reta.</p>
        <p><b>Exemplo 1 (resolvido).</b> Um resistor de 20 Ω recebe 12 V. i = U/R = 12/20 = <b>0,6 A</b>.</p>
        <p><b>Exemplo 2 (sua vez no último passo).</b> Um aparelho puxa 2 A da tomada de 127 V. R = U/i = 127/2 = … (resposta: 63,5 Ω).</p></section>
      <section class="au-bloco"><h2>2ª lei de Ohm: R = ρ · L / A</h2>
        <p>A resistência de um fio depende do <b>material</b> (resistividade ρ), cresce com o <b>comprimento</b> L (mais caminho com obstáculo) e diminui com a <b>área</b> A da seção (mais "faixas" para as cargas passarem).</p>
        <p><b>Cuidado com o diâmetro:</b> a área é πd²/4. Dobrar o diâmetro multiplica a área por 4 e divide a resistência por 4.</p>
        <p><b>Exemplo 3 (resolvido).</b> Fio de cobre (ρ = 1,7 × 10⁻⁸ Ω·m), 100 m, área 1 mm² = 10⁻⁶ m². R = 1,7 × 10⁻⁸ × 100 / 10⁻⁶ = <b>1,7 Ω</b>.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> U = R · i. R = ρL/A: fio longo e fino resiste mais; fio curto e grosso resiste menos.</p></section>
      ${P(perg('Um fio é trocado por outro do mesmo material, com o dobro do comprimento e o dobro da área. A resistência:', ['fica igual', 'dobra', 'cai pela metade', 'quadruplica'], 0, 'L × 2 e A × 2: R = ρ(2L)/(2A) = ρL/A.') + perg('Por que a lâmpada acende quase no instante em que a chave é ligada, se os elétrons andam devagar?', ['porque o campo elétrico se estabelece em todo o fio quase na hora', 'porque a pilha solta elétrons muito rápidos', 'porque a corrente se gasta no caminho', 'porque os elétrons andam à velocidade da luz'], 0, 'Os elétrons de todo o fio começam a se mover juntos, empurrados pelo campo.'))}`,

    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Associação de resistores</h1>
      <p class="au-abre">Revisão rápida do capítulo 1: U = R · i. Agora, o que acontece quando há mais de um resistor? O pisca-pisca antigo apagava inteiro quando uma lâmpada queimava; em casa, a geladeira não desliga quando a lâmpada da sala queima.</p></header>
      <section class="cr-sim" aria-label="Dois resistores em série ou em paralelo"><h3>Dois resistores numa fonte de 12 V</h3>
        <p class="pista">Antes de mexer: em paralelo, a resistência total fica maior ou menor que a menor delas?</p>
        ${botoes('lig', [['serie', 'Em série'], ['paralelo', 'Em paralelo']])}
        ${ctl('c2-r1', 'R₁ (Ω)', 2, 12, 4)}${ctl('c2-r2', 'R₂ (Ω)', 2, 12, 12)}
        <svg id="c2-svg" viewBox="0 0 330 165" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['c2-req', 'R equivalente'], ['c2-it', 'Corrente na fonte'], ['c2-p', 'Potência total']])}
        <div class="au-recado" id="c2-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Série: um caminho só</h2>
        <p>A <b>corrente é a mesma</b> em todos; a <b>tensão se divide</b> (o resistor maior fica com a maior parte). <b>R<sub>eq</sub> = R₁ + R₂ + …</b> Se um queima, o circuito abre e tudo apaga.</p>
        <p><b>Exemplo 1 (resolvido).</b> 4 Ω e 12 Ω em série, 12 V: R<sub>eq</sub> = 16 Ω; i = 12/16 = 0,75 A; U₁ = 4 × 0,75 = 3 V e U₂ = 9 V (3 + 9 = 12).</p></section>
      <section class="au-bloco"><h2>Paralelo: cada um com o seu caminho</h2>
        <p>A <b>tensão é a mesma</b> em todos; a <b>corrente se divide</b> (o menor resistor leva a maior corrente). <b>1/R<sub>eq</sub> = 1/R₁ + 1/R₂ + …</b> Para dois: R<sub>eq</sub> = R₁R₂/(R₁ + R₂). Para n iguais: R/n. O R<sub>eq</sub> é sempre <b>menor que o menor</b> resistor.</p>
        <p><b>Exemplo 2 (sua vez no último passo).</b> 4 Ω e 12 Ω em paralelo, 12 V: R<sub>eq</sub> = 48/16 = 3 Ω; i₁ = 12/4 = 3 A; i₂ = 12/12 = … (resposta: 1 A; total 4 A = 12/3).</p>
        <p><b>Em casa é tudo em paralelo:</b> todo aparelho recebe 127 V ou 220 V e funciona sozinho. Cada aparelho novo ligado <b>aumenta a corrente total</b> no fio da rua e no disjuntor.</p></section>
      <section class="au-bloco"><h2>Mista e curto-circuito</h2>
        <p><b>Associação mista:</b> resolva de dentro para fora. Junte primeiro os que estão claramente em série ou em paralelo, troque pelo equivalente e repita.</p>
        <p><b>Curto-circuito:</b> um fio sem resistência ligado entre dois pontos faz a corrente fugir por ele; o que está "em paralelo com o fio" fica sem corrente. Ligar um fio direto nos polos da tomada gera uma corrente enorme: é para isso que existem o fusível e o disjuntor.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> série = mesma corrente, tensões somam, R soma. Paralelo = mesma tensão, correntes somam, R<sub>eq</sub> menor que o menor.</p></section>
      ${P(perg('Três lâmpadas iguais de 60 Ω ligadas em paralelo equivalem a:', ['20 Ω', '180 Ω', '60 Ω', '30 Ω'], 0, 'n iguais em paralelo: R/n = 60/3.') + perg('Num circuito em série, um resistor de 10 Ω e outro de 30 Ω estão ligados a 20 V. A tensão no de 30 Ω é:', ['15 V', '5 V', '20 V', '10 V'], 0, 'i = 20/40 = 0,5 A; U = 30 × 0,5 = 15 V.'))}`,

    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Potência, efeito Joule e segurança</h1>
      <p class="au-abre">Revisão: em paralelo, a tensão é a mesma em cada aparelho. Agora: por que a posição "inverno" do chuveiro esquenta mais, por que o disjuntor desarma e quanto isso pesa na conta de luz.</p></header>
      <section class="cr-sim" aria-label="Chuveiro elétrico"><h3>Chuveiro na tomada</h3>
        <p class="pista">Antes de mexer: para esquentar mais com a mesma tensão, a resistência do chuveiro precisa ser maior ou menor?</p>
        ${botoes('ten', [['127', '127 V'], ['220', '220 V']])}
        ${ctl('c3-r', 'Resistência R (Ω)', 6, 30, 11)}${ctl('c3-min', 'Minutos de banho por dia', 5, 40, 15, 5)}
        ${trio([['c3-p', 'Potência'], ['c3-i', 'Corrente'], ['c3-kwh', 'Energia no mês']])}
        <div class="au-recado" id="c3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>As três fórmulas da potência</h2>
        <p>Potência é energia por tempo: <b>P = U · i</b>, em watts (W = J/s). Juntando com U = R · i, saem mais duas: <b>P = R · i²</b> e <b>P = U² / R</b>.</p>
        <p><b>Qual usar?</b> Na tomada, a tensão é fixa: use <b>P = U²/R</b>. Por isso, no chuveiro, <b>menos resistência = mais potência = água mais quente</b> (posição inverno). Em série, a corrente é a mesma: use <b>P = R · i²</b>, e o resistor maior esquenta mais.</p>
        <p><b>Exemplo 1 (resolvido).</b> Chuveiro de 220 V e 11 Ω: P = 220²/11 = 48 400/11 = <b>4 400 W</b>; i = 4 400/220 = 20 A.</p>
        <p><b>Exemplo 2 (sua vez).</b> Uma lâmpada de 100 W feita para 220 V é ligada em 110 V. Sua resistência não muda. Com metade da tensão, P = U²/R fica… (resposta: um quarto, 25 W).</p></section>
      <section class="au-bloco"><h2>Energia e conta de luz</h2>
        <p><b>E = P · Δt.</b> Na conta, a unidade é o quilowatt-hora: 1 kWh = 1 000 W durante 1 hora. Chuveiro de 4 400 W, 15 min por dia, 30 dias: 4,4 kW × 0,25 h × 30 = <b>33 kWh</b>. (A aula "Potência elétrica e conta de luz" treina isso a fundo.)</p></section>
      <section class="au-bloco"><h2>Fusível, disjuntor e fio</h2>
        <p>A corrente esquenta o fio (efeito Joule). Fio fino demais para a corrente esquenta, derrete a capa e pode pegar fogo. O <b>fusível</b> queima e o <b>disjuntor</b> desarma quando a corrente passa do valor nominal, protegendo a instalação. Escolha o de corrente nominal <b>um pouco acima</b> da corrente normal do aparelho.</p>
        <p>Trocar um chuveiro de 127 V para 220 V mantendo a mesma potência exige <b>4 vezes</b> a resistência (P = U²/R): mais comprimento ou menos área de fio.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> tensão fixa → P = U²/R (menos R, mais potência). Mesma corrente → P = R·i². Energia = P · tempo; 1 kWh = 1 kW por 1 h.</p></section>
      ${P(perg('Na posição "inverno", com a mesma tensão, a resistência do chuveiro é:', ['menor, para a potência ser maior', 'maior, para a potência ser maior', 'igual, só a corrente muda', 'maior, para a corrente ser maior'], 0, 'P = U²/R: com U fixa, menos R dá mais P.') + perg('Um secador de 1 100 W em 220 V puxa uma corrente de:', ['5 A', '0,2 A', '242 A', '20 A'], 0, 'i = P/U = 1 100/220.'))}`,

    c4: `<header><div class="au-trilha">Aprender · Capítulo 4</div><h1>Geradores e medidores</h1>
      <p class="au-abre">Revisão: P = U · i e, com a tensão fixa, menos resistência puxa mais corrente. Mas uma pilha de verdade não mantém a tensão fixa: quanto mais corrente você pede, menos tensão sobra. É a resistência interna.</p></header>
      <section class="cr-sim" aria-label="Pilha com resistência interna"><h3>Bateria de 12 V com resistência interna de 1 Ω</h3>
        <p class="pista">Antes de mexer: se você diminuir a resistência ligada à bateria, a tensão nos terminais sobe ou desce?</p>
        ${ctl('c4-r', 'Resistência externa R (Ω)', 0, 20, 5)}
        <svg id="c4-svg" viewBox="0 0 320 60" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['c4-i', 'Corrente'], ['c4-u', 'Tensão nos terminais'], ['c4-n', 'Rendimento']])}
        <div class="au-recado" id="c4-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Força eletromotriz e resistência interna</h2>
        <p>O gerador transforma outra energia (química, mecânica) em elétrica. A <b>força eletromotriz ε</b> é a tensão que ele cria; parte dela se perde dentro dele, na <b>resistência interna r</b>. O que sobra nos terminais é <b>U = ε − r · i</b>.</p>
        <p>Com o circuito externo R: <b>i = ε / (R + r)</b> (lei de Pouillet). Ligado em curto (R = 0), a corrente é a máxima: i<sub>cc</sub> = ε/r. <b>Rendimento</b>: η = U/ε.</p>
        <p><b>Exemplo 1 (resolvido).</b> ε = 12 V, r = 1 Ω, R = 5 Ω: i = 12/6 = 2 A; U = 12 − 1 × 2 = 10 V; η = 10/12 ≈ 83%.</p>
        <p><b>Pilhas em série</b> somam as forças eletromotrizes e as resistências internas. Uma pilha <b>invertida</b> subtrai a sua ε, mas a sua r continua somando.</p>
        <p><b>Exemplo 2 (sua vez).</b> Três pilhas de 1,5 V e 0,5 Ω em série, uma invertida, numa lâmpada de 4,5 Ω: ε = 1,5 + 1,5 − 1,5 = 1,5 V; r total = 1,5 Ω; i = 1,5/(4,5 + 1,5) = … (resposta: 0,25 A).</p></section>
      <section class="au-bloco"><h2>Amperímetro e voltímetro</h2>
        <ul class="au-pegadinhas"><li><b>Amperímetro</b> mede corrente: entra <b>em série</b>, no caminho da corrente. O ideal tem resistência <b>quase zero</b>, para não mudar o circuito.</li><li><b>Voltímetro</b> mede tensão: liga <b>em paralelo</b>, nos dois lados do que se quer medir. O ideal tem resistência <b>enorme</b>, para não desviar corrente.</li><li>Amperímetro ligado em paralelo vira um curto-circuito.</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> i = ε/(R + r); U = ε − r·i; amperímetro em série (R ≈ 0), voltímetro em paralelo (R enorme).</p></section>
      ${P(perg('Para medir a corrente que passa por uma lâmpada, o amperímetro deve ser ligado:', ['em série com a lâmpada', 'em paralelo com a lâmpada', 'em paralelo com a pilha', 'em qualquer posição'], 0, 'A corrente precisa passar por dentro dele.') + perg('Uma bateria de ε = 9 V e r = 1 Ω alimenta um resistor de 8 Ω. A tensão nos terminais é:', ['8 V', '9 V', '1 V', '7 V'], 0, 'i = 9/9 = 1 A; U = 9 − 1 × 1 = 8 V.'))}`
  };

  const MATERIAIS = { cobre: [1.7e-8, 'cobre'], aluminio: [2.8e-8, 'alumínio'], nicromo: [1.1e-6, 'níquel-cromo'] };
  const ohms = r => r < 0.1 ? br(r * 1000, 1) + ' mΩ' : br(r, r < 10 ? 2 : 0) + ' Ω';
  const amps = i => i >= 1000 ? br(i / 1000, 1) + ' kA' : br(i, i < 10 ? 2 : 0) + ' A';
  const watts = p => p >= 1000 ? br(p / 1000, 1) + ' kW' : br(p, p < 10 ? 2 : 0) + ' W';

  const sims = {
    c1(raiz) {
      let mat = 'nicromo';
      const L = $(raiz, 'c1-l'), A = $(raiz, 'c1-a');
      const des = () => {
        const l = +L.value, a = +A.value, [rho, nome] = MATERIAIS[mat];
        $(raiz, 'c1-l-o').textContent = l + ' m'; $(raiz, 'c1-a-o').textContent = br(a, 1) + ' mm²';
        const R = rho * l / (a * 1e-6), i = 12 / R, p = 12 * i;
        const larg = 30 + l * 13, alt = 4 + a * 7;
        $(raiz, 'c1-svg').innerHTML = `<rect x="${160 - larg / 2}" y="${35 - alt / 2}" width="${larg}" height="${alt}" rx="${alt / 2}" fill="${mat === 'cobre' ? '#c9783d' : mat === 'aluminio' ? '#9aa3ad' : '#6d6a63'}"/>`;
        $(raiz, 'c1-r').textContent = ohms(R); $(raiz, 'c1-i').textContent = amps(i); $(raiz, 'c1-p').textContent = watts(p);
        $(raiz, 'c1-recado').textContent = mat === 'nicromo'
          ? `Níquel-cromo resiste cerca de 65 vezes mais que o cobre: é o fio do chuveiro e do secador, feito para esquentar. Dobre o comprimento e veja a resistência dobrar.`
          : `Fio de ${nome}: resistência pequena, corrente enorme se ligado direto em 12 V. É um curto-circuito: por isso fio de cobre serve para levar corrente, não para ser ligado sozinho na tomada.`;
        escolher(raiz, 'mat', mat);
      };
      raiz.querySelectorAll('[data-mat]').forEach(b => b.addEventListener('click', () => { mat = b.dataset.mat; des(); }));
      [L, A].forEach(e => e.addEventListener('input', des)); des();
    },
    c2(raiz) {
      let lig = 'serie';
      const r1 = $(raiz, 'c2-r1'), r2 = $(raiz, 'c2-r2');
      const des = () => {
        const R1 = +r1.value, R2 = +r2.value, U = 12;
        $(raiz, 'c2-r1-o').textContent = R1 + ' Ω'; $(raiz, 'c2-r2-o').textContent = R2 + ' Ω';
        const serie = lig === 'serie', Req = serie ? R1 + R2 : R1 * R2 / (R1 + R2), it = U / Req;
        const i1 = serie ? it : U / R1, i2 = serie ? it : U / R2, u1 = R1 * i1, u2 = R2 * i2;
        $(raiz, 'c2-svg').innerHTML = serie
          ? fio(40, 30, 280, 30) + fio(280, 30, 280, 120) + fio(170, 120, 280, 120) + fio(40, 120, 150, 120) + fio(40, 30, 40, 120) + pilha(160, 120, '12 V')
            + resistor(120, 30, `R₁ · ${br(u1, 1)} V`, COR.azul) + resistor(210, 30, `R₂ · ${br(u2, 1)} V`, COR.roxo)
          : fio(40, 20, 270, 20) + fio(40, 130, 90, 130) + fio(110, 130, 270, 130) + fio(40, 20, 40, 130) + pilha(100, 130, '12 V')
            + fio(170, 20, 170, 130) + fio(270, 20, 270, 130) + resistor(170, 75, `R₁ · ${amps(i1)}`, COR.azul, true) + resistor(270, 75, `R₂ · ${amps(i2)}`, COR.roxo, true);
        $(raiz, 'c2-req').textContent = ohms(Req); $(raiz, 'c2-it').textContent = amps(it); $(raiz, 'c2-p').textContent = watts(U * it);
        $(raiz, 'c2-recado').textContent = serie
          ? `Série: a mesma corrente (${amps(it)}) passa pelos dois. A tensão se divide: ${br(u1, 2)} V + ${br(u2, 2)} V = 12 V. O resistor maior fica com mais tensão.`
          : `Paralelo: os dois recebem 12 V. As correntes somam: ${amps(i1)} + ${amps(i2)} = ${amps(it)}. O equivalente (${ohms(Req)}) é menor que o menor resistor.`;
        escolher(raiz, 'lig', lig);
      };
      raiz.querySelectorAll('[data-lig]').forEach(b => b.addEventListener('click', () => { lig = b.dataset.lig; des(); }));
      [r1, r2].forEach(e => e.addEventListener('input', des)); des();
    },
    c3(raiz) {
      let U = 220;
      const r = $(raiz, 'c3-r'), m = $(raiz, 'c3-min');
      const des = () => {
        const R = +r.value, min = +m.value;
        $(raiz, 'c3-r-o').textContent = R + ' Ω'; $(raiz, 'c3-min-o').textContent = min + ' min';
        const P = U * U / R, i = U / R, kwh = P / 1000 * (min / 60) * 30;
        const disj = [10, 16, 20, 25, 32, 40, 50, 63].find(d => d > i * 1.1);
        $(raiz, 'c3-p').textContent = watts(P); $(raiz, 'c3-i').textContent = amps(i); $(raiz, 'c3-kwh').textContent = br(kwh, 1) + ' kWh';
        $(raiz, 'c3-recado').textContent = `P = U²/R = ${U}² / ${R} = ${br(P, 0)} W. ${R <= 12 ? 'Pouca resistência: posição inverno, água bem quente.' : R >= 22 ? 'Muita resistência: posição verão, água morna.' : 'Posição intermediária.'} `
          + (disj ? `Corrente de ${br(i, 1)} A: pede disjuntor de ${disj} A e fio grosso.` : `Corrente de ${br(i, 1)} A: alta demais para uma instalação comum.`);
        escolher(raiz, 'ten', U);
      };
      raiz.querySelectorAll('[data-ten]').forEach(b => b.addEventListener('click', () => { U = +b.dataset.ten; des(); }));
      [r, m].forEach(e => e.addEventListener('input', des)); des();
    },
    c4(raiz) {
      const r = $(raiz, 'c4-r'), E = 12, ri = 1;
      const des = () => {
        const R = +r.value; $(raiz, 'c4-r-o').textContent = R + ' Ω';
        const i = E / (R + ri), U = E - ri * i, n = U / E;
        $(raiz, 'c4-svg').innerHTML = `<rect x="10" y="20" width="300" height="20" rx="10" fill="var(--superficie-2)"/><rect x="10" y="20" width="${300 * n}" height="20" rx="10" fill="${COR.verde}"/><rect x="${10 + 300 * n}" y="20" width="${300 * (1 - n)}" height="20" fill="${COR.vermelho}" opacity=".75"/><text x="14" y="55" font-size="11" fill="currentColor">verde: chega ao circuito · vermelho: perdido dentro da bateria</text>`;
        $(raiz, 'c4-i').textContent = amps(i); $(raiz, 'c4-u').textContent = br(U, 1) + ' V'; $(raiz, 'c4-n').textContent = br(n * 100, 0) + '%';
        $(raiz, 'c4-recado').textContent = R === 0
          ? `Curto-circuito: i = ε/r = 12 A e a tensão nos terminais cai a zero. Toda a energia vira calor dentro da bateria.`
          : `i = ε/(R + r) = 12/${R + ri} = ${br(i, 2)} A. U = ε − r·i = ${br(U, 2)} V. Quanto menor R, mais corrente e menos tensão sobra.`;
      };
      r.addEventListener('input', des); des();
    }
  };

  const basico = [
    { t: 'Uma carga de 12 C atravessa um fio em 4 s. A corrente é:', a: ['3 A', '48 A', '0,33 A', '16 A'], c: 0, r: ['i = Q/Δt = 12/4.', '<b>3 A</b>.'] },
    { t: 'Um resistor de 20 Ω é percorrido por 0,5 A. A tensão nele é:', a: ['10 V', '40 V', '20,5 V', '0,025 V'], c: 0, r: ['U = R · i = 20 × 0,5.', '<b>10 V</b>.'] },
    { t: 'Um aquecedor de 55 Ω é ligado em 220 V. A corrente é:', a: ['4 A', '12 100 A', '0,25 A', '275 A'], c: 0, r: ['i = U/R = 220/55.', '<b>4 A</b>.'], armadilha: 'Multiplicar U por R.' },
    { t: 'Dobrando o comprimento de um fio (mesmo material e espessura), a resistência:', a: ['dobra', 'cai pela metade', 'quadruplica', 'não muda'], c: 0, r: ['R = ρL/A: R é proporcional a L.', '<b>Dobra</b>.'] },
    { t: 'Dobrando a área da seção de um fio (mesmo material e comprimento), a resistência:', a: ['cai pela metade', 'dobra', 'cai a um quarto', 'não muda'], c: 0, r: ['R = ρL/A: R é inversamente proporcional a A.', '<b>Cai pela metade</b>.'] },
    { t: 'Resistores de 4 Ω e 6 Ω em série equivalem a:', a: ['10 Ω', '2,4 Ω', '24 Ω', '1,5 Ω'], c: 0, r: ['Série: soma.', '<b>10 Ω</b>.'] },
    { t: 'Resistores de 6 Ω e 3 Ω em paralelo equivalem a:', a: ['2 Ω', '9 Ω', '4,5 Ω', '18 Ω'], c: 0, r: ['R<sub>eq</sub> = (6 × 3)/(6 + 3) = 18/9.', '<b>2 Ω</b>.'], armadilha: 'Somar como se fosse série.' },
    { t: 'Quatro lâmpadas iguais de 48 Ω em paralelo equivalem a:', a: ['12 Ω', '192 Ω', '48 Ω', '24 Ω'], c: 0, r: ['n iguais em paralelo: R/n = 48/4.', '<b>12 Ω</b>.'] },
    { t: 'Um aparelho ligado em 220 V puxa 10 A. Sua potência é:', a: ['2 200 W', '22 W', '230 W', '22 000 W'], c: 0, r: ['P = U · i = 220 × 10.', '<b>2 200 W</b>.'] },
    { t: 'Um resistor de 10 Ω é percorrido por 2 A. A potência dissipada é:', a: ['40 W', '20 W', '5 W', '200 W'], c: 0, r: ['P = R · i² = 10 × 4.', '<b>40 W</b>.'], armadilha: 'Esquecer de elevar a corrente ao quadrado (20 W).' },
    { t: 'Para medir a tensão numa lâmpada, o voltímetro deve ser ligado:', a: ['em paralelo com a lâmpada', 'em série com a lâmpada', 'em série com a pilha', 'no lugar da lâmpada'], c: 0, r: ['O voltímetro compara os dois lados do componente.', '<b>Em paralelo</b>, com resistência interna enorme.'] },
    { t: 'Uma bateria de força eletromotriz 9 V e resistência interna 1 Ω alimenta um resistor de 8 Ω. A corrente é:', a: ['1 A', '9 A', '1,125 A', '0,11 A'], c: 0, r: ['i = ε/(R + r) = 9/(8 + 1).', '<b>1 A</b>.'], armadilha: 'Esquecer a resistência interna (9/8).' }
  ];
  const enem = [
    { t: 'Um chuveiro de 5 500 W é instalado numa rede de 220 V. Em funcionamento, ele puxa uma corrente de:', a: ['25 A', '2,5 A', '0,04 A', '250 A', '12,5 A'], c: 0, r: ['i = P/U = 5 500/220.', '<b>25 A</b>: por isso o chuveiro tem circuito e disjuntor próprios.'] },
    { t: 'Ao passar a chave de um chuveiro da posição "verão" para "inverno", com a mesma tensão, a água esquenta mais porque:', a: ['a resistência diminui e a potência aumenta', 'a resistência aumenta e a potência aumenta', 'a tensão aumenta', 'a corrente diminui', 'a resistência aumenta e a corrente aumenta'], c: 0, r: ['Com U fixa, P = U²/R.', 'Menos R → <b>mais potência</b> e mais corrente.'], armadilha: 'Achar que "mais resistência = mais calor" vale sempre: só vale com a mesma corrente (série).' },
    { t: 'As tomadas e lâmpadas de uma casa são ligadas em paralelo. A principal razão é que, assim:', a: ['todos recebem a mesma tensão e funcionam de forma independente', 'a corrente é a mesma em todos', 'a resistência total da casa aumenta', 'a conta de luz fica menor', 'um aparelho queimado desliga os outros por segurança'], c: 0, r: ['Paralelo: mesma tensão em cada ramo.', 'Cada aparelho recebe <b>127 V ou 220 V</b> e não depende dos outros.'] },
    { t: 'Uma lâmpada incandescente de 100 W feita para 220 V é ligada por engano em 110 V. Supondo a resistência constante, a potência passa a ser:', a: ['25 W', '50 W', '100 W', '200 W', '400 W'], c: 0, r: ['R fixa: P = U²/R. U cai pela metade → P cai a 1/4.', '100/4 = <b>25 W</b>.'], armadilha: 'Achar que metade da tensão dá metade da potência.' },
    { t: 'Num benjamim (T) ligado a uma tomada de 127 V estão um ferro de 1 000 W, um secador de 1 200 W e um aquecedor de 1 500 W, todos ligados. O circuito tem disjuntor de 20 A. A corrente total e o que acontece são:', a: ['cerca de 29 A; o disjuntor desarma', 'cerca de 29 A; o disjuntor aguenta', 'cerca de 12 A; o disjuntor aguenta', '3,7 A; o disjuntor aguenta', 'cerca de 470 A; o disjuntor desarma'], c: 0, r: ['Paralelo: as potências somam: 3 700 W.', 'i = 3 700/127 ≈ <b>29 A</b> &gt; 20 A: o disjuntor desarma (e o benjamim esquenta).'] },
    { t: 'Um fio é trocado por outro do mesmo material com o dobro do comprimento e o dobro do diâmetro. A nova resistência é:', a: ['a metade da original', 'igual à original', 'o dobro da original', 'um quarto da original', 'o quádruplo da original'], c: 0, r: ['Diâmetro × 2 → área × 4. Comprimento × 2.', 'R = ρ(2L)/(4A) = <b>metade</b>.'], armadilha: 'Tratar diâmetro como se fosse área.' },
    { t: 'Um passarinho pousa num fio de alta tensão desencapado e não leva choque. Isso acontece porque:', a: ['a diferença de potencial entre as suas patas é quase nula', 'o passarinho é isolante', 'a corrente no fio é contínua', 'a tensão do fio é baixa', 'as penas absorvem a carga'], c: 0, r: ['As patas estão no mesmo fio, a poucos centímetros: U entre elas ≈ 0.', 'Sem ddp, <b>quase não passa corrente</b> pelo corpo.'] },
    { t: 'Uma pilha de 1,5 V e resistência interna 0,1 Ω tem os polos ligados por um fio de resistência desprezível. A corrente é de:', a: ['15 A', '1,5 A', '0,15 A', '150 A', '0,067 A'], c: 0, r: ['Curto-circuito: i = ε/r = 1,5/0,1.', '<b>15 A</b>: a pilha esquenta e se descarrega rápido.'] },
    { t: 'Um chuveiro de 4 400 W é usado 15 minutos por dia durante 30 dias. O consumo no mês é:', a: ['33 kWh', '132 kWh', '1 980 kWh', '66 kWh', '3,3 kWh'], c: 0, r: ['E = P · Δt = 4,4 kW × 0,25 h × 30.', '<b>33 kWh</b>.'], armadilha: 'Usar 15 h em vez de 0,25 h.' },
    { t: 'Num pisca-pisca antigo, todas as lâmpadas apagavam quando uma queimava. Isso indica que elas estavam ligadas:', a: ['em série', 'em paralelo', 'em curto-circuito', 'cada uma direto na tomada', 'a um voltímetro'], c: 0, r: ['Lâmpada queimada abre o circuito.', 'Em <b>série</b>, há um caminho só: abriu num ponto, a corrente para em todas.'] },
    { t: 'Um carregador de celular fornece 2 A. Desconsiderando perdas, quanto tempo leva para carregar uma bateria de 4 000 mAh vazia?', a: ['2 h', '0,5 h', '8 h', '20 h', '4 h'], c: 0, r: ['4 000 mAh = 4 Ah. Carga = corrente × tempo.', 't = 4 Ah / 2 A = <b>2 h</b>.'] },
    { t: 'Um aparelho de 1 100 W funciona em 220 V. O fusível mais adequado para protegê-lo, entre os disponíveis, é o de:', a: ['6 A', '2 A', '4 A', '20 A', '50 A'], c: 0, r: ['Corrente normal: i = 1 100/220 = 5 A.', 'O fusível deve ser <b>um pouco acima</b>: 6 A. Abaixo, queima sempre; muito acima, não protege.'] }
  ];
  const dificil = [
    { t: 'Três resistores de 6 Ω: dois em paralelo, e esse conjunto em série com o terceiro, ligados a 18 V. A corrente em cada um dos resistores em paralelo é:', a: ['1 A', '2 A', '3 A', '0,5 A', '6 A'], c: 0, r: ['Paralelo: 6/2 = 3 Ω. Total: 3 + 6 = 9 Ω.', 'i = 18/9 = 2 A, que se divide igualmente: <b>1 A</b> em cada.'] },
    { t: 'Um gerador tem ε = 12 V e r = 2 Ω. Para que a potência entregue a um resistor externo seja a máxima possível, ele deve ter:', a: ['2 Ω, recebendo 18 W', '0 Ω, recebendo 72 W', '12 Ω, recebendo 12 W', '4 Ω, recebendo 16 W', '1 Ω, recebendo 16 W'], c: 0, r: ['P(R) = R·ε²/(R + r)² é máxima quando R = r.', 'R = 2 Ω: i = 12/4 = 3 A; P = 2 × 9 = <b>18 W</b>.'], armadilha: 'Achar que R = 0 dá a maior potência: dá a maior corrente, mas tensão zero na carga.' },
    { t: 'Para esquentar mais a água, alguém corta pela metade o fio de níquel-cromo de um chuveiro de 220 V e 4 400 W. A nova potência e a nova corrente seriam:', a: ['8 800 W e 40 A', '2 200 W e 10 A', '4 400 W e 20 A', '8 800 W e 20 A', '17 600 W e 80 A'], c: 0, r: ['Metade do comprimento → metade da resistência (11 Ω → 5,5 Ω).', 'P = 220²/5,5 = <b>8 800 W</b>; i = 40 A: o dobro da corrente, risco de incêndio na fiação.'] },
    { t: 'Um fio de cobre (ρ = 1,7 × 10⁻⁸ Ω·m) tem 100 m de comprimento e 1 mm² de seção. Sua resistência é:', a: ['1,7 Ω', '0,017 Ω', '170 Ω', '1,7 × 10⁻⁶ Ω', '17 Ω'], c: 0, r: ['1 mm² = 10⁻⁶ m².', 'R = 1,7 × 10⁻⁸ × 100 / 10⁻⁶ = <b>1,7 Ω</b>.'], armadilha: 'Não converter mm² para m².' },
    { t: 'Duas lâmpadas, uma de 60 W/120 V e outra de 100 W/120 V, são ligadas em série numa rede de 120 V. Qual brilha mais?', a: ['a de 60 W', 'a de 100 W', 'as duas igualmente', 'nenhuma acende', 'depende da ordem'], c: 0, r: ['R = U²/P: 240 Ω (60 W) e 144 Ω (100 W).', 'Em série, a corrente é a mesma e P = R·i²: a de maior resistência, <b>a de 60 W</b>, brilha mais.'], armadilha: 'Achar que a de 100 W brilha mais sempre: só na tensão nominal.' },
    { t: 'Uma bateria de moto de 12 Ah descarrega totalmente em 48 h com a moto parada. A corrente de fuga média é de:', a: ['0,25 A', '4 A', '576 A', '0,5 A', '2,5 A'], c: 0, r: ['Carga = i · t → i = 12 Ah / 48 h.', '<b>0,25 A</b>.'] },
    { t: 'Um gerador de ε = 24 V e r = 2 Ω fornece 3 A a um circuito. Seu rendimento é:', a: ['75%', '25%', '100%', '50%', '87,5%'], c: 0, r: ['U = ε − r·i = 24 − 6 = 18 V.', 'η = U/ε = 18/24 = <b>75%</b>.'] },
    { t: 'Um resistor R₁ = 10 Ω está em série com um conjunto formado por R₂ = 10 Ω em paralelo com um fio ideal (sem resistência). O circuito é ligado a 20 V. A corrente em R₂ é:', a: ['0', '1 A', '2 A', '0,5 A', '4 A'], c: 0, r: ['R₂ está em curto: a corrente vai toda pelo fio ideal.', 'R<sub>eq</sub> = 10 Ω, i = 2 A no fio; em R₂, <b>zero</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2013 · Questão 79', 'Um circuito em série é formado por uma pilha, uma lâmpada incandescente e uma chave interruptora. Ao se ligar a chave, a lâmpada acende quase instantaneamente, irradiando calor e luz. Popularmente, associa-se o fenômeno da irradiação de energia a um desgaste da corrente elétrica, ao atravessar o filamento da lâmpada, e à rapidez com que a lâmpada começa a brilhar. Essa explicação está em desacordo com o modelo clássico de corrente.\n\nDe acordo com o modelo mencionado, o fato de a lâmpada acender quase instantaneamente está relacionado à rapidez com que',
      ['O fluido elétrico se desloca no circuito.', 'As cargas negativas móveis atravessam o circuito.', 'A bateria libera cargas móveis para o filamento da lâmpada.', 'O campo elétrico se estabelece em todos os pontos do circuito.', 'As cargas positivas e negativas se chocam no filamento da lâmpada.'], 3,
      ['Os elétrons livres andam devagar no fio (milímetros por segundo).', 'O que se propaga quase na velocidade da luz é o <b>campo elétrico</b>, que põe todos os elétrons do circuito em movimento ao mesmo tempo. Resposta: D.'], 'Achar que a carga sai da pilha e "corre" até a lâmpada (C).'),
    cursoMM.real('ENEM 2013 · Questão 75', 'O chuveiro elétrico é um dispositivo capaz de transformar energia elétrica em energia térmica, o que possibilita a elevação da temperatura da água. Um chuveiro projetado para funcionar em 110 V pode ser adaptado para funcionar em 220 V, de modo a manter inalterada sua potência.\n\nUma das maneiras de fazer essa adaptação é trocar a resistência do chuveiro por outra, de mesmo material e com o(a)',
      ['Dobro do comprimento do fio.', 'Metade do comprimento do fio.', 'Metade da área da seção reta do fio.', 'Quádruplo da área da seção reta do fio.', 'Quarta parte da área da seção reta do fio.'], 4,
      ['P = U²/R. Com U dobrada (110 → 220 V), U² fica 4 vezes maior; para P não mudar, R precisa ficar <b>4 vezes maior</b>.', 'R = ρL/A: 4 vezes mais R com o quádruplo do comprimento ou com <b>um quarto da área</b>. Só a segunda está nas alternativas. Resposta: E.'], 'Dobrar o comprimento (A): daria só o dobro da resistência.'),
    cursoMM.real('ENEM 2017 · Questão 129', 'Em algumas residências, cercas eletrificadas são utilizadas com o objetivo de afastar possíveis invasores. Uma cerca eletrificada funciona com uma diferença de potencial elétrico de aproximadamente 10 000 V. Para que não seja letal, a corrente que pode ser transmitida através de uma pessoa não deve ser maior do que 0,01 A. Já a resistência elétrica corporal entre as mãos e os pés de uma pessoa é da ordem de 1000 Ω\n\nPara que a corrente não seja letal a uma pessoa que toca a cerca eletrificada, o gerador de tensão deve possuir uma resistência interna que, em relação à do corpo humano, é',
      ['Praticamente nula.', 'Aproximadamente igual.', 'Milhares de vezes maior.', 'Da ordem de 10 vezes maior.', 'Da ordem de 10 vezes menor.'], 2,
      ['Resistência total mínima: R = U/i = 10 000/0,01 = 1 000 000 Ω.', 'O corpo tem 1 000 Ω; a resistência interna precisa ser cerca de 999 000 Ω, <b>milhares de vezes maior</b>. Resposta: C.']),
    cursoMM.real('ENEM 2022 · Questão 119', 'Uma lanterna funciona com três pilhas de resistência interna igual a 0,5 Ω cada, ligadas em série. Quando posicionadas corretamente, devem acender a lâmpada incandescente de especificações 4,5 W e 4,5 V. Cada pilha na posição correta gera uma f.e.m. (força eletromotriz) de 1,5 V. Uma pessoa, ao trocar as pilhas da lanterna, comete o equívoco de inverter a posição de uma das pilhas. Considere que as pilhas mantêm contato independentemente da posição.\n\nCom esse equívoco, qual é a intensidade de corrente que passa pela lâmpada ao se ligar a lanterna?',
      ['0,25 A', '0,33 A', '0,75 A', '1,00 A', '1,33 A'], 0,
      ['Lâmpada: R = U²/P = 4,5²/4,5 = 4,5 Ω.', 'Pilhas: ε = 1,5 + 1,5 − 1,5 = 1,5 V; a pilha invertida subtrai a ε, mas a resistência interna soma: r = 3 × 0,5 = 1,5 Ω.', 'i = ε/(R + r) = 1,5/6 = <b>0,25 A</b>. Resposta: A.'], 'Tirar a resistência interna da pilha invertida (dá 0,33 A).'),
    cursoMM.real('ENEM 2021 · Questão 128', 'Carros elétricos estão cada vez mais baratos, no entanto, os órgãos governamentais e a indústria se preocupam com o tempo de recarga das baterias, que é muito mais lento quando comparado ao tempo gasto para encher o tanque de combustível. Portanto, os usuários de transporte individual precisam se conscientizar dos ganhos ambientais dessa mudança e planejar com antecedência seus percursos, pensando em pausas necessárias para recargas.\n\nApós realizar um percurso de 110km, um motorista pretende recarregar as baterias de seu carro elétrico, que tem um desempenho médio de 5,0 km/kWh, usando um carregador ideal que opera a uma tensão de 220 V e é percorrido por uma corrente de 20 A.\n\nQuantas horas são necessárias para recarregar a energia utilizadas nesse percurso?',
      ['0,005', '0,125', '2,5', '5,0', '8,0'], 3,
      ['Energia gasta: 110 km ÷ 5 km/kWh = 22 kWh.', 'Potência do carregador: P = U · i = 220 × 20 = 4 400 W = 4,4 kW.', 't = E/P = 22/4,4 = <b>5 h</b>. Resposta: D.'], 'Esquecer de passar 4 400 W para 4,4 kW (dá 0,005).')
  ];

  cursoMM.definir('circuitos', {
    rotulo: 'Física · Módulo 7 · Curso completo', titulo: 'Circuitos elétricos', icone: '🔌',
    abre: 'Corrente, tensão e as leis de Ohm, associação de resistores, potência e efeito Joule (chuveiro, disjuntor, conta de luz), geradores com resistência interna, amperímetro e voltímetro.',
    caps: [['c1', '⚡', 'Corrente, tensão e resistência', 16], ['c2', '🔀', 'Associação de resistores', 18], ['c3', '🚿', 'Potência, efeito Joule e segurança', 16], ['c4', '🔋', 'Geradores e medidores', 16]],
    paginas, sims, basico, enem, dificil, reais,
    final: [basico[6], basico[11], enem[1], enem[4], enem[5], dificil[0], dificil[4], reais[1], reais[3], reais[4]],
    revisao: { centro: 'CIRCUITOS', mapa: [['i = Q/Δt', 'carga por segundo'], ['U = R·i', '1ª lei de Ohm'], ['R = ρL/A', 'longo e fino resiste mais'], ['Série', 'mesma corrente, R soma'], ['Paralelo', 'mesma tensão, Req menor'], ['P = U·i', 'U²/R e R·i²'], ['i = ε/(R + r)', 'gerador real']],
      resumo: [['Tensão fixa (tomada)', 'P = U²/R: menos R, mais potência'], ['Mesma corrente (série)', 'P = R·i²: mais R, mais potência'], ['Dobrou o diâmetro', 'área × 4, R ÷ 4'], ['Casa', 'tudo em paralelo; correntes somam'], ['Conta de luz', 'kWh = kW × horas'], ['Curto-circuito', 'i = ε/r, tensão zero na carga'], ['Amperímetro', 'em série, R ≈ 0'], ['Voltímetro', 'em paralelo, R enorme']],
      armadilhas: ['Achar que mais resistência sempre esquenta mais (com tensão fixa é o contrário).', 'Somar resistores em paralelo como se fossem em série.', 'Usar diâmetro no lugar de área na 2ª lei de Ohm.', 'Esquecer a resistência interna da pilha.', 'Esquecer de elevar ao quadrado em P = R·i² ou P = U²/R.', 'Usar minutos em vez de horas no kWh.'] }
  });
})();
