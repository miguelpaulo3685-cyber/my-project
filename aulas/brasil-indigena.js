aulasMM.aulas['brasil-indigena'] = raiz => {
  const $ = id => raiz.querySelector('#au-' + id);
  // Linha do tempo: cada parada acende um marco na faixa e explica o que mudou.
  const PARADAS = [
    ['1500', 'Chegada de Cabral', '⛵', 'A esquadra de <b>Pedro Álvares Cabral</b> chega ao litoral da atual Bahia. Aqui já viviam <b>milhões de indígenas</b>, de centenas de povos.'],
    ['1501–1530', 'Pau-brasil e escambo', '🌳', 'Portugal manda expedições para buscar <b>pau-brasil</b>. Os indígenas cortam a madeira em troca de ferramentas e objetos: o <b>escambo</b>. Há só <b>feitorias</b> (entrepostos) no litoral.'],
    ['1532', 'Primeira vila', '🏘️', 'Martim Afonso de Sousa funda <b>São Vicente</b>, primeira vila, e começa o cultivo de <b>cana-de-açúcar</b>. A ideia agora é ocupar.'],
    ['1534', 'Capitanias hereditárias', '🗺️', 'A costa é dividida em <b>capitanias hereditárias</b>, dadas a donatários que deviam povoar com dinheiro próprio. Quase todas fracassam.'],
    ['1549', 'Governo-Geral', '🏛️', '<b>Tomé de Sousa</b>, primeiro governador-geral, funda <b>Salvador</b>, a capital. Chegam os <b>jesuítas</b>, que criam aldeamentos para catequizar os indígenas.'],
    ['1565', 'Guerras e o Rio de Janeiro', '⚔️', 'Estácio de Sá funda o <b>Rio de Janeiro</b> na guerra contra os <b>franceses</b> e seus aliados indígenas da <b>Confederação dos Tamoios</b>. A ocupação avança com violência.']
  ];
  function mostrar() {
    const k = Number($('tempo').value), [ano, titulo, , texto] = PARADAS[k];
    $('ano').textContent = ano; $('titulo').textContent = titulo; $('o-tempo').textContent = ano;
    $('recado').innerHTML = texto;
    $('faixa').innerHTML = PARADAS.map(([a, t, ic], i) => `<span class="${i <= k ? 'au-aceso' : ''}${i === k ? ' au-agora' : ''}" title="${a}: ${t}"><b>${ic}</b><small>${a}</small></span>`).join('');
    $('faixa').setAttribute('aria-label', `Linha do tempo até ${ano}: ${titulo}`);
  }
  $('tempo').addEventListener('input', mostrar);
  mostrar();

  // ---------- filminhos ----------
  const { ator, por } = aulasMM;
  const T = (t, cls = 'au-pequeno') => `<span class="au-numero ${cls}">${t}</span>`;
  const E = (e, px = 34) => `<span style="font-size:${px}px">${e}</span>`;
  const ROTEIROS = {
    escambo: {
      montar(p) {
        return { arvore: ator(p, E('🌳', 46), 14, 46), pessoa: ator(p, E('🧑🏽', 38), 30, 50), tora: por(ator(p, E('🪵', 30), 22, 62), { o: 0 }),
          navio: ator(p, E('⛵', 46), 84, 46), troca: por(ator(p, E('🪓', 30), 84, 62), { o: 0 }), t: ator(p, T(''), 50, 90) };
      },
      passos: [
        [2400, 'No litoral, os indígenas conhecem a mata e sabem onde está o <b>pau-brasil</b>.'],
        [2600, 'Eles cortam e carregam as toras até a praia, onde os navios esperam.', a => { por(a.tora, { o: 1, x: 56 }); por(a.pessoa, { x: 44 }); }],
        [2800, 'Em troca, recebem <b>machados, facas, espelhos e tecidos</b>. Sem dinheiro: é o <b>escambo</b>.', a => { por(a.troca, { o: 1, x: 50 }); por(a.tora, { x: 80, o: .3 }); por(a.t, { html: T('madeira ⇄ objetos = escambo', 'au-pequeno au-certo-txt') }); }],
        [3000, 'A madeira vai para a Europa, onde vira <b>tinta vermelha</b> para tecidos. O nome "Brasil" vem daí.', a => { por(a.navio, { x: 96, o: .4 }); por(a.tora, { o: 0 }); }]
      ]
    },
    ocupacao: {
      montar(p) {
        const faixas = [0, 1, 2, 3, 4].map(k => { const el = por(ator(p, '', 62, 14 + k * 17, 'au-his-capitania'), { o: 0 }); return el; });
        return { costa: ator(p, '', 70, 50, 'au-his-costa'), feitoria: ator(p, E('🏚️', 26), 78, 30), faixas,
          salvador: por(ator(p, E('🏛️', 30), 78, 46), { o: 0 }), t: ator(p, T(''), 30, 90) };
      },
      passos: [
        [2400, 'Até 1530: só <b>feitorias</b> no litoral, para guardar o pau-brasil.'],
        [2800, '<b>1534</b>: a costa vira faixas, as <b>capitanias hereditárias</b>, cada uma com um donatário.', a => { a.faixas.forEach((f, k) => por(f, { o: 1, atraso: k * 150 })); por(a.t, { html: T('capitanias: povoar com dinheiro particular') }); }],
        [2800, 'Faltam gente e dinheiro, há ataques: a maioria <b>fracassa</b>.', a => a.faixas.forEach((f, k) => { if (k !== 1 && k !== 4) por(f, { o: .25 }); })],
        [3000, '<b>1549</b>: a Coroa assume com o <b>Governo-Geral</b> e funda <b>Salvador</b>, a primeira capital.', a => { por(a.salvador, { o: 1 }); por(a.t, { html: T('Governo-Geral: Salvador, 1549', 'au-pequeno au-certo-txt') }); }]
      ]
    }
  };
  const paradas = [...raiz.querySelectorAll('[data-filme]')].map(el => aulasMM.filme(el, ROTEIROS[el.dataset.filme]));
  return () => paradas.forEach(p => p());
};
