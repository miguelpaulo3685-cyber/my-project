// Curso de Polígonos e circunferência (Matemática · Módulo 5). Conteúdo próprio do M&M Estudos.
// Questão real do ENEM: prova do INEP, resolução nossa.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const nomes = { 3: 'triângulo', 4: 'quadrilátero', 5: 'pentágono', 6: 'hexágono', 7: 'heptágono', 8: 'octógono', 9: 'eneágono', 10: 'decágono', 11: 'undecágono', 12: 'dodecágono' };
  const regular = (n, r, cx = 0, cy = 0) => Array.from({ length: n }, (_, k) => { const a = -Math.PI / 2 + 2 * Math.PI * k / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Polígonos: ângulos e diagonais</h1>
      <p class="au-abre">Todo polígono pode ser fatiado em triângulos a partir de um vértice. Como cada triângulo tem 180°, a soma dos ângulos internos sai sem decorar nada.</p></header>
      <section class="cr-sim" aria-label="Polígono regular"><h3>Escolha o número de lados</h3>
        ${ctl('p1-n', 'Lados', 3, 12, 6)}
        <svg id="p1-svg" viewBox="-55 -55 110 110" style="width:100%;max-width:300px;display:block;margin:auto"></svg>
        <div class="cr-trio"><div><small>Soma dos internos</small><span class="cr-num" id="p1-s"></span></div><div><small>Cada interno (regular)</small><span class="cr-num" id="p1-i"></span></div><div><small>Diagonais</small><span class="cr-num" id="p1-d"></span></div></div></section>
      <section class="au-bloco"><h2>As fórmulas, entendidas</h2>
        <div class="au-filme" data-filme="fatias" aria-label="Animação: hexágono dividido em 4 triângulos"></div>
        <ul class="au-pegadinhas"><li><b>Soma dos internos:</b> Sᵢ = (n − 2) · 180°. Um hexágono vira 4 triângulos: 720°.</li><li><b>Soma dos externos:</b> sempre <b>360°</b> (dar a volta no polígono é girar uma volta).</li><li><b>Regular</b> (lados e ângulos iguais): cada interno = Sᵢ/n; cada externo = 360°/n.</li><li><b>Diagonais:</b> d = n(n − 3)/2. Cada vértice liga a n − 3 outros (não a si nem aos vizinhos); divide por 2 porque cada diagonal foi contada duas vezes.</li></ul></section>
      <section class="au-bloco"><h2>Ladrilhamento</h2>
        <p>Pisos com um só polígono regular, sem buracos: os ângulos em volta de um ponto precisam somar 360°. Só funcionam <b>triângulo (6 × 60°), quadrado (4 × 90°) e hexágono (3 × 120°)</b>. O pentágono (108°) não fecha. Por isso as abelhas usam hexágonos.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> Sᵢ = (n − 2)·180°; externos somam 360°; d = n(n − 3)/2.</p></section>
      ${P(perg('Cada ângulo interno de um octógono regular mede:', ['135°', '120°', '144°', '1 080°'], 0, 'Sᵢ = 6 · 180 = 1 080; ÷ 8 = 135°.') + perg('Um polígono regular tem ângulo externo de 24°. Quantos lados?', ['15', '24', '12', '18'], 0, '360/24 = 15.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Circunferência e o número π</h1>
      <p class="au-abre">Em qualquer círculo, o contorno é pouco mais de 3 vezes o diâmetro. Esse "pouco mais de 3" é o π ≈ 3,14. Rodas, pistas e relógios dependem dele.</p></header>
      <section class="cr-sim" aria-label="Desenrolar a roda"><h3>Desenrole a roda e meça o contorno</h3>
        ${ctl('p2-r', 'Raio (cm)', 1, 10, 4)}
        <svg id="p2-svg" viewBox="0 0 220 80" style="width:100%;max-width:440px;display:block;margin:auto"></svg>
        <p class="au-formula" id="p2-conta"></p></section>
      <section class="au-bloco"><h2>C = 2πr</h2>
        <div class="au-filme" data-filme="roda" aria-label="Animação: roda desenrolando"></div>
        <p>Comprimento da circunferência: <b>C = 2πr = πd</b>. Uma roda de raio 30 cm anda 2 · 3,14 · 30 ≈ 188 cm a cada volta. Para saber quantas voltas dá em 1 km: 100 000 ÷ 188 ≈ 531 voltas.</p>
        <p><b>Arco:</b> um ângulo central de α graus corresponde a α/360 da circunferência. Arco de 60° num círculo de raio 6: (60/360) · 2π · 6 = 2π.</p></section>
      <section class="au-bloco"><h2>Ângulos na circunferência</h2>
        <ul class="au-pegadinhas"><li><b>Ângulo central</b> = arco que ele enxerga.</li><li><b>Ângulo inscrito</b> (vértice na circunferência) = <b>metade</b> do arco.</li><li>Inscrito num semicírculo (enxergando o diâmetro) = 90°.</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> C = 2πr; arco = (α/360) · 2πr; inscrito vale metade do central.</p></section>
      ${P(perg('Uma pista circular tem raio 50 m. Uma volta tem (π ≈ 3,14):', ['314 m', '157 m', '7 850 m', '100 m'], 0, '2 · 3,14 · 50.') + perg('Um ângulo inscrito enxerga um arco de 100°. Ele mede:', ['50°', '100°', '200°', '80°'], 0, 'Metade do arco.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Polígonos inscritos e circunscritos</h1>
      <p class="au-abre">Quanto mais lados um polígono regular tem, mais ele se parece com um círculo. Foi assim que Arquimedes calculou π. E é assim que o ENEM pergunta qual tampo redondo cobre uma mesa triangular.</p></header>
      <section class="cr-sim" aria-label="Polígono inscrito"><h3>Inscreva um polígono e veja o perímetro tender a 2πr</h3>
        ${ctl('p3-n', 'Lados', 3, 48, 6)}
        <svg id="p3-svg" viewBox="-55 -55 110 110" style="width:100%;max-width:300px;display:block;margin:auto"></svg>
        <p class="au-formula" id="p3-conta"></p></section>
      <section class="au-bloco"><h2>Lado e raio</h2>
        <div class="au-filme" data-filme="hexagono" aria-label="Animação: hexágono inscrito, lado igual ao raio"></div>
        <ul class="au-pegadinhas"><li><b>Hexágono regular inscrito:</b> lado = raio (são 6 triângulos equiláteros).</li><li><b>Quadrado inscrito:</b> diagonal = diâmetro → lado = r√2.</li><li><b>Triângulo equilátero inscrito:</b> lado = r√3, ou seja, <b>r = ℓ/√3 = ℓ√3/3</b>.</li><li><b>Círculo inscrito</b> no quadrado de lado ℓ: raio ℓ/2.</li></ul></section>
      <section class="au-bloco"><h2>Cobrir com um círculo</h2>
        <p>Para um tampo circular cobrir uma base triangular equilátera de lado 30 cm, o círculo precisa passar pelos 3 vértices: raio = 30/√3 ≈ 30/1,7 ≈ <b>17,6 cm</b>. O menor tampo com raio ≥ 17,6 serve.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> hexágono: ℓ = r; quadrado: ℓ = r√2; triângulo: ℓ = r√3. Mais lados, mais perto do círculo.</p></section>
      ${P(perg('Um hexágono regular está inscrito num círculo de raio 8 cm. O perímetro do hexágono é:', ['48 cm', '16 cm', '8 cm', '50,24 cm'], 0, 'Lado = raio = 8; 6 × 8.') + perg('Um quadrado está inscrito num círculo de raio 5. O lado do quadrado mede:', ['5√2', '10', '5', '10√2'], 0, 'Diagonal = 10 = ℓ√2 → ℓ = 5√2.'))}`
  };

  const sims = {
    c1(raiz) {
      const n = $(raiz, 'p1-n');
      const des = () => {
        const Nn = +n.value; $(raiz, 'p1-n-o').textContent = `${Nn} (${nomes[Nn]})`;
        const v = regular(Nn, 45);
        const tri = v.slice(1, -1).map((p, i) => `<polygon points="${v[0].join(',')} ${p.join(',')} ${v[i + 2].join(',')}" fill="${i % 2 ? COR.azul : COR.verde}" opacity=".3"/>`).join('');
        const diag = []; for (let i = 0; i < Nn; i++) for (let j = i + 2; j < Nn; j++) if (!(i === 0 && j === Nn - 1)) diag.push(`<line x1="${v[i][0]}" y1="${v[i][1]}" x2="${v[j][0]}" y2="${v[j][1]}" stroke="${COR.amarelo}" stroke-width=".3"/>`);
        $(raiz, 'p1-svg').innerHTML = tri + diag.join('') + `<polygon points="${v.map(p => p.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width=".9"/>`;
        $(raiz, 'p1-s').textContent = `${Nn - 2} × 180° = ${(Nn - 2) * 180}°`; $(raiz, 'p1-i').textContent = br((Nn - 2) * 180 / Nn, 2) + '°'; $(raiz, 'p1-d').textContent = Nn * (Nn - 3) / 2;
      };
      n.addEventListener('input', des); des();
    },
    c2(raiz) {
      const r = $(raiz, 'p2-r');
      const des = () => {
        const R = +r.value; $(raiz, 'p2-r-o').textContent = R;
        const sc = 200 / (2 * Math.PI * 10), C = 2 * Math.PI * R, rr = R * sc;
        $(raiz, 'p2-svg').innerHTML = `<circle cx="${rr + 4}" cy="35" r="${rr}" fill="none" stroke="${COR.azul}" stroke-width="1.5"/><line x1="4" y1="35" x2="${2 * rr + 4}" y2="35" stroke="${COR.vermelho}" stroke-width=".8"/><line x1="4" y1="74" x2="${4 + C * sc}" y2="74" stroke="${COR.azul}" stroke-width="2"/>` +
          Array.from({ length: 4 }, (_, k) => `<line x1="${4 + k * 2 * rr}" y1="69" x2="${4 + k * 2 * rr}" y2="79" stroke="${COR.vermelho}" stroke-width=".8"/>`).join('');
        $(raiz, 'p2-conta').textContent = `C = 2 · π · ${R} ≈ ${br(C, 2)} cm. Diâmetro ${2 * R} cm cabe ${br(C / (2 * R), 4)} vezes no contorno (π). As marcas vermelhas são diâmetros.`;
      };
      r.addEventListener('input', des); des();
    },
    c3(raiz) {
      const n = $(raiz, 'p3-n');
      const des = () => {
        const Nn = +n.value; $(raiz, 'p3-n-o').textContent = Nn;
        const v = regular(Nn, 45), lado = 2 * Math.sin(Math.PI / Nn);
        $(raiz, 'p3-svg').innerHTML = `<circle cx="0" cy="0" r="45" fill="none" stroke="${COR.azul}" stroke-width=".6"/><polygon points="${v.map(p => p.join(',')).join(' ')}" fill="${COR.verde}" opacity=".3" stroke="${COR.verde}" stroke-width=".8"/>`;
        $(raiz, 'p3-conta').textContent = `Com raio 1: perímetro = ${Nn} × ${br(lado, 4)} = ${br(Nn * lado, 4)}. O círculo tem 2π ≈ 6,2832. Perímetro/diâmetro ≈ ${br(Nn * lado / 2, 4)} → π.` + (Nn === 6 ? ' Hexágono: lado = raio!' : '');
      };
      n.addEventListener('input', des); des();
    }
  };

  const filmes = {
    fatias: { montar: p => ({ t: texto(p, 'hexágono', 50, 20, 'au-medio'), u: texto(p, '', 50, 48, 'au-medio'), v: texto(p, '', 50, 76, 'au-medio') }), passos: [
      [2200, 'De um vértice, trace todas as diagonais.'],
      [2600, 'O hexágono vira <b>4 triângulos</b> (n − 2).', a => por(a.u, { html: N('6 − 2 = 4 triângulos', 'au-medio') })],
      [2800, '4 × 180° = <b>720°</b>. Regular: cada um 120°.', a => por(a.v, { html: N('720° · 120° cada', 'au-medio au-certo-txt') })]] },
    roda: { montar: p => ({ a: barra(p, 'diâmetro', 6, 30, 26, COR.vermelho), b: barra(p, '', 6, 56, 0, COR.azul), t: texto(p, '', 50, 84, 'au-medio') }), passos: [
      [2200, 'Uma roda de diâmetro d.'],
      [2600, 'Desenrolada, uma volta mede pouco mais de 3 diâmetros.', a => largura(a.b, 82, 'contorno')],
      [2800, 'C = π · d ≈ <b>3,14 · d</b>.', a => por(a.t, { html: N('C = πd = 2πr', 'au-medio au-certo-txt') })]] },
    hexagono: { montar: p => ({ t: texto(p, 'hexágono inscrito', 50, 20, 'au-medio'), u: texto(p, '', 50, 48, 'au-medio'), v: texto(p, '', 50, 76, 'au-medio') }), passos: [
      [2200, 'Ligue o centro aos 6 vértices.'],
      [2600, 'Cada triângulo tem ângulo central 360/6 = 60° e dois lados iguais ao raio.', a => por(a.u, { html: N('6 triângulos equiláteros', 'au-medio') })],
      [2800, 'Então o lado do hexágono <b>é igual ao raio</b>.', a => por(a.v, { html: N('ℓ = r', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: 'Soma dos ângulos internos de um pentágono:', a: ['540°', '360°', '720°', '900°'], c: 0, r: ['3 × 180.', '<b>540°</b>.'] },
    { t: 'Número de diagonais de um hexágono:', a: ['9', '6', '12', '18'], c: 0, r: ['6 · 3/2.', '<b>9</b>.'] },
    { t: 'Cada ângulo externo de um decágono regular mede:', a: ['36°', '144°', '18°', '72°'], c: 0, r: ['360/10.', '<b>36°</b>.'] },
    { t: 'Circunferência de diâmetro 20 cm (π ≈ 3,14):', a: ['62,8 cm', '31,4 cm', '314 cm', '125,6 cm'], c: 0, r: ['π · 20.', '<b>62,8 cm</b>.'] },
    { t: 'Um arco de 90° num círculo de raio 4 mede:', a: ['2π', '4π', 'π', '8π'], c: 0, r: ['(90/360) · 2π · 4.', '<b>2π</b>.'] },
    { t: 'Qual polígono regular NÃO ladrilha um piso sozinho?', a: ['pentágono', 'triângulo', 'quadrado', 'hexágono'], c: 0, r: ['108° não divide 360°.', '<b>Pentágono</b>.'] }
  ];
  const enem = [
    { t: 'Uma roda de bicicleta tem 70 cm de diâmetro. Quantas voltas completas ela dá, aproximadamente, num percurso de 2,2 km? (π ≈ 3,14)', a: ['1 000', '314', '3 142', '100', '500'], c: 0, r: ['Uma volta: 3,14 · 70 = 219,8 cm ≈ 2,2 m.', '2 200 ÷ 2,2 ≈ <b>1 000 voltas</b>.'] },
    { t: 'Um piso será feito só com placas hexagonais regulares. Em cada vértice do encaixe se encontram:', a: ['3 placas', '4 placas', '6 placas', '2 placas', '5 placas'], c: 0, r: ['Ângulo interno: 120°.', '360 ÷ 120 = <b>3 placas</b>.'] },
    { t: 'Numa pista circular de raio 100 m, um atleta corre 5 voltas. Distância percorrida (π ≈ 3,14):', a: ['3 140 m', '628 m', '1 570 m', '314 m', '6 280 m'], c: 0, r: ['Uma volta: 628 m.', '5 × 628 = <b>3 140 m</b>.'] },
    { t: 'O ponteiro dos minutos de um relógio tem 10 cm. Em 20 minutos, sua ponta percorre (π ≈ 3,14):', a: ['20,9 cm', '62,8 cm', '31,4 cm', '10 cm', '41,9 cm'], c: 0, r: ['20 min = 1/3 de volta.', '(1/3) · 2 · 3,14 · 10 ≈ <b>20,9 cm</b>.'] }
  ];
  const dificil = [
    { t: 'Um polígono tem 20 diagonais. Quantos lados ele tem?', a: ['8', '10', '5', '20', '7'], c: 0, r: ['n(n − 3)/2 = 20 → n² − 3n − 40 = 0.', 'n = <b>8</b>.'] },
    { t: 'Um polígono regular tem ângulo interno igual ao quádruplo do externo. Ele tem:', a: ['10 lados', '8 lados', '5 lados', '12 lados', '6 lados'], c: 0, r: ['i + e = 180 e i = 4e → e = 36°.', '360/36 = <b>10 lados</b>.'] },
    { t: 'Um triângulo inscrito num semicírculo, com um lado sendo o diâmetro, tem ângulo oposto ao diâmetro de:', a: ['90°', '60°', '180°', '45°', 'depende'], c: 0, r: ['Inscrito enxerga 180° de arco.', 'Metade: <b>90°</b>.'] },
    { t: 'A razão entre o perímetro de um hexágono regular inscrito e o comprimento da circunferência é (π ≈ 3,14):', a: ['≈ 0,955', '1', '≈ 1,05', '0,5', '≈ 0,9'], c: 0, r: ['6r ÷ 2πr = 3/π.', '≈ <b>0,955</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2015 · Questão 137', 'O tampo de vidro de uma mesa quebrou-se e deverá ser substituído por outro que tenha a forma de círculo. O suporte de apoio da mesa tem o formato de um prisma reto, de base em forma de triângulo equilátero com lados medindo 30 cm.\n\nUma loja comercializa cinco tipos de tampos de vidro circulares com cortes já padronizados, cujos raios medem 18 cm, 26 cm, 30 cm, 35 cm e 60 cm. O proprietário da mesa deseja adquirir nessa loja o tampo de menor diâmetro que seja suficiente para cobrir a base superior do suporte da mesa.\n\nConsidere 1,7 como aproximação para √3.\n\nO tampo a ser escolhido será aquele cujo raio, em centímetros, é igual a',
      ['18', '26', '30', '35', '60'], 0, ['Para cobrir o triângulo, o círculo precisa passar pelos três vértices: é o círculo circunscrito.', 'No equilátero, ℓ = r√3 → r = 30/1,7 ≈ 17,6 cm.', 'O menor tampo com raio maior que 17,6: <b>18 cm</b>. Resposta: A.'], 'Achar que o raio deve ser igual ao lado (30 cm).')
  ];

  cursoMM.definir('poligonos', {
    rotulo: 'Matemática · Módulo 5 · Curso completo', titulo: 'Polígonos e circunferência', icone: '⭕',
    abre: 'Soma dos ângulos internos e externos, diagonais, ladrilhamento, circunferência e π, arcos, ângulo inscrito e polígonos inscritos no círculo.',
    caps: [['c1', '⬡', 'Ângulos e diagonais', 13], ['c2', '⭕', 'Circunferência e π', 13], ['c3', '🔵', 'Inscritos e circunscritos', 14]],
    paginas, sims, filmes, basico, enem, dificil, reais,
    final: [basico[0], basico[2], enem[0], enem[1], enem[3], dificil[0], dificil[1], reais[0]],
    revisao: { centro: 'POLÍGONOS E CÍRCULO', mapa: [['Sᵢ', '(n − 2)·180°'], ['Externos', 'somam 360°'], ['Diagonais', 'n(n − 3)/2'], ['C', '2πr'], ['Inscrito', 'metade do arco'], ['Hexágono', 'lado = raio']],
      resumo: [['Interno do regular', '(n − 2)·180°/n'], ['Externo do regular', '360°/n'], ['Ladrilham sozinhos', 'triângulo, quadrado, hexágono'], ['Arco de α°', '(α/360)·2πr'], ['Quadrado inscrito', 'ℓ = r√2'], ['Equilátero inscrito', 'ℓ = r√3'], ['Inscrito no semicírculo', '90°']],
      armadilhas: ['Usar n · 180° na soma dos internos.', 'Esquecer de dividir por 2 nas diagonais.', 'Confundir raio com diâmetro em C = 2πr.', 'Achar que o ângulo inscrito é igual ao arco.'] }
  });
})();
