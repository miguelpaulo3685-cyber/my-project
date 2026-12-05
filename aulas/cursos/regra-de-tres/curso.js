// Curso de Regra de três (Matemática · Módulo 2). Conteúdo próprio do M&M Estudos.
// Questões reais do ENEM: provas do INEP (2009 a 2025), resoluções nossas.
(() => {
  const K = cursoMM.kit();
  const { ator, por, N, COR, barra, largura, texto, br } = K;
  const $ = (raiz, id) => raiz.querySelector('#' + id);

  // ---------- simulações ----------
  const capitulos = {
    c1(raiz) {
      let modo = 'direta';
      const desenhar = () => {
        const a1 = Number($(raiz, 't1-a1').value), b1 = Number($(raiz, 't1-b1').value), a2 = Number($(raiz, 't1-a2').value);
        const ok = a1 > 0 && a2 > 0;
        const x = !ok ? NaN : modo === 'direta' ? b1 * a2 / a1 : b1 * a1 / a2;
        $(raiz, 't1-tab').innerHTML = `<tr><th>Grandeza A</th><th>Grandeza B</th></tr><tr><td>${br(a1, 3)}</td><td>${br(b1, 3)}</td></tr><tr><td>${br(a2, 3)}</td><td><b>x</b></td></tr><tr><td>${modo === 'direta' ? '↓' : '↑'}</td><td>↓</td></tr>`;
        $(raiz, 't1-conta').textContent = !ok ? 'Use números maiores que zero.' : modo === 'direta'
          ? `${br(a1, 3)}/${br(a2, 3)} = ${br(b1, 3)}/x → ${br(a1, 3)}·x = ${br(b1 * a2, 3)} → x = ${br(x, 3)}`
          : `invertendo A: ${br(a2, 3)}/${br(a1, 3)} = ${br(b1, 3)}/x → ${br(a2, 3)}·x = ${br(b1 * a1, 3)} → x = ${br(x, 3)}`;
        $(raiz, 't1-recado').textContent = modo === 'direta' ? 'Direta: setas no mesmo sentido. A aumentou, então x aumenta junto.' : 'Inversa: setas contrárias. A aumentou, então x diminui (o produto A × B fica igual).';
      };
      $(raiz, 't1-tipos').addEventListener('click', e => { const b = e.target.closest('[data-modo]'); if (!b) return; modo = b.dataset.modo; $(raiz, 't1-tipos').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); desenhar(); });
      ['a1', 'b1', 'a2'].forEach(k => $(raiz, 't1-' + k).addEventListener('input', desenhar)); desenhar();
    },
    c2(raiz) {
      const r = $(raiz, 't2-v');
      const desenhar = () => {
        const v = Number(r.value), t = 240 / v;
        $(raiz, 't2-ov').textContent = v + ' km/h'; $(raiz, 't2-vv').textContent = v;
        const h = Math.floor(t), m = Math.round((t - h) * 60);
        $(raiz, 't2-t').textContent = m ? `${h} h ${m} min` : `${h} h`;
        $(raiz, 't2-barra').style.width = (100 * t / 6) + '%'; $(raiz, 't2-barra').textContent = 'tempo';
        $(raiz, 't2-recado').textContent = `${v} × ${br(t, 2)} = 240. Mais velocidade, menos tempo: o produto fica igual à distância.`;
      };
      r.addEventListener('input', desenhar); desenhar();
    },
    c3(raiz) {
      const f = $(raiz, 't3-f'), h = $(raiz, 't3-h');
      const desenhar = () => {
        const F = Number(f.value), H = Number(h.value);
        $(raiz, 't3-of').textContent = F; $(raiz, 't3-oh').textContent = H;
        $(raiz, 't3-ph').textContent = F * H; $(raiz, 't3-t').textContent = br(40 * F * H, 0);
        $(raiz, 't3-recado').textContent = `${F} pessoa${F > 1 ? 's' : ''} × ${H} h = ${F * H} pessoas-hora; × 40 tijolos = ${br(40 * F * H, 0)} por dia.`;
      };
      f.addEventListener('input', desenhar); h.addEventListener('input', desenhar); desenhar();
    },
    c4(raiz) {
      const g = $(raiz, 't4-g'), h = $(raiz, 't4-h');
      const desenhar = () => {
        const G = Number(g.value), H = Number(h.value), ml = G * 60 * H * 0.05, dia = G * 60 * 24 * 0.05;
        $(raiz, 't4-og').textContent = G; $(raiz, 't4-oh').textContent = H + ' h';
        $(raiz, 't4-conta').textContent = `${G} gotas/min × 60 min/h × ${H} h × 0,05 mL = ${br(ml, 0)} mL = ${br(ml / 1000, 2)} L`;
        $(raiz, 't4-d').textContent = br(dia / 1000, 1) + ' L'; $(raiz, 't4-m').textContent = br(dia * 30 / 1000, 0) + ' L'; $(raiz, 't4-gf').textContent = br(dia * 30 / 1500, 0);
      };
      g.addEventListener('input', desenhar); h.addEventListener('input', desenhar); desenhar();
    }
  };

  // ---------- filminhos ----------
  const filmes = {
    setas: {
      montar(p) { return { l1: texto(p, '3 kg  ·  R$ 108', 50, 26), l2: texto(p, '5 kg  ·  x', 50, 46), s: texto(p, '', 50, 66), t: texto(p, '', 50, 88, 'au-medio') }; },
      passos: [
        [2400, 'Uma coluna para kg, outra para reais. O x é o preço de 5 kg.'],
        [2600, 'Mais quilos, mais reais: setas no <b>mesmo sentido</b> (direta).', a => por(a.s, { html: N('↓ kg      ↓ R$', 'au-medio au-cor-d') })],
        [2600, 'Escreva como está: 3/5 = 108/x. Multiplique cruzado: <b>3x = 540</b>.', a => por(a.t, { html: N('3/5 = 108/x → 3x = 540', 'au-medio') })],
        [3000, '<b>x = 180</b>. Confira: 5 kg custam mais que 3 kg. ✓', a => por(a.t, { html: N('x = R$ 180', 'au-medio au-certo-txt') })]
      ]
    },
    unidade: {
      montar(p) { return { a: barra(p, '3 kg = R$ 108', 6, 30, 54, COR.azul), b: barra(p, '', 6, 54, 0, COR.amarelo), t: texto(p, '', 50, 82, 'au-medio') }; },
      passos: [
        [2400, '3 kg custam R$ 108.'],
        [2600, 'Quanto custa <b>1 kg</b>? 108 ÷ 3 = <b>R$ 36</b>.', a => { largura(a.b, 18, '1 kg = R$ 36'); }],
        [3000, '5 kg: 5 × 36 = <b>R$ 180</b>.', a => { largura(a.b, 90, '5 kg = R$ 180', COR.verde); por(a.t, { html: N('36 × 5 = 180', 'au-medio au-certo-txt') }); }]
      ]
    },
    inversa: {
      montar(p) { return { l1: texto(p, '8 torneiras · 6 h', 50, 24), l2: texto(p, '12 torneiras · x', 50, 44), s: texto(p, '', 50, 64), t: texto(p, '', 50, 86, 'au-medio') }; },
      passos: [
        [2400, '8 torneiras enchem em 6 h. E 12 torneiras?'],
        [2600, 'Mais torneiras, <b>menos</b> tempo: setas <b>contrárias</b> (inversa).', a => por(a.s, { html: N('↓ torneiras    ↑ horas', 'au-medio au-cor-u') })],
        [2800, 'Inverta a fração das torneiras: 12/8 = 6/x → <b>12x = 48</b>.', a => por(a.t, { html: N('12/8 = 6/x → 12x = 48', 'au-medio') })],
        [3000, '<b>x = 4 h</b>. Ou: 8 × 6 = 12 × x. Mais torneiras, menos tempo. ✓', a => por(a.t, { html: N('x = 4 h', 'au-medio au-certo-txt') })]
      ]
    },
    confere: {
      montar(p) { return { t: texto(p, '8 torneiras → 6 h', 50, 26), e: texto(p, '', 50, 52, 'au-medio'), c: texto(p, '', 50, 78, 'au-medio') }; },
      passos: [
        [2200, 'Com 12 torneiras, o tempo tem que ser <b>menor</b> que 6 h.'],
        [2600, 'Montou como direta? Daria 9 h: <b>mais</b> tempo com mais torneiras. Impossível.', a => por(a.e, { html: N('direta → 9 h ✗', 'au-medio au-errado-txt') })],
        [2800, 'Como inversa dá 4 h: faz sentido.', a => por(a.c, { html: N('inversa → 4 h ✓', 'au-medio au-certo-txt') })]
      ]
    },
    composta: {
      montar(p) { return { t: texto(p, 'pedreiros · h/dia · metros · dias', 50, 18, 'au-pequeno'), l1: texto(p, '6 · 8 · 48 · 5', 50, 36), l2: texto(p, '4 · 10 · 60 · x', 50, 54), u: texto(p, '', 50, 80, 'au-medio') }; },
      passos: [
        [2600, 'Compare cada grandeza com os <b>dias</b>, imaginando as outras paradas.'],
        [2600, 'Menos pedreiros → mais dias (inversa). Mais horas → menos dias (inversa). Mais metros → mais dias (direta).', a => por(a.u, { html: N('inv · inv · dir', 'au-medio au-cor-u') })],
        [3000, '5/x = (4/6) · (10/8) · (48/60) = 2/3.', a => por(a.u, { html: N('5/x = 2/3', 'au-medio') })],
        [3000, '<b>x = 7,5 dias</b>.', a => por(a.u, { html: N('x = 7,5 dias', 'au-medio au-certo-txt') })]
      ]
    },
    ritmo: {
      montar(p) { return { t: texto(p, '3 pessoas × 6 h → 720 tijolos', 50, 26), u: texto(p, '', 50, 52, 'au-medio'), v: texto(p, '', 50, 80, 'au-medio') }; },
      passos: [
        [2400, '3 funcionários, 6 h por dia, fazem 720 tijolos.'],
        [2800, '3 × 6 = 18 pessoas-hora. Ritmo: 720 ÷ 18 = <b>40 por pessoa-hora</b>.', a => por(a.u, { html: N('720 ÷ 18 = 40', 'au-medio au-cor-d') })],
        [3000, 'Agora 5 pessoas × 9 h = 45 pessoas-hora → 45 × 40 = <b>1 800</b>.', a => por(a.v, { html: N('45 × 40 = 1 800', 'au-medio au-certo-txt') })]
      ]
    },
    dose: {
      montar(p) { return { t: texto(p, '500 mg por kg por dia', 50, 22), u: texto(p, '', 50, 46, 'au-medio'), v: texto(p, '', 50, 68, 'au-medio'), w: texto(p, '', 50, 90, 'au-medio') }; },
      passos: [
        [2200, 'A bula: <b>500 mg por kg</b>, por dia.'],
        [2600, 'Criança de 20 kg: 500 × 20 = <b>10 000 mg = 10 g</b> por dia.', a => por(a.u, { html: N('500 × 20 = 10 g/dia', 'au-medio') })],
        [2600, '5 dias: <b>50 g</b>.', a => por(a.v, { html: N('10 × 5 = 50 g', 'au-medio') })],
        [3000, '1 g ocupa 1 mL: frasco de <b>50 mL</b>.', a => por(a.w, { html: N('50 mL', 'au-medio au-certo-txt') })]
      ]
    },
    gotas: {
      montar(p) { return { t: texto(p, '1 gota a cada 3 s · 0,2 mL', 50, 22), u: texto(p, '', 50, 46, 'au-medio'), v: texto(p, '', 50, 68, 'au-medio'), w: texto(p, '', 50, 90, 'au-medio') }; },
      passos: [
        [2200, 'Torneira pingando <b>6 horas</b>.'],
        [2600, '6 h × 3 600 s = <b>21 600 s</b>.', a => por(a.u, { html: N('21 600 s', 'au-medio') })],
        [2600, '1 gota a cada 3 s: 21 600 ÷ 3 = <b>7 200 gotas</b>.', a => por(a.v, { html: N('7 200 gotas', 'au-medio') })],
        [3000, '7 200 × 0,2 mL = 1 440 mL ≈ <b>1,4 L</b>.', a => por(a.w, { html: N('≈ 1,4 L', 'au-medio au-certo-txt') })]
      ]
    }
  };

  // ---------- questões ----------
  const basico = [
    { t: '4 cadernos custam R$ 34. Quanto custam 10?', a: ['R$ 85', 'R$ 136', 'R$ 70', 'R$ 340'], c: 0, r: ['Um caderno: 34 ÷ 4 = 8,50.', '10 × 8,50 = <b>R$ 85</b>.'] },
    { t: '10 operários fazem um serviço em 12 dias. 15 operários fazem em:', a: ['18 dias', '8 dias', '10 dias', '6 dias'], c: 1, r: ['Inversa: 10 × 12 = 15 × x.', 'x = 120 ÷ 15 = <b>8 dias</b>.'] },
    { t: 'Um carro gasta 8 L para rodar 96 km. Quanto gasta para 300 km?', a: ['25 L', '32 L', '24 L', '36 L'], c: 0, r: ['Consumo: 96 ÷ 8 = 12 km/L.', '300 ÷ 12 = <b>25 L</b>.'] },
    { t: 'Uma receita usa 2 xícaras de farinha para 12 biscoitos. Para 30 biscoitos:', a: ['4 xícaras', '5 xícaras', '6 xícaras', '2,5 xícaras'], c: 1, r: ['Direta: 2/12 = x/30.', 'x = 60 ÷ 12 = <b>5 xícaras</b>.'] },
    { t: 'A 90 km/h uma viagem dura 2 h. A 60 km/h, dura:', a: ['1 h 20 min', '3 h', '2 h 30 min', '1 h 30 min'], c: 1, r: ['Inversa: 90 × 2 = 60 × t.', 't = <b>3 h</b>.'] },
    { t: 'Uma impressora faz 30 páginas em 2 minutos. Em 15 minutos, faz:', a: ['225', '450', '200', '4'], c: 0, r: ['15 páginas por minuto.', '15 × 15 = <b>225</b>.'] },
    { t: 'Um remédio pede 3 gotas por kg. Uma criança de 14 kg deve tomar:', a: ['17 gotas', '42 gotas', '4,7 gotas', '28 gotas'], c: 1, r: ['3 × 14 = <b>42 gotas</b>.'] },
    { t: 'Com 6 pintores, uma casa é pintada em 4 dias. Com 8 pintores:', a: ['3 dias', '5,3 dias', '2 dias', '6 dias'], c: 0, r: ['Inversa: 6 × 4 = 8 × x.', 'x = <b>3 dias</b>.'] },
    { t: 'Uma torneira despeja 15 L em 3 min. Em 20 min, despeja:', a: ['100 L', '60 L', '45 L', '300 L'], c: 0, r: ['5 L por minuto.', '20 × 5 = <b>100 L</b>.'] },
    { t: 'Uma ração para 5 cachorros dura 12 dias. Para 6 cachorros, dura:', a: ['14,4 dias', '10 dias', '11 dias', '13 dias'], c: 1, r: ['Inversa: 5 × 12 = 6 × x.', 'x = <b>10 dias</b>.'] }
  ];
  const enemNivel = [
    { t: '8 máquinas produzem 1 200 peças em 5 horas. Quantas peças 6 máquinas produzem em 8 horas?', a: ['1 440', '1 600', '1 125', '1 800', '960'], c: 0, r: ['Por máquina-hora: 1 200 ÷ (8 × 5) = 30.', '6 × 8 × 30 = <b>1 440</b>.'] },
    { t: 'Um soro de 1 000 mL deve correr em 8 h. Cada mL tem 20 gotas. Quantas gotas por minuto?', a: ['42', '125', '2,5', '25', '50'], c: 0, r: ['8 h = 480 min. 1 000 mL × 20 = 20 000 gotas.', '20 000 ÷ 480 ≈ <b>41,7 ≈ 42 gotas/min</b>.'] },
    { t: '12 operários, trabalhando 8 h por dia, fazem uma obra em 15 dias. Quantos dias 10 operários, trabalhando 6 h por dia, levam?', a: ['24', '12', '18', '20', '30'], c: 0, r: ['Total: 12 × 8 × 15 = 1 440 horas-operário.', 'Por dia agora: 10 × 6 = 60.', '1 440 ÷ 60 = <b>24 dias</b>.'] },
    { t: 'A dose de um remédio é 15 mg por kg por dia, dividida em 3 tomadas. Para uma criança de 18 kg, cada tomada tem:', a: ['90 mg', '270 mg', '45 mg', '30 mg', '5 mg'], c: 0, r: ['Por dia: 15 × 18 = 270 mg.', 'Em 3 tomadas: 270 ÷ 3 = <b>90 mg</b>.'] },
    { t: 'Um livro de 360 páginas é lido em 12 dias, lendo 1 h por dia. Lendo 1 h 30 min por dia, no mesmo ritmo, termina em:', a: ['8 dias', '18 dias', '10 dias', '9 dias', '6 dias'], c: 0, r: ['Total: 12 h de leitura.', '12 ÷ 1,5 = <b>8 dias</b>.'] },
    { t: 'Uma torneira pinga 4 gotas por segundo, cada gota com 0,05 mL. Em 1 hora, desperdiça:', a: ['720 mL', '0,72 L por minuto', '72 mL', '7,2 L', '12 mL'], c: 0, r: ['Gotas em 1 h: 4 × 3 600 = 14 400.', '14 400 × 0,05 = <b>720 mL</b>.'] },
    { t: 'Para pintar uma parede de 20 m² gasta-se 2,5 L de tinta. Para 3 paredes de 4 m × 3 m, quantos litros?', a: ['4,5 L', '3,6 L', '1,5 L', '6 L', '7,5 L'], c: 0, r: ['Área: 3 × 12 = 36 m².', '2,5 L para 20 m² → 0,125 L por m². 36 × 0,125 = <b>4,5 L</b>.'] },
    { t: '20 alunos coletam 12 kg de alimentos por dia trabalhando 3 h. Se 50 alunos trabalharem 4 h por dia, coletam por dia:', a: ['40 kg', '30 kg', '20 kg', '48 kg', '16 kg'], c: 0, r: ['Ritmo: 12 ÷ (20 × 3) = 0,2 kg por aluno-hora.', '50 × 4 × 0,2 = <b>40 kg</b>.'] },
    { t: 'Um carro a 80 km/h leva 45 min para chegar. Para chegar em 30 min, a velocidade deve ser:', a: ['120 km/h', '53 km/h', '100 km/h', '110 km/h', '160 km/h'], c: 0, r: ['Inversa: 80 × 45 = v × 30.', 'v = 3 600 ÷ 30 = <b>120 km/h</b>.'] },
    { t: 'Uma máquina de café faz 60 xícaras em 15 min. Com 3 máquinas iguais, em quanto tempo fazem 300 xícaras?', a: ['25 min', '75 min', '15 min', '20 min', '45 min'], c: 0, r: ['Uma máquina: 4 xícaras por minuto. Três: 12 por minuto.', '300 ÷ 12 = <b>25 min</b>.'] }
  ];
  const dificil = [
    { t: '15 operários, 8 h por dia, fazem 300 m de estrada em 20 dias. Quantos operários são precisos para fazer 450 m em 25 dias, trabalhando 6 h por dia?', a: ['24', '20', '18', '30', '16'], c: 0, r: ['Ritmo: 300 m ÷ (15 × 8 × 20) = 300 ÷ 2 400 = 0,125 m por operário-hora.', '450 m precisam de 450 ÷ 0,125 = 3 600 operário-horas.', 'Em 25 dias × 6 h = 150 h: 3 600 ÷ 150 = <b>24 operários</b>.'] },
    { t: 'Um paciente recebe 5 frascos de 800 mL de soro em 24 h: 40% nas primeiras 4 h e o resto nas 20 h seguintes. Com 1 mL = 12 gotas, quantas gotas por minuto depois das 4 primeiras horas?', a: ['16', '20', '24', '34', '40'], c: 2, r: ['Total 4 000 mL; restam 60% = 2 400 mL.', '20 h = 1 200 min → 2 mL por minuto.', '2 × 12 = <b>24 gotas/min</b> (ENEM 2016).'] },
    { t: 'Uma obra seria feita por 20 operários em 30 dias. Depois de 12 dias, 5 operários saíram. Em quantos dias, no total, a obra ficou pronta?', a: ['36', '24', '40', '32', '42'], c: 0, r: ['Obra: 20 × 30 = 600 operário-dias. Em 12 dias: 240. Faltam 360.', 'Com 15 operários: 360 ÷ 15 = 24 dias.', 'Total: 12 + 24 = <b>36 dias</b>.'] },
    { t: 'Duas máquinas iguais fazem um serviço em 6 h. Depois de 2 h de trabalho, uma quebra. A outra termina sozinha em quantas horas a mais?', a: ['8', '4', '6', '12', '10'], c: 0, r: ['Serviço: 2 × 6 = 12 máquina-horas. Em 2 h foram feitas 4.', 'Faltam 8 máquina-horas com 1 máquina: <b>8 horas</b>.'] },
    { t: 'Um balde de 18 L está pela metade. Uma torneira goteja 5 gotas por segundo, cada uma com 0,05 mL. Em quantas horas o balde enche?', a: ['20', '10', '0,02', '0,01', '0,001'], c: 1, r: ['Faltam 9 L = 9 000 mL.', 'Por segundo: 5 × 0,05 = 0,25 mL → 9 000 ÷ 0,25 = 36 000 s.', '36 000 s = <b>10 h</b> (ENEM 2020).'] },
    { t: 'Se 3 gatos caçam 3 ratos em 3 minutos, quantos gatos caçam 100 ratos em 100 minutos?', a: ['3', '100', '33', '9', '300'], c: 0, r: ['Cada gato caça 1 rato em 3 minutos.', 'Em 100 min, cada gato caça 33,3 ratos; 3 gatos caçam 100.', '<b>3 gatos</b>.'], armadilha: 'Fazer regra de três direta com os 100 e responder 100.' },
    { t: '6 pessoas, 8 h por dia, digitam 720 páginas em 5 dias. Em quantos dias 4 pessoas, 6 h por dia, digitam 900 páginas?', a: ['12,5', '10', '15', '8', '9,4'], c: 0, r: ['Ritmo: 720 ÷ (6 × 8 × 5) = 3 páginas por pessoa-hora.', 'Por dia agora: 4 × 6 × 3 = 72 páginas.', '900 ÷ 72 = <b>12,5 dias</b>.'] },
    { t: 'Uma campanha de 30 dias: nos 10 primeiros, 20 alunos (3 h/dia) arrecadaram 12 kg por dia; nos 20 seguintes, 50 alunos (4 h/dia), no mesmo ritmo. Total arrecadado:', a: ['920 kg', '800 kg', '720 kg', '600 kg', '570 kg'], c: 0, r: ['Primeiros 10 dias: 120 kg. Ritmo: 0,2 kg por aluno-hora.', 'Depois: 50 × 4 × 0,2 = 40 kg/dia × 20 = 800 kg.', 'Total: <b>920 kg</b> (ENEM 2009).'] }
  ];

  const md = s => s.split('\n\n').map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
  const Q = (fonte, t, a, c, r, armadilha) => ({ fonte, fixa: true, t: md(t), a, c, r, armadilha });
  const enemReal = [
    Q('ENEM 2012 · Questão 164', 'Uma mãe recorreu à bula para verificar a dosagem de um remédio que precisava dar a seu filho. Na bula, recomendava-se a seguinte dosagem: 5 gotas para cada 2 kg de massa corporal a cada 8 horas.\n\nSe a mãe ministrou corretamente 30 gotas do remédio a seu filho a cada 8 horas, então a massa corporal dele é de',
      ['12 kg.', '16 kg.', '24 kg.', '36 kg.', '75 kg.'], 0, ['5 gotas ↔ 2 kg; 30 gotas ↔ x. Direta.', '5x = 60 → x = 12.', '<b>12 kg</b>. Resposta: A.']),
    Q('ENEM 2013 · Questão 139', 'Uma torneira não foi fechada corretamente e ficou pingando, da meia-noite às seis horas da manhã, com a frequência de uma gota a cada três segundos. Sabe-se que cada gota d’água tem volume de 0,2 mL.\n\nQual foi o valor mais aproximado do total de água desperdiçada nesse período, em litros?',
      ['0,2', '1,2', '1,4', '12,9', '64,8'], 2, ['6 h = 21 600 s → 7 200 gotas.', '7 200 × 0,2 = 1 440 mL.', '≈ <b>1,4 L</b>. Resposta: C.']),
    Q('ENEM 2019 · Questão 170', 'A bula de um antibiótico infantil, fabricado na forma de xarope, recomenda que sejam ministrados, diariamente, no máximo 500 mg desse medicamento para cada quilograma de massa do paciente. Um pediatra prescreveu a dosagem máxima desse antibiótico para ser ministrada diariamente a uma criança de 20 kg pelo período de 5 dias.\n\nEsse medicamento pode ser comprado em frascos de 10 mL, 50 mL, 100 mL, 250 mL e 500 mL. Os pais dessa criança decidiram comprar a quantidade exata de medicamento que precisará ser ministrada no tratamento, evitando a sobra de medicamento.\n\nConsidere que 1 g desse medicamento ocupe um volume de 1 cm³.\n\nA capacidade do frasco, em mililitro, que esses pais deverão comprar é',
      ['10', '50', '100', '250', '500'], 1, ['Por dia: 500 mg × 20 = 10 g. Em 5 dias: 50 g.', '1 g = 1 cm³ = 1 mL.', '<b>50 mL</b>. Resposta: B.'], 'Esquecer os 5 dias (10 mL) ou não converter mg em g.'),
    Q('ENEM 2016 · Questão 174', 'Um paciente necessita de reidratação endovenosa feita por meio de cinco frascos de soro durante 24 h. Cada frasco tem um volume de 800 mL de soro. Nas primeiras quatro horas, deverá receber 40% do total a ser aplicado. Cada mililitro de soro corresponde a 12 gotas.\n\nO número de gotas por minuto que o paciente deverá receber após as quatro primeiras horas será',
      ['16', '20', '24', '34', '40'], 2, ['Total: 4 000 mL. Depois das 4 h: 60% = 2 400 mL em 20 h = 1 200 min.', '2 mL por minuto.', '2 × 12 = <b>24 gotas/min</b>. Resposta: C.']),
    Q('ENEM 2020 · Questão 144', 'Uma torneira está gotejando água em um balde com capacidade de 18 litros. No instante atual, o balde se encontra com ocupação de 50% de sua capacidade. A cada segundo caem 5 gotas de água da torneira, e uma gota é formada, em média, por 5 × 10⁻² mL de água.\n\nQuanto tempo, em hora, será necessário para encher completamente o balde, partindo do instante atual?',
      ['2 × 10¹', '1 × 10¹', '2 × 10⁻²', '1 × 10⁻²', '1 × 10⁻³'], 1, ['Faltam 9 L = 9 000 mL.', 'Por segundo: 5 × 0,05 = 0,25 mL → 36 000 s.', '36 000 ÷ 3 600 = 10 h = <b>1 × 10¹</b>. Resposta: B.'], 'Calcular o tempo para o balde inteiro (18 L), e não só para a metade que falta.'),
    Q('ENEM 2025 · Questão 150', 'Uma fábrica de tijolos ecológicos com 3 funcionários, cada um trabalhando 6 horas diárias, produz 720 unidades por dia. Para atender ao crescimento da demanda por esse tipo de tijolo, essa fábrica passou a ter 5 funcionários, cada um trabalhando 9 horas por dia, aumentando, assim, sua capacidade de produção. Todos os funcionários produzem igual quantidade de tijolos a cada hora, independentemente de trabalharem 6 ou 9 horas diárias.\n\nO número de tijolos fabricados diariamente após o aumento da capacidade de produção é',
      ['800.', '1 080.', '1 200.', '1 800.', '2 520.'], 3, ['Ritmo: 720 ÷ (3 × 6) = 40 tijolos por funcionário-hora.', 'Agora: 5 × 9 = 45 funcionários-hora.', '45 × 40 = <b>1 800</b>. Resposta: D.']),
    Q('ENEM 2009 · Questão 162', 'Uma escola lançou uma campanha para seus alunos arrecadarem, durante 30 dias, alimentos não perecíveis para doar a uma comunidade carente da região. Vinte alunos aceitaram a tarefa e nos primeiros 10 dias trabalharam 3 horas diárias, arrecadando 12 kg de alimentos por dia. Animados com os resultados, 30 novos alunos somaram-se ao grupo, e passaram a trabalhar 4 horas por dia nos dias seguintes até o término da campanha.\n\nAdmitindo-se que o ritmo de coleta tenha se mantido constante, a quantidade de alimentos arrecadados ao final do prazo estipulado seria de',
      ['920 kg.', '800 kg.', '720 kg.', '600 kg.', '570 kg.'], 0, ['10 primeiros dias: 12 × 10 = 120 kg. Ritmo: 12 ÷ (20 × 3) = 0,2 kg por aluno-hora.', 'Depois: 50 alunos × 4 h × 0,2 = 40 kg/dia, por 20 dias = 800 kg.', 'Total: <b>920 kg</b>. Resposta: A.'], 'Esquecer os 120 kg dos primeiros 10 dias (alternativa B).')
  ];
  const final = [basico[1], basico[9], enemNivel[0], enemNivel[2], enemNivel[8], dificil[0], dificil[2], dificil[5], enemReal[2], enemReal[5]];

  cursoMM.cursos['regra-de-tres'] = {
    rotulo: 'Matemática · Módulo 2 · Curso completo',
    titulo: 'Regra de três',
    abre: 'Simples direta e inversa, composta pelo método das setas e pelo ritmo, remédios, soro e gotejamento: com simulações e questões reais do ENEM.',
    etapas: [
      { id: 'base', tipo: 'aula', grupo: 'Aprender', icone: '🔁', nome: 'Base: a aula interativa', min: 12 },
      { id: 'c1', tipo: 'capitulo', grupo: 'Aprender', icone: '↓', nome: 'Simples direta: o método das setas', min: 14 },
      { id: 'c2', tipo: 'capitulo', grupo: 'Aprender', icone: '↕️', nome: 'Simples inversa', min: 12 },
      { id: 'c3', tipo: 'capitulo', grupo: 'Aprender', icone: '🧱', nome: 'Composta: setas e ritmo', min: 18 },
      { id: 'c4', tipo: 'capitulo', grupo: 'Aprender', icone: '💧', nome: 'Remédios, gotas e conversões', min: 16 },
      { id: 'n1', tipo: 'lista', grupo: 'Praticar', icone: '🟢', nome: 'Nível 1 · Básico', sobre: 'Para fixar as contas.', min: 16, questoes: basico.map(q => ({ ...q, nivel: 'Básico' })) },
      { id: 'n2', tipo: 'lista', grupo: 'Praticar', icone: '🟡', nome: 'Nível 2 · ENEM', sobre: 'No estilo e na dificuldade média do ENEM.', min: 25, questoes: enemNivel.map(q => ({ ...q, nivel: 'Nível ENEM' })) },
      { id: 'n3', tipo: 'lista', grupo: 'Praticar', icone: '🔴', nome: 'Nível 3 · ENEM difícil', sobre: 'As que separam as notas altas.', min: 28, questoes: dificil.map(q => ({ ...q, nivel: 'ENEM difícil' })) },
      { id: 'enem', tipo: 'lista', grupo: 'ENEM de verdade', icone: '📄', nome: 'Questões reais do ENEM', sobre: '7 questões das provas do INEP (2009 a 2025), com resolução passo a passo.', min: 28, questoes: enemReal },
      { id: 'final', tipo: 'revisao', grupo: 'Fechar', icone: '🏁', nome: 'Revisão e teste final', min: 22, questoes: final }
    ],
    capitulos,
    filmes
  };
})();
