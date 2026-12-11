// Gerado por ferramentas-aulas/gerar-aulas.py a partir de ferramentas-aulas/conteudo_*.py. Edite lá.
aulasMM.aulas['conclusao'] = raiz => {
  aulasMM.partes(raiz, [["retomada", "🔁", "Retomada", "Comece retomando a tese ou o problema com outras palavras: \"Portanto, é necessário combater...\"."], ["proposta", "🛠️", "Proposta de intervenção", "O que deve ser feito, por quem, como e para quê. É a Competência 5 inteira."], ["segunda", "➕", "Segunda proposta", "Não é obrigatória. Uma proposta completa, com os cinco elementos, já pode valer a nota máxima. Uma segunda ajuda se a primeira estiver incompleta."], ["fecho", "🎬", "Frase final", "Se sobrar espaço, feche voltando ao repertório da introdução. Isso dá unidade ao texto."]]);
  const paradas = [...raiz.querySelectorAll('[data-filme]')].map(el => aulasMM.filmeCadeia(el, [[2600, "Retome o problema com outras palavras.", "🔁", "retomada"], [2600, "Proponha a solução com agente, ação e meio.", "🛠️", "proposta"], [2800, "Diga para que ela serve e detalhe um elemento.", "🎯", "finalidade"], [2800, "Feche voltando à ideia da introdução.", "🎬", "fecho"]], "texto completo"));
  return () => paradas.forEach(p => p());
};
