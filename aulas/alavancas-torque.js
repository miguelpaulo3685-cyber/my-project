// Feita à mão (pedido de 11/12): gangorra com torque M = F · d (g = 10 m/s²).
aulasMM.aulas['alavancas-torque'] = raiz => {
  const $ = id => raiz.querySelector('#au-' + id);
  const br = aulasMM.br;
  const leitura = (rot, val) => `<div class="au-leitura"><small>${rot}</small><strong>${val}</strong></div>`;
  const num = v => br(v, Number.isInteger(v) ? 0 : 1);
  function desenhar() {
    const m1 = Number($('m1').value), d1 = Number($('d1').value), m2 = Number($('m2').value), d2 = Number($('d2').value);
    $('o-m1').textContent = m1 + ' kg'; $('o-d1').textContent = num(d1) + ' m'; $('o-m2').textContent = m2 + ' kg'; $('o-d2').textContent = num(d2) + ' m';
    const M1 = m1 * 10 * d1, M2 = m2 * 10 * d2, dif = M2 - M1;
    const ang = Math.max(-14, Math.min(14, dif / 60)); // positivo: desce à direita
    const cx = 160, cy = 96, px = 40; // 40 px por metro
    const caixa = (d, m, lado) => {
      const x = cx + lado * d * px, lado2 = 12 + m / 5;
      return `<g><rect x="${x - lado2 / 2}" y="${cy - 5 - lado2}" width="${lado2}" height="${lado2}" rx="3" fill="${lado < 0 ? '#62a8ea' : '#e9b949'}"/>`
        + `<text x="${x}" y="${cy - 9 - lado2}" text-anchor="middle" style="font-weight:700;fill:var(--texto)">${m} kg</text></g>`;
    };
    let s = `<g transform="rotate(${ang.toFixed(2)} ${cx} ${cy})"><rect x="${cx - 132}" y="${cy - 5}" width="264" height="8" rx="4" fill="var(--texto-fraco)"/>`;
    for (let m = -3; m <= 3; m++) if (m) s += `<line x1="${cx + m * px}" x2="${cx + m * px}" y1="${cy + 3}" y2="${cy + 7}" stroke="var(--texto)"/>`;
    s += caixa(d1, m1, -1) + caixa(d2, m2, 1) + '</g>';
    s += `<path d="M${cx - 12} ${cy + 26} L${cx} ${cy + 4} L${cx + 12} ${cy + 26} Z" fill="var(--texto)"/><text x="${cx}" y="${cy + 38}" text-anchor="middle">apoio</text>`;
    $('graf').innerHTML = s;
    const situacao = Math.abs(dif) < 1e-9 ? 'equilíbrio' : dif > 0 ? 'desce à direita' : 'desce à esquerda';
    $('graf').setAttribute('aria-label', `Torque esquerdo ${num(M1)} newton-metro, torque direito ${num(M2)}: ${situacao}`);
    $('leituras').innerHTML = leitura('Torque esq.', num(M1) + ' N·m') + leitura('Torque dir.', num(M2) + ' N·m') + leitura('Situação', situacao);
    const precisa = m1 * d1 / m2;
    $('recado').innerHTML = Math.abs(dif) < 1e-9
      ? `Equilíbrio! ${m1} × ${num(d1)} = ${m2} × ${num(d2)}.${m1 === m2 ? ' Pesos iguais, distâncias iguais.' : ' O lado mais leve compensa ficando mais longe do apoio.'}`
      : `Os torques são diferentes, então a gangorra gira. Para equilibrar, o peso da direita teria de ficar a <b>${br(precisa, 2).replace(/,?0+$/, '')} m</b> do apoio (${m1} × ${num(d1)} ÷ ${m2})${precisa > 3 ? ', mais longe do que a tábua deixa' : ''}.`;
  }
  ['m1', 'd1', 'm2', 'd2'].forEach(id => $(id).addEventListener('input', desenhar));
  desenhar();
  const paradas = [...raiz.querySelectorAll('[data-filme]')].map(el => aulasMM.filmeCadeia(el, [
    [2600, 'O cotovelo é o ponto de apoio.', '💪', 'apoio'],
    [2600, 'O bíceps puxa o antebraço bem perto do cotovelo.', '🦾', 'força'],
    [2800, 'O peso fica na mão, longe do apoio.', '🏋️', 'resistência'],
    [2800, 'O músculo faz muita força, mas a mão anda rápido.', '⚡', 'velocidade']], 'alavanca interpotente'));
  return () => paradas.forEach(p => p());
};
