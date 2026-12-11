// Feita à mão (pedido de 11/12): escolher o método de separação de cada mistura.
aulasMM.aulas['separacao-misturas'] = raiz => {
  aulasMM.classificar(raiz, [
    ['filtracao', 'Filtração'], ['decantacao', 'Decantação'], ['destilacao', 'Destilação simples'],
    ['fracionada', 'Destilação fracionada'], ['magnetica', 'Separação magnética'], ['evaporacao', 'Evaporação']
  ], [
    ['☕', 'Pó de café e água', 'Heterogênea: sólido não dissolvido', 'filtracao', 'O filtro de papel segura o pó e deixa passar o líquido.'],
    ['🫗', 'Água e óleo', 'Heterogênea: dois líquidos que não se misturam', 'decantacao', 'No funil de decantação, o óleo (menos denso) fica em cima e a água sai pela torneira de baixo.'],
    ['🌊', 'Água do mar (para beber)', 'Homogênea: sal dissolvido na água', 'destilacao', 'A água evapora, o vapor é resfriado e vira água pura; o sal fica no frasco. A filtração não serve: o sal dissolvido atravessa o filtro.'],
    ['🛢️', 'Petróleo', 'Homogênea: vários líquidos', 'fracionada', 'Na torre de destilação, cada derivado sai numa altura, conforme a temperatura de ebulição: gás, gasolina, querosene, diesel, óleo, asfalto.'],
    ['🧲', 'Limalha de ferro e areia', 'Heterogênea: dois sólidos', 'magnetica', 'O ímã atrai o ferro e deixa a areia.'],
    ['🧂', 'Sal das salinas', 'Homogênea: quer-se o sólido', 'evaporacao', 'O sol e o vento evaporam a água do mar, e o sal fica. Aqui o que interessa é o sólido, não a água.']
  ], ['Mistura', 'Tipo']);
  const paradas = [...raiz.querySelectorAll('[data-filme]')].map(el => aulasMM.filmeCadeia(el, [
    [2600, 'A água salgada é aquecida no balão.', '🔥', 'aquecer'],
    [2600, 'Só a água evapora; o sal fica no fundo.', '♨️', 'vapor'],
    [2800, 'O vapor passa pelo condensador, que é resfriado.', '❄️', 'condensar'],
    [2800, 'Gotas de água pura caem no outro frasco.', '💧', 'destilado']], 'água destilada'));
  return () => paradas.forEach(p => p());
};
