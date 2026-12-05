// Curso de Proporção (Matemática · Módulo 2). Conteúdo próprio do M&M Estudos.
// Questões reais do ENEM: provas do INEP (2009 a 2023), resoluções nossas.
(() => {
  const K = cursoMM.kit();
  const { ator, por, N, COR, barra, largura, texto, some, br } = K;
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const reais = n => 'R$ ' + br(n, 2);

  // ---------- simulações ----------
  const capitulos = {
    c1(raiz) {
      const r = $(raiz, 'p1-n');
      const base = [['Farinha', 300, 'g'], ['Açúcar', 160, 'g'], ['Ovos', 2, ''], ['Leite', 240, 'mL']];
      const desenhar = () => {
        const n = Number(r.value), k = n / 4;
        $(raiz, 'p1-on').textContent = n;
        $(raiz, 'p1-tab').innerHTML = '<tr><th>Ingrediente</th><th>Para 4</th><th>Para ' + n + '</th></tr>' + base.map(([nome, q, u]) => `<tr><td>${nome}</td><td>${q} ${u}</td><td><b>${br(q * k, 1)} ${u}</b></td></tr>`).join('');
        $(raiz, 'p1-recado').textContent = `Tudo multiplicado por ${br(k, 2)} (${n} ÷ 4). Farinha : ovos continua 300 : 2 = 150 : 1, em qualquer tamanho de receita.`;
      };
      r.addEventListener('input', desenhar); desenhar();
    },
    c2(raiz) {
      let modo = 'direta';
      const f = { direta: x => 3 * x, afim: x => 3 * x + 10, inversa: x => 60 / x };
      const desenhar = () => {
        const xs = [1, 2, 3, 4, 5, 6], ys = xs.map(f[modo]);
        const X = x => 30 + x * 45, Y = y => 185 - y * 0.42 * 2;
        const pts = xs.map((x, i) => `${X(x)},${Y(ys[i])}`).join(' ');
        $(raiz, 'p2-graf').innerHTML = `<line x1="30" y1="185" x2="310" y2="185" stroke="var(--borda)"/><line x1="30" y1="185" x2="30" y2="10" stroke="var(--borda)"/>
          <text x="22" y="198" fill="var(--texto-fraco)" font-size="11">0</text>
          ${modo !== 'inversa' ? `<line x1="${X(0)}" y1="${Y(f[modo](0))}" x2="${X(1)}" y2="${Y(ys[0])}" stroke="var(--marca)" stroke-dasharray="4 3"/>` : ''}
          <polyline points="${pts}" fill="none" stroke="var(--marca)" stroke-width="2.5"/>
          ${xs.map((x, i) => `<circle cx="${X(x)}" cy="${Y(ys[i])}" r="4" fill="var(--marca)"/>`).join('')}`;
        $(raiz, 'p2-tab').innerHTML = '<tr><th>x</th>' + xs.map(x => `<td>${x}</td>`).join('') + '</tr><tr><th>y</th>' + ys.map(y => `<td>${br(y, 1)}</td>`).join('') + '</tr><tr><th>' + (modo === 'inversa' ? 'x · y' : 'y ÷ x') + '</th>' + xs.map((x, i) => `<td>${br(modo === 'inversa' ? x * ys[i] : ys[i] / x, 2)}</td>`).join('') + '</tr>';
        $(raiz, 'p2-recado').textContent = { direta: 'y ÷ x é sempre 3 e a reta passa pela origem: diretamente proporcional.', afim: 'Cresce junto, mas y ÷ x muda e a reta começa em 10, não na origem: NÃO é proporcional.', inversa: 'x · y é sempre 60 e o gráfico é uma curva (hipérbole): inversamente proporcional.' }[modo];
      };
      $(raiz, 'p2-tipos').addEventListener('click', e => { const b = e.target.closest('[data-modo]'); if (!b) return; modo = b.dataset.modo; $(raiz, 'p2-tipos').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); desenhar(); });
      desenhar();
    },
    c3(raiz) {
      const r = $(raiz, 'p3-n');
      const desenhar = () => {
        const n = Number(r.value), d = 120 / n;
        $(raiz, 'p3-on').textContent = n; $(raiz, 'p3-p').textContent = n; $(raiz, 'p3-d').textContent = br(d, 1); $(raiz, 'p3-k').textContent = '120';
        $(raiz, 'p3-gente').textContent = '👷'.repeat(n);
        $(raiz, 'p3-recado').textContent = `${n} pedreiro${n > 1 ? 's' : ''} × ${br(d, 1)} dias = 120. O produto não muda: é o tamanho da obra. Dobrar a equipe corta os dias pela metade.`;
      };
      r.addEventListener('input', desenhar); desenhar();
    },
    c4(raiz) {
      let modo = 'direta';
      const desenhar = () => {
        const v = ['a', 'b', 'c'].map(k => Number($(raiz, 'p4-' + k).value));
        ['a', 'b', 'c'].forEach((k, i) => { $(raiz, 'p4-o' + k).textContent = v[i]; });
        const pesos = modo === 'direta' ? v : v.map(x => 1 / x), soma = pesos.reduce((s, x) => s + x, 0);
        const partes = pesos.map(p => 31000 * p / soma);
        ['pa', 'pb', 'pc'].forEach((k, i) => { const el = $(raiz, 'p4-' + k); el.style.width = (100 * partes[i] / 31000) + '%'; el.textContent = 'ABC'[i]; el.style.background = [COR.azul, COR.verde, COR.amarelo][i]; });
        $(raiz, 'p4-conta').textContent = 'A ' + reais(partes[0]) + ' · B ' + reais(partes[1]) + ' · C ' + reais(partes[2]);
        $(raiz, 'p4-recado').textContent = modo === 'direta' ? 'Diretamente: quem tem o número maior recebe mais.' : 'Inversamente: divide pelos inversos (1/' + v.join(', 1/') + '). Quem tem o número maior recebe menos.';
      };
      $(raiz, 'p4-tipos').addEventListener('click', e => { const b = e.target.closest('[data-modo]'); if (!b) return; modo = b.dataset.modo; $(raiz, 'p4-tipos').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); desenhar(); });
      ['a', 'b', 'c'].forEach(k => $(raiz, 'p4-' + k).addEventListener('input', desenhar)); desenhar();
    }
  };

  // ---------- filminhos ----------
  const filmes = {
    cruzado: {
      montar(p) { return { a: texto(p, 'x', 32, 30), b: texto(p, '12', 32, 58), c: texto(p, '5', 62, 30), d: texto(p, '4', 62, 58), igual: texto(p, '=', 47, 44), t: texto(p, '', 50, 86) }; },
      passos: [
        [2400, 'A proporção <b>x/12 = 5/4</b>.'],
        [2600, 'Multiplique cruzado: <b>x · 4</b>…', a => { a.a.style.color = '#e9b949'; a.d.style.color = '#e9b949'; por(a.t, { html: N('4x', 'au-medio au-cor-u') }); }],
        [2600, '…é igual a <b>12 · 5</b>.', a => { a.b.style.color = '#62a8ea'; a.c.style.color = '#62a8ea'; por(a.t, { html: N('4x = 60', 'au-medio') }); }],
        [3000, 'Então <b>x = 60 ÷ 4 = 15</b>. Confira: 15/12 = 1,25 = 5/4.', a => por(a.t, { html: N('x = 15', 'au-medio au-certo-txt') })]
      ]
    },
    receita: {
      montar(p) { return { c: barra(p, 'cimento 1', 6, 22, 12, COR.cinza), a: barra(p, 'areia 4', 6, 44, 48, COR.amarelo), b: barra(p, 'brita 2', 6, 66, 24, COR.azul), t: texto(p, '1 + 4 + 2 = 7 partes', 50, 88, 'au-pequeno') }; },
      passos: [
        [2600, 'Concreto: <b>1</b> parte de cimento, <b>4</b> de areia, <b>2</b> de brita. Total: 7 partes.'],
        [2800, 'Em <b>14 m³</b>, cada parte vale 14 ÷ 7 = <b>2 m³</b>.', a => por(a.t, { html: N('14 ÷ 7 = 2 m³ por parte', 'au-medio') })],
        [3000, 'Cimento 2 m³, areia 8 m³, brita 4 m³. Soma: 14.', a => { por(a.c, { html: '2 m³' }); por(a.a, { html: '8 m³' }); por(a.b, { html: '4 m³' }); por(a.t, { html: N('2 + 8 + 4 = 14 ✓', 'au-medio au-certo-txt') }); }]
      ]
    },
    reta: {
      montar(p) {
        const a = { pts: [1, 2, 3, 4].map(k => por(ator(p, '<span style="display:block;width:12px;height:12px;border-radius:50%;background:#3aa862"></span>', 12 + k * 18, 82 - k * 16), { o: 0 })), t: texto(p, '', 70, 84, 'au-pequeno') };
        a.o = ator(p, N('(0, 0)', 'au-pequeno'), 10, 90); return a;
      },
      passos: [
        [2000, 'Preço de um caderno: R$ 6. Vamos marcar quantidade × preço.'],
        [2600, '1 → R$ 6, 2 → R$ 12, 3 → R$ 18, 4 → R$ 24.', a => a.pts.forEach((pt, k) => setTimeout(() => por(pt, { o: 1 }), k * 300))],
        [3000, 'Os pontos ficam numa <b>reta que passa pela origem</b>, e preço ÷ quantidade é sempre 6.', a => por(a.t, { html: N('y ÷ x = 6', 'au-medio au-certo-txt') })]
      ]
    },
    taxa: {
      montar(p) { return { b2: barra(p, '2 m³ → R$ 30', 6, 30, 30, COR.azul), b4: barra(p, '', 6, 54, 0, COR.vermelho), t: texto(p, 'taxa fixa R$ 20 + R$ 5 por m³', 50, 82, 'au-pequeno') }; },
      passos: [
        [2600, 'Conta de água: taxa fixa de R$ 20 + R$ 5 por m³. 2 m³ → <b>R$ 30</b>.'],
        [2800, 'Dobrando o consumo, 4 m³ → <b>R$ 40</b>, e não R$ 60.', a => largura(a.b4, 40, '4 m³ → R$ 40')],
        [3000, 'Cresce junto, mas <b>não é proporcional</b>: a taxa fixa quebra a razão constante.', a => por(a.t, { html: N('30 ÷ 2 ≠ 40 ÷ 4', 'au-medio au-errado-txt') })]
      ]
    },
    hiperbole: {
      montar(p) { return { g: ator(p, '<span style="font-size:24px">👷👷</span>', 30, 34), t: texto(p, '2 pedreiros · 60 dias', 50, 64), u: texto(p, '', 50, 86, 'au-pequeno') }; },
      passos: [
        [2400, '<b>2 pedreiros</b> fazem a obra em <b>60 dias</b>.'],
        [2600, 'Com <b>4</b>, o trabalho é dividido por mais gente: <b>30 dias</b>.', a => { por(a.g, { html: '<span style="font-size:24px">👷👷👷👷</span>' }); por(a.t, { html: N('4 pedreiros · 30 dias', 'au-medio') }); }],
        [2600, 'Com <b>8</b>: <b>15 dias</b>.', a => { por(a.g, { html: '<span style="font-size:20px">👷👷👷👷👷👷👷👷</span>' }); por(a.t, { html: N('8 pedreiros · 15 dias', 'au-medio') }); }],
        [3000, 'O produto não muda: 2 × 60 = 4 × 30 = 8 × 15 = <b>120</b>.', a => por(a.u, { html: N('x · y = 120 (constante)', 'au-medio au-certo-txt') })]
      ]
    },
    combinada: {
      montar(p) { return { t: texto(p, 'φ = k · vazão ÷ área', 50, 34), u: texto(p, '', 50, 64, 'au-medio'), v: texto(p, '', 50, 86, 'au-pequeno') }; },
      passos: [
        [2600, 'O fluxo é <b>diretamente</b> proporcional à vazão e <b>inversamente</b> à área.'],
        [2800, 'Vazão dobra, área igual: o fluxo <b>dobra</b>.', a => por(a.u, { html: N('vazão × 2 → φ × 2', 'au-medio au-cor-d') })],
        [2800, 'Área dobra, vazão igual: o fluxo cai <b>pela metade</b>.', a => por(a.u, { html: N('área × 2 → φ ÷ 2', 'au-medio') })],
        [3000, 'A unidade sai da fórmula: (mL/s) ÷ cm² = <b>mL/(s · cm²)</b>.', a => por(a.v, { html: N('mL/(s · cm²)', 'au-medio au-certo-txt') })]
      ]
    },
    partes: {
      montar(p) { return { a: barra(p, '', 6, 26, 0, COR.azul), b: barra(p, '', 6, 46, 0, COR.verde), c: barra(p, '', 6, 66, 0, COR.amarelo), t: texto(p, 'R$ 420 em partes 2, 5 e 7', 50, 88, 'au-pequeno') }; },
      passos: [
        [2400, 'Dividir <b>R$ 420</b> em partes proporcionais a <b>2, 5 e 7</b>.'],
        [2600, '2 + 5 + 7 = <b>14 partes</b>. Cada parte: 420 ÷ 14 = <b>R$ 30</b>.', a => por(a.t, { html: N('420 ÷ 14 = 30 por parte', 'au-medio') })],
        [3200, '2 × 30 = <b>60</b>, 5 × 30 = <b>150</b>, 7 × 30 = <b>210</b>.', a => { largura(a.a, 12, 'R$ 60'); largura(a.b, 30, 'R$ 150'); largura(a.c, 42, 'R$ 210'); por(a.t, { html: N('60 + 150 + 210 = 420 ✓', 'au-medio au-certo-txt') }); }]
      ]
    },
    inversos: {
      montar(p) { return { t: texto(p, 'inversamente a 2, 3 e 5', 50, 26), u: texto(p, '', 50, 52, 'au-medio'), v: texto(p, '', 50, 80, 'au-medio') }; },
      passos: [
        [2400, 'Dividir <b>R$ 31 000</b> inversamente a <b>2, 3 e 5</b>.'],
        [2600, 'Troque pelos inversos: <b>1/2, 1/3, 1/5</b>.', a => por(a.u, { html: N('1/2 · 1/3 · 1/5', 'au-medio au-cor-d') })],
        [2800, 'Multiplique por 30 (MMC): <b>15, 10, 6</b> → 31 partes de R$ 1 000.', a => por(a.u, { html: N('× 30 → 15 · 10 · 6', 'au-medio') })],
        [3200, 'R$ 15 000, R$ 10 000 e R$ 6 000. O número <b>maior</b> recebeu <b>menos</b>.', a => por(a.v, { html: N('15 000 · 10 000 · 6 000', 'au-medio au-certo-txt') })]
      ]
    }
  };

  // ---------- questões ----------
  const basico = [
    { t: 'Em x/8 = 3/4, quanto vale x?', a: ['4', '6', '10,7', '32'], c: 1, r: ['4x = 8 · 3 = 24.', 'x = <b>6</b>.'] },
    { t: 'Uma receita para 6 pessoas usa 3 ovos. Quantos ovos para 10 pessoas?', a: ['4', '5', '6', '7'], c: 1, r: ['Meio ovo por pessoa.', '10 × 0,5 = <b>5 ovos</b>.'] },
    { t: 'Com velocidade constante, um carro faz 150 km em 2 h. Quanto faz em 5 h?', a: ['300 km', '375 km', '350 km', '60 km'], c: 1, r: ['Diretamente proporcional: 75 km por hora.', '75 × 5 = <b>375 km</b>.'] },
    { t: 'Viajando a 80 km/h, uma viagem leva 3 h. A 120 km/h, leva:', a: ['4,5 h', '2 h', '2,5 h', '1 h'], c: 1, r: ['Inversamente proporcional: 80 × 3 = 120 × t.', 't = 240 ÷ 120 = <b>2 h</b>.'] },
    { t: 'Divida 600 em partes diretamente proporcionais a 1, 2 e 3.', a: ['100, 200, 300', '200, 200, 200', '150, 200, 250', '300, 200, 100'], c: 0, r: ['1 + 2 + 3 = 6 partes de 100.', '<b>100, 200 e 300</b>.'] },
    { t: 'Numa mistura, a razão entre suco e água é 1 : 3. Quantos mL de suco há em 800 mL de mistura?', a: ['200', '267', '400', '600'], c: 0, r: ['1 + 3 = 4 partes; cada parte = 200 mL.', 'Suco = 1 parte = <b>200 mL</b>.'] },
    { t: 'Qual destas situações é diretamente proporcional?', a: ['Idade e altura de uma pessoa', 'Quantidade de pães e preço pago, a R$ 0,80 cada', 'Conta de luz com taxa fixa e consumo', 'Velocidade e tempo de uma viagem'], c: 1, r: ['Preço ÷ quantidade é sempre 0,80, e zero pães custam zero.', 'Idade e altura não têm razão constante; a taxa fixa quebra a proporção; velocidade e tempo são inversas.'] },
    { t: '6 torneiras iguais enchem um tanque em 4 h. Em quanto tempo 8 torneiras enchem?', a: ['3 h', '5,3 h', '2 h', '4 h'], c: 0, r: ['Inversa: 6 × 4 = 8 × t.', 't = 24 ÷ 8 = <b>3 h</b>.'] },
    { t: 'A razão entre meninos e meninas é 2 : 5 e há 35 alunos. Quantos são meninos?', a: ['7', '10', '14', '25'], c: 1, r: ['2 + 5 = 7 partes; 35 ÷ 7 = 5 por parte.', 'Meninos = 2 × 5 = <b>10</b>.'] },
    { t: 'R$ 900 divididos inversamente a 1 e 2. Quem tem o 1 recebe:', a: ['R$ 300', 'R$ 450', 'R$ 600', 'R$ 900'], c: 2, r: ['Inversos: 1 e 1/2 → × 2 → 2 e 1 (3 partes de 300).', 'Quem tem o 1 recebe 2 partes = <b>R$ 600</b>.'] }
  ];
  const enemNivel = [
    { t: 'Três amigos montaram um negócio com R$ 8 000, R$ 12 000 e R$ 20 000. O lucro de R$ 10 000 foi dividido proporcionalmente ao investimento. Quanto recebeu quem investiu R$ 12 000?', a: ['R$ 2 000', 'R$ 3 000', 'R$ 3 333', 'R$ 5 000', 'R$ 1 200'], c: 1, r: ['Total investido: 40 000. A parte dele: 12/40 = 30%.', '30% de 10 000 = <b>R$ 3 000</b>.'] },
    { t: 'Um prêmio de R$ 2 800 será dividido entre três funcionários, inversamente ao número de faltas: 1, 2 e 4. Quanto recebe o que faltou 4 vezes?', a: ['R$ 400', 'R$ 700', 'R$ 800', 'R$ 1 600', 'R$ 1 400'], c: 0, r: ['Inversos: 1, 1/2, 1/4. × 4 (MMC) → 4, 2, 1 = 7 partes.', '2 800 ÷ 7 = 400 por parte.', 'Quem faltou 4 vezes fica com 1 parte = <b>R$ 400</b>.'], armadilha: 'Dividir diretamente às faltas: quem falta mais receberia mais.' },
    { t: 'A distância de frenagem de um carro é diretamente proporcional ao quadrado da velocidade. Se a 40 km/h ele freia em 8 m, a 80 km/h freia em:', a: ['16 m', '24 m', '32 m', '64 m', '12 m'], c: 2, r: ['d = k · v². Velocidade × 2 → distância × 4.', '8 × 4 = <b>32 m</b>.'], armadilha: 'Achar que dobra (16 m): a velocidade está ao quadrado.' },
    { t: 'Um bolo de 2 kg é dividido igualmente entre 20 pessoas. Se fossem 25 pessoas, cada porção teria:', a: ['100 g', '80 g', '125 g', '90 g', '75 g'], c: 1, r: ['Inversa: pessoas × porção = 2 000 g.', '2 000 ÷ 25 = <b>80 g</b>.'] },
    { t: 'Na tabela, x e y são grandezas: x = 2, 4, 5 e y = 15, 7,5, 6. Elas são:', a: ['diretamente proporcionais, k = 7,5', 'inversamente proporcionais, k = 30', 'inversamente proporcionais, k = 7,5', 'não proporcionais', 'diretamente proporcionais, k = 30'], c: 1, r: ['x · y: 2 · 15 = 30; 4 · 7,5 = 30; 5 · 6 = 30.', 'Produto constante: <b>inversamente proporcionais, k = 30</b>.'] },
    { t: 'Uma tinta é feita com azul e branco na razão 3 : 5. Para fazer 24 L dessa tinta, são necessários quantos litros de azul?', a: ['9', '15', '8', '14,4', '3'], c: 0, r: ['3 + 5 = 8 partes; 24 ÷ 8 = 3 L por parte.', 'Azul = 3 × 3 = <b>9 L</b>.'] },
    { t: 'A força de atração entre dois corpos é inversamente proporcional ao quadrado da distância. Se a distância cai pela metade, a força:', a: ['cai pela metade', 'dobra', 'fica 4 vezes maior', 'fica 4 vezes menor', 'não muda'], c: 2, r: ['F = k ÷ d². d ÷ 2 → d² ÷ 4 → F × 4.', 'A força fica <b>4 vezes maior</b>.'] },
    { t: 'Dois sócios: A investiu R$ 30 000 por 8 meses e B, R$ 40 000 por 3 meses. O lucro de R$ 18 000 é proporcional a capital × tempo. Quanto recebe A?', a: ['R$ 7 714', 'R$ 12 000', 'R$ 9 000', 'R$ 10 800', 'R$ 6 000'], c: 1, r: ['A: 30 × 8 = 240. B: 40 × 3 = 120. Razão 2 : 1.', 'A recebe 2/3 de 18 000 = <b>R$ 12 000</b>.'] },
    { t: 'Com 12 operários, uma obra fica pronta em 30 dias. Depois de 10 dias, 4 operários saem. Quantos dias, no total, a obra vai levar?', a: ['40', '45', '35', '30', '50'], c: 0, r: ['Obra = 12 × 30 = 360 operário-dias. Em 10 dias foram feitos 120; faltam 240.', 'Com 8 operários: 240 ÷ 8 = 30 dias a mais.', 'Total: 10 + 30 = <b>40 dias</b>.'] },
    { t: 'Uma lâmpada a 2 m de uma mesa ilumina com intensidade I. Afastando-a para 6 m, a intensidade passa a ser (inversamente proporcional ao quadrado da distância):', a: ['I/3', 'I/6', 'I/9', 'I/36', '3I'], c: 2, r: ['Distância × 3 → intensidade ÷ 3² = ÷ 9.', '<b>I/9</b>.'] }
  ];
  const dificil = [
    { t: 'A grandeza y é diretamente proporcional a x² e inversamente proporcional a z. Se x dobra e z triplica, y:', a: ['fica 4/3 do que era', 'fica 2/3', 'fica 6 vezes maior', 'fica 4 vezes maior', 'fica 12 vezes maior'], c: 0, r: ['y = k · x² ÷ z.', 'x × 2 → × 4; z × 3 → ÷ 3.', 'Total: × <b>4/3</b>.'] },
    { t: 'Na primeira parte de um trajeto, três amigos dividiram laranjas na razão 6 : 5 : 4; na segunda, na razão 4 : 4 : 2. Um deles levou 50 laranjas a mais na segunda parte. Quantas cada um levou na segunda parte?', a: ['600, 550, 350', '300, 300, 150', '300, 250, 200', '200, 200, 100', '100, 100, 50'], c: 1, r: ['Escreva as duas com o mesmo total de partes: 6 : 5 : 4 (15) e 4 : 4 : 2 = 6 : 6 : 3 (15).', 'Só o segundo amigo mudou: de 5 para 6 partes. 1 parte = 50 laranjas, total 750.', 'Segunda parte: 6 × 50, 6 × 50 e 3 × 50 = <b>300, 300, 150</b> (ENEM 2012).'] },
    { t: 'Três torneiras enchem um tanque: a primeira sozinha em 6 h, a segunda em 3 h e a terceira em 2 h. Abertas juntas, enchem em:', a: ['1 h', '3,67 h', '11 h', '2 h', '0,5 h'], c: 0, r: ['Por hora: 1/6 + 1/3 + 1/2 = 1/6 + 2/6 + 3/6 = 1 tanque.', 'Juntas enchem em <b>1 h</b>.'], armadilha: 'Somar os tempos ou tirar a média: torneiras juntas somam vazões, não tempos.' },
    { t: 'Um grupo de 50 pessoas dividiria uma festa em cotas iguais. Faltaram R$ 510 e entraram mais 5 pessoas. Dividindo tudo por 55, cada uma das 50 iniciais pagou R$ 7 a mais. Qual a cota final?', a: ['R$ 14', 'R$ 17', 'R$ 22', 'R$ 32', 'R$ 57'], c: 3, r: ['Cota inicial q. Total = 50q + 510 = 55(q + 7).', '50q + 510 = 55q + 385 → 5q = 125 → q = 25.', 'Cota final: 25 + 7 = <b>R$ 32</b> (ENEM 2009).'] },
    { t: 'O tempo de uma tarefa é diretamente proporcional ao tamanho dela e inversamente ao número de pessoas. 4 pessoas pintam 120 m² em 6 h. Quanto tempo 6 pessoas levam para pintar 300 m²?', a: ['10 h', '15 h', '6 h', '8 h', '12 h'], c: 0, r: ['t = k · área ÷ pessoas → k = 6 · 4 ÷ 120 = 0,2.', 't = 0,2 · 300 ÷ 6 = <b>10 h</b>.'] },
    { t: 'O lucro de R$ 54 000 foi dividido entre dois sócios diretamente ao capital (R$ 20 mil e R$ 40 mil) e inversamente às faltas em reuniões (2 e 6). Quanto recebe o sócio de R$ 20 mil?', a: ['R$ 18 000', 'R$ 32 400', 'R$ 27 000', 'R$ 36 000', 'R$ 21 600'], c: 1, r: ['Peso = capital ÷ faltas: 20 ÷ 2 = 10 e 40 ÷ 6 = 20/3.', 'Multiplique por 3: 30 e 20 → 50 partes de R$ 1 080.', 'Primeiro sócio: 30 × 1 080 = <b>R$ 32 400</b>.'] },
    { t: 'Três sócios puseram, cada um, 1/3 de R$ 1 000 000. Depois, com um 4º sócio, os quatro puseram 1/4 cada de mais R$ 800 000. Venderam a fábrica por R$ 1 800 000 e dividiram proporcionalmente ao total investido. Quanto por cento ficou com cada sócio inicial e com o 4º?', a: ['29,60 e 11,11', '28,70 e 13,89', '25,00 e 25,00', '18,52 e 11,11', '12,96 e 13,89'], c: 0, r: ['Cada inicial: 333 333 + 200 000 = 533 333. O 4º: 200 000.', 'Sobre 1 800 000: 533 333 ÷ 1 800 000 ≈ 29,6% e 200 000 ÷ 1 800 000 ≈ 11,1%.', '<b>29,60 e 11,11</b> (ENEM 2019).'] },
    { t: 'Uma mistura de 30 L tem álcool e água na razão 2 : 3. Quantos litros de álcool é preciso acrescentar para a razão virar 1 : 1?', a: ['6', '10', '12', '18', '3'], c: 0, r: ['Agora: 12 L de álcool e 18 L de água.', 'Para 1 : 1, o álcool tem que chegar a 18 L.', 'Acrescentar <b>6 L</b>.'], armadilha: 'Mudar a água também: só o álcool está sendo acrescentado.' }
  ];

  const md = s => s.split('\n\n').map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
  const Q = (fonte, t, a, c, r, armadilha) => ({ fonte, fixa: true, t: md(t), a, c, r, armadilha });
  const enemReal = [
    Q('ENEM 2013 · Questão 159', 'Para se construir um contrapiso, é comum, na constituição do concreto, se utilizar cimento, areia e brita, na seguinte proporção: 1 parte de cimento, 4 partes de areia e 2 partes de brita. Para construir o contrapiso de uma garagem, uma construtora encomendou um caminhão betoneira com 14 m³ de concreto.\n\nQual é o volume de cimento, em m³, na carga de concreto trazido pela betoneira?',
      ['1,75', '2,00', '2,33', '4,00', '8,00'], 1, ['Partes: 1 + 4 + 2 = 7.', 'Cada parte: 14 ÷ 7 = 2 m³.', 'Cimento é 1 parte: <b>2 m³</b>. Resposta: B.'], 'Dividir 14 por 8 ou por 6, contando errado as partes.'),
    Q('ENEM 2019 · Questão 152', 'Para contratar três máquinas que farão o reparo de vias rurais de um município, a prefeitura elaborou um edital que, entre outras cláusulas, previa:\n\n• Cada empresa interessada só pode cadastrar uma única máquina para concorrer ao edital;\n\n• O total de recursos destinados para contratar o conjunto das três máquinas é de R$ 31 000,00;\n\n• O valor a ser pago a cada empresa será inversamente proporcional à idade de uso da máquina cadastrada pela empresa para o presente edital.\n\nAs três empresas vencedoras do edital cadastraram máquinas com 2, 3 e 5 anos de idade de uso.\n\nQuanto receberá a empresa que cadastrou a máquina com maior idade de uso?',
      ['R$ 3.100,00', 'R$ 6.000,00', 'R$ 6.200,00', 'R$ 15.000,00', 'R$ 15.500,00'], 1, ['Inversos: 1/2, 1/3, 1/5. Vezes 30: 15, 10 e 6 (31 partes).', '31 000 ÷ 31 = 1 000 por parte.', 'Máquina de 5 anos: 6 partes = <b>R$ 6 000</b>. Resposta: B.'], 'Dividir diretamente (a de 5 anos receberia R$ 15 500).'),
    Q('ENEM 2021 · Questão 159', 'Em uma corrida automobilística, os carros podem fazer paradas nos boxes para efetuar trocar de pneus. Nessas trocas, o trabalho é feito por um grupo de três pessoas em cada pneu. Considere que os grupos iniciam o trabalho no mesmo instante, trabalham à mesma velocidade e cada grupo trabalha em um único pneu. Com os quatro grupos completos, são necessários 4 segundos para que a troca seja efetuada. O tempo gasto por um grupo para trocar um pneu é inversamente proporcional ao número de pessoas trabalhando nele. Em uma dessas paradas, um dos trabalhadores passou mal, não pôde participar da troca e nem foi substituído, de forma que um dos quatro grupos de troca ficou reduzido.\n\nNessa parada específica, com um dos grupos reduzido, qual foi o tempo gasto, em segundo, para trocar os quatro pneus?',
      ['6,0', '5,7', '5,0', '4,5', '4,4'], 0, ['Inversa: 3 pessoas × 4 s = 2 pessoas × t → t = 6 s.', 'Os grupos trabalham ao mesmo tempo; a troca só termina quando o último pneu fica pronto.', '<b>6,0 s</b>. Resposta: A.'], 'Fazer uma média entre os quatro grupos (alternativas B a E).'),
    Q('ENEM 2012 · Questão 138', 'José, Carlos e Paulo devem transportar em suas bicicletas uma certa quantidade de laranjas. Decidiram dividir o trajeto a ser percorrido em duas partes, sendo que ao final da primeira parte eles redistribuiriam a quantidade de laranjas que cada um carregava dependendo do cansaço de cada um. Na primeira parte do trajeto José, Carlos e Paulo dividiram as laranjas na proporção 6 : 5 : 4, respectivamente. Na segunda parte do trajeto José, Carlos e Paulo dividiram as laranjas na proporção 4 : 4 : 2, respectivamente.\n\nSabendo-se que um deles levou 50 laranjas a mais no segundo trajeto, qual a quantidade de laranjas que José, Carlos e Paulo, nessa ordem, transportaram na segunda parte do trajeto?',
      ['600, 550, 350', '300, 300, 150', '300, 250, 200', '200, 200, 100', '100, 100, 50'], 1, ['Mesmo total de partes: 6 : 5 : 4 (15) e 4 : 4 : 2 = 6 : 6 : 3 (15).', 'Só Carlos mudou, de 5 para 6 partes: 1 parte = 50 laranjas. Total: 750.', 'Segunda parte: <b>300, 300, 150</b>. Resposta: B.']),
    Q('ENEM 2019 · Questão 151', 'Três sócios resolveram fundar uma fábrica. O investimento inicial foi de R$ 1 000 000,00. E, independentemente do valor que cada um investiu nesse primeiro momento, resolveram considerar que cada um deles contribuiu com um terço do investimento inicial.\n\nAlgum tempo depois, um quarto sócio entrou para a sociedade, e os quatro, juntos, investiram mais R$ 800 000,00 na fábrica. Cada um deles contribuiu com um quarto desse valor. Quando venderam a fábrica, nenhum outro investimento havia sido feito. Os sócios decidiram então dividir o montante de R$ 1 800 000,00 obtido com a venda, de modo proporcional à quantia total investida por cada sócio.\n\nQuais os valores mais próximos, em porcentagens, correspondentes às parcelas financeiras que cada um dos três sócios iniciais e o quarto sócio, respectivamente, receberam?',
      ['29,60 e 11,11.', '28,70 e 13,89.', '25,00 e 25,00.', '18,52 e 11,11.', '12,96 e 13,89.'], 0, ['Cada sócio inicial: 1 000 000 ÷ 3 + 800 000 ÷ 4 ≈ 333 333 + 200 000 = 533 333.', 'O quarto: 200 000.', 'Porcentagens: 533 333 ÷ 1 800 000 ≈ 29,6% e 200 000 ÷ 1 800 000 ≈ 11,1%. Resposta: A.']),
    Q('ENEM 2023 · Questão 167', 'A cada bimestre, a diretora de uma escola compra uma quantidade de folhas de papel ofício proporcional ao número de alunos matriculados. No bimestre passado, ela comprou 6 000 folhas para serem utilizadas pelos 1 200 alunos matriculados. Neste bimestre, alguns alunos cancelaram suas matrículas e a escola tem, agora, 1 150 alunos. A diretora só pode gastar R$ 220,00 nessa compra, e sabe que o fornecedor da escola vende as folhas de papel ofício em embalagens de 100 unidades a R$ 4,00 a embalagem. Assim, será preciso convencer o fornecedor a dar um desconto à escola, de modo que seja possível comprar a quantidade total de papel ofício necessária para o bimestre.\n\nO desconto necessário no preço final da compra, em porcentagem, pertence ao intervalo',
      ['(5,0 ; 5,5).', '(8,0 ; 8,5).', '(11,5 ; 12,5).', '(19,5 ; 20,5).', '(3,5 ; 4,0).'], 0, ['Proporção: 6 000 ÷ 1 200 = 5 folhas por aluno → 1 150 × 5 = 5 750 folhas.', 'Embalagens de 100: precisa de 58 (57 não bastam). 58 × 4 = R$ 232.', 'Desconto: (232 − 220) ÷ 232 ≈ 5,2%. Resposta: A.'], 'Usar 57,5 embalagens: não dá para comprar meia embalagem.'),
    Q('ENEM 2009 · Questão 151', 'Um grupo de 50 pessoas fez um orçamento inicial para organizar uma festa, que seria dividido entre elas em cotas iguais. Verificou-se ao final que, para arcar com todas as despesas, faltavam R$ 510,00, e que 5 novas pessoas haviam ingressado no grupo. No acerto foi decidido que a despesa total seria dividida em partes iguais pelas 55 pessoas. Quem não havia ainda contribuído pagaria a sua parte, e cada uma das 50 pessoas do grupo inicial deveria contribuir com mais R$ 7,00.\n\nDe acordo com essas informações, qual foi o valor da cota calculada no acerto final para cada uma das 55 pessoas?',
      ['R$ 14,00.', 'R$ 17,00.', 'R$ 22,00.', 'R$ 32,00.', 'R$ 57,00.'], 3, ['Cota inicial q. Despesa total = 50q + 510, e também = 55 × (q + 7).', '50q + 510 = 55q + 385 → q = 25.', 'Cota final: 25 + 7 = <b>R$ 32</b>. Resposta: D.'])
  ];
  const final = [basico[3], basico[9], enemNivel[0], enemNivel[1], enemNivel[2], enemNivel[8], dificil[0], dificil[2], enemReal[1], enemReal[2]];

  cursoMM.cursos.proporcao = {
    rotulo: 'Matemática · Módulo 2 · Curso completo',
    titulo: 'Proporção',
    abre: 'Proporção e multiplicação cruzada, grandezas diretas e inversas (inclusive "ao quadrado"), misturas e divisão proporcional, com simulações e questões reais.',
    etapas: [
      { id: 'base', tipo: 'aula', grupo: 'Aprender', icone: '⚖️', nome: 'Base: a aula interativa', min: 12 },
      { id: 'c1', tipo: 'capitulo', grupo: 'Aprender', icone: '✖️', nome: 'Proporção e multiplicação cruzada', min: 14 },
      { id: 'c2', tipo: 'capitulo', grupo: 'Aprender', icone: '📈', nome: 'Grandezas diretamente proporcionais', min: 14 },
      { id: 'c3', tipo: 'capitulo', grupo: 'Aprender', icone: '👷', nome: 'Grandezas inversamente proporcionais', min: 16 },
      { id: 'c4', tipo: 'capitulo', grupo: 'Aprender', icone: '💰', nome: 'Divisão proporcional', min: 16 },
      { id: 'n1', tipo: 'lista', grupo: 'Praticar', icone: '🟢', nome: 'Nível 1 · Básico', sobre: 'Para fixar as contas.', min: 18, questoes: basico.map(q => ({ ...q, nivel: 'Básico' })) },
      { id: 'n2', tipo: 'lista', grupo: 'Praticar', icone: '🟡', nome: 'Nível 2 · ENEM', sobre: 'No estilo e na dificuldade média do ENEM.', min: 25, questoes: enemNivel.map(q => ({ ...q, nivel: 'Nível ENEM' })) },
      { id: 'n3', tipo: 'lista', grupo: 'Praticar', icone: '🔴', nome: 'Nível 3 · ENEM difícil', sobre: 'As que separam as notas altas.', min: 28, questoes: dificil.map(q => ({ ...q, nivel: 'ENEM difícil' })) },
      { id: 'enem', tipo: 'lista', grupo: 'ENEM de verdade', icone: '📄', nome: 'Questões reais do ENEM', sobre: '7 questões das provas do INEP (2009 a 2023), com resolução passo a passo.', min: 30, questoes: enemReal },
      { id: 'final', tipo: 'revisao', grupo: 'Fechar', icone: '🏁', nome: 'Revisão e teste final', min: 22, questoes: final }
    ],
    capitulos,
    filmes
  };
})();
