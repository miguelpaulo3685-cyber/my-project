// Curso de Troncos, inscrição e capacidade (Matemática · Módulo 6). Conteúdo próprio do M&M Estudos.
// Questões reais do ENEM: provas do INEP, resoluções nossas.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Troncos: o sólido cortado</h1>
      <p class="au-abre">Um balde, um copo de festa, um vaso: são cones com a ponta cortada. O volume do tronco é o cone grande menos o cone pequeno, e a semelhança diz quanto vale o pequeno.</p></header>
      <section class="cr-sim" aria-label="Copo cônico enchendo"><h3>Encha um copo cônico até a metade da altura: quanto de volume?</h3>
        ${ctl('k1-n', 'Nível (% da altura)', 0, 100, 50)}
        <svg id="k1-svg" viewBox="-40 -5 80 90" style="width:100%;max-width:240px;display:block;margin:auto"></svg>
        <div class="cr-trio"><div><small>Altura</small><span class="cr-num" id="k1-h"></span></div><div><small>Volume ocupado</small><span class="cr-num" id="k1-v"></span></div><div><small>Por quê</small><span class="cr-num" id="k1-p" style="font-size:.9rem"></span></div></div></section>
      <section class="au-bloco"><h2>Semelhança dentro do cone</h2>
        <div class="au-filme" data-filme="taca" aria-label="Animação: taça cheia até a metade tem 1/8 do volume"></div>
        <p>Numa taça cônica (ponta para baixo), a água forma um cone <b>semelhante</b> ao copo. Com metade da altura, k = 1/2 → volume × k³ = <b>1/8</b>. Por isso "taça pela metade" tem só 12,5% do líquido!</p>
        <p><b>Tronco de cone:</b> V = V<sub>grande</sub> − V<sub>pequeno</sub>. Fórmula direta: V = πh(R² + Rr + r²)/3. <b>Tronco de pirâmide:</b> mesma ideia com as áreas das bases.</p></section>
      <section class="au-bloco"><h2>Ao contrário: cone com a ponta para cima</h2>
        <p>Se o cone está com a base embaixo (um monte de areia), encher até metade da altura ocupa o tronco: 1 − 1/8 = <b>7/8</b> do volume.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> parte cortada é semelhante ao todo: volume × k³. Tronco = grande − pequeno.</p></section>
      ${P(perg('Uma taça cônica cheia tem 240 mL. Até 1/2 da altura (a partir da ponta), ela contém:', ['30 mL', '120 mL', '60 mL', '80 mL'], 0, 'k³ = 1/8 → 240/8.') + perg('Num cone de altura 9, corta-se a ponta a 3 do vértice. O cone pequeno tem que fração do volume?', ['1/27', '1/3', '1/9', '1/6'], 0, 'k = 1/3 → k³ = 1/27.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Inscrever e circunscrever: o que cabe dentro do quê</h1>
      <p class="au-abre">A torta redonda cabe na caixa quadrada? A bola cabe na lata? Inscrever é encaixar um sólido no outro tocando as paredes. A medida que manda é sempre a maior dimensão do que vai dentro.</p></header>
      <section class="cr-sim" aria-label="Torta na caixa"><h3>Que caixa quadrada serve para a torta?</h3>
        ${ctl('k2-r', 'Raio da torta (cm)', 8, 20, 16)}${ctl('k2-f', 'Folga mínima (cm)', 0, 3, 1)}${ctl('k2-l', 'Lado da caixa (cm)', 14, 46, 30)}
        <svg id="k2-svg" viewBox="-25 -25 50 50" style="width:100%;max-width:260px;display:block;margin:auto"></svg>
        <div class="au-recado" id="k2-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Casos clássicos</h2>
        <div class="au-filme" data-filme="encaixe" aria-label="Animação: esfera dentro do cubo"></div>
        <ul class="au-pegadinhas"><li><b>Cilindro (ou círculo) dentro de quadrado:</b> lado ≥ diâmetro.</li><li><b>Esfera inscrita no cubo:</b> diâmetro = aresta.</li><li><b>Cubo inscrito na esfera:</b> diagonal do cubo (a√3) = diâmetro.</li><li><b>Esfera inscrita no cilindro:</b> diâmetro = altura = diâmetro da base.</li><li><b>Quadrado dentro de círculo:</b> diagonal = diâmetro.</li></ul></section>
      <section class="au-bloco"><h2>Folgas</h2>
        <p>"Pelo menos 1 cm de cada lado" soma 2 cm na medida total (1 cm de cada lado). Torta de raio 16 → diâmetro 32 → caixa de no mínimo 34 cm. Sempre pense na <b>maior</b> torta que vai na caixa.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> compare diâmetro com lado (ou diagonal com diâmetro). Folga de x de cada lado soma 2x.</p></section>
      ${P(perg('Uma bola de 22 cm de diâmetro precisa de uma caixa cúbica. A menor aresta possível é:', ['22 cm', '11 cm', '44 cm', '22√3 cm'], 0, 'Esfera inscrita: aresta = diâmetro.') + perg('Um cubo de aresta 2 está inscrito numa esfera. O raio da esfera é:', ['√3', '2', '2√3', '1'], 0, 'Diagonal 2√3 = diâmetro.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Capacidade, vazão e maquetes</h1>
      <p class="au-abre">Quanto tempo para encher a caixa? Se a chuva enche e o ralo esvazia, quando acaba? Qual a escala de uma maquete pelo volume? Capacidade é volume com tempo e escala juntos.</p></header>
      <section class="cr-sim" aria-label="Chuva e ralo"><h3>A chuva enche, o ralo esvazia: o que acontece com o nível?</h3>
        ${ctl('k3-c', 'Chuva (cm por hora)', 0, 40, 16)}${ctl('k3-r', 'Ralo (cm por hora)', 0, 60, 34)}${ctl('k3-n', 'Nível inicial (cm)', 0, 40, 20)}
        <div id="k3-barras" style="display:flex;align-items:flex-end;gap:3px;height:110px"></div><p class="au-formula" id="k3-conta"></p></section>
      <section class="au-bloco"><h2>Vazão</h2>
        <div class="au-filme" data-filme="vazao" aria-label="Animação: entrada menos saída"></div>
        <p>Vazão = volume ÷ tempo (L/min, m³/h). Com entrada e saída ao mesmo tempo, a <b>vazão líquida</b> é entrada − saída. Uma piscina de 30 m³ com mangueira de 50 L/min enche em 30 000/50 = 600 min = 10 h.</p>
        <p>Num recipiente com paredes retas (prisma, cilindro), o <b>nível</b> sobe proporcional ao volume: dá para trabalhar só com centímetros por hora.</p></section>
      <section class="au-bloco"><h2>Maquetes e escala de volume</h2>
        <p>Escala 1 : k nos comprimentos → volumes 1 : k³. Uma caixa real de 28 080 L (28,08 m³) com maquete de 28,08 cm³: razão 1 000 000 = 100³ → escala <b>1 : 100</b>.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> tempo = volume ÷ vazão líquida. Escala de volume = (escala linear)³.</p></section>
      ${P(perg('Um tanque de 2 000 L tem uma torneira de 25 L/min e um vazamento de 5 L/min. Vazio, enche em:', ['100 min', '80 min', '66,7 min', '400 min'], 0, 'Líquida: 20 L/min → 2 000/20.') + perg('Uma maquete na escala 1 : 50 tem um tanque de 8 cm³. O tanque real tem:', ['1 m³', '400 cm³', '20 000 cm³', '8 m³'], 0, '8 · 50³ = 1 000 000 cm³ = 1 m³.'))}`
  };

  const sims = {
    c1(raiz) {
      const n = $(raiz, 'k1-n');
      const des = () => {
        const k = +n.value / 100; $(raiz, 'k1-n-o').textContent = n.value + '%';
        const H = 80, R = 34, h = k * H, r = k * R;
        $(raiz, 'k1-svg').innerHTML = `<polygon points="${-R},0 ${R},0 0,${H}" fill="none" stroke="currentColor" stroke-width="1"/>` + (k > 0 ? `<polygon points="${-r},${H - h} ${r},${H - h} 0,${H}" fill="${COR.azul}" opacity=".55"/>` : '');
        $(raiz, 'k1-h').textContent = n.value + '%'; $(raiz, 'k1-v').textContent = br(100 * k ** 3, 1) + '%'; $(raiz, 'k1-p').textContent = `(${br(k, 2)})³`;
      };
      n.addEventListener('input', des); des();
    },
    c2(raiz) {
      const r = $(raiz, 'k2-r'), f = $(raiz, 'k2-f'), l = $(raiz, 'k2-l');
      const des = () => {
        const R = +r.value, F = +f.value, L = +l.value; $(raiz, 'k2-r-o').textContent = R; $(raiz, 'k2-f-o').textContent = F; $(raiz, 'k2-l-o').textContent = L;
        const e = 44 / 46, need = 2 * R + 2 * F, ok = L >= need;
        $(raiz, 'k2-svg').innerHTML = `<rect x="${-L * e / 2}" y="${-L * e / 2}" width="${L * e}" height="${L * e}" fill="none" stroke="${ok ? COR.verde : COR.vermelho}" stroke-width="1"/><circle cx="0" cy="0" r="${R * e}" fill="${COR.amarelo}" opacity=".6"/>`;
        $(raiz, 'k2-recado').textContent = `Precisa de lado ≥ 2 · ${R} + 2 · ${F} = ${need} cm. Caixa de ${L} cm: ${ok ? 'serve.' : 'não serve!'}`;
      };
      [r, f, l].forEach(e => e.addEventListener('input', des)); des();
    },
    c3(raiz) {
      const c = $(raiz, 'k3-c'), rr = $(raiz, 'k3-r'), n = $(raiz, 'k3-n');
      const des = () => {
        const C = +c.value, R = +rr.value, N0 = +n.value; $(raiz, 'k3-c-o').textContent = C; $(raiz, 'k3-r-o').textContent = R; $(raiz, 'k3-n-o').textContent = N0;
        const liq = C - R, pts = Array.from({ length: 13 }, (_, k) => Math.max(0, N0 + liq * k / 4));
        const mx = Math.max(...pts, 1);
        $(raiz, 'k3-barras').innerHTML = pts.map((v, k) => `<i title="${k * 15} min: ${br(v, 1)} cm" style="flex:1;min-height:1px;height:${100 * v / mx}%;background:${COR.azul};border-radius:3px 3px 0 0"></i>`).join('');
        $(raiz, 'k3-conta').textContent = liq < 0 ? `Vazão líquida: ${C} − ${R} = ${liq} cm/h → esvazia em ${br(N0 / -liq * 60, 0)} min.` : liq > 0 ? `Vazão líquida: +${liq} cm/h: o nível sobe.` : 'Entrada = saída: o nível fica parado.';
      };
      [c, rr, n].forEach(e => e.addEventListener('input', des)); des();
    }
  };

  const filmes = {
    taca: { montar: p => ({ t: texto(p, '🍸 taça cônica', 50, 20, 'au-medio'), u: texto(p, '', 50, 50, 'au-medio'), v: texto(p, '', 50, 78, 'au-medio') }), passos: [
      [2200, 'Encha até a <b>metade da altura</b>.'],
      [2600, 'A água forma um cone semelhante, com k = 1/2.', a => por(a.u, { html: N('k = 1/2', 'au-medio') })],
      [2800, 'Volume: (1/2)³ = <b>1/8</b> da taça. Só 12,5%!', a => por(a.v, { html: N('1/8', 'au-medio au-certo-txt') })]] },
    encaixe: { montar: p => ({ t: texto(p, 'esfera no cubo', 50, 20, 'au-medio'), u: texto(p, '', 50, 50, 'au-medio'), v: texto(p, '', 50, 78, 'au-medio') }), passos: [
      [2400, 'A esfera toca as 6 faces do cubo.'],
      [2600, 'De face a face passa um diâmetro: <b>d = aresta</b>.', a => por(a.u, { html: N('d = a', 'au-medio') })],
      [2800, 'Cubo dentro da esfera: a diagonal do cubo é o diâmetro: <b>a√3 = d</b>.', a => por(a.v, { html: N('a√3 = d', 'au-medio au-certo-txt') })]] },
    vazao: { montar: p => ({ a: barra(p, 'entra 25 L/min', 6, 26, 50, COR.azul), b: barra(p, 'sai 5 L/min', 6, 50, 10, COR.vermelho), t: texto(p, '', 50, 80, 'au-medio') }), passos: [
      [2200, 'Entram 25 L por minuto.'],
      [2400, 'Saem 5 L por minuto.'],
      [2800, 'Sobra <b>20 L/min</b>: tempo = volume ÷ 20.', a => por(a.t, { html: N('líquida = 20 L/min', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: 'Um cone tem volume 270 cm³. Corta-se, paralelo à base, o cone de 1/3 da altura a partir do vértice. O volume do tronco restante é:', a: ['260 cm³', '90 cm³', '180 cm³', '10 cm³'], c: 0, r: ['Cone pequeno: 270/27 = 10.', 'Tronco: <b>260 cm³</b>.'] },
    { t: 'Uma caixa de 40 cm × 40 cm × 40 cm recebe bolas de 20 cm de diâmetro. Cabem, enfileiradas em camadas:', a: ['8', '4', '6', '2'], c: 0, r: ['2 por aresta.', '2 · 2 · 2 = <b>8</b>.'] },
    { t: 'Um tanque de 1,2 m³ é enchido por uma bomba de 40 L/min. Tempo:', a: ['30 min', '3 min', '48 min', '300 min'], c: 0, r: ['1 200 ÷ 40.', '<b>30 min</b>.'] },
    { t: 'Maquete 1 : 20. Se a piscina da maquete tem 2 L, a real tem:', a: ['16 000 L', '40 L', '800 L', '160 L'], c: 0, r: ['2 · 20³ = 2 · 8 000.', '<b>16 000 L</b>.'] },
    { t: 'Um cilindro tem altura igual ao diâmetro, 10 cm. A esfera que cabe exatamente dentro tem raio:', a: ['5 cm', '10 cm', '2,5 cm', '5√2 cm'], c: 0, r: ['Diâmetro da esfera = 10.', '<b>5 cm</b>.'] }
  ];
  const enem = [
    { t: 'Um balde em forma de tronco de cone tem raios 10 cm (fundo) e 20 cm (boca) e altura 30 cm. Seu volume é (π ≈ 3):', a: ['21 000 cm³', '9 000 cm³', '36 000 cm³', '27 000 cm³', '7 000 cm³'], c: 0, r: ['V = πh(R² + Rr + r²)/3 = 3 · 30 · (400 + 200 + 100)/3.', '= 30 · 700 = <b>21 000 cm³</b> (21 L).'] },
    { t: 'Uma caixa-d’água de 5 000 L está cheia e abastece uma casa que consome 25 L por hora, enquanto uma boia repõe 15 L por hora. Em quanto tempo esvazia?', a: ['500 h', '200 h', '125 h', '333 h', '50 h'], c: 0, r: ['Saída líquida: 10 L/h.', '5 000 ÷ 10 = <b>500 h</b>.'] },
    { t: 'Um copo cilíndrico de diâmetro 6 cm e altura 10 cm recebe gelo esférico de diâmetro 6 cm. Quantas esferas, no máximo, cabem empilhadas?', a: ['1', '2', '3', '0', '10'], c: 0, r: ['Cada esfera ocupa 6 cm de altura.', 'Duas precisariam de 12 cm: cabe <b>1</b> inteira.'] }
  ];
  const dificil = [
    { t: 'Uma taça cônica de altura 12 cm está cheia até 9 cm a partir do vértice. Que fração da taça está ocupada?', a: ['27/64', '3/4', '9/16', '1/2', '81/256'], c: 0, r: ['k = 9/12 = 3/4.', 'k³ = <b>27/64</b> ≈ 42%.'] },
    { t: 'Um cubo está inscrito numa esfera de raio √3. O volume do cubo é:', a: ['8', '3√3', '27', '24', '6√3'], c: 0, r: ['Diagonal = diâmetro = 2√3 = a√3 → a = 2.', 'V = <b>8</b>.'] },
    { t: 'Um reservatório recebe 2 m³/h e perde 0,5 m³/h. Começando com 3 m³, quando chega a 12 m³?', a: ['6 h', '4,5 h', '4 h', '8 h', '24 h'], c: 0, r: ['Líquida: 1,5 m³/h. Falta 9 m³.', '9 ÷ 1,5 = <b>6 h</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2025 · Questão 171', 'Um confeiteiro passou a produzir tortas em formato de cilindro circular reto, com raio da base variando entre 12 cm e 16 cm e altura de 6 cm. Essas tortas deverão ser embaladas em caixas com formato de prisma reto de base quadrada, de modo que seja possível acomodar a torta em seu interior e ainda restar pelo menos 1 cm de distância entre a torta e as superfícies internas da caixa, lateral e superior. Ele dispõe, originalmente, de caixas no formato pretendido, cujas dimensões internas são 14 cm de comprimento do lado da base e 7 cm de altura, que não atendem às suas necessidades. Portanto, ele comprará novas caixas, com o mesmo formato das caixas originais, mas com comprimento do lado da base maior, que sejam adequadas para embalar todos os tipos de torta que produz.\n\nA aresta da base das novas caixas deve ser, no mínimo, quantos centímetros maior do que a das caixas originais?',
      ['4', '12', '16', '18', '20'], 4, ['A caixa precisa servir para a maior torta: raio 16 → diâmetro 32 cm.', 'Com 1 cm de folga de cada lado: 32 + 2 = 34 cm. (A altura 6 + 1 = 7 cm já serve.)', '34 − 14 = <b>20 cm</b> a mais. Resposta: E.'], 'Usar o raio no lugar do diâmetro, ou esquecer uma das folgas (33 cm, 19 a mais).'),
    cursoMM.real('ENEM 2020 · Questão 138', 'A caixa-d’água de um edifício terá a forma de um paralelepípedo retângulo reto com volume igual a 28 080 litros. Em uma maquete que representa o edifício, a caixa-d’água tem dimensões 2 cm × 3,51 cm × 4 cm.\n\nDado: 1 dm³ = 1 L\n\nA escala usada pelo arquiteto foi',
      ['1 : 10', '1 : 100', '1 : 1 000', '1 : 10 000', '1 : 100 000'], 1, ['Maquete: 2 · 3,51 · 4 = 28,08 cm³. Real: 28 080 L = 28 080 dm³ = 28 080 000 cm³.', 'Razão dos volumes: 28 080 000 ÷ 28,08 = 1 000 000 = 100³.', 'Escala linear: <b>1 : 100</b>. Resposta: B.'], 'Errar a conversão de litros para cm³, ou esquecer que a escala de volume é o cubo da escala linear.'),
    cursoMM.real('ENEM 2017 · Questão 180', 'Às 17 h 15 min começa uma forte chuva, que cai com intensidade constante. Uma piscina em forma de um paralelepípedo retângulo, que se encontrava inicialmente vazia, começa a acumular a água da chuva e, às 18 horas, o nível da água em seu interior alcança 20 cm de altura. Nesse instante, é aberto o registro que libera o escoamento da água por um ralo localizado no fundo dessa piscina, cuja vazão é constante. Às 18 h 40 min a chuva cessa e, nesse exato instante, o nível da água na piscina baixou para 15 cm.\n\nO instante em que a água dessa piscina terminar de escoar completamente está compreendido entre',
      ['19 h 30 min e 20 h 10 min.', '19 h 20 min e 19 h 30 min.', '19 h 10 min e 19 h 20 min.', '19 h e 19 h 10 min.', '18 h 40 min e 19 h.'], 3,
      ['Chuva: 20 cm em 45 min → 4/9 cm por minuto.', 'Das 18 h às 18 h 40 (40 min) o nível caiu 5 cm: chuva − ralo = −5/40 = −1/8 cm/min → ralo = 4/9 + 1/8 = 41/72 cm/min.', 'Sem chuva, 15 cm ÷ 41/72 ≈ 26,3 min → acaba por volta de 19 h 06. Resposta: D.'], 'Esquecer que a chuva continuava entrando enquanto o ralo estava aberto.')
  ];

  cursoMM.definir('capacidade', {
    rotulo: 'Matemática · Módulo 6 · Curso completo', titulo: 'Troncos, inscrição e capacidade', icone: '🥤',
    abre: 'Troncos de cone e pirâmide pela semelhança (k³), taças cheias pela metade, sólidos inscritos com folgas, vazão líquida e escala de maquetes pelo volume.',
    caps: [['c1', '🍸', 'Troncos e taças', 13], ['c2', '📦', 'Inscrição e folgas', 12], ['c3', '🚰', 'Vazão e maquetes', 14]],
    paginas, sims, filmes, basico, enem, dificil, reais,
    final: [basico[0], basico[3], enem[0], enem[1], dificil[0], dificil[1], reais[0], reais[2]],
    revisao: { centro: 'CAPACIDADE', mapa: [['Parte semelhante', 'volume × k³'], ['Tronco', 'grande − pequeno'], ['Taça pela metade', '1/8'], ['Esfera no cubo', 'd = aresta'], ['Vazão líquida', 'entra − sai'], ['Maquete', 'volume × k³']],
      resumo: [['Tronco de cone', 'πh(R² + Rr + r²)/3'], ['Cubo na esfera', 'a√3 = d'], ['Círculo no quadrado', 'lado ≥ diâmetro'], ['Folga de x', 'soma 2x'], ['Tempo', 'volume ÷ vazão'], ['Nível em parede reta', 'proporcional ao volume'], ['Escala 1 : k', 'volume 1 : k³']],
      armadilhas: ['Achar que metade da altura é metade do volume num cone.', 'Usar raio onde precisa do diâmetro.', 'Contar a folga de um lado só.', 'Ignorar a entrada enquanto há saída (e vice-versa).'] }
  });
})();
