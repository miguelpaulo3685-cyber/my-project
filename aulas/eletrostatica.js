// Feita à mão (pedido de 11/12): lei de Coulomb com duas cargas, sinais e distância.
aulasMM.aulas['eletrostatica'] = raiz => {
  const $ = id => raiz.querySelector('#au-' + id);
  const leitura = (rot, val) => `<div class="au-leitura"><small>${rot}</small><strong>${val}</strong></div>`;
  const PARES = [['+', '+'], ['+', '−'], ['−', '−']];
  let k = 1;
  function desenhar() {
    const d = Number($('dist').value), [s1, s2] = PARES[k], atrai = s1 !== s2;
    $('o-dist').textContent = d === 1 ? 'd' : d + 'd';
    const cx = 160, meio = 30 + d * 20, x1 = cx - meio, x2 = cx + meio, y = 58;
    const tam = Math.max(6, 48 / (d * d)); // tamanho da seta proporcional à força
    const cor = s => (s === '+' ? '#e8607a' : '#4a94d8');
    // A seta da força sai de cada carga, um pouco acima dela.
    const seta = (x, dir) => { const x2b = x + dir * tam, ys = y - 28; return `<line x1="${x}" y1="${ys}" x2="${x2b}" y2="${ys}" stroke="var(--texto)" stroke-width="3"/><path d="M${x2b} ${ys} l${-dir * 7} -5 v10 Z" fill="var(--texto)"/>`; };
    let s = `<line x1="${x1}" x2="${x2}" y1="${y + 30}" y2="${y + 30}" stroke="var(--texto-fraco)" stroke-dasharray="3 3"/><text x="${cx}" y="${y + 44}" text-anchor="middle">distância ${d === 1 ? 'd' : d + 'd'}</text>`;
    s += atrai ? seta(x1, 1) + seta(x2, -1) : seta(x1, -1) + seta(x2, 1);
    s += [[x1, s1], [x2, s2]].map(([x, si]) => `<circle cx="${x}" cy="${y}" r="16" fill="${cor(si)}"/><text x="${x}" y="${y + 6}" text-anchor="middle" style="font-size:18px;font-weight:800;fill:#fff">${si}</text>`).join('');
    $('graf').innerHTML = s;
    const forca = d === 1 ? 'F' : `F/${d * d}`;
    $('graf').setAttribute('aria-label', `Cargas ${s1} e ${s2} a uma distância ${d}d: ${atrai ? 'atração' : 'repulsão'} com força ${forca}`);
    $('leituras').innerHTML = leitura('Interação', atrai ? 'atração' : 'repulsão') + leitura('Distância', d === 1 ? 'd' : d + 'd') + leitura('Força', forca);
    $('recado').innerHTML = `${atrai ? 'Sinais opostos se <b>atraem</b>.' : 'Sinais iguais se <b>repelem</b>.'} `
      + (d === 1 ? 'Afaste as cargas e veja a força cair rápido.' : `Com a distância ${d} vezes maior, a força fica ${d * d} vezes menor (${d}² = ${d * d}). É a lei do inverso do quadrado.`);
    raiz.querySelectorAll('[data-par]').forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.par) === k));
  }
  $('sinais').innerHTML = PARES.map(([a, b], i) => `<button type="button" data-par="${i}">${a} e ${b}</button>`).join('');
  raiz.querySelectorAll('[data-par]').forEach(b => b.addEventListener('click', () => { k = Number(b.dataset.par); desenhar(); }));
  $('dist').addEventListener('input', desenhar);
  desenhar();
  const paradas = [...raiz.querySelectorAll('[data-filme]')].map(el => aulasMM.filmeCadeia(el, [
    [2600, 'Dentro da nuvem, gotas e cristais de gelo se chocam.', '☁️', 'atrito'],
    [2600, 'As cargas se separam: negativas embaixo, positivas em cima.', '➖', 'separação'],
    [2800, 'O solo fica carregado com o sinal oposto, por indução.', '🌍', 'indução'],
    [2800, 'O ar não aguenta e a descarga atravessa: o raio.', '⚡', 'raio']], 'descarga elétrica'));
  return () => paradas.forEach(p => p());
};
