aulasMM.aulas['ondas-eletromagneticas'] = raiz => {
  const $ = id => raiz.querySelector('#au-' + id);
  const leitura = (rot, val) => `<div class="au-leitura"><small>${rot}</small><strong>${val}</strong></div>`;
  const FAIXAS = [
    ['Rádio e TV', '📻', '~100 MHz', 'metros', 'baixa', false, 'Rádio FM, TV aberta e comunicação com aviões e navios.', 'Ondas longas contornam prédios e morros, por isso o rádio pega longe.'],
    ['Micro-ondas', '📶', '~2,4 GHz', 'centímetros', 'baixa', false, 'Forno de micro-ondas, celular, Wi-Fi, Bluetooth e radar.', 'O forno agita as moléculas de água; o sinal do celular não é ionizante.'],
    ['Infravermelho', '🌡️', '~10¹³ Hz', 'micrômetros', 'média', false, 'Calor, controle remoto, câmera térmica e fibra óptica.', 'Todo corpo quente emite infravermelho. É ele que fica preso no efeito estufa.'],
    ['Luz visível', '🌈', '~5 × 10¹⁴ Hz', '400 a 700 nm', 'média', false, 'A única faixa que nossos olhos enxergam: do vermelho ao violeta.', 'O vermelho tem a menor frequência do visível; o violeta, a maior.'],
    ['Ultravioleta', '🕶️', '~10¹⁶ Hz', 'nanômetros', 'alta', true, 'Bronzeamento, esterilização, vitamina D e luz negra.', 'Já é ionizante: queima a pele e pode causar câncer. Daí o protetor solar.'],
    ['Raio X', '🦴', '~10¹⁸ Hz', 'menor que o átomo', 'muito alta', true, 'Radiografia e inspeção de bagagens.', 'Atravessa a pele e é barrado pelos ossos. Por isso o avental de chumbo.'],
    ['Raio gama', '☢️', '~10²⁰ Hz', 'menor que o núcleo', 'altíssima', true, 'Radioterapia contra câncer e esterilização de alimentos e materiais.', 'Sai de núcleos radioativos. É a mais energética e a mais perigosa.']];
  const CORES = ['#8a6fd1', '#4a94d8', '#e8607a', '#e9b949', '#9b59d0', '#62a8ea', '#3fb68b'];
  function desenhar() {
    const k = Number($('faixa').value), [nome, ic, freq, lambda, energia, ioniza, usos, dica] = FAIXAS[k];
    $('o-faixa').textContent = nome;
    const ciclos = [1.2, 2, 3, 5, 8, 12, 18][k];
    let d = '';
    for (let px = 0; px <= 300; px += 1) d += `${px ? 'L' : 'M'}${10 + px} ${45 - 22 * Math.sin(2 * Math.PI * ciclos * px / 300)}`;
    const blocos = FAIXAS.map((f, i) => `<rect x="${10 + i * 300 / 7}" y="86" width="${300 / 7 - 2}" height="14" rx="3" fill="${CORES[i]}" opacity="${i === k ? 1 : 0.3}"/>`).join('');
    $('graf').innerHTML = `<line x1="10" y1="45" x2="310" y2="45" stroke="currentColor" opacity=".25"/>
      <path d="${d}" fill="none" stroke="${CORES[k]}" stroke-width="2.5"/>${blocos}
      <text x="10" y="114">menor frequência</text><text x="310" y="114" text-anchor="end">maior frequência</text>`;
    $('graf').setAttribute('aria-label', `${nome}: frequência ${freq}, comprimento de onda da ordem de ${lambda}, energia ${energia}, ${ioniza ? 'ionizante' : 'não ionizante'}`);
    $('leituras').innerHTML = leitura('Frequência', freq) + leitura('Comprimento (λ)', lambda) + leitura('Energia', energia) + leitura('Ionizante?', ioniza ? 'sim ⚠️' : 'não');
    $('recado').innerHTML = `${ic} <b>${nome}</b>: ${usos} ${dica} A velocidade no vácuo é sempre a mesma, 300 000 km/s.`;
  }
  $('faixa').addEventListener('input', desenhar);
  desenhar();
  const paradas = [...raiz.querySelectorAll('[data-filme]')].map(el => aulasMM.filmeCadeia(el, [
    [2600, 'Você fala, e o microfone transforma a voz em sinal elétrico.', '🎙️', 'voz'],
    [2600, 'A antena do celular emite micro-ondas com esse sinal.', '📶', 'emissão'],
    [2800, 'As ondas viajam pelo ar a 300 000 km/s até a torre.', '🗼', 'viagem'],
    [2800, 'O outro celular recebe a onda e a transforma em som de novo.', '📱', 'recepção']], 'onda eletromagnética'));
  return () => paradas.forEach(p => p());
};
