aulasMM.aulas['engenho-acucar'] = raiz => {
  const $ = id => raiz.querySelector('#au-' + id);
  // Partes do engenho: tocar mostra quem trabalhava ali e o que acontecia.
  const PARTES = [
    ['canavial', '🌾', 'Canavial', 'Grandes plantações de cana, em terras de massapê. Escravizados plantavam, limpavam e cortavam a cana, em jornadas longas e sob vigilância do <b>feitor</b>.'],
    ['moenda', '⚙️', 'Moenda', 'A cana era esmagada entre cilindros movidos por <b>água</b>, por bois ou por gente, para tirar o caldo. Era um trabalho perigoso: acidentes com mãos e braços eram comuns.'],
    ['caldeiras', '🔥', 'Casa das caldeiras', 'O caldo fervia em grandes tachos até engrossar. O calor e o trabalho dia e noite durante a safra tornavam essa uma das partes mais duras do engenho.'],
    ['purgar', '🧂', 'Casa de purgar', 'O melaço ia para formas de barro, onde o açúcar secava e branqueava. Daí saíam o açúcar branco, mais valioso, e o mascavo.'],
    ['casa-grande', '🏠', 'Casa-grande', 'Moradia do <b>senhor de engenho</b> e da família. Era o centro do poder econômico, político e familiar: uma sociedade <b>patriarcal</b>.'],
    ['senzala', '⛓️', 'Senzala', 'Alojamento dos <b>africanos escravizados</b>, que eram a base de todo o trabalho. Mesmo ali, mantinham laços, crenças e formas de resistência.'],
    ['capela', '⛪', 'Capela', 'A Igreja Católica estava presente no engenho: batismos, missas e festas. A religião também era usada para justificar a ordem social.'],
    ['porto', '⛵', 'Porto', 'O açúcar encaixotado seguia para Portugal. Pelo <b>pacto colonial</b>, só a metrópole podia comprar e revender.']
  ];
  let atual = PARTES[0][0];
  function mostrar() {
    $('partes').innerHTML = PARTES.map(([id, ic, nome]) => `<button type="button" data-parte="${id}" aria-pressed="${id === atual}"><b>${ic}</b>${nome}</button>`).join('');
    const [, ic, nome, texto] = PARTES.find(p => p[0] === atual);
    $('recado').innerHTML = `<b>${ic} ${nome}.</b> ${texto}`;
    $('partes').querySelectorAll('[data-parte]').forEach(b => b.addEventListener('click', () => { atual = b.dataset.parte; mostrar(); }));
  }
  mostrar();

  // ---------- filminho: o caminho do açúcar ----------
  const { ator, por } = aulasMM;
  const T = (t, cls = 'au-pequeno') => `<span class="au-numero ${cls}">${t}</span>`;
  const E = (e, px = 30) => `<span style="font-size:${px}px">${e}</span>`;
  const ROTEIROS = {
    caminho: {
      montar(p) {
        const a = { cana: ator(p, E('🌾', 38), 8, 44), caixa: por(ator(p, E('📦', 28), 8, 44), { o: 0 }),
          moenda: ator(p, E('⚙️'), 26, 44), fogo: ator(p, E('🔥'), 42, 44), navio: ator(p, E('⛵', 38), 62, 44),
          lisboa: ator(p, T('Lisboa', 'au-pequeno'), 76, 20), europa: ator(p, T('Europa', 'au-pequeno'), 88, 66),
          moeda: por(ator(p, E('💰', 26), 78, 60), { o: 0 }), t: ator(p, T(''), 50, 90) };
        return a;
      },
      passos: [
        [2400, 'A cana é cortada no <b>canavial</b>, por trabalhadores escravizados.'],
        [2600, 'Na <b>moenda</b> vira caldo; nas <b>caldeiras</b>, melaço; na casa de purgar, açúcar.', a => { por(a.cana, { o: 0 }); por(a.caixa, { o: 1, x: 42 }); }],
        [2800, 'Pelo <b>pacto colonial</b>, o açúcar só pode ir para <b>Portugal</b>.', a => { por(a.caixa, { x: 62 }); setTimeout(() => { por(a.navio, { x: 78, y: 34 }); por(a.caixa, { x: 78, y: 34 }); }, 500); por(a.t, { html: T('colônia → metrópole: exclusivo') }); }],
        [3000, 'Lisboa revende para o resto da Europa, muitas vezes por meio de comerciantes holandeses. O <b>lucro maior</b> fica fora da colônia.', a => { por(a.caixa, { x: 88, y: 50 }); por(a.moeda, { o: 1 }); por(a.t, { html: T('lucro: metrópole e comerciantes europeus', 'au-pequeno au-certo-txt') }); }]
      ]
    }
  };
  const paradas = [...raiz.querySelectorAll('[data-filme]')].map(el => aulasMM.filme(el, ROTEIROS[el.dataset.filme]));
  return () => paradas.forEach(p => p());
};
