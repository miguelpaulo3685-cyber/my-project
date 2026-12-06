// Curso de Áreas e volumes dos sólidos (Matemática · Módulo 6). Conteúdo próprio do M&M Estudos.
// Questões reais do ENEM: provas do INEP, resoluções nossas.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Prismas e cilindros: área da base × altura</h1>
      <p class="au-abre">Empilhe folhas iguais e você terá um prisma (ou um cilindro, se as folhas forem redondas). O volume é a área de uma folha vezes a altura da pilha. Caixas, piscinas e latas são isso.</p></header>
      <section class="cr-sim" aria-label="Piscina: volume e revestimento"><h3>Projete uma piscina de 90 m³: qual gasta menos azulejo?</h3>
        ${ctl('s1-p', 'Profundidade (m)', 1, 3, 2, 0.25)}${ctl('s1-l', 'Largura (m)', 2, 15, 5, 0.5)}
        <div class="cr-trio"><div><small>Comprimento (para 90 m³)</small><span class="cr-num" id="s1-c"></span></div><div><small>Área de fundo + paredes</small><span class="cr-num" id="s1-a"></span></div><div><small>Litros</small><span class="cr-num" id="s1-v"></span></div></div>
        <div class="au-recado" id="s1-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Volume = área da base × altura</h2>
        <div class="au-filme" data-filme="pilha" aria-label="Animação: folhas empilhadas formam um prisma"></div>
        <ul class="au-pegadinhas"><li><b>Paralelepípedo:</b> V = a · b · c. <b>Cubo:</b> V = a³.</li><li><b>Prisma qualquer:</b> V = A<sub>base</sub> · h (base triangular, hexagonal...).</li><li><b>Cilindro:</b> V = πr² · h.</li><li><b>Litros:</b> 1 dm³ = 1 L; 1 m³ = 1 000 L.</li></ul></section>
      <section class="au-bloco"><h2>Área da superfície</h2>
        <p>Planifique e some as faces. Paralelepípedo: 2(ab + ac + bc). Cilindro: 2 bases (2πr²) + lateral, um retângulo de largura 2πr e altura h: <b>A = 2πr² + 2πrh</b>. Piscina aberta: fundo + 4 paredes (sem tampa!).</p>
        <p><b>Raio × 2 no cilindro:</b> o volume fica 4 vezes maior (r²); altura × 2 só dobra.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> prisma e cilindro: V = A<sub>base</sub> · h. Área: planifique. Raio pesa ao quadrado.</p></section>
      ${P(perg('Uma caixa-d’água cúbica de 1,5 m de aresta comporta:', ['3 375 L', '2 250 L', '3,375 L', '1 500 L'], 0, '1,5³ = 3,375 m³ = 3 375 L.') + perg('Uma lata cilíndrica tem raio 3 cm e altura 10 cm. Volume (π ≈ 3,14):', ['282,6 cm³', '94,2 cm³', '188,4 cm³', '90 cm³'], 0, '3,14 · 9 · 10.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Pirâmides, cones e esferas</h1>
      <p class="au-abre">Uma pirâmide cabe exatamente 3 vezes no prisma de mesma base e altura. Por isso o volume dela tem aquele "÷ 3". E a esfera ocupa 2/3 do cilindro que a envolve.</p></header>
      <section class="cr-sim" aria-label="Cone e cilindro"><h3>Quantos cones cheios enchem o cilindro?</h3>
        ${ctl('s2-r', 'Raio (cm)', 2, 10, 5)}${ctl('s2-h', 'Altura (cm)', 3, 20, 12)}
        <div style="display:flex;gap:18px;justify-content:center;align-items:flex-end"><svg id="s2-cil" viewBox="0 0 60 80" style="width:110px"></svg><svg id="s2-cone" viewBox="0 0 60 80" style="width:110px"></svg></div>
        <p class="au-formula" id="s2-conta"></p></section>
      <section class="au-bloco"><h2>O fator 1/3</h2>
        <div class="au-filme" data-filme="terco" aria-label="Animação: três cones enchem um cilindro"></div>
        <ul class="au-pegadinhas"><li><b>Pirâmide:</b> V = A<sub>base</sub> · h / 3.</li><li><b>Cone:</b> V = πr² · h / 3.</li><li><b>Esfera:</b> V = 4πr³/3; área = 4πr² (quatro "círculos máximos").</li></ul>
        <p>Um copo cônico de raio 3 cm e altura 10 cm: 3 · 9 · 10/3 = 90 cm³ (π ≈ 3). Uma bola de raio 10 cm: 4 · 3 · 1 000/3 = 4 000 cm³ = 4 L.</p></section>
      <section class="au-bloco"><h2>Geratriz e altura do cone</h2>
        <p>No cone reto, altura h, raio r e geratriz g formam um triângulo retângulo: <b>g² = h² + r²</b>. Área lateral = πrg. Na pirâmide, use o apótema (altura da face) do mesmo jeito.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> pontudo (pirâmide, cone) = 1/3 do prisma/cilindro. Esfera: 4πr³/3.</p></section>
      ${P(perg('Um cone tem o mesmo raio e a mesma altura de um cilindro de 600 cm³. O volume do cone é:', ['200 cm³', '300 cm³', '600 cm³', '1 800 cm³'], 0, '1/3 de 600.') + perg('Dobrando o raio de uma esfera, o volume fica:', ['2 vezes maior', '4 vezes maior', '8 vezes maior', '6 vezes maior'], 2, 'V ∝ r³ → 2³ = 8.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Comparar sólidos e escolher o melhor</h1>
      <p class="au-abre">Qual caixa-d’água guarda mais? Qual embalagem gasta menos material? O ENEM compara modelos alterando raio, altura e base. Quem entende como cada medida pesa no volume decide sem calcular tudo.</p></header>
      <section class="cr-sim" aria-label="Comparar cilindros"><h3>Mexa no raio e na altura em relação ao modelo original</h3>
        ${ctl('s3-r', 'Raio × ', 0.5, 2, 1, 0.5)}${ctl('s3-h', 'Altura × ', 0.5, 2, 1, 0.5)}
        <div class="cr-trio"><div><small>Volume ×</small><span class="cr-num" id="s3-v"></span></div><div><small>Área lateral ×</small><span class="cr-num" id="s3-l"></span></div><div><small>Veredito</small><span class="cr-num" id="s3-x" style="font-size:.9rem"></span></div></div></section>
      <section class="au-bloco"><h2>Quanto cada medida pesa</h2>
        <div class="au-filme" data-filme="pesos" aria-label="Animação: raio pesa ao quadrado no volume"></div>
        <p>No cilindro, V = πr²h. Dobrar a altura → V × 2. Dobrar o raio → V × 4. Dobrar a <b>área da base</b> → V × 2 (a área já é o r²). Metade da altura e dobro do raio → V × 4 / 2 = × 2.</p>
        <p><b>Lata de mesmo volume com menos material:</b> o cilindro mais econômico tem altura igual ao diâmetro. Latas muito altas e finas ou muito largas e baixas gastam mais.</p></section>
      <section class="au-bloco"><h2>Sólidos semelhantes</h2>
        <p>Ampliar todas as medidas k vezes: áreas × k², volume × k³. Uma maquete na escala 1 : 100 tem volume 1 000 000 de vezes menor que o real.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> escreva o novo volume como fator do antigo: (fator do raio)² × (fator da altura).</p></section>
      ${P(perg('Um cilindro tem o raio reduzido à metade e a altura multiplicada por 4. O volume:', ['fica igual', 'dobra', 'cai à metade', 'quadruplica'], 0, '(1/2)² × 4 = 1.') + perg('Uma caixa cúbica tem a aresta triplicada. A capacidade fica multiplicada por:', ['3', '9', '27', '6'], 2, '3³.'))}`
  };

  const sims = {
    c1(raiz) {
      const p = $(raiz, 's1-p'), l = $(raiz, 's1-l');
      const des = () => {
        const Pp = +p.value, L = +l.value, C = 90 / (Pp * L); $(raiz, 's1-p-o').textContent = br(Pp, 2); $(raiz, 's1-l-o').textContent = br(L, 1);
        const A = L * C + 2 * Pp * (L + C);
        $(raiz, 's1-c').textContent = br(C, 2) + ' m'; $(raiz, 's1-a').textContent = br(A, 1) + ' m²'; $(raiz, 's1-v').textContent = '90 000 L';
        $(raiz, 's1-recado').textContent = `Fundo ${br(L, 1)} × ${br(C, 2)} = ${br(L * C, 1)} m² + paredes 2 · ${br(Pp, 2)} · (${br(L, 1)} + ${br(C, 2)}) = ${br(2 * Pp * (L + C), 1)} m². Mesmo volume, áreas diferentes: tente achar a menor.`;
      };
      p.addEventListener('input', des); l.addEventListener('input', des); des();
    },
    c2(raiz) {
      const r = $(raiz, 's2-r'), h = $(raiz, 's2-h');
      const des = () => {
        const R = +r.value, H = +h.value; $(raiz, 's2-r-o').textContent = R; $(raiz, 's2-h-o').textContent = H;
        const e = Math.min(2.6, 70 / H), w = R * e, hh = H * e, base = 76;
        $(raiz, 's2-cil').innerHTML = `<rect x="${30 - w}" y="${base - hh}" width="${2 * w}" height="${hh}" fill="${COR.azul}" opacity=".35" stroke="${COR.azul}"/><ellipse cx="30" cy="${base - hh}" rx="${w}" ry="${w / 4}" fill="${COR.azul}" opacity=".5"/>`;
        $(raiz, 's2-cone').innerHTML = `<polygon points="${30 - w},${base} ${30 + w},${base} 30,${base - hh}" fill="${COR.amarelo}" opacity=".45" stroke="${COR.amarelo}"/><ellipse cx="30" cy="${base}" rx="${w}" ry="${w / 4}" fill="${COR.amarelo}" opacity=".5"/>`;
        const vc = Math.PI * R * R * H;
        $(raiz, 's2-conta').textContent = `Cilindro: π · ${R}² · ${H} ≈ ${br(vc, 1)} cm³. Cone: ÷ 3 ≈ ${br(vc / 3, 1)} cm³. São precisos 3 cones.`;
      };
      r.addEventListener('input', des); h.addEventListener('input', des); des();
    },
    c3(raiz) {
      const r = $(raiz, 's3-r'), h = $(raiz, 's3-h');
      const des = () => {
        const R = +r.value, H = +h.value; $(raiz, 's3-r-o').textContent = br(R, 1); $(raiz, 's3-h-o').textContent = br(H, 1);
        const v = R * R * H, l = R * H;
        $(raiz, 's3-v').textContent = `${br(R, 1)}² × ${br(H, 1)} = ${br(v, 2)}`; $(raiz, 's3-l').textContent = br(l, 2);
        $(raiz, 's3-x').textContent = v > 1 ? 'guarda mais' : v < 1 ? 'guarda menos' : 'mesmo volume';
      };
      r.addEventListener('input', des); h.addEventListener('input', des); des();
    }
  };

  const filmes = {
    pilha: { montar: p => ({ a: barra(p, 'base', 20, 80, 50, COR.azul, 10), t: texto(p, '', 50, 30, 'au-medio'), u: texto(p, '', 50, 56, 'au-pequeno') }), passos: [
      [2200, 'Uma folha com área A.'],
      [2400, 'Empilhe folhas iguais até a altura h.', a => { a.a.style.height = '60px'; a.a.style.lineHeight = '60px'; a.a.textContent = 'A × h'; }],
      [2800, 'Volume = <b>área da base × altura</b>. Vale para qualquer prisma e para o cilindro.', a => por(a.t, { html: N('V = A · h', 'au-medio au-certo-txt') })]] },
    terco: { montar: p => ({ a: barra(p, '', 6, 30, 0, COR.amarelo), b: barra(p, '', 34, 30, 0, COR.amarelo), c: barra(p, '', 62, 30, 0, COR.amarelo), t: texto(p, '', 50, 70, 'au-medio') }), passos: [
      [2200, 'Um cone com mesma base e altura de um cilindro.'],
      [2400, 'Despeje no cilindro: enche 1/3.', a => largura(a.a, 26, '1/3')],
      [2400, 'Mais um: 2/3.', a => largura(a.b, 26, '2/3')],
      [2800, 'Três cones enchem o cilindro: <b>V = πr²h/3</b>.', a => { largura(a.c, 26, '3/3'); por(a.t, { html: N('cone = cilindro ÷ 3', 'au-medio au-certo-txt') }); }]] },
    pesos: { montar: p => ({ a: barra(p, 'original', 6, 22, 20, COR.azul), b: barra(p, '', 6, 46, 0, COR.verde), c: barra(p, '', 6, 70, 0, COR.amarelo) }), passos: [
      [2200, 'Volume original de um cilindro.'],
      [2400, 'Dobrar a altura: volume <b>× 2</b>.', a => largura(a.b, 40, 'altura × 2 → V × 2')],
      [2800, 'Dobrar o raio: volume <b>× 4</b> (o raio está ao quadrado).', a => largura(a.c, 80, 'raio × 2 → V × 4')]] }
  };

  const basico = [
    { t: 'Volume de um paralelepípedo 2 m × 3 m × 4 m:', a: ['24 m³', '9 m³', '52 m³', '12 m³'], c: 0, r: ['2 · 3 · 4.', '<b>24 m³</b>.'] },
    { t: 'Quantos litros cabem em 2,5 m³?', a: ['2 500', '250', '25 000', '25'], c: 0, r: ['× 1 000.', '<b>2 500 L</b>.'] },
    { t: 'Volume de uma pirâmide de base quadrada de lado 6 e altura 10:', a: ['120', '360', '60', '180'], c: 0, r: ['36 · 10/3.', '<b>120</b>.'] },
    { t: 'Volume de uma esfera de raio 3 (π ≈ 3,14):', a: ['113,04', '36', '28,26', '84,78'], c: 0, r: ['4 · 3,14 · 27/3.', '<b>113,04</b>.'] },
    { t: 'Área total de um cubo de aresta 5:', a: ['150', '125', '100', '25'], c: 0, r: ['6 faces de 25.', '<b>150</b>.'] },
    { t: 'Cone de raio 6 e altura 8: a geratriz mede:', a: ['10', '14', '√28', '48'], c: 0, r: ['36 + 64 = 100.', '<b>10</b>.'] }
  ];
  const enem = [
    { t: 'Um reservatório cilíndrico tem diâmetro 4 m e altura 3 m. Sua capacidade é (π ≈ 3):', a: ['36 000 L', '144 000 L', '12 000 L', '36 L', '48 000 L'], c: 0, r: ['Raio 2: 3 · 4 · 3 = 36 m³.', '= <b>36 000 L</b>.'], armadilha: 'Usar o diâmetro como raio (144 000 L).' },
    { t: 'Uma casquinha de sorvete é um cone de raio 3 cm e altura 12 cm, totalmente cheia, com meia bola de sorvete de raio 3 cm em cima. O volume total de sorvete é (π ≈ 3):', a: ['162 cm³', '108 cm³', '216 cm³', '54 cm³', '324 cm³'], c: 0, r: ['Cone: 3 · 9 · 12/3 = 108. Meia esfera: (4 · 3 · 27/3)/2 = 54.', 'Total: <b>162 cm³</b>.'] },
    { t: 'Um aquário de 50 cm × 30 cm × 40 cm tem água até 30 cm. Coloca-se uma pedra e o nível sobe para 32 cm. O volume da pedra é:', a: ['3 L', '30 L', '1,5 L', '45 L', '6 L'], c: 0, r: ['Água deslocada: 50 · 30 · 2 = 3 000 cm³.', '= <b>3 L</b>.'] },
    { t: 'Uma fábrica troca a embalagem cilíndrica (raio 4 cm, altura 10 cm) por outra com raio 5 cm e mesmo volume. A nova altura é:', a: ['6,4 cm', '8 cm', '12,5 cm', '5 cm', '7,2 cm'], c: 0, r: ['16 · 10 = 25 · h.', 'h = <b>6,4 cm</b>.'] }
  ];
  const dificil = [
    { t: 'Uma esfera está inscrita num cilindro (toca a lateral e as duas bases). A razão volume da esfera / volume do cilindro é:', a: ['2/3', '1/3', '3/4', '1/2', 'π/4'], c: 0, r: ['Cilindro: πr² · 2r = 2πr³. Esfera: 4πr³/3.', 'Razão: (4/3)/2 = <b>2/3</b>.'] },
    { t: 'Um cubo tem diagonal de face 6√2 cm. Seu volume é:', a: ['216 cm³', '432 cm³', '72√2 cm³', '36 cm³', '648 cm³'], c: 0, r: ['Aresta 6.', '6³ = <b>216 cm³</b>.'] },
    { t: 'Derrete-se uma esfera de raio 6 cm e com o material fazem-se esferinhas de raio 2 cm. Quantas?', a: ['27', '3', '9', '54', '18'], c: 0, r: ['Raio ÷ 3 → volume ÷ 27.', '<b>27 esferinhas</b>.'] },
    { t: 'Uma pirâmide de altura 12 é cortada por um plano paralelo à base, a 6 do vértice. A pirâmide pequena tem que fração do volume da grande?', a: ['1/8', '1/2', '1/4', '1/6', '1/3'], c: 0, r: ['Semelhantes com k = 1/2.', 'Volume × k³ = <b>1/8</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2022 · Questão 172', 'Um casal planeja construir em sua chácara uma piscina com o formato de um paralelepípedo reto retângulo com capacidade para 90 000 L de água. O casal contratou uma empresa de construções que apresentou cinco projetos com diferentes combinações nas dimensões internas de profundidade, largura e comprimento. A piscina a ser construída terá revestimento interno em suas paredes e fundo com uma mesma cerâmica, e o casal irá escolher o projeto que exija a menor área de revestimento.\n\nAs dimensões internas de profundidade, largura e comprimento, respectivamente, para cada um dos projetos, são:\n\n• projeto I: 1,8 m, 2,0 m e 25,0 m;\n• projeto II: 2,0 m, 5,0 m e 9,0 m;\n• projeto III: 1,0 m, 6,0 m e 15,0 m;\n• projeto IV: 1,5 m, 15,0 m e 4,0 m;\n• projeto V: 2,5 m, 3,0 m e 12,0 m.\n\nO projeto que o casal deverá escolher será o',
      ['I.', 'II.', 'III.', 'IV.', 'V.'], 1,
      ['Área = fundo (largura × comprimento) + paredes 2 · profundidade · (largura + comprimento).', 'I: 50 + 97,2 = 147,2. II: 45 + 56 = 101. III: 90 + 42 = 132. IV: 60 + 57 = 117. V: 36 + 75 = 111 (m²).', 'Menor: <b>projeto II</b>. Resposta: B.'], 'Somar a tampa (a piscina é aberta) ou comparar só o fundo.'),
    cursoMM.real('ENEM 2022 · Questão 169', 'Uma loja comercializa cinco modelos de caixas-d’água (I, II, III, IV e V), todos em formato de cilindro reto de base circular. Os modelos II, III, IV e V têm as especificações de suas dimensões dadas em relação às dimensões do modelo I, cuja profundidade é P e área da base é Ab, como segue:\n\n• modelo II: o dobro da profundidade e a metade da área da base do modelo I;\n• modelo III: o dobro da profundidade e a metade do raio da base do modelo I;\n• modelo IV: a metade da profundidade e o dobro da área da base do modelo I;\n• modelo V: a metade da profundidade e o dobro do raio da base do modelo I.\n\nUma pessoa pretende comprar nessa loja o modelo de caixa-d’água que ofereça a maior capacidade volumétrica.\n\nO modelo escolhido deve ser o',
      ['I.', 'II.', 'III.', 'IV.', 'V.'], 4,
      ['Volume = área da base × profundidade. I: V.', 'II: 2 · 1/2 = V. III: 2 · (1/2)² = V/2. IV: 1/2 · 2 = V. V: 1/2 · 2² = 2V.', 'Maior: <b>modelo V</b>. Resposta: E.'], 'Tratar "dobro do raio" como "dobro da área da base".')
  ];

  cursoMM.definir('solidos', {
    rotulo: 'Matemática · Módulo 6 · Curso completo', titulo: 'Áreas e volumes dos sólidos', icone: '📦',
    abre: 'Prismas e cilindros (base × altura), planificação e área, pirâmides, cones e esferas, litros e m³, e como raio e altura pesam na comparação de embalagens.',
    caps: [['c1', '📦', 'Prismas e cilindros', 14], ['c2', '🍦', 'Pirâmides, cones e esferas', 14], ['c3', '⚖️', 'Comparar sólidos', 13]],
    paginas, sims, filmes, basico, enem, dificil, reais,
    final: [basico[2], basico[3], enem[0], enem[1], enem[2], dificil[0], reais[0], reais[1]],
    revisao: { centro: 'SÓLIDOS', mapa: [['Prisma/cilindro', 'A_base · h'], ['Pirâmide/cone', 'A_base · h / 3'], ['Esfera', '4πr³/3'], ['1 m³', '1 000 L'], ['Raio × k', 'V × k²'], ['Semelhantes', 'V × k³']],
      resumo: [['Cilindro', 'πr²h'], ['Área do cilindro', '2πr² + 2πrh'], ['Área da esfera', '4πr²'], ['Geratriz', 'g² = h² + r²'], ['Piscina', 'fundo + paredes'], ['Objeto submerso', 'volume = água deslocada'], ['Esfera no cilindro', '2/3']],
      armadilhas: ['Usar diâmetro no lugar do raio.', 'Esquecer o ÷ 3 no cone e na pirâmide.', 'Incluir tampa numa piscina aberta.', 'Confundir dobrar o raio com dobrar a área da base.'] }
  });
})();
