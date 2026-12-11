// Feita à mão (pedido de 11/12): mitose e meiose fase a fase, com uma célula de 2n = 4
// (um par de cromossomos longos e um de curtos; vermelho veio da mãe, azul do pai).
aulasMM.aulas['divisao-celular'] = raiz => {
  const $ = id => raiz.querySelector('#au-' + id);
  const leitura = (rot, val) => `<div class="au-leitura"><small>${rot}</small><strong>${val}</strong></div>`;
  const V = '#e8607a', A = '#4a94d8', LONGO = 30, CURTO = 18;
  // Um cromossomo: cromátides lado a lado (1 ou 2), cada uma com cor e, se houve crossing-over, a ponta de outra cor.
  function crom(x, y, L, cromatides) {
    const w = 5, n = cromatides.length, x0 = x - (n * w + (n - 1)) / 2;
    return cromatides.map(([cor, ponta], i) => {
      const xi = x0 + i * (w + 1);
      return `<rect x="${xi}" y="${y - L / 2}" width="${w}" height="${L}" rx="2.5" fill="${cor}"/>`
        + (ponta ? `<rect x="${xi}" y="${y - L / 2}" width="${w}" height="${L * .35}" rx="2.5" fill="${ponta}"/>` : '');
    }).join('') + (n === 2 ? `<circle cx="${x}" cy="${y}" r="2.6" fill="var(--texto)"/>` : '');
  }
  const celula = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--marca-suave)" stroke="var(--texto-fraco)" stroke-width="1.5"/>`;
  const fusos = (x1, x2, ys) => ys.map(y => `<line x1="${x1}" y1="75" x2="${x2}" y2="${y}" stroke="var(--texto-fraco)" stroke-width=".6" opacity=".6"/>`).join('');
  const D = c => [[c], [c]]; // duplicado, sem crossing-over
  const FASES = {
    mitose: [
      ['Interfase', 'A célula cresce e duplica o DNA. Os cromossomos ainda estão esticados, difíceis de ver.', '1', '4 (2n)',
        celula(160, 75, 62) + crom(135, 60, LONGO, [[V]]) + crom(185, 62, LONGO, [[A]]) + crom(140, 98, CURTO, [[V]]) + crom(180, 96, CURTO, [[A]])],
      ['Prófase', 'Os cromossomos, já duplicados (duas cromátides-irmãs), se condensam e ficam visíveis. O núcleo se desfaz.', '1', '4 (2n), duplicados',
        celula(160, 75, 62) + crom(132, 58, LONGO, D(V)) + crom(188, 62, LONGO, D(A)) + crom(140, 100, CURTO, D(V)) + crom(182, 98, CURTO, D(A))],
      ['Metáfase', 'Os cromossomos se alinham no meio da célula, presos às fibras do fuso. É a melhor fase para contar cromossomos.', '1', '4 (2n), duplicados',
        celula(160, 75, 62) + fusos(104, 160, [36, 62, 88, 114]) + fusos(216, 160, [36, 62, 88, 114]) + `<line x1="160" x2="160" y1="18" y2="132" stroke="var(--texto-fraco)" stroke-dasharray="3 3"/>`
        + crom(160, 36, LONGO, D(V)) + crom(160, 66, LONGO, D(A)) + crom(160, 94, CURTO, D(V)) + crom(160, 116, CURTO, D(A))],
      ['Anáfase', 'As cromátides-irmãs se separam e são puxadas para polos opostos. Cada polo recebe uma cópia de cada cromossomo.', '1', '8 cromátides se separando',
        celula(160, 75, 62) + [[V, LONGO, 36], [A, LONGO, 66], [V, CURTO, 94], [A, CURTO, 116]].map(([c, L, y]) => crom(122, y, L, [[c]]) + crom(198, y, L, [[c]])).join('')],
      ['Telófase', 'Formam-se dois núcleos, e a célula se divide ao meio (citocinese).', '2 (se separando)', '4 em cada lado',
        celula(118, 75, 50) + celula(202, 75, 50) + [[V, LONGO, 52], [A, LONGO, 70], [V, CURTO, 92], [A, CURTO, 106]].map(([c, L, y], i) => crom(108 + (i % 2) * 18, y, L, [[c]]) + crom(192 + (i % 2) * 18, y, L, [[c]])).join('')],
      ['Resultado', '<b>Duas células iguais</b> à célula-mãe, cada uma com 4 cromossomos (2n). É assim que o corpo cresce e repara tecidos.', '2 iguais', '4 em cada (2n)',
        celula(90, 75, 52) + celula(230, 75, 52) + [90, 230].map(x => crom(x - 18, 62, LONGO, [[V]]) + crom(x - 4, 62, LONGO, [[A]]) + crom(x + 10, 92, CURTO, [[V]]) + crom(x + 22, 92, CURTO, [[A]])).join('')]
    ],
    meiose: [
      ['Interfase', 'Igual à da mitose: a célula duplica o DNA antes de começar.', '1', '4 (2n)',
        celula(160, 75, 62) + crom(135, 60, LONGO, [[V]]) + crom(185, 62, LONGO, [[A]]) + crom(140, 98, CURTO, [[V]]) + crom(180, 96, CURTO, [[A]])],
      ['Prófase I', 'Os cromossomos homólogos (o da mãe e o do pai) se emparelham e trocam pedaços: é o <b>crossing-over</b>. Veja as pontas trocadas.', '1', '4 (2n), em pares',
        celula(160, 75, 62) + crom(140, 62, LONGO, [[V], [V, A]]) + crom(154, 62, LONGO, [[A, V], [A]]) + crom(170, 100, CURTO, [[V], [V]]) + crom(184, 100, CURTO, [[A], [A]])],
      ['Metáfase I', 'Os <b>pares</b> de homólogos se alinham no meio: um de cada lado. Qual vai para cada lado é sorteado ao acaso.', '1', '4 (2n), em pares',
        celula(160, 75, 62) + `<line x1="160" x2="160" y1="18" y2="132" stroke="var(--texto-fraco)" stroke-dasharray="3 3"/>`
        + crom(150, 52, LONGO, [[V], [V, A]]) + crom(170, 52, LONGO, [[A, V], [A]]) + crom(150, 100, CURTO, [[A], [A]]) + crom(170, 100, CURTO, [[V], [V]])],
      ['Anáfase I', 'Os homólogos se separam (as cromátides-irmãs continuam juntas). Cada lado fica com <b>metade</b> dos cromossomos.', '1', '2 de cada lado',
        celula(160, 75, 62) + crom(118, 52, LONGO, [[V], [V, A]]) + crom(118, 100, CURTO, [[A], [A]]) + crom(202, 52, LONGO, [[A, V], [A]]) + crom(202, 100, CURTO, [[V], [V]])],
      ['Meiose II', 'As duas células se dividem de novo, agora como numa mitose: as cromátides-irmãs se separam.', '2', '2 em cada (n)',
        celula(90, 75, 52) + celula(230, 75, 52) + crom(72, 58, LONGO, [[V]]) + crom(108, 58, LONGO, [[V, A]]) + crom(72, 96, CURTO, [[A]]) + crom(108, 96, CURTO, [[A]])
        + crom(212, 58, LONGO, [[A, V]]) + crom(248, 58, LONGO, [[A]]) + crom(212, 96, CURTO, [[V]]) + crom(248, 96, CURTO, [[V]])],
      ['Resultado', '<b>Quatro células diferentes</b>, cada uma com 2 cromossomos (n): os gametas. Nenhuma é igual à outra, graças ao crossing-over e ao sorteio dos pares.', '4 diferentes', '2 em cada (n)',
        [[46, [V], [A]], [122, [V, A], [A]], [198, [A, V], [V]], [274, [A], [V]]].map(([x, l, c]) => celula(x, 75, 34) + crom(x - 8, 70, LONGO, [l]) + crom(x + 8, 76, CURTO, [c])).join('')]
    ]
  };
  let tipo = 'mitose';
  function desenhar() {
    const k = Number($('fase').value), [nome, texto, celulas, cromossomos, svg] = FASES[tipo][k];
    $('o-fase').textContent = `${k + 1} de 6`;
    $('graf').innerHTML = svg;
    $('graf').setAttribute('aria-label', `${tipo === 'mitose' ? 'Mitose' : 'Meiose'}, ${nome}: ${texto.replace(/<[^>]+>/g, '')}`);
    $('leituras').innerHTML = leitura('Fase', nome) + leitura('Células', celulas) + leitura('Cromossomos', cromossomos);
    $('recado').innerHTML = texto;
    raiz.querySelectorAll('[data-tipo]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tipo === tipo));
  }
  $('tipos').innerHTML = '<button type="button" data-tipo="mitose">Mitose</button><button type="button" data-tipo="meiose">Meiose</button>';
  raiz.querySelectorAll('[data-tipo]').forEach(b => b.addEventListener('click', () => { tipo = b.dataset.tipo; desenhar(); }));
  $('fase').addEventListener('input', desenhar);
  desenhar();
  const paradas = [...raiz.querySelectorAll('[data-filme]')].map(el => aulasMM.filmeCadeia(el, [
    [2600, 'Células do corpo têm dois conjuntos de cromossomos: 2n.', '🧬', '2n = 46'],
    [2600, 'A meiose forma gametas com um conjunto só: n.', '🥚', 'n = 23'],
    [2800, 'Na fecundação, os dois gametas se juntam.', '💞', 'n + n'],
    [2800, 'O zigoto volta a ter 2n, com uma combinação nova.', '👶', '2n = 46']], 'o número se mantém'));
  return () => paradas.forEach(p => p());
};
