// Feita à mão (pedido de 11/12): classificar substâncias em ácido, base, sal ou óxido.
aulasMM.aulas['funcoes-inorganicas'] = raiz => {
  aulasMM.classificar(raiz, [['acido', 'Ácido'], ['base', 'Base'], ['sal', 'Sal'], ['oxido', 'Óxido']], [
    ['🫙', 'Vinagre', 'ácido acético (CH₃COOH)', 'acido', 'Libera H⁺ na água. É um ácido orgânico fraco, responsável pelo gosto azedo.'],
    ['🔋', 'Ácido da bateria', 'H₂SO₄', 'acido', 'O ácido sulfúrico libera H⁺; é o produto químico mais fabricado no mundo.'],
    ['🧼', 'Soda cáustica', 'NaOH', 'base', 'Libera OH⁻ na água. É usada para desentupir pias e fazer sabão.'],
    ['🥛', 'Leite de magnésia', 'Mg(OH)₂', 'base', 'Base fraca usada como antiácido: neutraliza o excesso de ácido do estômago.'],
    ['🧂', 'Sal de cozinha', 'NaCl', 'sal', 'Formado por Na⁺ e Cl⁻. Resulta da neutralização de HCl com NaOH.'],
    ['🪨', 'Calcário', 'CaCO₃', 'sal', 'Sal presente no mármore e nas conchas. Usado na calagem para corrigir solos ácidos.'],
    ['🫧', 'Gás carbônico', 'CO₂', 'oxido', 'Óxido ácido: com a água forma ácido carbônico. Acidifica os oceanos.'],
    ['🏭', 'Dióxido de enxofre', 'SO₂', 'oxido', 'Óxido ácido liberado na queima de combustíveis com enxofre. Causa chuva ácida.'],
    ['🧱', 'Cal virgem', 'CaO', 'oxido', 'Óxido básico: com a água forma a cal hidratada, Ca(OH)₂.']
  ], ['Substância', 'Fórmula']);
  const paradas = [...raiz.querySelectorAll('[data-filme]')].map(el => aulasMM.filmeCadeia(el, [
    [2600, 'Um ácido libera íons H⁺ na água.', '🍋', 'H⁺'],
    [2600, 'Uma base libera íons OH⁻.', '🧼', 'OH⁻'],
    [2800, 'H⁺ e OH⁻ se juntam e formam água.', '💧', 'H₂O'],
    [2800, 'Os íons que sobram formam o sal.', '🧂', 'sal']], 'neutralização'));
  return () => paradas.forEach(p => p());
};
