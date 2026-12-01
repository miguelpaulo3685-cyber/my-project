aulasMM.aulas['escravidao-resistencia'] = raiz => {
  const $ = id => raiz.querySelector('#au-' + id);
  // Mito ou verdade: [frase, é verdade?, explicação].
  const FRASES = [
    ['Os africanos escravizados aceitavam a escravidão sem resistir.', false, 'Mito. Houve fugas, quilombos, revoltas, sabotagem, compra de alforria e a preservação das culturas africanas.'],
    ['O Brasil foi o lugar das Américas que mais recebeu africanos escravizados.', true, 'Verdade. Estima-se que cerca de 4,8 milhões desembarcaram aqui.'],
    ['Palmares foi um acampamento pequeno, que durou poucos meses.', false, 'Mito. Palmares durou quase todo o século XVII e reuniu milhares de pessoas.'],
    ['Parte do tráfico era feita direto entre o Brasil e a África, com fumo e cachaça como moeda.', true, 'Verdade. Nem tudo passava pela Europa: havia uma rota bilateral no Atlântico Sul.'],
    ['O 20 de novembro lembra a morte de Zumbi dos Palmares, em 1695.', true, 'Verdade. Por isso é o Dia da Consciência Negra.'],
    ['A escravidão no Brasil durou menos de cem anos.', false, 'Mito. Durou mais de 300 anos: só foi abolida em 1888, com a Lei Áurea.']
  ];
  const respostas = FRASES.map(() => null);
  function mostrar() {
    $('frases').innerHTML = FRASES.map(([frase, verdade, explica], i) => {
      const r = respostas[i], estado = r === null ? '' : (r === verdade ? ' au-certa' : ' au-errada');
      return `<div class="au-his-frase${estado}"><p>${frase}</p>
        <div class="au-his-botoes au-atalhos"><button type="button" data-i="${i}" data-v="0" aria-pressed="${r === false}">Mito</button><button type="button" data-i="${i}" data-v="1" aria-pressed="${r === true}">Verdade</button></div>
        ${r === null ? '' : `<p class="au-his-explica">${r === verdade ? '✓ ' : '✗ '}${explica}</p>`}</div>`;
    }).join('');
    $('frases').querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => { respostas[b.dataset.i] = b.dataset.v === '1'; mostrar(); }));
    const feitas = respostas.filter(r => r !== null).length, certas = respostas.filter((r, i) => r === FRASES[i][1]).length;
    $('recado').innerHTML = feitas < FRASES.length ? `Respondidas: <b>${feitas} de ${FRASES.length}</b>.`
      : `Você acertou <b>${certas} de ${FRASES.length}</b>. ${certas === FRASES.length ? 'Mandou bem!' : 'Leia as explicações e siga a aula: elas são exatamente o que o ENEM cobra.'}`;
  }
  mostrar();

  // ---------- filminho: rota direta Brasil–África ----------
  const { ator, por } = aulasMM;
  const T = (t, cls = 'au-pequeno') => `<span class="au-numero ${cls}">${t}</span>`;
  const E = (e, px = 30) => `<span style="font-size:${px}px">${e}</span>`;
  const ROTEIROS = {
    rota: {
      montar(p) {
        return { brasil: ator(p, T('Brasil', 'au-pequeno'), 16, 30), africa: ator(p, T('África', 'au-pequeno'), 82, 30),
          navio: ator(p, E('⛵', 36), 22, 56), carga: ator(p, E('🍂🍶', 24), 22, 72), t: ator(p, T(''), 50, 92) };
      },
      passos: [
        [2400, 'Do Brasil saem navios com <b>fumo</b> e <b>cachaça</b>, produzidos aqui.'],
        [2800, 'Na África, esses produtos são trocados por <b>pessoas escravizadas</b>.', a => { por(a.navio, { x: 74 }); por(a.carga, { x: 74 }); }],
        [3000, 'A volta é a travessia dos <b>tumbeiros</b>: semanas no porão, e muitos morrem no caminho.', a => { por(a.carga, { o: 0 }); por(a.navio, { x: 26 }); por(a.t, { html: T('rota bilateral: Brasil ⇄ África', 'au-pequeno au-certo-txt') }); }],
        [3000, 'No Brasil, os africanos são vendidos para engenhos, minas e cidades. Esse comércio durou mais de 300 anos.']
      ]
    }
  };
  const paradas = [...raiz.querySelectorAll('[data-filme]')].map(el => aulasMM.filme(el, ROTEIROS[el.dataset.filme]));
  return () => paradas.forEach(p => p());
};
