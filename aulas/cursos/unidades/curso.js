// Curso de Unidades de medida (Matemática · Módulo 1). Conteúdo próprio do M&M Estudos.
// Questões reais do ENEM: provas do INEP, resoluções nossas.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const num = x => x >= 1e9 || (x > 0 && x < 1e-6) ? x.toExponential(2).replace('.', ',').replace('e+', ' × 10^').replace('e', ' × 10^') : x.toLocaleString('pt-BR', { maximumFractionDigits: 6 });

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>A escadinha: comprimento, massa e capacidade</h1>
      <p class="au-abre">Quilo, hecto, deca, unidade, deci, centi, mili. Os mesmos prefixos servem para metro, grama e litro, e cada degrau é um fator 10.</p></header>
      <section class="cr-sim" aria-label="Escadinha de unidades"><h3>Converta andando na escada</h3>
        ${ctl('u1-v', 'Valor', 1, 999, 250)}
        <div class="au-controle"><label for="u1-de">De</label><select id="u1-de"></select></div><div class="au-controle"><label for="u1-para">Para</label><select id="u1-para"></select></div>
        <div id="u1-escada" style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;align-items:end;height:120px;margin:10px 0"></div>
        <p class="au-formula" id="u1-conta"></p></section>
      <section class="au-bloco"><h2>Descer multiplica, subir divide</h2>
        <div class="au-filme" data-filme="escada" aria-label="Animação: 2,5 km viram 2 500 m"></div>
        <p>Para ir de uma unidade <b>maior para menor</b> (descer a escada), <b>multiplique por 10</b> a cada degrau: 2,5 km → 25 hm → 250 dam → 2 500 m. Para subir, divida. 3 degraus = × ou ÷ 1 000.</p>
        <div class="au-quadro"><div><b>k (quilo)</b>× 1 000</div><div><b>h (hecto)</b>× 100</div><div><b>da (deca)</b>× 10</div><div><b>unidade</b>m · g · L</div><div><b>d (deci)</b>÷ 10</div><div><b>c (centi)</b>÷ 100</div><div><b>m (mili)</b>÷ 1 000</div></div></section>
      <section class="au-bloco"><h2>As mais cobradas</h2>
        <ul class="au-pegadinhas"><li>1 km = 1 000 m; 1 m = 100 cm = 1 000 mm.</li><li>1 kg = 1 000 g; 1 g = 1 000 mg; <b>1 tonelada = 1 000 kg</b>.</li><li>1 L = 1 000 mL; 1 cL = 10 mL (centésima parte do litro).</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> cada degrau é × 10 ou ÷ 10. Desce multiplica, sobe divide. Antes de converter, estime: 355 mL é um terço de litro.</p></section>
      ${P(perg('3,2 kg em gramas:', ['32', '320', '3 200', '0,0032'], 2, 'kg → g: 3 degraus, × 1 000.') + perg('750 mL em litros:', ['7,5', '0,75', '75', '0,075'], 1, 'mL → L: sobe 3, ÷ 1 000.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Área e volume: os degraus valem mais</h1>
      <p class="au-abre">Um metro tem 100 cm, mas um metro quadrado tem 10 000 cm². Quem esquece de elevar o fator ao quadrado erra a questão inteira. E 1 dm³ é exatamente 1 litro.</p></header>
      <section class="cr-sim" aria-label="Metro quadrado em centímetros quadrados"><h3>Quantos quadradinhos menores cabem no maior?</h3>
        ${ctl('u2-k', 'Lado do grande, em unidades pequenas', 2, 10, 10)}
        <div class="au-controle"><label for="u2-dim">Dimensão</label><select id="u2-dim"><option value="1">comprimento</option><option value="2" selected>área</option><option value="3">volume</option></select></div>
        <div id="u2-grade" style="display:grid;gap:1px;max-width:240px;aspect-ratio:1;margin:8px auto"></div><p class="au-formula" id="u2-conta"></p></section>
      <section class="au-bloco"><h2>Por que ao quadrado e ao cubo</h2>
        <div class="au-filme" data-filme="area" aria-label="Animação: 1 m² = 100 × 100 cm²"></div>
        <p>Um quadrado de 1 m de lado tem 100 cm de lado. Cabem 100 fileiras de 100 quadradinhos de 1 cm²: <b>10 000 cm²</b>. Em área, cada degrau vale <b>× 100</b>; em volume, <b>× 1 000</b>.</p></section>
      <section class="au-bloco"><h2>Unidades especiais</h2>
        <ul class="au-pegadinhas"><li><b>1 hectare (ha) = 1 hm² = 10 000 m²</b> (um quadrado de 100 m × 100 m, quase um campo de futebol).</li><li>1 km² = 100 ha = 1 000 000 m².</li><li><b>1 dm³ = 1 L</b>; <b>1 m³ = 1 000 L</b>; 1 cm³ = 1 mL.</li><li>Água: 1 L tem massa de ≈ 1 kg.</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> comprimento × 10 por degrau; área × 100; volume × 1 000. Litro é dm³.</p></section>
      ${P(perg('2,5 m² em cm²:', ['250', '2 500', '25 000', '250 000'], 2, 'm² → cm²: 2 degraus × 100 cada = × 10 000.') + perg('Uma caixa-d’água de 1,2 m × 1 m × 0,5 m comporta:', ['600 L', '60 L', '6 000 L', '2,7 L'], 0, '0,6 m³ = 600 L.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Tempo e velocidade: a base 60</h1>
      <p class="au-abre">O tempo não é decimal: uma hora tem 60 minutos. Por isso 1,5 h é 1 h 30 min, e não 1 h 50 min. E km/h vira m/s dividindo por 3,6.</p></header>
      <section class="cr-sim" aria-label="Horas decimais"><h3>Hora decimal ou hora e minuto?</h3>
        ${ctl('u3-h', 'Horas (em décimos)', 1, 60, 25)}
        <div class="cr-trio"><div><small>Decimal</small><span class="cr-num" id="u3-d"></span></div><div><small>Horas e minutos</small><span class="cr-num" id="u3-hm"></span></div><div><small>Em minutos</small><span class="cr-num" id="u3-m"></span></div></div>
        ${ctl('u3-v', 'Velocidade (km/h)', 18, 180, 72)}<p class="au-formula" id="u3-conta"></p></section>
      <section class="au-bloco"><h2>Converter tempo</h2>
        <div class="au-filme" data-filme="relogio" aria-label="Animação: 2,4 h = 2 h 24 min"></div>
        <p>2,4 h = 2 h + 0,4 h. E 0,4 h = 0,4 × 60 = <b>24 min</b>. Ao contrário: 45 min = 45/60 = 0,75 h. 1 dia = 24 h = 1 440 min = 86 400 s.</p></section>
      <section class="au-bloco"><h2>Velocidade</h2>
        <p>v = distância ÷ tempo. <b>km/h ÷ 3,6 = m/s</b>, porque 1 km/h = 1 000 m ÷ 3 600 s. 72 km/h = 20 m/s; 36 km/h = 10 m/s. De m/s para km/h, multiplique por 3,6.</p>
        <p><b>Vazão</b> funciona igual: litros por minuto, m³ por hora. 1 m³/h = 1 000 L ÷ 60 min ≈ 16,7 L/min.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> tempo é base 60 (parte decimal × 60). km/h ÷ 3,6 = m/s.</p></section>
      ${P(perg('1 h 45 min em horas:', ['1,45 h', '1,75 h', '1,5 h', '1,85 h'], 1, '45/60 = 0,75.') + perg('108 km/h em m/s:', ['30', '388,8', '10,8', '300'], 0, '108 ÷ 3,6 = 30.'))}`,
    c4: `<header><div class="au-trilha">Aprender · Capítulo 4</div><h1>Unidades estranhas e problemas do ENEM</h1>
      <p class="au-abre">Onça fluida, polegada, megapixel, byte, hectare. O ENEM adora uma unidade que você nunca viu, e sempre dá a equivalência no texto. O segredo é a regra de três e a estimativa.</p></header>
      <section class="cr-sim" aria-label="Fator de conversão"><h3>Multiplique pela fração que vale 1</h3>
        <div class="au-controle"><label for="u4-c">Conversão</label><select id="u4-c"></select></div>
        ${ctl('u4-v', 'Valor', 1, 500, 355)}
        <p class="au-formula" id="u4-conta"></p><div class="au-recado" id="u4-recado"></div></section>
      <section class="au-bloco"><h2>O fator que vale 1</h2>
        <div class="au-filme" data-filme="fator" aria-label="Animação: 355 mL em onças fluidas"></div>
        <p>Se 1 fl oz = 2,95 cL = 29,5 mL, então (1 fl oz)/(29,5 mL) <b>vale 1</b>. Multiplicar por 1 não muda a quantidade, só a unidade: 355 mL × (1 fl oz / 29,5 mL) ≈ <b>12 fl oz</b>. A unidade de cima cancela a de baixo.</p></section>
      <section class="au-bloco"><h2>Dados digitais</h2>
        <p>1 byte = 8 bits. Com prefixos de mil (como o ENEM costuma dar): 1 KB = 1 000 bytes, 1 MB = 1 000 KB, 1 GB = 1 000 MB, 1 TB = 1 000 GB. Megapixel = 1 milhão de pontos.</p>
        <p><b>Estratégia:</b> 1) converta tudo para a mesma unidade antes de calcular; 2) estime a ordem de grandeza; 3) confira se a resposta faz sentido (uma lata não tem 120 onças).</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> multiplique pela fração-equivalência, cancelando unidades. Estime antes de marcar.</p></section>
      ${P(perg('1 polegada = 2,54 cm. Uma tela de 40 polegadas tem diagonal de cerca de:', ['1 m', '16 cm', '10 m', '40 cm'], 0, '40 × 2,54 = 101,6 cm ≈ 1 m.') + perg('Um arquivo de 4 MB em KB (1 MB = 1 000 KB):', ['0,004', '4 000', '400', '4 000 000'], 1, '4 × 1 000 = 4 000 KB.'))}`
  };

  const pref = ['k', 'h', 'da', '', 'd', 'c', 'm'];
  const conv = [
    ['mL → onça fluida (1 fl oz = 29,5 mL)', 1 / 29.5, 'mL', 'fl oz'], ['polegada → cm (1 pol = 2,54 cm)', 2.54, 'pol', 'cm'],
    ['milha → km (1 mi ≈ 1,61 km)', 1.61, 'mi', 'km'], ['hectare → m² (1 ha = 10 000 m²)', 10000, 'ha', 'm²'],
    ['libra → kg (1 lb ≈ 0,454 kg)', 0.454, 'lb', 'kg'], ['pé → m (1 pé = 0,3048 m)', 0.3048, 'pé', 'm']
  ];

  const sims = {
    c1(raiz) {
      const v = $(raiz, 'u1-v'), de = $(raiz, 'u1-de'), pa = $(raiz, 'u1-para');
      const op = pref.map((p, i) => `<option value="${i}">${p}m</option>`).join('');
      de.innerHTML = op; pa.innerHTML = op; de.value = 0; pa.value = 3;
      const des = () => {
        const V = +v.value / 10, a = +de.value, b = +pa.value, d = b - a; $(raiz, 'u1-v-o').textContent = br(V, 1);
        $(raiz, 'u1-escada').innerHTML = pref.map((p, i) => `<div style="text-align:center"><div style="height:${(7 - i) * 14}px;border-radius:4px 4px 0 0;background:${i === a ? COR.azul : i === b ? COR.verde : 'var(--superficie-2)'}"></div><small>${p}m</small></div>`).join('');
        const r = V * 10 ** d;
        $(raiz, 'u1-conta').textContent = d === 0 ? 'Mesma unidade.' : `${br(V, 1)} ${pref[a]}m → ${Math.abs(d)} degrau(s) para ${d > 0 ? 'baixo: × ' : 'cima: ÷ '}${(10 ** Math.abs(d)).toLocaleString('pt-BR')} = ${num(r)} ${pref[b]}m`;
      };
      [v, de, pa].forEach(e => e.addEventListener('input', des)); des();
    },
    c2(raiz) {
      const k = $(raiz, 'u2-k'), dim = $(raiz, 'u2-dim');
      const des = () => {
        const K = +k.value, D = +dim.value; $(raiz, 'u2-k-o').textContent = K;
        const g = $(raiz, 'u2-grade'), lin = D === 1 ? 1 : K;
        g.style.gridTemplateColumns = `repeat(${K},1fr)`; g.style.aspectRatio = D === 1 ? `${K}/1` : '1';
        g.innerHTML = Array.from({ length: K * lin }, (_, i) => `<i style="background:${(i + Math.floor(i / K)) % 2 ? COR.azul : COR.verde};opacity:${D === 3 ? .55 : .85}"></i>`).join('');
        const nome = ['', 'comprimento', 'área', 'volume'][D];
        $(raiz, 'u2-conta').textContent = `${nome}: 1 unidade grande = ${K}${D > 1 ? ['', '', '²', '³'][D] : ''} = ${(K ** D).toLocaleString('pt-BR')} unidades pequenas` + (D === 3 ? ` (desenho mostra 1 camada de ${K * K}; são ${K} camadas)` : '') + (K === 10 ? `. Ex.: 1 m${['', '', '²', '³'][D]} = ${(10 ** D).toLocaleString('pt-BR')} dm${['', '', '²', '³'][D]}` : '');
      };
      k.addEventListener('input', des); dim.addEventListener('input', des); des();
    },
    c3(raiz) {
      const h = $(raiz, 'u3-h'), v = $(raiz, 'u3-v');
      const des = () => {
        const H = +h.value / 10, hi = Math.floor(H), mi = Math.round((H - hi) * 60); $(raiz, 'u3-h-o').textContent = br(H, 1) + ' h';
        $(raiz, 'u3-d').textContent = br(H, 1) + ' h'; $(raiz, 'u3-hm').textContent = `${hi} h ${mi} min`; $(raiz, 'u3-m').textContent = Math.round(H * 60) + ' min';
        const V = +v.value; $(raiz, 'u3-v-o').textContent = V;
        $(raiz, 'u3-conta').textContent = `${V} km/h ÷ 3,6 = ${br(V / 3.6, 1)} m/s. Em ${br(H, 1)} h, anda ${br(V * H, 1)} km.`;
      };
      h.addEventListener('input', des); v.addEventListener('input', des); des();
    },
    c4(raiz) {
      const c = $(raiz, 'u4-c'), v = $(raiz, 'u4-v');
      c.innerHTML = conv.map((x, i) => `<option value="${i}">${x[0]}</option>`).join('');
      const des = () => {
        const [, f, de, pa] = conv[+c.value], V = +v.value; $(raiz, 'u4-v-o').textContent = V;
        $(raiz, 'u4-conta').textContent = `${V} ${de} × (${f < 1 && +c.value === 0 ? '1 fl oz / 29,5 mL' : br(f, 4) + ' ' + pa + ' / 1 ' + de}) = ${num(Math.round(V * f * 100) / 100)} ${pa}`;
        $(raiz, 'u4-recado').textContent = `A unidade "${de}" cancela em cima e embaixo; sobra "${pa}".`;
      };
      c.addEventListener('input', des); v.addEventListener('input', des); des();
    }
  };

  const filmes = {
    escada: { montar: p => ({ t: texto(p, '2,5 km', 50, 18, 'au-medio'), u: texto(p, '', 50, 44, 'au-medio'), v: texto(p, '', 50, 70, 'au-medio'), w: texto(p, '', 50, 92, 'au-pequeno') }), passos: [
      [2000, '2,5 km em metros.'],
      [2400, 'km → hm → dam → m: <b>3 degraus para baixo</b>.', a => por(a.u, { html: N('km → hm → dam → m', 'au-medio') })],
      [2600, 'Descer multiplica: × 10 × 10 × 10 = × 1 000.', a => por(a.v, { html: N('2,5 × 1 000', 'au-medio au-cor-d') })],
      [2800, '= <b>2 500 m</b>.', a => por(a.v, { html: N('2 500 m', 'au-medio au-certo-txt') })]] },
    area: { montar: p => ({ a: barra(p, '1 m', 20, 30, 60, COR.azul, 50), t: texto(p, '', 50, 72, 'au-medio'), u: texto(p, '', 50, 92, 'au-pequeno') }), passos: [
      [2200, 'Um quadrado de <b>1 m</b> de lado: 1 m².'],
      [2600, 'O lado tem 100 cm.', a => { a.a.textContent = '100 cm'; }],
      [2800, '100 fileiras de 100 quadradinhos de 1 cm².', a => por(a.t, { html: N('100 × 100', 'au-medio') })],
      [3000, '1 m² = <b>10 000 cm²</b>, não 100.', a => por(a.t, { html: N('10 000 cm²', 'au-medio au-certo-txt') })]] },
    relogio: { montar: p => ({ t: texto(p, '2,4 h', 50, 20, 'au-medio'), u: texto(p, '', 50, 48, 'au-medio'), v: texto(p, '', 50, 76, 'au-medio') }), passos: [
      [2200, '2,4 h: separe o inteiro.', a => por(a.u, { html: N('2 h + 0,4 h', 'au-medio') })],
      [2600, '0,4 h × 60 = 24 min.', a => por(a.v, { html: N('0,4 × 60 = 24', 'au-medio au-cor-d') })],
      [3000, '2,4 h = <b>2 h 24 min</b> (e não 2 h 40).', a => por(a.v, { html: N('2 h 24 min', 'au-medio au-certo-txt') })]] },
    fator: { montar: p => ({ t: texto(p, '355 mL', 50, 20, 'au-medio'), u: texto(p, '', 50, 48, 'au-medio'), v: texto(p, '', 50, 76, 'au-medio') }), passos: [
      [2200, 'Lata de 355 mL. 1 fl oz = 2,95 cL = <b>29,5 mL</b>.'],
      [2800, 'Multiplique pela fração que vale 1: (1 fl oz / 29,5 mL).', a => por(a.u, { html: N('355 mL × 1 fl oz/29,5 mL', 'au-medio') })],
      [2800, 'mL cancela com mL: 355 ÷ 29,5 ≈ <b>12,03 fl oz</b>.', a => por(a.v, { html: N('≈ 12 fl oz', 'au-medio au-certo-txt') })],
      [2600, 'Estimativa: 30 mL × 12 = 360 mL. Confere.']] }
  };

  const basico = [
    { t: '4,7 m em centímetros:', a: ['47', '470', '4 700', '0,47'], c: 1, r: ['m → cm: 2 degraus, × 100.', '<b>470 cm</b>.'] },
    { t: '2 500 g em quilogramas:', a: ['25', '2,5', '0,25', '250'], c: 1, r: ['g → kg: ÷ 1 000.', '<b>2,5 kg</b>.'] },
    { t: '1 dm² em cm²:', a: ['10', '100', '1 000', '0,1'], c: 1, r: ['Área: × 100 por degrau.', '<b>100 cm²</b>.'] },
    { t: '3 m³ em litros:', a: ['3', '300', '3 000', '30 000'], c: 2, r: ['1 m³ = 1 000 L.', '<b>3 000 L</b>.'] },
    { t: '3,5 h em horas e minutos:', a: ['3 h 50 min', '3 h 30 min', '3 h 05 min', '3 h 35 min'], c: 1, r: ['0,5 × 60 = 30.', '<b>3 h 30 min</b>.'] },
    { t: '20 m/s em km/h:', a: ['5,6', '72', '200', '36'], c: 1, r: ['m/s → km/h: × 3,6.', '<b>72 km/h</b>.'] },
    { t: '5 ha em m²:', a: ['500', '5 000', '50 000', '500 000'], c: 2, r: ['1 ha = 10 000 m².', '<b>50 000 m²</b>.'] },
    { t: '1 500 mg em gramas:', a: ['1,5', '15', '150', '0,15'], c: 0, r: ['mg → g: ÷ 1 000.', '<b>1,5 g</b>.'] }
  ];
  const enem = [
    { t: 'Uma piscina de 10 m × 5 m × 1,8 m será enchida por uma mangueira de 30 L/min. Quanto tempo leva?', a: ['50 h', '5 h', '3 000 h', '30 h', '500 h'], c: 0, r: ['Volume: 90 m³ = 90 000 L.', '90 000 ÷ 30 = 3 000 min = <b>50 h</b>.'], armadilha: 'Esquecer de converter m³ para litros ou minutos para horas.' },
    { t: 'Um carro a 90 km/h percorre quantos metros em 1 segundo?', a: ['25', '90', '250', '9', '324'], c: 0, r: ['90 ÷ 3,6.', '<b>25 m</b>.'] },
    { t: 'Um remédio infantil tem 200 mg em 5 mL. A dose prescrita é de 300 mg. Quantos mL tomar?', a: ['7,5', '6', '1,5', '3', '12'], c: 0, r: ['200 mg → 5 mL; 300 mg → x.', 'x = 300 · 5 / 200 = <b>7,5 mL</b>.'] },
    { t: 'Um maratonista correu 42,195 km em 2,5 h. Quanto tempo é isso em horas e minutos?', a: ['2 h 30 min', '2 h 50 min', '2 h 05 min', '2 h 25 min', '3 h 10 min'], c: 0, r: ['0,5 h = 30 min.', '<b>2 h 30 min</b>.'] },
    { t: 'Um terreno de 0,03 km² tem quantos metros quadrados?', a: ['30 000', '300', '3 000', '3 000 000', '300 000'], c: 0, r: ['1 km² = 1 000 000 m².', '0,03 × 1 000 000 = <b>30 000 m²</b>.'], armadilha: 'Usar × 1 000 como no comprimento.' },
    { t: 'Uma torneira pinga e desperdiça 0,05 L por minuto. Em 30 dias, quantos m³ desperdiça?', a: ['2,16', '216', '21,6', '0,216', '2 160'], c: 0, r: ['30 dias = 43 200 min; × 0,05 = 2 160 L.', '2 160 L = <b>2,16 m³</b>.'] }
  ];
  const dificil = [
    { t: 'Um aquário de 60 cm × 30 cm × 40 cm está com água até 3/4 da altura. Quantos litros de água tem?', a: ['54', '72', '540', '5,4', '18'], c: 0, r: ['Altura da água: 30 cm. Volume: 60 × 30 × 30 = 54 000 cm³.', '= 54 dm³ = <b>54 L</b>.'] },
    { t: 'A densidade do ouro é 19,3 g/cm³. A massa de um cubo de ouro de 2 cm de aresta é:', a: ['154,4 g', '38,6 g', '77,2 g', '19,3 g', '1,544 kg'], c: 0, r: ['Volume: 8 cm³.', '8 × 19,3 = <b>154,4 g</b>.'] },
    { t: 'Um mapa tem escala 1 : 50 000. Uma área de 4 cm² no mapa corresponde, na realidade, a:', a: ['1 km²', '200 m²', '2 km²', '0,2 km²', '10 km²'], c: 0, r: ['1 cm no mapa = 500 m. Então 1 cm² = 500 × 500 = 250 000 m².', '4 × 250 000 = 1 000 000 m² = <b>1 km²</b>.'], armadilha: 'Multiplicar a área pela escala sem elevar ao quadrado.' },
    { t: 'Uma pessoa caminha a 5 km/h. Quantos minutos leva para percorrer 1 200 m?', a: ['14,4', '24', '4,2', '240', '6'], c: 0, r: ['5 km/h = 5 000 m em 60 min → 83,3 m/min.', '1 200 ÷ (5 000/60) = <b>14,4 min</b> (14 min 24 s).'] },
    { t: 'Um chuveiro de 5 400 W fica ligado 15 min por dia. Em 30 dias, consome:', a: ['40,5 kWh', '2 430 kWh', '81 kWh', '4,05 kWh', '162 kWh'], c: 0, r: ['5,4 kW × 0,25 h = 1,35 kWh por dia.', '× 30 = <b>40,5 kWh</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2013 · Questão 170', 'Nos Estados Unidos a unidade de medida de volume mais utilizada em latas de refrigerante é a onça fluida (fl oz), que equivale a aproximadamente 2,95 centilitros (cL).\n\nSabe-se que o centilitro é a centésima parte do litro e que a lata de refrigerante usualmente comercializada no Brasil tem capacidade de 355 mL.\n\nAssim, a medida do volume da lata de refrigerante de 355 mL, em onça fluida (fl oz), é mais próxima de',
      ['0,83', '1,20', '12,03', '104,73', '120,34'], 2, ['1 cL = 10 mL, então 2,95 cL = 29,5 mL.', '355 ÷ 29,5 ≈ 12,03.', '<b>12,03 fl oz</b>. Resposta: C.'], 'Dividir 355 por 2,95 sem converter cL para mL (dá 120,34).'),
    cursoMM.real('ENEM 2014 · Questão 173', 'A maior piscina do mundo, registrada no livro Guiness, está localizada no Chile, em San Alfonso del Mar, cobrindo um terreno de 8 hectares de área.\n\nSabe-se que 1 hectare corresponde a 1 hectômetro quadrado.\n\nQual é o valor, em metros quadrados, da área coberta pelo terreno da piscina?',
      ['8', '80', '800', '8 000', '80 000'], 4, ['1 hm = 100 m, então 1 hm² = 100 × 100 = 10 000 m².', '8 × 10 000 = 80 000.', '<b>80 000 m²</b>. Resposta: E.'], 'Usar 1 hm = 100 m também na área (dá 800).'),
    cursoMM.real('ENEM 2021 · Questão 178', 'Uma unidade de medida comum usada para a expressar áreas de terrenos de grandes dimensões é o hectare, que equivale a 10 000 m². Um fazendeiro decide fazer um loteamento utilizando 3 hectares de sua fazenda, dos quais 0,9 hectare será usado para a construção de ruas e calçadas e o restante será dividido em terrenos com área de 300 m² cada um. Os 20 primeiros terrenos vendidos terão preços promocionais de R$ 20 000,00 cada, e os demais, R$ 30 000,00 cada.\n\nNas condições estabelecidas, o valor total, em real, obtido, pelo fazendeiro com a venda de todos os terrenos será igual a',
      ['700 000', '1 600 000', '1 900 000', '2 200 000', '2 800 000'], 2, ['Sobram 3 − 0,9 = 2,1 ha = 21 000 m² → 21 000 ÷ 300 = 70 terrenos.', '20 × 20 000 = 400 000; 50 × 30 000 = 1 500 000.', 'Total: <b>R$ 1 900 000</b>. Resposta: C.'], 'Esquecer de tirar a área das ruas (dá 100 terrenos).'),
    cursoMM.real('ENEM 2009 · Questão 170', 'A resolução das câmeras digitais modernas é dada em megapixels, unidade de medida que representa um milhão de pontos. As informações sobre cada um desses pontos são armazenadas, em geral, em 3 bytes. Porém, para evitar que as imagens ocupem muito espaço, elas são submetidas a algoritmos de compressão, que reduzem em até 95% a quantidade de bytes necessários para armazená-las. Considere 1 KB = 1.000 bytes, 1 MB = 1.000 KB, 1 GB = 1.000 MB.\n\nUtilizando uma câmera de 2.0 megapixels cujo algoritmo de compressão é de 95%, João fotografou 150 imagens para seu trabalho escolar. Se ele deseja armazená-las de modo que o espaço restante no dispositivo seja o menor espaço possível, ele deve utilizar',
      ['Um CD de 700 MB.', 'Um pendrive de 1 GB.', 'Um HD externo de 16 GB.', 'Um memory stick de 16 MB.', 'Um cartão de memória de 64 MB.'], 4,
      ['Por foto: 2 milhões de pontos × 3 bytes = 6 MB; com 95% de compressão sobram 5%: 0,3 MB.', '150 fotos × 0,3 MB = 45 MB.', 'O menor que cabe: <b>cartão de 64 MB</b>. Resposta: E.'], 'Esquecer a compressão (900 MB) ou achar que 16 MB basta.')
  ];

  cursoMM.definir('unidades', {
    rotulo: 'Matemática · Módulo 1 · Curso completo', titulo: 'Unidades de medida', icone: '📏',
    abre: 'A escadinha dos prefixos, área e volume (× 100 e × 1 000), litro e hectare, tempo em base 60, km/h e m/s, e as unidades estranhas que o ENEM inventa.',
    caps: [['c1', '🪜', 'A escadinha', 12], ['c2', '🧊', 'Área e volume', 14], ['c3', '⏱️', 'Tempo e velocidade', 13], ['c4', '🥫', 'Unidades estranhas', 14]],
    paginas, sims, filmes, basico, enem, dificil, reais,
    final: [basico[2], basico[4], enem[0], enem[4], dificil[0], dificil[2], reais[0], reais[2]],
    revisao: { centro: 'UNIDADES', mapa: [['Escadinha', 'k h da _ d c m'], ['Comprimento', '× 10 por degrau'], ['Área', '× 100 por degrau'], ['Volume', '× 1 000; 1 dm³ = 1 L'], ['Tempo', 'base 60'], ['Estranhas', 'fração que vale 1']],
      resumo: [['1 ha', '10 000 m²'], ['1 km²', '1 000 000 m²'], ['1 m³', '1 000 L'], ['1 cm³', '1 mL'], ['km/h → m/s', '÷ 3,6'], ['0,x h', '0,x × 60 min'], ['1 cL', '10 mL']],
      armadilhas: ['Converter área com × 10 ou × 100 por degrau errado (m² → cm² é × 10 000).', 'Ler 2,4 h como 2 h 40 min.', 'Calcular sem passar tudo para a mesma unidade.', 'Esquecer de multiplicar a escala ao quadrado na área.'] }
  });
})();
