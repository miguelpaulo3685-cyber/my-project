aulasMM.aulas['ouro-minas'] = raiz => {
  const $ = id => raiz.querySelector('#au-' + id);
  const META = 100; // arrobas por ano exigidas a partir de 1750
  function calcular() {
    const total = Number($('ouro').value), quinto = Math.round(total * .2), falta = Math.max(0, META - quinto);
    $('o-ouro').textContent = total; $('l-total').textContent = total + ' arrobas';
    $('l-quinto').textContent = quinto + ' arrobas';
    $('b-quinto').style.width = Math.min(100, quinto / META * 100) + '%';
    $('l-falta').textContent = falta ? `faltam ${falta}` : 'meta batida';
    $('l-falta').className = falta ? 'au-errado-txt' : 'au-certo-txt';
    $('recado').innerHTML = falta
      ? `O quinto rendeu <b>${quinto}</b> arrobas, <b>${falta}</b> a menos que a meta. A Coroa podia decretar a <b>derrama</b>: cobrar essa diferença de toda a população, à força. Foi a ameaça de uma derrama, em 1789, que levou à <b>Inconfidência Mineira</b>.`
      : `O quinto rendeu <b>${quinto}</b> arrobas e a meta de ${META} foi atingida. Mas, no fim do século XVIII, o ouro fácil já tinha acabado, e anos assim ficaram cada vez mais raros.`;
  }
  $('ouro').addEventListener('input', calcular);
  calcular();

  // ---------- filminho: o caminho do ouro ----------
  const { ator, por } = aulasMM;
  const T = (t, cls = 'au-pequeno') => `<span class="au-numero ${cls}">${t}</span>`;
  const E = (e, px = 30) => `<span style="font-size:${px}px">${e}</span>`;
  const ROTEIROS = {
    ouro: {
      montar(p) {
        return { minas: ator(p, T('Minas', 'au-pequeno'), 12, 24), rio: ator(p, T('Rio', 'au-pequeno'), 36, 24), lisboa: ator(p, T('Lisboa', 'au-pequeno'), 62, 24),
          londres: ator(p, T('Inglaterra', 'au-pequeno'), 86, 24), ouro: ator(p, E('🪙', 30), 12, 52), quinto: por(ator(p, T('quinto: 20%', 'au-pequeno au-cor-u'), 36, 70), { o: 0 }),
          pano: por(ator(p, E('🧵', 26), 86, 70), { o: 0 }), t: ator(p, T(''), 50, 92) };
      },
      passos: [
        [2400, 'O ouro sai das minas, extraído por trabalhadores <b>escravizados</b>.'],
        [2600, 'Na <b>Casa de Fundição</b>, vira barra e a Coroa fica com o <b>quinto</b>. Desce até o porto do Rio.', a => { por(a.ouro, { x: 36 }); por(a.quinto, { o: 1 }); }],
        [2600, 'De navio, vai para <b>Lisboa</b>.', a => por(a.ouro, { x: 62 })],
        [3200, 'Portugal compra muitos <b>tecidos ingleses</b> (Tratado de Methuen) e paga com o ouro: grande parte vai parar na <b>Inglaterra</b>.', a => { por(a.ouro, { x: 86 }); por(a.pano, { o: 1, x: 62 }); por(a.t, { html: T('ouro brasileiro → Inglaterra', 'au-pequeno au-certo-txt') }); }]
      ]
    }
  };
  const paradas = [...raiz.querySelectorAll('[data-filme]')].map(el => aulasMM.filme(el, ROTEIROS[el.dataset.filme]));
  return () => paradas.forEach(p => p());
};
