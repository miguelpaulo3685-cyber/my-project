// Feita à mão (pedido de 11/12): quanto mais partículas dissolvidas, mais quente ferve e mais frio congela.
aulasMM.aulas['propriedades-coligativas'] = raiz => {
  const $ = id => raiz.querySelector('#au-' + id);
  const br = aulasMM.br;
  const num = v => br(v, 2).replace(/,?0+$/, '') || '0';
  const leitura = (rot, val) => `<div class="au-leitura"><small>${rot}</small><strong>${val}</strong></div>`;
  // Valores ideais para a água: Ke = 0,52 °C·kg/mol e Kc = 1,86 °C·kg/mol.
  const SOLUTOS = [['🍬', 'Açúcar', 1, 'não se separa: 1 partícula'], ['🧂', 'Sal (NaCl)', 2, 'Na⁺ + Cl⁻: 2 partículas'], ['🧊', 'CaCl₂', 3, 'Ca²⁺ + 2 Cl⁻: 3 partículas']];
  // Posições fixas para as bolinhas do soluto (não pulam quando o aluno mexe).
  const PONTOS = Array.from({ length: 60 }, (_, i) => [28 + ((i * 37) % 94), 44 + ((i * 53) % 70)]);
  let k = 1;
  function desenhar() {
    const m = Number($('qtd').value), [em, nome, i, explica] = SOLUTOS[k], part = m * i;
    $('o-qtd').textContent = num(m);
    const te = 100 + 0.52 * part, tc = -1.86 * part;
    const n = Math.round(part * 10);
    let s = `<rect x="20" y="34" width="110" height="86" rx="8" fill="var(--au-agua)" opacity=".22"/><path d="M20 22 V112 a8 8 0 0 0 8 8 H122 a8 8 0 0 0 8 -8 V22" fill="none" stroke="var(--texto-fraco)" stroke-width="2"/>`;
    s += PONTOS.slice(0, n).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#e9b949"/>`).join('');
    s += `<text x="75" y="14" text-anchor="middle">${n ? `${em} ${nome} dissolvido` : 'água pura'}</text>`;
    const Y = t => 112 - (t + 8) / 116 * 96; // de -8 °C a 108 °C
    s += `<rect x="191" y="12" width="10" height="104" rx="5" fill="none" stroke="var(--texto-fraco)"/>`;
    s += `<line x1="182" x2="210" y1="${Y(100)}" y2="${Y(100)}" stroke="var(--texto-fraco)" stroke-dasharray="3 3"/><line x1="182" x2="210" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--texto-fraco)" stroke-dasharray="3 3"/>`;
    s += `<circle cx="196" cy="${Y(te)}" r="6" fill="#e8607a"/><text x="214" y="${Y(te) + 4}" style="fill:#e8607a;font-weight:700">ferve ${br(te, 1)} °C</text>`;
    s += `<circle cx="196" cy="${Y(tc)}" r="6" fill="#4a94d8"/><text x="214" y="${Y(tc) + 4}" style="fill:#4a94d8;font-weight:700">congela ${br(tc, 1)} °C</text>`;
    s += `<text x="178" y="${Y(100) + 4}" text-anchor="end">100 °C</text><text x="178" y="${Y(0) + 4}" text-anchor="end">0 °C</text>`;
    $('graf').innerHTML = s;
    $('graf').setAttribute('aria-label', `Com ${num(m)} mol de ${nome} por kg de água, a solução ferve a ${br(te, 1)} graus e congela a ${br(tc, 1)} graus`);
    $('leituras').innerHTML = leitura('Partículas', `${num(part)} mol/kg`) + leitura('Ebulição', `${br(te, 1)} °C`) + leitura('Congelamento', `${br(tc, 1)} °C`);
    $('recado').innerHTML = m === 0 ? 'Água pura: ferve a 100 °C e congela a 0 °C (ao nível do mar).'
      : `${nome}: ${explica}. Com ${num(part)} mol de partículas por kg, a água ferve ${br(te - 100, 1)} °C mais quente e congela ${br(-tc, 1)} °C mais frio. Troque o soluto mantendo a quantidade: o efeito muda com o <b>número de partículas</b>.`;
    raiz.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.s) === k));
  }
  $('solutos').innerHTML = SOLUTOS.map(([em, nome], i) => `<button type="button" data-s="${i}">${em} ${nome}</button>`).join('');
  raiz.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => { k = Number(b.dataset.s); desenhar(); }));
  $('qtd').addEventListener('input', desenhar);
  desenhar();
  const paradas = [...raiz.querySelectorAll('[data-filme]')].map(el => aulasMM.filmeCadeia(el, [
    [2600, 'Sal na salada: fora da folha fica muito concentrado.', '🧂', 'sal'],
    [2600, 'A água sai das células para o lado mais concentrado.', '💧', 'osmose'],
    [2800, 'As células perdem água e a folha murcha.', '🥬', 'murcha']], 'osmose'));
  return () => paradas.forEach(p => p());
};
