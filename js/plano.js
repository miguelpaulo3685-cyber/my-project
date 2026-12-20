// Plano de estudos: 5 perguntas, prioridade por área (nota TRI, peso no curso e dificuldade declarada),
// semana montada em blocos de 15 min e o quadro "Hoje" no Treinar. Guardado no aparelho (mm_plano).
const CHAVE_PLANO = 'mm_plano';
const DIAS_SEMANA = [['1', 'Seg'], ['2', 'Ter'], ['3', 'Qua'], ['4', 'Qui'], ['5', 'Sex'], ['6', 'Sáb'], ['0', 'Dom']];
const AREAS_PLANO = [
  { id: 'matematica', nome: 'Matemática', cor: '#4a7fe0', trilhas: ['matematica'] },
  { id: 'natureza', nome: 'Natureza', cor: '#17a97a', trilhas: ['fisica', 'quimica', 'biologia'] },
  { id: 'humanas', nome: 'Humanas', cor: '#d9568c', trilhas: ['historia', 'geografia', 'filosofia', 'sociologia'] },
  { id: 'linguagens', nome: 'Linguagens', cor: '#e8893a', trilhas: ['linguagens'] },
  { id: 'redacao', nome: 'Redação', cor: '#9a6be0', trilhas: ['redacao'] }
];
// Peso aproximado de cada área por tipo de curso (como costuma ser no SISU).
const PESOS_CURSO = {
  saude: { natureza: 3, matematica: 2, linguagens: 1.5, humanas: 1, redacao: 2 },
  exatas: { matematica: 3, natureza: 2.5, linguagens: 1, humanas: 1, redacao: 1.5 },
  humanas: { humanas: 3, linguagens: 2, redacao: 2.5, matematica: 1, natureza: 1 },
  linguagens: { linguagens: 3, redacao: 2.5, humanas: 2, matematica: 1, natureza: 1 },
  nao_sei: { matematica: 2, natureza: 2, humanas: 2, linguagens: 2, redacao: 2 }
};
const CURSOS_PLANO = [['saude', 'Saúde (Medicina, Enfermagem…)'], ['exatas', 'Exatas e Engenharias'], ['humanas', 'Direito e Humanas'], ['linguagens', 'Letras e Comunicação'], ['nao_sei', 'Ainda não sei']];
const TEMPOS_PLANO = [[15, '15 min'], [30, '30 min'], [60, '1 hora'], [120, '2 horas ou mais']];
const PERIODOS_PLANO = [['manha', 'Manhã'], ['tarde', 'Tarde'], ['noite', 'Noite']];

let plano = null, passoPlano = 0, respostasPlano = null;

function lerPlano() { try { return JSON.parse(ler(CHAVE_PLANO)); } catch (e) { return null; } }
function salvarPlano() { guardar(CHAVE_PLANO, JSON.stringify(plano)); }
const hojeISO = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function inicioDaSemana(d = new Date()) { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }

function prioridades(r) {
  const pesos = PESOS_CURSO[r.curso] || PESOS_CURSO.nao_sei;
  return AREAS_PLANO.map(a => {
    const nota = a.id === 'redacao' ? null : (notasTri[a.id] && notasTri[a.id].nota) || null;
    const motivos = [];
    let p = 1 + pesos[a.id] * .6;
    if (pesos[a.id] >= 2.5) motivos.push('pesa mais no seu curso');
    if (r.dificeis.includes(a.id)) { p += 1.2; motivos.push('você marcou como difícil'); }
    if (nota) { const falta = Math.max(0, Math.min(2, (650 - nota) / 150)); p += falta; if (falta > .8) motivos.push(`sua nota TRI está em ${Math.round(nota)}`); }
    else if (a.id !== 'redacao') { p += .8; motivos.push('ainda sem nota: começa com um diagnóstico'); }
    return { ...a, nota, p, motivos };
  }).sort((x, y) => y.p - x.p);
}
function montarSemana(r) {
  const pr = prioridades(r);
  const dias = DIAS_SEMANA.filter(([d]) => r.dias.includes(d)).map(([d, n]) => ({ d, n, blocos: [] }));
  const porDia = Math.max(1, Math.floor(r.minutos / 15));
  const total = porDia * dias.length;
  const soma = pr.reduce((s, a) => s + a.p, 0);
  const cota = pr.map(a => ({ a, n: Math.max(total >= pr.length ? 1 : 0, Math.round(total * a.p / soma)) }));
  while (cota.reduce((s, c) => s + c.n, 0) > total) { const c = [...cota].reverse().find(x => x.n > 1) || cota[cota.length - 1]; c.n--; }
  while (cota.reduce((s, c) => s + c.n, 0) < total) cota[0].n++;
  const fila = []; let resto = cota.map(c => ({ ...c }));
  while (resto.some(c => c.n > 0)) for (const c of resto) if (c.n > 0) { fila.push(c.a); c.n--; }
  const vezes = {};
  let k = 0;
  for (const dia of dias) for (let i = 0; i < porDia && k < fila.length; i++, k++) {
    const a = fila[k]; vezes[a.id] = (vezes[a.id] || 0) + 1;
    const trilha = a.trilhas[(vezes[a.id] - 1) % a.trilhas.length];
    let tipo = 'questoes';
    if (a.id === 'redacao') tipo = 'redacao';
    else if (!a.nota && vezes[a.id] === 1) tipo = 'diagnostico';
    else if (vezes[a.id] % 2 === 0) tipo = 'aula';
    dia.blocos.push({ id: `${dia.d}-${i}`, area: a.id, trilha, tipo });
  }
  return { pr: pr.map(({ id, nome, cor, nota, p, motivos }) => ({ id, nome, cor, nota, p, motivos })), dias };
}
const TEXTO_BLOCO = {
  diagnostico: () => ['Diagnóstico', '5 questões para descobrir a sua nota'],
  questoes: () => ['5 questões', 'resposta na hora'],
  aula: (a, t) => ['Aula + questões', `${nomeTrilha(t)}, na trilha`],
  redacao: () => ['Um tema', 'correção em cerca de 1 minuto']
};
const NOMES_TRILHA = { matematica: 'Matemática', fisica: 'Física', quimica: 'Química', biologia: 'Biologia', historia: 'História', geografia: 'Geografia', filosofia: 'Filosofia', sociologia: 'Sociologia', linguagens: 'Linguagens', redacao: 'Redação' };
const nomeTrilha = t => NOMES_TRILHA[t] || t;
const areaPlano = id => AREAS_PLANO.find(a => a.id === id);

// ---------- perguntas ----------
function abrirPlano(refazer) {
  plano = lerPlano();
  irPara('plano');
  if (!plano || refazer) { passoPlano = 0; respostasPlano = { curso: null, dificeis: [], dias: [], minutos: null, periodo: null }; return desenharPerguntaPlano(); }
  desenharPlano();
}
function desenharPerguntaPlano() {
  const r = respostasPlano, alvo = document.getElementById('conteudo-plano');
  const passos = [
    ['Qual curso você quer?', 'O plano dá mais tempo para as áreas que pesam mais nele.', CURSOS_PLANO.map(([v, n]) => opcaoPlano('curso', v, n, r.curso === v, 'radio')).join('')],
    ['Em quais matérias você sente mais dificuldade?', 'Pode marcar mais de uma. Depois o plano também olha as suas notas.', AREAS_PLANO.map(a => opcaoPlano('dificeis', a.id, a.nome, r.dificeis.includes(a.id))).join('')],
    ['Quais dias você pode estudar?', 'Toque nos dias. Dá para mudar quando quiser.', DIAS_SEMANA.map(([d, n]) => opcaoPlano('dias', d, n, r.dias.includes(d))).join('')],
    ['Quanto tempo por dia?', 'Melhor pouco todo dia do que muito de vez em quando.', TEMPOS_PLANO.map(([v, n]) => opcaoPlano('minutos', String(v), n, r.minutos === v, 'radio')).join('')],
    ['Em que horário?', 'É o horário do lembrete. Nunca de madrugada.', PERIODOS_PLANO.map(([v, n]) => opcaoPlano('periodo', v, n, r.periodo === v, 'radio')).join('')]
  ];
  const [titulo, pista, opcoes] = passos[passoPlano];
  const pode = [r.curso, r.dificeis.length >= 0, r.dias.length, r.minutos, r.periodo][passoPlano];
  alvo.innerHTML = `<div class="plano-passos">${passos.map((_, i) => `<i class="${i <= passoPlano ? 'feito' : ''}"></i>`).join('')}</div>
    <section class="painel plano-pergunta">
      <small class="plano-n">Pergunta ${passoPlano + 1} de 5</small>
      <h2>${titulo}</h2><p class="pista">${pista}</p>
      <div class="chips-turma plano-opcoes">${opcoes}</div>
      <div class="plano-botoes">${passoPlano ? '<button class="acao discreta" onclick="voltarPlano()">Voltar</button>' : '<span></span>'}
        <button class="acao" ${pode ? '' : 'disabled'} onclick="avancarPlano()">${passoPlano === 4 ? 'Montar meu plano' : 'Continuar'}</button></div>
    </section>`;
}
function opcaoPlano(campo, valor, nome, marcado, tipo = 'checkbox') {
  return `<label><input type="${tipo}" name="plano-${campo}" ${marcado ? 'checked' : ''} onchange="marcarPlano('${campo}','${valor}',this.checked)"><span>${escapar(nome)}</span></label>`;
}
function marcarPlano(campo, valor, ligado) {
  const r = respostasPlano;
  if (campo === 'dificeis' || campo === 'dias') r[campo] = ligado ? [...new Set([...r[campo], valor])] : r[campo].filter(x => x !== valor);
  else r[campo] = campo === 'minutos' ? Number(valor) : valor;
  desenharPerguntaPlano();
}
function voltarPlano() { passoPlano = Math.max(0, passoPlano - 1); desenharPerguntaPlano(); }
function avancarPlano() {
  if (passoPlano < 4) { passoPlano++; return desenharPerguntaPlano(); }
  plano = { respostas: respostasPlano, criado: hojeISO(), semana: hojeISO(inicioDaSemana()), feitos: {}, ...montarSemana(respostasPlano) };
  salvarPlano();
  desenharPlano(true);
}

// ---------- o plano ----------
function blocosPendentesAntes(hoje) {
  // blocos de dias que já passaram nesta semana e não foram feitos vão para hoje
  const ordem = DIAS_SEMANA.map(([d]) => d), iHoje = ordem.indexOf(String(hoje.getDay()));
  const atras = [];
  const desde = new Date(`${plano.criado || plano.semana}T00:00:00`), seg = inicioDaSemana(hoje);
  for (const dia of plano.dias) {
    const i = ordem.indexOf(dia.d), data = new Date(seg); data.setDate(seg.getDate() + i);
    if (i < iHoje && data >= desde) for (const b of dia.blocos) if (!plano.feitos[b.id]) atras.push({ ...b, atrasado: dia.n });
  }
  return atras.slice(0, 2);
}
function blocosDeHoje() {
  if (!plano) return [];
  if (plano.semana !== hojeISO(inicioDaSemana())) { plano = { ...plano, semana: hojeISO(inicioDaSemana()), feitos: {}, ...montarSemana(plano.respostas) }; salvarPlano(); }
  const hoje = new Date(), dia = plano.dias.find(x => x.d === String(hoje.getDay()));
  return [...blocosPendentesAntes(hoje), ...(dia ? dia.blocos : [])];
}
function htmlBloco(b, compacto) {
  const a = areaPlano(b.area), [titulo, sub] = TEXTO_BLOCO[b.tipo](a.nome, b.trilha), feito = plano.feitos[b.id];
  return `<div class="plano-bloco${feito ? ' feito' : ''}" style="--cor:${a.cor}">
    <span class="plano-cor"></span>
    <span class="plano-txt"><b>${a.nome} · ${titulo}</b><small>${b.atrasado ? `veio de ${b.atrasado} · ` : ''}${sub} · 15 min</small></span>
    ${compacto ? '' : ''}
    <button class="acao pequena${feito ? ' discreta' : ''}" onclick="fazerBlocoPlano('${b.id}')">${feito ? '✓ Feito' : 'Começar'}</button></div>`;
}
function desenharPlano(novo) {
  const alvo = document.getElementById('conteudo-plano'), r = plano.respostas;
  const hoje = blocosDeHoje(), feitosHoje = hoje.filter(b => plano.feitos[b.id]).length;
  const min = r.minutos * r.dias.length;
  const maxP = Math.max(...plano.pr.map(a => a.p));
  alvo.innerHTML = `${novo ? '<div class="plano-pronto">Seu plano está pronto. Ele muda sozinho conforme você estuda.</div>' : ''}
    <section class="painel">
      <div class="plano-topo"><div><h2>Hoje</h2><p class="pista">${hoje.length ? `${feitosHoje} de ${hoje.length} feitos · ${hoje.length * 15} min` : 'Hoje é folga no seu plano. Descansar também conta.'}</p></div>
        <div class="plano-anel" style="--k:${hoje.length ? feitosHoje / hoje.length : 1}"><span>${hoje.length ? Math.round(feitosHoje / hoje.length * 100) : 100}%</span></div></div>
      <div class="plano-lista">${hoje.map(b => htmlBloco(b)).join('')}</div>
    </section>
    <section class="painel">
      <h2>Onde focar</h2><p class="pista">Calculado com as suas notas, o seu curso e o que você marcou como difícil.</p>
      ${plano.pr.map(a => `<div class="plano-foco"><span class="plano-nome">${a.nome}${a.nota ? ` <small>TRI ${Math.round(a.nota)}</small>` : ''}</span>
        <span class="plano-barra"><i style="width:${Math.round(a.p / maxP * 100)}%;background:${a.cor}"></i></span>
        <small class="plano-motivo">${escapar(a.motivos.join(' · ') || 'manter em dia')}</small></div>`).join('')}
    </section>
    <section class="painel">
      <h2>Sua semana</h2><p class="pista">${Math.floor(min / 60) ? `${Math.floor(min / 60)} h ` : ''}${min % 60 ? `${min % 60} min` : ''} por semana · ${r.dias.length} dias · lembrete de ${PERIODOS_PLANO.find(p => p[0] === r.periodo)[1].toLowerCase()}</p>
      <div class="plano-semana">${DIAS_SEMANA.map(([d, n]) => { const dia = plano.dias.find(x => x.d === d); const eHoje = String(new Date().getDay()) === d;
        return `<div class="plano-dia${eHoje ? ' hoje' : ''}${dia ? '' : ' folga'}"><b>${n}</b>${dia ? dia.blocos.map(b => `<i title="${areaPlano(b.area).nome}" style="background:${areaPlano(b.area).cor}" class="${plano.feitos[b.id] ? 'feito' : ''}"></i>`).join('') : '<small>folga</small>'}</div>`; }).join('')}</div>
      <div class="plano-legenda">${AREAS_PLANO.map(a => `<span><i style="background:${a.cor}"></i>${a.nome}</span>`).join('')}</div>
    </section>
    <p style="text-align:center"><button class="acao discreta" onclick="abrirPlano(true)">Refazer as perguntas</button></p>`;
}
function fazerBlocoPlano(id) {
  const b = plano.dias.flatMap(d => d.blocos).find(x => x.id === id);
  if (!b) return;
  plano.feitos[id] = true; salvarPlano();
  if (b.tipo === 'redacao') return irPara('redacao');
  if (b.tipo === 'aula') { trocarMateriaTrilha(b.trilha); return irPara('trilha'); }
  abrirMateria(b.area === 'natureza' ? 'natureza' : b.area);
}
function desenharPlanoHoje() {
  const alvo = document.getElementById('plano-hoje');
  if (!alvo) return;
  plano = lerPlano();
  if (!plano) {
    alvo.innerHTML = `<section class="guia plano-convite"><b>Monte o seu plano de estudos</b><p>5 perguntas rápidas e o site monta a sua semana: o que estudar e quando, do seu jeito.</p>
      <button class="acao" onclick="abrirPlano()">Montar meu plano</button></section>`;
    return;
  }
  const hoje = blocosDeHoje(), feitos = hoje.filter(b => plano.feitos[b.id]).length;
  alvo.innerHTML = `<section class="guia"><b>Hoje no seu plano <small class="pista">${hoje.length ? `${feitos}/${hoje.length}` : 'folga'}</small></b>
    <div class="plano-lista">${hoje.slice(0, 3).map(b => htmlBloco(b, true)).join('') || '<p class="pista">Dia de folga. Volte amanhã.</p>'}</div>
    <button class="acao discreta pequena" onclick="abrirPlano()">Ver meu plano</button></section>`;
}
