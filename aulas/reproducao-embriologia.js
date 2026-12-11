// Feita à mão (pedido de 11/12): os hormônios do ciclo menstrual dia a dia (ciclo típico de 28 dias).
aulasMM.aulas['reproducao-embriologia'] = raiz => {
  const $ = id => raiz.querySelector('#au-' + id);
  const leitura = (rot, val) => `<div class="au-leitura"><small>${rot}</small><strong>${val}</strong></div>`;
  const g = (d, c, l) => Math.exp(-((d - c) ** 2) / (2 * l * l));
  // Curvas aproximadas (de 0 a 1), só para mostrar quem sobe e quem desce em cada fase.
  const H = [
    ['FSH', '#62a8ea', d => .22 + .28 * g(d, 3, 3) + .3 * g(d, 14, 1.2)],
    ['LH', '#e9b949', d => .14 + .86 * g(d, 14, 1)],
    ['Estrogênio', '#e8607a', d => .18 + .72 * g(d, 12.5, 2.6) + .35 * g(d, 21, 3.2)],
    ['Progesterona', '#8f6fd8', d => .05 + .85 * g(d, 21.5, 3.6)]
  ];
  const X = d => 22 + (d - 1) / 27 * 276, Y = v => 128 - v * 92;
  function fase(d) {
    if (d <= 5) return ['Menstruação', 'O endométrio descama porque a progesterona caiu no fim do ciclo anterior. Ao mesmo tempo, o FSH começa a subir e um novo folículo amadurece.'];
    if (d <= 12) return ['Fase folicular', 'O folículo cresce e produz cada vez mais estrogênio, que engrossa de novo o endométrio.'];
    if (d <= 15) return ['Ovulação', 'O pico de LH faz o folículo se romper e liberar o ovócito na tuba uterina. É o período mais fértil do ciclo.'];
    return ['Fase lútea', 'O corpo-lúteo produz progesterona, que mantém o endométrio pronto para receber um embrião. Sem fecundação, ele some no fim do ciclo, a progesterona cai e vem a menstruação.'];
  }
  function desenhar() {
    const d = Number($('dia').value), [nomeFase, texto] = fase(d);
    $('o-dia').textContent = `dia ${d}`;
    let s = `<rect x="${X(1)}" y="8" width="${X(5.5) - X(1)}" height="10" rx="3" fill="#e8607a" opacity=".55"/><text x="${X(3)}" y="30" text-anchor="middle">menstruação</text>`
      + `<rect x="${X(11)}" y="8" width="${X(16) - X(11)}" height="10" rx="3" fill="#3aa862" opacity=".55"/><text x="${X(13.5)}" y="30" text-anchor="middle">período fértil</text>`;
    s += H.map(([nome, cor, f]) => `<polyline fill="none" stroke="${cor}" stroke-width="2.2" points="${Array.from({ length: 55 }, (_, i) => { const t = 1 + i / 2; return `${X(t).toFixed(1)},${Y(f(t)).toFixed(1)}`; }).join(' ')}"/>`).join('');
    s += `<line x1="${X(d)}" x2="${X(d)}" y1="36" y2="130" stroke="var(--texto)" stroke-width="1.2"/>`;
    s += H.map(([, cor, f]) => `<circle cx="${X(d)}" cy="${Y(f(d))}" r="3.4" fill="${cor}"/>`).join('');
    s += H.map(([nome, cor], i) => `<text x="${[22, 68, 108, 192][i]}" y="146" style="fill:${cor};font-weight:700">● ${nome}</text>`).join('');
    $('graf').innerHTML = s;
    const alto = H.map(([nome, , f]) => [nome, f(d)]).sort((a, b) => b[1] - a[1])[0][0];
    $('graf').setAttribute('aria-label', `Dia ${d}: ${nomeFase}. O hormônio mais alto agora é ${alto}.`);
    $('leituras').innerHTML = leitura('Dia', `${d} de 28`) + leitura('Fase', nomeFase) + leitura('Mais alto agora', alto);
    $('recado').innerHTML = texto + (d >= 11 && d <= 16 ? ' <small>Lembre: os ciclos variam de pessoa para pessoa e de mês para mês.</small>' : '');
  }
  $('dia').addEventListener('input', desenhar);
  desenhar();
  const paradas = [...raiz.querySelectorAll('[data-filme]')].map(el => aulasMM.filmeCadeia(el, [
    [2600, 'Na tuba uterina, o espermatozoide fecunda o ovócito.', '💞', 'zigoto'],
    [2600, 'O zigoto se divide por mitose e vira mórula.', '🫐', 'mórula'],
    [2800, 'Forma-se o blastocisto, uma bola oca de células.', '⚪', 'blastocisto'],
    [2800, 'O blastocisto se implanta no endométrio: a nidação.', '🏠', 'nidação']], 'começo da gestação'));
  return () => paradas.forEach(p => p());
};
