// Curso de Razão e escala (Matemática · Módulo 2). Conteúdo próprio do M&M Estudos.
// Questões reais do ENEM: provas do INEP (2010 a 2025), resoluções nossas.
(() => {
  const K = cursoMM.kit();
  const { ator, por, N, COR, barra, largura, grade, pinta, texto, some, br } = K;
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const mdc = (a, b) => (b ? mdc(b, a % b) : a);
  const reais = n => 'R$ ' + br(n, 2);

  // ---------- simulações ----------
  const capitulos = {
    c1(raiz) {
      const a = $(raiz, 'r1-a'), b = $(raiz, 'r1-b');
      const desenhar = () => {
        const A = Number(a.value), B = Number(b.value), d = mdc(A, B);
        $(raiz, 'r1-oa').textContent = A; $(raiz, 'r1-ob').textContent = B;
        $(raiz, 'r1-pa').style.width = (100 * A / (A + B)) + '%'; $(raiz, 'r1-pb').style.width = (100 * B / (A + B)) + '%';
        $(raiz, 'r1-pa').textContent = 'meninas'; $(raiz, 'r1-pb').textContent = 'meninos';
        $(raiz, 'r1-r').textContent = `${A / d} : ${B / d}`;
        $(raiz, 'r1-f').textContent = `${A / d}/${B / d}`;
        $(raiz, 'r1-p').textContent = br(100 * A / (A + B), 1) + '%';
        $(raiz, 'r1-recado').textContent = d > 1 ? `${A} : ${B} simplifica dividindo os dois por ${d}: para cada ${A / d} menina${A / d > 1 ? 's' : ''} há ${B / d} menino${B / d > 1 ? 's' : ''}. Parte com o todo: ${A} de ${A + B}.`
          : `${A} : ${B} já está simplificada. Meninas no total: ${A} de ${A + B} = ${br(100 * A / (A + B), 1)}%.`;
      };
      a.addEventListener('input', desenhar); b.addEventListener('input', desenhar); desenhar();
    },
    c2(raiz) {
      const ids = ['p1', 'q1', 'p2', 'q2'], el = Object.fromEntries(ids.map(i => [i, $(raiz, 'r2-' + i)]));
      const desenhar = () => {
        const [p1, q1, p2, q2] = ids.map(i => Number(el[i].value));
        $(raiz, 'r2-op1').textContent = reais(p1); $(raiz, 'r2-op2').textContent = reais(p2);
        $(raiz, 'r2-oq1').textContent = br(q1, 0) + ' g'; $(raiz, 'r2-oq2').textContent = br(q2, 0) + ' g';
        const a = p1 / q1 * 1000, b = p2 / q2 * 1000, caro = Math.max(a, b), barato = Math.min(a, b);
        $(raiz, 'r2-a').textContent = reais(a); $(raiz, 'r2-b').textContent = reais(b);
        $(raiz, 'r2-e').textContent = br(100 * (caro - barato) / caro, 1) + '%';
        $(raiz, 'r2-recado').textContent = Math.abs(a - b) < 0.005 ? 'Empate: o mesmo preço por quilo.'
          : `O pacote ${a < b ? 'A' : 'B'} é mais barato por quilo. Quem olha só o preço da embalagem se engana: o que importa é a razão preço ÷ quantidade.`;
      };
      ids.forEach(i => el[i].addEventListener('input', desenhar)); desenhar();
    },
    c3(raiz) {
      let k = 50000; const m = $(raiz, 'r3-m');
      const real = cm => cm >= 100000 ? br(cm / 100000, 2) + ' km' : cm >= 100 ? br(cm / 100, 2) + ' m' : br(cm, 2) + ' cm';
      const desenhar = () => {
        const M = Number(m.value), R = M * k;
        $(raiz, 'r3-om').textContent = br(M, 1) + ' cm';
        $(raiz, 'r3-regua').style.width = (100 * M / 15) + '%'; $(raiz, 'r3-regua').textContent = br(M, 1) + ' cm';
        $(raiz, 'r3-conta').textContent = `${br(M, 1)} cm × ${br(k, 0)} = ${br(R, 0)} cm = ${real(R)}`;
        $(raiz, 'r3-recado').textContent = k === 200 ? 'Planta de casa: 1 cm no papel são 2 m de verdade.' : k === 50000 ? 'Mapa de cidade: 2 cm no papel são 1 km.' : 'Mapa de estado: 1 cm no papel são 10 km.';
      };
      $(raiz, 'r3-escalas').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; k = Number(b.dataset.k); $(raiz, 'r3-escalas').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); desenhar(); });
      m.addEventListener('input', desenhar); desenhar();
    },
    c4(raiz) {
      const r = $(raiz, 'r4-k'), q = $(raiz, 'r4-quad');
      const desenhar = () => {
        const k = Number(r.value), cel = Math.max(14, Math.floor(150 / k));
        $(raiz, 'r4-ok').textContent = 'k = ' + k;
        q.innerHTML = `<div style="display:grid;grid-template-columns:repeat(${k},${cel}px);gap:2px">${`<i style="width:${cel}px;height:${cel}px;border-radius:3px;background:var(--marca)"></i>`.repeat(k * k)}</div>`;
        $(raiz, 'r4-c').textContent = '× ' + k; $(raiz, 'r4-a').textContent = '× ' + k * k; $(raiz, 'r4-v').textContent = '× ' + br(k ** 3, 0);
        $(raiz, 'r4-recado').textContent = k === 1 ? 'Escala 1 : 1 é o tamanho real.' : `O lado ficou ${k} vezes maior; cabem ${k * k} quadradinhos no quadrado (área × ${k * k}) e ${k ** 3} cubinhos no cubo (volume × ${k ** 3}).`;
      };
      r.addEventListener('input', desenhar); desenhar();
    }
  };

  // ---------- filminhos ----------
  const filmes = {
    equivalentes: {
      montar(p) { return { a: barra(p, '12 meninas', 6, 30, 52, COR.roxo), b: barra(p, '8 meninos', 6, 54, 35, COR.azul), t: texto(p, '12 : 8', 50, 82) }; },
      passos: [
        [2400, 'Uma turma com <b>12 meninas</b> e <b>8 meninos</b>: a razão é 12 : 8.'],
        [2600, 'Divida os dois por 2: <b>6 : 4</b>. As barras mantêm a mesma proporção.', a => { largura(a.a, 26, '6'); largura(a.b, 17.5, '4'); por(a.t, { html: N('12 : 8 = 6 : 4', 'au-medio') }); }],
        [2600, 'Divida de novo por 2: <b>3 : 2</b>. Não dá mais para simplificar.', a => { largura(a.a, 13, '3'); largura(a.b, 8.7, '2'); por(a.t, { html: N('= 3 : 2', 'au-medio au-cor-d') }); }],
        [3000, 'Razões equivalentes: 12 : 8 = 6 : 4 = 3 : 2 = <b>1,5</b>. Para cada 3 meninas, 2 meninos.', a => por(a.t, { html: N('12 : 8 = 3 : 2 = 1,5', 'au-medio au-certo-txt') })]
      ]
    },
    ordem: {
      montar(p) { return { t1: texto(p, 'meninas : meninos', 50, 24, 'au-pequeno'), v1: texto(p, '3 : 2 = 1,5', 50, 42), t2: por(texto(p, '', 50, 66, 'au-pequeno'), { o: 0 }), v2: por(texto(p, '', 50, 84), { o: 0 }) }; },
      passos: [
        [2600, 'A razão de <b>meninas para meninos</b> é 3 : 2 = 1,5.'],
        [2800, 'Trocando a ordem, <b>meninos para meninas</b>: 2 : 3 ≈ 0,67. Outro número!', a => { por(a.t2, { o: 1, html: N('meninos : meninas', 'au-pequeno') }); por(a.v2, { o: 1, html: N('2 : 3 ≈ 0,67', 'au-medio au-errado-txt') }); }],
        [3000, 'E a <b>parte com o todo</b>, meninas para alunos: 3 : 5 = <b>60%</b>.', a => { por(a.t2, { html: N('meninas : alunos', 'au-pequeno') }); por(a.v2, { html: N('3 : 5 = 60%', 'au-medio au-certo-txt') }); }]
      ]
    },
    velocidade: {
      montar(p) {
        const a = { linha: barra(p, '', 8, 40, 84, 'var(--borda)', 4), carro: ator(p, '<span style="font-size:30px">🚗</span>', 8, 30), t: texto(p, '0 h · 0 km', 50, 70) };
        return a;
      },
      passos: [
        [2000, 'Um carro sai do km 0.'],
        [2200, '1 hora depois: <b>80 km</b>.', a => { por(a.carro, { x: 36 }); por(a.t, { html: N('1 h · 80 km', 'au-medio') }); }],
        [2200, '2 horas: <b>160 km</b>.', a => { por(a.carro, { x: 64 }); por(a.t, { html: N('2 h · 160 km', 'au-medio') }); }],
        [2400, '3 horas: <b>240 km</b>.', a => { por(a.carro, { x: 92 }); por(a.t, { html: N('3 h · 240 km', 'au-medio') }); }],
        [3000, 'Velocidade média = 240 km ÷ 3 h = <b>80 km/h</b>: quilômetros <b>por</b> hora.', a => por(a.t, { html: N('240 ÷ 3 = 80 km/h', 'au-medio au-certo-txt') })]
      ]
    },
    kmh: {
      montar(p) { return { t: texto(p, '72 km/h', 50, 30), u: por(texto(p, '', 50, 58, 'au-medio'), { o: 0 }) }; },
      passos: [
        [2200, 'Quanto é <b>72 km/h</b> em metros por segundo?'],
        [2800, '72 km = 72 000 m, e 1 h = 3 600 s.', a => por(a.u, { o: 1, html: N('72 000 m ÷ 3 600 s', 'au-medio') })],
        [3000, '72 000 ÷ 3 600 = <b>20 m/s</b>. Atalho: km/h ÷ 3,6 = m/s.', a => { por(a.u, { html: N('72 ÷ 3,6 = 20 m/s', 'au-medio au-certo-txt') }); }]
      ]
    },
    mapa: {
      montar(p) { return { r: barra(p, '', 10, 30, 0, COR.amarelo), t: texto(p, 'escala 1 : 250 000', 50, 58, 'au-pequeno'), u: por(texto(p, '', 50, 80), { o: 0 }) }; },
      passos: [
        [2400, 'No mapa de escala <b>1 : 250 000</b>, duas cidades estão a <b>6 cm</b>.', a => largura(a.r, 60, '6 cm')],
        [2800, 'Cada cm vale 250 000 cm: 6 × 250 000 = <b>1 500 000 cm</b>.', a => por(a.u, { o: 1, html: N('6 × 250 000 = 1 500 000 cm', 'au-medio') })],
        [3000, 'Divida por 100 000 para ter km: <b>15 km</b>.', a => por(a.u, { html: N('= 15 km', 'au-medio au-certo-txt') })]
      ]
    },
    caber: {
      montar(p) { return { g: barra(p, '', 10, 34, 45, COR.vermelho), t: texto(p, 'guindaste de 15 m = 1 500 cm', 50, 60, 'au-pequeno'), u: texto(p, '', 50, 82) }; },
      passos: [
        [2400, 'Um guindaste de 15 m precisa ter <b>no máximo 1 cm</b> no desenho.'],
        [2600, 'Escala 1 : 500: 1 500 ÷ 500 = <b>3 cm</b>. Grande demais.', a => { largura(a.g, 45, '3 cm ✗', COR.vermelho); por(a.u, { html: N('1 : 500 → 3 cm ✗', 'au-medio au-errado-txt') }); }],
        [2600, 'Escala 1 : 1 500: 1 500 ÷ 1 500 = <b>1 cm</b>. Cabe!', a => { largura(a.g, 15, '1 cm', COR.verde); por(a.u, { html: N('1 : 1 500 → 1 cm ✓', 'au-medio au-certo-txt') }); }],
        [3000, 'Quanto <b>maior o denominador</b>, menor o desenho.', a => { largura(a.g, 7.5, '', COR.verde); por(a.u, { html: N('1 : 3 000 → 0,5 cm', 'au-medio') }); }]
      ]
    },
    area: {
      montar(p) { return { g: grade(p, 30, 50, 24, 3), t: texto(p, 'lado 1 → área 1', 72, 50) }; },
      passos: [
        [2200, 'Um quadradinho de lado 1: área 1.', a => pinta(a.g, k => k === 0, 'au-on', 0)],
        [2800, 'Dobre o lado: cabem <b>2 × 2 = 4</b> quadradinhos. Área × 4.', a => { pinta(a.g, k => k % 3 < 2 && k < 6, 'au-on', 60); por(a.t, { html: N('lado × 2 → área × 4', 'au-medio au-cor-d') }); }],
        [3000, 'Triplique o lado: <b>3 × 3 = 9</b>. Área × k².', a => { pinta(a.g, () => true, 'au-on', 60); por(a.t, { html: N('lado × 3 → área × 9', 'au-medio au-certo-txt') }); }]
      ]
    },
    volume: {
      montar(p) { return { c: ator(p, '<span style="font-size:34px">🧊</span>', 30, 46), t: texto(p, 'aresta 1 → volume 1', 72, 46) }; },
      passos: [
        [2200, 'Um cubinho de aresta 1: volume 1.'],
        [3000, 'Dobre a aresta: <b>2 × 2 × 2 = 8</b> cubinhos. Volume × 8.', a => { por(a.c, { html: `<span style="font-size:22px;line-height:1.1;display:block;text-align:center">${'🧊'.repeat(4)}<br>${'🧊'.repeat(4)}</span>` }); por(a.t, { html: N('aresta × 2 → volume × 8', 'au-medio au-cor-d') }); }],
        [3200, 'Na escala 1 : k, o volume muda <b>k³</b> vezes. Escala 1 : 100 → volume 1 000 000 de vezes.', a => por(a.t, { html: N('volume × k³', 'au-medio au-certo-txt') })]
      ]
    }
  };

  // ---------- questões ----------
  const basico = [
    { t: 'Num grupo há 15 meninas e 10 meninos. Qual a razão entre meninas e meninos?', a: ['2 : 3', '3 : 2', '3 : 5', '5 : 3'], c: 1, r: ['15 : 10, dividindo os dois por 5.', '<b>3 : 2</b>.'] },
    { t: 'Qual a razão entre 30 minutos e 2 horas?', a: ['15 : 1', '1 : 4', '1 : 15', '4 : 1'], c: 1, r: ['Mesma unidade: 2 h = 120 min.', '30 : 120 = <b>1 : 4</b>.'], armadilha: 'Dividir 30 por 2 sem converter as horas.' },
    { t: 'Um ônibus percorreu 360 km em 4 horas. Qual a velocidade média?', a: ['80 km/h', '90 km/h', '1 440 km/h', '100 km/h'], c: 1, r: ['v = distância ÷ tempo.', '360 ÷ 4 = <b>90 km/h</b>.'] },
    { t: 'Quanto é 36 km/h em m/s?', a: ['10 m/s', '129,6 m/s', '36 m/s', '3,6 m/s'], c: 0, r: ['km/h para m/s: divida por 3,6.', '36 ÷ 3,6 = <b>10 m/s</b>.'] },
    { t: 'Num mapa de escala 1 : 100 000, duas cidades estão a 7 cm. Qual a distância real?', a: ['700 m', '7 km', '70 km', '0,7 km'], c: 1, r: ['7 × 100 000 = 700 000 cm.', '700 000 cm ÷ 100 000 = <b>7 km</b>.'] },
    { t: 'Uma planta está na escala 1 : 50. Uma parede de 4 m aparece com quantos cm?', a: ['2 cm', '8 cm', '20 cm', '200 cm'], c: 1, r: ['4 m = 400 cm.', '400 ÷ 50 = <b>8 cm</b>.'] },
    { t: 'Um objeto tem 300 g e 400 cm³. Qual a densidade?', a: ['0,75 g/cm³', '1,33 g/cm³', '120 g/cm³', '7,5 g/cm³'], c: 0, r: ['Densidade = massa ÷ volume.', '300 ÷ 400 = <b>0,75 g/cm³</b>.'] },
    { t: 'Um carro faz 14 km por litro. Quantos litros gasta em 420 km?', a: ['20', '30', '42', '5 880'], c: 1, r: ['Litros = distância ÷ consumo.', '420 ÷ 14 = <b>30 litros</b>.'] },
    { t: 'Uma cidade tem 240 000 habitantes em 80 km². Qual a densidade demográfica?', a: ['300 hab/km²', '3 000 hab/km²', '30 hab/km²', '19 200 000 hab/km²'], c: 1, r: ['Habitantes ÷ área.', '240 000 ÷ 80 = <b>3 000 hab/km²</b>.'] },
    { t: 'Na escala 1 : 10, qual a razão entre a área do desenho e a área real?', a: ['1 : 10', '1 : 20', '1 : 100', '1 : 1 000'], c: 2, r: ['Área vai ao quadrado.', '1 : 10² = <b>1 : 100</b>.'] }
  ];
  const enemNivel = [
    { t: 'Um aluno mediu 5 cm entre duas cidades num mapa de escala 1 : 2 000 000. A distância real é:', a: ['10 km', '40 km', '100 km', '400 km', '1 000 km'], c: 2, r: ['5 × 2 000 000 = 10 000 000 cm.', '÷ 100 000 = <b>100 km</b>.'] },
    { t: 'Numa viagem de 300 km, um carro fez os primeiros 150 km a 100 km/h e os outros 150 km a 50 km/h. A velocidade média na viagem toda foi de:', a: ['75 km/h', '66,7 km/h', '70 km/h', '60 km/h', '80 km/h'], c: 1, r: ['Tempos: 150 ÷ 100 = 1,5 h e 150 ÷ 50 = 3 h. Total 4,5 h.', 'v = 300 ÷ 4,5 ≈ <b>66,7 km/h</b>.'], armadilha: 'Fazer a média das velocidades (75): o carro passou mais tempo no trecho lento.' },
    { t: 'Detergente: frasco de 500 mL por R$ 3,50 ou de 2 L por R$ 12,00. Qual é mais barato por litro, e quanto custa o litro dele?', a: ['O de 500 mL, R$ 7,00', 'O de 2 L, R$ 6,00', 'O de 2 L, R$ 7,00', 'O de 500 mL, R$ 6,00', 'Os dois custam igual'], c: 1, r: ['500 mL: 3,50 × 2 = R$ 7,00 por litro.', '2 L: 12 ÷ 2 = R$ 6,00 por litro.', 'O de <b>2 L</b>.'] },
    { t: 'Uma torneira despeja 12 litros por minuto. Em quanto tempo enche um tanque de 1 800 litros?', a: ['15 min', '2 h 30 min', '1 h 50 min', '150 h', '1 h 30 min'], c: 1, r: ['Tempo = volume ÷ vazão = 1 800 ÷ 12 = 150 min.', '150 min = <b>2 h 30 min</b>.'] },
    { t: 'Um terreno de 20 m por 30 m será desenhado numa folha cujo maior lado útil é de 15 cm. A maior escala possível para o desenho caber é:', a: ['1 : 100', '1 : 150', '1 : 200', '1 : 300', '1 : 2 000'], c: 2, r: ['O lado maior, 30 m = 3 000 cm, tem que caber em 15 cm.', '3 000 ÷ 15 = 200 → <b>1 : 200</b>. Com denominador menor o desenho não cabe; maior, cabe, mas fica menor.'] },
    { t: 'Uma maquete na escala 1 : 50 tem uma piscina com 30 cm² de área. A área real da piscina é:', a: ['15 m²', '7,5 m²', '1,5 m²', '75 m²', '150 m²'], c: 1, r: ['Escala de área: 1 : 2 500.', '30 × 2 500 = 75 000 cm².', '÷ 10 000 = <b>7,5 m²</b>.'], armadilha: 'Multiplicar só por 50 e achar 1 500 cm².' },
    { t: 'Um atleta correu 10 km em 50 minutos. Sua velocidade média foi de:', a: ['5 km/h', '12 km/h', '20 km/h', '15 km/h', '0,2 km/h'], c: 1, r: ['50 min = 5/6 h.', '10 ÷ (5/6) = <b>12 km/h</b>. Ou: 10 km em 50 min = 2 km a cada 10 min = 12 km por hora.'] },
    { t: 'Um bloco de 2 kg tem volume de 2 500 cm³. Sua densidade, em g/cm³, é:', a: ['1,25', '0,8', '0,08', '8', '1 250'], c: 1, r: ['2 kg = 2 000 g.', '2 000 ÷ 2 500 = <b>0,8 g/cm³</b> (boia na água).'] },
    { t: 'Na planta de uma casa (escala 1 : 100), a sala mede 4 cm × 5 cm. A área real da sala é:', a: ['20 m²', '200 m²', '2 m²', '2 000 cm²', '0,2 m²'], c: 0, r: ['Medidas reais: 4 m × 5 m.', 'Área: <b>20 m²</b>.'] },
    { t: 'Dois mapas mostram a mesma região, nas escalas 1 : 20 000 e 1 : 100 000. Uma rua de 3 cm no primeiro mede quanto no segundo?', a: ['15 cm', '0,6 cm', '6 cm', '1,5 cm', '0,3 cm'], c: 1, r: ['Real: 3 × 20 000 = 60 000 cm.', 'No segundo: 60 000 ÷ 100 000 = <b>0,6 cm</b>.'] }
  ];
  const dificil = [
    { t: 'Uma réplica de estátua na escala 1 : 20 tem 4 cm³ de bronze. Quantos litros de bronze tem a estátua original?', a: ['0,08', '1,6', '32', '320', '80'], c: 2, r: ['Escala de volume: 20³ = 8 000.', '4 × 8 000 = 32 000 cm³.', '32 000 cm³ = <b>32 L</b>.'] },
    { t: 'Uma caixa-d\'água real de 1 000 L foi representada numa maquete com 1 L de capacidade. A escala de comprimento da maquete é:', a: ['1 : 10', '1 : 100', '1 : 1 000', '1 : 31,6', '1 : 3'], c: 0, r: ['Razão de volumes: 1 : 1 000.', 'Comprimento: k = ∛1 000 = 10.', 'Escala <b>1 : 10</b>.'], armadilha: 'Achar que a escala de comprimento é a mesma do volume (1 : 1 000).' },
    { t: 'Um carro percorreu metade de uma estrada a 90 km/h e a outra metade a 60 km/h. A velocidade média no percurso inteiro foi:', a: ['75 km/h', '72 km/h', '70 km/h', '80 km/h', '65 km/h'], c: 1, r: ['Suponha 180 km: 90 km a 90 km/h (1 h) e 90 km a 60 km/h (1,5 h).', '180 ÷ 2,5 = <b>72 km/h</b>.'], armadilha: 'Média simples (75): metades iguais de distância não são metades iguais de tempo.' },
    { t: 'O corpo A tem o dobro da massa de B e o triplo do volume de B. A razão entre as densidades de A e de B é:', a: ['2 : 3', '3 : 2', '6 : 1', '1 : 6', '1 : 1'], c: 0, r: ['dA = 2m ÷ 3V = (2/3) · (m ÷ V).', 'dA : dB = <b>2 : 3</b>.'] },
    { t: 'Ampliou-se uma foto de 10 cm × 15 cm até que a área ficasse 4 vezes maior. As novas medidas são:', a: ['40 cm × 60 cm', '20 cm × 30 cm', '14 cm × 19 cm', '25 cm × 37,5 cm', '10 cm × 60 cm'], c: 1, r: ['Área × 4 → cada lado × √4 = × 2.', 'Novas medidas: <b>20 cm × 30 cm</b>.'], armadilha: 'Multiplicar os lados por 4: a área ficaria 16 vezes maior.' },
    { t: 'Na escala 1 : 25 000, um lago aparece com 8 cm². Qual a área real do lago, em km²?', a: ['0,2', '0,5', '5', '20', '50'], c: 1, r: ['Escala de área: 25 000² = 625 000 000.', '8 × 625 000 000 = 5 000 000 000 cm².', '1 km² = 10 000 000 000 cm² → <b>0,5 km²</b>.'] },
    { t: 'Um jogador entrou no começo do 2º tempo (45 min) e correu 4,5 km até o fim dele. Na prorrogação de 30 min, manteve a mesma velocidade média. Quanto correu no total?', a: ['4,5 km', '6,0 km', '7,5 km', '9,0 km', '12,0 km'], c: 2, r: ['4,5 km em 45 min = 0,1 km por minuto.', 'Prorrogação: 30 × 0,1 = 3 km.', 'Total: 4,5 + 3 = <b>7,5 km</b> (ENEM 2025).'] },
    { t: 'Uma maquete tem escala de comprimento 1 : 50. Um caminhão de brinquedo que leva 2 kg de areia (mesmo material) representaria um caminhão real que leva:', a: ['100 kg', '5 t', '250 t', '100 t', '2,5 t'], c: 2, r: ['Massa do mesmo material é proporcional ao volume: × 50³ = 125 000.', '2 kg × 125 000 = 250 000 kg = <b>250 t</b>.'] }
  ];
  const md = s => s.split('\n\n').map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
  const Q = (fonte, t, a, c, r, armadilha) => ({ fonte, fixa: true, t: md(t), a, c, r, armadilha });
  const enemReal = [
    Q('ENEM 2011 · Questão 143', 'Para uma atividade realizada no laboratório de Matemática, um aluno precisa construir uma maquete da quadra de esportes da escola que tem 28 m de comprimento por 12 m de largura. A maquete deverá ser construída na escala de 1 : 250.\n\nQue medidas de comprimento e largura, em cm, o aluno utilizará na construção da maquete?',
      ['4,8 e 11,2', '7,0 e 3,0', '11,2 e 4,8', '28,0 e 12,0', '30,0 e 70,0'], 2, ['Converta para cm: 28 m = 2 800 cm e 12 m = 1 200 cm.', 'Real → maquete: divida por 250. 2 800 ÷ 250 = 11,2 e 1 200 ÷ 250 = 4,8.', 'Comprimento e largura, nessa ordem: <b>11,2 e 4,8</b>. Resposta: C.'], 'A alternativa A tem os mesmos números na ordem trocada.'),
    Q('ENEM 2011 · Questão 146', 'Sabe-se que a distância real, em linha reta, de uma cidade A, localizada no estado de São Paulo, a uma cidade B, localizada no estado de Alagoas, é igual a 2 000 km. Um estudante, ao analisar um mapa, verificou com sua régua que a distância entre essas duas cidades, A e B, era 8 cm.\n\nOs dados nos indicam que o mapa observado pelo estudante está na escala de',
      ['1 : 250.', '1 : 2 500.', '1 : 25 000.', '1 : 250 000.', '1 : 25 000 000.'], 4, ['Mesma unidade: 2 000 km = 200 000 000 cm.', 'Escala = 8 : 200 000 000 = 1 : 25 000 000.', 'Resposta: E.'], 'Esquecer de converter km em cm e achar 1 : 250.'),
    Q('ENEM 2010 · Questão 137', 'No monte de Cerro Armazones, no deserto de Atacama, no Chile, ficará o maior telescópio da superfície terrestre, o Telescópio Europeu Extremamente Grande (E-ELT). O E-ELT terá um espelho primário de 42 m de diâmetro, “o maior olho do mundo voltado para o céu”.\n\nAo ler esse texto em uma sala de aula, uma professora fez uma suposição de que o diâmetro do olho humano mede aproximadamente 2,1 cm.\n\nQual a razão entre o diâmetro aproximado do olho humano, suposto pela professora, e o diâmetro do espelho primário do telescópio citado?',
      ['1 : 20', '1 : 100', '1 : 200', '1 : 1 000', '1 : 2 000'], 4, ['Mesma unidade: 42 m = 4 200 cm.', '2,1 : 4 200 → divida os dois por 2,1: 1 : 2 000.', 'Resposta: E.']),
    Q('ENEM 2022 · Questão 139', 'Um casal está reformando a cozinha de casa e decidiu comprar um refrigerador novo. Observando a planta da nova cozinha, desenhada na escala de 1: 50, notaram que o espaço destinado ao refrigerador tinha 3,8 cm de altura e 1,6 cm de largura. Eles sabem que os fabricantes de refrigeradores indicam que, para um bom funcionamento e fácil manejo na limpeza, esses eletrodomésticos devem ser colocados em espaços que permitam uma distância de, pelo menos, 10 cm de outros móveis ou paredes, tanto na parte superior quanto nas laterais. O casal comprou um refrigerador que caberia no local a ele destinado na nova cozinha, seguindo as instruções do fabricante.\n\nEsse refrigerador tem altura e largura máximas, em metro, respectivamente, iguais a',
      ['1,80 e 0,60.', '1,80 e 0,70.', '1,90 e 0,80.', '2,00 e 0,90.', '2,00 e 1,00.'], 0, ['Espaço real: 3,8 × 50 = 190 cm de altura e 1,6 × 50 = 80 cm de largura.', 'Altura: sobra 10 cm em cima → 180 cm. Largura: 10 cm de cada lado → 80 − 20 = 60 cm.', '<b>1,80 m e 0,60 m</b>. Resposta: A.'], 'Tirar 10 cm só de um lado da largura (dá 0,70).'),
    Q('ENEM 2018 · Questão 169', 'Uma empresa de comunicação tem a tarefa de elaborar um material publicitário de um estaleiro para divulgar um novo navio, equipado com um guindaste de 15m de altura e uma esteira de 90 m de comprimento. No desenho desse navio, a representação do guindaste deve ter sua altura entre 0,5 cm e 1 cm, enquanto a esteira deve apresentar comprimento superior a 4 cm. Todo o desenho deverá ser feito em uma escala 1 : X.\n\nOs valores possíveis para X são, apenas,',
      ['X > 1 500.', 'X < 3 000.', '1 500 < X < 2 250.', '1 500 < X < 3 000.', '2 250 < X < 3 000.'], 2, ['Guindaste: 1 500 cm ÷ X entre 0,5 e 1 → X entre 1 500 e 3 000.', 'Esteira: 9 000 cm ÷ X &gt; 4 → X &lt; 2 250.', 'As duas juntas: <b>1 500 &lt; X &lt; 2 250</b>. Resposta: C.'], 'Usar só a condição do guindaste (alternativa D).'),
    Q('ENEM 2024 · Questão 151', 'O arquiteto Renzo Piano exibiu a maquete da nova sede do Museu Whitney de Arte Americana, um prédio assimétrico que tem um vão aberto para a galeria principal, cuja medida da área é 1 672 m².\n\nConsidere que a escala da maquete exibida é 1 : 200.\n\nA medida da área do vão aberto nessa maquete, em centímetro quadrado, é',
      ['4,18.', '8,36.', '41,80.', '83,60.', '418,00.'], 4, ['Escala de área: 1 : 200² = 1 : 40 000.', '1 672 m² = 16 720 000 cm². ÷ 40 000 = 418 cm².', 'Resposta: E.'], 'Dividir só por 200 (escala de comprimento) ou esquecer que 1 m² = 10 000 cm².'),
    Q('ENEM 2014 · Questão 156', 'O condomínio de um edifício permite que cada proprietário de apartamento construa um armário em sua vaga de garagem. O projeto da garagem, na escala 1 : 100, foi disponibilizado aos interessados já com as especificações das dimensões do armário, que deveria ter o formato de um paralelepípedo retângulo reto, com dimensões, no projeto, iguais a 3 cm, 1 cm e 2 cm.\n\nO volume real do armário, em centímetros cúbicos, será',
      ['6.', '600.', '6 000.', '60 000.', '6 000 000.'], 4, ['Volume no projeto: 3 × 1 × 2 = 6 cm³.', 'Escala de volume: 100³ = 1 000 000.', '6 × 1 000 000 = <b>6 000 000 cm³</b> (6 m³). Resposta: E.']),
    Q('ENEM 2017 · Questão 158', 'Em uma de suas viagens, um turista comprou uma lembrança de um dos monumentos que visitou. Na base do objeto há informações dizendo que se trata de uma peça em escala 1: 400, e que seu volume é de 25 cm³.\n\nO volume do monumento original, em metro cúbico, é de',
      ['100', '400', '1600', '6250', '10000'], 2, ['Escala de volume: 400³ = 64 000 000.', '25 × 64 000 000 = 1 600 000 000 cm³.', '1 m³ = 1 000 000 cm³ → <b>1 600 m³</b>. Resposta: C.']),
    Q('ENEM 2019 · Questão 158', 'Comum em lançamentos de empreendimentos imobiliários, as maquetes de condomínios funcionam como uma ótima ferramenta de marketing para as construtoras, pois, além de encantar clientes, auxiliam de maneira significativa os corretores na negociação e venda de imóveis.\n\nUm condomínio está sendo lançado em um novo bairro de uma cidade. Na maquete projetada pela construtora, em escala de 1 : 200, existe um reservatório de água com capacidade de 45 cm³.\n\nQuando todas as famílias estiverem residindo no condomínio, a estimativa é que, por dia, sejam consumidos 30.000 litros de água.\n\nEm uma eventual falta de água, o reservatório cheio será suficiente para abastecer o condomínio por quantos dias?',
      ['30', '15', '12', '6', '3'], 2, ['Volume real: 45 × 200³ = 45 × 8 000 000 = 360 000 000 cm³.', '1 L = 1 000 cm³ → 360 000 L.', '360 000 ÷ 30 000 = <b>12 dias</b>. Resposta: C.']),
    Q('ENEM 2020 · Questão 138', 'A caixa-d’água de um edifício terá a forma de um paralelepípedo retângulo reto com volume igual a 28 080 litros. Em uma maquete que representa o edifício, a caixa d’água tem dimensões 2 cm x 3,51 cm x 4 cm.\n\nDado: 1 dm³ = 1 L\n\nA escala usada pelo arquiteto foi',
      ['1 : 10', '1 : 100', '1 : 1 000', '1 : 10 000', '1 : 100 000'], 1, ['Volume na maquete: 2 × 3,51 × 4 = 28,08 cm³.', 'Volume real: 28 080 L = 28 080 dm³ = 28 080 000 cm³. Razão: 28,08 : 28 080 000 = 1 : 1 000 000.', 'k³ = 1 000 000 → k = 100. Escala <b>1 : 100</b>. Resposta: B.'], 'Responder 1 : 1 000 000 (é a razão dos volumes, não a escala).'),
    Q('ENEM 2025 · Questão 136', 'Uma pessoa pretende instalar um kit de gás natural veicular (GNV) em seu carro. Na loja que escolheu para realizar a compra e instalação desse kit, havia cinco modelos de cilindro para armazenamento do gás, cujas capacidades, em metro cúbico, eram, respectivamente: 10, 14, 17, 21 e 25. O preço do cilindro é proporcional à sua capacidade. Esse carro rodará 30 km diariamente, 7 dias por semana, e o consumo do GNV é de 1 m³ a cada 13 km rodados. A pessoa escolherá o modelo de cilindro de menor preço e que garanta apenas um abastecimento semanal.\n\nNessas condições, qual será a capacidade, em metro cúbico, do cilindro escolhido por essa pessoa?',
      ['10', '14', '17', '21', '25'], 2, ['Por semana: 30 × 7 = 210 km.', 'Gás: 210 ÷ 13 ≈ 16,2 m³.', 'O menor cilindro que comporta isso é o de <b>17 m³</b>. Resposta: C.']),
    Q('ENEM 2016 · Questão 163', 'Densidade absoluta (d) é a razão entre a massa de um corpo e o volume por ele ocupado. Um professor propôs à sua turma que os alunos analisassem a densidade de três corpos: dA, dB, dC. Os alunos verificaram que o corpo A possuía 1,5 vez a massa do corpo B e esse, por sua vez, tinha 3/4 da massa do corpo C. Observaram, ainda, que o volume do corpo A era o mesmo do corpo B e 20% maior do que o volume do corpo C.\n\nApós a análise, os alunos ordenaram corretamente as densidades desses corpos da seguinte maneira',
      ['dB < dA < dC', 'dB = dA < dC', 'dC < dB = dA', 'dB < dC < dA', 'dC < dB < dA'], 0, ['Dê valores: massa de C = 4, de B = 3 (3/4 de 4), de A = 4,5 (1,5 × 3).', 'Volumes: C = 1, A = B = 1,2 (20% maior que C).', 'dA = 4,5 ÷ 1,2 = 3,75; dB = 3 ÷ 1,2 = 2,5; dC = 4. Ordem: <b>dB &lt; dA &lt; dC</b>. Resposta: A.'])
  ];
  const final = [basico[1], basico[9], enemNivel[1], enemNivel[4], enemNivel[5], dificil[2], dificil[4], enemReal[3], enemReal[5], enemReal[9]];

  cursoMM.cursos.razao = {
    rotulo: 'Matemática · Módulo 2 · Curso completo',
    titulo: 'Razão e escala',
    abre: 'Comparar quantidades, velocidade, densidade e preço por quilo, mapas, plantas e maquetes: tudo o que o ENEM cobra de razão e escala, com simulações e questões reais.',
    etapas: [
      { id: 'base', tipo: 'aula', grupo: 'Aprender', icone: '🗺️', nome: 'Base: a aula interativa', min: 12 },
      { id: 'c1', tipo: 'capitulo', grupo: 'Aprender', icone: '⚖️', nome: 'O que é uma razão', min: 14 },
      { id: 'c2', tipo: 'capitulo', grupo: 'Aprender', icone: '🚗', nome: 'Razões com unidade', min: 16 },
      { id: 'c3', tipo: 'capitulo', grupo: 'Aprender', icone: '📏', nome: 'Escala de mapas e plantas', min: 16 },
      { id: 'c4', tipo: 'capitulo', grupo: 'Aprender', icone: '🧊', nome: 'Escala de área e volume', min: 18 },
      { id: 'n1', tipo: 'lista', grupo: 'Praticar', icone: '🟢', nome: 'Nível 1 · Básico', sobre: 'Para fixar as contas.', min: 18, questoes: basico.map(q => ({ ...q, nivel: 'Básico' })) },
      { id: 'n2', tipo: 'lista', grupo: 'Praticar', icone: '🟡', nome: 'Nível 2 · ENEM', sobre: 'No estilo e na dificuldade média do ENEM.', min: 25, questoes: enemNivel.map(q => ({ ...q, nivel: 'Nível ENEM' })) },
      { id: 'n3', tipo: 'lista', grupo: 'Praticar', icone: '🔴', nome: 'Nível 3 · ENEM difícil', sobre: 'As que separam as notas altas.', min: 28, questoes: dificil.map(q => ({ ...q, nivel: 'ENEM difícil' })) },
      { id: 'enem', tipo: 'lista', grupo: 'ENEM de verdade', icone: '📄', nome: 'Questões reais do ENEM', sobre: '12 questões das provas do INEP (2010 a 2025), com resolução passo a passo.', min: 45, questoes: enemReal },
      { id: 'final', tipo: 'revisao', grupo: 'Fechar', icone: '🏁', nome: 'Revisão e teste final', min: 22, questoes: final }
    ],
    capitulos,
    filmes
  };
})();
