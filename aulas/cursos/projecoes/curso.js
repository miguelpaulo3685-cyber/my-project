// Curso de Posição, vistas e projeções (Matemática · Módulo 6). Conteúdo próprio do M&M Estudos.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const rad = g => g * Math.PI / 180;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Vistas: de frente, de lado e de cima</h1>
      <p class="au-abre">Uma pilha de cubos vista de frente parece uma coisa; de cima, outra. O ENEM mostra uma peça e pergunta qual é a vista. O truque é imaginar a luz chegando reto e desenhar só o contorno que aparece.</p></header>
      <section class="cr-sim" aria-label="Pilha de cubos e vistas"><h3>Monte a pilha (altura de cada torre) e veja as três vistas</h3>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-width:300px;margin:auto" id="v1-ctl"></div>
        <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:10px"><div><small>De frente</small><div id="v1-f"></div></div><div><small>Da direita</small><div id="v1-l"></div></div><div><small>De cima</small><div id="v1-c"></div></div></div>
        <p class="au-formula" id="v1-conta"></p></section>
      <section class="au-bloco"><h2>Projeção ortogonal</h2>
        <div class="au-filme" data-filme="vistas" aria-label="Animação: luz chegando reto e formando a vista"></div>
        <p>Cada vista é a <b>projeção ortogonal</b> da peça num plano: raios perpendiculares ao plano. O que fica atrás de algo maior <b>some</b> na vista. Por isso a vista de frente mostra a <b>maior altura de cada coluna</b> (olhando de frente) e a vista de cima mostra onde existe cubo, não a altura.</p></section>
      <section class="au-bloco"><h2>Dicas</h2>
        <ul class="au-pegadinhas"><li>Vista de frente e de trás são espelhadas; da direita e da esquerda também.</li><li>Arestas escondidas aparecem tracejadas em desenho técnico.</li><li>Um cilindro em pé: de frente é um retângulo; de cima, um círculo. Um cone: triângulo e círculo com ponto no centro.</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> vista = sombra feita com luz reta. Em cada linha de visão, aparece o que estiver mais à frente (ou mais alto).</p></section>
      ${P(perg('A vista superior de um cone em pé é:', ['um triângulo', 'um círculo', 'um quadrado', 'um trapézio'], 1, 'De cima se vê a base circular (com o vértice no centro).') + perg('A vista frontal de um cilindro deitado (eixo da esquerda para a direita) é:', ['um círculo', 'um retângulo', 'uma elipse', 'um triângulo'], 1, 'De frente, um cilindro deitado aparece como retângulo.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Projeções de trajetórias e sombras</h1>
      <p class="au-abre">Uma pessoa sobe uma escada em espiral; o ENEM pergunta como fica o caminho visto de cima. Uma bola gira presa num fio; qual a sombra no chão? Projetar trajetórias é achatar o movimento num plano.</p></header>
      <section class="cr-sim" aria-label="Projeção da hélice"><h3>Uma subida em espiral: vista de lado e vista de cima</h3>
        ${ctl('v2-v', 'Voltas', 1, 4, 2)}
        <div style="display:flex;gap:14px;justify-content:center"><div><small>De lado</small><svg id="v2-l" viewBox="-30 -5 60 90" style="width:120px"></svg></div><div><small>De cima</small><svg id="v2-c" viewBox="-30 -30 60 60" style="width:120px"></svg></div></div>
        <div class="au-recado" id="v2-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Achatar um eixo</h2>
        <div class="au-filme" data-filme="helice" aria-label="Animação: hélice vira círculo vista de cima"></div>
        <p>Projetar no chão é <b>esquecer a altura</b>; projetar na parede é esquecer a profundidade. Uma escada caracol vista de cima é um <b>círculo</b>; de lado, um zigue-zague ondulado (uma senoide). Uma roda-gigante vista de cima é um <b>segmento</b>.</p></section>
      <section class="au-bloco"><h2>Sombras ao longo do dia</h2>
        <p>Com o sol baixo (manhã e fim de tarde), sombras longas; ao meio-dia, curtas. A sombra de uma haste vertical é a projeção dela no chão pelos raios de sol, que são paralelos entre si. Comprimento: altura ÷ tan(ângulo do sol).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> projetar = ignorar a coordenada perpendicular ao plano. Hélice: círculo de cima, onda de lado.</p></section>
      ${P(perg('Uma pessoa dá voltas numa roda-gigante. A projeção da trajetória no chão é:', ['um círculo', 'um segmento de reta', 'um ponto', 'uma elipse'], 1, 'A roda é vertical: vista de cima, achata num segmento.') + perg('Uma pessoa desce um escorregador em espiral. A projeção no chão é:', ['um círculo (ou arco)', 'uma reta', 'uma parábola', 'um quadrado'], 0, 'Esquecendo a altura, sobra o giro em volta do eixo.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Posições de retas e planos</h1>
      <p class="au-abre">No espaço, duas retas podem não se cruzar e mesmo assim não ser paralelas: são reversas. Pensar em quinas de uma sala resolve quase todas as questões de posição.</p></header>
      <section class="cr-sim" aria-label="Retas num cubo"><h3>Escolha duas arestas do cubo e veja a posição entre elas</h3>
        <div class="au-controle"><label for="v3-a">Aresta 1</label><select id="v3-a"></select></div><div class="au-controle"><label for="v3-b">Aresta 2</label><select id="v3-b"></select></div>
        <svg id="v3-svg" viewBox="-10 -10 120 110" style="width:100%;max-width:300px;display:block;margin:auto"></svg>
        <div class="au-recado" id="v3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Retas no espaço</h2>
        <div class="au-filme" data-filme="reversas" aria-label="Animação: retas reversas numa sala"></div>
        <ul class="au-pegadinhas"><li><b>Concorrentes:</b> se cruzam num ponto (duas arestas que saem do mesmo canto).</li><li><b>Paralelas:</b> mesmo plano, nunca se cruzam (arestas opostas de uma face).</li><li><b>Reversas:</b> não estão num mesmo plano; não se cruzam e não são paralelas (uma aresta do chão e outra do teto em direções diferentes).</li><li><b>Perpendiculares:</b> concorrentes formando 90°. <b>Ortogonais:</b> reversas que formariam 90° se transladadas.</li></ul></section>
      <section class="au-bloco"><h2>Planos</h2>
        <p>Dois planos são <b>paralelos</b> (chão e teto) ou <b>secantes</b> (chão e parede, cortam-se numa reta). Uma reta perpendicular a um plano é perpendicular a todas as retas do plano que passam pelo seu pé.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> use a sala como modelo: chão, teto e paredes. Reversas = não se tocam e não são paralelas.</p></section>
      ${P(perg('Numa sala, a aresta entre o chão e a parede da frente e a aresta vertical do canto do fundo à direita são:', ['paralelas', 'concorrentes', 'reversas', 'coincidentes'], 2, 'Não se cruzam e têm direções diferentes, em planos diferentes.') + perg('O chão e o teto de uma sala são planos:', ['secantes', 'paralelos', 'perpendiculares', 'coincidentes'], 1, 'Nunca se encontram.'))}`
  };

  const sims = {
    c1(raiz) {
      const h = [2, 1, 0, 3, 1, 1, 1, 0, 2]; // 3x3: linhas de trás (0) para frente (2), colunas da esquerda para direita
      const box = $(raiz, 'v1-ctl');
      box.innerHTML = h.map((v, i) => `<label style="font-size:.75rem;text-align:center">${['trás', 'trás', 'trás', 'meio', 'meio', 'meio', 'frente', 'frente', 'frente'][i]}<input type="number" min="0" max="4" value="${v}" data-i="${i}" style="width:100%;text-align:center"></label>`).join('');
      const grade = (cols, rows, cheio) => `<div style="display:grid;grid-template-columns:repeat(${cols},18px);gap:1px">${Array.from({ length: rows * cols }, (_, k) => `<i style="height:18px;background:${cheio(Math.floor(k / cols), k % cols) ? COR.azul : 'var(--superficie-2)'}"></i>`).join('')}</div>`;
      const des = () => {
        box.querySelectorAll('input').forEach(e => { h[+e.dataset.i] = Math.max(0, Math.min(4, +e.value || 0)); });
        const at = (l, c) => h[l * 3 + c];
        const frente = [0, 1, 2].map(c => Math.max(at(0, c), at(1, c), at(2, c)));
        const direita = [0, 1, 2].map(l => Math.max(at(l, 0), at(l, 1), at(l, 2)));
        $(raiz, 'v1-f').innerHTML = grade(3, 4, (r, c) => 4 - r <= frente[c]);
        $(raiz, 'v1-l').innerHTML = grade(3, 4, (r, c) => 4 - r <= direita[2 - c]);
        $(raiz, 'v1-c').innerHTML = grade(3, 3, (r, c) => at(r, c) > 0);
        $(raiz, 'v1-conta').textContent = `Total de cubos: ${h.reduce((s, x) => s + x, 0)}. De frente aparece a maior altura de cada coluna (${frente.join(', ')}); de cima, só onde existe cubo.`;
      };
      box.addEventListener('input', des); des();
    },
    c2(raiz) {
      const v = $(raiz, 'v2-v');
      const des = () => {
        const V = +v.value; $(raiz, 'v2-v-o').textContent = V;
        const pts = Array.from({ length: 200 * V + 1 }, (_, k) => { const t = k / 200 * 2 * Math.PI; return [22 * Math.cos(t), 22 * Math.sin(t), 80 - 80 * k / (200 * V)]; });
        $(raiz, 'v2-l').innerHTML = `<polyline points="${pts.map(([x, , z]) => `${x.toFixed(1)},${z.toFixed(1)}`).join(' ')}" fill="none" stroke="${COR.azul}" stroke-width="1"/>`;
        $(raiz, 'v2-c').innerHTML = `<polyline points="${pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}" fill="none" stroke="${COR.verde}" stroke-width="1.4"/>`;
        $(raiz, 'v2-recado').textContent = `${V} volta(s) subindo: de lado, uma onda com ${V} ciclo(s); de cima, sempre o mesmo círculo (as voltas se sobrepõem).`;
      };
      v.addEventListener('input', des); des();
    },
    c3(raiz) {
      // cubo: vértices em projeção cavaleira
      const V = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
      const ar = ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE', 'AE', 'BF', 'CG', 'DH'];
      const pr = ([x, y, z]) => [10 + 60 * x + 30 * y, 90 - 60 * z - 25 * y];
      const a = $(raiz, 'v3-a'), b = $(raiz, 'v3-b');
      const op = ar.map(s => `<option>${s}</option>`).join(''); a.innerHTML = op; b.innerHTML = op; a.value = 'AB'; b.value = 'CG';
      const dir = s => V[s[1]].map((c, i) => c - V[s[0]][i]);
      const des = () => {
        const s1 = a.value, s2 = b.value;
        $(raiz, 'v3-svg').innerHTML = ar.map(s => { const [p, q] = [pr(V[s[0]]), pr(V[s[1]])]; const cor = s === s1 ? COR.azul : s === s2 ? COR.vermelho : 'currentColor'; return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${cor}" stroke-width="${cor === 'currentColor' ? .6 : 2.4}" opacity="${cor === 'currentColor' ? .5 : 1}"/>`; }).join('') + Object.entries(V).map(([n, p]) => { const [x, y] = pr(p); return `<text x="${x + 2}" y="${y - 2}" font-size="6" fill="currentColor">${n}</text>`; }).join('');
        let txt;
        if (s1 === s2) txt = 'É a mesma aresta (coincidentes).';
        else {
          const comum = [...s1].some(c => s2.includes(c));
          const d1 = dir(s1), d2 = dir(s2), par = d1.every((c, i) => Math.abs(c) === Math.abs(d2[i]));
          const orto = d1.reduce((s, c, i) => s + c * d2[i], 0) === 0;
          txt = comum ? `Concorrentes (se encontram no vértice ${[...s1].find(c => s2.includes(c))}) e perpendiculares.` : par ? 'Paralelas: mesma direção, num mesmo plano, sem se tocar.' : `Reversas: não se tocam e não são paralelas${orto ? ' (e ortogonais: as direções formam 90°)' : ''}.`;
        }
        $(raiz, 'v3-recado').textContent = txt;
      };
      a.addEventListener('input', des); b.addEventListener('input', des); des();
    }
  };

  const filmes = {
    vistas: { montar: p => ({ t: texto(p, '💡 → 🧊 → parede', 50, 22, 'au-medio'), u: texto(p, '', 50, 52, 'au-medio'), v: texto(p, '', 50, 80, 'au-pequeno') }), passos: [
      [2400, 'Luz chegando <b>perpendicular</b> à parede.'],
      [2600, 'A sombra na parede é a <b>vista</b> naquela direção.', a => por(a.u, { html: N('vista = projeção ortogonal', 'au-medio') })],
      [2800, 'O que fica atrás de algo maior não aparece.', a => por(a.v, { html: 'de frente: a maior altura de cada coluna' })]] },
    helice: { montar: p => ({ t: texto(p, 'escada caracol', 50, 20, 'au-medio'), u: texto(p, '', 30, 56, 'au-medio'), v: texto(p, '', 70, 56, 'au-medio'), w: texto(p, '', 50, 86, 'au-pequeno') }), passos: [
      [2200, 'Uma subida em espiral: gira e sobe ao mesmo tempo.'],
      [2600, 'De cima, a altura some: sobra um <b>círculo</b>.', a => por(a.u, { html: N('◯ de cima', 'au-medio au-certo-txt') })],
      [2600, 'De lado, a profundidade some: sobra uma <b>onda</b>.', a => por(a.v, { html: N('〰 de lado', 'au-medio au-cor-d') })],
      [2400, 'Projetar = esquecer o eixo perpendicular ao plano.', a => por(a.w, { html: 'cima: ignora z · lado: ignora y' })]] },
    reversas: { montar: p => ({ t: texto(p, 'uma sala', 50, 18, 'au-medio'), u: texto(p, '', 50, 44, 'au-medio'), v: texto(p, '', 50, 68, 'au-medio'), w: texto(p, '', 50, 90, 'au-medio') }), passos: [
      [2400, 'Duas arestas que saem do mesmo canto: <b>concorrentes</b>.', a => por(a.u, { html: N('concorrentes', 'au-medio') })],
      [2400, 'Arestas opostas do chão: <b>paralelas</b>.', a => por(a.v, { html: N('paralelas', 'au-medio au-cor-d') })],
      [2800, 'Uma do chão e outra do teto, em direções diferentes: <b>reversas</b>.', a => por(a.w, { html: N('reversas', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: 'A vista frontal de um cubo apoiado numa face é:', a: ['um quadrado', 'um hexágono', 'um triângulo', 'um retângulo qualquer'], c: 0, r: ['Luz reta numa face.', '<b>Quadrado</b>.'] },
    { t: 'A vista superior de um cilindro em pé é:', a: ['um círculo', 'um retângulo', 'um triângulo', 'uma elipse'], c: 0, r: ['De cima se vê a base.', '<b>Círculo</b>.'] },
    { t: 'A vista frontal de uma pirâmide de base quadrada, em pé, é:', a: ['um triângulo', 'um quadrado', 'um círculo', 'um losango'], c: 0, r: ['Contorno lateral.', '<b>Triângulo</b>.'] },
    { t: 'Duas retas no espaço que não se cruzam e não são paralelas são:', a: ['reversas', 'concorrentes', 'coincidentes', 'perpendiculares'], c: 0, r: ['<b>Reversas</b>.'] },
    { t: 'A projeção no chão de uma bola jogada para cima, que sobe e desce na vertical, é:', a: ['um ponto', 'um segmento', 'uma parábola', 'um círculo'], c: 0, r: ['Só muda a altura, que some.', '<b>Um ponto</b>.'] },
    { t: 'Uma parede e o chão são planos:', a: ['secantes', 'paralelos', 'reversos', 'coincidentes'], c: 0, r: ['Cortam-se numa reta (o rodapé).', '<b>Secantes</b> (e perpendiculares).'] }
  ];
  const enem = [
    { t: 'Uma criança gira num carrossel (plataforma horizontal) enquanto o cavalinho sobe e desce. A projeção da trajetória dela no chão é:', a: ['um círculo', 'uma onda', 'um segmento', 'um ponto', 'uma espiral'], c: 0, r: ['A subida e descida (altura) some na projeção.', 'Sobra o giro: <b>um círculo</b>.'] },
    { t: 'Uma peça é formada por 4 cubos em L, deitados no chão (3 numa fila e 1 ao lado do primeiro). A vista superior tem quantos quadrados?', a: ['4', '3', '2', '6', '8'], c: 0, r: ['Todos os cubos estão no chão, nenhum esconde outro de cima.', '<b>4 quadrados</b> em L.'] },
    { t: 'Uma pilha tem, na fileira da frente, torres de 1, 3 e 2 cubos; na de trás, torres de 2, 1 e 3. A vista frontal mostra as alturas:', a: ['2, 3, 3', '1, 3, 2', '2, 1, 3', '3, 3, 3', '1, 1, 2'], c: 0, r: ['De frente, em cada coluna aparece a maior altura: máx(1, 2), máx(3, 1), máx(2, 3).', '<b>2, 3, 3</b>.'] },
    { t: 'Ao meio-dia, uma haste de 2 m projeta sombra de 1 m; às 16 h, a mesma haste projeta sombra de 3 m. O ângulo do sol com o chão:', a: ['diminuiu', 'aumentou', 'ficou igual', 'virou 90°', 'não dá para saber'], c: 0, r: ['Sombra maior = sol mais baixo.', 'O ângulo <b>diminuiu</b>.'] }
  ];
  const dificil = [
    { t: 'Num cubo ABCDEFGH (ABCD embaixo, EFGH em cima, AE vertical), as arestas AB e GH são:', a: ['paralelas', 'reversas', 'concorrentes', 'perpendiculares', 'coincidentes'], c: 0, r: ['GH fica em cima, na face oposta, mas com a mesma direção de AB (o plano ABGH corta o cubo na diagonal).', '<b>Paralelas</b>.'] },
    { t: 'No mesmo cubo, as arestas AB e CG são:', a: ['reversas e ortogonais', 'paralelas', 'concorrentes', 'reversas e não ortogonais', 'coincidentes'], c: 0, r: ['Não se tocam e não são paralelas: reversas.', 'Direções horizontal e vertical: <b>ortogonais</b>.'] },
    { t: 'Uma peça vista de frente é um quadrado, de lado é um quadrado e de cima é um círculo. A peça pode ser:', a: ['um cilindro com altura igual ao diâmetro', 'um cubo', 'uma esfera', 'um cone', 'uma pirâmide'], c: 0, r: ['De cima, círculo; de frente e de lado, retângulos de altura h e largura d.', 'Com h = d: <b>cilindro "quadrado"</b>.'] }
  ];

  cursoMM.definir('projecoes', {
    rotulo: 'Matemática · Módulo 6 · Curso completo', titulo: 'Posição, vistas e projeções', icone: '🔦',
    abre: 'Vistas frontal, lateral e superior, projeção ortogonal, projeção de trajetórias (hélice, roda-gigante), sombras e posições de retas e planos no espaço.',
    caps: [['c1', '🧊', 'Vistas', 12], ['c2', '🌀', 'Trajetórias e sombras', 12], ['c3', '📦', 'Retas e planos', 12]],
    paginas, sims, filmes, basico, enem, dificil, reais: [],
    final: [basico[2], basico[4], enem[0], enem[2], enem[3], dificil[0], dificil[1], dificil[2]],
    revisao: { centro: 'PROJEÇÕES', mapa: [['Vista', 'projeção ortogonal'], ['De frente', 'maior altura por coluna'], ['De cima', 'onde há cubo'], ['Hélice', 'círculo de cima'], ['Reversas', 'não se tocam, não paralelas'], ['Planos', 'paralelos ou secantes']],
      resumo: [['Cilindro em pé', 'frente: retângulo · cima: círculo'], ['Cone em pé', 'frente: triângulo · cima: círculo'], ['Roda-gigante', 'chão: segmento'], ['Sol baixo', 'sombra longa'], ['Concorrentes', 'se cruzam'], ['Ortogonais', 'reversas a 90°'], ['Projetar', 'ignora um eixo']],
      armadilhas: ['Somar alturas na vista frontal (vale a maior).', 'Achar que retas que não se cruzam são sempre paralelas.', 'Desenhar a altura na vista de cima.', 'Trocar vista da direita com a da esquerda.'] }
  });
})();
