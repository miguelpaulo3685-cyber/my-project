(() => {
  const { COR, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const botoes = (nome, lista) => `<div class="au-atalhos" role="group" aria-label="${nome}">${lista.map(([v, t]) => `<button type="button" data-${nome}="${v}">${t}</button>`).join('')}</div>`;
  const trio = (ids) => `<div class="cr-trio">${ids.map(([id, rot]) => `<div><small>${rot}</small><span class="cr-num" id="${id}"></span></div>`).join('')}</div>`;
  const escolher = (raiz, nome, valor) => raiz.querySelectorAll(`[data-${nome}]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[nome] === String(valor))));
  const horas = t => { const m = Math.round(t * 60); return Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0') + ' min'; };
  const hcurto = t => { const m = Math.round(t * 60); return Math.floor(m / 60) + 'h' + String(m % 60).padStart(2, '0'); };

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Velocidade média e unidades</h1>
      <p class="au-abre">O GPS diz que a viagem de 300 km leva 4 horas, mas você passou boa parte dela a 100 km/h. A conta não está errada: a velocidade média leva em conta as paradas, as subidas e o trânsito.</p></header>
      <section class="au-bloco"><h2>v<sub>m</sub> = Δs / Δt</h2>
        <p>Velocidade média é a <b>distância total dividida pelo tempo total</b>, incluindo paradas. Não importa como o carro andou em cada trecho.</p>
        <ul class="au-pegadinhas"><li><b>km/h ↔ m/s:</b> divida por 3,6 para ir de km/h a m/s; multiplique por 3,6 para voltar. 72 km/h = 20 m/s; 108 km/h = 30 m/s.</li><li>Tempo em horas e minutos: 1 h 30 min = 1,5 h; 20 min = 1/3 h.</li><li><b>A pegadinha clássica:</b> metade do caminho a 60 km/h e metade a 120 km/h não dá média 90 km/h. Você passa <b>mais tempo</b> no trecho lento, e a média fica mais perto dele (80 km/h).</li></ul>
        <p><b>Exemplo 1 (resolvido).</b> Um ônibus faz 240 km em 3 h e para 1 h no caminho: v<sub>m</sub> = 240/4 = <b>60 km/h</b>.</p>
        <p><b>Exemplo 2 (sua vez).</b> Usain Bolt correu 100 m em cerca de 9,6 s. Em km/h, sua velocidade média foi de … (resposta: 100/9,6 ≈ 10,4 m/s ≈ 37 km/h).</p></section>
      <section class="cr-sim" aria-label="Viagem em dois trechos"><h3>Uma viagem em dois trechos de 60 km</h3>
        <p class="pista">Antes de mexer: indo a 60 km/h e voltando a 120 km/h, a velocidade média é 90 km/h?</p>
        ${ctl('v1-a', 'Trecho 1 (km/h)', 20, 120, 60, 10)}${ctl('v1-b', 'Trecho 2 (km/h)', 20, 120, 120, 10)}
        <svg id="v1-svg" viewBox="0 0 320 60" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['v1-t', 'Tempo total'], ['v1-vm', 'Velocidade média'], ['v1-ms', 'Em m/s']])}
        <div class="au-recado" id="v1-recado" aria-live="polite"></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> v<sub>m</sub> = distância total ÷ tempo total. Não é a média das velocidades. km/h ÷ 3,6 = m/s.</p></section>
      ${P(perg('72 km/h correspondem a:', ['20 m/s', '259 m/s', '7,2 m/s', '72 m/s'], 0, '72 ÷ 3,6 = 20.') + perg('Um carro faz metade de um percurso a 40 km/h e a outra metade a 120 km/h. Sua velocidade média é:', ['60 km/h', '80 km/h', '160 km/h', '40 km/h'], 0, 'Para 120 km: 1,5 h + 0,5 h = 2 h → 60 km/h.'))}`,

    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Movimento uniforme (MRU) e encontros</h1>
      <p class="au-abre">Revisão: v<sub>m</sub> = Δs/Δt. Quando a velocidade não muda, a posição cresce sempre do mesmo jeito: dá para prever onde o carro estará e quando um alcança o outro.</p></header>
      <section class="au-bloco"><h2>s = s₀ + v · t</h2>
        <p>No movimento uniforme a velocidade é constante. A posição s depende da posição inicial s₀ e da velocidade v. No gráfico s × t, isso é uma <b>reta</b>, e a <b>inclinação</b> da reta é a velocidade.</p>
        <p><b>Encontro:</b> iguale as duas posições. Atalho: use a <b>velocidade relativa</b>. No mesmo sentido, subtraia as velocidades; em sentidos opostos, some.</p>
        <p><b>Exemplo 1 (resolvido).</b> Um carro a 100 km/h está 60 km atrás de um caminhão a 70 km/h. A diferença diminui 30 km a cada hora: alcança em 60/30 = <b>2 h</b>.</p>
        <p><b>Exemplo 2 (sua vez).</b> Dois trens vêm um contra o outro a 60 e 40 km/h, separados por 150 km. Encontram-se em … (resposta: 150/100 = 1,5 h).</p></section>
      <section class="cr-sim" aria-label="Encontro de dois carros"><h3>Gráfico s × t de dois carros</h3>
        <p class="pista">Antes de mexer: o carro de trás alcança o da frente se a velocidade dele for igual?</p>
        ${ctl('v2-a', 'Carro A, sai do km 0 (km/h)', 40, 120, 100, 10)}${ctl('v2-b', 'Carro B, sai do km 60 (km/h)', 20, 100, 70, 10)}
        <svg id="v2-svg" viewBox="0 0 320 150" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['v2-t', 'Encontro em'], ['v2-s', 'No km'], ['v2-r', 'Velocidade relativa']])}
        <div class="au-recado" id="v2-recado" aria-live="polite"></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> s = s₀ + v·t; no gráfico s × t, velocidade é a inclinação. Encontro: distância ÷ velocidade relativa.</p></section>
      ${P(perg('No MRU com s = 10 + 5t (SI), a posição em t = 4 s é:', ['30 m', '20 m', '50 m', '14 m'], 0, '10 + 5 × 4.') + perg('No gráfico s × t, um movimento uniforme aparece como:', ['uma reta, com inclinação igual à velocidade', 'uma parábola', 'uma reta horizontal sempre', 'uma curva que sobe cada vez mais'], 0, 'Posição cresce igualmente a cada segundo.'))}`,

    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Movimento acelerado (MRUV) e frenagem</h1>
      <p class="au-abre">Revisão: no MRU a velocidade é constante. Na arrancada e na freada ela muda. A Física do MRUV explica por que dirigir olhando o celular e correr na chuva são perigosos.</p></header>
      <section class="au-bloco"><h2>As três equações</h2>
        <p><b>Aceleração</b> é quanto a velocidade muda por segundo: a = Δv/Δt (m/s²). Com aceleração constante:</p>
        <ul class="au-pegadinhas"><li><b>v = v₀ + a·t</b></li><li><b>s = s₀ + v₀·t + a·t²/2</b></li><li><b>v² = v₀² + 2·a·Δs</b> (Torricelli, quando o tempo não aparece)</li></ul>
        <p><b>Gráfico v × t:</b> reta inclinada; a inclinação é a aceleração e a <b>área</b> sob a reta é o deslocamento.</p>
        <p><b>Exemplo 1 (resolvido).</b> Um carro a 20 m/s freia com 5 m/s²: para em 20/5 = 4 s, depois de v₀²/(2a) = 400/10 = <b>40 m</b>.</p>
        <p><b>Exemplo 2 (sua vez).</b> O mesmo carro a 40 m/s, com o mesmo freio, para em … (resposta: 1 600/10 = 160 m: velocidade dobrada, distância de frenagem 4 vezes maior).</p></section>
      <section class="cr-sim" aria-label="Distância de parada"><h3>Distância até parar</h3>
        <p class="pista">Antes de mexer: dobrando a velocidade, a distância de frenagem dobra?</p>
        ${botoes('pista', [['8', 'Pista seca (8 m/s²)'], ['5', 'Pista molhada (5 m/s²)']])}
        ${ctl('v3-v', 'Velocidade (km/h)', 20, 120, 72, 4)}${ctl('v3-r', 'Tempo de reação (s)', 0.5, 2.5, 1, 0.1)}
        <svg id="v3-svg" viewBox="0 0 320 60" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['v3-dr', 'Na reação'], ['v3-df', 'Freando'], ['v3-dt', 'Total']])}
        <div class="au-recado" id="v3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Duas etapas</h2>
        <p>Até perceber o perigo e pisar no freio, o carro anda em <b>MRU</b>: d = v · t<sub>reação</sub>. Depois, freia em <b>MRUV</b>: d = v²/(2a). A primeira cresce com v; a segunda, com <b>v²</b>. O celular aumenta o tempo de reação e a chuva diminui a desaceleração.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> v = v₀ + at; Torricelli v² = v₀² + 2aΔs. Área do gráfico v × t = deslocamento. Frenagem ∝ v².</p></section>
      ${P(perg('Um carro parte do repouso com aceleração de 2 m/s². Após 5 s, sua velocidade é:', ['10 m/s', '2,5 m/s', '25 m/s', '7 m/s'], 0, 'v = 0 + 2 × 5.') + perg('No gráfico v × t, a área sob a curva representa:', ['o deslocamento', 'a aceleração', 'a velocidade média', 'o tempo'], 0, 'Velocidade × tempo = distância.'))}`,

    c4: `<header><div class="au-trilha">Aprender · Capítulo 4</div><h1>Queda livre e lançamentos</h1>
      <p class="au-abre">Revisão: MRUV tem aceleração constante. A queda dos corpos é o exemplo mais famoso: sem o ar, um martelo e uma pena caem juntos, como os astronautas mostraram na Lua.</p></header>
      <section class="au-bloco"><h2>a = g ≈ 10 m/s²</h2>
        <p>Desprezando o ar, todo corpo perto da Terra cai com a mesma aceleração <b>g</b>, qualquer que seja a massa. Soltando do repouso: <b>v = g·t</b> e <b>h = g·t²/2</b>. Em 1 s cai 5 m; em 2 s, 20 m; em 3 s, 45 m.</p>
        <p><b>Lançamento para cima:</b> a velocidade diminui 10 m/s a cada segundo até zerar no ponto mais alto; o tempo de subida é igual ao de descida. Altura máxima: H = v₀²/(2g).</p>
        <p><b>Exemplo 1 (resolvido).</b> Uma pedra solta num poço leva 2 s até a água: h = 10 × 4/2 = <b>20 m</b>.</p></section>
      <section class="cr-sim" aria-label="Lançamento horizontal"><h3>Lançamento horizontal do alto de um prédio</h3>
        <p class="pista">Antes de mexer: uma bola lançada para a frente cai em mais tempo do que uma bola apenas solta da mesma altura?</p>
        ${ctl('v4-h', 'Altura (m)', 5, 80, 45, 5)}${ctl('v4-v', 'Velocidade horizontal (m/s)', 0, 20, 10)}
        <svg id="v4-svg" viewBox="0 0 320 158" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['v4-t', 'Tempo de queda'], ['v4-x', 'Alcance'], ['v4-vf', 'Velocidade ao chegar']])}
        <div class="au-recado" id="v4-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Dois movimentos ao mesmo tempo</h2>
        <p>No lançamento, a horizontal e a vertical são <b>independentes</b>: na horizontal, MRU (v<sub>x</sub> constante); na vertical, queda livre. O tempo de queda só depende da altura.</p>
        <p><b>Lançamento oblíquo</b> (chute, arremesso): v<sub>x</sub> = v₀·cos θ e v<sub>y</sub> = v₀·sen θ. Sem o ar, o <b>maior alcance é a 45°</b>, e ângulos complementares (30° e 60°) dão o mesmo alcance. No ponto mais alto, a velocidade não é zero: sobra v<sub>x</sub>.</p>
        <p><b>Exemplo 2 (sua vez).</b> Uma bola rola de uma mesa de 0,8 m de altura a 3 m/s. Cai em 0,4 s, a … do pé da mesa (resposta: 3 × 0,4 = 1,2 m).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> queda livre: v = gt, h = gt²/2, igual para qualquer massa. Lançamento: horizontal em MRU, vertical em queda livre.</p></section>
      ${P(perg('Um objeto cai do repouso durante 3 s (g = 10 m/s²). Ele cai:', ['45 m', '30 m', '90 m', '15 m'], 0, 'h = 10 × 9/2.') + perg('Sem resistência do ar, uma bola de ferro e uma de isopor soltas juntas da mesma altura:', ['chegam juntas ao chão', 'a de ferro chega antes', 'a de isopor chega antes', 'depende da altura'], 0, 'g é igual para todos.'))}`,

    c5: `<header><div class="au-trilha">Aprender · Capítulo 5</div><h1>Movimento circular e engrenagens</h1>
      <p class="au-abre">Revisão: na queda livre a aceleração muda a velocidade. No movimento circular, mesmo com o velocímetro parado, há aceleração: ela muda a direção. E as marchas da bicicleta são pura cinemática circular.</p></header>
      <section class="au-bloco"><h2>Período, frequência e velocidades</h2>
        <ul class="au-pegadinhas"><li><b>Período T</b>: tempo de uma volta. <b>Frequência f = 1/T</b> (Hz = voltas por segundo; rpm ÷ 60 = Hz).</li><li><b>Velocidade angular</b> ω = 2π/T = 2πf (rad/s). <b>Velocidade linear</b> v = ω·R = 2πR/T.</li><li><b>Aceleração centrípeta</b>: a<sub>c</sub> = v²/R = ω²·R, apontando para o centro. Sem ela, o corpo sairia pela tangente.</li></ul>
        <p><b>Exemplo 1 (resolvido).</b> Um carro a 20 m/s numa curva de raio 100 m: a<sub>c</sub> = 400/100 = <b>4 m/s²</b>.</p></section>
      <section class="cr-sim" aria-label="Marchas da bicicleta"><h3>As marchas da bicicleta</h3>
        <p class="pista">Antes de mexer: para ir mais rápido sem pedalar mais depressa, a coroa (na frente) deve ser grande ou pequena?</p>
        ${ctl('v5-c', 'Coroa, no pedal (dentes)', 28, 52, 48, 2)}${ctl('v5-k', 'Catraca, na roda (dentes)', 12, 34, 16)}${ctl('v5-p', 'Pedaladas por minuto', 30, 90, 60, 5)}
        <svg id="v5-svg" viewBox="0 0 320 120" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['v5-r', 'Voltas da roda por pedalada'], ['v5-f', 'Roda (rpm)'], ['v5-v', 'Velocidade']])}
        <div class="au-recado" id="v5-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Acoplamentos</h2>
        <ul class="au-pegadinhas"><li><b>Por corrente, correia ou dentes encostados:</b> os pontos da borda têm a <b>mesma velocidade linear</b>. A roda menor gira mais rápido: f₁·R₁ = f₂·R₂ (ou f₁·dentes₁ = f₂·dentes₂).</li><li><b>No mesmo eixo</b> (catraca e roda traseira): mesma <b>velocidade angular</b>; a roda, maior, tem pontos mais rápidos.</li></ul>
        <p><b>Exemplo 2 (sua vez).</b> Coroa de 48 dentes e catraca de 16: a cada pedalada a roda dá … voltas (resposta: 48/16 = 3).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> v = 2πR/T = ωR; a<sub>c</sub> = v²/R. Corrente: mesma v na borda. Mesmo eixo: mesma ω.</p></section>
      ${P(perg('Uma roda dá 120 voltas por minuto. Sua frequência é:', ['2 Hz', '120 Hz', '0,5 Hz', '60 Hz'], 0, '120 ÷ 60 = 2 voltas por segundo.') + perg('A coroa e a catraca de uma bicicleta, ligadas pela corrente, têm igual:', ['velocidade linear nos dentes', 'velocidade angular', 'frequência', 'período'], 0, 'A corrente passa pelas duas com a mesma velocidade.'))}`
  };

  const sims = {
    c1(raiz) {
      const a = $(raiz, 'v1-a'), b = $(raiz, 'v1-b');
      const des = () => {
        const v1 = +a.value, v2 = +b.value, t1 = 60 / v1, t2 = 60 / v2, vm = 120 / (t1 + t2);
        $(raiz, 'v1-a-o').textContent = v1 + ' km/h'; $(raiz, 'v1-b-o').textContent = v2 + ' km/h';
        const l1 = 300 * t1 / (t1 + t2);
        $(raiz, 'v1-svg').innerHTML = `<rect x="10" y="10" width="${l1}" height="22" rx="4" fill="${COR.azul}"/><rect x="${10 + l1}" y="10" width="${300 - l1}" height="22" rx="4" fill="${COR.verde}"/><text x="12" y="50" font-size="11" fill="currentColor">trecho 1: ${horas(t1)}</text><text x="308" y="50" font-size="11" fill="currentColor" text-anchor="end">trecho 2: ${horas(t2)}</text>`;
        $(raiz, 'v1-t').textContent = hcurto(t1 + t2); $(raiz, 'v1-vm').textContent = br(vm, 1) + ' km/h'; $(raiz, 'v1-ms').textContent = br(vm / 3.6, 1) + ' m/s';
        $(raiz, 'v1-recado').textContent = `120 km em ${horas(t1 + t2)}: v_m = ${br(vm, 1)} km/h. A média simples das velocidades daria ${br((v1 + v2) / 2, 0)} km/h. ` + (v1 === v2 ? 'Com velocidades iguais, as duas contas coincidem.' : 'A barra mostra o tempo: o trecho lento ocupa mais tempo e puxa a média para baixo.');
      };
      [a, b].forEach(e => e.addEventListener('input', des)); des();
    },
    c2(raiz) {
      const a = $(raiz, 'v2-a'), b = $(raiz, 'v2-b');
      const X = t => 40 + t * 90, Y = s => 130 - s * 0.4;
      const reta = (s0, v, cor) => { const tf = Math.min(3, (300 - s0) / v); return `<line x1="${X(0)}" y1="${Y(s0)}" x2="${X(tf)}" y2="${Y(s0 + v * tf)}" stroke="${cor}" stroke-width="3"/>`; };
      const des = () => {
        const vA = +a.value, vB = +b.value;
        $(raiz, 'v2-a-o').textContent = vA + ' km/h'; $(raiz, 'v2-b-o').textContent = vB + ' km/h';
        const te = vA > vB ? 60 / (vA - vB) : Infinity, se = vA * te;
        let h = `<line x1="40" y1="130" x2="312" y2="130" stroke="currentColor"/><line x1="40" y1="130" x2="40" y2="8" stroke="currentColor"/>`;
        [1, 2, 3].forEach(t => { h += `<text x="${X(t)}" y="144" font-size="10" fill="currentColor" text-anchor="middle">${t} h</text>`; });
        [100, 200, 300].forEach(s => { h += `<text x="36" y="${Y(s) + 4}" font-size="10" fill="currentColor" text-anchor="end">${s}</text>`; });
        h += `<text x="46" y="14" font-size="10" fill="currentColor">km</text>` + reta(0, vA, COR.azul) + reta(60, vB, COR.vermelho);
        h += `<text x="${X(0.15)}" y="${Y(0) - 6}" font-size="11" fill="${COR.azul}">A</text><text x="${X(0.15)}" y="${Y(60) - 8}" font-size="11" fill="${COR.vermelho}">B</text>`;
        if (te <= 3 && se <= 300) h += `<circle cx="${X(te)}" cy="${Y(se)}" r="5" fill="${COR.amarelo}"/>`;
        $(raiz, 'v2-svg').innerHTML = h;
        $(raiz, 'v2-t').textContent = te === Infinity ? 'nunca' : hcurto(te); $(raiz, 'v2-s').textContent = te === Infinity ? '—' : br(se, 0);
        $(raiz, 'v2-r').textContent = (vA - vB) + ' km/h';
        $(raiz, 'v2-recado').textContent = te === Infinity ? (vA === vB ? 'Velocidades iguais: retas paralelas, a distância de 60 km nunca muda.' : 'B é mais rápido: a distância só aumenta.') : `A diferença de 60 km cai ${vA - vB} km a cada hora: 60 ÷ ${vA - vB} = ${horas(te)}. O encontro é onde as retas se cruzam` + (te > 3 || se > 300 ? ' (fora do gráfico).' : '.');
      };
      [a, b].forEach(e => e.addEventListener('input', des)); des();
    },
    c3(raiz) {
      let ac = 8;
      const v = $(raiz, 'v3-v'), r = $(raiz, 'v3-r');
      const des = () => {
        const vk = +v.value, vs = vk / 3.6, tr = +r.value, dr = vs * tr, df = vs * vs / (2 * ac), esc = 300 / 200;
        $(raiz, 'v3-v-o').textContent = vk + ' km/h'; $(raiz, 'v3-r-o').textContent = br(tr, 1) + ' s';
        $(raiz, 'v3-svg').innerHTML = `<rect x="10" y="10" width="${dr * esc}" height="22" fill="${COR.amarelo}"/><rect x="${10 + dr * esc}" y="10" width="${df * esc}" height="22" fill="${COR.vermelho}"/><line x1="10" y1="40" x2="310" y2="40" stroke="currentColor" opacity=".4"/><text x="10" y="54" font-size="10" fill="currentColor">0</text><text x="160" y="54" font-size="10" fill="currentColor" text-anchor="middle">100 m</text><text x="310" y="54" font-size="10" fill="currentColor" text-anchor="end">200 m</text>`;
        $(raiz, 'v3-dr').textContent = br(dr, 1) + ' m'; $(raiz, 'v3-df').textContent = br(df, 1) + ' m'; $(raiz, 'v3-dt').textContent = br(dr + df, 1) + ' m';
        $(raiz, 'v3-recado').textContent = `${vk} km/h = ${br(vs, 1)} m/s. Reação (amarelo): ${br(vs, 1)} × ${br(tr, 1)} = ${br(dr, 1)} m sem frear. Frenagem (vermelho): ${br(vs, 1)}² ÷ (2 × ${ac}) = ${br(df, 1)} m. ` + (ac === 8 ? 'Teste a pista molhada.' : 'Na chuva o freio segura menos: a frenagem cresce.');
        escolher(raiz, 'pista', ac);
      };
      raiz.querySelectorAll('[data-pista]').forEach(b => b.addEventListener('click', () => { ac = +b.dataset.pista; des(); }));
      [v, r].forEach(e => e.addEventListener('input', des)); des();
    },
    c4(raiz) {
      const hh = $(raiz, 'v4-h'), vv = $(raiz, 'v4-v');
      const des = () => {
        const h = +hh.value, v0 = +vv.value, t = Math.sqrt(h / 5), x = v0 * t, vf = Math.hypot(v0, 10 * t);
        $(raiz, 'v4-h-o').textContent = h + ' m'; $(raiz, 'v4-v-o').textContent = v0 + ' m/s';
        const ch = 140, topo = ch - h * 1.5, X = d => 40 + d * 3;
        let pts = '';
        for (let i = 0; i <= 20; i++) { const ti = t * i / 20; pts += `${X(v0 * ti)},${topo + 5 * ti * ti * 1.5} `; }
        let marcas = '';
        for (let s = 1; s < t; s++) marcas += `<circle cx="${X(v0 * s)}" cy="${topo + 5 * s * s * 1.5}" r="3" fill="${COR.azul}"/><circle cx="40" cy="${topo + 5 * s * s * 1.5}" r="3" fill="${COR.cinza}"/>`;
        $(raiz, 'v4-svg').innerHTML = `<rect x="14" y="${topo}" width="26" height="${ch - topo}" fill="${COR.cinza}" opacity=".5"/><line x1="0" y1="${ch}" x2="320" y2="${ch}" stroke="currentColor"/><line x1="40" y1="${topo}" x2="40" y2="${ch}" stroke="currentColor" stroke-dasharray="3 3" opacity=".5"/><polyline points="${pts}" fill="none" stroke="${COR.azul}" stroke-width="2"/>${marcas}<circle cx="${X(x)}" cy="${ch}" r="4" fill="${COR.vermelho}"/><text x="${Math.min(300, Math.max(20, X(x)))}" y="${ch + 14}" font-size="10" fill="currentColor" text-anchor="middle">${br(x, 1)} m</text>`;
        $(raiz, 'v4-t').textContent = br(t, 2) + ' s'; $(raiz, 'v4-x').textContent = br(x, 1) + ' m'; $(raiz, 'v4-vf').textContent = br(vf, 1) + ' m/s';
        $(raiz, 'v4-recado').textContent = `Tempo: h = 5t² → t = ${br(t, 2)} s, com ou sem velocidade horizontal. Os pontos mostram cada segundo: a bola lançada (azul) e uma bola só solta (cinza) estão sempre na mesma altura. Alcance = ${v0} × ${br(t, 2)} = ${br(x, 1)} m.`;
      };
      [hh, vv].forEach(e => e.addEventListener('input', des)); des();
    },
    c5(raiz) {
      const c = $(raiz, 'v5-c'), k = $(raiz, 'v5-k'), p = $(raiz, 'v5-p');
      const des = () => {
        const nc = +c.value, nk = +k.value, cad = +p.value, raz = nc / nk, rpm = cad * raz, v = 2 * Math.PI * 0.35 * rpm / 60 * 3.6;
        $(raiz, 'v5-c-o').textContent = nc; $(raiz, 'v5-k-o').textContent = nk; $(raiz, 'v5-p-o').textContent = cad;
        const rc = nc * 0.9, rk = nk * 0.9, xc = 80, xk = 250, y = 60;
        $(raiz, 'v5-svg').innerHTML = `<line x1="${xc}" y1="${y - rc}" x2="${xk}" y2="${y - rk}" stroke="currentColor" stroke-width="2" stroke-dasharray="4 2"/><line x1="${xc}" y1="${y + rc}" x2="${xk}" y2="${y + rk}" stroke="currentColor" stroke-width="2" stroke-dasharray="4 2"/><circle cx="${xc}" cy="${y}" r="${rc}" fill="${COR.azul}" opacity=".7"/><circle cx="${xk}" cy="${y}" r="${rk}" fill="${COR.verde}" opacity=".7"/><text x="${xc}" y="${y + 4}" font-size="11" fill="#fff" text-anchor="middle">coroa</text><text x="${xk}" y="${y + 4}" font-size="10" fill="#fff" text-anchor="middle">${rk > 18 ? 'catraca' : ''}</text>`;
        $(raiz, 'v5-r').textContent = br(raz, 2); $(raiz, 'v5-f').textContent = br(rpm, 0); $(raiz, 'v5-v').textContent = br(v, 1) + ' km/h';
        $(raiz, 'v5-recado').textContent = `A corrente passa pelos ${nc} dentes da coroa e pelos ${nk} da catraca com a mesma velocidade: cada pedalada gira a catraca ${nc}/${nk} = ${br(raz, 2)} voltas. A roda, no mesmo eixo da catraca, dá as mesmas voltas. Coroa grande e catraca pequena: marcha "pesada" e rápida.`;
      };
      [c, k, p].forEach(e => e.addEventListener('input', des)); des();
    }
  };

  const basico = [
    { t: '72 km/h correspondem a:', a: ['20 m/s', '259,2 m/s', '7,2 m/s', '2 m/s'], c: 0, r: ['De km/h para m/s, divida por 3,6.', '72 ÷ 3,6 = <b>20 m/s</b>.'] },
    { t: 'Um carro percorre 150 km em 2 h. Sua velocidade média é:', a: ['75 km/h', '300 km/h', '152 km/h', '50 km/h'], c: 0, r: ['v<sub>m</sub> = Δs/Δt.', '150/2 = <b>75 km/h</b>.'] },
    { t: 'Um ônibus a 60 km/h constantes percorre 30 km em:', a: ['30 min', '2 h', '20 min', '1 h'], c: 0, r: ['Δt = Δs/v = 30/60 = 0,5 h.', '<b>30 min</b>.'] },
    { t: 'Num MRU, s = 10 + 5t (SI). A posição em t = 4 s é:', a: ['30 m', '20 m', '50 m', '19 m'], c: 0, r: ['s = 10 + 5 × 4.', '<b>30 m</b>.'] },
    { t: 'Um carro parte do repouso com aceleração constante de 2 m/s². Após 5 s, sua velocidade é:', a: ['10 m/s', '2,5 m/s', '25 m/s', '7 m/s'], c: 0, r: ['v = v₀ + a·t.', '0 + 2 × 5 = <b>10 m/s</b>.'] },
    { t: 'O mesmo carro (repouso, 2 m/s²) percorre nesses 5 s:', a: ['25 m', '10 m', '50 m', '5 m'], c: 0, r: ['s = a·t²/2.', '2 × 25/2 = <b>25 m</b>.'] },
    { t: 'No gráfico velocidade × tempo, a área sob a curva representa:', a: ['o deslocamento', 'a aceleração', 'a posição inicial', 'o tempo de percurso'], c: 0, r: ['Área = velocidade × tempo.', 'É o <b>deslocamento</b>. A inclinação é a aceleração.'] },
    { t: 'Um objeto é solto do repouso e cai por 2 s (g = 10 m/s², sem ar). Sua velocidade é:', a: ['20 m/s', '10 m/s', '5 m/s', '40 m/s'], c: 0, r: ['v = g·t.', '10 × 2 = <b>20 m/s</b>.'] },
    { t: 'Um objeto cai do repouso por 3 s (g = 10 m/s²). A altura percorrida é:', a: ['45 m', '30 m', '90 m', '15 m'], c: 0, r: ['h = g·t²/2.', '10 × 9/2 = <b>45 m</b>.'] },
    { t: 'No vácuo, uma pena e uma pedra são soltas juntas da mesma altura. Então:', a: ['chegam juntas ao chão', 'a pedra chega antes', 'a pena chega antes', 'a pena flutua'], c: 0, r: ['Sem ar, a aceleração é g para todos.', '<b>Chegam juntas</b>.'] },
    { t: 'Uma roda dá 120 voltas por minuto. Sua frequência é:', a: ['2 Hz', '120 Hz', '0,5 Hz', '60 Hz'], c: 0, r: ['Hz = voltas por segundo.', '120/60 = <b>2 Hz</b> (período de 0,5 s).'] },
    { t: 'A coroa e a catraca de uma bicicleta, ligadas pela corrente, têm igual:', a: ['velocidade linear nos dentes', 'velocidade angular', 'frequência de rotação', 'número de dentes'], c: 0, r: ['A corrente passa pelas duas com a mesma velocidade.', '<b>Mesma velocidade linear</b>; a menor gira mais rápido.'] }
  ];
  const enem = [
    { t: 'Numa viagem, um carro faz os primeiros 100 km a 100 km/h e os 100 km seguintes a 50 km/h. Sua velocidade média na viagem toda foi de aproximadamente:', a: ['67 km/h', '75 km/h', '70 km/h', '50 km/h', '150 km/h'], c: 0, r: ['Tempos: 1 h + 2 h = 3 h para 200 km.', '200/3 ≈ <b>67 km/h</b>.'], armadilha: 'Fazer a média das velocidades (75 km/h).' },
    { t: 'Uma lombada eletrônica tem dois sensores separados por 5 m. Um carro leva 0,25 s para passar de um ao outro. Num trecho com limite de 60 km/h, o carro estava a:', a: ['72 km/h, acima do limite', '20 km/h, abaixo do limite', '60 km/h, no limite', '1,25 km/h, abaixo do limite', '50 km/h, abaixo do limite'], c: 0, r: ['v = 5/0,25 = 20 m/s.', '20 × 3,6 = <b>72 km/h</b>: acima.'] },
    { t: 'Dois trens se aproximam em linhas paralelas, em sentidos opostos, a 60 km/h e 40 km/h. Estão separados por 150 km. Eles se cruzam depois de:', a: ['1 h 30 min', '7 h 30 min', '2 h 30 min', '1 h', '3 h 45 min'], c: 0, r: ['Sentidos opostos: velocidade relativa 60 + 40 = 100 km/h.', '150/100 = 1,5 h = <b>1 h 30 min</b>.'] },
    { t: 'Um motorista a 108 km/h tira os olhos da estrada por 2 s para ler uma mensagem. Nesse tempo, o carro anda "às cegas":', a: ['60 m', '216 m', '30 m', '54 m', '108 m'], c: 0, r: ['108 km/h = 30 m/s.', '30 × 2 = <b>60 m</b>.'] },
    { t: 'Um carro a 20 m/s precisa de 20 m para parar. Com os mesmos freios e a mesma pista, a 40 m/s ele precisará de:', a: ['80 m', '40 m', '20 m', '60 m', '160 m'], c: 0, r: ['Frenagem: d = v²/(2a) ∝ v².', 'Dobrando v, d multiplica por 4: <b>80 m</b>.'] },
    { t: 'Entre duas estações, um metrô acelera de 0 a 20 m/s em 10 s, mantém 20 m/s por 20 s e freia até parar em 10 s. A distância entre as estações é:', a: ['600 m', '800 m', '400 m', '1 200 m', '300 m'], c: 0, r: ['Área do gráfico v × t: triângulo + retângulo + triângulo.', '100 + 400 + 100 = <b>600 m</b>.'] },
    { t: 'Para estimar a profundidade de um poço, alguém solta uma pedra e ela atinge a água 2 s depois (despreze o ar e o tempo do som). A profundidade é cerca de:', a: ['20 m', '10 m', '40 m', '5 m', '2 m'], c: 0, r: ['h = g·t²/2.', '10 × 4/2 = <b>20 m</b>.'] },
    { t: 'Da beira de uma mesa, uma bola é empurrada horizontalmente no mesmo instante em que outra, igual, é apenas solta. Desprezando o ar:', a: ['as duas chegam ao chão ao mesmo tempo', 'a solta chega primeiro', 'a empurrada chega primeiro', 'a empurrada nunca cai', 'depende da massa'], c: 0, r: ['Os movimentos horizontal e vertical são independentes.', 'Mesma queda vertical: <b>chegam juntas</b>.'] },
    { t: 'Sem resistência do ar, um jogador quer chutar a bola o mais longe possível no campo plano. O ângulo do chute deve ser:', a: ['45°', '30°', '60°', '90°', '15°'], c: 0, r: ['Alcance ∝ sen 2θ, máximo quando 2θ = 90°.', '<b>45°</b>.'] },
    { t: 'Uma bicicleta tem coroa de 48 dentes e catraca de 16 dentes. A cada volta do pedal, a roda traseira dá:', a: ['3 voltas', '1/3 de volta', '1 volta', '32 voltas', '64 voltas'], c: 0, r: ['Pela corrente: f<sub>catraca</sub> × 16 = f<sub>coroa</sub> × 48.', 'Catraca e roda no mesmo eixo: <b>3 voltas</b>.'] },
    { t: 'A Terra gira uma vez a cada 24 h, e o raio no equador é de cerca de 6 400 km. A velocidade de um ponto no equador é de aproximadamente (π ≈ 3):', a: ['1 600 km/h', '267 km/h', '6 400 km/h', '38 400 km/h', '800 km/h'], c: 0, r: ['v = 2πR/T.', '2 × 3 × 6 400/24 = <b>1 600 km/h</b>.'] },
    { t: 'Um carro faz uma curva de raio 100 m com velocidade constante de 72 km/h. Sua aceleração é:', a: ['4 m/s², apontando para o centro da curva', 'zero, porque a velocidade é constante', '0,72 m/s², para fora da curva', '20 m/s², para a frente', '51,8 m/s², para o centro'], c: 0, r: ['72 km/h = 20 m/s; a<sub>c</sub> = v²/R.', '400/100 = <b>4 m/s²</b>, centrípeta.'], armadilha: 'Achar que velocidade de valor constante significa aceleração zero.' }
  ];
  const dificil = [
    { t: 'No instante em que um carro B passa a 10 m/s constantes, um carro A parte do repouso ao lado dele com aceleração de 2 m/s². A alcança B depois de:', a: ['10 s', '5 s', '20 s', '2 s', '100 s'], c: 0, r: ['A: s = t²; B: s = 10t.', 't² = 10t → t = <b>10 s</b> (a 100 m da largada).'] },
    { t: 'Um avião precisa atingir 80 m/s para decolar e acelera a 4 m/s² a partir do repouso. A pista precisa ter, no mínimo:', a: ['800 m', '320 m', '1 600 m', '400 m', '20 m'], c: 0, r: ['Torricelli: v² = 2·a·Δs.', '6 400 = 8·Δs → <b>800 m</b>.'] },
    { t: 'Uma bola é lançada verticalmente para cima a 30 m/s (g = 10 m/s², sem ar). A altura máxima e o tempo total no ar são:', a: ['45 m e 6 s', '90 m e 3 s', '45 m e 3 s', '30 m e 6 s', '15 m e 6 s'], c: 0, r: ['Sobe 3 s até v = 0; H = v₀²/(2g) = 900/20 = 45 m.', 'Desce em mais 3 s: <b>45 m e 6 s</b>.'] },
    { t: 'Uma bola é lançada horizontalmente a 15 m/s do alto de um prédio de 20 m (g = 10 m/s²). Ela toca o chão a que distância da base?', a: ['30 m', '15 m', '20 m', '60 m', '45 m'], c: 0, r: ['Tempo: 20 = 5t² → t = 2 s.', 'Alcance: 15 × 2 = <b>30 m</b>.'] },
    { t: 'Uma bola é chutada a 20 m/s, a 37° com o chão (sen 37° = 0,6; cos 37° = 0,8; g = 10 m/s²). Sem ar, o alcance é:', a: ['38,4 m', '40 m', '24 m', '19,2 m', '7,2 m'], c: 0, r: ['v<sub>y</sub> = 12 m/s → 2,4 s no ar; v<sub>x</sub> = 16 m/s.', 'Alcance = 16 × 2,4 = <b>38,4 m</b>.'] },
    { t: 'Coroa de 40 dentes, catraca de 20 dentes, roda de raio 0,3 m, 1 pedalada por segundo (π ≈ 3). A velocidade da bicicleta é:', a: ['3,6 m/s', '1,8 m/s', '7,2 m/s', '0,9 m/s', '12 m/s'], c: 0, r: ['A roda dá 40/20 = 2 voltas por segundo.', 'v = 2 × 2πR = 2 × 1,8 = <b>3,6 m/s</b> (≈ 13 km/h).'] },
    { t: 'Uma centrífuga gira a 3 000 rpm com tubos a 0,1 m do eixo (π ≈ 3; g = 10 m/s²). A aceleração centrípeta nos tubos é aproximadamente quantas vezes g?', a: ['900', '30', '90', '9 000', '300'], c: 0, r: ['f = 50 Hz → ω = 2πf = 300 rad/s.', 'a = ω²R = 90 000 × 0,1 = 9 000 m/s² = <b>900 g</b>.'] },
    { t: 'Um carro de 4 m a 90 km/h começa a ultrapassar um caminhão de 20 m a 72 km/h quando a frente do carro está alinhada à traseira do caminhão. Até a traseira do carro ficar alinhada à frente do caminhão, passam-se:', a: ['4,8 s', '1,0 s', '0,9 s', '24 s', '0,5 s'], c: 0, r: ['Velocidade relativa: 25 − 20 = 5 m/s.', 'O carro precisa ganhar 20 + 4 = 24 m: 24/5 = <b>4,8 s</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2009 · Questão 17', 'O Brasil pode se transformar no primeiro país das Américas a entrar no seleto grupo das nações que dispõem de trens-bala. O Ministério dos Transportes prevê o lançamento do edital de licitação internacional para a construção da ferrovia de alta velocidade Rio-São Paulo. A viagem ligará os 403 quilômetros entre a Central do Brasil, no Rio, e a Estação da Luz, no centro da capital paulista, em uma hora e 25 minutos.\n\nDisponível em: http://oglobo.globo.com. Acesso em: 14 jul. 2009\n\nDevido à alta velocidade, um dos problemas a ser enfrentado na escolha do trajeto que será percorrido pelo trem é o dimensionamento das curvas. Considerando-se que uma aceleração lateral confortável para os passageiros e segura para o trem seja de 0,1 g, em que g é a aceleração da gravidade (considerada igual a 10 m/s²), e que a velocidade do trem se mantenha constante em todo o percurso, seria correto prever que as curvas existentes no trajeto deveriam ter raio de curvatura mínimo de, aproximadamente,',
      ['80 m.', '430 m.', '800 m.', '1.600 m.', '6.400 m.'], 4,
      ['Velocidade: 403 km em 1 h 25 min (≈ 1,42 h) ≈ 284 km/h ≈ 79 m/s.', 'a<sub>c</sub> = v²/R ≤ 1 m/s² → R ≥ 79² ≈ 6 240 m, ou seja, <b>cerca de 6.400 m</b>. Resposta: E.'], 'Esquecer de converter km/h para m/s.'),
    cursoMM.real('ENEM 2012 · Questão 72', 'Uma empresa de transportes precisa efetuar a entrega de uma encomenda o mais breve possível. Para tanto, a equipe de logística analisa o trajeto desde a empresa até o local da entrega. Ela verifica que o trajeto apresenta dois trechos de distâncias diferentes e velocidades máximas permitidas diferentes. No primeiro trecho, a velocidade máxima permitida é de 80 km/h e a distância a ser percorrida é de 80 km. No segundo trecho, cujo comprimento vale 60 km, a velocidade máxima permitida é 120 km/h.\n\nSupondo que as condições de trânsito sejam favoráveis para que o veículo da empresa ande continuamente na velocidade máxima permitida, qual será o tempo necessário, em horas, para a realização da entrega?',
      ['0,7.', '1,4.', '1,5.', '2,0.', '3,0.'], 2,
      ['Trecho 1: 80/80 = 1 h. Trecho 2: 60/120 = 0,5 h.', 'Total: <b>1,5 h</b>. Resposta: C.'], 'Usar a média das velocidades (100 km/h) e achar 1,4 h.'),
    cursoMM.real('ENEM 2017 · Questão 131', 'Um motorista que atende a uma chamada de celular é levado à desatenção, aumentando a possibilidade de acidentes ocorrerem em razão do aumento de seu tempo de reação. Considere dois motoristas, o primeiro atento e o segundo utilizando o celular enquanto dirige. Eles aceleram seus carros inicialmente a 1,00 m/s². Em resposta a uma emergência, freiam com uma desaceleração igual a 5,00 m/s². O motorista atento aciona o freio à velocidade de 14,0 m/s, enquanto o desatento, em situação análoga, leva 1,00 segundo a mais para iniciar a frenagem.\n\nQue distância o motorista desatento percorre a mais do que o motorista atento, até a parada total dos carros?',
      ['2,90 m.', '14,0 m.', '14,5 m.', '15,0 m.', '17,4 m.'], 4,
      ['No segundo a mais, o desatento continua acelerando: anda 14 × 1 + 1 × 1²/2 = 14,5 m e chega a 15 m/s.', 'Frenagens: 15²/10 = 22,5 m contra 14²/10 = 19,6 m, mais 2,9 m. Total a mais: 14,5 + 2,9 = <b>17,4 m</b>. Resposta: E.'], 'Parar em 14,5 m e esquecer que ele também freia de uma velocidade maior.'),
    cursoMM.real('ENEM 2023 · Questão 124', 'Uma concessionária é responsável por um trecho de 480 quilômetros de uma rodovia. Nesse trecho, foram construídas 10 praças de pedágio, onde funcionários recebem os pagamentos nas cabines de cobrança. Também existe o serviço automático, em que os veículos providos de um dispositivo passam por uma cancela, que se abre automaticamente, evitando filas e diminuindo o tempo de viagem. Segundo a concessionária, o tempo médio para efetuar a passagem em uma cabine é de 3 minutos, e as velocidades máximas permitidas na rodovia são 100 km/h, para veículos leves, e 80 km/h, para veículos de grande porte.\n\nConsidere um carro e um caminhão viajando, ambos com velocidades constantes e iguais às máximas permitidas, e que somente o caminhão tenha o serviço automático de cobrança. Comparado ao caminhão, quantos minutos a menos o carro leva para percorrer toda a rodovia?',
      ['30', '42', '72', '288', '360'], 1,
      ['Carro: 480/100 = 4,8 h = 288 min, mais 10 × 3 = 30 min de pedágio: 318 min. Caminhão: 480/80 = 6 h = 360 min.', 'Diferença: 360 − 318 = <b>42 min</b>. Resposta: B.'], 'Esquecer os pedágios e marcar 72.'),
    cursoMM.real('ENEM 2017 · Questão 115', 'As centrífugas são equipamentos utilizados em laboratórios, clínicas e indústrias. Seu funcionamento faz uso da aceleração centrífuga obtida pela rotação de um recipiente e que serve para a separação de sólidos em suspensão em líquidos ou de líquidos misturados entre si.\n\nRODITI, I. Dicionário Houaiss de física. Rio de Janeiro: Objetiva, 2005 (adaptado).\n\nNesse aparelho, a separação das substâncias ocorre em função',
      ['Das diferentes densidades.', 'Dos diferentes raios de rotação.', 'Das diferentes velocidades angulares.', 'Das diferentes quantidades de cada substância.', 'Da diferente coesão molecular de cada substância.'], 0,
      ['Todo o tubo gira com a mesma velocidade angular. A rotação cria uma "gravidade" centenas de vezes maior que g, apontando para fora.', 'Como na decantação, o mais denso vai para o fundo do tubo (mais longe do eixo): separa pelas <b>densidades</b>. Resposta: A.'])
  ];

  cursoMM.definir('velocidade-media', {
    rotulo: 'Física · Módulo 1 · Curso completo', titulo: 'Cinemática', icone: '🚗',
    abre: 'Velocidade média e unidades, MRU e encontros, MRUV, gráficos e distância de frenagem, queda livre, lançamentos horizontal e oblíquo, movimento circular, aceleração centrípeta e engrenagens.',
    caps: [['c1', '🚗', 'Velocidade média e unidades', 12], ['c2', '📈', 'MRU e encontros', 14], ['c3', '🛑', 'MRUV e frenagem', 16], ['c4', '🍎', 'Queda livre e lançamentos', 16], ['c5', '🚲', 'Movimento circular e engrenagens', 15]],
    paginas, sims, basico, enem, dificil, reais,
    final: [basico[0], basico[5], enem[0], enem[3], enem[4], enem[5], enem[9], dificil[1], dificil[3], reais[1]],
    revisao: { centro: 'MOVIMENTO', mapa: [['v<sub>m</sub>', 'Δs/Δt; ÷ 3,6 para m/s'], ['MRU', 's = s₀ + vt'], ['MRUV', 'v = v₀ + at'], ['Torricelli', 'v² = v₀² + 2aΔs'], ['Queda livre', 'h = gt²/2'], ['Lançamento', 'horizontal MRU + vertical queda'], ['Circular', 'v = 2πR/T; a<sub>c</sub> = v²/R']],
      resumo: [['Velocidade média', 'distância total ÷ tempo total'], ['Gráfico s × t', 'inclinação = velocidade'], ['Gráfico v × t', 'inclinação = aceleração; área = deslocamento'], ['Frenagem', 'cresce com v²'], ['Queda', 'não depende da massa (sem ar)'], ['Alcance máximo', '45°'], ['Corrente', 'mesma v linear; mesmo eixo: mesma ω']],
      armadilhas: ['Fazer a média das velocidades em vez de distância ÷ tempo.', 'Misturar km/h e m/s na mesma conta.', 'Achar que velocidade dobrada dobra a distância de frenagem.', 'Achar que o corpo mais pesado cai mais rápido.', 'Achar que no ponto mais alto do lançamento oblíquo a velocidade é zero.', 'Achar que curva com velocidade constante não tem aceleração.'] }
  });
})();
