// Regras da Mentoria: transformam as respostas em um plano. Sem tela, para dar para testar no Node.
const PLANO = (() => {
  // base = quanto a matéria pesa na prova: 45 questões por área, mais a redação.
  const MATERIAS = [
    { id: 'matematica', nome: 'Matemática', area: 'matematica', cor: '#4a7fe0', base: 3 },
    { id: 'biologia', nome: 'Biologia', area: 'natureza', cor: '#17a97a', base: 1 },
    { id: 'quimica', nome: 'Química', area: 'natureza', cor: '#17a97a', base: 1 },
    { id: 'fisica', nome: 'Física', area: 'natureza', cor: '#17a97a', base: 1 },
    { id: 'historia', nome: 'História', area: 'humanas', cor: '#d9568c', base: 1 },
    { id: 'geografia', nome: 'Geografia', area: 'humanas', cor: '#d9568c', base: 1 },
    { id: 'filosofia', nome: 'Filosofia', area: 'humanas', cor: '#d9568c', base: 0.5 },
    { id: 'sociologia', nome: 'Sociologia', area: 'humanas', cor: '#d9568c', base: 0.5 },
    { id: 'linguagens', nome: 'Linguagens', area: 'linguagens', cor: '#e8893a', base: 2.4 },
    { id: 'redacao', nome: 'Redação', area: 'redacao', cor: '#9a6be0', base: 2.2 }
  ];
  const NOME_AREA = { redacao: 'Redação', linguagens: 'Linguagens', humanas: 'Humanas', natureza: 'Natureza', matematica: 'Matemática' };
  const ORDEM_SISU = ['redacao', 'linguagens', 'humanas', 'natureza', 'matematica'];
  const DIAS = [[1, 'Seg'], [2, 'Ter'], [3, 'Qua'], [4, 'Qui'], [5, 'Sex'], [6, 'Sáb'], [0, 'Dom']];

  // A mesma lista do Rumo ao curso (rumo.js); um teste confere se as duas estão iguais.
  const CURSOS = [
    ['medicina', 'Medicina', 790], ['odontologia', 'Odontologia', 740], ['veterinaria', 'Medicina Veterinária', 730],
    ['direito', 'Direito', 730], ['relacoes-internacionais', 'Relações Internacionais', 730], ['psicologia', 'Psicologia', 720],
    ['eng-computacao', 'Engenharia de Computação', 730], ['computacao', 'Ciência da Computação', 720],
    ['eng-civil', 'Engenharia Civil', 700], ['eng-mecanica', 'Engenharia Mecânica', 710], ['eng-eletrica', 'Engenharia Elétrica', 710],
    ['eng-producao', 'Engenharia de Produção', 700], ['arquitetura', 'Arquitetura e Urbanismo', 710], ['fisioterapia', 'Fisioterapia', 700],
    ['enfermagem', 'Enfermagem', 690], ['nutricao', 'Nutrição', 690], ['farmacia', 'Farmácia', 690], ['economia', 'Economia', 690],
    ['jornalismo', 'Jornalismo', 690], ['publicidade', 'Publicidade e Propaganda', 690], ['administracao', 'Administração', 680],
    ['sistemas', 'Sistemas de Informação', 680], ['contabeis', 'Ciências Contábeis', 670], ['biologia', 'Ciências Biológicas', 660],
    ['agronomia', 'Agronomia', 650], ['educacao-fisica', 'Educação Física', 650], ['historia', 'História', 650],
    ['quimica', 'Química', 640], ['letras', 'Letras', 640], ['fisica', 'Física', 630], ['matematica', 'Matemática', 630],
    ['geografia', 'Geografia', 630], ['pedagogia', 'Pedagogia', 620]
  ];

  // Quantas questões reais do ENEM cada curso de Biologia reuniu: com pouco tempo, os que mais caem vêm antes.
  const CAI_NO_ENEM = {
    'cadeias-alimentares': 15, 'impactos-ambientais': 14, biotecnologia: 11, 'ciclos-biogeoquimicos': 8, biomas: 8,
    bioquimica: 7, 'vacinas-soros': 7, 'relacoes-ecologicas': 6, 'proteinas-enzimas': 6, membrana: 6, organelas: 6,
    'metabolismo-energetico': 6, 'teorias-evolutivas': 6, nervoso: 6, zoologia: 6, 'sintese-proteica': 5, 'heranca-sexo': 5,
    'fisiologia-vegetal': 5
  };
  const POUCO_TEMPO = 300; // minutos por semana

  function pesosPorArea(pesos) {
    if (!Array.isArray(pesos) || pesos.length < 5) return null;
    const media = pesos.slice(0, 5).reduce((s, p) => s + p, 0) / 5;
    return media ? Object.fromEntries(ORDEM_SISU.map((a, i) => [a, pesos[i] / media])) : null;
  }

  function prioridades(r, notas = {}) {
    const pesos = pesosPorArea(r.pesos), alvo = r.corte || 650;
    return MATERIAS.map(m => {
      let p = m.base;
      const motivos = [], nota = Number(notas[m.area]) || null;
      if (m.id === 'redacao' && r.redacao === 'nao') return { ...m, nota, p: 0, motivos: ['você treina em outro lugar'] };
      if (pesos) { p *= pesos[m.area]; if (pesos[m.area] >= 1.15) motivos.push('pesa mais no seu curso'); }
      if ((r.dificeis || []).includes(m.id)) { p *= 1.8; motivos.push('você marcou como difícil'); }
      if (nota) {
        const falta = alvo - nota;
        p *= Math.min(1.7, Math.max(0.6, 1 + falta / 300));
        if (falta > 40) motivos.push(`faltam ${Math.round(falta)} pontos em ${NOME_AREA[m.area]}`);
        else if (falta < -20) motivos.push('já está acima da meta');
      }
      return { ...m, nota, p, motivos };
    }).sort((a, b) => b.p - a.p);
  }

  const semanasAte = (prova, hoje = new Date()) => prova ? Math.max(0, Math.round((new Date(`${prova}T12:00:00`) - hoje) / 6048e5)) : null;

  function fase(semanas) {
    if (semanas === null || semanas > 20) return { id: 'base', nome: 'Construir a base', sobre: 'Mais aula e exercício para fixar.', aula: 0.6 };
    if (semanas > 8) return { id: 'pratica', nome: 'Praticar', sobre: 'Mais questões, com aula só onde você erra.', aula: 0.4 };
    return { id: 'revisao', nome: 'Revisão final', sobre: 'Questões, revisão e simulado.', aula: 0.15 };
  }

  function blocosDoDia(r) {
    const curto = r.foco === 'curtos' || r.atrapalha === 'foco' || r.lugar === 'transporte';
    if (r.minutos <= 30) return [r.minutos];
    const tamanho = curto ? 25 : r.foco === 'um' ? 90 : Math.min(60, r.minutos / 2);
    const n = Math.max(1, Math.round(r.minutos / tamanho));
    const cada = Math.floor(r.minutos / n / 5) * 5;
    return Array.from({ length: n }, (_, i) => i === 0 ? r.minutos - cada * (n - 1) : cada);
  }

  // Rodízio com pesos: quem tem mais prioridade aparece mais, e quem ficou de fora numa semana entra na seguinte.
  function rodizio(pr, desde, quantos) {
    const vivos = pr.filter(m => m.p > 0).map(m => ({ id: m.id, p: m.p, saldo: 0 }));
    const soma = vivos.reduce((s, m) => s + m.p, 0), fila = [];
    for (let i = 0; i < desde + quantos; i++) {
      for (const m of vivos) m.saldo += m.p;
      const vez = vivos.reduce((a, b) => (b.saldo > a.saldo + 1e-9 ? b : a));
      vez.saldo -= soma;
      if (i >= desde) fila.push(vez.id);
    }
    return fila;
  }

  function parteDeAula(r, semanas) {
    let a = fase(semanas).aula;
    if (r.jeito === 'aulas') a += 0.2;
    if (r.jeito === 'questoes') a -= 0.2;
    if (r.momento === 'voltando') a += 0.15;
    if ((r.materiais || []).includes('cursinho')) a -= 0.15;
    return Math.min(0.8, Math.max(0.1, a));
  }

  function semana(r, notas, numero = 0, semanas = null, comecou = 1) {
    const pr = prioridades(r, notas), partes = blocosDoDia(r), dias = DIAS.filter(([d]) => r.dias.includes(d));
    const total = partes.length * dias.length, fila = rodizio(pr, numero * total, total);
    const aula = parteDeAula(r, semanas), vezes = {};
    const saida = dias.map(([d, nome]) => ({ d, nome, blocos: [] }));
    // Na primeira semana, a fila começa no dia em que a pessoa chegou: o mais importante vem logo.
    const posicao = d => (d + 6) % 7, depois = saida.filter(x => posicao(x.d) >= posicao(comecou));
    for (const dia of numero ? saida : [...depois, ...saida.filter(x => !depois.includes(x))]) {
      for (const min of partes) {
        // Varia o dia: troca com a próxima da fila que seja de outra área ou, se não houver, de outra matéria.
        const area = id => MATERIAS.find(m => m.id === id).area;
        const outraArea = fila.findIndex(id => !dia.blocos.some(b => area(b.materia) === area(id)));
        const k = outraArea >= 0 ? outraArea : Math.max(0, fila.findIndex(id => !dia.blocos.some(b => b.materia === id)));
        const materia = fila.splice(k, 1)[0], n = vezes[materia] = (vezes[materia] || 0) + 1;
        const vez = n + numero;
        let tipo = Math.floor(vez * aula + 1e-9) > Math.floor((vez - 1) * aula + 1e-9) || (n === 1 && numero === 0 && aula >= 0.4) ? 'aula' : 'questoes';
        if (materia === 'redacao' && tipo === 'questoes') tipo = 'escrever';
        dia.blocos.push({ materia, tipo, min });
      }
    }
    const final = semanas !== null && semanas <= 8, nervoso = r.atrapalha === 'nervoso' && numero % 2 === 1;
    if ((final || nervoso) && saida.length) saida[saida.length - 1].blocos = [{ materia: null, tipo: 'simulado', min: r.minutos }];
    return { pr, dias: saida };
  }

  const CONTAS = ['soma', 'subtracao', 'multiplicacao', 'divisao'];
  const BASICO = [...CONTAS, 'fracoes', 'contas-fracoes', 'decimais', 'potencia', 'radiciacao', 'divisores', 'unidades'];

  // Em Matemática, quem já tem nota não recomeça pela soma: o básico vai para o fim da fila.
  function ordemDasAulas(materia, ids, r, nota = null) {
    let lista = ids.slice();
    if (materia === 'matematica' && r.momento !== 'voltando') {
      const depois = nota >= 600 ? BASICO : nota >= 450 ? CONTAS : [];
      lista = [...lista.filter(id => !depois.includes(id)), ...lista.filter(id => depois.includes(id))];
    }
    if (materia === 'linguagens' && r.lingua) lista = lista.filter(id => id !== (r.lingua === 'ingles' ? 'espanhol' : 'ingles'));
    const apertado = r.minutos * r.dias.length <= POUCO_TEMPO || r.atrapalha === 'tempo';
    if (materia === 'biologia' && apertado) lista.sort((a, b) => (CAI_NO_ENEM[b] || 0) - (CAI_NO_ENEM[a] || 0));
    return lista;
  }

  function tempoLivre(h) {
    const livres = Math.max(0, 24 - Object.values(h).reduce((s, x) => s + x, 0));
    const sugestao = Math.max(15, Math.min(180, Math.round(livres * 60 * 0.5 / 15) * 15));
    return { livres, sugestao: [15, 30, 60, 90, 120, 180].reduce((a, b) => (b <= sugestao ? b : a)) };
  }

  // Média com os pesos do curso; sem pesos, todas valem o mesmo.
  function media(notas, pesos) {
    const p = pesosPorArea(pesos), com = ORDEM_SISU.filter(a => Number(notas[a]) > 0);
    if (!com.length) return { nota: null, faltam: 5 };
    const w = a => (p ? p[a] : 1), soma = com.reduce((s, a) => s + w(a), 0);
    return { nota: soma ? Math.round(com.reduce((s, a) => s + notas[a] * w(a), 0) / soma) : null, faltam: 5 - com.length };
  }

  return { BASICO, MATERIAS, NOME_AREA, ORDEM_SISU, DIAS, CURSOS, CAI_NO_ENEM, POUCO_TEMPO, prioridades, semanasAte, fase, blocosDoDia, rodizio, semana, ordemDasAulas, tempoLivre, media };
})();
if (typeof module !== 'undefined') module.exports = PLANO;
