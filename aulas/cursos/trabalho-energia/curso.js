(() => {
  const { COR, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const botoes = (nome, lista) => `<div class="au-atalhos" role="group" aria-label="${nome}">${lista.map(([v, t]) => `<button type="button" data-${nome}="${v}">${t}</button>`).join('')}</div>`;
  const trio = (ids) => `<div class="cr-trio">${ids.map(([id, rot]) => `<div><small>${rot}</small><span class="cr-num" id="${id}"></span></div>`).join('')}</div>`;
  const escolher = (raiz, nome, valor) => raiz.querySelectorAll(`[data-${nome}]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[nome] === String(valor))));
  const J = e => e >= 1e6 ? br(e / 1e6, 2) + ' MJ' : e >= 1e4 ? br(e / 1e3, 1) + ' kJ' : br(e, e < 10 ? 2 : 0) + ' J';

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Trabalho de uma força</h1>
      <p class="au-abre">Carregar uma mochila pesada parada cansa, mas, para a Física, não realiza trabalho. Trabalho, aqui, é força que desloca alguma coisa na direção em que empurra.</p></header>
      <section class="au-bloco"><h2>τ = F · d · cos θ</h2>
        <p>O trabalho (τ, em joules) mede a energia que uma força transfere ao deslocar um corpo. Conta só a <b>parte da força na direção do movimento</b>: F·cos θ, em que θ é o ângulo entre a força e o deslocamento.</p>
        <ul class="au-pegadinhas"><li>θ = 0° (força a favor): τ = F·d, positivo, a força dá energia.</li><li>θ = 90° (força perpendicular): <b>τ = 0</b>. Ex.: carregar a mala andando no plano; a força centrípeta.</li><li>θ = 180° (força contra): τ negativo, a força tira energia (atrito, freio).</li></ul>
        <p><b>Trabalho do peso:</b> τ<sub>P</sub> = m·g·h, positivo quando o corpo desce e negativo quando sobe. Não depende do caminho, só da diferença de altura.</p>
        <p><b>Exemplo 1 (resolvido).</b> Empurrar um carrinho com 20 N por 5 m, na direção do movimento: τ = 20 × 5 = <b>100 J</b>.</p>
        <p><b>Exemplo 2 (sua vez).</b> Puxar um trenó com 50 N numa corda a 60° do chão, por 10 m (cos 60° = 0,5): τ = 50 × 10 × 0,5 = … (resposta: 250 J).</p></section>
      <section class="cr-sim" aria-label="Trabalho com ângulo"><h3>Puxe a caixa por 10 m</h3>
        <p class="pista">Antes de mexer: puxando a corda mais inclinada, com a mesma força, o trabalho aumenta ou diminui?</p>
        ${ctl('w1-f', 'Força (N)', 0, 100, 50, 5)}${ctl('w1-a', 'Ângulo com o chão (°)', 0, 90, 30, 5)}
        <svg id="w1-svg" viewBox="0 0 320 100" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['w1-fx', 'Força útil (F·cos θ)'], ['w1-t', 'Trabalho em 10 m'], ['w1-perd', 'Não trabalha (F·sen θ)']])}
        <div class="au-recado" id="w1-recado" aria-live="polite"></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> τ = F·d·cos θ. Força perpendicular ao movimento não realiza trabalho. No gráfico F × d, o trabalho é a área.</p></section>
      ${P(perg('Uma pessoa carrega uma mala andando num piso horizontal, em velocidade constante. O trabalho da força que ela faz na mala é:', ['zero', 'positivo', 'negativo', 'igual ao peso da mala'], 0, 'A força é vertical e o deslocamento, horizontal.') + perg('O trabalho do peso de um corpo de 2 kg que desce 3 m é (g = 10 m/s²):', ['+60 J', '−60 J', '+6 J', '0'], 0, 'τ = m·g·h = 2 × 10 × 3, positivo na descida.'))}`,

    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Energia cinética</h1>
      <p class="au-abre">Revisão: trabalho é energia transferida por uma força. A energia que um corpo tem por estar em movimento é a cinética. Ela explica por que a 80 km/h o carro precisa de quatro vezes mais espaço para frear do que a 40 km/h.</p></header>
      <section class="au-bloco"><h2>E<sub>c</sub> = m · v² / 2</h2>
        <p>A energia cinética cresce com a massa e com o <b>quadrado</b> da velocidade. Dobrou a velocidade, a energia <b>quadruplica</b>; triplicou, fica 9 vezes maior.</p>
        <p><b>Teorema da energia cinética:</b> o trabalho total das forças é a variação da energia cinética: <b>τ<sub>total</sub> = ΔE<sub>c</sub></b>. Para frear, o atrito precisa realizar um trabalho negativo igual a toda a E<sub>c</sub>: com força de freio constante, a distância é proporcional a v².</p>
        <p><b>Exemplo 1 (resolvido).</b> Bola de 2 kg a 3 m/s: E<sub>c</sub> = 2 × 9 / 2 = <b>9 J</b>.</p>
        <p><b>Exemplo 2 (sua vez).</b> Um carro de 1 000 kg a 20 m/s para em 40 m. A força média do freio é E<sub>c</sub>/d = 200 000/40 = … (resposta: 5 000 N).</p></section>
      <section class="cr-sim" aria-label="Distância de frenagem"><h3>Freie um carro de 1 000 kg</h3>
        <p class="pista">Antes de mexer: de 40 para 80 km/h, a distância de frenagem dobra ou quadruplica?</p>
        ${ctl('w2-v', 'Velocidade (km/h)', 20, 120, 40, 10)}
        <svg id="w2-svg" viewBox="0 0 320 50" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['w2-ms', 'Em m/s'], ['w2-ec', 'Energia cinética'], ['w2-d', 'Distância para parar']])}
        <div class="au-recado" id="w2-recado" aria-live="polite"></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> E<sub>c</sub> = mv²/2; dobrar v quadruplica a energia e a distância de frenagem. τ<sub>total</sub> = ΔE<sub>c</sub>.</p></section>
      ${P(perg('Se a velocidade de um corpo triplica, sua energia cinética fica:', ['9 vezes maior', '3 vezes maior', '6 vezes maior', 'igual'], 0, 'E<sub>c</sub> ∝ v².') + perg('Um carro a 40 km/h freia em 10 m. Com o mesmo freio, a 80 km/h, ele freia em cerca de:', ['40 m', '20 m', '80 m', '10 m'], 0, 'Distância ∝ v²: 2² = 4.'))}`,

    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Energia potencial: gravitacional e elástica</h1>
      <p class="au-abre">Revisão: E<sub>c</sub> = mv²/2. Existe energia "guardada" também: um livro no alto da estante, um arco esticado, a mola do carrinho de corda. É a energia potencial, pronta para virar movimento.</p></header>
      <section class="au-bloco"><h2>Gravitacional: E<sub>p</sub> = m · g · h</h2>
        <p>É o trabalho que o peso pode realizar ao descer até o nível de referência. A altura é medida a partir de um nível que você escolhe (o chão, a mesa); o que importa nas contas é a <b>diferença</b> de altura.</p>
        <p><b>Exemplo 1 (resolvido).</b> Vaso de 5 kg a 4 m do chão: E<sub>p</sub> = 5 × 10 × 4 = <b>200 J</b>.</p></section>
      <section class="au-bloco"><h2>Elástica: E<sub>el</sub> = k · x² / 2</h2>
        <p><b>Lei de Hooke:</b> a força de uma mola é proporcional à deformação: <b>F = k · x</b> (k é a constante elástica, em N/m; mola "dura" tem k grande). A energia guardada é a área do gráfico F × x, um triângulo: <b>k·x²/2</b>.</p>
        <p><b>Exemplo 2 (sua vez).</b> Mola de k = 200 N/m comprimida 0,1 m: E = 200 × 0,01 / 2 = … (resposta: 1 J).</p>
        <p><b>Mola dura × mola mole, com a mesma força:</b> x = F/k, então E = F²/(2k). A mola mais mole deforma mais e guarda <b>mais</b> energia.</p></section>
      <section class="cr-sim" aria-label="Mola"><h3>Comprima uma mola</h3>
        <p class="pista">Antes de mexer: comprimindo o dobro, a energia guardada dobra ou quadruplica?</p>
        ${ctl('w3-k', 'Constante k (N/m)', 100, 1000, 400, 50)}${ctl('w3-x', 'Compressão x (cm)', 0, 30, 10)}
        <svg id="w3-svg" viewBox="0 0 320 70" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['w3-f', 'Força da mola'], ['w3-e', 'Energia guardada'], ['w3-h', 'Lança 100 g até']])}
        <div class="au-recado" id="w3-recado" aria-live="polite"></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> E<sub>p</sub> = mgh; F = kx; E<sub>el</sub> = kx²/2. Comprimir o dobro guarda 4 vezes mais energia.</p></section>
      ${P(perg('Uma mola de k = 100 N/m sob força de 20 N se deforma:', ['0,2 m', '2 000 m', '5 m', '0,02 m'], 0, 'x = F/k.') + perg('A energia de um carrinho de corda, ao ser solto, transforma-se principalmente em:', ['cinética, vinda da energia elástica da mola', 'elétrica', 'térmica, vinda da química', 'potencial gravitacional'], 0, 'Mola comprimida → movimento, como num estilingue.'))}`,

    c4: `<header><div class="au-trilha">Aprender · Capítulo 4</div><h1>Conservação da energia mecânica</h1>
      <p class="au-abre">Revisão: cinética (movimento) e potencial (posição). Numa montanha-russa sem atrito, uma vira a outra o tempo todo, e a soma não muda. Com atrito, parte vai embora como calor.</p></header>
      <section class="au-bloco"><h2>E<sub>mec</sub> = E<sub>c</sub> + E<sub>p</sub> = constante</h2>
        <p>Sem atrito nem resistência do ar, a energia mecânica se conserva. De uma altura h, partindo do repouso: m·g·h = m·v²/2 → <b>v = √(2·g·h)</b>. A <b>massa não importa</b>: um carrinho cheio e um vazio chegam com a mesma velocidade.</p>
        <p><b>Exemplo 1 (resolvido).</b> Montanha-russa que desce 20 m sem atrito: v = √(2 × 10 × 20) = <b>20 m/s</b> (72 km/h), em qualquer formato de pista.</p>
        <p><b>Exemplo 2 (sua vez).</b> Um atleta corre a 10 m/s e usa a vara para transformar essa energia em altura: h = v²/(2g) = 100/20 = … (resposta: 5 m de subida do centro de massa).</p></section>
      <section class="cr-sim" aria-label="Montanha-russa"><h3>Solte o carrinho do alto</h3>
        <p class="pista">Antes de mexer: com atrito, o carrinho consegue subir de volta à altura de onde partiu?</p>
        ${botoes('atr', [['0', 'Sem atrito'], ['1', 'Com atrito']])}
        ${ctl('w4-h', 'Altura inicial (m)', 10, 40, 30, 5)}
        <svg id="w4-svg" viewBox="0 0 320 130" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['w4-vb', 'Velocidade no vale'], ['w4-vc', 'No topo do morro (20 m)'], ['w4-q', 'Virou calor']])}
        <div class="au-recado" id="w4-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Quando há atrito</h2>
        <p>Atrito, resistência do ar e deformações transformam parte da energia mecânica em <b>térmica</b> (e som). A energia total continua se conservando; o que diminui é a mecânica. Energia dissipada = E<sub>mec inicial</sub> − E<sub>mec final</sub>.</p>
        <p>Uma bola que quica volta cada vez mais baixo; um balanço sem impulso para. Carros elétricos usam a "frenagem regenerativa" para devolver parte da E<sub>c</sub> à bateria em vez de jogá-la fora como calor nos freios.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> sem atrito, mgh vira mv²/2 e v = √(2gh), sem depender da massa. Com atrito, a diferença vira calor.</p></section>
      ${P(perg('Duas bolas, de 1 kg e de 5 kg, caem da mesma altura sem resistência do ar. Ao chegar ao chão:', ['têm a mesma velocidade', 'a de 5 kg é mais rápida', 'a de 1 kg é mais rápida', 'têm a mesma energia cinética'], 0, 'v = √(2gh) não depende da massa.') + perg('Um bloco de 2 kg desce uma rampa de 5 m de altura e chega embaixo a 8 m/s. A energia dissipada foi:', ['36 J', '100 J', '64 J', '0'], 0, 'mgh = 100 J; E<sub>c</sub> = 64 J; diferença = 36 J.'))}`,

    c5: `<header><div class="au-trilha">Aprender · Capítulo 5</div><h1>Potência e rendimento</h1>
      <p class="au-abre">Revisão: energia se conserva, mas se dissipa. Subir a escada correndo ou andando exige o mesmo trabalho; o que muda é a rapidez. Essa rapidez é a potência.</p></header>
      <section class="au-bloco"><h2>P = τ / Δt = F · v</h2>
        <p>Potência é trabalho (ou energia) por tempo, em watts (W = J/s). Com força constante na direção do movimento, <b>P = F · v</b>: é a potência que um motor precisa para manter o carro a uma velocidade contra a resistência do ar.</p>
        <p><b>Rendimento:</b> η = P<sub>útil</sub>/P<sub>total</sub>. Uma bomba que gasta 2 000 W e entrega 1 000 W de trabalho útil tem η = 50%.</p>
        <p><b>Usinas:</b> a potência teórica de uma hidrelétrica é a energia potencial da água que cai por segundo: P = (massa por segundo) × g × h.</p>
        <p><b>Exemplo 1 (resolvido).</b> Uma pessoa de 60 kg sobe 3 m de escada em 6 s: τ = 60 × 10 × 3 = 1 800 J; P = 1 800/6 = <b>300 W</b>. Em 3 s, mesmo trabalho e 600 W.</p>
        <p><b>Exemplo 2 (sua vez).</b> Um carro a 30 m/s enfrenta 600 N de resistência. P = F·v = 600 × 30 = … (resposta: 18 kW).</p></section>
      <section class="cr-sim" aria-label="Subir a escada"><h3>Suba a escada de um prédio</h3>
        <p class="pista">Antes de mexer: correndo, você realiza mais trabalho ou só mais potência?</p>
        ${ctl('w5-m', 'Massa (kg)', 40, 100, 60, 5)}${ctl('w5-h', 'Altura (m)', 3, 30, 9, 3)}${ctl('w5-t', 'Tempo (s)', 3, 60, 15, 1)}
        ${trio([['w5-tr', 'Trabalho'], ['w5-p', 'Potência'], ['w5-lamp', 'Equivale a']])}
        <div class="au-recado" id="w5-recado" aria-live="polite"></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> P = τ/Δt = F·v. Mais rápido = mesmo trabalho, mais potência. η = útil/total.</p></section>
      ${P(perg('Duas pessoas iguais sobem a mesma escada, uma em 10 s e outra em 20 s. A que sobe em 10 s:', ['realiza o mesmo trabalho com o dobro da potência', 'realiza o dobro do trabalho', 'realiza metade do trabalho', 'tem a mesma potência'], 0, 'τ = mgh igual; P = τ/t.') + perg('Um motor realiza 600 J em 3 s. Sua potência é:', ['200 W', '1 800 W', '600 W', '0,005 W'], 0, 'P = 600/3.'))}`
  };

  const sims = {
    c1(raiz) {
      const f = $(raiz, 'w1-f'), a = $(raiz, 'w1-a');
      const des = () => {
        const F = +f.value, A = +a.value, c = Math.cos(A * Math.PI / 180), fx = F * c, t = fx * 10;
        $(raiz, 'w1-f-o').textContent = F + ' N'; $(raiz, 'w1-a-o').textContent = A + '°';
        const L = 20 + F * 0.9, x2 = 150 + L * c, y2 = 60 - L * Math.sin(A * Math.PI / 180);
        $(raiz, 'w1-svg').innerHTML = `<line x1="10" y1="80" x2="310" y2="80" stroke="currentColor" opacity=".5"/><rect x="100" y="40" width="50" height="40" rx="4" fill="#c9783d"/><line x1="150" y1="60" x2="${x2}" y2="${y2}" stroke="${COR.vermelho}" stroke-width="3"/><line x1="150" y1="60" x2="${150 + L * c}" y2="60" stroke="${COR.verde}" stroke-width="3" stroke-dasharray="5 3"/><text x="${150 + L * c / 2}" y="74" font-size="10" text-anchor="middle" fill="${COR.verde}">F·cos θ</text>`;
        $(raiz, 'w1-fx').textContent = br(fx, 1) + ' N'; $(raiz, 'w1-t').textContent = br(t, 0) + ' J'; $(raiz, 'w1-perd').textContent = br(F * Math.sin(A * Math.PI / 180), 1) + ' N';
        $(raiz, 'w1-recado').textContent = A === 90 ? 'Força totalmente perpendicular ao movimento: trabalho zero, por mais força que você faça.' : `τ = F·d·cos θ = ${F} × 10 × ${br(c, 2)} = ${br(t, 0)} J. Só a parte da força na direção do movimento (verde) realiza trabalho.`;
      };
      [f, a].forEach(e => e.addEventListener('input', des)); des();
    },
    c2(raiz) {
      const v = $(raiz, 'w2-v'), m = 1000, a = 7;
      const des = () => {
        const kmh = +v.value, ms = kmh / 3.6, ec = m * ms * ms / 2, d = ms * ms / (2 * a), d40 = (40 / 3.6) ** 2 / (2 * a);
        $(raiz, 'w2-v-o').textContent = kmh + ' km/h';
        $(raiz, 'w2-svg').innerHTML = `<rect x="10" y="15" width="300" height="14" rx="7" fill="var(--superficie-2)"/><rect x="10" y="15" width="${Math.min(300, d / 80 * 300)}" height="14" rx="7" fill="${d > 40 ? COR.vermelho : COR.amarelo}"/><text x="10" y="45" font-size="10" fill="currentColor">0</text><text x="310" y="45" font-size="10" text-anchor="end" fill="currentColor">80 m</text>`;
        $(raiz, 'w2-ms').textContent = br(ms, 1) + ' m/s'; $(raiz, 'w2-ec').textContent = J(ec); $(raiz, 'w2-d').textContent = br(d, 1) + ' m';
        $(raiz, 'w2-recado').textContent = `Ec = ${br(ec / 1000, 0)} kJ. Com o mesmo freio, a distância é proporcional a v². ` + (kmh === 40 ? `A 40 km/h, ${br(d40, 1)} m. Aumente a velocidade e compare.` : `A ${kmh} km/h, ${br(d / d40, 2)} vezes a distância a 40 km/h (${br(d40, 1)} m).`) + ' Só a frenagem, sem o tempo de reação.';
      };
      v.addEventListener('input', des); des();
    },
    c3(raiz) {
      const k = $(raiz, 'w3-k'), x = $(raiz, 'w3-x');
      const des = () => {
        const K = +k.value, X = +x.value / 100, F = K * X, E = K * X * X / 2, h = E / (0.1 * 10);
        $(raiz, 'w3-k-o').textContent = K + ' N/m'; $(raiz, 'w3-x-o').textContent = br(X * 100, 0) + ' cm';
        const comp = 200 - X * 400, voltas = 12; let d = 'M20 35';
        for (let i = 1; i <= voltas; i++) d += ` L${20 + comp * (i - 0.5) / voltas} ${i % 2 ? 20 : 50} L${20 + comp * i / voltas} 35`;
        $(raiz, 'w3-svg').innerHTML = `<line x1="18" y1="10" x2="18" y2="60" stroke="currentColor" stroke-width="3"/><path d="${d}" fill="none" stroke="${COR.azul}" stroke-width="2"/><rect x="${20 + comp}" y="20" width="30" height="30" rx="4" fill="#c9783d"/>`;
        $(raiz, 'w3-f').textContent = br(F, 0) + ' N'; $(raiz, 'w3-e').textContent = J(E); $(raiz, 'w3-h').textContent = br(h, 1) + ' m';
        $(raiz, 'w3-recado').textContent = X === 0 ? 'Sem deformação, sem força e sem energia. Comprima a mola.' : `F = k·x = ${K} × ${br(X, 2)} = ${br(F, 0)} N. E = k·x²/2 = ${J(E)}. Com o dobro da compressão, a energia fica 4 vezes maior.`;
      };
      [k, x].forEach(e => e.addEventListener('input', des)); des();
    },
    c4(raiz) {
      let atr = 0;
      const h = $(raiz, 'w4-h');
      const des = () => {
        const H = +h.value, perda = atr ? 0.25 : 0, g = 10;
        const vb = Math.sqrt(2 * g * H * (1 - perda / 2)), sobra = H * (1 - perda) - 20, vc = sobra > 0 ? Math.sqrt(2 * g * sobra) : 0;
        $(raiz, 'w4-h-o').textContent = H + ' m';
        const Y = y => 120 - y * 2.5;
        $(raiz, 'w4-svg').innerHTML = `<path d="M10 ${Y(H)} C 60 ${Y(H)}, 70 ${Y(0)}, 120 ${Y(0)} S 180 ${Y(20)}, 210 ${Y(20)} S 260 ${Y(0)}, 310 ${Y(0)}" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="14" cy="${Y(H) - 7}" r="7" fill="${COR.vermelho}"/><line x1="10" y1="${Y(H * (1 - perda))}" x2="310" y2="${Y(H * (1 - perda))}" stroke="${COR.amarelo}" stroke-dasharray="4 4"/><text x="310" y="${Y(H * (1 - perda)) - 4}" font-size="10" text-anchor="end" fill="currentColor">energia disponível</text>`;
        $(raiz, 'w4-vb').textContent = br(vb, 1) + ' m/s'; $(raiz, 'w4-vc').textContent = sobra > 0 ? br(vc, 1) + ' m/s' : 'não chega'; $(raiz, 'w4-q').textContent = br(perda * 100, 0) + '%';
        $(raiz, 'w4-recado').textContent = atr ? `Com atrito, 25% da energia vira calor até o fim da pista: o carrinho não volta à altura inicial. ${sobra > 0 ? '' : 'Desta vez, nem passa do morro de 20 m.'}` : `Sem atrito: v = √(2gh) = √(2 × 10 × ${H}) = ${br(vb, 1)} m/s no vale, para qualquer massa. No morro de 20 m, sobra a energia de ${H - 20} m de queda.`;
        escolher(raiz, 'atr', atr);
      };
      raiz.querySelectorAll('[data-atr]').forEach(b => b.addEventListener('click', () => { atr = +b.dataset.atr; des(); }));
      h.addEventListener('input', des); des();
    },
    c5(raiz) {
      const m = $(raiz, 'w5-m'), h = $(raiz, 'w5-h'), t = $(raiz, 'w5-t');
      const des = () => {
        const M = +m.value, H = +h.value, T = +t.value, tr = M * 10 * H, p = tr / T;
        $(raiz, 'w5-m-o').textContent = M + ' kg'; $(raiz, 'w5-h-o').textContent = H + ' m (' + br(H / 3, 0) + ' andares)'; $(raiz, 'w5-t-o').textContent = T + ' s';
        $(raiz, 'w5-tr').textContent = J(tr); $(raiz, 'w5-p').textContent = br(p, 0) + ' W'; $(raiz, 'w5-lamp').textContent = br(p / 9, 0) + ' LEDs de 9 W';
        $(raiz, 'w5-recado').textContent = `τ = m·g·h = ${M} × 10 × ${H} = ${br(tr, 0)} J, não importa o tempo. P = τ/t = ${br(p, 0)} W. Suba mais rápido e o trabalho não muda; a potência, sim.`;
      };
      [m, h, t].forEach(e => e.addEventListener('input', des)); des();
    }
  };

  const basico = [
    { t: 'Uma força de 20 N desloca um carrinho 5 m, na mesma direção e sentido. O trabalho é:', a: ['100 J', '4 J', '25 J', '0,25 J'], c: 0, r: ['τ = F·d = 20 × 5.', '<b>100 J</b>.'] },
    { t: 'Uma pessoa segura uma sacola e anda 10 m num piso horizontal. O trabalho da força que ela faz na sacola é:', a: ['zero', 'positivo', 'negativo', 'igual ao peso vezes 10 m'], c: 0, r: ['A força é vertical; o deslocamento, horizontal (θ = 90°).', 'cos 90° = 0: <b>trabalho zero</b>.'] },
    { t: 'O trabalho do peso de um corpo de 2 kg que desce 3 m é (g = 10 m/s²):', a: ['+60 J', '−60 J', '+6 J', '+30 J'], c: 0, r: ['τ = m·g·h, positivo na descida.', '<b>+60 J</b>.'] },
    { t: 'A energia cinética de um corpo de 2 kg a 3 m/s é:', a: ['9 J', '6 J', '18 J', '3 J'], c: 0, r: ['E<sub>c</sub> = m·v²/2 = 2 × 9/2.', '<b>9 J</b>.'], armadilha: 'Esquecer de elevar a velocidade ao quadrado (3 J).' },
    { t: 'Se a velocidade de um carro dobra, sua energia cinética:', a: ['quadruplica', 'dobra', 'não muda', 'cai pela metade'], c: 0, r: ['E<sub>c</sub> ∝ v².', '2² = 4: <b>quadruplica</b>.'] },
    { t: 'A energia potencial gravitacional de um vaso de 5 kg a 4 m do chão é (g = 10 m/s²):', a: ['200 J', '20 J', '9 J', '50 J'], c: 0, r: ['E<sub>p</sub> = m·g·h = 5 × 10 × 4.', '<b>200 J</b>.'] },
    { t: 'Uma mola de k = 200 N/m é comprimida 0,1 m. A energia elástica armazenada é:', a: ['1 J', '20 J', '2 J', '10 J'], c: 0, r: ['E = k·x²/2 = 200 × 0,01/2.', '<b>1 J</b>.'] },
    { t: 'Uma mola de k = 100 N/m sob uma força de 20 N sofre deformação de:', a: ['0,2 m', '5 m', '2 000 m', '0,5 m'], c: 0, r: ['F = k·x → x = 20/100.', '<b>0,2 m</b>.'] },
    { t: 'Um corpo cai 5 m a partir do repouso, sem resistência do ar (g = 10 m/s²). Ao chegar ao chão, sua velocidade é:', a: ['10 m/s', '50 m/s', '5 m/s', '100 m/s'], c: 0, r: ['v = √(2gh) = √100.', '<b>10 m/s</b>.'] },
    { t: 'Um motor realiza 600 J de trabalho em 3 s. Sua potência é:', a: ['200 W', '1 800 W', '603 W', '0,2 W'], c: 0, r: ['P = τ/t.', '<b>200 W</b>.'] },
    { t: 'Um motor recebe 100 J e realiza 80 J de trabalho útil. Seu rendimento é:', a: ['80%', '20%', '125%', '100%'], c: 0, r: ['η = 80/100.', '<b>80%</b>.'] },
    { t: 'Quando há atrito, a energia mecânica perdida se transforma principalmente em:', a: ['energia térmica', 'energia potencial', 'energia elétrica', 'nada: ela desaparece'], c: 0, r: ['A energia total se conserva.', 'A mecânica perdida vira <b>calor</b> (e som).'] }
  ];
  const enem = [
    { t: 'Um carro a 40 km/h precisa de 10 m para frear. Com o mesmo sistema de freios, a 80 km/h ele precisará de aproximadamente:', a: ['40 m', '20 m', '80 m', '10 m', '160 m'], c: 0, r: ['O freio tem de dissipar toda a E<sub>c</sub>, que é proporcional a v².', 'Velocidade × 2 → distância × 4 = <b>40 m</b>.'], armadilha: 'Achar que a distância dobra.' },
    { t: 'Um carrinho de montanha-russa parte do repouso a 20 m de altura. Sem atrito, ao passar pelo ponto mais baixo da pista ele terá velocidade de (g = 10 m/s²):', a: ['20 m/s (72 km/h)', '200 m/s', '10 m/s', '40 m/s', '14 m/s'], c: 0, r: ['mgh = mv²/2 → v = √(2 × 10 × 20) = √400.', '<b>20 m/s</b>, para qualquer massa e qualquer formato da pista.'] },
    { t: 'No salto com vara, um atleta corre a 10 m/s e converte essa energia cinética em potencial. Desprezando perdas, seu centro de massa pode subir até (g = 10 m/s²):', a: ['5 m', '10 m', '1 m', '20 m', '50 m'], c: 0, r: ['mv²/2 = mgh → h = v²/2g = 100/20.', '<b>5 m</b>.'] },
    { t: 'Galileu argumentou que corpos de massas diferentes, soltos da mesma altura e sem resistência do ar, chegam juntos ao chão. Pela conservação da energia, isso acontece porque:', a: ['v = √(2gh) não depende da massa', 'o corpo mais pesado tem menos energia', 'a gravidade é maior para corpos leves', 'a energia cinética não depende da velocidade', 'o ar empurra os corpos pesados'], c: 0, r: ['mgh = mv²/2: a massa se cancela.', 'A velocidade de chegada <b>não depende da massa</b>.'] },
    { t: 'Uma escada rolante leva 20 pessoas de 70 kg a uma altura de 6 m em 30 s. A potência mínima do motor é (g = 10 m/s²):', a: ['2 800 W', '84 000 W', '1 400 W', '280 W', '4 200 W'], c: 0, r: ['τ = 20 × 70 × 10 × 6 = 84 000 J.', 'P = 84 000/30 = <b>2 800 W</b>.'] },
    { t: 'Numa criança balançando, sem atritos, a energia cinética é máxima:', a: ['no ponto mais baixo da trajetória', 'nos pontos mais altos', 'no meio da subida', 'quando ela para', 'em todos os pontos igualmente'], c: 0, r: ['Embaixo, a altura é mínima.', 'Toda a potencial virou cinética: <b>velocidade máxima no ponto mais baixo</b>.'] },
    { t: 'No arco e flecha, ao soltar a corda, a principal transformação de energia é:', a: ['elástica em cinética', 'cinética em elástica', 'térmica em cinética', 'química em elétrica', 'gravitacional em elástica'], c: 0, r: ['O arco deformado guarda energia elástica.', 'Ela vira <b>cinética</b> da flecha.'] },
    { t: 'Carros elétricos usam a frenagem regenerativa. Em vez de dissipar a energia cinética como calor nos freios, ela:', a: ['é convertida de volta em energia elétrica e guardada na bateria', 'é destruída', 'vira energia potencial gravitacional', 'aumenta a velocidade', 'vira energia nuclear'], c: 0, r: ['O motor funciona como gerador ao frear.', 'Parte da E<sub>c</sub> volta como <b>energia elétrica</b>.'] },
    { t: 'Duas pessoas de 60 kg sobem a mesma escada de 3 m de altura, uma em 6 s e outra em 3 s. Comparando:', a: ['as duas realizam 1 800 J; a mais rápida tem potência de 600 W', 'a mais rápida realiza o dobro do trabalho', 'as duas têm a mesma potência', 'a mais lenta realiza mais trabalho', 'a mais rápida tem 300 W'], c: 0, r: ['τ = 60 × 10 × 3 = 1 800 J para as duas.', 'P = 1 800/3 = <b>600 W</b> (e 300 W para a outra).'] },
    { t: 'Uma barra de cereal fornece cerca de 100 kcal (420 kJ). Quantas vezes uma pessoa de 70 kg poderia subir 30 m de escada com essa energia, se toda ela virasse trabalho? (g = 10 m/s²)', a: ['20 vezes', '2 vezes', '200 vezes', '1 vez', '14 vezes'], c: 0, r: ['Cada subida: 70 × 10 × 30 = 21 000 J.', '420 000/21 000 = <b>20 vezes</b>. Na prática bem menos: o corpo tem rendimento de uns 25%.'] },
    { t: 'O martelo de um bate-estaca, de 200 kg, cai de 5 m sobre a estaca. A energia que ele leva até o impacto é (g = 10 m/s²):', a: ['10 000 J', '1 000 J', '40 J', '100 000 J', '2 000 J'], c: 0, r: ['E<sub>p</sub> = m·g·h = 200 × 10 × 5.', '<b>10 000 J</b>.'] },
    { t: 'Uma bola é solta e, a cada quique, volta a uma altura menor. Isso acontece porque:', a: ['em cada choque parte da energia mecânica vira calor, som e deformação', 'a gravidade aumenta a cada quique', 'a massa da bola diminui', 'a energia é destruída', 'a energia potencial aumenta'], c: 0, r: ['Choques reais não são perfeitamente elásticos.', 'Parte da energia é <b>dissipada</b>; a total se conserva.'] }
  ];
  const dificil = [
    { t: 'Um bloco de 2 kg parte do repouso no alto de uma rampa de 5 m de altura e chega embaixo a 8 m/s (g = 10 m/s²). A energia dissipada pelo atrito foi:', a: ['36 J', '64 J', '100 J', '164 J', '0'], c: 0, r: ['Início: m·g·h = 100 J. Fim: m·v²/2 = 64 J.', 'Dissipada = 100 − 64 = <b>36 J</b>.'] },
    { t: 'Uma mola de k = 800 N/m, comprimida 0,1 m, lança verticalmente um bloco de 100 g. Sem perdas, o bloco sobe até (g = 10 m/s²):', a: ['4 m', '40 m', '0,4 m', '8 m', '2 m'], c: 0, r: ['E<sub>el</sub> = 800 × 0,01/2 = 4 J.', 'h = E/(m·g) = 4/(0,1 × 10) = <b>4 m</b>.'] },
    { t: 'Para um carrinho completar sem atrito um looping de raio R, partindo do repouso, a altura mínima de partida é 2,5R. Para R = 4 m, essa altura é:', a: ['10 m', '8 m', '4 m', '12 m', '16 m'], c: 0, r: ['No topo do looping (altura 2R), a velocidade mínima vem de v² = g·R.', 'Energia: m·g·h = m·g·2R + m·g·R/2 → h = 2,5R = <b>10 m</b>.'] },
    { t: 'Um carro de 1 000 kg a 20 m/s freia e para em 40 m. A força média de frenagem é:', a: ['5 000 N', '500 N', '10 000 N', '200 000 N', '250 N'], c: 0, r: ['E<sub>c</sub> = 1 000 × 400/2 = 200 000 J.', 'τ = F·d → F = 200 000/40 = <b>5 000 N</b>.'] },
    { t: 'Um carro mantém 30 m/s numa estrada plana, enfrentando 600 N de resistência do ar e do atrito. A potência que o motor entrega às rodas é:', a: ['18 kW', '20 W', '1,8 kW', '180 kW', '630 W'], c: 0, r: ['Velocidade constante: força do motor = resistência.', 'P = F·v = 600 × 30 = 18 000 W = <b>18 kW</b>.'] },
    { t: 'Uma bomba eleva 1 000 L de água a 10 m de altura em 100 s, com rendimento de 50% (g = 10 m/s²). A potência que ela consome é:', a: ['2 000 W', '1 000 W', '500 W', '100 000 W', '200 W'], c: 0, r: ['Útil: 1 000 × 10 × 10 = 100 000 J em 100 s = 1 000 W.', 'Com 50%: consumida = <b>2 000 W</b>.'] },
    { t: 'Para esticar uma mola de k = 500 N/m de 0 até 0,2 m, o trabalho necessário é:', a: ['10 J', '100 J', '20 J', '50 J', '5 J'], c: 0, r: ['Área do triângulo no gráfico F × x: k·x²/2.', '500 × 0,04/2 = <b>10 J</b>.'], armadilha: 'Usar F·x com a força final (20 J): a força cresce aos poucos.' },
    { t: 'Um pêndulo é solto de uma altura 0,8 m acima do ponto mais baixo. Sem perdas, a velocidade no ponto mais baixo é (g = 10 m/s²):', a: ['4 m/s', '8 m/s', '16 m/s', '2 m/s', '0,8 m/s'], c: 0, r: ['v = √(2gh) = √16.', '<b>4 m/s</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2016 · Questão 47', 'A usina de Itaipu é uma das maiores hidrelétricas do mundo em geração de energia. Com 20 unidades geradoras e 14 000 MW de potência total instalada, apresenta uma queda de 118,4 m e vazão nominal de 690 m³/s por unidade geradora. O cálculo da potência teórica leva em conta a altura da massa de água represada pela barragem, a gravidade local (10 m/s²) e a densidade da água (1 000 kg/m³). A diferença entre a potência teórica e a instalada é a potência não aproveitada.\n\nDisponível em: www.itaipu.gov.br. Acesso em: 11 maio 2013 (adaptado).\n\nQual é a potência, em MW, não aproveitada em cada unidade geradora de Itaipu?',
      ['0', '1,18', '116,96', '816,96', '13 183,04'], 2,
      ['Potência teórica por unidade: massa de água por segundo × g × h = 690 000 kg/s × 10 × 118,4 = 816 960 000 W = 816,96 MW.', 'Potência instalada por unidade: 14 000/20 = 700 MW.', 'Não aproveitada: 816,96 − 700 = <b>116,96 MW</b>. Resposta: C.'], 'Parar na potência teórica (D) ou usar as 20 unidades juntas (E).'),
    cursoMM.real('ENEM 2022 · Questão 112', 'Um pai faz um balanço utilizando dois segmentos paralelos e iguais da mesma corda para fixar uma tábua a uma barra horizontal. Por segurança, opta por um tipo de corda cuja tensão de ruptura seja 25% superior à tensão máxima calculada nas seguintes condições:\n\n• O ângulo máximo atingido pelo balanço em relação à vertical é igual a 90°;\n\n• Os filhos utilizarão o balanço até que tenham uma massa de 24 kg.\n\nAlém disso, ele aproxima o movimento do balanço para o movimento circular uniforme, considera que a aceleração da gravidade é igual a 10 m/s² se despreza forças dissipativas.\n\nQual é a tensão de ruptura da corda escolhida?',
      ['120 N', '300 N', '360 N', '450 N', '900 N'], 3,
      ['Saindo de 90° (altura igual ao comprimento L da corda), no ponto mais baixo: m·g·L = m·v²/2 → v² = 2·g·L.', 'Embaixo, a tração total faz o papel de força centrípeta mais o peso: T = m·g + m·v²/L = 3·m·g = 3 × 240 = 720 N, ou 360 N em cada corda.', 'Com 25% de folga: 360 × 1,25 = <b>450 N</b>. Resposta: D.'], 'Esquecer que são duas cordas (900 N) ou parar no valor sem a folga (360 N).'),
    cursoMM.real('ENEM 2012 · Questão 50', 'Os carrinhos de brinquedo podem ser de vários tipos. Dentre eles, há os movidos a corda, em que uma mola em seu interior é comprimida quando a criança puxa o carrinho para trás. Ao ser solto, o carrinho entra em movimento enquanto a mola volta à sua forma inicial.\n\nO processo de conversão de energia que ocorre no carrinho descrito também é verificado em',
      ['Um dínamo.', 'Um freio de automóvel.', 'Um motor a combustão.', 'Uma usina hidroelétrica.', 'Uma atiradeira (estilingue).'], 4,
      ['No carrinho, a energia potencial <b>elástica</b> da mola vira energia <b>cinética</b>.', 'O estilingue faz o mesmo: a borracha esticada lança a pedra. Resposta: E.'], 'O freio faz o contrário (cinética em térmica).'),
    cursoMM.real('ENEM 2015 · Questão 70', 'Um garoto foi à loja comprar um estilingue e encontrou dois modelos: um com borracha mais “dura” e outro com borracha mais “mole”. O garoto concluiu que o mais adequado seria o que proporcionasse maior alcance horizontal, D, para as mesmas condições de arremesso, quando submetidos à mesma força aplicada. Sabe-se que a constante elástica kd (do estilingue mais “duro”) é o dobro da constante elástica km (do estilingue mais “mole”).\n\nA razão entre os alcances Dd / Dm, referentes aos estilingues com borrachas “dura” e “mole”, respectivamente, é igual a',
      ['1 / 4.', '1 / 2.', '1.', '2.', '4.'], 1,
      ['Com a mesma força, x = F/k, e a energia guardada é E = k·x²/2 = F²/(2k): a borracha mais dura guarda <b>metade</b> da energia.', 'A energia vira cinética (∝ v²), e o alcance de um lançamento é proporcional a v². Logo D<sub>d</sub>/D<sub>m</sub> = <b>1/2</b>. Resposta: B.'], 'Achar que a borracha mais dura lança mais longe: com a mesma força, ela deforma menos.')
  ];

  cursoMM.definir('trabalho-energia', {
    rotulo: 'Física · Módulo 3 · Curso completo', titulo: 'Energia mecânica', icone: '🎢',
    abre: 'Trabalho de uma força, energia cinética e o teorema da energia cinética, energia potencial gravitacional e elástica, conservação e dissipação da energia, potência e rendimento.',
    caps: [['c1', '📦', 'Trabalho de uma força', 14], ['c2', '🚗', 'Energia cinética', 14], ['c3', '🏹', 'Energia potencial', 15], ['c4', '🎢', 'Conservação da energia mecânica', 16], ['c5', '🏃', 'Potência e rendimento', 14]],
    paginas, sims, basico, enem, dificil, reais,
    final: [basico[4], basico[8], enem[0], enem[1], enem[4], dificil[0], dificil[1], dificil[6], reais[0], reais[3]],
    revisao: { centro: 'ENERGIA', mapa: [['τ = F·d·cos θ', 'perpendicular: zero'], ['E<sub>c</sub> = mv²/2', 'dobra v, ×4'], ['E<sub>p</sub> = mgh', 'conta a diferença de altura'], ['F = kx', 'Hooke'], ['E<sub>el</sub> = kx²/2', 'área do gráfico'], ['Conservação', 'v = √(2gh)'], ['P = τ/t = F·v', 'rapidez da transferência']],
      resumo: [['τ<sub>total</sub>', 'ΔE<sub>c</sub>'], ['Frenagem', 'distância ∝ v²'], ['Sem atrito', 'massa não importa na velocidade'], ['Com atrito', 'perda vira calor'], ['Mesma força em molas', 'a mais mole guarda mais energia'], ['Mais rápido', 'mesmo trabalho, mais potência'], ['Rendimento', 'útil/total']],
      armadilhas: ['Achar que força perpendicular realiza trabalho.', 'Esquecer o quadrado na energia cinética.', 'Achar que a distância de frenagem dobra com o dobro da velocidade.', 'Achar que o corpo mais pesado cai mais rápido (sem ar).', 'Usar F·x com a força final para molas.', 'Confundir trabalho com potência.'] }
  });
})();
