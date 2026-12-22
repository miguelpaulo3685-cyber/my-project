(() => {
  const { COR, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const botoes = (nome, lista) => `<div class="au-atalhos" role="group" aria-label="${nome}">${lista.map(([v, t]) => `<button type="button" data-${nome}="${v}">${t}</button>`).join('')}</div>`;
  const trio = (ids) => `<div class="cr-trio">${ids.map(([id, rot]) => `<div><small>${rot}</small><span class="cr-num" id="${id}"></span></div>`).join('')}</div>`;
  const escolher = (raiz, nome, valor) => raiz.querySelectorAll(`[data-${nome}]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[nome] === String(valor))));
  const barra = (x, y, larg, cor, rot) => `<text x="4" y="${y + 13}" font-size="11" fill="currentColor">${rot}</text><rect x="${x}" y="${y}" width="${Math.max(0, larg)}" height="18" rx="4" fill="${cor}"/>`;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Gases ideais</h1>
      <p class="au-abre">Uma garrafa plástica fechada no freezer amassa; o pneu calibrado no posto, depois de uma viagem longa, marca mais pressão. Os gases obedecem a uma regra simples que liga pressão, volume e temperatura.</p></header>
      <section class="au-bloco"><h2>p · V = n · R · T</h2>
        <p>Num gás ideal, as moléculas só se chocam e batem nas paredes. A pressão vem desses choques; a temperatura (sempre em <b>kelvin</b>) mede a agitação. Para a mesma quantidade de gás: <b>p₁V₁/T₁ = p₂V₂/T₂</b>.</p>
        <ul class="au-pegadinhas"><li><b>Isotérmica</b> (T constante, Boyle): p·V = constante. Aperta o volume pela metade, a pressão dobra.</li><li><b>Isobárica</b> (p constante): V/T = constante. Esquenta, o gás se expande.</li><li><b>Isocórica</b> ou isovolumétrica (V constante): p/T = constante. Esquenta, a pressão sobe (pneu, panela fechada).</li></ul>
        <p><b>Exemplo 1 (resolvido).</b> Ar a 1 atm e 27 °C (300 K) num pneu; depois de rodar, chega a 57 °C (330 K), mesmo volume: p₂ = 1 × 330/300 = <b>1,1 atm</b>. Por isso se calibra o pneu frio.</p>
        <p><b>Exemplo 2 (sua vez).</b> Uma bolha de ar sobe do fundo de um lago (3 atm) até a superfície (1 atm), à mesma temperatura. O volume fica … (resposta: 3 vezes maior).</p></section>
      <section class="cr-sim" aria-label="Gás num cilindro"><h3>Gás num cilindro com êmbolo</h3>
        <p class="pista">Antes de mexer: esquentando o gás com o volume travado, a pressão sobe na mesma proporção da temperatura em °C ou em K?</p>
        ${botoes('tr', [['iso-t', 'Isotérmica'], ['iso-p', 'Isobárica'], ['iso-v', 'Isocórica']])}
        ${ctl('g1-x', 'Mexa aqui', 0, 100, 50)}
        <svg id="g1-svg" viewBox="0 0 320 90" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['g1-p', 'Pressão'], ['g1-v', 'Volume'], ['g1-t', 'Temperatura']])}
        <div class="au-recado" id="g1-recado" aria-live="polite"></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> p₁V₁/T₁ = p₂V₂/T₂, sempre com T em kelvin. Isotérmica: pV constante; isobárica: V/T; isocórica: p/T.</p></section>
      ${P(perg('Um gás ocupa 3 L a 2 atm. À mesma temperatura, a 1 atm ele ocupará:', ['6 L', '1,5 L', '3 L', '5 L'], 0, 'p₁V₁ = p₂V₂: 2 × 3 = 1 × V.') + perg('Uma garrafa plástica fechada amassa no freezer porque:', ['o ar de dentro esfria e sua pressão fica menor que a de fora', 'o plástico encolhe sozinho', 'o ar de fora esquenta', 'o ar de dentro escapa'], 0, 'p/T constante a volume fixo: T cai, p cai.'))}`,

    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>A 1ª lei da termodinâmica</h1>
      <p class="au-abre">Revisão: pV/T constante. Agora a energia: ao encher o pneu com uma bomba manual, a bomba esquenta; o spray de desodorante sai gelado. Calor, trabalho e energia interna se equilibram numa conta só.</p></header>
      <section class="au-bloco"><h2>ΔU = Q − τ</h2>
        <p>A <b>energia interna</b> U de um gás ideal depende só da temperatura. Ela muda por dois caminhos: o gás recebe calor (Q &gt; 0) ou perde (Q &lt; 0); o gás realiza trabalho ao se expandir (τ &gt; 0) ou recebe trabalho ao ser comprimido (τ &lt; 0). <b>ΔU = Q − τ</b> é a conservação da energia.</p>
        <p><b>Trabalho do gás:</b> a pressão constante, <b>τ = p · ΔV</b>. Em geral, é a <b>área</b> sob a curva no gráfico p × V. Num ciclo fechado, o trabalho é a área de dentro do ciclo.</p>
        <p><b>Exemplo 1 (resolvido).</b> Um gás recebe 500 J de calor e se expande realizando 200 J de trabalho: ΔU = 500 − 200 = <b>+300 J</b>: a temperatura sobe.</p>
        <p><b>Exemplo 2 (sua vez).</b> Gás a 1 × 10⁵ Pa se expande de 2 L para 5 L (ΔV = 3 × 10⁻³ m³): τ = p·ΔV = … (resposta: 300 J).</p></section>
      <section class="cr-sim" aria-label="Primeira lei"><h3>Dê calor e deixe o gás trabalhar</h3>
        <p class="pista">Antes de mexer: comprimindo o gás bem rápido, sem tempo para trocar calor, ele esquenta ou esfria?</p>
        ${ctl('g2-q', 'Calor recebido Q (J)', -500, 1000, 500, 50)}${ctl('g2-w', 'Trabalho realizado pelo gás τ (J)', -500, 1000, 200, 50)}
        <svg id="g2-svg" viewBox="0 0 320 80" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['g2-du', 'Variação ΔU'], ['g2-t', 'Temperatura'], ['g2-tipo', 'Situação']])}
        <div class="au-recado" id="g2-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Casos especiais</h2>
        <ul class="au-pegadinhas"><li><b>Isotérmica:</b> T não muda, então ΔU = 0 e <b>Q = τ</b>: todo calor recebido vira trabalho.</li><li><b>Isocórica:</b> sem variação de volume, τ = 0 e <b>ΔU = Q</b>.</li><li><b>Adiabática:</b> sem troca de calor (rápida ou isolada), Q = 0 e <b>ΔU = −τ</b>. Comprimindo, o gás recebe trabalho e esquenta (bomba de pneu, motor a diesel). Expandindo, gasta energia interna e esfria (spray, formação de nuvens).</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> ΔU = Q − τ. τ = p·ΔV (área no gráfico p × V). Adiabática: comprimiu, esquentou; expandiu, esfriou.</p></section>
      ${P(perg('Um gás recebe 800 J de calor e realiza 300 J de trabalho. Sua energia interna:', ['aumenta 500 J', 'diminui 500 J', 'aumenta 1 100 J', 'não muda'], 0, 'ΔU = 800 − 300.') + perg('A bomba manual de encher pneu esquenta porque:', ['o ar é comprimido rapidamente e o trabalho recebido vira energia interna', 'há atrito com o pneu', 'o ar de fora está quente', 'o calor vem da borracha'], 0, 'Compressão quase adiabática: ΔU = −τ, com τ negativo.'))}`,

    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Máquinas térmicas e a 2ª lei</h1>
      <p class="au-abre">Revisão: ΔU = Q − τ. Um motor de carro queima combustível para obter trabalho, mas cerca de 70% dessa energia sai pelo escapamento e pelo radiador. Não é defeito de projeto: é uma lei da natureza.</p></header>
      <section class="au-bloco"><h2>Q₁ = τ + Q₂</h2>
        <p>Toda máquina térmica trabalha em ciclo entre uma fonte quente e uma fonte fria. Ela recebe Q₁ da fonte quente, transforma uma parte em trabalho τ e <b>obrigatoriamente</b> rejeita Q₂ à fonte fria. <b>Rendimento: η = τ/Q₁ = 1 − Q₂/Q₁</b>.</p>
        <p><b>2ª lei da termodinâmica:</b> é impossível uma máquina cíclica transformar <b>todo</b> o calor recebido em trabalho. O calor flui sozinho do quente para o frio, nunca o contrário; para "empurrar" calor para o quente é preciso gastar trabalho (capítulo 4).</p>
        <p><b>Exemplo 1 (resolvido).</b> Uma máquina recebe 1 000 J e rejeita 700 J por ciclo: τ = 300 J; η = <b>30%</b>.</p></section>
      <section class="cr-sim" aria-label="Rendimento de Carnot"><h3>O rendimento máximo possível (Carnot)</h3>
        <p class="pista">Antes de mexer: com a fonte fria a 300 K, de quanto precisa ser a fonte quente para chegar a 100%?</p>
        ${ctl('g3-tq', 'Fonte quente (K)', 350, 1200, 800, 50)}${ctl('g3-tf', 'Fonte fria (K)', 250, 400, 300, 10)}
        <svg id="g3-svg" viewBox="0 0 320 76" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['g3-n', 'Rendimento máximo'], ['g3-w', 'Trabalho máximo'], ['g3-q2', 'Rejeitado no mínimo']])}
        <div class="au-recado" id="g3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>O ciclo de Carnot</h2>
        <p>O maior rendimento possível entre duas temperaturas é o de uma máquina ideal, sem atritos nem perdas (Carnot): <b>η<sub>máx</sub> = 1 − T<sub>fria</sub>/T<sub>quente</sub></b>, com temperaturas em <b>kelvin</b>. Só daria 100% com a fonte fria no zero absoluto, o que é impossível.</p>
        <p><b>Exemplo 2 (sua vez).</b> Uma usina tem vapor a 527 °C (800 K) e rejeita calor a 27 °C (300 K). η<sub>máx</sub> = 1 − 300/800 = … (resposta: 62,5%; na prática, usinas reais ficam por volta de 35% a 45%).</p>
        <p><b>Poluição térmica:</b> o calor Q₂ das termelétricas costuma ir para a água de rios e mares, que esquentam e perdem oxigênio dissolvido.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> Q₁ = τ + Q₂; η = τ/Q₁ &lt; 1 (2ª lei). Carnot: η<sub>máx</sub> = 1 − T<sub>f</sub>/T<sub>q</sub>, em kelvin.</p></section>
      ${P(perg('Uma máquina de Carnot opera entre 600 K e 300 K. Seu rendimento é:', ['50%', '100%', '200%', '33%'], 0, '1 − 300/600.') + perg('Um inventor diz ter criado um motor que transforma todo o calor recebido em trabalho. Isso:', ['viola a 2ª lei da termodinâmica', 'viola só a 1ª lei', 'é possível com bom isolamento', 'é possível em gases ideais'], 0, 'Toda máquina cíclica rejeita calor à fonte fria.'))}`,

    c4: `<header><div class="au-trilha">Aprender · Capítulo 4</div><h1>Refrigeradores e o sentido do calor</h1>
      <p class="au-abre">Revisão: o calor flui sozinho do quente para o frio. A geladeira faz o contrário: tira calor de dentro, que é frio, e joga na cozinha, que é quente. Para isso, ela gasta energia no compressor.</p></header>
      <section class="au-bloco"><h2>Uma máquina térmica ao contrário</h2>
        <p>O refrigerador recebe trabalho τ do compressor, retira o calor Q₂ do interior frio e rejeita no ambiente <b>Q₁ = Q₂ + τ</b>. A grade atrás da geladeira (condensador) é onde esse calor sai: o gás refrigerante comprimido se condensa e libera calor.</p>
        <p><b>Eficiência</b> (coeficiente de desempenho): e = Q₂/τ. Uma geladeira com e = 3 retira 3 J de calor de dentro para cada 1 J gasto.</p>
        <p><b>Exemplo 1 (resolvido).</b> A geladeira retira 300 J de dentro usando 100 J de trabalho: joga <b>400 J</b> na cozinha; e = 3.</p>
        <p><b>Exemplo 2 (sua vez).</b> Deixar a porta da geladeira aberta esfria a cozinha? A geladeira tira calor da cozinha e devolve à cozinha esse mesmo calor mais o trabalho do motor. Então a cozinha … (resposta: esquenta).</p></section>
      <section class="cr-sim" aria-label="Geladeira"><h3>Quanto a geladeira joga na cozinha</h3>
        <p class="pista">Antes de mexer: a geladeira joga na cozinha mais ou menos calor do que tira de dentro?</p>
        ${botoes('ef', [['3', 'Geladeira eficiente (e = 3)'], ['1.5', 'Geladeira ruim (e = 1,5)']])}
        ${ctl('g4-q', 'Calor retirado de dentro (W)', 50, 400, 150, 10)}
        <svg id="g4-svg" viewBox="0 0 320 76" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['g4-w', 'Potência do compressor'], ['g4-q1', 'Calor jogado na cozinha'], ['g4-kwh', 'Consumo no mês']])}
        <div class="au-recado" id="g4-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Na prática</h2>
        <ul class="au-pegadinhas"><li>Geladeira perto do fogão ou no sol: o condensador tem mais dificuldade de liberar calor, e o compressor trabalha mais.</li><li>O ar-condicionado é o mesmo princípio: a parte de fora esquenta porque recebe o calor da sala mais o trabalho do compressor.</li><li>Abrir e fechar a porta: o ar quente que entra esfria a volume constante, a pressão de dentro cai, e a porta fica difícil de reabrir por um instante.</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> refrigerador: Q₁ = Q₂ + τ. Calor só vai do frio para o quente gastando trabalho. Porta aberta esquenta a cozinha.</p></section>
      ${P(perg('Um refrigerador retira 300 J do interior usando 100 J de trabalho. Ele rejeita no ambiente:', ['400 J', '200 J', '300 J', '100 J'], 0, 'Q₁ = Q₂ + τ.') + perg('Por que o manual pede para não instalar a geladeira junto ao fogão?', ['porque o condensador libera calor com mais dificuldade e o compressor trabalha mais', 'porque o fogão atrai o gás refrigerante', 'porque a porta não fecha', 'porque o calor entra pela tomada'], 0, 'Ambiente mais quente dificulta a saída do calor.'))}`
  };

  const sims = {
    c1(raiz) {
      let tr = 'iso-t';
      const x = $(raiz, 'g1-x');
      const des = () => {
        const s = +x.value / 100;
        let p = 1, V = 10, T = 300;
        if (tr === 'iso-t') { V = 4 + s * 16; p = 10 / V; }
        if (tr === 'iso-p') { T = 150 + s * 450; V = 10 * T / 300; }
        if (tr === 'iso-v') { T = 150 + s * 450; p = T / 300; }
        $(raiz, 'g1-x-o').textContent = tr === 'iso-t' ? br(V, 1) + ' L' : br(T, 0) + ' K (' + br(T - 273, 0) + ' °C)';
        const larg = V * 12;
        $(raiz, 'g1-svg').innerHTML = `<rect x="20" y="15" width="270" height="56" fill="none" stroke="currentColor" stroke-width="2"/><rect x="21" y="16" width="${larg}" height="54" fill="${T > 350 ? COR.vermelho : T < 250 ? COR.azul : COR.amarelo}" opacity="${0.15 + Math.min(0.6, p * 0.25)}"/><rect x="${21 + larg}" y="12" width="8" height="62" fill="${tr === 'iso-v' ? COR.cinza : 'currentColor'}"/>${tr === 'iso-v' ? `<text x="${35 + larg}" y="45" font-size="10" fill="currentColor">travado</text>` : ''}`;
        $(raiz, 'g1-p').textContent = br(p, 2) + ' atm'; $(raiz, 'g1-v').textContent = br(V, 1) + ' L'; $(raiz, 'g1-t').textContent = br(T, 0) + ' K';
        $(raiz, 'g1-recado').textContent = tr === 'iso-t' ? `Temperatura fixa: p·V = ${br(p * V, 1)} sempre. Volume pela metade, pressão dobra.` : tr === 'iso-p' ? `Pressão fixa: V/T constante. A ${br(T, 0)} K, o volume é ${br(V, 1)} L. Dobre a temperatura em kelvin e o volume dobra.` : `Volume travado: p/T constante. A ${br(T, 0)} K, a pressão é ${br(p, 2)} atm. É o pneu esquentando na estrada.`;
        escolher(raiz, 'tr', tr);
      };
      raiz.querySelectorAll('[data-tr]').forEach(b => b.addEventListener('click', () => { tr = b.dataset.tr; des(); }));
      x.addEventListener('input', des); des();
    },
    c2(raiz) {
      const q = $(raiz, 'g2-q'), w = $(raiz, 'g2-w');
      const des = () => {
        const Q = +q.value, W = +w.value, dU = Q - W;
        $(raiz, 'g2-q-o').textContent = Q + ' J'; $(raiz, 'g2-w-o').textContent = W + ' J';
        const esc = 0.1, x0 = 205, lim = v => Math.max(-105, Math.min(105, v * esc));
        $(raiz, 'g2-svg').innerHTML = `<line x1="${x0}" y1="5" x2="${x0}" y2="75" stroke="currentColor" opacity=".4"/>` + [[Q, 6, COR.vermelho, 'calor Q'], [W, 29, COR.azul, 'trabalho τ'], [dU, 52, COR.verde, 'ΔU']].map(([v, y, cor, rot]) => barra(Math.min(x0, x0 + lim(v)), y, Math.abs(lim(v)), cor, rot)).join('');
        $(raiz, 'g2-du').textContent = (dU > 0 ? '+' : '') + dU + ' J'; $(raiz, 'g2-t').textContent = dU > 0 ? 'sobe' : dU < 0 ? 'desce' : 'não muda';
        $(raiz, 'g2-tipo').textContent = Q === 0 ? 'adiabática' : dU === 0 ? 'isotérmica' : W === 0 ? 'isocórica' : 'geral';
        $(raiz, 'g2-recado').textContent = `ΔU = Q − τ = ${Q} − (${W}) = ${dU} J. ` + (Q === 0 && W < 0 ? 'Sem calor e com o gás sendo comprimido: ele esquenta (bomba de pneu).' : Q === 0 && W > 0 ? 'Sem calor e com o gás se expandindo: ele esfria (spray).' : dU === 0 ? 'Todo calor virou trabalho: a temperatura não mudou.' : W < 0 ? 'τ negativo: o gás está sendo comprimido, recebendo energia.' : 'Ponha Q em zero e teste uma compressão (τ negativo).');
      };
      [q, w].forEach(e => e.addEventListener('input', des)); des();
    },
    c3(raiz) {
      const tq = $(raiz, 'g3-tq'), tf = $(raiz, 'g3-tf');
      const des = () => {
        const Tq = +tq.value, Tf = Math.min(+tf.value, Tq - 10), n = 1 - Tf / Tq;
        $(raiz, 'g3-tq-o').textContent = Tq + ' K (' + (Tq - 273) + ' °C)'; $(raiz, 'g3-tf-o').textContent = Tf + ' K (' + (Tf - 273) + ' °C)';
        $(raiz, 'g3-svg').innerHTML = barra(100, 6, 210, COR.vermelho, 'recebido Q₁') + barra(100, 29, 210 * n, COR.verde, 'trabalho τ') + barra(100, 52, 210 * (1 - n), COR.azul, 'rejeitado Q₂');
        $(raiz, 'g3-n').textContent = br(n * 100, 1) + '%'; $(raiz, 'g3-w').textContent = br(1000 * n, 0) + ' J'; $(raiz, 'g3-q2').textContent = br(1000 * (1 - n), 0) + ' J';
        $(raiz, 'g3-recado').textContent = `η = 1 − Tf/Tq = 1 − ${Tf}/${Tq} = ${br(n * 100, 1)}%. Nem a máquina perfeita passa disso; motores reais ficam bem abaixo. De cada 1 000 J recebidos, no máximo ${br(1000 * n, 0)} J viram trabalho. Para 100%, a fonte fria teria de estar a 0 K.`;
      };
      [tq, tf].forEach(e => e.addEventListener('input', des)); des();
    },
    c4(raiz) {
      let e = 3;
      const q = $(raiz, 'g4-q');
      const des = () => {
        const Q2 = +q.value, W = Q2 / e, Q1 = Q2 + W, kwh = W / 1000 * 8 * 30;
        $(raiz, 'g4-q-o').textContent = Q2 + ' W';
        const esc = 210 / 670;
        $(raiz, 'g4-svg').innerHTML = barra(100, 6, Q2 * esc, COR.azul, 'tirado de dentro') + barra(100, 29, W * esc, COR.amarelo, 'compressor') + barra(100, 52, Q1 * esc, COR.vermelho, 'para a cozinha');
        $(raiz, 'g4-w').textContent = br(W, 0) + ' W'; $(raiz, 'g4-q1').textContent = br(Q1, 0) + ' W'; $(raiz, 'g4-kwh').textContent = br(kwh, 1) + ' kWh';
        $(raiz, 'g4-recado').textContent = `Q₁ = Q₂ + τ = ${Q2} + ${br(W, 0)} = ${br(Q1, 0)} W na cozinha: sempre mais do que sai de dentro. Ligado 8 h por dia, gasta ${br(kwh, 1)} kWh no mês. ` + (e === 3 ? 'Troque pela geladeira ruim e veja o compressor (e a conta) crescer.' : 'Com eficiência menor, o compressor precisa de mais potência para o mesmo frio.');
        escolher(raiz, 'ef', e);
      };
      raiz.querySelectorAll('[data-ef]').forEach(b => b.addEventListener('click', () => { e = +b.dataset.ef; des(); }));
      q.addEventListener('input', des); des();
    }
  };

  const basico = [
    { t: 'Um gás ocupa 3 L a 2 atm. Mantendo a temperatura, a 1 atm ele ocupará:', a: ['6 L', '1,5 L', '3 L', '2 L'], c: 0, r: ['Isotérmica: p₁V₁ = p₂V₂ → 2 × 3 = 1 × V.', '<b>6 L</b>.'] },
    { t: 'Um gás ocupa 2 L a 300 K. A pressão constante, aquecido a 600 K, ele ocupará:', a: ['4 L', '1 L', '2 L', '600 L'], c: 0, r: ['Isobárica: V/T constante.', 'T dobra → V dobra: <b>4 L</b>.'] },
    { t: '27 °C correspondem a:', a: ['300 K', '246 K', '27 K', '273 K'], c: 0, r: ['K = C + 273.', '<b>300 K</b>.'] },
    { t: 'Um gás a 1 atm e 300 K, em volume constante, é aquecido a 360 K. Sua pressão passa a:', a: ['1,2 atm', '0,83 atm', '360 atm', '2 atm'], c: 0, r: ['Isocórica: p/T constante.', 'p = 1 × 360/300 = <b>1,2 atm</b>.'], armadilha: 'Usar a temperatura em °C.' },
    { t: 'Um gás recebe 500 J de calor e realiza 200 J de trabalho. A variação de sua energia interna é:', a: ['+300 J', '+700 J', '−300 J', '0'], c: 0, r: ['ΔU = Q − τ.', '<b>+300 J</b>.'] },
    { t: 'Um gás é comprimido rapidamente, sem tempo de trocar calor (transformação adiabática). Sua temperatura:', a: ['aumenta', 'diminui', 'não muda', 'vai a zero'], c: 0, r: ['Q = 0 e o gás recebe trabalho (τ &lt; 0).', 'ΔU = −τ &gt; 0: <b>esquenta</b>.'] },
    { t: 'Um gás a 2 × 10⁵ Pa se expande 0,01 m³ a pressão constante. O trabalho que ele realiza é:', a: ['2 000 J', '200 J', '20 000 J', '2 × 10⁷ J'], c: 0, r: ['τ = p·ΔV.', '2 × 10⁵ × 0,01 = <b>2 000 J</b>.'] },
    { t: 'Uma máquina térmica recebe 1 000 J e rejeita 700 J por ciclo. Seu rendimento é:', a: ['30%', '70%', '143%', '100%'], c: 0, r: ['τ = 1 000 − 700 = 300 J.', 'η = 300/1 000 = <b>30%</b>.'] },
    { t: 'Uma máquina de Carnot opera entre 600 K e 300 K. Seu rendimento é:', a: ['50%', '100%', '200%', '33%'], c: 0, r: ['η = 1 − T<sub>f</sub>/T<sub>q</sub> = 1 − 300/600.', '<b>50%</b>.'] },
    { t: 'Uma máquina térmica cíclica pode transformar todo o calor que recebe em trabalho?', a: ['não, pela 2ª lei da termodinâmica', 'sim, se não houver atrito', 'sim, a altas temperaturas', 'sim, pela 1ª lei'], c: 0, r: ['Sempre há calor rejeitado à fonte fria.', '<b>Não</b>: é a 2ª lei.'] },
    { t: 'Uma geladeira funciona:', a: ['retirando calor de dentro e jogando no ambiente, com o trabalho do compressor', 'produzindo frio a partir da eletricidade', 'absorvendo calor do ambiente e guardando dentro', 'sem gastar energia'], c: 0, r: ['Frio é ausência de calor.', 'Ela <b>bombeia calor</b> para fora gastando trabalho.'] },
    { t: 'O jato de um desodorante spray sai frio porque:', a: ['o gás se expande rapidamente e sua energia interna diminui', 'o frasco fica na geladeira', 'o gás reage com a pele', 'a pressão de fora é maior'], c: 0, r: ['Expansão quase adiabática: o gás realiza trabalho sem receber calor.', 'ΔU &lt; 0: <b>esfria</b>.'] }
  ];
  const enem = [
    { t: 'O manual de um carro recomenda calibrar os pneus frios. Calibrando depois de uma longa viagem, a pressão medida seria:', a: ['maior, porque o ar aquecido a volume quase constante tem pressão maior', 'menor, porque o ar quente escapa', 'igual, porque o volume do pneu não muda', 'menor, porque o ar quente é mais leve', 'igual, porque a massa de ar é a mesma'], c: 0, r: ['Volume quase constante: p/T constante.', 'Mais temperatura → <b>mais pressão</b>: calibrar quente deixaria o pneu murcho depois de esfriar.'] },
    { t: 'Uma garrafa plástica vazia é tampada num dia quente e colocada no freezer. Horas depois, ela aparece amassada porque:', a: ['o ar de dentro esfriou e sua pressão ficou menor que a pressão externa', 'o plástico encolheu sozinho', 'o ar de dentro escapou pela tampa', 'a pressão de dentro aumentou', 'o vapor de água congelou e puxou a garrafa'], c: 0, r: ['Com o volume quase fixo, T cai → p cai.', 'A pressão de fora, maior, <b>amassa a garrafa</b>.'] },
    { t: 'Ao encher o pneu da bicicleta com uma bomba manual, a ponta da bomba esquenta. A causa principal é:', a: ['a compressão rápida do ar, em que o trabalho recebido aumenta a energia interna', 'o atrito do ar com o pneu', 'o calor da mão', 'a expansão do ar dentro da bomba', 'a reação química da borracha'], c: 0, r: ['Compressão rápida ≈ adiabática: Q ≈ 0.', 'ΔU = −τ &gt; 0: o ar <b>esquenta</b>.'] },
    { t: 'O motor de um carro tem rendimento de cerca de 30%. Isso significa que, de cada 100 J de energia do combustível:', a: ['cerca de 30 J viram trabalho e 70 J vão para o ambiente como calor', '30 J são perdidos e 70 J viram trabalho', '100 J viram trabalho', 'nada vira trabalho', '30 J viram combustível de novo'], c: 0, r: ['η = τ/Q₁.', '<b>30 J de trabalho</b>; o resto sai pelo escapamento e pelo radiador.'] },
    { t: 'Uma termelétrica de rendimento 40% gera 400 MW de potência elétrica. A potência térmica rejeitada para a água de resfriamento é de:', a: ['600 MW', '400 MW', '160 MW', '1 000 MW', '240 MW'], c: 0, r: ['Potência total do combustível: 400/0,4 = 1 000 MW.', 'Rejeitada: 1 000 − 400 = <b>600 MW</b> (poluição térmica).'] },
    { t: 'Uma usina tem vapor a 527 °C e rejeita calor a 27 °C. O rendimento máximo teórico (Carnot) é:', a: ['62,5%', '95%', '5%', '37,5%', '100%'], c: 0, r: ['Em kelvin: 800 K e 300 K.', 'η = 1 − 300/800 = <b>62,5%</b>.'], armadilha: 'Usar °C: 1 − 27/527 ≈ 95%.' },
    { t: 'Num dia quente, alguém deixa a porta da geladeira aberta para refrescar a cozinha fechada. Com o tempo, a cozinha:', a: ['esquenta, porque recebe de volta o calor retirado mais o trabalho do compressor', 'esfria bastante', 'fica com a mesma temperatura', 'esfria só perto da geladeira e esquenta no resto, ficando igual', 'esfria, porque a geladeira produz frio'], c: 0, r: ['A geladeira tira calor da cozinha e o devolve à própria cozinha.', 'Q₁ = Q₂ + τ: <b>esquenta</b>.'] },
    { t: 'Nenhum motor térmico real atinge 100% de rendimento. A razão fundamental é que:', a: ['toda máquina térmica precisa rejeitar calor para uma fonte fria', 'os materiais não aguentam altas temperaturas', 'sempre há atrito', 'a energia não se conserva', 'o combustível não queima por completo'], c: 0, r: ['Mesmo sem atrito, a 2ª lei exige rejeitar calor.', 'Carnot: η<sub>máx</sub> = 1 − T<sub>f</sub>/T<sub>q</sub> &lt; 1.'] },
    { t: 'Um balão de festa cheio, deixado no sol forte, pode estourar. Isso acontece porque:', a: ['o ar de dentro esquenta e tende a aumentar de volume e pressão', 'o sol derrete a borracha', 'o ar de dentro esfria', 'a pressão de fora aumenta', 'o balão perde ar'], c: 0, r: ['pV = nRT: T sobe.', 'Volume e pressão <b>aumentam</b> até a borracha ceder.'] },
    { t: 'A parte do ar-condicionado que fica do lado de fora da casa sopra ar quente porque:', a: ['libera o calor retirado da sala mais o trabalho do compressor', 'aquece o ar para equilibrar a casa', 'tem uma resistência elétrica de aquecimento', 'recebe ar quente da rua e devolve igual', 'queima combustível'], c: 0, r: ['É um refrigerador.', 'Q₁ = Q₂ + τ sai <b>do lado de fora</b>.'] },
    { t: 'Um gás num cilindro recebe 800 J de calor e se expande, realizando 300 J de trabalho. Então:', a: ['sua energia interna aumenta 500 J e a temperatura sobe', 'sua energia interna diminui 500 J', 'sua temperatura não muda', 'ele perdeu 1 100 J', 'sua energia interna aumenta 1 100 J'], c: 0, r: ['ΔU = Q − τ = 800 − 300.', '<b>+500 J</b>: temperatura sobe.'] },
    { t: 'Uma bolha de ar se forma no fundo de um lago, onde a pressão é de 3 atm, e sobe até a superfície (1 atm). Se a temperatura não mudar, o volume da bolha:', a: ['triplica', 'cai a um terço', 'não muda', 'dobra', 'quadruplica'], c: 0, r: ['Isotérmica: p₁V₁ = p₂V₂.', '3 × V = 1 × V₂ → <b>3 vezes maior</b>.'] }
  ];
  const dificil = [
    { t: 'Um gás ocupa 2 L a 27 °C e 1 atm. É aquecido a 327 °C e sua pressão vai a 3 atm. O novo volume é de aproximadamente:', a: ['1,33 L', '4 L', '0,67 L', '6 L', '24 L'], c: 0, r: ['Em kelvin: 300 K e 600 K. p₁V₁/T₁ = p₂V₂/T₂.', 'V₂ = 2 × 1 × 600/(3 × 300) = <b>1,33 L</b>.'], armadilha: 'Usar 27 e 327 sem converter.' },
    { t: 'Um gás a 1 × 10⁵ Pa (constante) se expande de 2 L para 5 L, recebendo 750 J de calor. A variação de sua energia interna é:', a: ['450 J', '1 050 J', '300 J', '750 J', '−450 J'], c: 0, r: ['τ = p·ΔV = 10⁵ × 3 × 10⁻³ = 300 J.', 'ΔU = 750 − 300 = <b>450 J</b>.'] },
    { t: 'Num gráfico p × V, um gás percorre um ciclo retangular com pressões de 2 × 10⁵ e 4 × 10⁵ Pa e volumes de 0,01 e 0,03 m³. O trabalho por ciclo é:', a: ['4 000 J', '8 000 J', '12 000 J', '2 000 J', '0'], c: 0, r: ['Trabalho do ciclo = área interna.', 'Δp × ΔV = 2 × 10⁵ × 0,02 = <b>4 000 J</b>.'] },
    { t: 'Uma máquina real opera entre 500 K e 300 K e atinge 80% do rendimento de Carnot. Seu rendimento é:', a: ['32%', '40%', '80%', '60%', '48%'], c: 0, r: ['Carnot: 1 − 300/500 = 40%.', '80% de 40% = <b>32%</b>.'] },
    { t: 'Numa expansão adiabática, um gás realiza 200 J de trabalho. A variação de sua energia interna e o que acontece com a temperatura são:', a: ['−200 J; a temperatura cai', '+200 J; a temperatura sobe', '0; a temperatura não muda', '−200 J; a temperatura sobe', '+200 J; a temperatura cai'], c: 0, r: ['Adiabática: Q = 0 → ΔU = −τ.', '<b>−200 J</b>: o gás esfria.'] },
    { t: 'Numa expansão isotérmica, um gás ideal recebe 300 J de calor. O trabalho que ele realiza é:', a: ['300 J', '0', '−300 J', '600 J', '150 J'], c: 0, r: ['Isotérmica: ΔU = 0.', 'Q = τ = <b>300 J</b>.'] },
    { t: 'Um refrigerador retira 300 J do interior usando 100 J de trabalho por ciclo. O calor jogado no ambiente e a eficiência são:', a: ['400 J e 3', '200 J e 3', '400 J e 0,33', '300 J e 1', '100 J e 3'], c: 0, r: ['Q₁ = Q₂ + τ = 400 J.', 'e = Q₂/τ = 300/100 = <b>3</b>.'] },
    { t: 'Um inventor anuncia um motor que opera entre 400 K e 300 K com rendimento de 40%. A afirmação é:', a: ['impossível, pois o máximo (Carnot) é 25%', 'possível, abaixo do limite de 75%', 'possível, se não houver atrito', 'impossível, pois o máximo é 0%', 'possível, porque 40% é menor que 100%'], c: 0, r: ['Carnot: 1 − 300/400 = 25%.', '40% &gt; 25%: <b>impossível</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2015 · Questão 63', 'Uma pessoa abre sua geladeira, verifica o que há dentro e depois fecha a porta dessa geladeira. Em seguida, ela tenta abrir a geladeira novamente, mas só consegue fazer isso depois de exercer uma força mais intensa do que a habitual.\n\nA dificuldade extra para reabrir a geladeira ocorre porque o(a)',
      ['Volume de ar dentro da geladeira diminuiu.', 'Motor da geladeira está funcionando com potência máxima.', 'Força exercida pelo imã fixado na porta da geladeira aumenta.', 'Pressão no interior da geladeira está abaixo da pressão externa.', 'Temperatura no interior da geladeira é inferior ao valor existente antes de ela ser aberta.'], 3,
      ['Com a porta aberta, entra ar da cozinha, mais quente. Fechada, esse ar esfria a volume constante.', 'p/T constante: a pressão interna cai e fica <b>abaixo da externa</b>, que empurra a porta. Resposta: D.'], 'Escolher E: a temperatura volta ao valor de antes; o que explica a força é a diferença de pressão.'),
    cursoMM.real('ENEM 2020 · Questão 105', 'Os manuais de refrigerador apresentam a recomendação de que o equipamento não deve ser instalado próximo a fontes de calor, como fogão e aquecedores, ou em local onde incida diretamente a luz do sol. A instalação em local inadequado prejudica o funcionamento do refrigerador e aumenta o consumo de energia.\n\nO não atendimento dessa recomendação resulta em aumento do consumo de energia porque',
      ['O fluxo de calor por condução no condensador sofre considerável redução.', 'A temperatura da substância refrigerante no condensador diminui mais rapidamente.', 'O fluxo de calor promove significativa elevação da temperatura no interior do refrigerador.', 'A liquefação da substância refrigerante no condensador exige mais trabalho do compressor.', 'As correntes de convecção nas proximidades do condensador ocorrem com maior dificuldade.'], 3,
      ['No condensador, o refrigerante comprimido se liquefaz liberando calor para o ambiente.', 'Com o ambiente mais quente, liberar esse calor fica mais difícil: o compressor precisa comprimir mais, <b>realizando mais trabalho</b>. Resposta: D.']),
    cursoMM.real('ENEM 2015 · Questão 57', 'O ar atmosférico pode ser utilizado para armazenar o excedente de energia gerada no sistema elétrico, diminuindo seu desperdício, por meio do seguinte processo: água e gás carbônico são inicialmente removidos do ar atmosférico e a massa de ar restante é resfriada ate −198°C. Presente na proporção de 78% dessa massa de ar, o nitrogênio gasoso é liquefeito, ocupando um volume 700 vezes menor. A energia excedente do sistema elétrico é utilizada nesse processo, sendo parcialmente recuperada quando o nitrogênio líquido, exposto à temperatura ambiente, entra em ebulição e se expande, fazendo girar turbinas que convertem energia mecânica em energia elétrica.\n\nMACHADO, R. Disponível em: www.correiobraziliense.com.br. Acesso em: 9 set. 2013 (adaptado).\n\nNo processo descrito, o excedente de energia elétrica é armazenado pela',
      ['Expansão do nitrogênio durante a ebulição.', 'Absorção de calor pelo nitrogênio durante a ebulição.', 'Realização de trabalho sobre o nitrogênio durante a liquefação.', 'Retirada de água e gás carbônico da atmosfera antes do resfriamento.', 'Liberação de calor do nitrogênio para a vizinhança durante a liquefação'], 2,
      ['A energia elétrica é gasta para resfriar e comprimir o nitrogênio até liquefazê-lo: ela entra como <b>trabalho realizado sobre o gás</b>.', 'Na ebulição e expansão, essa energia é devolvida às turbinas. Resposta: C.'], 'Escolher A: a expansão é quando a energia é recuperada, não armazenada.')
  ];

  cursoMM.definir('termodinamica', {
    rotulo: 'Física · Módulo 5 · Curso completo', titulo: 'Termodinâmica', icone: '🚂',
    abre: 'Gases ideais e as transformações (isotérmica, isobárica, isocórica), a 1ª lei e o trabalho de um gás, adiabáticas, máquinas térmicas, rendimento de Carnot e a 2ª lei, refrigeradores.',
    caps: [['c1', '🎈', 'Gases ideais', 15], ['c2', '🔥', 'A 1ª lei da termodinâmica', 16], ['c3', '🚂', 'Máquinas térmicas e a 2ª lei', 16], ['c4', '❄️', 'Refrigeradores e o sentido do calor', 14]],
    paginas, sims, basico, enem, dificil, reais,
    final: [basico[3], basico[4], enem[0], enem[4], enem[5], enem[6], dificil[0], dificil[1], dificil[7], reais[0]],
    revisao: { centro: 'TERMO', mapa: [['pV/T', 'constante, T em kelvin'], ['ΔU = Q − τ', '1ª lei'], ['τ = p·ΔV', 'área no gráfico p × V'], ['Adiabática', 'comprime esquenta'], ['Q₁ = τ + Q₂', 'máquina térmica'], ['η<sub>Carnot</sub>', '1 − T<sub>f</sub>/T<sub>q</sub>'], ['Refrigerador', 'Q₁ = Q₂ + τ']],
      resumo: [['Isotérmica', 'pV constante; ΔU = 0; Q = τ'], ['Isobárica', 'V/T constante'], ['Isocórica', 'p/T constante; τ = 0'], ['Adiabática', 'Q = 0; ΔU = −τ'], ['Ciclo', 'trabalho = área interna'], ['2ª lei', 'nenhum motor com 100%'], ['Porta da geladeira aberta', 'esquenta a cozinha']],
      armadilhas: ['Usar °C em vez de kelvin nas leis dos gases e no Carnot.', 'Errar o sinal do trabalho (expansão é positivo, compressão é negativo).', 'Achar que a geladeira "produz frio".', 'Achar que motor sem atrito chega a 100%.', 'Confundir rendimento real com o de Carnot.'] }
  });
})();
