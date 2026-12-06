// Curso de Gráficos e tabelas (Matemática · Módulo 4). Conteúdo próprio do M&M Estudos.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const dados = [['Jan', 120], ['Fev', 135], ['Mar', 128], ['Abr', 160], ['Mai', 158], ['Jun', 190]];

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Cada gráfico tem uma pergunta</h1>
      <p class="au-abre">Barras comparam, linhas mostram evolução, setores mostram partes de um todo. Saber o que cada um responde é metade da leitura.</p></header>
      <section class="cr-sim" aria-label="Mesmo dado, três gráficos"><h3>Os mesmos dados em três formatos</h3>
        <div class="au-controle"><label for="g1-t">Tipo</label><select id="g1-t"><option value="b">Barras</option><option value="l">Linha</option><option value="s">Setores</option></select></div>
        <svg id="g1-svg" viewBox="0 0 220 120" style="width:100%;max-width:440px;display:block;margin:auto"></svg>
        <div class="au-recado" id="g1-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Qual usar para quê</h2>
        <div class="au-filme" data-filme="tipos" aria-label="Animação: barras, linha e setores"></div>
        <ul class="au-pegadinhas"><li><b>Barras (colunas):</b> comparar categorias (vendas por loja, votos por candidato).</li><li><b>Linha:</b> evolução no tempo, tendência (temperatura por hora, inflação por mês).</li><li><b>Setores (pizza):</b> partes de um total que somam 100%. Ângulo do setor = porcentagem × 360°.</li><li><b>Histograma:</b> barras coladas para faixas de valores (idades de 10 a 20, de 20 a 30...).</li><li><b>Pictograma / infográfico:</b> ícones; confira quanto vale cada ícone.</li></ul></section>
      <section class="au-bloco"><h2>Setores: porcentagem e ângulo</h2>
        <p>Se 25% preferem praia, o setor tem 0,25 × 360° = <b>90°</b>. Ao contrário: um setor de 72° é 72/360 = 20%. Com o total de pessoas, a quantidade sai direto: 20% de 500 = 100.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> barras comparam, linhas contam a história no tempo, setores dividem um todo (360° = 100%).</p></section>
      ${P(perg('Para mostrar a variação mensal da inflação ao longo de dois anos, o mais adequado é:', ['gráfico de setores', 'gráfico de linha', 'pictograma', 'tabela de dupla entrada'], 1, 'Evolução no tempo → linha.') + perg('Num gráfico de setores, uma fatia de 54° representa:', ['54%', '15%', '5,4%', '30%'], 1, '54/360 = 0,15.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Ler, calcular e comparar</h1>
      <p class="au-abre">O ENEM quase nunca pergunta só "quanto vale a barra". Ele pede variação, porcentagem, o maior aumento, a soma de categorias. Leitura + conta.</p></header>
      <section class="cr-sim" aria-label="Variação entre meses"><h3>Escolha dois meses e calcule a variação</h3>
        ${ctl('g2-a', 'De', 0, 5, 0)}${ctl('g2-b', 'Para', 0, 5, 3)}
        <svg id="g2-svg" viewBox="0 0 220 120" style="width:100%;max-width:440px;display:block;margin:auto"></svg>
        <div class="cr-trio"><div><small>Variação absoluta</small><span class="cr-num" id="g2-abs"></span></div><div><small>Variação percentual</small><span class="cr-num" id="g2-pct"></span></div><div><small>Maior aumento mensal</small><span class="cr-num" id="g2-max" style="font-size:.95rem"></span></div></div></section>
      <section class="au-bloco"><h2>Variação absoluta × percentual</h2>
        <div class="au-filme" data-filme="variacao" aria-label="Animação: de 120 para 160"></div>
        <p>De 120 para 160: variação absoluta = <b>+40</b>; percentual = 40/120 ≈ <b>+33,3%</b>. Sempre divida pelo valor <b>inicial</b>. Uma queda de 160 para 120 é −40, mas −25% (40/160).</p></section>
      <section class="au-bloco"><h2>Tabelas de dupla entrada</h2>
        <p>Linhas e colunas cruzadas (sexo × faixa etária, cidade × ano). Cuidado com <b>totais</b> e com a pergunta: "entre os homens, qual a porcentagem de jovens" usa o total de homens, não o total geral.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> variação percentual = (final − inicial)/inicial. Leia bem qual é o todo da porcentagem.</p></section>
      ${P(perg('Um produto passou de R$ 80 para R$ 100. A variação percentual foi:', ['20%', '25%', '80%', '125%'], 1, '20/80 = 0,25.') + perg('Numa turma, 12 de 20 meninas e 6 de 15 meninos usam óculos. Entre os meninos, a porcentagem que usa óculos é:', ['40%', '17%', '50%', '6%'], 0, '6/15 = 0,4.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Gráficos que enganam</h1>
      <p class="au-abre">Um eixo que começa no 90 transforma uma diferença de 2% num abismo. O ENEM pede para você perceber: leia os números, não o tamanho do desenho.</p></header>
      <section class="cr-sim" aria-label="Eixo truncado"><h3>Mova o início do eixo e veja a diferença "crescer"</h3>
        ${ctl('g3-z', 'O eixo começa em', 0, 95, 0)}
        <svg id="g3-svg" viewBox="0 0 220 120" style="width:100%;max-width:440px;display:block;margin:auto"></svg>
        <div class="au-recado" id="g3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Os truques mais comuns</h2>
        <div class="au-filme" data-filme="engano" aria-label="Animação: 96 contra 98 parece o dobro"></div>
        <ul class="au-pegadinhas"><li><b>Eixo truncado:</b> não começa no zero e exagera diferenças.</li><li><b>Figuras 2D para 1 dado:</b> dobrar o lado de um ícone quadruplica a área.</li><li><b>Escalas diferentes</b> em dois gráficos lado a lado.</li><li><b>Acumulado × mensal:</b> um gráfico acumulado sempre sobe.</li><li><b>Porcentagem sem o total:</b> 50% de aumento sobre 2 casos são só 3 casos.</li></ul></section>
      <section class="au-bloco"><h2>Como se proteger</h2>
        <ol class="au-passos"><li>Leia o título, a fonte e as unidades.</li><li>Veja onde o eixo começa.</li><li>Calcule com os números, não com a altura das barras.</li><li>Pergunte: porcentagem de quê?</li></ol>
        <p class="cr-ideia"><b>Ideia-chave:</b> o desenho pode mentir, os números não. Eixo y fora do zero exagera.</p></section>
      ${P(perg('Num gráfico com eixo de 95 a 100, a barra A (96) parece 3 vezes menor que a B (98). Na verdade, B é maior que A em cerca de:', ['200%', '2%', '3 vezes', '50%'], 1, '(98 − 96)/96 ≈ 2%.') + perg('Um ícone de casa teve o lado dobrado para representar o dobro de vendas. A área do ícone ficou:', ['2 vezes maior', '4 vezes maior', 'igual', '8 vezes maior'], 1, 'Área cresce com o quadrado do lado.'))}`
  };

  const barrasSvg = (vals, sel = [], zero = 0, max = 200) => {
    const W = 220, H = 100, bw = W / vals.length;
    return `<line x1="0" y1="${H}" x2="${W}" y2="${H}" stroke="currentColor" stroke-width=".6" opacity=".5"/>` + vals.map(([n, v], i) => {
      const h = Math.max(0, (v - zero) / (max - zero)) * H;
      return `<rect x="${i * bw + 4}" y="${H - h}" width="${bw - 8}" height="${h}" rx="2" fill="${sel.includes(i) ? COR.verde : COR.azul}"/><text x="${i * bw + bw / 2}" y="${H + 9}" font-size="7" text-anchor="middle" fill="currentColor">${n}</text><text x="${i * bw + bw / 2}" y="${H - h - 2}" font-size="6.5" text-anchor="middle" fill="currentColor">${v}</text>`;
    }).join('');
  };

  const sims = {
    c1(raiz) {
      const t = $(raiz, 'g1-t');
      const des = () => {
        const T = t.value, svg = $(raiz, 'g1-svg');
        if (T === 'b') { svg.innerHTML = barrasSvg(dados); $(raiz, 'g1-recado').textContent = 'Barras: ótimo para comparar meses entre si. Junho foi o maior.'; }
        else if (T === 'l') { const pts = dados.map(([, v], i) => `${i * 40 + 18},${100 - v / 2}`).join(' '); svg.innerHTML = `<line x1="0" y1="100" x2="220" y2="100" stroke="currentColor" stroke-width=".6" opacity=".5"/><polyline points="${pts}" fill="none" stroke="${COR.azul}" stroke-width="2"/>` + dados.map(([n, v], i) => `<circle cx="${i * 40 + 18}" cy="${100 - v / 2}" r="2.5" fill="${COR.azul}"/><text x="${i * 40 + 18}" y="110" font-size="7" text-anchor="middle" fill="currentColor">${n}</text>`).join(''); $(raiz, 'g1-recado').textContent = 'Linha: mostra a tendência de alta, com quedas em março e maio.'; }
        else {
          const tot = dados.reduce((s, [, v]) => s + v, 0); let ang = -Math.PI / 2; const cores = [COR.azul, COR.verde, COR.amarelo, COR.vermelho, COR.roxo, COR.cinza];
          svg.innerHTML = dados.map(([n, v], i) => { const a = 2 * Math.PI * v / tot, x1 = 110 + 50 * Math.cos(ang), y1 = 60 + 50 * Math.sin(ang); ang += a; const x2 = 110 + 50 * Math.cos(ang), y2 = 60 + 50 * Math.sin(ang), mx = 110 + 62 * Math.cos(ang - a / 2), my = 60 + 62 * Math.sin(ang - a / 2); return `<path d="M110,60 L${x1},${y1} A50,50 0 ${a > Math.PI ? 1 : 0} 1 ${x2},${y2} Z" fill="${cores[i]}"/><text x="${mx}" y="${my}" font-size="6.5" text-anchor="middle" fill="currentColor">${n} ${br(100 * v / tot, 0)}%</text>`; }).join('');
          $(raiz, 'g1-recado').textContent = `Setores: cada mês como parte do total (${tot}). Bom para "que fração", ruim para ver a evolução.`;
        }
      };
      t.addEventListener('input', des); des();
    },
    c2(raiz) {
      const a = $(raiz, 'g2-a'), b = $(raiz, 'g2-b');
      const des = () => {
        const A = +a.value, B = +b.value; $(raiz, 'g2-a-o').textContent = dados[A][0]; $(raiz, 'g2-b-o').textContent = dados[B][0];
        $(raiz, 'g2-svg').innerHTML = barrasSvg(dados, [A, B]);
        const va = dados[A][1], vb = dados[B][1], d = vb - va;
        $(raiz, 'g2-abs').textContent = (d > 0 ? '+' : d < 0 ? '−' : '') + Math.abs(d);
        $(raiz, 'g2-pct').textContent = (d > 0 ? '+' : d < 0 ? '−' : '') + br(Math.abs(100 * d / va), 1) + '%';
        let mi = 1; for (let i = 2; i < dados.length; i++) if (dados[i][1] - dados[i - 1][1] > dados[mi][1] - dados[mi - 1][1]) mi = i;
        $(raiz, 'g2-max').textContent = `${dados[mi - 1][0]}→${dados[mi][0]} (+${dados[mi][1] - dados[mi - 1][1]})`;
      };
      a.addEventListener('input', des); b.addEventListener('input', des); des();
    },
    c3(raiz) {
      const z = $(raiz, 'g3-z');
      const des = () => {
        const Z = +z.value; $(raiz, 'g3-z-o').textContent = Z;
        const v = [['Marca A', 96], ['Marca B', 98]];
        $(raiz, 'g3-svg').innerHTML = barrasSvg(v, [1], Z, 100);
        const ha = (96 - Z) / (100 - Z), hb = (98 - Z) / (100 - Z);
        $(raiz, 'g3-recado').textContent = `A barra B parece ${br(hb / ha, 1)} vezes a A, mas 98 é só ${br(100 * 2 / 96, 1)}% maior que 96.` + (Z ? ' O eixo não começa no zero!' : ' Com o eixo no zero, a diferença aparece do tamanho real.');
      };
      z.addEventListener('input', des); des();
    }
  };

  const filmes = {
    tipos: { montar: p => ({ a: barra(p, 'barras: comparar', 6, 22, 0, COR.azul), b: barra(p, 'linha: evolução', 6, 48, 0, COR.verde), c: barra(p, 'setores: partes do todo', 6, 74, 0, COR.amarelo) }), passos: [
      [2400, 'Barras: <b>comparar</b> categorias.', a => largura(a.a, 70, 'barras: comparar')],
      [2400, 'Linha: <b>evolução</b> no tempo.', a => largura(a.b, 70, 'linha: evolução')],
      [2600, 'Setores: <b>partes de um todo</b> (somam 100%).', a => largura(a.c, 70, 'setores: partes do todo')]] },
    variacao: { montar: p => ({ a: barra(p, '120', 6, 30, 48, COR.azul), b: barra(p, '', 6, 56, 0, COR.verde), t: texto(p, '', 50, 86, 'au-medio') }), passos: [
      [2200, 'Janeiro: 120.'],
      [2400, 'Abril: 160.', a => largura(a.b, 64, '160')],
      [2600, 'Aumentou 40. Em relação a quê? Ao inicial: 40/120.', a => por(a.t, { html: N('40/120', 'au-medio') })],
      [2800, '≈ <b>+33,3%</b>.', a => por(a.t, { html: N('+33,3%', 'au-medio au-certo-txt') })]] },
    engano: { montar: p => ({ a: barra(p, '96', 6, 34, 20, COR.azul), b: barra(p, '98', 6, 60, 60, COR.verde), t: texto(p, 'eixo de 95 a 100', 50, 86, 'au-pequeno') }), passos: [
      [2400, 'Com o eixo começando em 95, a barra de 98 parece o <b>triplo</b> da de 96.'],
      [2600, 'Com o eixo no zero, ficam quase iguais.', a => { largura(a.a, 77, '96'); largura(a.b, 78, '98'); por(a.t, { html: 'eixo de 0 a 100' }); }],
      [2800, 'A diferença real: cerca de <b>2%</b>.', a => por(a.t, { html: N('≈ 2%', 'au-medio au-certo-txt') })]] }
  };

  const basico = [
    { t: 'Num gráfico de setores, 40% correspondem a um ângulo de:', a: ['40°', '144°', '90°', '160°'], c: 1, r: ['0,4 × 360.', '<b>144°</b>.'] },
    { t: 'As vendas foram 50, 80 e 70 em três meses. A maior variação percentual entre meses seguidos foi:', a: ['+60%', '+30%', '−12,5%', '+40%'], c: 0, r: ['50 → 80: +30/50 = +60%. 80 → 70: −12,5%.', '<b>+60%</b>.'] },
    { t: 'Um gráfico mostra o número acumulado de casos. Ele pode diminuir?', a: ['não, acumulado nunca diminui', 'sim, quando os casos caem', 'só no fim do ano', 'depende do eixo'], c: 0, r: ['Acumulado soma sempre.', 'No máximo fica <b>estável</b>.'] },
    { t: 'De 250 para 200, a variação percentual é:', a: ['−20%', '−25%', '−50%', '+20%'], c: 0, r: ['−50/250.', '<b>−20%</b>.'] },
    { t: 'Numa pesquisa com 400 pessoas, o setor "não sabe" tem 18°. Quantas pessoas?', a: ['20', '18', '72', '40'], c: 0, r: ['18/360 = 5%.', '5% de 400 = <b>20</b>.'] },
    { t: 'Para comparar a população de cinco cidades num ano, o melhor gráfico é:', a: ['barras', 'linha', 'setores', 'histograma'], c: 0, r: ['Comparar categorias.', '<b>Barras</b>.'] }
  ];
  const enem = [
    { t: 'Uma tabela mostra os gastos de uma família: moradia R$ 1 200, alimentação R$ 900, transporte R$ 450, lazer R$ 450. Num gráfico de setores, o ângulo de alimentação é:', a: ['108°', '90°', '30°', '120°', '54°'], c: 0, r: ['Total: 3 000. Alimentação: 900/3 000 = 30%.', '0,3 × 360 = <b>108°</b>.'] },
    { t: 'O número de turistas de uma cidade foi 40 mil em 2022 e 46 mil em 2023. Mantida a mesma variação percentual, em 2024 serão:', a: ['52,9 mil', '52 mil', '50 mil', '55,2 mil', '49 mil'], c: 0, r: ['Variação: 6/40 = 15%.', '46 × 1,15 = <b>52,9 mil</b>.'], armadilha: 'Somar 6 mil de novo (52 mil): isso mantém a variação absoluta, não a percentual.' },
    { t: 'Numa escola, 60% dos 500 alunos são do turno da manhã. Dos da manhã, 30% fazem esporte; dos da tarde, 50%. Quantos alunos fazem esporte?', a: ['190', '200', '400', '150', '250'], c: 0, r: ['Manhã: 300 × 0,3 = 90. Tarde: 200 × 0,5 = 100.', 'Total: <b>190</b>.'] },
    { t: 'Um gráfico de linha mostra a temperatura de 6 h a 18 h: 15, 18, 24, 29, 27, 22, 19 °C (de 2 em 2 horas). Em que intervalo de 2 h a temperatura mais subiu?', a: ['de 8 h a 10 h', 'de 10 h a 12 h', 'de 6 h a 8 h', 'de 12 h a 14 h', 'de 14 h a 16 h'], c: 0, r: ['Variações: +3, +6, +5, −2, −5, −3.', 'Maior: +6, <b>de 8 h a 10 h</b>. O pico (29 °C, às 12 h) não é o maior aumento.'] },
    { t: 'Um anúncio diz que as vendas "explodiram" e mostra barras de 1 020 e 1 080, com eixo começando em 1 000. O aumento real foi de cerca de:', a: ['6%', '300%', '60%', '3 vezes', '0,6%'], c: 0, r: ['60/1 020 ≈ 0,059.', '≈ <b>6%</b>. O gráfico exagerou porque o eixo começa em 1 000.'] }
  ];
  const dificil = [
    { t: 'Uma empresa tinha 40% de mulheres entre 200 funcionários. Contratou 50 pessoas, todas mulheres. A nova porcentagem de mulheres é:', a: ['52%', '50%', '65%', '45%', '60%'], c: 0, r: ['Mulheres: 80 + 50 = 130. Total: 250.', '130/250 = <b>52%</b>.'] },
    { t: 'Um gráfico de setores tem três fatias: A com 150°, B com 90° e C com o resto. Se C representa 360 pessoas, o total é:', a: ['1 080', '720', '360', '1 440', '900'], c: 0, r: ['C = 360 − 240 = 120° = 1/3.', '1/3 = 360 → total <b>1 080</b>.'] },
    { t: 'O preço de um produto subiu 20% num mês e caiu 20% no seguinte. Em relação ao início:', a: ['caiu 4%', 'ficou igual', 'subiu 4%', 'caiu 20%', 'subiu 40%'], c: 0, r: ['1,2 × 0,8 = 0,96.', '<b>Caiu 4%</b>.'] },
    { t: 'Em 2020, 30% dos 600 inscritos eram de fora da cidade; em 2021, 25% dos 840 inscritos. O número de inscritos de fora:', a: ['aumentou 30 pessoas', 'diminuiu 5%', 'diminuiu 30 pessoas', 'ficou igual', 'aumentou 5%'], c: 0, r: ['2020: 180. 2021: 210.', 'A porcentagem caiu, mas o número <b>aumentou 30 pessoas</b>.'] }
  ];

  cursoMM.definir('graficos', {
    rotulo: 'Matemática · Módulo 4 · Curso completo', titulo: 'Gráficos e tabelas', icone: '📊',
    abre: 'Que pergunta cada gráfico responde, setores e ângulos, variação absoluta e percentual, tabelas de dupla entrada e os gráficos que enganam.',
    caps: [['c1', '📊', 'Tipos de gráfico', 12], ['c2', '🧮', 'Ler e calcular', 14], ['c3', '🎭', 'Gráficos que enganam', 12]],
    paginas, sims, filmes, basico, enem, dificil, reais: [],
    final: [basico[0], basico[1], enem[0], enem[1], enem[3], dificil[0], dificil[2], dificil[3]],
    revisao: { centro: 'GRÁFICOS', mapa: [['Barras', 'comparar'], ['Linha', 'evolução'], ['Setores', 'partes de 100%'], ['Ângulo', '% × 360°'], ['Variação %', 'divide pelo inicial'], ['Eixo truncado', 'exagera']],
      resumo: [['Setor de x°', 'x/360 do total'], ['Variação absoluta', 'final − inicial'], ['Variação percentual', '(final − inicial)/inicial'], ['Maior aumento', 'maior diferença, não maior valor'], ['Dupla entrada', 'confira o todo da %'], ['Acumulado', 'nunca cai'], ['Área de ícone', 'cresce com o quadrado']],
      armadilhas: ['Confundir o maior valor com o maior aumento.', 'Dividir a variação pelo valor final.', 'Comparar alturas de barras com eixo truncado.', 'Usar o total geral quando a pergunta restringe um grupo.'] }
  });
})();
