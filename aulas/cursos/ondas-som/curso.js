(() => {
  const { COR, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const botoes = (nome, lista) => `<div class="au-atalhos" role="group" aria-label="${nome}">${lista.map(([v, t]) => `<button type="button" data-${nome}="${v}">${t}</button>`).join('')}</div>`;
  const trio = (ids) => `<div class="cr-trio">${ids.map(([id, rot]) => `<div><small>${rot}</small><span class="cr-num" id="${id}"></span></div>`).join('')}</div>`;
  const escolher = (raiz, nome, valor) => raiz.querySelectorAll(`[data-${nome}]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[nome] === String(valor))));
  const onda = (f, x0, x1, y, cor, larg = 2.5) => { let d = ''; for (let x = x0; x <= x1; x += 1.5) d += `${x === x0 ? 'M' : 'L'}${x} ${(y - f(x)).toFixed(2)}`; return `<path d="${d}" fill="none" stroke="${cor}" stroke-width="${larg}"/>`; };

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>O que é uma onda</h1>
      <p class="au-abre">A "ola" na arquibancada anda pelo estádio inteiro, mas cada torcedor só sobe e desce no lugar. Toda onda é assim: leva energia de um ponto a outro sem levar a matéria junto.</p></header>
      <section class="au-bloco"><h2>Tipos de onda</h2>
        <ul class="au-pegadinhas"><li><b>Mecânica:</b> precisa de um meio material (som, onda na corda, onda do mar). Não passa no vácuo.</li><li><b>Eletromagnética:</b> não precisa de meio (luz, rádio, raio X). Atravessa o vácuo a 300 000 km/s.</li><li><b>Transversal:</b> o meio vibra perpendicular à direção da onda (corda, luz, a "ola").</li><li><b>Longitudinal:</b> o meio vibra na mesma direção da onda, em compressões e rarefações (o som no ar).</li></ul></section>
      <section class="au-bloco"><h2>As grandezas: v = λ · f</h2>
        <p><b>Amplitude</b> (A): a altura da crista; ligada à energia. <b>Comprimento de onda</b> (λ): a distância entre duas cristas. <b>Frequência</b> (f, em hertz): quantas oscilações por segundo. <b>Período</b> (T = 1/f): o tempo de uma oscilação.</p>
        <p>Em um período, a onda anda um comprimento de onda: <b>v = λ / T = λ · f</b>.</p>
        <p><b>Regra de ouro:</b> a <b>frequência</b> é dada pela <b>fonte</b> e não muda; a <b>velocidade</b> é dada pelo <b>meio</b>. Se a onda muda de meio, muda v e muda λ, mas f fica igual.</p>
        <p><b>Exemplo 1 (resolvido).</b> Som de 170 Hz no ar (340 m/s): λ = v/f = 340/170 = <b>2 m</b>.</p>
        <p><b>Exemplo 2 (sua vez).</b> Uma onda numa corda tem f = 10 Hz e λ = 2 m. Sua velocidade é v = λ · f = … (resposta: 20 m/s).</p></section>
      <section class="cr-sim" aria-label="Onda numa corda"><h3>Mude a frequência da mão que sacode a corda</h3>
        <p class="pista">Antes de mexer: se a mão sacode mais rápido, as ondas ficam mais curtas, mais longas ou mais rápidas?</p>
        ${botoes('meio', [['20', 'Corda frouxa (20 m/s)'], ['40', 'Corda esticada (40 m/s)']])}
        ${ctl('o1-f', 'Frequência (Hz)', 1, 10, 4)}
        <svg id="o1-svg" viewBox="0 0 320 90" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['o1-l', 'Comprimento de onda'], ['o1-t', 'Período'], ['o1-v', 'Velocidade']])}
        <div class="au-recado" id="o1-recado" aria-live="polite"></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> onda leva energia, não matéria. v = λ·f; f vem da fonte, v vem do meio.</p></section>
      ${P(perg('Uma onda passa do ar para a água. O que NÃO muda?', ['a frequência', 'a velocidade', 'o comprimento de onda', 'nada muda'], 0, 'A frequência é da fonte.') + perg('O som não se propaga no vácuo porque:', ['é uma onda mecânica, que precisa de meio material', 'é uma onda eletromagnética', 'é transversal', 'tem frequência baixa'], 0, 'Sem partículas para vibrar, não há som.'))}`,

    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>O som e suas qualidades</h1>
      <p class="au-abre">Revisão: v = λ·f, e o som é uma onda mecânica longitudinal. Agora: o que faz um som ser grave ou agudo, alto ou baixo, e por que um violão e um piano tocando a mesma nota soam diferentes.</p></header>
      <section class="au-bloco"><h2>As três qualidades</h2>
        <ul class="au-pegadinhas"><li><b>Altura</b> (grave × agudo) é a <b>frequência</b>. Grave = frequência baixa; agudo = frequência alta. A voz feminina costuma ser mais aguda.</li><li><b>Intensidade</b> (forte × fraco, "volume") é a <b>amplitude</b>, a energia que a onda carrega. Mede-se em decibéis (dB).</li><li><b>Timbre</b> é a <b>forma da onda</b>: a mistura de harmônicos que cada instrumento ou voz produz. É o que diferencia violão e piano na mesma nota.</li></ul>
        <p>Cuidado: no dia a dia, "som alto" quer dizer volume alto (intensidade). Na Física, "alto" é <b>agudo</b>.</p></section>
      <section class="au-bloco"><h2>Decibéis e faixa audível</h2>
        <p>A escala em dB é logarítmica: <b>+10 dB = intensidade 10 vezes maior</b>; +20 dB, 100 vezes; +30 dB, 1 000 vezes. Conversa: cerca de 60 dB; trânsito pesado: 85 dB; show: 110 dB. Acima de 85 dB por muito tempo, a audição sofre danos.</p>
        <p>O ouvido humano escuta de cerca de <b>20 Hz a 20 000 Hz</b>. Abaixo: <b>infrassom</b> (elefantes, terremotos). Acima: <b>ultrassom</b> (morcegos, golfinhos, exame de ultrassonografia).</p>
        <p>Velocidade do som: cerca de 340 m/s no ar, 1 500 m/s na água e mais de 5 000 m/s no aço. Ele é mais rápido em meios mais "rígidos".</p></section>
      <section class="cr-sim" aria-label="Eco"><h3>Grite para um paredão</h3>
        <p class="pista">Antes de mexer: a que distância mínima o eco fica separado do grito? (O ouvido separa dois sons com 0,1 s de diferença.)</p>
        ${ctl('o2-d', 'Distância até o paredão (m)', 5, 700, 170, 5)}
        <svg id="o2-svg" viewBox="0 0 320 60" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['o2-t', 'Tempo até o eco voltar'], ['o2-ida', 'Caminho total do som'], ['o2-ouve', 'Você ouve']])}
        <div class="au-recado" id="o2-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Eco, sonar e trovão</h2>
        <p>No eco, o som vai e volta: <b>distância = v · t / 2</b>. O sonar dos navios e o morcego fazem a mesma conta.</p>
        <p><b>Exemplo 1 (resolvido).</b> O sonar ouve o eco do fundo 0,4 s depois do pulso; som na água a 1 500 m/s. d = 1 500 × 0,4 / 2 = <b>300 m</b>.</p>
        <p><b>Exemplo 2 (sua vez).</b> Você vê o relâmpago e ouve o trovão 3 s depois. A luz chega praticamente na hora; o som anda 340 × 3 = … (resposta: 1 020 m, cerca de 1 km).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> altura = frequência; intensidade = amplitude (dB, +10 dB = ×10); timbre = forma da onda. Eco: d = v·t/2.</p></section>
      ${P(perg('O que diferencia a mesma nota tocada num violão e num piano?', ['o timbre', 'a frequência', 'a velocidade do som', 'o comprimento de onda'], 0, 'Mesma nota = mesma frequência; muda a forma da onda.') + perg('Um som de 80 dB comparado a um de 60 dB tem intensidade:', ['100 vezes maior', '20 vezes maior', '2 vezes maior', '1,33 vez maior'], 0, '+20 dB = 10 × 10.'))}`,

    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Reflexão, refração, difração e interferência</h1>
      <p class="au-abre">Revisão: altura, intensidade e timbre. Agora, o que acontece quando a onda encontra um obstáculo, muda de meio ou encontra outra onda. É o que explica o fone que cancela ruído e por que você ouve alguém atrás do muro.</p></header>
      <section class="au-bloco"><h2>Os fenômenos</h2>
        <ul class="au-pegadinhas"><li><b>Reflexão:</b> a onda bate e volta no mesmo meio (eco, sonar).</li><li><b>Refração:</b> a onda muda de meio, muda de velocidade e de λ, e costuma mudar de direção. A frequência continua a mesma. As ondas do mar desaceleram e "giram" ao chegar à parte rasa.</li><li><b>Difração:</b> a onda contorna obstáculos e passa por frestas. É forte quando o obstáculo tem tamanho parecido com λ. O som (λ de centímetros a metros) contorna muros; a luz (λ de centenas de nanômetros) quase não.</li><li><b>Interferência:</b> duas ondas no mesmo lugar se somam. Crista com crista: <b>construtiva</b> (amplitude maior). Crista com vale: <b>destrutiva</b> (podem se anular).</li><li><b>Ressonância:</b> quando algo é estimulado na sua frequência natural, a amplitude cresce muito (cantor que quebra a taça, ponte que balança com o vento).</li></ul></section>
      <section class="cr-sim" aria-label="Interferência de duas ondas"><h3>Some duas ondas iguais com defasagem</h3>
        <p class="pista">Antes de mexer: duas ondas iguais podem se somar e dar silêncio?</p>
        ${ctl('o3-fase', 'Defasagem (graus)', 0, 360, 0, 15)}
        <svg id="o3-svg" viewBox="0 0 320 170" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['o3-a', 'Amplitude resultante'], ['o3-tipo', 'Interferência'], ['o3-dif', 'Diferença de caminho']])}
        <div class="au-recado" id="o3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Interferência na prática</h2>
        <p>O fone com <b>cancelamento de ruído</b> capta o barulho de fora e emite uma onda igual, mas invertida (defasada 180°): interferência destrutiva. Dois alto-falantes iguais: onde a diferença de caminho é um número inteiro de λ, o som reforça; onde é meio λ (ou 1,5 λ...), enfraquece.</p>
        <p><b>Exemplo (resolvido).</b> Som de 170 Hz (λ = 2 m). Um ponto fica 1 m mais longe de um alto-falante que do outro: diferença = λ/2 → <b>interferência destrutiva</b>, som fraco ali.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> refração muda v e λ, não f. Difração forte quando o obstáculo é do tamanho de λ. Interferência: crista + crista reforça, crista + vale anula.</p></section>
      ${P(perg('Você ouve uma pessoa falando atrás de um muro, mas não a vê. Isso se deve principalmente à:', ['difração do som', 'refração da luz', 'reflexão da luz', 'interferência construtiva da luz'], 0, 'O som tem λ parecido com o tamanho do muro e o contorna.') + perg('Fones com cancelamento de ruído usam:', ['interferência destrutiva', 'ressonância', 'refração', 'difração'], 0, 'Emitem uma onda invertida que anula o ruído.'))}`,

    c4: `<header><div class="au-trilha">Aprender · Capítulo 4</div><h1>Cordas, tubos e harmônicos</h1>
      <p class="au-abre">Revisão: duas ondas se somam (interferência). Numa corda presa nas pontas, a onda vai e volta e se soma com ela mesma: forma uma onda estacionária. É assim que violões, flautas e a sua voz escolhem as notas.</p></header>
      <section class="cr-sim" aria-label="Harmônicos numa corda"><h3>Faça a corda vibrar em harmônicos</h3>
        <p class="pista">Antes de mexer: se a corda vibrar com 2 "barrigas" em vez de 1, a frequência dobra, cai pela metade ou fica igual?</p>
        ${ctl('o4-n', 'Harmônico n', 1, 6, 1)}${ctl('o4-l', 'Comprimento da corda (cm)', 30, 100, 60, 5)}
        <svg id="o4-svg" viewBox="0 0 320 90" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['o4-lam', 'Comprimento de onda'], ['o4-f', 'Frequência'], ['o4-som', 'Som']])}
        <div class="au-recado" id="o4-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Cordas: f = n · v / 2L</h2>
        <p>Com as pontas presas (nós), cabem na corda números inteiros de meias ondas: L = n · λ/2. Então <b>f<sub>n</sub> = n · v / 2L</b>. O 1º harmônico (n = 1) é o <b>fundamental</b>; os outros são múltiplos dele.</p>
        <p>A velocidade na corda cresce com a tensão: apertar a tarraxa do violão deixa o som <b>mais agudo</b>. Corda mais curta (dedo na casa) também.</p>
        <p><b>Exemplo 1 (resolvido).</b> Corda de 0,5 m, v = 200 m/s: fundamental f₁ = 200/(2 × 0,5) = <b>200 Hz</b>; 2º harmônico, 400 Hz.</p></section>
      <section class="au-bloco"><h2>Tubos sonoros</h2>
        <p><b>Tubo aberto</b> nas duas pontas (flauta): mesma fórmula, f<sub>n</sub> = n · v / 2L, todos os harmônicos.</p>
        <p><b>Tubo fechado</b> numa ponta (garrafa, poço): f<sub>n</sub> = n · v / 4L, com <b>só os ímpares</b> (n = 1, 3, 5...). O fundamental é f₁ = v/4L, e dois harmônicos seguidos diferem de 2f₁.</p>
        <p><b>Exemplo 2 (sua vez).</b> Tubo fechado de 0,85 m, som a 340 m/s: f₁ = 340/(4 × 0,85) = 100 Hz. O próximo harmônico é … (resposta: 300 Hz, porque só existem os ímpares).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> corda e tubo aberto: f = n·v/2L. Tubo fechado: f = n·v/4L, só n ímpar. Mais tensão ou corda mais curta = mais agudo.</p></section>
      ${P(perg('Uma flauta (tubo aberto) de 0,5 m tem som fundamental de (v = 340 m/s):', ['340 Hz', '170 Hz', '680 Hz', '85 Hz'], 0, 'f = v/2L = 340/1.') + perg('Ao apertar a corda do violão (mais tensão), o som fica:', ['mais agudo', 'mais grave', 'mais alto em volume, sem mudar a nota', 'igual'], 0, 'Mais tensão → mais velocidade → mais frequência.'))}`,

    c5: `<header><div class="au-trilha">Aprender · Capítulo 5</div><h1>O efeito Doppler</h1>
      <p class="au-abre">Revisão: a frequência vem da fonte. Mas a sirene da ambulância parece mais aguda quando chega perto e mais grave quando se afasta. A fonte não mudou: mudou o que chega ao seu ouvido.</p></header>
      <section class="cr-sim" aria-label="Efeito Doppler"><h3>Uma sirene de 600 Hz em movimento</h3>
        <p class="pista">Antes de mexer: quem está na frente da ambulância ouve mais agudo ou mais grave que o motorista?</p>
        ${ctl('o5-v', 'Velocidade da fonte (m/s)', 0, 100, 30, 5)}
        <svg id="o5-svg" viewBox="0 0 320 120" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['o5-fr', 'Ouvido na frente'], ['o5-f0', 'Frequência da sirene'], ['o5-tr', 'Ouvido atrás']])}
        <div class="au-recado" id="o5-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Por que acontece</h2>
        <p>Cada crista sai de um ponto mais à frente que a anterior. Na frente da fonte, as cristas chegam <b>mais juntas</b> (λ menor, frequência percebida maior: mais agudo). Atrás, chegam <b>mais espaçadas</b> (mais grave). Com fonte e observador se aproximando: f percebida maior; se afastando: menor.</p>
        <p>Para a fonte em movimento e o ouvinte parado: <b>f' = f · v / (v − v<sub>f</sub>)</b> na aproximação e <b>f' = f · v / (v + v<sub>f</sub>)</b> no afastamento (v = velocidade do som).</p>
        <p><b>Exemplo (resolvido).</b> Sirene de 680 Hz vindo a 20 m/s: f' = 680 × 340/320 = <b>722,5 Hz</b>.</p>
        <p><b>Usos:</b> radar de velocidade, ultrassom com Doppler (velocidade do sangue), morcegos que percebem se a presa se afasta, astronomia (galáxias se afastando têm a luz "puxada para o vermelho").</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> aproximação → mais agudo; afastamento → mais grave. A fonte não muda de frequência; muda a que chega.</p></section>
      ${P(perg('Quando a ambulância já passou e se afasta, quem está parado na calçada ouve a sirene:', ['mais grave', 'mais aguda', 'igual', 'sem som'], 0, 'Afastamento: cristas mais espaçadas, frequência menor.') + perg('Uma mariposa se afasta de um morcego parado. O eco que volta tem frequência:', ['menor que a emitida', 'maior que a emitida', 'igual à emitida', 'zero'], 0, 'Afastamento diminui a frequência percebida.'))}`
  };

  const sims = {
    c1(raiz) {
      let v = 20;
      const f = $(raiz, 'o1-f');
      const des = () => {
        const F = +f.value, lam = v / F; $(raiz, 'o1-f-o').textContent = F + ' Hz';
        const px = 300 / 20;
        $(raiz, 'o1-svg').innerHTML = `<line x1="10" y1="45" x2="310" y2="45" stroke="currentColor" opacity=".25"/>` + onda(x => 28 * Math.sin(2 * Math.PI * (x - 10) / (lam * px)), 10, 310, 45, COR.azul)
          + (lam * px <= 300 ? `<line x1="${10 + lam * px / 4}" y1="82" x2="${10 + lam * px * 1.25}" y2="82" stroke="${COR.amarelo}" stroke-width="2"/><text x="${10 + lam * px * 0.75}" y="78" font-size="11" text-anchor="middle" fill="currentColor">λ = ${br(lam, 2)} m</text>` : '') + `<text x="310" y="12" font-size="10" text-anchor="end" fill="currentColor">20 m de corda</text>`;
        $(raiz, 'o1-l').textContent = br(lam, 2) + ' m'; $(raiz, 'o1-t').textContent = br(1 / F, 2) + ' s'; $(raiz, 'o1-v').textContent = v + ' m/s';
        $(raiz, 'o1-recado').textContent = `λ = v/f = ${v}/${F} = ${br(lam, 2)} m. Sacudir mais rápido não deixa a onda mais rápida: deixa as ondas mais curtas. Para mudar a velocidade, é preciso mudar a corda (o meio).`;
        escolher(raiz, 'meio', v);
      };
      raiz.querySelectorAll('[data-meio]').forEach(b => b.addEventListener('click', () => { v = +b.dataset.meio; des(); }));
      f.addEventListener('input', des); des();
    },
    c2(raiz) {
      const d = $(raiz, 'o2-d');
      const des = () => {
        const D = +d.value, t = 2 * D / 340; $(raiz, 'o2-d-o').textContent = D + ' m';
        const x = 20 + Math.min(1, D / 700) * 270;
        $(raiz, 'o2-svg').innerHTML = `<circle cx="20" cy="30" r="9" fill="${COR.azul}"/><rect x="${x}" y="8" width="12" height="44" fill="${COR.cinza}"/><path d="M32 24 L${x - 4} 24 M${x - 4} 36 L32 36" stroke="${COR.amarelo}" stroke-width="2" stroke-dasharray="5 4"/>`;
        $(raiz, 'o2-t').textContent = br(t, 2) + ' s'; $(raiz, 'o2-ida').textContent = br(2 * D, 0) + ' m'; $(raiz, 'o2-ouve').textContent = t < 0.1 ? 'reverberação' : 'eco';
        $(raiz, 'o2-recado').textContent = t < 0.1 ? `t = 2d/v = ${br(t, 3)} s: menos de 0,1 s, o eco se mistura ao grito (reverberação). É preciso estar a pelo menos 17 m.` : `t = 2 × ${D}/340 = ${br(t, 2)} s. Ouve-se o eco separado. Para achar a distância a partir do tempo: d = v·t/2.`;
      };
      d.addEventListener('input', des); des();
    },
    c3(raiz) {
      const fs = $(raiz, 'o3-fase');
      const des = () => {
        const fase = +fs.value * Math.PI / 180; $(raiz, 'o3-fase-o').textContent = fs.value + '°';
        const k = 2 * Math.PI / 100, A = 18, res = 2 * A * Math.abs(Math.cos(fase / 2));
        $(raiz, 'o3-svg').innerHTML = onda(x => A * Math.sin(k * x), 10, 310, 32, COR.azul, 2) + onda(x => A * Math.sin(k * x + fase), 10, 310, 80, COR.roxo, 2)
          + onda(x => A * Math.sin(k * x) + A * Math.sin(k * x + fase), 10, 310, 135, COR.verde, 3) + `<text x="10" y="168" font-size="10" fill="currentColor">soma (verde) = onda azul + onda roxa</text>`;
        $(raiz, 'o3-a').textContent = br(res / A, 2) + ' × A'; $(raiz, 'o3-tipo').textContent = res > 1.9 * A ? 'construtiva' : res < 0.1 * A ? 'destrutiva' : 'parcial';
        $(raiz, 'o3-dif').textContent = br(+fs.value / 360, 2) + ' λ';
        $(raiz, 'o3-recado').textContent = res > 1.9 * A ? 'Em fase: crista com crista. A amplitude dobra: som mais forte.' : res < 0.1 * A ? 'Defasagem de 180° (meio λ): crista com vale. As ondas se anulam: silêncio. É o fone com cancelamento de ruído.' : 'Defasagem parcial: a soma fica entre zero e o dobro. Tente 0° e 180°.';
      };
      fs.addEventListener('input', des); des();
    },
    c4(raiz) {
      const n = $(raiz, 'o4-n'), l = $(raiz, 'o4-l'), v = 300;
      const des = () => {
        const N = +n.value, L = +l.value / 100, lam = 2 * L / N, f = N * v / (2 * L);
        $(raiz, 'o4-n-o').textContent = N; $(raiz, 'o4-l-o').textContent = l.value + ' cm';
        const larg = 300 * L, x0 = 10;
        $(raiz, 'o4-svg').innerHTML = onda(x => 26 * Math.sin(N * Math.PI * (x - x0) / larg), x0, x0 + larg, 45, COR.azul) + onda(x => -26 * Math.sin(N * Math.PI * (x - x0) / larg), x0, x0 + larg, 45, COR.azul, 1)
          + `<circle cx="${x0}" cy="45" r="4" fill="currentColor"/><circle cx="${x0 + larg}" cy="45" r="4" fill="currentColor"/>`;
        $(raiz, 'o4-lam').textContent = br(lam * 100, 1) + ' cm'; $(raiz, 'o4-f').textContent = br(f, 0) + ' Hz'; $(raiz, 'o4-som').textContent = N === 1 ? 'fundamental' : `${N}º harmônico`;
        $(raiz, 'o4-recado').textContent = `L = n·λ/2 → λ = 2 × ${br(L, 2)}/${N} = ${br(lam, 2)} m. f = n·v/2L = ${N} × 300/${br(2 * L, 2)} = ${br(f, 0)} Hz. ${N > 1 ? `É ${N} vezes o fundamental (${br(v / (2 * L), 0)} Hz).` : 'Encurte a corda e veja o som ficar mais agudo.'}`;
      };
      [n, l].forEach(e => e.addEventListener('input', des)); des();
    },
    c5(raiz) {
      const vs = $(raiz, 'o5-v'), f0 = 600, v = 340;
      const des = () => {
        const V = +vs.value; $(raiz, 'o5-v-o').textContent = V + ' m/s (' + br(V * 3.6, 0) + ' km/h)';
        const fr = f0 * v / (v - V), tr = f0 * v / (v + V);
        let s = '';
        for (let k = 0; k < 6; k++) { const t = k, cx = 160 - V / v * 22 * (5 - t) * 1.4 + 0, r = (5 - t) * 22 + 6; s += `<circle cx="${(cx).toFixed(1)}" cy="60" r="${r}" fill="none" stroke="${COR.azul}" opacity="${0.35 + t * 0.1}"/>`; }
        s += `<circle cx="160" cy="60" r="6" fill="${COR.vermelho}"/><path d="M168 60 l14 0 m-5 -5 l5 5 l-5 5" stroke="currentColor" stroke-width="2" fill="none"/>`;
        $(raiz, 'o5-svg').innerHTML = s;
        $(raiz, 'o5-fr').textContent = br(fr, 0) + ' Hz'; $(raiz, 'o5-f0').textContent = f0 + ' Hz'; $(raiz, 'o5-tr').textContent = br(tr, 0) + ' Hz';
        $(raiz, 'o5-recado').textContent = V === 0 ? 'Fonte parada: todo mundo ouve 600 Hz. Coloque a sirene em movimento.' : `Na frente, as cristas chegam mais juntas: ${br(fr, 0)} Hz (mais agudo). Atrás, mais espaçadas: ${br(tr, 0)} Hz (mais grave). f' = f·v/(v ∓ v_f).`;
      };
      vs.addEventListener('input', des); des();
    }
  };

  const basico = [
    { t: 'Uma onda tem frequência de 10 Hz e comprimento de onda de 2 m. Sua velocidade é:', a: ['20 m/s', '5 m/s', '12 m/s', '0,2 m/s'], c: 0, r: ['v = λ · f = 2 × 10.', '<b>20 m/s</b>.'] },
    { t: 'O período de uma onda de 50 Hz é:', a: ['0,02 s', '50 s', '0,5 s', '2 s'], c: 0, r: ['T = 1/f = 1/50.', '<b>0,02 s</b>.'] },
    { t: 'Um som de 170 Hz no ar (340 m/s) tem comprimento de onda de:', a: ['2 m', '0,5 m', '57 800 m', '170 m'], c: 0, r: ['λ = v/f = 340/170.', '<b>2 m</b>.'] },
    { t: 'Quando uma onda passa do ar para a água, permanece igual:', a: ['a frequência', 'a velocidade', 'o comprimento de onda', 'a direção'], c: 0, r: ['A frequência é imposta pela fonte.', '<b>Frequência</b>.'] },
    { t: 'No espaço, um astronauta não ouve a explosão de outra nave porque:', a: ['o som precisa de meio material e lá há vácuo', 'o som é rápido demais', 'o som é transversal', 'o frio absorve o som'], c: 0, r: ['Som é onda mecânica.', 'No <b>vácuo</b> não há o que vibrar.'] },
    { t: 'Um som grave difere de um agudo pela:', a: ['frequência', 'amplitude', 'velocidade', 'intensidade'], c: 0, r: ['Altura do som = frequência.', 'Grave = <b>frequência</b> baixa.'] },
    { t: 'Aumentar o volume do rádio aumenta, na onda sonora, a:', a: ['amplitude (intensidade)', 'frequência', 'velocidade', 'altura'], c: 0, r: ['Volume = intensidade.', 'Ligada à <b>amplitude</b>.'], armadilha: 'Confundir "som alto" (volume) com som agudo.' },
    { t: 'Um aumento de 10 dB significa que a intensidade sonora ficou:', a: ['10 vezes maior', '10% maior', '2 vezes maior', '100 vezes maior'], c: 0, r: ['Escala logarítmica.', '+10 dB = <b>× 10</b>.'] },
    { t: 'Uma pessoa grita e ouve o eco 2 s depois. Com o som a 340 m/s, o paredão está a:', a: ['340 m', '680 m', '170 m', '1 360 m'], c: 0, r: ['Ida e volta: 340 × 2 = 680 m.', 'Distância = 680/2 = <b>340 m</b>.'], armadilha: 'Esquecer de dividir por 2.' },
    { t: 'A faixa de frequências que o ouvido humano escuta é, aproximadamente:', a: ['20 Hz a 20 000 Hz', '0 a 20 Hz', '20 000 Hz a 100 000 Hz', '1 Hz a 1 000 Hz'], c: 0, r: ['Abaixo: infrassom. Acima: ultrassom.', '<b>20 Hz a 20 000 Hz</b>.'] },
    { t: 'Ouvir alguém que fala atrás de um muro, sem vê-lo, é um exemplo de:', a: ['difração', 'refração', 'polarização', 'dispersão'], c: 0, r: ['O som contorna obstáculos do tamanho do seu λ.', '<b>Difração</b>.'] },
    { t: 'Uma corda de 0,5 m presa nas pontas tem ondas a 200 m/s. Sua frequência fundamental é:', a: ['200 Hz', '100 Hz', '400 Hz', '50 Hz'], c: 0, r: ['f₁ = v/2L = 200/1.', '<b>200 Hz</b>.'] }
  ];
  const enem = [
    { t: 'Um aparelho de ultrassom usa 2 MHz (2 × 10⁶ Hz). Nos tecidos do corpo, o som anda a 1 500 m/s. O comprimento de onda é:', a: ['0,75 mm', '7,5 mm', '0,75 m', '3 000 m', '1,33 mm'], c: 0, r: ['λ = v/f = 1 500/(2 × 10⁶) = 7,5 × 10⁻⁴ m.', '<b>0,75 mm</b>: pequeno o bastante para "ver" detalhes.'] },
    { t: 'Fones de ouvido com cancelamento de ruído emitem uma onda sonora igual ao ruído externo, mas invertida. O fenômeno usado é:', a: ['interferência destrutiva', 'ressonância', 'difração', 'refração', 'efeito Doppler'], c: 0, r: ['Crista do ruído encontra vale da onda do fone.', 'Elas se anulam: <b>interferência destrutiva</b>.'] },
    { t: 'Um cantor consegue quebrar uma taça de cristal sustentando uma nota. Isso acontece porque a frequência da voz:', a: ['coincide com a frequência natural de vibração da taça (ressonância)', 'é maior que a velocidade do som', 'é refratada pela taça', 'sofre difração na borda da taça', 'é anulada pelo vidro'], c: 0, r: ['Estímulo na frequência natural acumula energia.', 'A amplitude cresce até a taça quebrar: <b>ressonância</b>.'] },
    { t: 'Uma pessoa na calçada ouve a sirene de uma ambulância mais aguda quando ela se aproxima e mais grave depois que passa. Isso se explica porque:', a: ['a frequência percebida aumenta na aproximação e diminui no afastamento', 'a sirene muda de frequência ao passar', 'a velocidade do som muda com o movimento', 'a amplitude aumenta na aproximação', 'o som sofre refração no asfalto'], c: 0, r: ['Efeito Doppler.', 'A fonte não muda; muda a frequência <b>percebida</b>.'] },
    { t: 'Numa tempestade, uma pessoa vê o relâmpago e ouve o trovão 3 s depois. Com o som a 340 m/s, o raio caiu a cerca de:', a: ['1 km', '113 m', '340 m', '3 km', '10 km'], c: 0, r: ['A luz chega praticamente na hora.', 'd = 340 × 3 = 1 020 m ≈ <b>1 km</b>.'], armadilha: 'Dividir por 2 como se fosse eco: o trovão só vai, não volta.' },
    { t: 'Um violão e um piano tocam a mesma nota, com a mesma intensidade, e ainda assim os sons são diferentes. A qualidade que os distingue é o:', a: ['timbre', 'altura', 'intensidade', 'período', 'comprimento de onda'], c: 0, r: ['Mesma nota = mesma frequência fundamental.', 'Muda a forma da onda: <b>timbre</b>.'] },
    { t: 'O sonar de um navio recebe o eco do fundo do mar 0,4 s depois de emitir o pulso. O som na água anda a 1 500 m/s. A profundidade é:', a: ['300 m', '600 m', '150 m', '3 750 m', '60 m'], c: 0, r: ['Ida e volta: 1 500 × 0,4 = 600 m.', 'Profundidade = <b>300 m</b>.'] },
    { t: 'Comparado a uma conversa (60 dB), o som de uma britadeira (90 dB) tem intensidade:', a: ['1 000 vezes maior', '30 vezes maior', '1,5 vez maior', '3 vezes maior', '100 vezes maior'], c: 0, r: ['+30 dB = 10 × 10 × 10.', '<b>1 000 vezes</b>.'], armadilha: 'Ler a escala em dB como se fosse proporcional.' },
    { t: 'Ao chegar perto da praia, onde a água é mais rasa, as ondas do mar ficam mais lentas. Com isso, mantendo a mesma frequência, o comprimento de onda:', a: ['diminui', 'aumenta', 'não muda', 'dobra', 'vai a zero'], c: 0, r: ['v = λ · f, f fixa.', 'v menor → λ <b>menor</b> (as ondas ficam mais próximas).'] },
    { t: 'Na "ola" de um estádio, os torcedores levantam e sentam no lugar e a onda percorre a arquibancada. Essa onda:', a: ['é transversal e não transporta os torcedores, só a energia do movimento', 'é longitudinal e transporta os torcedores', 'é eletromagnética', 'só existe porque há ar no estádio', 'é transversal e transporta matéria'], c: 0, r: ['As pessoas sobem e descem; a onda anda para o lado.', 'Vibração perpendicular = <b>transversal</b>; onda não leva matéria.'] },
    { t: 'Uma flauta funciona como um tubo aberto nas duas pontas. Com 0,5 m de comprimento e som a 340 m/s, sua nota fundamental tem frequência de:', a: ['340 Hz', '170 Hz', '680 Hz', '85 Hz', '1 360 Hz'], c: 0, r: ['Tubo aberto: f₁ = v/2L = 340/1.', '<b>340 Hz</b>.'] },
    { t: 'Ao girar a tarraxa e aumentar a tensão de uma corda do violão, o som dessa corda fica:', a: ['mais agudo, porque aumenta a velocidade da onda na corda', 'mais grave, porque a corda fica mais pesada', 'mais alto em volume, sem mudar a nota', 'igual, porque o comprimento não mudou', 'mais grave, porque diminui a velocidade'], c: 0, r: ['Mais tensão → onda mais rápida na corda.', 'f = v/2L: v maior → <b>mais agudo</b>.'] }
  ];
  const dificil = [
    { t: 'Um tubo fechado numa ponta mede 0,85 m e o som anda a 340 m/s. O fundamental e o harmônico seguinte valem:', a: ['100 Hz e 300 Hz', '200 Hz e 400 Hz', '100 Hz e 200 Hz', '50 Hz e 150 Hz', '200 Hz e 600 Hz'], c: 0, r: ['f₁ = v/4L = 340/3,4 = 100 Hz.', 'Tubo fechado só tem ímpares: o seguinte é 3 × 100 = <b>300 Hz</b>.'], armadilha: 'Achar que o próximo é 200 Hz (isso vale para corda e tubo aberto).' },
    { t: 'Uma corda de 0,6 m vibra no 3º harmônico com 900 Hz. A velocidade da onda na corda é:', a: ['360 m/s', '540 m/s', '180 m/s', '1 620 m/s', '120 m/s'], c: 0, r: ['f₃ = 3 · v / 2L → 900 = 3v/1,2.', 'v = <b>360 m/s</b>.'] },
    { t: 'Uma sirene de 680 Hz se aproxima de um observador parado a 20 m/s (som a 340 m/s). Ele ouve:', a: ['722,5 Hz', '640 Hz', '680 Hz', '700 Hz', '642,2 Hz'], c: 0, r: ['Aproximação: f\' = f · v/(v − v<sub>f</sub>) = 680 × 340/320.', '<b>722,5 Hz</b>.'] },
    { t: 'Dois alto-falantes iguais emitem, em fase, um som de 170 Hz (λ = 2 m no ar). Num ponto, a distância até um deles é 1 m maior que até o outro. Nesse ponto, o som é:', a: ['fraco, por interferência destrutiva', 'forte, por interferência construtiva', 'o dobro da frequência', 'igual ao de um alto-falante só', 'mais agudo'], c: 0, r: ['Diferença de caminho = 1 m = λ/2.', 'Crista de um chega com vale do outro: <b>destrutiva</b>.'] },
    { t: 'Uma máquina produz 80 dB. Dez máquinas iguais funcionando juntas produzem:', a: ['90 dB', '800 dB', '88 dB', '160 dB', '100 dB'], c: 0, r: ['Dez vezes a intensidade.', '× 10 = +10 dB → <b>90 dB</b>.'], armadilha: 'Somar os decibéis (800 dB).' },
    { t: 'Um som passa do ar (340 m/s) para a água (1 480 m/s). Seu comprimento de onda:', a: ['aumenta cerca de 4,4 vezes', 'diminui cerca de 4,4 vezes', 'não muda', 'dobra', 'cai pela metade'], c: 0, r: ['f constante; λ = v/f, proporcional a v.', '1 480/340 ≈ <b>4,4 vezes maior</b>.'] },
    { t: 'Um morcego parado emite um ultrassom e recebe o eco de um inseto 0,02 s depois (som a 340 m/s). O inseto está a:', a: ['3,4 m', '6,8 m', '1,7 m', '17 m', '0,34 m'], c: 0, r: ['Ida e volta: 340 × 0,02 = 6,8 m.', 'Distância = <b>3,4 m</b>.'] },
    { t: 'Um carro passa a 72 km/h sobre um sonorizador cujas faixas estão a 5 cm umas das outras. A frequência da vibração sentida é de:', a: ['400 Hz', '14,4 Hz', '1 440 Hz', '40 Hz', '3,6 Hz'], c: 0, r: ['72 km/h = 20 m/s; faixas por segundo = 20/0,05.', '<b>400 Hz</b>.'], armadilha: 'Não converter km/h para m/s.' }
  ];

  const reais = [
    cursoMM.real('ENEM 2014 · Questão 87', 'Quando adolescente, as nossas tardes, após as aulas, consistiam em tomar às mãos o violão e o dicionário de acordes de Almir Chediak e desafiar nosso amigo Hamilton a descobrir, apenas ouvindo o acorde, quais notas eram escolhidas. Sempre perdíamos a aposta, ele possui o ouvido absoluto.\n\nO ouvido absoluto é uma característica perceptual de poucos indivíduos capazes de identificar notas isoladas sem outras referências, isto é, sem precisar relacioná-las com outras notas de uma melodia.\n\nLENT, R. O cérebro do meu professor de acordeão. Disponível em: http://cienciahoje.uol.com.br. Acesso em: 15 ago. 2012 (adaptado).\n\nNo contexto apresentado, a propriedade física das ondas que permite essa distinção entre as notas é a',
      ['Frequência.', 'Intensidade.', 'Forma de onda.', 'Amplitude de onda.', 'Velocidade de propagação.'], 0,
      ['Cada nota musical é uma frequência (altura do som).', 'Identificar a nota é identificar a <b>frequência</b>. Resposta: A.'], 'Escolher "forma de onda": ela é o timbre, que diferencia instrumentos, não notas.'),
    cursoMM.real('ENEM 2012 · Questão 54', 'Em um dia de chuva muito forte, constatou-se uma goteira sobre o centro de uma piscina coberta, formando um padrão de ondas circulares. Nessa situação, observou-se que caíam duas gotas a cada segundo. A distância entre duas cristas consecutivas era de 25 cm e cada uma delas se aproximava da borda da piscina com velocidade de 1,0 m/s. Após algum tempo a chuva diminuiu e a goteira passou a cair uma vez por segundo.\n\nCom a diminuição da chuva, a distância entre as cristas e a velocidade de propagação da onda se tornaram, respectivamente,',
      ['Maior que 25 cm e maior que 1,0 m/s.', 'Maior que 25 cm e igual a 1,0 m/s.', 'Menor que 25 cm e menor que 1,0 m/s.', 'Menor que 25 cm e igual a 1,0 m/s.', 'Igual a 25 cm e igual a 1,0 m/s.'], 1,
      ['A velocidade depende do meio (a água da piscina): continua 1,0 m/s.', 'A frequência caiu de 2 Hz para 1 Hz; λ = v/f fica maior (1 m), <b>maior que 25 cm</b>. Resposta: B.'], 'Achar que a onda fica mais lenta porque a chuva diminuiu.'),
    cursoMM.real('ENEM 2018 · Questão 103', 'O sonorizador é um dispositivo físico implantado sobre a superfície de uma rodovia de modo que provoque uma trepidação e ruído quando da passagem de um veículo sobre ele, alertando para uma situação atípica à frente, como obras, pedágios ou travessia de pedestres.\n\nAo passar sobre os sonorizadores, a suspensão do veículo sofre vibrações que produzem ondas sonoras, resultando em um barulho peculiar. Considere um veículo que passe com velocidade constante igual a 108 km/h sobre um sonorizador cujas faixas são separadas por uma distância de 8 cm.\n\nDisponível em: www.denatran.gov.br. Acesso em: 2 set. 2015 (adaptado).\n\nA frequência da vibração do automóvel percebida pelo condutor durante a passagem nesse sonorizador é mais próxima de',
      ['8,6 hertz.', '13,5 hertz.', '375 hertz.', '1 350 hertz.', '4 860 hertz.'], 2,
      ['108 km/h = 30 m/s. As faixas funcionam como o comprimento de onda: λ = 0,08 m.', 'f = v/λ = 30/0,08 = <b>375 Hz</b>. Resposta: C.'], 'Usar 108 sem converter para m/s (1 350 Hz).'),
    cursoMM.real('ENEM 2020 · Questão 114', 'Dois engenheiros estão verificando se uma cavidade perfurada no solo está de acordo com o planejamento de uma obra, cuja profundidade requerida é de 30 m. O teste é feito por um dispositivo denominado oscilador de áudio de frequência variável, que permite relacionar a profundidade com os valores da frequência de duas ressonâncias consecutivas, assim como em um tubo sonoro fechado. A menor frequência de ressonância que o aparelho mediu foi 135 Hz. Considere que a velocidade do som dentro da cavidade perfurada é de 360 m s⁻¹.\n\nSe a profundidade estiver de acordo com o projeto, qual será o valor da próxima frequência de ressonância que será medida?',
      ['137 Hz.', '138 Hz.', '141 Hz.', '144 Hz', '159 Hz'], 2,
      ['Tubo fechado de 30 m: f₁ = v/4L = 360/120 = 3 Hz. Só existem os harmônicos ímpares: 3, 9, 15... e 135 = 45 × 3.', 'O próximo ímpar é 47: 47 × 3 = <b>141 Hz</b> (dois harmônicos seguidos diferem de 2f₁ = 6 Hz). Resposta: C.'], 'Somar só f₁ (138 Hz), esquecendo que no tubo fechado faltam os pares.'),
    cursoMM.real('ENEM 2016 · Questão 57', 'O morcego emite pulsos de curta duração de ondas ultrassônicas, os quais voltam na forma de ecos após atingirem objetos no ambiente, trazendo informações a respeito das suas dimensões, suas localizações e dos seus possíveis movimentos. Isso se dá em razão da sensibilidade do morcego em detectar o tempo gasto para os ecos voltarem, bem como das pequenas variações nas frequências e nas intensidades dos pulsos ultrassônicos. Essas características lhe permitem caçar pequenas presas mesmo quando estão em movimento em relação a si. Considere uma situação unidimensional em que uma mariposa se afasta, em movimento retilíneo e uniforme, de um morcego em repouso.\n\nA distância e velocidade da mariposa, na situação descrita, seriam detectadas pelo sistema de um morcego por quais alterações nas características dos pulsos ultrassônicos?',
      ['Intensidade diminuída, o tempo de retorno aumentado e a frequência percebida diminuída.', 'Intensidade aumentada, o tempo de retorno diminuído e a frequência percebida diminuída.', 'Intensidade diminuída, o tempo de retorno diminuído e a frequência percebida aumentada.', 'Intensidade diminuída, o tempo de retorno aumentado e a frequência percebida aumentada.', 'Intensidade aumentada, o tempo de retorno aumentado e a frequência percebida aumentada.'], 0,
      ['A mariposa se afasta: o som percorre mais caminho (tempo de retorno aumenta) e se espalha mais (intensidade diminui).', 'Afastamento → efeito Doppler com <b>frequência menor</b>. Resposta: A.'], 'Trocar o sentido do Doppler (D).')
  ];

  cursoMM.definir('ondas-som', {
    rotulo: 'Física · Módulo 6 · Curso completo', titulo: 'Ondas e som', icone: '🔊',
    abre: 'Tipos de onda e v = λ·f, as qualidades do som e os decibéis, reflexão, refração, difração, interferência e ressonância, cordas e tubos sonoros, efeito Doppler.',
    caps: [['c1', '🌊', 'O que é uma onda', 14], ['c2', '🔊', 'O som e suas qualidades', 15], ['c3', '🎧', 'Reflexão, refração, difração e interferência', 16], ['c4', '🎸', 'Cordas, tubos e harmônicos', 16], ['c5', '🚑', 'O efeito Doppler', 14]],
    paginas, sims, basico, enem, dificil, reais,
    final: [basico[3], basico[8], enem[1], enem[4], enem[7], enem[8], dificil[0], dificil[4], reais[1], reais[3]],
    revisao: { centro: 'ONDAS', mapa: [['v = λ·f', 'f da fonte, v do meio'], ['Mecânica', 'precisa de meio (som)'], ['Altura', 'frequência'], ['Intensidade', 'amplitude, dB'], ['Timbre', 'forma da onda'], ['Interferência', 'construtiva ou destrutiva'], ['Doppler', 'aproxima: agudo']],
      resumo: [['Muda de meio', 'muda v e λ; f igual'], ['Eco', 'd = v·t/2'], ['+10 dB', 'intensidade × 10'], ['Difração forte', 'obstáculo do tamanho de λ'], ['Corda e tubo aberto', 'f = n·v/2L'], ['Tubo fechado', 'f = n·v/4L, só ímpares'], ['Mais tensão', 'mais agudo'], ['Ressonância', 'frequência natural']],
      armadilhas: ['Achar que a frequência muda quando a onda muda de meio.', 'Confundir "som alto" (volume) com agudo.', 'Esquecer de dividir por 2 no eco (e dividir no trovão).', 'Somar decibéis.', 'Usar os harmônicos pares no tubo fechado.', 'Inverter o sentido do Doppler.'] }
  });
})();
