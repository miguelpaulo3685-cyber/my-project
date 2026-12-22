(() => {
  const { COR, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const botoes = (nome, lista) => `<div class="au-atalhos" role="group" aria-label="${nome}">${lista.map(([v, t]) => `<button type="button" data-${nome}="${v}">${t}</button>`).join('')}</div>`;
  const trio = (ids) => `<div class="cr-trio">${ids.map(([id, rot]) => `<div><small>${rot}</small><span class="cr-num" id="${id}"></span></div>`).join('')}</div>`;
  const escolher = (raiz, nome, valor) => raiz.querySelectorAll(`[data-${nome}]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[nome] === String(valor))));
  const reais$ = v => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const TARIFA = 0.8;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Potência e energia: o kWh</h1>
      <p class="au-abre">Um secador de 2 000 W gasta mais que uma geladeira de 150 W? Depende de quanto tempo cada um fica ligado. A conta de luz não cobra potência: cobra energia.</p></header>
      <section class="au-bloco"><h2>Potência é rapidez; energia é quantidade</h2>
        <p><b>Potência</b> (P, em watts) diz quanta energia o aparelho usa <b>por segundo</b>: 1 W = 1 J/s. <b>Energia</b> é potência vezes tempo: <b>E = P · Δt</b>. Nas tomadas, lembre também que P = U · i.</p>
        <p>A conta de luz usa o <b>quilowatt-hora</b>: a energia de um aparelho de 1 000 W ligado durante 1 hora. Como 1 h = 3 600 s, <b>1 kWh = 1 000 × 3 600 = 3,6 × 10⁶ J</b>.</p>
        <p><b>Exemplo 1 (resolvido).</b> Lâmpada de 60 W, 5 h por dia, 30 dias: E = 0,06 kW × 5 h × 30 = <b>9 kWh</b>.</p>
        <p><b>Exemplo 2 (sua vez).</b> Micro-ondas de 1 200 W, 10 minutos por dia, 30 dias: 1,2 kW × (10/60) h × 30 = … (resposta: 6 kWh).</p></section>
      <section class="cr-sim" aria-label="Consumo de um aparelho"><h3>Quanto um aparelho gasta no mês</h3>
        <p class="pista">Antes de mexer: o chuveiro 15 minutos por dia ou a TV 5 horas por dia, qual pesa mais na conta?</p>
        ${botoes('apa', [['chuveiro', 'Chuveiro 5 500 W'], ['tv', 'TV 100 W'], ['led', 'Lâmpada LED 9 W'], ['ar', 'Ar-condicionado 1 500 W'], ['secador', 'Secador 2 000 W']])}
        ${ctl('e1-h', 'Horas por dia', 0.25, 12, 1, 0.25)}
        ${trio([['e1-p', 'Potência'], ['e1-e', 'Energia no mês'], ['e1-r', 'Custo (tarifa EXEMPLO)']])}
        <div class="au-recado" id="e1-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Cuidado com as unidades</h2>
        <ul class="au-pegadinhas"><li>Minutos viram horas antes de multiplicar: 15 min = 0,25 h.</li><li>W viram kW: 5 500 W = 5,5 kW.</li><li>kWh é energia, não potência. "kW por hora" não existe.</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> E = P · Δt. Em kWh: potência em kW vezes horas. 1 kWh = 3,6 × 10⁶ J.</p></section>
      ${P(perg('Um aparelho de 1 000 W ligado por 2 horas consome:', ['2 kWh', '2 000 kWh', '0,5 kWh', '500 W'], 0, '1 kW × 2 h.') + perg('Na conta de luz, o kWh mede:', ['energia', 'potência', 'corrente', 'tensão'], 0, 'kW × h = energia.'))}`,

    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>A conta de luz e onde economizar</h1>
      <p class="au-abre">Revisão: energia no mês = potência (kW) × horas por dia × dias. Agora, a casa inteira: quem é o vilão da conta e quais economias valem a pena.</p></header>
      <section class="cr-sim" aria-label="Consumo de uma casa"><h3>Monte a casa</h3>
        <p class="pista">Antes de mexer: qual aparelho você acha que pesa mais na conta de uma família de 4 pessoas?</p>
        <div class="au-atalhos" role="group" aria-label="Aparelhos" id="e2-lista"></div>
        <svg id="e2-svg" viewBox="0 0 320 30" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['e2-e', 'Consumo no mês'], ['e2-r', 'Conta (tarifa EXEMPLO)'], ['e2-v', 'Maior gasto']])}
        <div class="au-recado" id="e2-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Lendo a conta</h2>
        <p>O medidor acumula kWh, como o hodômetro de um carro. O consumo do mês é a <b>leitura atual menos a anterior</b>: 4 700 − 4 520 = 180 kWh. A conta é o consumo vezes a tarifa (mais impostos).</p>
        <p><b>Bandeiras tarifárias:</b> quando falta chuva, as hidrelétricas produzem menos e o país liga <b>termelétricas</b>, mais caras e poluentes. A bandeira amarela ou vermelha acrescenta um valor a cada kWh.</p>
        <p><b>Exemplo (resolvido).</b> 4 pessoas, banho de 10 min cada, chuveiro de 5 000 W: 5 kW × (40/60) h × 30 = <b>100 kWh</b> por mês, só de banho.</p></section>
      <section class="au-bloco"><h2>Economias que funcionam</h2>
        <ul class="au-pegadinhas"><li>Banho mais curto e chave em "verão" quando der: o chuveiro costuma ser o maior gasto.</li><li>Trocar lâmpadas incandescentes por LED: a mesma luz com cerca de 1/6 da potência.</li><li>Geladeira longe do fogão e do sol, porta bem fechada.</li><li>Tirar da tomada o que fica em espera (<i>standby</i>): pouco por aparelho, mas ligado 720 h por mês.</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> pesa na conta quem tem potência alta ou fica muito tempo ligado. Consumo do mês = leitura atual − anterior.</p></section>
      ${P(perg('Leitura anterior 3 250 kWh, atual 3 400 kWh, tarifa R$ 0,80 por kWh. A conta (sem impostos) é:', ['R$ 120,00', 'R$ 2 720,00', 'R$ 150,00', 'R$ 187,50'], 0, '150 kWh × 0,80.') + perg('A bandeira vermelha costuma ser acionada quando:', ['falta chuva e as termelétricas, mais caras, são ligadas', 'chove demais', 'o consumo das casas cai', 'as usinas solares param à noite'], 0, 'Com reservatórios baixos, a energia fica mais cara de produzir.'))}`,

    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Eficiência e rendimento</h1>
      <p class="au-abre">Revisão: na conta, pesa potência × tempo. Agora, a mesma tarefa com menos energia. Uma lâmpada incandescente transforma a maior parte da energia em calor; a LED faz a mesma luz gastando muito menos.</p></header>
      <section class="au-bloco"><h2>Rendimento: η = útil / total</h2>
        <p>Nenhuma máquina aproveita 100%. <b>Rendimento</b> é a parte útil sobre o total recebido: <b>η = P<sub>útil</sub> / P<sub>total</sub></b>. O resto vira, quase sempre, calor. Um motor que recebe 500 W e entrega 400 W de trabalho tem η = 80%.</p>
        <p>Para lâmpadas, a medida é a <b>eficiência luminosa</b>: lúmens (quantidade de luz) por watt. Incandescente: cerca de 15 lm/W; fluorescente: cerca de 60 a 75 lm/W; LED: 90 a 110 lm/W.</p>
        <p><b>Exemplo 1 (resolvido).</b> LED de 15 W que emite 1 500 lm: 1 500/15 = <b>100 lm/W</b>.</p>
        <p><b>Exemplo 2 (sua vez).</b> Um elevador recebe 10 kW e sobe 800 kg por 15 m em 20 s (g = 10 m/s²). Potência útil = m·g·h/t = 800 × 10 × 15/20 = … (resposta: 6 000 W, rendimento de 60%).</p></section>
      <section class="cr-sim" aria-label="Comparar lâmpadas"><h3>A mesma luz (cerca de 800 lm) com três lâmpadas</h3>
        <p class="pista">Antes de mexer: a LED gasta metade, um terço ou um sexto da incandescente?</p>
        ${botoes('lam', [['inc', 'Incandescente 60 W'], ['flu', 'Fluorescente 14 W'], ['led', 'LED 9 W']])}
        ${ctl('e3-h', 'Horas acesa por dia', 1, 12, 5)}
        ${trio([['e3-ef', 'Eficiência'], ['e3-ano', 'Energia no ano'], ['e3-calor', 'Vira calor']])}
        <div class="au-recado" id="e3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Selo Procel e etiqueta do Inmetro</h2>
        <p>A etiqueta vai de <b>A</b> (mais eficiente) a E ou G e informa o consumo em kWh por mês. Entre duas geladeiras do mesmo tamanho, a de classe A faz o mesmo serviço gastando menos.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> η = útil/total; o resto vira calor. Lâmpadas: lúmens por watt. Mesma luz, menos watts = mais eficiente.</p></section>
      ${P(perg('Uma lâmpada incandescente de 40 W emite 600 lm e uma fluorescente de 8 W também emite 600 lm. A incandescente é:', ['menos eficiente: mesma luz com 5 vezes mais potência', 'mais eficiente, porque gasta mais', 'igualmente eficiente', 'mais eficiente, porque esquenta'], 0, '15 lm/W contra 75 lm/W.') + perg('Um motor recebe 2 000 W e entrega 1 500 W de potência mecânica. Seu rendimento é:', ['75%', '133%', '25%', '50%'], 0, '1 500/2 000.'))}`,

    c4: `<header><div class="au-trilha">Aprender · Capítulo 4</div><h1>Geração e transmissão</h1>
      <p class="au-abre">Revisão: rendimento é útil sobre total. A energia da sua tomada pode ter nascido numa hidrelétrica a centenas de quilômetros. Como ela chega sem se perder pelo caminho?</p></header>
      <section class="au-bloco"><h2>De onde vem a energia</h2>
        <p>Quase toda usina gira um <b>gerador</b> (indução eletromagnética). Hidrelétrica: energia potencial da água → cinética → elétrica; potência ≈ η · (massa de água por segundo) · g · altura. Termelétrica: queima combustível, ferve água e o vapor gira a turbina. Eólica: o vento gira a turbina. Solar fotovoltaica: a luz gera corrente direto na placa, sem turbina.</p>
        <p><b>Exemplo 1 (resolvido).</b> 100 m³/s de água (100 000 kg/s) caindo 50 m, com 80% de rendimento: P = 0,8 × 100 000 × 10 × 50 = <b>40 MW</b>.</p>
        <p><b>Painel solar:</b> potência = irradiância × área × eficiência. Com 1 000 W/m² e 20%, cada m² dá 200 W.</p></section>
      <section class="cr-sim" aria-label="Transmissão de energia"><h3>Mande 100 MW por uma linha de 1 Ω</h3>
        <p class="pista">Antes de mexer: com a tensão 10 vezes maior, a perda na linha cai 10 vezes ou mais?</p>
        ${botoes('tx', [['13800', '13,8 kV'], ['138000', '138 kV'], ['500000', '500 kV']])}
        ${trio([['e4-i', 'Corrente na linha'], ['e4-p', 'Perda (R·i²)'], ['e4-pct', 'Perdido']])}
        <div class="au-recado" id="e4-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Por que alta tensão</h2>
        <p>A usina entrega uma potência P. Como <b>P = U · i</b>, quanto maior a tensão, menor a corrente. A perda nos fios é <b>R · i²</b>: corrente 10 vezes menor, perda <b>100 vezes</b> menor. Por isso a energia viaja a centenas de milhares de volts.</p>
        <p>Quem sobe e desce a tensão é o <b>transformador</b>: <b>U₁/U₂ = N₁/N₂</b> (razão das espiras). Ideal, ele não cria energia: <b>U₁·i₁ = U₂·i₂</b>. Só funciona com corrente alternada.</p>
        <p><b>Exemplo 2 (sua vez).</b> Transformador ideal com 220 V e 2 A na entrada e 11 V na saída: i₂ = 220 × 2 / 11 = … (resposta: 40 A).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> alta tensão → corrente baixa → perda R·i² pequena. Transformador: U₁/U₂ = N₁/N₂ e U₁i₁ = U₂i₂.</p></section>
      ${P(perg('A energia é transmitida em alta tensão principalmente para:', ['diminuir a corrente e as perdas por efeito Joule', 'aumentar a corrente', 'aumentar a potência da usina', 'evitar raios'], 0, 'Perda = R·i².') + perg('Um transformador tem 100 espiras no primário e 2 000 no secundário. Com 110 V na entrada, a saída é:', ['2 200 V', '5,5 V', '110 V', '20 V'], 0, 'U₂ = 110 × 2 000/100.'))}`
  };

  const APARELHOS = { chuveiro: [5500, 'chuveiro'], tv: [100, 'TV'], led: [9, 'lâmpada LED'], ar: [1500, 'ar-condicionado'], secador: [2000, 'secador'] };
  const CASA = [['chuveiro', 'Chuveiro (40 min/dia)', 5000, 40 / 60], ['geladeira', 'Geladeira (média 8 h/dia)', 150, 8], ['tv', 'TV (5 h/dia)', 100, 5], ['lampadas', '6 lâmpadas LED (5 h/dia)', 54, 5], ['ar', 'Ar-condicionado (6 h/dia)', 1500, 6], ['ferro', 'Ferro (2 h por semana)', 1000, 2 / 7], ['standby', 'Aparelhos em espera (24 h)', 15, 24]];
  const LAMPADAS = { inc: [60, 'incandescente', 0.9], flu: [14, 'fluorescente', 0.75], led: [9, 'LED', 0.6] };

  const sims = {
    c1(raiz) {
      let apa = 'chuveiro';
      const h = $(raiz, 'e1-h');
      const des = () => {
        const H = +h.value, [w, nome] = APARELHOS[apa], e = w / 1000 * H * 30;
        $(raiz, 'e1-h-o').textContent = H < 1 ? br(H * 60, 0) + ' min' : br(H, 2) + ' h';
        $(raiz, 'e1-p').textContent = br(w, 0) + ' W'; $(raiz, 'e1-e').textContent = br(e, 1) + ' kWh'; $(raiz, 'e1-r').textContent = reais$(e * TARIFA);
        $(raiz, 'e1-recado').textContent = `E = ${br(w / 1000, 3)} kW × ${br(H, 2)} h × 30 dias = ${br(e, 1)} kWh. ` + (apa === 'led' ? 'Potência pequena: mesmo muitas horas, quase nada na conta.' : apa === 'chuveiro' ? 'Potência enorme: 15 minutos por dia já pesam mais que muitos aparelhos juntos.' : `Compare com o chuveiro e com a lâmpada LED.`);
        escolher(raiz, 'apa', apa);
      };
      raiz.querySelectorAll('[data-apa]').forEach(b => b.addEventListener('click', () => { apa = b.dataset.apa; des(); }));
      h.addEventListener('input', des); des();
    },
    c2(raiz) {
      const ligado = new Set(['chuveiro', 'geladeira', 'tv', 'lampadas', 'standby']);
      const lista = $(raiz, 'e2-lista');
      lista.innerHTML = CASA.map(([id, nome]) => `<button type="button" data-casa="${id}">${nome}</button>`).join('');
      const des = () => {
        const itens = CASA.filter(([id]) => ligado.has(id)).map(([id, nome, w, h]) => [nome, w / 1000 * h * 30]);
        const total = itens.reduce((s, x) => s + x[1], 0), maior = itens.slice().sort((a, b) => b[1] - a[1])[0];
        const cores = [COR.vermelho, COR.azul, COR.verde, COR.amarelo, COR.roxo, COR.cinza, '#c9783d'];
        let x = 10;
        $(raiz, 'e2-svg').innerHTML = total ? itens.map(([, e], k) => { const w = e / total * 300, r = `<rect x="${x}" y="5" width="${Math.max(0, w - 1)}" height="20" fill="${cores[k % cores.length]}"/>`; x += w; return r; }).join('') : '';
        $(raiz, 'e2-e').textContent = br(total, 0) + ' kWh'; $(raiz, 'e2-r').textContent = reais$(total * TARIFA); $(raiz, 'e2-v').textContent = maior ? maior[0].split(' (')[0] : '—';
        $(raiz, 'e2-recado').textContent = maior ? `${maior[0].split(' (')[0]}: ${br(maior[1], 0)} kWh, ${br(maior[1] / total * 100, 0)}% da conta. Desligue e ligue aparelhos para ver quem pesa.` : 'Ligue algum aparelho.';
        raiz.querySelectorAll('[data-casa]').forEach(b => b.setAttribute('aria-pressed', String(ligado.has(b.dataset.casa))));
      };
      raiz.querySelectorAll('[data-casa]').forEach(b => b.addEventListener('click', () => { if (ligado.has(b.dataset.casa)) ligado.delete(b.dataset.casa); else ligado.add(b.dataset.casa); des(); }));
      des();
    },
    c3(raiz) {
      let lam = 'inc';
      const h = $(raiz, 'e3-h');
      const des = () => {
        const H = +h.value, [w, nome, calor] = LAMPADAS[lam], ano = w / 1000 * H * 365;
        $(raiz, 'e3-h-o').textContent = H + ' h';
        $(raiz, 'e3-ef').textContent = br(800 / w, 0) + ' lm/W'; $(raiz, 'e3-ano').textContent = br(ano, 1) + ' kWh'; $(raiz, 'e3-calor').textContent = br(calor * 100, 0) + '%';
        $(raiz, 'e3-recado').textContent = lam === 'inc' ? `A incandescente gasta ${br(ano, 1)} kWh por ano e transforma cerca de 90% em calor. Troque para LED e compare.` : `A ${nome} faz a mesma luz com ${br(w / 60 * 100, 0)}% da potência da incandescente: economia de ${br(60 / 1000 * H * 365 - ano, 1)} kWh por ano, por lâmpada.`;
        escolher(raiz, 'lam', lam);
      };
      raiz.querySelectorAll('[data-lam]').forEach(b => b.addEventListener('click', () => { lam = b.dataset.lam; des(); }));
      h.addEventListener('input', des); des();
    },
    c4(raiz) {
      let U = 13800;
      const des = () => {
        const Pw = 100e6, R = 1, i = Pw / U, perda = R * i * i;
        $(raiz, 'e4-i').textContent = br(i, 0) + ' A'; $(raiz, 'e4-p').textContent = br(perda / 1e6, perda < 1e6 ? 2 : 1) + ' MW'; $(raiz, 'e4-pct').textContent = br(perda / Pw * 100, 2) + '%';
        $(raiz, 'e4-recado').textContent = `i = P/U = 100 MW / ${br(U / 1000, 1)} kV = ${br(i, 0)} A. Perda = R·i² = ${br(perda / 1e6, 2)} MW. ` + (U === 13800 ? 'Mais da metade se perderia em calor: inviável. Suba a tensão.' : 'Com 10 vezes mais tensão, a corrente cai 10 vezes e a perda cai 100 vezes.');
        escolher(raiz, 'tx', U);
      };
      raiz.querySelectorAll('[data-tx]').forEach(b => b.addEventListener('click', () => { U = +b.dataset.tx; des(); }));
      des();
    }
  };

  const basico = [
    { t: 'Um aparelho de 1 000 W ligado por 2 h consome:', a: ['2 kWh', '2 000 kWh', '500 Wh', '0,5 kWh'], c: 0, r: ['E = 1 kW × 2 h.', '<b>2 kWh</b>.'] },
    { t: 'Uma lâmpada de 60 W acesa 5 h por dia durante 30 dias consome:', a: ['9 kWh', '300 kWh', '9 000 kWh', '1,8 kWh'], c: 0, r: ['0,06 kW × 5 h × 30.', '<b>9 kWh</b>.'], armadilha: 'Esquecer de passar 60 W para 0,06 kW.' },
    { t: '1 kWh equivale a:', a: ['3,6 × 10⁶ J', '1 000 J', '3 600 J', '60 000 J'], c: 0, r: ['1 000 W × 3 600 s.', '<b>3,6 × 10⁶ J</b>.'] },
    { t: 'Com tarifa de R$ 0,80 por kWh, um consumo de 150 kWh custa (sem impostos):', a: ['R$ 120,00', 'R$ 187,50', 'R$ 150,80', 'R$ 12,00'], c: 0, r: ['150 × 0,80.', '<b>R$ 120,00</b>.'] },
    { t: 'Um aparelho ligado em 220 V puxa 5 A. Sua potência é:', a: ['1 100 W', '44 W', '225 W', '215 W'], c: 0, r: ['P = U · i.', '<b>1 100 W</b>.'] },
    { t: 'Um motor recebe 500 W e entrega 400 W de potência útil. Seu rendimento é:', a: ['80%', '125%', '20%', '90%'], c: 0, r: ['η = 400/500.', '<b>80%</b>.'] },
    { t: 'Para a mesma luz (cerca de 800 lm), qual lâmpada consome menos energia?', a: ['LED de 9 W', 'incandescente de 60 W', 'fluorescente de 14 W', 'todas iguais'], c: 0, r: ['Mesma luz: a de menor potência gasta menos.', '<b>LED</b>.'] },
    { t: 'Uma lâmpada de 15 W emite 1 500 lm. Sua eficiência luminosa é:', a: ['100 lm/W', '22 500 lm/W', '0,01 lm/W', '1 515 lm/W'], c: 0, r: ['1 500/15.', '<b>100 lm/W</b>.'] },
    { t: 'Um transformador tem 100 espiras no primário e 2 000 no secundário. Com 110 V na entrada, a saída é:', a: ['2 200 V', '5,5 V', '110 V', '22 000 V'], c: 0, r: ['U₂/U₁ = N₂/N₁ = 20.', '<b>2 200 V</b>.'] },
    { t: 'Um aparelho em espera (standby) consome 5 W, 24 h por dia, num mês de 30 dias. Isso dá:', a: ['3,6 kWh', '150 kWh', '0,12 kWh', '36 kWh'], c: 0, r: ['0,005 kW × 720 h.', '<b>3,6 kWh</b>.'] },
    { t: 'Um micro-ondas de 1 200 W é usado 10 minutos por dia durante 30 dias. O consumo é:', a: ['6 kWh', '360 kWh', '12 kWh', '0,2 kWh'], c: 0, r: ['1,2 kW × (10/60) h × 30.', '<b>6 kWh</b>.'], armadilha: 'Multiplicar por 10 h em vez de 1/6 h.' },
    { t: 'Se a corrente numa linha de transmissão dobra, a perda por efeito Joule nos fios:', a: ['quadruplica', 'dobra', 'cai pela metade', 'não muda'], c: 0, r: ['Perda = R·i².', '(2i)² = 4i²: <b>quadruplica</b>.'] }
  ];
  const enem = [
    { t: 'Numa casa com 4 pessoas, cada uma toma um banho de 10 minutos por dia num chuveiro de 5 000 W. Em 30 dias, só o chuveiro consome:', a: ['100 kWh', '600 kWh', '25 kWh', '6 000 kWh', '1 200 kWh'], c: 0, r: ['40 min por dia = 2/3 h.', '5 kW × 2/3 h × 30 = <b>100 kWh</b>.'] },
    { t: 'Uma escola troca 10 lâmpadas incandescentes de 60 W por LED de 9 W, que dão a mesma luz. As lâmpadas ficam acesas 5 h por dia. Em 30 dias, a economia é de:', a: ['76,5 kWh', '90 kWh', '13,5 kWh', '7,65 kWh', '510 kWh'], c: 0, r: ['Economia por lâmpada: 51 W; total: 510 W = 0,51 kW.', '0,51 × 5 × 30 = <b>76,5 kWh</b>.'] },
    { t: 'A energia das usinas é transmitida em tensões muito altas porque, para a mesma potência:', a: ['a corrente fica menor e a perda por efeito Joule nos fios cai muito', 'a corrente fica maior e a energia chega mais rápido', 'os fios esquentam mais e conduzem melhor', 'a potência da usina aumenta', 'o transformador produz energia extra'], c: 0, r: ['P = U·i: U alta → i baixa.', 'Perda = R·i²: <b>cai com o quadrado da corrente</b>.'] },
    { t: 'O medidor de uma casa marcava 4 520 kWh no mês passado e marca 4 700 kWh agora. Com tarifa de R$ 0,75 por kWh, a conta (sem impostos) é:', a: ['R$ 135,00', 'R$ 3 525,00', 'R$ 180,75', 'R$ 240,00', 'R$ 13,50'], c: 0, r: ['Consumo: 4 700 − 4 520 = 180 kWh.', '180 × 0,75 = <b>R$ 135,00</b>.'] },
    { t: 'Entre duas geladeiras do mesmo tamanho, uma com selo Procel classe A e outra classe D, a de classe A:', a: ['faz o mesmo serviço consumindo menos energia', 'gela mais rápido, consumindo mais', 'tem potência maior', 'só funciona em 220 V', 'dispensa o compressor'], c: 0, r: ['A etiqueta compara a eficiência.', 'Classe A: <b>menos kWh por mês</b> para o mesmo serviço.'] },
    { t: 'Numa usina hidrelétrica, a sequência de transformações de energia é:', a: ['potencial gravitacional → cinética → elétrica', 'química → térmica → elétrica', 'térmica → cinética → elétrica', 'nuclear → térmica → elétrica', 'elétrica → cinética → potencial'], c: 0, r: ['A água desce (perde energia potencial), ganha velocidade e gira a turbina.', 'O gerador transforma o giro em <b>energia elétrica</b>.'] },
    { t: 'Um painel solar de 1 m² recebe 1 000 W/m² de luz do Sol e tem eficiência de 20%. A potência elétrica que ele fornece é:', a: ['200 W', '1 000 W', '20 W', '5 000 W', '800 W'], c: 0, r: ['Potência recebida: 1 000 W.', '20% de 1 000 = <b>200 W</b>.'] },
    { t: 'Um carregador de celular esquecido na tomada consome 0,5 W o tempo todo. Em um ano (8 760 h), isso dá cerca de:', a: ['4,4 kWh', '4 380 kWh', '0,44 kWh', '44 kWh', '438 kWh'], c: 0, r: ['0,5 W × 8 760 h = 4 380 Wh.', '≈ <b>4,4 kWh</b>: pouco sozinho, mas são vários aparelhos em casa.'] },
    { t: 'A bandeira tarifária vermelha encarece a conta porque:', a: ['a falta de chuva obriga a ligar mais termelétricas, de geração mais cara', 'chove demais e as hidrelétricas transbordam', 'o consumo das casas diminui', 'as linhas de transmissão ficam mais curtas', 'as usinas solares produzem demais'], c: 0, r: ['Reservatórios baixos → menos hidrelétrica.', 'As <b>termelétricas</b> custam mais.'] },
    { t: 'Um ar-condicionado de 1 500 W ligado 8 h por dia durante 30 dias consome, em relação a um ventilador de 100 W no mesmo uso:', a: ['360 kWh contra 24 kWh', '36 kWh contra 2,4 kWh', '1 500 kWh contra 100 kWh', '12 kWh contra 0,8 kWh', '360 kWh contra 240 kWh'], c: 0, r: ['1,5 × 8 × 30 = 360 kWh; 0,1 × 8 × 30 = 24 kWh.', 'O ar gasta <b>15 vezes mais</b>.'] },
    { t: 'Um secador de 2 000 W é usado 10 minutos por dia. Uma geladeira de 150 W tem o motor funcionando, em média, 8 h por dia. No mês (30 dias):', a: ['a geladeira consome mais: 36 kWh contra 10 kWh', 'o secador consome mais, porque tem mais potência', 'os dois consomem igual', 'o secador consome 60 kWh', 'a geladeira consome 3,6 kWh'], c: 0, r: ['Secador: 2 × (1/6) × 30 = 10 kWh. Geladeira: 0,15 × 8 × 30 = 36 kWh.', 'Potência maior não é consumo maior: o <b>tempo</b> pesa.'], armadilha: 'Comparar só as potências.' },
    { t: 'Uma lâmpada incandescente de 100 W tem rendimento luminoso de 5%. A cada segundo, ela transforma em calor:', a: ['95 J', '5 J', '100 J', '50 J', '0 J'], c: 0, r: ['100 W = 100 J/s; 5% vira luz.', '<b>95 J</b> por segundo viram calor.'] }
  ];
  const dificil = [
    { t: 'Uma linha de resistência 10 Ω transmite 100 MW em 500 kV. A potência perdida nos fios é:', a: ['0,4 MW', '4 MW', '0,04 MW', '40 MW', '2 MW'], c: 0, r: ['i = 100 × 10⁶ / 500 × 10³ = 200 A.', 'Perda = 10 × 200² = 400 000 W = <b>0,4 MW</b>.'] },
    { t: 'A mesma linha (10 Ω, 100 MW) passa a operar em 250 kV. A perda:', a: ['quadruplica, indo a 1,6 MW', 'dobra, indo a 0,8 MW', 'cai pela metade', 'não muda', 'fica 16 vezes maior'], c: 0, r: ['Tensão pela metade → corrente dobra (400 A).', 'Perda = 10 × 400² = <b>1,6 MW</b> (4 vezes mais).'] },
    { t: 'Um transformador ideal recebe 220 V e 2 A e entrega 11 V. A corrente na saída é:', a: ['40 A', '0,1 A', '2 A', '20 A', '4 A'], c: 0, r: ['Ideal: U₁·i₁ = U₂·i₂ → 440 = 11 · i₂.', 'i₂ = <b>40 A</b>.'] },
    { t: 'Numa hidrelétrica, passam 100 m³/s de água por uma queda de 50 m. Com rendimento de 80% (g = 10 m/s², 1 m³ de água = 1 000 kg), a potência elétrica é:', a: ['40 MW', '50 MW', '4 MW', '400 MW', '5 MW'], c: 0, r: ['Por segundo: 100 000 kg × 10 × 50 = 5 × 10⁷ J → 50 MW.', '80% de 50 MW = <b>40 MW</b>.'] },
    { t: 'Aquecer 200 L de água por dia de 20 °C a 40 °C (c = 4,2 J/(g·°C)) com chuveiro elétrico consome por mês (30 dias) cerca de:', a: ['140 kWh', '4,7 kWh', '1 400 kWh', '14 kWh', '470 kWh'], c: 0, r: ['Por dia: 200 000 g × 4,2 × 20 = 16,8 MJ ≈ 4,67 kWh (÷ 3,6 MJ).', '× 30 ≈ <b>140 kWh</b>, o que um aquecedor solar pode poupar.'] },
    { t: 'Um elevador com motor de 10 kW sobe 800 kg por 15 m em 20 s (g = 10 m/s²). Seu rendimento é:', a: ['60%', '80%', '40%', '75%', '6%'], c: 0, r: ['Potência útil = m·g·h/t = 800 × 10 × 15/20 = 6 000 W.', 'η = 6/10 = <b>60%</b>.'] },
    { t: 'Uma casa consome 200 kWh com tarifa de R$ 0,70 por kWh. Na bandeira vermelha, há um acréscimo de R$ 0,07 por kWh. A conta passa a ser (sem impostos):', a: ['R$ 154,00', 'R$ 140,07', 'R$ 14,00', 'R$ 168,00', 'R$ 147,00'], c: 0, r: ['Tarifa com bandeira: 0,77.', '200 × 0,77 = <b>R$ 154,00</b>.'] },
    { t: 'Um parque eólico de 30 MW funciona, em média, com 40% da potência máxima ao longo do ano (8 760 h). A energia anual gerada é de cerca de:', a: ['105 GWh', '263 GWh', '12 MWh', '1 050 GWh', '10,5 GWh'], c: 0, r: ['Potência média: 0,4 × 30 = 12 MW.', '12 MW × 8 760 h = 105 120 MWh ≈ <b>105 GWh</b>.'], armadilha: 'Usar a potência máxima o ano todo (263 GWh).' }
  ];

  const reais = [
    cursoMM.real('ENEM 2022 · Questão 93', 'Em 2017, foi inaugurado, no estado da Bahia, o Parque Solar Lapa, composto por duas usinas (Bom Jesus da Lapa e Lapa) e capaz de gerar cerca de 300 GWh de energia por ano. Considere que cada usina apresente potência igual a 75 MW, com o parque totalizando uma potência instalada de 150 MW. Considere ainda que a irradiância solar média é de 1 500 W/m² e que a eficiência dos painéis é de 20%.\n\nParque Solar Lapa entra em operação. Disponível em: www.canalbioenergia.com.br. Acesso em: 9 jun. 2022 (adaptado).\n\nNessas condições, a área total dos painéis solares que compõem o Parque Solar Lapa é mais próxima de:',
      ['1 000 000 m²', '500 000 m²', '250 000 m²', '100 000 m²', '20 000 m²'], 1,
      ['Cada m² recebe 1 500 W e entrega 20%: 300 W/m².', 'Área = 150 000 000 W / 300 W/m² = <b>500 000 m²</b>. Resposta: B.'], 'Esquecer a eficiência (100 000 m²) ou usar a potência de uma usina só (250 000 m²).'),
    cursoMM.real('ENEM 2012 · Questão 61', 'A eficiência das lâmpadas pode ser comparada utilizando a razão, considerada linear, entre a quantidade de luz produzida e o consumo. A quantidade de luz é medida pelo fluxo luminoso, cuja unidade é o lúmen (lm). O consumo está relacionado à potência elétrica da lâmpada que é medida em watt (W). Por exemplo, uma lâmpada incandescente de 40 W emite cerca de 600 lm, enquanto uma lâmpada fluorescente de 40 W emite cerca de 3 000 lm.\n\nDisponível em: http://tecnologia.terra.com.br. Acesso em: 29 fev. 2012 (adaptado).\n\nA eficiência de uma lâmpada incandescente de 40 W é',
      ['Maior que a de uma lâmpada fluorescente de 8 W, que produz menor quantidade de luz.', 'Maior que a de uma lâmpada fluorescente de 40 W, que produz menor quantidade de luz.', 'Menor que a de uma lâmpada fluorescente de 8 W, que produz a mesma quantidade de luz.', 'Menor que a de uma lâmpada fluorescente de 40 W, pois consome maior quantidade de energia.', 'Igual a de uma lâmpada fluorescente de 40 W, que consome a mesma quantidade de energia.'], 2,
      ['Incandescente: 600/40 = 15 lm/W. Fluorescente: 3 000/40 = 75 lm/W.', 'Uma fluorescente de 8 W emite 8 × 75 = 600 lm, a <b>mesma luz</b> com 5 vezes menos potência. Resposta: C.'], 'Escolher D: as duas de 40 W consomem a mesma energia.'),
    cursoMM.real('ENEM 2009 · Questão 30', 'É possível, com 1 litro de gasolina, usando todo o calor produzido por sua combustão direta, aquecer 200 litros de água de 20 °C a 55 °C. Pode-se efetuar esse mesmo aquecimento por um gerador de eletricidade, que consome 1 litro de gasolina por hora e fornece 110 V a um resistor de 11 Ω, imerso na água, durante um certo intervalo de tempo. Todo o calor liberado pelo resistor é transferido à água.\n\nConsiderando que o calor específico da água é igual a 4,19 J g⁻¹ °C⁻¹, aproximadamente qual a quantidade de gasolina consumida para o aquecimento de água obtido pelo gerador, quando comparado ao obtido a partir da combustão?',
      ['A quantidade de gasolina consumida é igual para os dois casos.', 'A quantidade de gasolina consumida pelo gerador é duas vezes maior que a consumida na combustão.', 'A quantidade de gasolina consumida pelo gerador é duas vezes menor que a consumida na combustão.', 'A quantidade de gasolina consumida pelo gerador é sete vezes maior que a consumida na combustão.', 'A quantidade de gasolina consumida pelo gerador é sete vezes menor que a consumida na combustão.'], 3,
      ['Calor necessário: 200 000 g × 4,19 × 35 ≈ 2,93 × 10⁷ J.', 'Potência do resistor: P = U²/R = 110²/11 = 1 100 W. Tempo: 2,93 × 10⁷ / 1 100 ≈ 26 700 s ≈ 7,4 h.', 'O gerador gasta 1 L por hora: cerca de 7,4 L, contra 1 L na queima direta: <b>sete vezes mais</b>. Resposta: D.'], 'Achar que a eletricidade é sempre mais eficiente: o gerador perde muita energia na conversão.'),
    cursoMM.real('ENEM 2021 · Questão 128', 'Carros elétricos estão cada vez mais baratos, no entanto, os órgãos governamentais e a indústria se preocupam com o tempo de recarga das baterias, que é muito mais lento quando comparado ao tempo gasto para encher o tanque de combustível. Portanto, os usuários de transporte individual precisam se conscientizar dos ganhos ambientais dessa mudança e planejar com antecedência seus percursos, pensando em pausas necessárias para recargas.\n\nApós realizar um percurso de 110km, um motorista pretende recarregar as baterias de seu carro elétrico, que tem um desempenho médio de 5,0 km/kWh, usando um carregador ideal que opera a uma tensão de 220 V e é percorrido por uma corrente de 20 A.\n\nQuantas horas são necessárias para recarregar a energia utilizadas nesse percurso?',
      ['0,005', '0,125', '2,5', '5,0', '8,0'], 3,
      ['Energia gasta: 110 ÷ 5 = 22 kWh.', 'Potência do carregador: 220 × 20 = 4 400 W = 4,4 kW.', 't = 22/4,4 = <b>5 h</b>. Resposta: D.'], 'Esquecer de passar W para kW.')
  ];

  cursoMM.definir('consumo-energia', {
    rotulo: 'Física · Módulo 7 · Curso completo', titulo: 'Potência elétrica e consumo', icone: '🧾',
    abre: 'Potência e energia (kWh), a conta de luz e onde economizar, eficiência e rendimento (lâmpadas, selo Procel), geração e transmissão em alta tensão.',
    caps: [['c1', '⚡', 'Potência e energia: o kWh', 14], ['c2', '🧾', 'A conta de luz e onde economizar', 14], ['c3', '💡', 'Eficiência e rendimento', 15], ['c4', '🏭', 'Geração e transmissão', 15]],
    paginas, sims, basico, enem, dificil, reais,
    final: [basico[1], basico[10], enem[0], enem[1], enem[3], enem[10], dificil[0], dificil[3], reais[0], reais[2]],
    revisao: { centro: 'CONSUMO', mapa: [['E = P·Δt', 'kW × horas = kWh'], ['1 kWh', '3,6 × 10⁶ J'], ['Conta', 'leitura atual − anterior'], ['η', 'útil / total'], ['Lâmpadas', 'lúmens por watt'], ['Transmissão', 'alta tensão, pouca perda'], ['Transformador', 'U₁/U₂ = N₁/N₂']],
      resumo: [['Minutos', 'divida por 60 antes'], ['W para kW', 'divida por 1 000'], ['Maior potência', 'não é maior consumo: veja o tempo'], ['LED × incandescente', 'mesma luz com ~1/6 da potência'], ['Perda na linha', 'R·i²'], ['Transformador ideal', 'U₁·i₁ = U₂·i₂'], ['Bandeira vermelha', 'termelétricas ligadas']],
      armadilhas: ['Multiplicar W por minutos e chamar de kWh.', 'Comparar aparelhos só pela potência.', 'Achar que o transformador aumenta a potência.', 'Esquecer a eficiência em painéis e usinas.', 'Confundir eficiência (lm/W) com consumo total.'] }
  });
})();
