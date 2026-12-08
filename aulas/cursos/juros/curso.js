// Curso de Juros (Matemática · Módulo 2). Conteúdo próprio do M&M Estudos.
// Questões reais do ENEM: provas do INEP (2009 a 2023), resoluções nossas.
(() => {
  const K = cursoMM.kit();
  const { ator, por, N, COR, barra, largura, texto, br } = K;
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const reais = n => 'R$ ' + br(n, 2);

  // ---------- simulações ----------
  const capitulos = {
    c1(raiz) {
      const c = $(raiz, 'j1-c'), i = $(raiz, 'j1-i'), t = $(raiz, 'j1-t');
      const desenhar = () => {
        const C = Number(c.value), I = Number(i.value) / 100, T = Number(t.value), J = C * I * T, max = C * (1 + I * 12);
        $(raiz, 'j1-oc').textContent = reais(C); $(raiz, 'j1-oi').textContent = br(I * 100, 1) + '%'; $(raiz, 'j1-ot').textContent = T;
        $(raiz, 'j1-barras').innerHTML = Array.from({ length: T + 1 }, (_, k) => {
          const m = C * (1 + I * k);
          return `<i title="mês ${k}: ${reais(m)}" style="flex:1;height:${100 * m / max}%;background:${k ? 'var(--marca)' : '#7d7d84'};border-radius:4px 4px 0 0"></i>`;
        }).join('');
        $(raiz, 'j1-conta').textContent = `J = ${br(C, 0)} × ${br(I, 3)} × ${T} = ${reais(J)} · M = ${reais(C + J)}`;
        $(raiz, 'j1-recado').textContent = `Todo mês entram os mesmos ${reais(C * I)}: as barras sobem em degraus iguais (reta).`;
      };
      [c, i, t].forEach(x => x.addEventListener('input', desenhar)); desenhar();
    },
    c2(raiz) {
      const i = $(raiz, 'j2-i'), t = $(raiz, 'j2-t');
      const desenhar = () => {
        const I = Number(i.value) / 100, T = Number(t.value);
        const S = k => 1000 * (1 + I * k), Cp = k => 1000 * (1 + I) ** k, max = Cp(T);
        const X = k => 20 + k * (290 / T), Y = v => 165 - (v - 1000) / (max - 1000 || 1) * 150;
        const linha = f => Array.from({ length: T + 1 }, (_, k) => `${X(k)},${Y(f(k))}`).join(' ');
        $(raiz, 'j2-oi').textContent = br(I * 100, 0) + '%'; $(raiz, 'j2-ot').textContent = T;
        $(raiz, 'j2-graf').innerHTML = `<line x1="20" y1="165" x2="312" y2="165" stroke="var(--borda)"/><line x1="20" y1="165" x2="20" y2="8" stroke="var(--borda)"/>
          <polyline points="${linha(S)}" fill="none" stroke="#62a8ea" stroke-width="2.5"/><polyline points="${linha(Cp)}" fill="none" stroke="var(--marca)" stroke-width="2.5"/>
          <text x="${X(T) - 4}" y="${Y(S(T)) + 14}" text-anchor="end" fill="#62a8ea" font-size="11">simples</text><text x="${X(T) - 4}" y="${Y(Cp(T)) + 14}" text-anchor="end" fill="var(--marca)" font-size="11">compostos</text>`;
        $(raiz, 'j2-s').textContent = reais(S(T)); $(raiz, 'j2-c').textContent = reais(Cp(T)); $(raiz, 'j2-d').textContent = reais(Cp(T) - S(T));
      };
      i.addEventListener('input', desenhar); t.addEventListener('input', desenhar); desenhar();
    },
    c3(raiz) {
      const r = $(raiz, 'j3-i');
      const desenhar = () => {
        const I = Number(r.value) / 100;
        $(raiz, 'j3-oi').textContent = br(I * 100, 1) + '%';
        $(raiz, 'j3-s').textContent = br(I * 1200, 1) + '%';
        $(raiz, 'j3-c').textContent = br(((1 + I) ** 12 - 1) * 100, 2) + '%';
        $(raiz, 'j3-d').textContent = '≈ ' + br(Math.log(2) / Math.log(1 + I), 1) + ' meses';
        $(raiz, 'j3-recado').textContent = `Nos compostos, ${br(I * 100, 1)}% ao mês dão ${br(((1 + I) ** 12 - 1) * 100, 2)}% ao ano, mais que os ${br(I * 1200, 1)}% da conta simples. Quanto maior a taxa, maior a diferença.`;
      };
      r.addEventListener('input', desenhar); desenhar();
    },
    c4(raiz) {
      const v = $(raiz, 'j4-v'), p = $(raiz, 'j4-p'), r = $(raiz, 'j4-r');
      const desenhar = () => {
        const V = Number(v.value), P = Number(p.value), R = Number(r.value) / 100;
        $(raiz, 'j4-ov').textContent = reais(V); $(raiz, 'j4-op').textContent = reais(P); $(raiz, 'j4-or').textContent = br(R * 100, 1) + '%';
        const hoje = [P, P / (1 + R), P / (1 + R) ** 2], soma = hoje.reduce((s, x) => s + x, 0);
        $(raiz, 'j4-tab').innerHTML = '<tr><th>Parcela</th><th>Quando</th><th>Vale hoje</th></tr>' + ['entrada', '30 dias', '60 dias'].map((q, k) => `<tr><td>${reais(P)}</td><td>${q}</td><td>${reais(hoje[k])}</td></tr>`).join('') + `<tr><th colspan="2">Total trazido para hoje</th><th>${reais(soma)}</th></tr>`;
        $(raiz, 'j4-recado').textContent = Math.abs(soma - V) < 1 ? 'Empate: tanto faz.' : soma > V ? `Parcelado vale ${reais(soma)} hoje, mais que os ${reais(V)} à vista: melhor pagar à vista.` : `Parcelado vale ${reais(soma)} hoje, menos que os ${reais(V)} à vista: com o dinheiro rendendo ${br(R * 100, 1)}% ao mês, parcelar compensa.`;
      };
      [v, p, r].forEach(x => x.addEventListener('input', desenhar)); desenhar();
    }
  };

  // ---------- filminhos ----------
  const filmes = {
    simples: {
      montar(p) { return { bs: [0, 1, 2, 3].map(k => barra(p, '', 6, 16 + k * 20, 0, k ? COR.azul : COR.cinza, 22)), t: texto(p, '', 78, 50, 'au-medio') }; },
      passos: [
        [2000, '<b>R$ 1 000</b> a juros simples de <b>10% ao mês</b>.', a => largura(a.bs[0], 40, '1 000')],
        [2200, 'Mês 1: + 10% de 1 000 = + 100 → <b>1 100</b>.', a => largura(a.bs[1], 44, '1 100')],
        [2200, 'Mês 2: + 100 de novo (sempre sobre os 1 000) → <b>1 200</b>.', a => largura(a.bs[2], 48, '1 200')],
        [2200, 'Mês 3: → <b>1 300</b>.', a => largura(a.bs[3], 52, '1 300')],
        [3000, 'Sempre os mesmos R$ 100: J = C · i · t. Cresce em <b>reta</b>.', a => por(a.t, { html: N('+100 por mês', 'au-medio au-certo-txt') })]
      ]
    },
    unidades: {
      montar(p) { return { t: texto(p, '18% ao ano · 4 meses', 50, 28), u: texto(p, '', 50, 54, 'au-medio'), v: texto(p, '', 50, 80, 'au-medio') }; },
      passos: [
        [2400, 'Taxa ao <b>ano</b>, tempo em <b>meses</b>: não dá para multiplicar direto.'],
        [2800, 'No juro simples, 18% ao ano = 18 ÷ 12 = <b>1,5% ao mês</b>.', a => por(a.u, { html: N('18% a.a. = 1,5% a.m.', 'au-medio') })],
        [2800, '1,5% × 4 meses = <b>6%</b> do capital.', a => por(a.v, { html: N('1,5% × 4 = 6%', 'au-medio au-certo-txt') })]
      ]
    },
    composto: {
      montar(p) { return { bs: [0, 1, 2, 3].map(k => barra(p, '', 6, 16 + k * 20, 0, k ? COR.verde : COR.cinza, 22)), t: texto(p, '', 78, 50, 'au-medio') }; },
      passos: [
        [2000, '<b>R$ 1 000</b> a juros compostos de <b>10% ao mês</b>.', a => largura(a.bs[0], 40, '1 000')],
        [2200, 'Mês 1: × 1,1 → <b>1 100</b> (+100).', a => largura(a.bs[1], 44, '1 100')],
        [2400, 'Mês 2: 10% de 1 100 = 110 → <b>1 210</b>. O juro também rende.', a => largura(a.bs[2], 48.4, '1 210')],
        [2400, 'Mês 3: 10% de 1 210 = 121 → <b>1 331</b>.', a => largura(a.bs[3], 53.2, '1 331')],
        [3000, 'M = C · (1 + i)ᵗ = 1 000 · 1,1³ = <b>1 331</b>.', a => por(a.t, { html: N('1,1³ = 1,331', 'au-medio au-certo-txt') })]
      ]
    },
    bola: {
      montar(p) { return { s: barra(p, 'simples', 6, 30, 20, COR.azul), c: barra(p, 'compostos', 6, 54, 20, COR.verde), t: texto(p, 'mês 1: iguais', 50, 82, 'au-medio') }; },
      passos: [
        [2200, 'No mês 1, simples e compostos dão <b>R$ 1 100</b>.'],
        [2400, 'Mês 6: simples R$ 1 600; compostos R$ 1 772.', a => { largura(a.s, 32, '1 600'); largura(a.c, 35.4, '1 772'); por(a.t, { html: N('mês 6', 'au-medio') }); }],
        [2600, 'Mês 12: simples R$ 2 200; compostos <b>R$ 3 138</b>.', a => { largura(a.s, 44, '2 200'); largura(a.c, 62.8, '3 138'); por(a.t, { html: N('mês 12', 'au-medio') }); }],
        [3000, 'Mês 24: simples R$ 3 400; compostos <b>R$ 9 850</b>. A diferença dispara.', a => { largura(a.s, 30, '3 400'); largura(a.c, 88, '9 850'); por(a.t, { html: N('juro sobre juro = bola de neve', 'au-medio au-certo-txt') }); }]
      ]
    },
    equivalente: {
      montar(p) { return { t: texto(p, '1% ao mês', 50, 26), u: texto(p, '', 50, 52, 'au-medio'), v: texto(p, '', 50, 80, 'au-medio') }; },
      passos: [
        [2200, '1% ao mês, por 12 meses. Dá 12% ao ano?'],
        [2800, 'Nos compostos, multiplica 12 vezes: <b>1,01¹² ≈ 1,1268</b>.', a => por(a.u, { html: N('1,01¹² ≈ 1,1268', 'au-medio') })],
        [3000, 'São <b>12,68% ao ano</b>, e não 12%. × 12 só vale nos juros simples.', a => por(a.v, { html: N('12,68% ao ano', 'au-medio au-certo-txt') })]
      ]
    },
    dobrar: {
      montar(p) { return { t: texto(p, '1,1ᵗ = 2', 50, 26), u: texto(p, '', 50, 52, 'au-medio'), v: texto(p, '', 50, 80, 'au-medio') }; },
      passos: [
        [2400, 'A 10% ao mês, quando o capital dobra? <b>1,1ᵗ = 2</b>.'],
        [2800, 'Logaritmo dos dois lados: t · log 1,1 = log 2.', a => por(a.u, { html: N('t = log 2 ÷ log 1,1', 'au-medio') })],
        [3000, 't = 0,30 ÷ 0,04 = <b>7,5</b>: dobra no 8º mês. (Regra do 72: 72 ÷ 10 ≈ 7.)', a => por(a.v, { html: N('t = 7,5 meses', 'au-medio au-certo-txt') })]
      ]
    },
    trazer: {
      montar(p) { return { f: barra(p, 'daqui a 1 mês: R$ 202', 6, 30, 70, COR.amarelo), h: barra(p, '', 6, 56, 0, COR.verde), t: texto(p, 'juros de 1% ao mês', 50, 84, 'au-pequeno') }; },
      passos: [
        [2400, 'Uma parcela de <b>R$ 202</b> daqui a 1 mês. Quanto ela vale <b>hoje</b>?'],
        [2800, 'Divida pelo fator: 202 ÷ 1,01 = <b>R$ 200</b>.', a => largura(a.h, 69.3, 'hoje: R$ 200')],
        [3000, 'Conferindo: R$ 200 hoje, rendendo 1%, viram R$ 202 em 1 mês. ✓', a => por(a.t, { html: N('200 × 1,01 = 202', 'au-medio au-certo-txt') })]
      ]
    },
    sac: {
      montar(p) { return { s: barra(p, 'saldo R$ 180 000', 6, 26, 90, COR.cinza), j: barra(p, 'juros R$ 1 800', 6, 50, 36, COR.vermelho), t: texto(p, '1ª prestação: 500 + 1 800 = 2 300', 50, 80, 'au-pequeno') }; },
      passos: [
        [2600, '1ª prestação: amortiza R$ 500 + 1% de R$ 180 000 = <b>R$ 2 300</b>.'],
        [2800, 'Cada mês o saldo cai R$ 500, e os juros caem junto.', a => { largura(a.s, 87.75, 'saldo R$ 175 500'); largura(a.j, 35.1, 'juros R$ 1 755'); }],
        [3000, '10ª prestação: 500 + 1% de 175 500 = <b>R$ 2 255</b>. As prestações vão diminuindo.', a => por(a.t, { html: N('10ª: 500 + 1 755 = 2 255', 'au-medio au-certo-txt') })]
      ]
    }
  };

  // ---------- questões ----------
  const basico = [
    { t: 'R$ 1 500 a juros simples de 2% ao mês, por 10 meses. Os juros são:', a: ['R$ 30', 'R$ 300', 'R$ 1 800', 'R$ 3 000'], c: 1, r: ['J = 1 500 × 0,02 × 10.', '<b>R$ 300</b>.'] },
    { t: 'R$ 1 000 a juros compostos de 10% ao mês, por 2 meses. O montante é:', a: ['R$ 1 200', 'R$ 1 210', 'R$ 1 100', 'R$ 1 221'], c: 1, r: ['M = 1 000 × 1,1².', '<b>R$ 1 210</b>.'] },
    { t: '24% ao ano, em juros simples, equivalem a quanto ao mês?', a: ['2%', '2,4%', '1,8%', '12%'], c: 0, r: ['Simples: divida por 12.', '<b>2% ao mês</b>.'] },
    { t: 'Um montante de R$ 2 600 veio de R$ 2 000 aplicados por 5 meses a juros simples. A taxa mensal foi:', a: ['6%', '3%', '30%', '1,2%'], c: 0, r: ['J = 600. i = 600 ÷ (2 000 × 5) = 0,06.', '<b>6% ao mês</b>.'] },
    { t: 'O gráfico do montante de uma aplicação é uma curva que sobe cada vez mais rápido. Os juros são:', a: ['simples', 'compostos', 'nulos', 'negativos'], c: 1, r: ['Reta = simples; curva que se acentua = <b>compostos</b>.'] },
    { t: 'Quanto rendem R$ 800 a juros simples de 1,5% ao mês em 1 ano?', a: ['R$ 12', 'R$ 144', 'R$ 120', 'R$ 96'], c: 1, r: ['1 ano = 12 meses.', 'J = 800 × 0,015 × 12 = <b>R$ 144</b>.'] },
    { t: 'Uma dívida de R$ 500 cresce 5% ao mês (compostos). Depois de 2 meses, vale:', a: ['R$ 550', 'R$ 551,25', 'R$ 525', 'R$ 600'], c: 1, r: ['500 × 1,05² = 500 × 1,1025.', '<b>R$ 551,25</b>.'] },
    { t: 'A juros simples de 5% ao mês, um capital triplica em:', a: ['40 meses', '60 meses', '20 meses', '15 meses'], c: 0, r: ['Triplicar: juros = 2 × capital → 0,05 · t = 2.', 't = <b>40 meses</b>.'] },
    { t: 'Uma parcela de R$ 330 vence daqui a 1 mês. A 10% ao mês, ela vale hoje:', a: ['R$ 300', 'R$ 297', 'R$ 363', 'R$ 320'], c: 0, r: ['Valor hoje = 330 ÷ 1,1.', '<b>R$ 300</b>.'] },
    { t: 'Em juros compostos, a taxa de 10% ao mês equivale a quanto em 2 meses?', a: ['20%', '21%', '11%', '100%'], c: 1, r: ['1,1² = 1,21.', '<b>21%</b> em 2 meses.'] }
  ];
  const enemNivel = [
    { t: 'Uma TV custa R$ 2 000 à vista ou R$ 1 000 de entrada + R$ 1 100 em 30 dias. A taxa mensal de juros do parcelado é:', a: ['5%', '10%', '11%', '20%', '55%'], c: 1, r: ['Paga 1 000 na hora: fica devendo 1 000.', 'Os 1 000 viram 1 100 em 1 mês: juro de 100.', '100 ÷ 1 000 = <b>10%</b>.'], armadilha: 'Comparar 100 com 2 000 (5%): o juro é sobre o que ficou devendo.' },
    { t: 'Uma aplicação de R$ 10 000 a juros compostos de 1% ao mês, por 12 meses (1,01¹² ≈ 1,127), resulta em:', a: ['R$ 11 200', 'R$ 11 270', 'R$ 12 000', 'R$ 10 127', 'R$ 11 000'], c: 1, r: ['M = 10 000 × 1,127.', '<b>R$ 11 270</b>.'] },
    { t: 'O rendimento médio era R$ 1 250 em 2000, subiu 7,2% até 2010 e deve subir mais 10% até 2020. O valor em 2020 será:', a: ['R$ 1 340', 'R$ 1 349', 'R$ 1 375', 'R$ 1 465', 'R$ 1 474'], c: 4, r: ['Aumentos sucessivos: × 1,072 × 1,1.', '1 250 × 1,072 = 1 340; × 1,1 = <b>R$ 1 474</b> (ENEM 2019).'] },
    { t: 'Quanto é preciso aplicar hoje, a juros compostos de 10% ao ano, para ter R$ 12 100 daqui a 2 anos?', a: ['R$ 10 000', 'R$ 10 100', 'R$ 9 680', 'R$ 11 000', 'R$ 10 890'], c: 0, r: ['C = M ÷ (1 + i)ᵗ = 12 100 ÷ 1,21.', '<b>R$ 10 000</b>.'] },
    { t: 'Uma loja vende em N parcelas sem juros. Com 5 parcelas a mais, cada uma cai R$ 200; com 4 a menos, cada uma sobe R$ 232. Qual é N?', a: ['20', '24', '29', '40', '58'], c: 1, r: ['Valor = N · p = (N + 5)(p − 200) = (N − 4)(p + 232).', 'Da 1ª: p = 40N + 200. Da 2ª: p = 58N − 232.', '40N + 200 = 58N − 232 → <b>N = 24</b> (ENEM 2018).'] },
    { t: 'R$ 4 000 a juros simples de 2,5% ao mês. Em quantos meses o montante chega a R$ 5 000?', a: ['10', '12,5', '8', '25', '40'], c: 0, r: ['J = 1 000 = 4 000 × 0,025 × t = 100t.', 't = <b>10 meses</b>.'] },
    { t: 'Um cartão cobra 12% ao mês. Uma dívida de R$ 1 000 não paga, depois de 3 meses (1,12³ ≈ 1,405), vale cerca de:', a: ['R$ 1 360', 'R$ 1 405', 'R$ 1 120', 'R$ 1 254', 'R$ 1 500'], c: 1, r: ['Compostos: 1 000 × 1,12³.', '≈ <b>R$ 1 405</b>.'] },
    { t: 'Duas aplicações de R$ 1 000 por 2 anos: A, 20% ao ano em juros simples; B, 20% ao ano em juros compostos. A diferença entre os montantes é:', a: ['R$ 0', 'R$ 40', 'R$ 400', 'R$ 440', 'R$ 20'], c: 1, r: ['A: 1 000 × (1 + 0,4) = 1 400. B: 1 000 × 1,2² = 1 440.', 'Diferença: <b>R$ 40</b>.'] },
    { t: 'Um produto custa R$ 1 000 à vista ou 2 parcelas de R$ 520 (a 1ª em 30 dias, a 2ª em 60). Se o dinheiro rende 2% ao mês, o valor de hoje do parcelado é cerca de:', a: ['R$ 1 040', 'R$ 1 010', 'R$ 1 000', 'R$ 980', 'R$ 1 060'], c: 1, r: ['520 ÷ 1,02 ≈ 509,80; 520 ÷ 1,02² ≈ 499,81.', 'Soma ≈ <b>R$ 1 010</b>: um pouco mais caro que à vista.'] },
    { t: 'Financiamento de R$ 60 000 em 100 meses, amortizando R$ 600 por mês, com juros de 1% ao mês sobre o saldo. A 1ª prestação é:', a: ['R$ 1 200', 'R$ 600', 'R$ 1 194', 'R$ 660', 'R$ 6 600'], c: 0, r: ['Juros da 1ª: 1% de 60 000 = 600.', 'Prestação: 600 + 600 = <b>R$ 1 200</b>.'] }
  ];
  const dificil = [
    { t: 'Um produto de R$ 1 500 à vista é vendido em 3 parcelas iguais (a 1ª no ato), com o preço aumentado em 20%. Use √28 ≈ 5,29. A taxa mensal de juros compostos é:', a: ['6,7%', '10%', '20%', '21,5%', '23,3%'], c: 3, r: ['Parcelas: 1 800 ÷ 3 = 600. Pagando 600 na hora, fica devendo 900.', '900 = 600/(1 + i) + 600/(1 + i)². Com x = 1/(1 + i): 2x² + 2x − 3 = 0 → x = (−2 + √28)/4 ≈ 0,8225.', '1 + i ≈ 1,215 → <b>≈ 21,5%</b> (ENEM 2023).'], armadilha: 'Achar que é 20%, a porcentagem que a loja acrescentou no preço.' },
    { t: 'Em quantos anos um capital dobra a juros compostos de 8% ao ano? (log 2 ≈ 0,301; log 1,08 ≈ 0,033)', a: ['9', '12,5', '25', '8', '6'], c: 0, r: ['1,08ᵗ = 2 → t = 0,301 ÷ 0,033 ≈ 9,1.', 'Cerca de <b>9 anos</b> (regra do 72: 72 ÷ 8 = 9).'] },
    { t: 'R$ 202 em 1 mês e R$ 204,02 em 2 meses, a juros compostos de 1% ao mês. O valor à vista é:', a: ['R$ 398,02', 'R$ 400,00', 'R$ 401,94', 'R$ 404,00', 'R$ 406,02'], c: 1, r: ['202 ÷ 1,01 = 200.', '204,02 ÷ 1,01² = 200.', 'Total: <b>R$ 400</b> (ENEM 2019).'] },
    { t: 'Uma taxa de 21% ao bimestre, em juros compostos, equivale a quanto ao mês?', a: ['10,5%', '10%', '11%', '21%', '9,5%'], c: 1, r: ['(1 + i)² = 1,21 → 1 + i = 1,1.', '<b>10% ao mês</b>.'], armadilha: 'Dividir por 2 (10,5%): nos compostos, use a raiz.' },
    { t: 'João deve 12 × R$ 150 no cheque especial e 5 × R$ 80 no cartão. Pode quitar o cheque com 2 parcelas de desconto ou o cartão com 25% de desconto. Um amigo empresta qualquer valor com 25% de juros no total. A opção mais barata é:', a: ['Renegociar tudo em 18 × R$ 125', 'Pegar emprestado para quitar as duas dívidas', 'Pagar todas as parcelas no prazo', 'Pegar emprestado só para o cheque e pagar o cartão em parcelas', 'Pegar emprestado só para o cartão e pagar o cheque em parcelas'], c: 4, r: ['Quitar o cheque: 1 500 → emprestado custa 1 875 (economia de 1 800 − 1 875 = −75: perde). Quitar o cartão: 300 → emprestado custa 375 (economia 400 − 375 = 25: ganha).', 'Só vale emprestar para o cartão: 375 + 1 800 = R$ 2 175, menor que as outras opções (2 250, 2 250, 2 200, 2 275).', 'Resposta: <b>emprestar só para o cartão</b> (ENEM 2009).'] },
    { t: 'Uma aplicação de R$ 5 000 virou R$ 7 200 em 2 anos a juros compostos. A taxa anual foi:', a: ['20%', '22%', '44%', '18%', '24%'], c: 0, r: ['(1 + i)² = 7 200 ÷ 5 000 = 1,44.', '1 + i = 1,2 → <b>20% ao ano</b>.'] },
    { t: 'Financiamento de R$ 180 000 em 360 prestações: cada uma é R$ 500 + 1% de juros sobre o saldo antes do pagamento (o saldo cai R$ 500 por mês). A 10ª prestação é:', a: ['R$ 2 075', 'R$ 2 093', 'R$ 2 138', 'R$ 2 255', 'R$ 2 300'], c: 3, r: ['Antes da 10ª, já foram pagas 9 amortizações: saldo = 180 000 − 4 500 = 175 500.', 'Juros: 1 755. Prestação: 500 + 1 755 = <b>R$ 2 255</b> (ENEM 2015).'], armadilha: 'Contar 10 amortizações em vez de 9, ou responder a 1ª prestação (R$ 2 300).' },
    { t: 'Uma pessoa aplica R$ 1 000 por mês, no fim de cada mês, a 1% ao mês (compostos). Logo depois do 3º depósito, ela tem:', a: ['R$ 3 000', 'R$ 3 030,10', 'R$ 3 060', 'R$ 3 090,90', 'R$ 3 010'], c: 1, r: ['O 1º depósito rendeu 2 meses: 1 000 × 1,01² = 1 020,10. O 2º, 1 mês: 1 010. O 3º acabou de entrar: 1 000.', 'Total: <b>R$ 3 030,10</b>.'] }
  ];

  const md = s => s.split('\n\n').map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
  const Q = (fonte, t, a, c, r, armadilha) => ({ fonte, fixa: true, t: md(t), a, c, r, armadilha });
  const enemReal = [
    Q('ENEM 2019 · Questão 153', 'Segundo o Instituto Brasileiro de Geografia e Estatística (IBGE), o rendimento médio mensal dos trabalhadores brasileiros, no ano 2000, era de R$ 1.250,00. Já o Censo 2010 mostrou que, em 2010, esse valor teve um aumento de 7,2% em relação a 2000. Esse mesmo instituto projeta que, em 2020, o rendimento médio mensal dos trabalhadores brasileiros poderá ser 10% maior do que foi em 2010.\n\nSupondo que as projeções do IBGE se realizem, o rendimento médio mensal dos brasileiros em 2020 será de',
      ['R$ 1.340,00.', 'R$ 1.349,00', 'R$ 1.375,00', 'R$ 1.465,00', 'R$ 1.474,00.'], 4, ['2010: 1 250 × 1,072 = 1 340.', '2020: 1 340 × 1,1 = 1 474.', '<b>R$ 1 474</b>. Resposta: E.'], 'Somar 7,2% + 10% = 17,2% (dá R$ 1 465).'),
    Q('ENEM 2019 · Questão 150', 'Uma pessoa se interessou em adquirir um produto anunciado em uma loja. Negociou com o gerente e conseguiu comprá-lo a uma taxa de juros compostos de 1% ao mês.\nO primeiro pagamento será um mês após a aquisição do produto, e no valor de R$ 202,00. O segundo pagamento será efetuado um mês após o primeiro, e terá o valor de R$ 204,02.\nPara concretizar a compra, o gerente emitirá uma nota fiscal com o valor do produto à vista negociado com o cliente, correspondendo ao financiamento aprovado.\n\nO valor à vista, em real, que deverá constar na nota fiscal é de',
      ['398,02', '400,00', '401,94', '404,00', '406,02'], 1, ['Traga cada parcela para hoje: 202 ÷ 1,01 = 200.', '204,02 ÷ 1,01² = 204,02 ÷ 1,0201 = 200.', '<b>R$ 400</b>. Resposta: B.'], 'Somar as parcelas (406,02) sem descontar os juros.'),
    Q('ENEM 2023 · Questão 161', 'Uma loja vende seus produtos de duas formas: à vista ou financiado em três parcelas mensais iguais. Para definir o valor dessas parcelas nas vendas financiadas, a loja aumenta em 20% o valor do produto à vista e divide esse novo valor por 3. A primeira parcela deve ser paga no ato da compra, e as duas últimas, em 30 e 60 dias após a compra.\n\nUm cliente da loja decidiu comprar, de forma financiada, um produto cujo valor à vista é R$ 1 500,00.\n\nUtilize 5,29 como aproximação para √28.\n\nA taxa mensal de juros compostos praticada nesse financiamento é de',
      ['6,7%', '10%', '20%', '21,5%', '23,3%'], 3, ['Parcelas: 1 500 × 1,2 ÷ 3 = 600. Paga 600 no ato e fica devendo 900.', '900 = 600/(1 + i) + 600/(1 + i)². Com x = 1/(1 + i): 2x² + 2x − 3 = 0 → x = (−2 + √28)/4 ≈ 0,8225.', '1 + i ≈ 1,215 → <b>21,5%</b>. Resposta: D.'], 'Responder 20%: o acréscimo no preço não é a taxa de juros.'),
    Q('ENEM 2018 · Questão 175', 'Uma loja vende automóveis em N parcelas iguais sem juros. No momento de contratar o financiamento, caso o cliente queira aumentar o prazo, acrescentando mais 5 parcelas, o valor de cada uma das parcelas diminui R$200,00, ou se ele quiser diminuir o prazo, com 4 parcelas a menos, o valor de cada uma das parcelas sobe R$ 232,00. Considere ainda que, nas três possibilidades de pagamento, o valor do automóvel é o mesmo, todas são sem juros e não é dado desconto em nenhuma das situações.\n\nNessas condições, qual é a quantidade N de parcelas a serem pagas de acordo com a proposta inicial da loja?',
      ['20', '24', '29', '40', '58'], 1, ['Valor = N · p = (N + 5)(p − 200) → 5p = 200N + 1 000 → p = 40N + 200.', '(N − 4)(p + 232) = N · p → 232N = 4p + 928 → p = 58N − 232.', '40N + 200 = 58N − 232 → <b>N = 24</b>. Resposta: B.']),
    Q('ENEM 2015 · Questão 156', 'Um casal realiza um financiamento imobiliário de R$ 180 000,00, a ser pago em 360 prestações mensais, com taxa de juros efetiva de 1% ao mês. A primeira prestação é paga um mês após a liberação dos recursos e o valor da prestação mensal é de R$ 500,00 mais juro de 1% sobre o saldo devedor (valor devido antes do pagamento). Observe que, a cada pagamento, o saldo devedor se reduz em R$ 500,00 e considere que não há prestação em atraso.\n\nEfetuando o pagamento dessa forma, o valor, em reais, a ser pago ao banco na décima prestação é de',
      ['2 075,00.', '2 093,00.', '2 138,00.', '2 255,00.', '2 300,00.'], 3, ['Antes da 10ª, foram pagas 9 prestações: saldo = 180 000 − 9 × 500 = 175 500.', 'Juros: 1% de 175 500 = 1 755.', 'Prestação: 500 + 1 755 = <b>R$ 2 255</b>. Resposta: D.']),
    Q('ENEM 2009 · Questão 178', 'João deve 12 parcelas de R$ 150,00 referentes ao cheque especial de seu banco e cinco parcelas de R$ 80,00 referentes ao cartão de crédito. O gerente do banco lhe ofereceu duas parcelas de desconto no cheque especial, caso João quitasse esta dívida imediatamente ou, na mesma condição, isto é, quitação imediata, com 25% de desconto na dívida do cartão. João também poderia renegociar suas dívidas em 18 parcelas mensais de R$ 125,00. Sabendo desses termos, José, amigo de João, ofereceu-lhe emprestar o dinheiro que julgasse necessário pelo tempo de 18 meses, com juros de 25% sobre o total emprestado.\n\nA opção que dá a João o menor gasto seria',
      ['Renegociar suas dívidas com o banco.', 'Pegar emprestado de José o dinheiro referente à quitação das duas dívidas.', 'Recusar o empréstimo de José e pagar todas as parcelas pendentes nos devidos prazos.', 'Pegar emprestado de José o dinheiro referente à quitação do cheque especial e pagar as parcelas do cartão de crédito.', 'Pegar emprestado de José o dinheiro referente à quitação do cartão de crédito e pagar as parcelas do cheque especial.'], 4,
      ['Sem fazer nada: 1 800 + 400 = 2 200. Renegociar: 18 × 125 = 2 250.', 'Quitar o cheque custa 1 500, emprestado vira 1 875 (pior que 1 800). Quitar o cartão custa 300, emprestado vira 375 (melhor que 400).', 'Melhor: emprestar só para o cartão → 375 + 1 800 = <b>R$ 2 175</b>. Resposta: E.'])
  ];
  const final = [basico[1], basico[8], enemNivel[0], enemNivel[3], enemNivel[7], dificil[1], dificil[3], dificil[5], enemReal[1], enemReal[4]];

  cursoMM.cursos.juros = {
    rotulo: 'Matemática · Módulo 2 · Curso completo',
    titulo: 'Juros simples e compostos',
    abre: 'Juros simples e compostos, taxas equivalentes, tempo com logaritmo, valor de hoje, parcelamentos e financiamentos: com simulações e questões reais do ENEM.',
    etapas: [
      { id: 'base', tipo: 'aula', grupo: 'Aprender', icone: '💳', nome: 'Base: a aula interativa', min: 12 },
      { id: 'c1', tipo: 'capitulo', grupo: 'Aprender', icone: '📏', nome: 'Juros simples', min: 14 },
      { id: 'c2', tipo: 'capitulo', grupo: 'Aprender', icone: '❄️', nome: 'Juros compostos', min: 16 },
      { id: 'c3', tipo: 'capitulo', grupo: 'Aprender', icone: '⏳', nome: 'Taxas equivalentes e tempo', min: 16 },
      { id: 'c4', tipo: 'capitulo', grupo: 'Aprender', icone: '🏠', nome: 'Parcelas e financiamentos', min: 18 },
      { id: 'n1', tipo: 'lista', grupo: 'Praticar', icone: '🟢', nome: 'Nível 1 · Básico', sobre: 'Para fixar as fórmulas.', min: 16, questoes: basico.map(q => ({ ...q, nivel: 'Básico' })) },
      { id: 'n2', tipo: 'lista', grupo: 'Praticar', icone: '🟡', nome: 'Nível 2 · ENEM', sobre: 'No estilo e na dificuldade média do ENEM.', min: 25, questoes: enemNivel.map(q => ({ ...q, nivel: 'Nível ENEM' })) },
      { id: 'n3', tipo: 'lista', grupo: 'Praticar', icone: '🔴', nome: 'Nível 3 · ENEM difícil', sobre: 'As que separam as notas altas.', min: 30, questoes: dificil.map(q => ({ ...q, nivel: 'ENEM difícil' })) },
      { id: 'enem', tipo: 'lista', grupo: 'ENEM de verdade', icone: '📄', nome: 'Questões reais do ENEM', sobre: '6 questões das provas do INEP (2009 a 2023), com resolução passo a passo.', min: 30, questoes: enemReal },
      { id: 'final', tipo: 'revisao', grupo: 'Fechar', icone: '🏁', nome: 'Revisão e teste final', min: 22, questoes: final }
    ],
    capitulos,
    filmes
  };
})();
