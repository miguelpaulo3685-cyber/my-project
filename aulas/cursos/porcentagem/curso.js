// Curso de Porcentagem (Matemática · Módulo 2). Conteúdo próprio do M&M Estudos.
// Questões reais do ENEM: provas do INEP (2024 e 2025), resoluções nossas.
(() => {
  const br = (n, c = 2) => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: c });
  const reais = n => 'R$ ' + Number(n).toLocaleString('pt-BR', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const mdc = (a, b) => (b ? mdc(b, a % b) : a);

  // ---------- simulações dos capítulos ----------
  const capitulos = {
    // Cap. 1: conversor porcentagem / fração / decimal, com a grade de 100 quadradinhos
    c1(raiz) {
      const r = $(raiz, 'c1-p'), grades = $(raiz, 'c1-grades');
      const desenhar = () => {
        const p = Number(r.value);
        $(raiz, 'c1-o').textContent = br(p, 1) + '%';
        $(raiz, 'c1-pct').textContent = br(p, 1) + '%';
        $(raiz, 'c1-dec').textContent = br(p / 100, 4);
        const num = Math.round(p * 10), den = 1000, d = mdc(num, den) || 1;
        $(raiz, 'c1-fr').textContent = num === 0 ? '0' : `${num / d}/${den / d}`;
        const cheias = Math.min(200, p);
        grades.innerHTML = [0, 1].filter(g => g === 0 || p > 100).map(g => `<div class="cr-grade100">${Array.from({ length: 100 }, (_, k) => {
          const v = g * 100 + k + 1;
          return `<i class="${v <= Math.floor(cheias) ? (g ? 'extra' : 'on') : ''}"></i>`;
        }).join('')}</div>`).join('');
        const recados = { 50: 'Metade: 1/2. Divida por 2.', 25: 'Um quarto: metade da metade.', 20: 'Um quinto: divida por 5.', 12.5: 'Um oitavo: metade de 25%.', 75: 'Três quartos: tudo menos um quarto.', 150: 'Mais que o todo: 1,5 vez. Um quadrado inteiro e mais meio.', 0.5: 'Meio por cento: 5 em cada 1.000.', 100: 'O todo: 100% = 1.' };
        $(raiz, 'c1-recado').textContent = recados[p] || (p > 100 ? `${br(p, 1)}% é mais que o todo: ${br(p / 100, 3)} vezes.` : `${br(p, 1)} em cada 100.`);
      };
      r.addEventListener('input', desenhar);
      $(raiz, 'c1-atalhos').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) { r.value = b.dataset.p; desenhar(); } });
      desenhar();
    },

    // Cap. 2: parte, todo e taxa
    c2(raiz) {
      let modo = 'parte';
      const a = $(raiz, 'c2-a'), b = $(raiz, 'c2-b');
      const rotulos = { parte: ['Taxa (%)', 'Todo'], taxa: ['Parte', 'Todo'], todo: ['Parte', 'Taxa (%)'] };
      const iniciais = { parte: [35, 240], taxa: [28, 80], todo: [12, 30] };
      const desenhar = () => {
        const x = Number(a.value), y = Number(b.value);
        let conta = '', parte = 0, todo = 1, recado = '';
        if (modo === 'parte') { parte = x / 100 * y; todo = y; conta = `${br(x)}% de ${br(y)} = ${br(x / 100, 4)} × ${br(y)} = ${br(parte)}`; recado = `1% de ${br(y)} é ${br(y / 100)}. Vezes ${br(x)} dá ${br(parte)}.`; }
        if (modo === 'taxa') { parte = x; todo = y; const t = y ? x / y * 100 : 0; conta = `${br(x)} ÷ ${br(y)} = ${br(y ? x / y : 0, 4)} = ${br(t)}%`; recado = 'Parte dividida pelo todo. O todo é quem vem depois do "de" na pergunta.'; }
        if (modo === 'todo') { parte = x; todo = y ? x / (y / 100) : 0; conta = `${br(x)} ÷ ${br(y / 100, 4)} = ${br(todo)}`; recado = y ? `Se ${br(y)}% valem ${br(x)}, então 1% vale ${br(x / y, 3)} e 100% valem ${br(todo)}.` : 'A taxa não pode ser zero.'; }
        const f = todo ? Math.max(0, Math.min(1, parte / todo)) : 0;
        $(raiz, 'c2-parte').style.width = (f * 100) + '%'; $(raiz, 'c2-resto').style.width = ((1 - f) * 100) + '%';
        $(raiz, 'c2-parte').textContent = f > .12 ? 'parte' : ''; $(raiz, 'c2-resto').textContent = 1 - f > .12 ? 'resto do todo' : '';
        $(raiz, 'c2-conta').textContent = conta; $(raiz, 'c2-recado').textContent = recado;
      };
      $(raiz, 'c2-modos').addEventListener('click', e => {
        const bt = e.target.closest('[data-modo]'); if (!bt) return;
        modo = bt.dataset.modo;
        $(raiz, 'c2-modos').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === bt));
        $(raiz, 'c2-l-a').firstChild.textContent = rotulos[modo][0]; $(raiz, 'c2-l-b').firstChild.textContent = rotulos[modo][1];
        [a.value, b.value] = iniciais[modo];
        desenhar();
      });
      a.addEventListener('input', desenhar); b.addEventListener('input', desenhar);
      desenhar();
    },

    // Cap. 3: cadeia de aumentos e descontos
    c3(raiz) {
      const r = $(raiz, 'c3-p'); let passos = [];
      const sinal = p => (p > 0 ? '+' : p < 0 ? '−' : '') + Math.abs(p) + '%';
      const desenhar = () => {
        $(raiz, 'c3-o').textContent = sinal(Number(r.value));
        const fator = passos.reduce((f, p) => f * (1 + p / 100), 1), total = (fator - 1) * 100, soma = passos.reduce((s, p) => s + p, 0);
        $(raiz, 'c3-cadeia').innerHTML = passos.length ? '<span>R$ 100</span>' + passos.map(p => ` × <span class="${p > 0 ? 'sobe' : 'desce'}">${br(1 + p / 100, 2)}</span>`).join('') + ` = <span>${reais(Math.round(100 * fator * 100) / 100)}</span>` : '<span>Aplique uma mudança</span>';
        $(raiz, 'c3-preco').textContent = reais(Math.round(100 * fator * 100) / 100);
        $(raiz, 'c3-fator').textContent = br(fator, 4);
        $(raiz, 'c3-total').textContent = (total > 0 ? '+' : total < 0 ? '−' : '') + br(Math.abs(total), 2) + '%';
        $(raiz, 'c3-recado').textContent = passos.length < 2 ? 'Aplique duas ou mais mudanças e compare com a soma das porcentagens.'
          : Math.abs(total - soma) < 1e-9 ? 'Aqui a soma bateu por acaso. Tente +20% e depois −20%.'
          : `Somando as porcentagens daria ${sinal(soma)}, mas o certo é ${(total > 0 ? '+' : '−') + br(Math.abs(total), 2)}%: cada mudança é calculada sobre o valor que já mudou.`;
      };
      r.addEventListener('input', desenhar);
      $(raiz, 'c3-add').addEventListener('click', () => { if (passos.length < 6 && Number(r.value) !== 0) passos.push(Number(r.value)); desenhar(); });
      $(raiz, 'c3-limpar').addEventListener('click', () => { passos = []; desenhar(); });
      desenhar();
    },

    // Cap. 4: antes e depois
    c4(raiz) {
      const a = $(raiz, 'c4-a'), d = $(raiz, 'c4-d');
      const desenhar = () => {
        const A = Number(a.value), D = Number(d.value), max = Math.max(A, D);
        $(raiz, 'c4-oa').textContent = A; $(raiz, 'c4-od').textContent = D;
        $(raiz, 'c4-ba').style.width = (100 * A / max) + '%'; $(raiz, 'c4-bd').style.width = (100 * D / max) + '%';
        $(raiz, 'c4-va').textContent = A; $(raiz, 'c4-vd').textContent = D;
        const ida = (D - A) / A * 100, volta = (A - D) / D * 100;
        const s = v => (v > 0 ? '+' : v < 0 ? '−' : '') + br(Math.abs(v), 1) + '%';
        $(raiz, 'c4-dif').textContent = br(Math.abs(D - A));
        $(raiz, 'c4-ida').textContent = s(ida); $(raiz, 'c4-volta').textContent = s(volta);
        $(raiz, 'c4-recado').textContent = A === D ? 'Sem mudança: 0% para os dois lados.'
          : `De ${A} para ${D}: ${s(ida)} (base ${A}). Para voltar de ${D} a ${A}: ${s(volta)} (base ${D}). Mesma diferença, bases diferentes.`;
      };
      a.addEventListener('input', desenhar); d.addEventListener('input', desenhar);
      desenhar();
    },

    // Cap. 5: grupo dentro de grupo (modelo de área)
    c5(raiz) {
      const g = $(raiz, 'c5-g'), s = $(raiz, 'c5-s');
      const desenhar = () => {
        const G = Number(g.value), S = Number(s.value), T = G * S / 100;
        $(raiz, 'c5-og').textContent = G + '%'; $(raiz, 'c5-os').textContent = S + '%';
        $(raiz, 'c5-faixa').style.width = G + '%';
        $(raiz, 'c5-miolo').style.width = G + '%'; $(raiz, 'c5-miolo').style.height = S + '%';
        $(raiz, 'c5-conta').textContent = `${br(S / 100)} × ${br(G / 100)} = ${br(T / 100, 4)} → ${br(T, 2)}% do total`;
        $(raiz, 'c5-recado').textContent = `${S}% de um grupo que é ${G}% do total = ${br(T, 2)}% do total. A área verde é essa parte.`;
      };
      g.addEventListener('input', desenhar); s.addEventListener('input', desenhar);
      desenhar();
    },

    // Cap. 6: comparador de ofertas
    c6(raiz) {
      const n = $(raiz, 'c6-n'), pr = $(raiz, 'c6-pr');
      const desenhar = () => {
        const N = Number(n.value), P = Number(pr.value), cheio = N * P;
        $(raiz, 'c6-on').textContent = N; $(raiz, 'c6-on2').textContent = N; $(raiz, 'c6-opr').textContent = reais(P);
        const ofertas = [
          ['Sem oferta', cheio],
          ['25% de desconto em cada', cheio * 0.75],
          ['Leve 3, pague 2', (N - Math.floor(N / 3)) * P],
          ['2ª unidade pela metade', (Math.ceil(N / 2) + Math.floor(N / 2) * 0.5) * P],
          ['Leve 4, pague 3', (N - Math.floor(N / 4)) * P]
        ];
        const melhor = Math.min(...ofertas.map(o => o[1]));
        $(raiz, 'c6-tabela').innerHTML = '<tr><th>Oferta</th><th>Você paga</th><th>Desconto</th></tr>' + ofertas.map(([nome, v]) =>
          `<tr${v === melhor && v < cheio ? ' style="font-weight:700;color:var(--certo)"' : ''}><td>${nome}</td><td>${reais(v)}</td><td>${br((1 - v / cheio) * 100, 1)}%</td></tr>`).join('');
        const ganhadoras = ofertas.filter(o => o[1] === melhor && o[1] < cheio).map(o => o[0]);
        $(raiz, 'c6-recado').textContent = ganhadoras.length ? `Levando ${N}, a melhor é: ${ganhadoras.join(' ou ')}.` : 'Levando só isso, nenhuma oferta ajuda.';
      };
      n.addEventListener('input', desenhar); pr.addEventListener('input', desenhar);
      desenhar();
    }
  };

  // ---------- filminhos dos capítulos (aulasMM.filme): a ideia de cada parte do texto, em movimento ----------
  const { ator, por } = aulasMM;
  const N = (t, cls = '') => `<span class="au-numero ${cls}">${t}</span>`;
  const COR = { azul: '#3f87c9', verde: '#2f9e6a', vermelho: '#c94b4b', amarelo: '#c9971d', roxo: '#8a55c9', cinza: '#7d7d84' };
  // barra que cresce da esquerda: x e y em % do palco, largura em %
  const barra = (p, txt, x, y, larg, cor, alto = 26) => {
    const b = ator(p, txt, x, y, 'au-barra-filme');
    b.style.cssText += `;width:${larg}%;height:${alto}px;line-height:${alto}px;background:${cor};transform:translate(0,-50%)`;
    return b;
  };
  const largura = (b, larg, txt, cor) => { b.style.width = larg + '%'; if (txt !== undefined) por(b, { html: txt }); if (cor) b.style.background = cor; };
  const grade = (p, x, y, cel = 11) => ator(p, `<div class="au-grade-filme" style="grid-template-columns:repeat(10, var(--au-cel));--au-cel:${cel}px;gap:2px">${'<b></b>'.repeat(100)}</div>`, x, y);
  const pinta = (g, teste, cls = 'au-on', passo = 18) => [...g.querySelectorAll('b')].forEach((c, k) => { if (teste(k)) setTimeout(() => { c.className = cls; }, (aulasMM.calmo ? 0 : k * passo)); });
  const texto = (p, t, x, y, cls = 'au-medio') => ator(p, N(t, cls), x, y);
  const some = el => por(el, { o: 0 });

  const filmes = {
    // ----- Capítulo 1 -----
    'tres-formas': {
      montar(p) { return { g: grade(p, 28, 50), t: texto(p, '100 quadradinhos', 72, 30), u: por(texto(p, '', 72, 62, 'au-pequeno'), { o: 0 }) }; },
      passos: [
        [2200, 'O inteiro: <b>100 quadradinhos</b>.'],
        [2800, 'Pinte <b>40</b> deles: 40 em cada 100 = <b>40%</b>.', a => { pinta(a.g, k => k < 40); por(a.t, { html: N('40%', 'au-medio au-cor-d') }); }],
        [2800, 'Como fração: <b>40/100</b>, que simplifica para <b>2/5</b> (dois de cada cinco).', a => { por(a.u, { o: 1, html: N('= 40/100 = 2/5', 'au-medio') }); }],
        [3000, 'Como decimal: <b>0,4</b>. Três roupas do mesmo número: 40% = 2/5 = 0,4.', a => { por(a.t, { html: N('40% = 2/5 = 0,4', 'au-medio au-certo-txt') }); some(a.u); }]
      ]
    },
    'mais-de-cem': {
      montar(p) { return { g1: grade(p, 22, 46, 8), g2: por(grade(p, 52, 46, 8), { o: .35 }), t: texto(p, 'antes: 10 mil', 82, 30, 'au-pequeno'), u: por(texto(p, '', 82, 62, 'au-pequeno'), { o: 0 }) }; },
      passos: [
        [2400, 'Uma cidade tinha <b>10 mil</b> habitantes: um quadrado inteiro, 100%.', a => pinta(a.g1, () => true, 'au-on', 6)],
        [3000, 'Passou a ter <b>15 mil</b>: mais <b>meio quadrado</b>.', a => { por(a.g2, { o: 1 }); pinta(a.g2, k => k < 50, 'au-on2', 12); por(a.t, { html: N('agora: 15 mil', 'au-pequeno') }); }],
        [3200, 'A população atual <b>é 150%</b> da antiga (1,5 vez)…', a => por(a.u, { o: 1, html: N('é 150% = 1,5', 'au-medio au-cor-d') })],
        [3400, '…e ela <b>cresceu 50%</b>. "É 150% de" e "cresceu 50%" dizem a mesma coisa.', a => por(a.t, { html: N('cresceu 50%', 'au-medio au-certo-txt') })]
      ]
    },
    // ----- Capítulo 2 -----
    decompor: {
      montar(p) {
        return { base: barra(p, '240 = 100%', 6, 18, 80, COR.cinza), b10: barra(p, '', 6, 42, 0, COR.azul), b25: barra(p, '', 6, 62, 0, COR.amarelo), t: por(texto(p, '', 50, 86), { o: 0 }) };
      },
      passos: [
        [2200, 'Quanto é <b>35% de 240</b>? Sem calculadora: quebre 35% em pedaços fáceis.'],
        [2600, '<b>10%</b> de 240: divida por 10 → <b>24</b>.', a => largura(a.b10, 8, '10% = 24')],
        [2600, '<b>25%</b> de 240: metade da metade → <b>60</b>.', a => largura(a.b25, 20, '25% = 60')],
        [3200, '35% = 25% + 10% → 60 + 24 = <b>84</b>.', a => { largura(a.b25, 28, '35% = 84', COR.verde); some(a.b10); por(a.t, { o: 1, html: N('35% de 240 = 84', 'au-medio au-certo-txt') }); }]
      ]
    },
    unidade: {
      montar(p) { return { g: grade(p, 30, 50), t: texto(p, '30% = 12 alunos', 72, 34), u: por(texto(p, '', 72, 64, 'au-medio'), { o: 0 }) }; },
      passos: [
        [2600, '<b>30%</b> de uma turma são <b>12 alunos</b>. Quantos alunos tem a turma?', a => pinta(a.g, k => k < 30)],
        [2800, 'Divida por 3: <b>10% = 4 alunos</b> (cada linha de 10 quadradinhos).', a => { pinta(a.g, k => k < 30); pinta(a.g, k => k < 10, 'au-on2', 30); por(a.u, { o: 1, html: N('10% = 4', 'au-medio au-cor-u') }); }],
        [3200, 'Dez linhas formam o todo: <b>100% = 40 alunos</b>.', a => { pinta(a.g, () => true, 'au-on', 5); por(a.t, { html: N('100% = 40', 'au-medio au-certo-txt') }); por(a.u, { html: N('todo = 12 ÷ 0,3', 'au-pequeno') }); }]
      ]
    },
    // ----- Capítulo 3 -----
    'sobe-desce': {
      montar(p) { const a = { m: ator(p, '', 56, 38, 'au-marca-cem'), b: barra(p, 'R$ 100', 6, 38, 50, COR.azul, 30), t: texto(p, 'R$ 100 = 100%', 50, 76) }; return a; },
      passos: [
        [2200, 'Preço de <b>R$ 100</b>. A linha tracejada marca os 100%.'],
        [2800, '<b>+20%</b>: × 1,2 → <b>R$ 120</b>.', a => { largura(a.b, 60, 'R$ 120', COR.vermelho); por(a.t, { html: N('100 × 1,2 = 120', 'au-medio') }); }],
        [3000, '<b>−20%</b> agora é sobre 120: perde R$ 24, e não R$ 20. × 0,8 → <b>R$ 96</b>.', a => { largura(a.b, 48, 'R$ 96', COR.verde); por(a.t, { html: N('120 × 0,8 = 96', 'au-medio') }); }],
        [3200, 'Fatores: 1,2 × 0,8 = <b>0,96</b>. Perdeu <b>4%</b>: não volta para 100.', a => por(a.t, { html: N('1,2 × 0,8 = 0,96 → −4%', 'au-medio au-certo-txt') })]
      ]
    },
    'dois-descontos': {
      montar(p) { return { b: barra(p, 'R$ 100', 6, 34, 70, COR.azul, 30), t: texto(p, 'desconto de 20% e depois 10%', 50, 74, 'au-pequeno') }; },
      passos: [
        [2200, 'R$ 100 com <b>20%</b> de desconto e depois mais <b>10%</b>. É 30%?'],
        [2600, '20% de desconto: × 0,8 → <b>R$ 80</b>.', a => largura(a.b, 56, 'R$ 80')],
        [2800, '10% de desconto sobre os 80: × 0,9 → <b>R$ 72</b>.', a => largura(a.b, 50.4, 'R$ 72', COR.verde)],
        [3200, '0,8 × 0,9 = 0,72: desconto único de <b>28%</b>, e não 30%.', a => por(a.t, { html: N('0,8 × 0,9 = 0,72 → 28%', 'au-medio au-certo-txt') })]
      ]
    },
    potencia: {
      montar(p) { return { bs: [0, 1, 2, 3].map(k => barra(p, '', 6, 16 + k * 20, 0, [COR.cinza, COR.azul, COR.roxo, COR.verde][k], 22)), t: por(texto(p, '', 78, 50, 'au-medio'), { o: 0 }) }; },
      passos: [
        [2200, '<b>R$ 1.000</b> crescendo <b>10% ao ano</b>.', a => largura(a.bs[0], 40, '1.000')],
        [2400, 'Ano 1: × 1,1 → <b>1.100</b>.', a => largura(a.bs[1], 44, '1.100')],
        [2400, 'Ano 2: × 1,1 de novo, sobre 1.100 → <b>1.210</b> (cresceu 110, e não 100).', a => largura(a.bs[2], 48.4, '1.210')],
        [2600, 'Ano 3: → <b>1.331</b>.', a => largura(a.bs[3], 53.2, '1.331')],
        [3200, 'Três anos: 1,1 × 1,1 × 1,1 = <b>1,1³ = 1,331</b> → cresceu <b>33,1%</b>, e não 30%.', a => por(a.t, { o: 1, html: N('1,1³ = 1,331', 'au-medio au-certo-txt') })]
      ]
    },
    // ----- Capítulo 4 -----
    'base-muda': {
      montar(p) { return { a: barra(p, 'antes: 80', 6, 22, 48, COR.azul), d: barra(p, 'depois: 100', 6, 46, 60, COR.vermelho), t: texto(p, 'diferença: 20', 50, 78) }; },
      passos: [
        [2400, 'De <b>80</b> para <b>100</b>: diferença de 20.'],
        [3000, 'Na ida, a base é o 80: 20 ÷ 80 = <b>+25%</b>.', a => { a.a.style.outline = '3px solid #e9b949'; por(a.t, { html: N('20 ÷ 80 = +25%', 'au-medio au-cor-d') }); }],
        [3000, 'Na volta, de 100 para 80, a base é o 100: 20 ÷ 100 = <b>−20%</b>.', a => { a.a.style.outline = ''; a.d.style.outline = '3px solid #e9b949'; por(a.t, { html: N('20 ÷ 100 = −20%', 'au-medio') }); }],
        [3000, 'Mesma diferença, bases diferentes, porcentagens diferentes. A base é sempre o valor de <b>referência</b>.', a => { a.d.style.outline = ''; por(a.t, { html: N('base = valor antigo', 'au-medio au-certo-txt') }); }]
      ]
    },
    voltar: {
      montar(p) { return { f: barra(p, 'R$ 150 (depois de +25%)', 6, 20, 75, COR.cinza), e: barra(p, '', 6, 46, 0, COR.vermelho), c: barra(p, '', 6, 70, 0, COR.verde) }; },
      passos: [
        [2600, 'Depois de um aumento de <b>25%</b>, custa <b>R$ 150</b>. Quanto custava antes?'],
        [3000, '✗ Tirar 25% de 150 dá <b>R$ 112,50</b>. Errado: o aumento foi sobre o preço antigo, não sobre 150.', a => largura(a.e, 56.25, '150 − 25% = 112,50 ✗')],
        [3200, '✓ Divida pelo fator: 150 ÷ 1,25 = <b>R$ 120</b>. Confira: 120 × 1,25 = 150.', a => largura(a.c, 60, '150 ÷ 1,25 = 120 ✓')]
      ]
    },
    lucro: {
      montar(p) { return { c: barra(p, 'custo R$ 80', 6, 24, 48, COR.azul), v: barra(p, 'venda R$ 100', 6, 48, 60, COR.amarelo), t: texto(p, 'lucro: R$ 20', 50, 78) }; },
      passos: [
        [2400, 'Custa <b>R$ 80</b> e é vendido por <b>R$ 100</b>. Lucro: R$ 20.'],
        [3000, 'Lucro <b>sobre o custo</b>: 20 ÷ 80 = <b>25%</b> (o mais comum).', a => { a.c.style.outline = '3px solid #e9b949'; por(a.t, { html: N('20 ÷ 80 = 25%', 'au-medio au-cor-d') }); }],
        [3000, 'Lucro <b>sobre a venda</b>: 20 ÷ 100 = <b>20%</b>. O enunciado diz qual base usar.', a => { a.c.style.outline = ''; a.v.style.outline = '3px solid #e9b949'; por(a.t, { html: N('20 ÷ 100 = 20%', 'au-medio') }); }]
      ]
    },
    // ----- Capítulo 5 -----
    subgrupo: {
      montar(p) { return { g: grade(p, 30, 50), t: texto(p, '100 pessoas', 74, 32), u: por(texto(p, '', 74, 64, 'au-medio'), { o: 0 }) }; },
      passos: [
        [2200, 'Cada quadradinho é 1% das pessoas.'],
        [2800, '<b>60%</b> votaram: as 6 primeiras colunas.', a => { pinta(a.g, k => k % 10 < 6); por(a.t, { html: N('60% votaram', 'au-medio au-cor-d') }); }],
        [3000, 'Desses, <b>40%</b> votaram em X: 4 das 10 linhas dentro das colunas azuis.', a => pinta(a.g, k => k % 10 < 6 && Math.floor(k / 10) < 4, 'au-on2', 30)],
        [3200, 'Amarelo: 6 × 4 = <b>24 quadradinhos</b> → 0,4 × 0,6 = <b>24%</b> do total.', a => por(a.u, { o: 1, html: N('0,4 × 0,6 = 24%', 'au-medio au-certo-txt') })]
      ]
    },
    ponderada: {
      montar(p) {
        const pessoas = (n, ok, y) => ator(p, `<div style="display:grid;grid-template-columns:repeat(20,9px);gap:2px">${Array.from({ length: n }, (_, k) => `<i style="width:9px;height:9px;border-radius:50%;background:${k < ok ? COR.verde : 'var(--borda)'}"></i>`).join('')}</div>`, 50, y);
        return { a: pessoas(40, 32, 22), ta: texto(p, 'Turma A: 40 alunos, 80%', 50, 6, 'au-pequeno'), b: pessoas(10, 3, 56), tb: texto(p, 'Turma B: 10 alunos, 30%', 50, 46, 'au-pequeno'), t: texto(p, '', 50, 82) };
      },
      passos: [
        [2600, 'Turma A: <b>32 de 40</b> aprovados (80%). Turma B: <b>3 de 10</b> (30%).'],
        [3000, '✗ Média simples: (80 + 30) ÷ 2 = 55%. Errado: a turma A tem 4 vezes mais gente.', a => por(a.t, { html: N('(80 + 30) ÷ 2 = 55% ✗', 'au-medio au-errado-txt') })],
        [3400, '✓ Conte as pessoas: 32 + 3 = <b>35 aprovados de 50</b> → <b>70%</b>.', a => por(a.t, { html: N('35 ÷ 50 = 70% ✓', 'au-medio au-certo-txt') })]
      ]
    },
    // ----- Capítulo 6 -----
    pp: {
      montar(p) { return { a: barra(p, '8%', 6, 26, 32, COR.azul), b: barra(p, '', 6, 50, 0, COR.vermelho), t: texto(p, 'desemprego', 50, 80, 'au-pequeno') }; },
      passos: [
        [2200, 'O desemprego era <b>8%</b>.'],
        [2600, 'Passou para <b>10%</b>.', a => largura(a.b, 40, '10%')],
        [3000, 'Diferença simples: <b>2 pontos percentuais</b>.', a => por(a.t, { html: N('10 − 8 = 2 p.p.', 'au-medio au-cor-d') })],
        [3200, 'Em relação ao que era: 2 ÷ 8 = <b>25%</b>. As duas frases estão certas.', a => por(a.t, { html: N('2 ÷ 8 = +25%', 'au-medio au-certo-txt') })]
      ]
    },
    poder: {
      montar(p) {
        const sacola = n => `<div style="display:flex;gap:4px">${'🍞'.repeat(n)}</div>`;
        return { s: ator(p, `<span style="font-size:20px">${sacola(10)}</span>`, 50, 30), t: texto(p, 'R$ 100 · pão a R$ 10', 50, 62, 'au-pequeno'), u: por(texto(p, '', 50, 84, 'au-medio'), { o: 0 }) };
      },
      passos: [
        [2400, 'Com <b>R$ 100</b>, e o pão a R$ 10, você compra <b>10 pães</b>.'],
        [3000, 'Os preços sobem <b>25%</b>: o pão vai a R$ 12,50. Agora R$ 100 compram <b>8 pães</b>.', a => { por(a.s, { html: '<span style="font-size:20px"><div style="display:flex;gap:4px">' + '🍞'.repeat(8) + '</div></span>' }); por(a.t, { html: N('R$ 100 · pão a R$ 12,50', 'au-pequeno') }); }],
        [3200, 'Perdeu 2 de 10 = <b>20%</b> do poder de compra (1 ÷ 1,25 = 0,8), e não 25%.', a => por(a.u, { o: 1, html: N('1 ÷ 1,25 = 0,8 → −20%', 'au-medio au-certo-txt') })]
      ]
    }
  };

  // ---------- questões ----------
  // t: enunciado · a: alternativas · c: índice da certa · r: passos da resolução · armadilha: o erro mais comum
  const basico = [
    { t: 'Quanto é 20% de 150?', a: ['15', '20', '30', '130'], c: 2, r: ['20% = 1/5.', '150 ÷ 5 = <b>30</b>.'] },
    { t: 'Qual a forma decimal de 7%?', a: ['7,0', '0,7', '0,07', '0,007'], c: 2, r: ['7% = 7 ÷ 100.', 'A vírgula anda duas casas para a esquerda: <b>0,07</b>.'], armadilha: 'Escrever 0,7, que é 70%.' },
    { t: '3/5 corresponde a quanto por cento?', a: ['35%', '53%', '60%', '65%'], c: 2, r: ['3 ÷ 5 = 0,6.', '0,6 × 100 = <b>60%</b>.'] },
    { t: 'Uma camisa de R$ 60 está com 25% de desconto. Quanto ela custa?', a: ['R$ 15', 'R$ 35', 'R$ 45', 'R$ 48'], c: 2, r: ['Com 25% de desconto, paga 75%.', '0,75 × 60 = <b>R$ 45</b>.'], armadilha: 'Responder R$ 15, que é o valor do desconto, e não o preço.' },
    { t: 'Numa turma de 40 alunos, 14 são canhotos. Qual a porcentagem de canhotos?', a: ['14%', '28%', '35%', '40%'], c: 2, r: ['Parte ÷ todo = 14 ÷ 40 = 0,35.', '<b>35%</b>.'] },
    { t: '30% de um número é 24. Que número é esse?', a: ['7,2', '54', '72', '80'], c: 3, r: ['30% valem 24, então 10% valem 8.', '100% valem 80. <b>80</b>.'], armadilha: 'Calcular 30% de 24 (7,2) em vez de achar o todo.' },
    { t: 'Um salário de R$ 2.000 teve aumento de 8%. Qual o novo salário?', a: ['R$ 2.008', 'R$ 2.080', 'R$ 2.160', 'R$ 2.800'], c: 2, r: ['Fator de aumento: 1,08.', '2.000 × 1,08 = <b>R$ 2.160</b>.'] },
    { t: 'Quanto é 0,5% de 4.000?', a: ['2', '20', '200', '2.000'], c: 1, r: ['0,5% = 0,005.', '0,005 × 4.000 = <b>20</b>.'] },
    { t: 'Qual o fator que representa um desconto de 12%?', a: ['0,12', '0,88', '1,12', '0,98'], c: 1, r: ['Desconto de 12%: sobra 100% − 12% = 88%.', 'Fator <b>0,88</b>.'] },
    { t: 'Quanto é 8% de 25?', a: ['0,2', '2', '3,125', '20'], c: 1, r: ['Troque a ordem: 8% de 25 = 25% de 8.', '25% de 8 = 8 ÷ 4 = <b>2</b>.'] },
    { t: 'A população de uma cidade passou de 50 mil para 60 mil. Qual foi o crescimento percentual?', a: ['10%', '16,7%', '20%', '83%'], c: 2, r: ['Diferença: 10 mil. Base: o valor antigo, 50 mil.', '10 ÷ 50 = 0,2 = <b>20%</b>.'], armadilha: 'Dividir por 60 mil (o valor novo) e achar 16,7%.' },
    { t: 'Uma prova tem 45 questões. Quem acerta 60% acerta quantas?', a: ['18', '25', '27', '30'], c: 2, r: ['60% = 0,6.', '0,6 × 45 = <b>27</b>.'] }
  ];
  const enemNivel = [
    { t: 'Um produto subiu 20% e, em seguida, teve um desconto de 20%. Em relação ao preço inicial, o preço final é:', a: ['igual', '4% menor', '4% maior', '2% menor', '20% menor'], c: 1, r: ['Fatores: 1,2 (aumento) e 0,8 (desconto).', '1,2 × 0,8 = 0,96 → sobra 96% do preço inicial.', 'O preço ficou <b>4% menor</b>.'], armadilha: 'Achar que um anula o outro.' },
    { t: 'Depois de um aumento de 15%, uma mensalidade passou a custar R$ 460. Qual era o valor antes do aumento?', a: ['R$ 391,00', 'R$ 395,00', 'R$ 400,00', 'R$ 445,00', 'R$ 529,00'], c: 2, r: ['Antes × 1,15 = 460.', 'Antes = 460 ÷ 1,15 = <b>R$ 400,00</b>.'], armadilha: 'Tirar 15% de 460 (dá R$ 391): o aumento foi sobre o valor antigo, e não sobre 460.' },
    { t: 'Em uma pesquisa, 70% dos entrevistados disseram usar transporte público. Desses, 40% usam metrô. Que porcentagem do total de entrevistados usa metrô?', a: ['28%', '30%', '40%', '42%', '110%'], c: 0, r: ['"Desses" = subgrupo: multiplique.', '0,40 × 0,70 = 0,28 → <b>28%</b> do total.'] },
    { t: 'Um investidor aplicou dinheiro que rendeu 10% no primeiro mês e 10% no segundo, sempre sobre o saldo. O rendimento acumulado nos dois meses foi de:', a: ['20%', '20,5%', '21%', '22%', '100%'], c: 2, r: ['Fator de cada mês: 1,1.', '1,1 × 1,1 = 1,21 → <b>21%</b>.'] },
    { t: 'Uma loja vende um celular por R$ 1.500 à vista ou com 12% de acréscimo no cartão. Um cliente pagou no cartão em 10 parcelas iguais. Qual o valor de cada parcela?', a: ['R$ 150,00', 'R$ 162,00', 'R$ 168,00', 'R$ 180,00', 'R$ 1.680,00'], c: 2, r: ['Total no cartão: 1.500 × 1,12 = 1.680.', 'Cada parcela: 1.680 ÷ 10 = <b>R$ 168,00</b>.'] },
    { t: 'A taxa de desemprego de um país caiu de 12% para 9%. Em relação à taxa anterior, a redução foi de:', a: ['3%', '3 pontos percentuais, ou seja, 25%', '33,3%', '9%', '75%'], c: 1, r: ['Diferença: 12 − 9 = 3 pontos percentuais.', 'Em relação ao que era: 3 ÷ 12 = 0,25 → <b>25%</b>.'], armadilha: 'Dizer "caiu 3%": caiu 3 pontos percentuais, que são 25% da taxa anterior.' },
    { t: 'Um comerciante compra uma peça por R$ 80 e quer ter lucro de 35% sobre o custo. Por quanto deve vender?', a: ['R$ 108,00', 'R$ 115,00', 'R$ 123,08', 'R$ 28,00', 'R$ 100,00'], c: 0, r: ['Lucro sobre o custo: venda = custo × 1,35.', '80 × 1,35 = <b>R$ 108,00</b>.'] },
    { t: 'Uma escola tem duas turmas: A, com 30 alunos e 80% de aprovação, e B, com 20 alunos e 55% de aprovação. A porcentagem de aprovados nas duas turmas juntas é:', a: ['67,5%', '70%', '72%', '75%', '62,5%'], c: 1, r: ['Aprovados em A: 0,8 × 30 = 24. Em B: 0,55 × 20 = 11.', 'Total: 35 de 50 = 0,7 → <b>70%</b>.'], armadilha: 'Fazer a média simples (80 + 55) ÷ 2 = 67,5%: as turmas têm tamanhos diferentes.' },
    { t: 'O preço de um produto foi reduzido de R$ 250 para R$ 200. O desconto percentual foi de:', a: ['20%', '25%', '50%', '80%', '12,5%'], c: 0, r: ['Diferença: 50. Base: o preço antigo, 250.', '50 ÷ 250 = 0,2 → <b>20%</b>.'], armadilha: 'Dividir por 200 e achar 25%.' },
    { t: 'Em um supermercado, o pacote de café de 500 g custa R$ 12,00 e o de 2 kg custa R$ 42,00. Comprando o pacote de 2 kg, a economia por quilo, em relação ao de 500 g, é de:', a: ['5%', '10,5%', '12,5%', '20%', '25%'], c: 2, r: ['500 g a R$ 12 → R$ 24 por kg. 2 kg a R$ 42 → R$ 21 por kg.', 'Economia: 3 ÷ 24 = 0,125 → <b>12,5%</b>.'] },
    { t: 'Em uma cidade, 60% dos moradores leem notícias pelo celular, 45% pela TV, e 25% pelos dois. Quantos por cento não usam nenhum desses meios?', a: ['0%', '5%', '15%', '20%', '25%'], c: 3, r: ['Pelo menos um: 60 + 45 − 25 = 80% (tira quem foi contado duas vezes).', 'Nenhum: 100 − 80 = <b>20%</b>.'] },
    { t: 'Um trabalhador teve reajuste salarial de 9% num ano em que a inflação foi de 4%. O ganho real do seu salário foi de aproximadamente:', a: ['4,8%', '5%', '5,5%', '13%', '13,4%'], c: 0, r: ['Ganho real = fator do salário ÷ fator da inflação.', '1,09 ÷ 1,04 ≈ 1,048 → cerca de <b>4,8%</b>.'], armadilha: 'Subtrair 9 − 4 = 5%: o certo é dividir os fatores.' }
  ];
  const dificil = [
    { t: 'Uma loja aumentou seus preços em 25%. Para voltar aos preços originais, deve dar um desconto de:', a: ['15%', '20%', '25%', '30%', '75%'], c: 1, r: ['Depois do aumento, o preço é 1,25 do original. Queremos voltar a 1.', 'Fator do desconto: 1 ÷ 1,25 = 0,8.', '0,8 → desconto de <b>20%</b>.'], armadilha: 'Dar 25% de desconto: daria 1,25 × 0,75 = 0,9375, abaixo do original.' },
    { t: 'Os preços subiram 25% e o salário de uma pessoa não mudou. Em quanto diminuiu o seu poder de compra?', a: ['20%', '25%', '75%', '80%', '12,5%'], c: 0, r: ['Com o mesmo dinheiro, compra 1 ÷ 1,25 = 0,8 do que comprava.', 'Perdeu <b>20%</b> do poder de compra.'] },
    { t: 'Uma bactéria se multiplica de modo que a população aumenta 50% a cada hora. Partindo de 1.000 bactérias, quantas haverá depois de 3 horas?', a: ['2.500', '3.000', '3.375', '4.500', '1.500'], c: 2, r: ['Fator por hora: 1,5. Três horas: 1,5³.', '1,5³ = 3,375.', '1.000 × 3,375 = <b>3.375</b>.'], armadilha: 'Somar 50% três vezes (150%) e achar 2.500.' },
    { t: 'Um comerciante vende um produto com lucro de 25% sobre o preço de venda. Em relação ao custo, o lucro é de:', a: ['20%', '25%', '30%', '33,3%', '40%'], c: 3, r: ['Imagine venda = 100. Lucro = 25 (25% da venda). Custo = 75.', 'Lucro sobre o custo: 25 ÷ 75 ≈ <b>33,3%</b>.'] },
    { t: 'O preço de um produto aumentou 20% em janeiro e x% em fevereiro, acumulando 50% nos dois meses. Qual o valor de x?', a: ['25', '30', '20', '35', '15'], c: 0, r: ['1,2 × (1 + x) = 1,5.', '1 + x = 1,5 ÷ 1,2 = 1,25.', 'x = 0,25 → <b>25%</b>.'], armadilha: 'Fazer 50 − 20 = 30.' },
    { t: 'Em uma eleição com 2 candidatos, A teve 55% dos votos válidos. Os votos válidos foram 80% do total de votos (os outros foram brancos e nulos). A diferença entre A e B corresponde a que porcentagem do total de votos?', a: ['10%', '8%', '44%', '36%', '4%'], c: 1, r: ['B teve 45% dos válidos. Diferença: 10% dos válidos.', 'Válidos são 80% do total: 0,10 × 0,80 = 0,08.', '<b>8%</b> do total.'] },
    { t: 'Um capital cresceu 44% em dois anos, com a mesma taxa de crescimento em cada ano, sempre sobre o valor do ano anterior. Qual foi a taxa anual?', a: ['22%', '20%', '21%', '24%', '12%'], c: 1, r: ['(1 + i)² = 1,44.', '1 + i = √1,44 = 1,2.', 'i = <b>20%</b> ao ano.'], armadilha: 'Dividir 44 por 2 = 22%: em crescimento composto, a taxa sai pela raiz.' },
    { t: 'Uma mistura tem 40 litros, dos quais 25% são álcool. Quantos litros de álcool puro devem ser acrescentados para que a mistura passe a ter 40% de álcool?', a: ['6', '8', '10', '12', '16'], c: 2, r: ['Álcool agora: 0,25 × 40 = 10 L.', 'Acrescentando x litros: (10 + x) ÷ (40 + x) = 0,4.', '10 + x = 16 + 0,4x → 0,6x = 6 → x = <b>10 litros</b>.'], armadilha: 'Esquecer que o total também aumenta quando você acrescenta álcool.' },
    { t: 'Uma pessoa tinha 60% do seu dinheiro na poupança e 40% em ações. A poupança rendeu 5% e as ações caíram 10%. O patrimônio total:', a: ['caiu 1%', 'caiu 5%', 'subiu 1%', 'ficou igual', 'caiu 2,5%'], c: 0, r: ['Suponha 100: 60 na poupança e 40 em ações.', 'Poupança: 60 × 1,05 = 63. Ações: 40 × 0,9 = 36. Total: 99.', 'O patrimônio <b>caiu 1%</b>.'] },
    { t: 'Uma loja anuncia "pague 3 e leve 4" e outra anuncia "30% de desconto em cada unidade". Para quem vai comprar exatamente 4 unidades do mesmo produto, de mesmo preço nas duas lojas:', a: ['a primeira é melhor, com 25% de desconto', 'a segunda é melhor, com 30% de desconto', 'as duas são iguais', 'a primeira é melhor, com 33% de desconto', 'a segunda é melhor, com 25% de desconto'], c: 1, r: ['Pague 3, leve 4: paga 3 de 4 → desconto de 1/4 = 25%.', 'A outra dá 30% em cada unidade.', 'A <b>segunda é melhor</b>: 30% &gt; 25%.'], armadilha: 'Confundir com "leve 3, pague 2", que dá 33,3%.' }
  ];
  const md = s => s.split('\n\n').map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
  const enemReal = [
    { fonte: 'ENEM 2024 · Questão 153', fixa: true, t: md('Um instituto de pesquisa constatou que, nos últimos dez anos, o crescimento populacional de uma cidade foi de 135,25%.\n\nQual é a representação decimal da taxa percentual desse crescimento populacional?'),
      a: ['13 525,0', '135,25', '13,525', '1,3525', '0,13525'], c: 3,
      r: ['Porcentagem para decimal: divida por 100 (vírgula duas casas para a esquerda).', '135,25 ÷ 100 = <b>1,3525</b>. Resposta: D.'], armadilha: 'Mover a vírgula uma casa só (13,525) ou para o lado errado.' },
    { fonte: 'ENEM 2024 · Questão 140', fixa: true, t: md('João e Felipe participaram, na escola, de uma maratona de matemática na qual, durante uma semana, resolveram 200 questões cada. Nessa maratona, a porcentagem P de acertos de cada participante é convertida em um conceito:') + '<ul><li>insatisfatório: se 0 ≤ P &lt; 50;</li><li>regular: se 50 ≤ P &lt; 60;</li><li>bom: se 60 ≤ P &lt; 75;</li><li>muito bom: se 75 ≤ P &lt; 90;</li><li>excelente: se 90 ≤ P ≤ 100.</li></ul>' + md('João acertou 75% das questões da maratona e Felipe acertou 30% a menos que a quantidade de questões que João acertou.\n\nOs conceitos de João e Felipe foram, respectivamente,'),
      a: ['muito bom e bom.', 'muito bom e regular.', 'muito bom e insatisfatório.', 'bom e regular.', 'bom e insatisfatório.'], c: 1,
      r: ['João: 75% de 200 = 150 acertos → P = 75 → <b>muito bom</b> (75 ≤ P &lt; 90).', 'Felipe acertou 30% a menos que João: 150 × 0,7 = 105 acertos.', '105 ÷ 200 = 52,5% → <b>regular</b>. Resposta: B.'], armadilha: 'Fazer 75% − 30% = 45% (insatisfatório). Os 30% são sobre os acertos de João, e não pontos percentuais.' },
    { fonte: 'ENEM 2024 · Questão 160', fixa: true, t: md('Uma piscina tem capacidade de 2 500 000 litros. Seu sistema de abastecimento foi regulado para ter uma vazão constante de 6 000 litros de água por minuto.\n\nO mesmo sistema foi instalado em uma segunda piscina, com capacidade de 2 750 000 litros, e regulado para ter uma vazão, também constante, capaz de enchê-la em um tempo 20% maior que o gasto para encher a primeira piscina.\n\nA vazão do sistema de abastecimento da segunda piscina, em litro por minuto, é'),
      a: ['8 250.', '7 920.', '6 545.', '5 500.', '5 280.'], c: 3,
      r: ['Tempo da 1ª piscina: 2 500 000 ÷ 6 000 = 1 250/3 min (≈ 416,7 min).', 'Tempo da 2ª: 20% maior → × 1,2 = 500 min.', 'Vazão: 2 750 000 ÷ 500 = <b>5 500 L/min</b>. Resposta: D.'] },
    { fonte: 'ENEM 2025 · Questão 158', fixa: true, t: md('Um estacionamento possui 120 vagas para veículos, e todas essas vagas estão ocupadas. Cada cliente paga uma mensalidade para utilizar uma vaga, que é calculada com base nas despesas mensais do estacionamento e no lucro pretendido. As despesas mensais do estacionamento são: R$ 14 240,00 com manutenção mais R$ 36,00 de seguro por veículo. O lucro do estacionamento é determinado pela diferença do valor arrecadado com as mensalidades pelas despesas efetuadas. A partir do mês seguinte, o valor do seguro por veículo aumentará em 20%, e as despesas com manutenção permanecerão sem alterações. Com isso, o dono do estacionamento reajustará as mensalidades para obter um lucro mensal de R$ 10 000,00. Apesar desse reajuste, todas as vagas continuarão ocupadas.\n\nO valor, em real, da mensalidade reajustada será'),
      a: ['185,60.', '226,09.', '245,20.', '268,93.', '285,60.'], c: 2,
      r: ['Novo seguro: 36 × 1,2 = R$ 43,20 por veículo → 120 × 43,20 = R$ 5 184,00.', 'Despesas: 14 240 + 5 184 = R$ 19 424,00. Com o lucro: 19 424 + 10 000 = R$ 29 424,00.', 'Por vaga: 29 424 ÷ 120 = <b>R$ 245,20</b>. Resposta: C.'], armadilha: 'Aplicar os 20% em todas as despesas, inclusive na manutenção.' },
    { fonte: 'ENEM 2025 · Questão 162', fixa: true, t: md('Uma empresa produziu, em um determinado mês, 110 toneladas de plástico a partir de derivados de petróleo e 80 toneladas a partir de plásticos reciclados. O custo para reciclar uma tonelada de plástico é de R$ 500,00, que equivale a 5% do custo para produzir a mesma quantidade de plástico a partir de derivados de petróleo. Para o mês seguinte, a meta dessa empresa é produzir a mesma quantidade de plástico que foi produzida nesse mês, mas com redução de, pelo menos, 50% no custo de produção.\n\nPara que no mês seguinte a empresa atinja a meta, a quantidade mínima de toneladas de plástico que devem ser produzidas a partir de reciclagem deverá ser'),
      a: ['135.', '140.', '155.', '160.', '175.'], c: 1,
      r: ['R$ 500 são 5% do custo pelo petróleo: 500 ÷ 0,05 = R$ 10 000 por tonelada.', 'Custo atual: 110 × 10 000 + 80 × 500 = R$ 1 140 000. A meta é no máximo a metade: R$ 570 000.', 'Com x toneladas recicladas (de 190): 500x + 10 000(190 − x) ≤ 570 000 → 1 900 000 − 9 500x ≤ 570 000 → x ≥ <b>140</b>. Resposta: B.'] },
    { fonte: 'ENEM 2024 · Questão 143', fixa: true, t: md('Uma casa de shows terá um evento cujo custo total de produção é de R$ 34 350,00, sendo que comporta 500 pessoas. O preço do ingresso será de R$ 130,00 e, normalmente, 60% das pessoas adquirem meia-entrada, pagando R$ 65,00 pelo ingresso. Além do faturamento proveniente da venda de ingressos, a casa de shows vende, com 60% de lucro, bebidas e petiscos ao público no dia do evento.\n\nApós ter vendido todos os 500 ingressos, constatou-se que a quantidade de meias-entradas vendidas superou em 50% o que estava previsto, impactando o faturamento estimado com a venda de ingressos.\n\nNo dia do evento, decidiu-se manter o percentual de 60% de lucro sobre as bebidas e petiscos, pois todo o público que comprou ingresso compareceu ao show. Com isso, espera-se ter lucro de R$ 17 000,00 nesse evento.\n\nPara que se alcance o lucro esperado, o gasto médio por pessoa com bebidas e petiscos, em real, deverá ser de'),
      a: ['19,50.', '28,80.', '34,00.', '52,00.', '68,70.'], c: 3,
      r: ['Meias previstas: 60% de 500 = 300. Superou em 50%: 300 × 1,5 = 450 meias e 50 inteiras.', 'Ingressos: 450 × 65 + 50 × 130 = 29 250 + 6 500 = R$ 35 750. Lucro com ingressos: 35 750 − 34 350 = R$ 1 400.', 'Faltam 17 000 − 1 400 = R$ 15 600 de lucro nas bebidas. Lucro de 60% do gasto: 500 × 0,6 × g = 15 600 → g = <b>R$ 52,00</b>. Resposta: D.'], armadilha: 'Somar 60% + 50% de meias (110%) em vez de aplicar 50% sobre as 300 previstas.' },
    { fonte: 'ENEM 2024 · Questão 162', fixa: true, t: md('Uma imobiliária iniciou uma campanha de divulgação para promover a venda de apartamentos que podem ser pagos em 100 parcelas mensais. O valor da primeira delas é fixado no momento da compra, com o pagamento dessa primeira parcela. A partir da segunda parcela, o valor é determinado pela aplicação de um acréscimo percentual fixo ao valor da parcela anterior. Como atrativo, a imobiliária fará o pagamento de todas as parcelas correspondentes ao mês de aniversário do comprador.\n\nUm cliente, que faz aniversário no mês de maio, decidiu comprar um desses apartamentos por meio do financiamento oferecido pela imobiliária, e pretende escolher o mês mais adequado para realizar essa compra, de modo que o valor total dos pagamentos seja o menor possível.\n\nQual é o mês que esse cliente deverá escolher para realizar a compra do apartamento?'),
      a: ['Fevereiro.', 'Abril.', 'Maio.', 'Junho.', 'Agosto.'], c: 0,
      r: ['As parcelas crescem sempre (acréscimo percentual fixo): as últimas são as mais caras. O cliente quer que a imobiliária pague o máximo possível, ou seja, que as parcelas de maio sejam muitas e bem no fim.', '100 parcelas = 8 anos e 4 meses: os 4 primeiros meses do ciclo aparecem 9 vezes, os outros 8. Maio precisa estar entre os 4 primeiros: compra em fevereiro, março, abril ou maio.', 'Comprando em fevereiro, maio é a 4ª parcela de cada ano e cai na parcela 100, a mais cara de todas. <b>Fevereiro</b>. Resposta: A.'], armadilha: 'Escolher maio, achando que a primeira parcela grátis é vantagem: ela é a mais barata.' }
  ];
  const final = [
    basico[3], basico[5], enemNivel[0], enemNivel[1], enemNivel[2], enemNivel[7], dificil[0], dificil[4], enemReal[1], dificil[9]
  ];

  cursoMM.cursos.porcentagem = {
    rotulo: 'Matemática · Módulo 2 · Curso completo',
    titulo: 'Porcentagem',
    abre: 'Do zero ao nível mais difícil do ENEM: teoria completa com simulações, listas em três níveis, questões reais resolvidas e teste final.',
    etapas: [
      { id: 'base', tipo: 'aula', grupo: 'Aprender', icone: '🛒', nome: 'Base: o mercadinho', min: 12 },
      { id: 'c1', tipo: 'capitulo', grupo: 'Aprender', icone: '🔢', nome: 'Porcentagem, fração e decimal', min: 15 },
      { id: 'c2', tipo: 'capitulo', grupo: 'Aprender', icone: '🧩', nome: 'Os três cálculos: parte, taxa e todo', min: 15 },
      { id: 'c3', tipo: 'capitulo', grupo: 'Aprender', icone: '📈', nome: 'Aumentos, descontos e fatores', min: 18 },
      { id: 'c4', tipo: 'capitulo', grupo: 'Aprender', icone: '↩️', nome: 'Variação, valor original e lucro', min: 18 },
      { id: 'c5', tipo: 'capitulo', grupo: 'Aprender', icone: '🎯', nome: 'Porcentagem de porcentagem e misturas', min: 15 },
      { id: 'c6', tipo: 'capitulo', grupo: 'Aprender', icone: '🏪', nome: 'Porcentagem no mundo real', min: 18 },
      { id: 'n1', tipo: 'lista', grupo: 'Praticar', icone: '🟢', nome: 'Nível 1 · Básico', sobre: 'Para fixar as contas. Faça sem calculadora.', min: 20, questoes: basico.map(q => ({ ...q, nivel: 'Básico' })) },
      { id: 'n2', tipo: 'lista', grupo: 'Praticar', icone: '🟡', nome: 'Nível 2 · ENEM', sobre: 'No estilo e na dificuldade média do ENEM.', min: 30, questoes: enemNivel.map(q => ({ ...q, nivel: 'Nível ENEM' })) },
      { id: 'n3', tipo: 'lista', grupo: 'Praticar', icone: '🔴', nome: 'Nível 3 · ENEM difícil', sobre: 'As questões que separam as notas altas.', min: 35, questoes: dificil.map(q => ({ ...q, nivel: 'ENEM difícil' })) },
      { id: 'enem', tipo: 'lista', grupo: 'ENEM de verdade', icone: '📄', nome: 'Questões reais do ENEM', sobre: 'Questões das provas do INEP (2024 e 2025), com resolução passo a passo.', min: 35, questoes: enemReal },
      { id: 'final', tipo: 'revisao', grupo: 'Fechar', icone: '🏁', nome: 'Revisão e teste final', min: 25, questoes: final }
    ],
    capitulos,
    filmes
  };
})();
