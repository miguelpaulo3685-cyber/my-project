const CHAVE_MENTORIA = 'mm_mentoria';
const LUGAR_PULOU = 'mm_mentoria_pulou';
const TEMPOS_M = [[15, '15 min'], [30, '30 min'], [60, '1 hora'], [90, '1h30'], [120, '2 horas'], [180, '3 horas ou mais']];
const HORAS_M = [['estudo', 'Escola ou faculdade', 5], ['trabalho', 'Trabalho', 0], ['caminho', 'Deslocamento', 1], ['sono', 'Sono', 8], ['casa', 'Refeições, banho e casa', 3], ['descanso', 'Descanso e lazer', 2]];
const UFS_M = 'AC AL AM AP BA CE DF ES GO MA MG MS MT PA PB PE PI PR RJ RN RO RR RS SC SE SP TO'.split(' ');
let mentoria = null, passoM = 0, respM = null, metaRumoM = null, trilhaPedidaM = false;

const isoM = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const icM = nome => `<svg class="ic" aria-hidden="true"><use href="#i-${nome}"></use></svg>`;
const tempoM = min => (min >= 60 ? `${Math.floor(min / 60)}h${min % 60 ? String(min % 60).padStart(2, '0') : ''}` : `${min} min`);
const materiaM = id => PLANO.MATERIAS.find(m => m.id === id);
function lerMentoria() {
  try { const m = JSON.parse(ler(CHAVE_MENTORIA)); return m && m.r && Array.isArray(m.r.dias) && m.r.dias.length ? m : null; } catch (e) { return null; }
}
function salvarMentoria() {
  const limite = isoM(new Date(Date.now() - 21 * 864e5));
  for (const k of ['feitos', 'inicio']) for (const c of Object.keys(mentoria[k])) if (c.slice(0, 10) < limite) delete mentoria[k][c];
  mentoria.em = Date.now();
  mentoria.dono = usuarioLogado ? usuarioLogado.id : null;
  guardar(CHAVE_MENTORIA, JSON.stringify(mentoria));
}
// O plano da conta vale mais que o do aparelho, a não ser que o deste aparelho seja da mesma conta e mais novo.
function mentoriaDaConta(texto) {
  let daConta = null;
  try { daConta = JSON.parse(texto); } catch (e) {}
  if (!daConta || !daConta.r) return null;
  const aqui = lerMentoria();
  return aqui && aqui.dono === usuarioLogado.id && aqui.em >= daConta.em ? null : texto;
}
function mentoriaChegou() {
  mentoria = lerMentoria();
  if (mentoriaNaTela()) desenharMentoria(); else desenharMentoriaNoTreinar();
}
function esquecerMentoria() {
  mentoria = null; respM = null; metaRumoM = null;
  guardar(CHAVE_MENTORIA, null); guardar(LUGAR_PULOU, null);
}
const provasM = () => { const passou = new Date().getMonth() * 100 + new Date().getDate() > 1014, a = passou ? new Date().getFullYear() + 1 : new Date().getFullYear(); return [a, a + 1, a + 2]; };

// ---------- as perguntas ----------
const PASSOS_M = [
  { titulo: 'Qual curso você quer?', pista: 'Vira a sua meta de pontos, junto com o Rumo ao curso.', ok: r => r.curso, corpo: () => {
    const op = (v, n) => `<option value="${v}" ${respM.curso === v ? 'selected' : ''}>${n}</option>`;
    const populares = ['medicina', 'direito', 'psicologia', 'enfermagem', 'administracao', 'computacao'];
    return `<div class="chips-turma mt-op">${populares.map(id => chipM('curso', id, PLANO.CURSOS.find(c => c[0] === id)[1], respM.curso === id)).join('')}${chipM('curso', 'nao_sei', 'Ainda não sei', respM.curso === 'nao_sei')}</div>
      <label class="campo-modal" for="mt-curso">Ou procure na lista completa</label>
      <select class="entrada-modal" id="mt-curso" onchange="marcarM('curso', this.value || null)"><option value="">Escolher…</option>${PLANO.CURSOS.slice().sort((a, b) => a[1].localeCompare(b[1], 'pt-BR')).map(c => op(c[0], c[1])).join('')}</select>`; } },
  { titulo: 'Onde você quer estudar?', pista: 'Com a faculdade, a meta usa a nota de corte real do SISU 2026. Dá para pular.', ok: () => true, corpo: () => `
      <label class="campo-modal" for="mt-uf">Estado</label>
      <select class="entrada-modal" id="mt-uf" onchange="marcarM('uf', this.value || null)"><option value="">Tanto faz</option>${UFS_M.map(u => `<option ${respM.uf === u ? 'selected' : ''}>${u}</option>`).join('')}</select>
      <div id="mt-ofertas"></div>` },
  { titulo: 'Quando é a sua prova?', pista: 'O tempo que falta muda o plano: base primeiro ou revisão.', ok: r => r.ano && r.momento, corpo: () => `
      <div class="chips-turma mt-op">${provasM().map(a => chipM('ano', a, `ENEM ${a}`, respM.ano === a)).join('')}</div>
      <p class="campo-modal">Em que momento você está?</p>
      <div class="chips-turma mt-op">${[['escola', 'No ensino médio'], ['terminei', 'Já terminei'], ['voltando', 'Faz tempo que não estudo']].map(([v, n]) => chipM('momento', v, n, respM.momento === v)).join('')}</div>` },
  { titulo: 'Você já fez o ENEM?', pista: 'Com as notas, a Mentoria já sabe onde faltam pontos.', ok: r => r.fezEnem === 'nao' || (r.fezEnem === 'sim' && PLANO.media(r.notas).nota), corpo: () => `
      <div class="chips-turma mt-op">${[['sim', 'Já fiz e lembro das notas'], ['nao', 'Não fiz ou não lembro']].map(([v, n]) => chipM('fezEnem', v, n, respM.fezEnem === v)).join('')}</div>
      ${respM.fezEnem === 'sim' ? `<div class="mt-notas">${PLANO.ORDEM_SISU.map(a => `<label>${PLANO.NOME_AREA[a]}<input type="number" inputmode="decimal" min="0" max="1000" placeholder="0 a 1000" value="${respM.notas[a] || ''}" oninput="notaM('${a}', this.value)"></label>`).join('')}</div>`
        : respM.fezEnem === 'nao' ? '<p class="mt-dica">Sem problema: o seu plano começa com 5 questões para descobrir o seu nível.</p>' : ''}` },
  { titulo: 'Quais dias dá para estudar?', pista: 'Deixe pelo menos um dia livre, se puder. Descansar faz parte.', ok: r => r.dias.length, corpo: () =>
    `<div class="mt-dias">${PLANO.DIAS.map(([d, n]) => chipM('dias', d, n, respM.dias.includes(d), 'checkbox')).join('')}</div>` },
  { titulo: 'Quanto tempo sobra de verdade?', pista: 'Conte um dia comum. O que sobrar é o seu tempo livre.', ok: r => r.minutos, corpo: () => {
    const { livres, sugestao } = PLANO.tempoLivre(respM.horas);
    return `<div class="mt-horas">${HORAS_M.map(([k, n]) => `<div><span>${n}</span><button type="button" onclick="horaM('${k}', -1)" aria-label="Menos ${n}">−</button><b>${respM.horas[k]} h</b><button type="button" onclick="horaM('${k}', 1)" aria-label="Mais ${n}">+</button></div>`).join('')}</div>
      <p class="mt-dica">Sobram <b>${livres} h</b> por dia. Sugestão: estudar <b>${TEMPOS_M.find(t => t[0] === sugestao)[1]}</b> e guardar o resto para imprevistos.</p>
      <p class="campo-modal">Quanto você quer estudar por dia?</p>
      <div class="chips-turma mt-op">${TEMPOS_M.map(([v, n]) => chipM('minutos', v, n, respM.minutos === v)).join('')}</div>`; } },
  { titulo: 'Em que horário você rende mais?', pista: 'Aparece no seu plano do dia.', ok: r => r.horario, corpo: () =>
    `<div class="chips-turma mt-op">${[['manha', 'De manhã'], ['tarde', 'À tarde'], ['noite', 'À noite'], ['varia', 'Cada dia é um']].map(([v, n]) => chipM('horario', v, n, respM.horario === v)).join('')}</div>` },
  { titulo: 'O que você mais erra?', pista: 'Escolha até 3. Elas vêm primeiro no plano.', ok: () => true, corpo: () =>
    `<div class="chips-turma mt-op">${PLANO.MATERIAS.map(m => chipM('dificeis', m.id, m.nome, respM.dificeis.includes(m.id), 'checkbox')).join('')}</div>` },
  { titulo: 'Como é o seu foco?', pista: 'Estudar coisa demais no mesmo dia faz fixar menos.', ok: r => r.foco, corpo: () =>
    `<div class="mt-cartoes">${[['um', 'Um assunto por dia', 'Vou fundo em uma coisa só.'], ['dois', 'Dois assuntos por dia', 'Gosto de variar um pouco.'], ['curtos', 'Blocos curtos', 'Me distraio fácil: uns 25 minutos por vez.']].map(([v, n, s]) => `<label><input type="radio" name="mt-foco" ${respM.foco === v ? 'checked' : ''} onchange="marcarM('foco','${v}')"><span><b>${n}</b><small>${s}</small></span></label>`).join('')}</div>` },
  { titulo: 'Do seu jeito', pista: 'Última: como você prefere estudar.', ok: r => r.jeito, corpo: () => {
    const grupo = (titulo, campo, ops, tipo) => `<p class="campo-modal">${titulo}</p><div class="chips-turma mt-op">${ops.map(([v, n]) => chipM(campo, v, n, tipo ? respM[campo].includes(v) : respM[campo] === v, tipo)).join('')}</div>`;
    return grupo('Você prefere focar em', 'jeito', [['aulas', 'Aulas'], ['equilibrado', 'Um pouco de cada'], ['questoes', 'Questões']])
      + grupo('O que mais você usa?', 'materiais', [['cursinho', 'Escola ou cursinho'], ['livro', 'Livro ou apostila'], ['video', 'Videoaula']], 'checkbox')
      + grupo('Redação no plano?', 'redacao', [['sim', 'Sim'], ['nao', 'Já treino em outro lugar']])
      + grupo('Língua estrangeira', 'lingua', [['ingles', 'Inglês'], ['espanhol', 'Espanhol']])
      + grupo('Trazer de volta o que você errou?', 'revisao', [['sim', 'Sim, revisão automática'], ['nao', 'Não']]); } }
];

const EXTRAS_M = [
  { id: 'atrapalha', titulo: 'O que mais te atrapalha hoje?', ops: [['tempo', 'Falta de tempo'], ['comeco', 'Não sei por onde começar'], ['esquecer', 'Esqueço o que estudei'], ['foco', 'Perco o foco'], ['nervoso', 'Nervosismo na prova']],
    muda: { tempo: 'Em Biologia, o que mais cai no ENEM agora vem primeiro.', comeco: 'O plano vai mostrar uma tarefa de cada vez.', esquecer: 'A revisão do que você errou vem antes de tudo.', foco: 'Os blocos ficaram mais curtos.', nervoso: 'De tempos em tempos, entra um simulado com relógio.' } },
  { id: 'lugar', titulo: 'Onde você mais estuda?', ops: [['casa', 'Em casa'], ['escola', 'Na escola'], ['biblioteca', 'Na biblioteca'], ['transporte', 'No ônibus ou metrô']],
    muda: { transporte: 'Os blocos ficaram mais curtos, para caber no caminho.' } },
  { id: 'redacoes', titulo: 'Quantas redações do ENEM você já escreveu?', ops: [['zero', 'Nenhuma'], ['poucas', 'De 1 a 5'], ['muitas', 'Mais de 5']],
    muda: { zero: 'A redação começa pelas aulas, antes de escrever.', muitas: 'A redação vai direto para a escrita.' } }
];

const vazioM = () => ({ curso: null, uf: null, faculdade: null, corte: null, pesos: null, ano: null, momento: null, fezEnem: null, notas: {}, dias: [1, 2, 3, 4, 5], horas: Object.fromEntries(HORAS_M.map(h => [h[0], h[2]])),
  minutos: null, horario: null, dificeis: [], foco: null, jeito: 'equilibrado', materiais: [], redacao: 'sim', lingua: 'ingles', revisao: 'sim' });

function chipM(campo, valor, nome, marcado, tipo = 'radio') {
  return `<label><input type="${tipo}" name="mt-${campo}" ${marcado ? 'checked' : ''} onchange="marcarM('${campo}','${valor}')"><span>${escapar(nome)}</span></label>`;
}
function marcarM(campo, valor) {
  if (['ano', 'minutos', 'dias'].includes(campo)) valor = Number(valor);
  const r = respM;
  if (Array.isArray(r[campo])) {
    if (campo === 'dificeis' && !r.dificeis.includes(valor) && r.dificeis.length >= 3) avisoSim('Escolha até 3. Desmarque uma para trocar.');
    else r[campo] = r[campo].includes(valor) ? r[campo].filter(x => x !== valor) : [...r[campo], valor];
  } else r[campo] = valor;
  if (campo === 'curso') Object.assign(r, { faculdade: null, corte: null, pesos: null });
  if (campo === 'uf') Object.assign(r, { faculdade: null, corte: null, pesos: null });
  desenharPerguntaM(`input[name="mt-${campo}"]:checked`);
}
function notaM(area, valor) {
  const n = Number(valor);
  if (n > 0 && n <= 1000) respM.notas[area] = n; else delete respM.notas[area];
  document.getElementById('mt-seguir').disabled = !PASSOS_M[passoM].ok(respM);
}
function horaM(campo, passo) {
  respM.horas[campo] = Math.max(0, Math.min(16, respM.horas[campo] + passo));
  desenharPerguntaM();
}

async function ofertasM() {
  const alvo = document.getElementById('mt-ofertas');
  if (!alvo || !respM.uf || respM.curso === 'nao_sei') return;
  alvo.innerHTML = '<p class="pista">Buscando as notas de corte…</p>';
  let d;
  try { d = await dadosSisuRumo(); } catch (e) { alvo.innerHTML = '<p class="pista">Não consegui buscar agora. Pode seguir: usamos a média das federais.</p>'; return; }
  if (!alvo.isConnected) return;
  const lista = d.ofertas.filter(o => o.curso === respM.curso && o.uf === respM.uf && o.cortes.ampla).sort((a, b) => a.cortes.ampla - b.cortes.ampla);
  if (!lista.length) { alvo.innerHTML = '<p class="mt-dica">Não achei esse curso no SISU 2026 desse estado. A meta usa a média das federais.</p>'; return; }
  alvo.innerHTML = `<label class="campo-modal" for="mt-oferta">Faculdade <small>(${lista.length} ${lista.length === 1 ? 'opção' : 'opções'}, da menor nota para a maior)</small></label>
    <select class="entrada-modal" id="mt-oferta"><option value="">Ainda não escolhi</option>${lista.map(o => `<option value="${escapar(o.id)}">${escapar(`${o.ies} – ${o.campus} (${o.turno}) · ${Math.round(o.cortes.ampla)}`)}</option>`).join('')}</select>
    <p class="mt-dica" id="mt-corte"></p>`;
  const sel = document.getElementById('mt-oferta'), pista = document.getElementById('mt-corte');
  const aplicar = o => {
    Object.assign(respM, o ? { faculdade: `${o.ies} - ${o.campus} (${o.turno})`.replace(/[^\p{L}\p{N} .,'()&/-]/gu, '').slice(0, 60), corte: Math.round(o.cortes.ampla), pesos: o.pesos || null } : { faculdade: null, corte: null, pesos: null });
    pista.innerHTML = o ? `Meta: <b>${respM.corte} pontos</b> (ampla concorrência, ${escapar(d.referencia)}). Se você tem direito a cota, dá para trocar no Rumo ao curso.` : 'Sem faculdade, a meta usa a média aproximada das federais.';
  };
  const atual = lista.find(o => respM.faculdade && respM.faculdade.startsWith(`${o.ies} - ${o.campus} (${o.turno})`.slice(0, 40)));
  if (atual) sel.value = atual.id;
  if (atual && !respM.pesos) respM.pesos = atual.pesos || null;
  pista.innerHTML = respM.faculdade ? `Meta atual: <b>${respM.corte} pontos</b>.` : 'Sem faculdade, a meta usa a média aproximada das federais.';
  sel.onchange = () => aplicar(lista.find(o => o.id === sel.value));
}

function desenharPerguntaM(foco) {
  const alvo = document.getElementById('conteudo-mentoria'), p = PASSOS_M[passoM], fim = passoM === PASSOS_M.length - 1;
  alvo.innerHTML = `<div class="mt-perguntas">
    <div class="mt-passos" role="progressbar" aria-valuemin="1" aria-valuemax="${PASSOS_M.length}" aria-valuenow="${passoM + 1}" aria-label="Pergunta ${passoM + 1} de ${PASSOS_M.length}">${PASSOS_M.map((_, i) => `<i class="${i <= passoM ? 'feito' : ''}"></i>`).join('')}</div>
    ${passoM ? '' : `<div class="mt-boas"><span class="mt-selo">${icM('alvo')}</span><div><b>${usuarioLogado ? `Oi, ${escapar(usuarioLogado.username.split(' ')[0])}!` : 'Que bom que você veio!'} Vamos montar o seu plano.</b><small>${PASSOS_M.length} perguntas rápidas. Dá para mudar depois.</small></div></div>`}
    <section class="painel mt-pergunta"><small class="mt-n">Pergunta ${passoM + 1} de ${PASSOS_M.length}</small>
      <h2 tabindex="-1">${p.titulo}</h2><p class="pista">${p.pista}</p>${p.corpo()}
      <div class="mt-botoes">${passoM ? '<button class="acao discreta" onclick="passarM(-1)">Voltar</button>' : '<span></span>'}
        <button class="acao" id="mt-seguir" ${p.ok(respM) ? '' : 'disabled'} onclick="passarM(1)">${fim ? 'Montar meu plano' : 'Continuar'}</button></div></section>
    <button class="link-visita" onclick="pularMentoria()">${mentoria ? 'Cancelar' : 'Agora não, quero explorar sozinho'}</button></div>`;
  if (passoM === 1) ofertasM();
  if (foco) alvo.querySelector(foco)?.focus({ preventScroll: true });
}
function passarM(n) {
  if (n > 0 && passoM === PASSOS_M.length - 1) return terminarPerguntasM();
  passoM = Math.max(0, passoM + n);
  if (passoM === 1 && respM.curso === 'nao_sei') passoM += n;
  desenharPerguntaM();
  window.scrollTo(0, 0);
  document.querySelector('.mt-pergunta h2')?.focus({ preventScroll: true });
}
function pularMentoria() {
  if (mentoria) return desenharMentoria();
  guardar(LUGAR_PULOU, isoM()); guardar(CHAVE_VISITA, 'pulou');
  irPara('treinar');
}
function comecarPerguntasM() {
  respM = mentoria ? { ...vazioM(), ...JSON.parse(JSON.stringify(mentoria.r)) } : vazioM();
  if (metaRumoM && !respM.curso) Object.assign(respM, { curso: metaRumoM.curso, faculdade: metaRumoM.faculdade || null, corte: metaRumoM.nota_corte });
  passoM = 0;
  desenharPerguntaM();
}
function terminarPerguntasM() {
  const r = respM, curso = PLANO.CURSOS.find(c => c[0] === r.curso);
  if (!r.corte && curso) r.corte = curso[2];
  if (r.fezEnem !== 'sim') r.notas = {};
  const novo = !mentoria;
  mentoria = { v: 1, r, criado: novo ? isoM() : mentoria.criado, feitos: novo ? {} : mentoria.feitos, inicio: novo ? {} : mentoria.inicio, extrasDia: mentoria?.extrasDia || null, rumoPendente: curso ? (usuarioLogado ? 'conta' : 'visita') : null };
  guardar(CHAVE_VISITA, 'mentoria');
  salvarMentoria();
  levarMetaAoRumo();
  if (novo) soltarConfete();
  irPara('mentoria');
}

// ---------- Rumo ao curso: a mesma meta nos dois lugares ----------
async function levarMetaAoRumo() {
  if (!usuarioLogado || !mentoria?.rumoPendente) return;
  const { curso, faculdade, corte } = mentoria.r;
  try {
    await api('/api/rumo', { method: 'PUT', body: JSON.stringify({ curso, faculdade: faculdade || '', nota_corte: corte }) });
    mentoria.rumoPendente = null; salvarMentoria();
  } catch (e) { /* tenta de novo na próxima vez que a Mentoria abrir */ }
}
async function buscarMetaDoRumo() {
  if (!usuarioLogado) return;
  if (mentoria?.rumoPendente === 'conta') return levarMetaAoRumo();
  let d;
  try { d = await api('/api/rumo'); } catch (e) { return; }
  if (!d.meta) return levarMetaAoRumo();
  metaRumoM = d.meta;
  if (!mentoria) return;
  const r = mentoria.r;
  mentoria.rumoPendente = null;
  if (r.curso === d.meta.curso && r.corte === d.meta.nota_corte && (r.faculdade || '') === (d.meta.faculdade || '')) return;
  Object.assign(r, { curso: d.meta.curso, faculdade: d.meta.faculdade || null, corte: d.meta.nota_corte, pesos: null });
  salvarMentoria();
  if (mentoriaNaTela()) desenharMentoria();
}

// ---------- o plano de cada dia ----------
const notasM = () => {
  const n = { ...mentoria.r.notas };
  for (const a of ['linguagens', 'humanas', 'natureza', 'matematica']) if (!n[a] && notasTri[a]?.nota) n[a] = Math.round(notasTri[a].nota);
  return n;
};
const provaM = () => `${mentoria.r.ano}-11-07`;
const segundaM = d => { const x = new Date(d); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; };
function semanaM(d = new Date()) {
  const numero = Math.max(0, Math.round((segundaM(d) - segundaM(new Date(`${mentoria.criado}T12:00:00`))) / 6048e5));
  return PLANO.semana(mentoria.r, notasM(), numero, PLANO.semanasAte(provaM(), d), new Date(`${mentoria.criado}T12:00:00`).getDay());
}
function blocosDe(d) {
  const dia = semanaM(d).dias.find(x => x.d === d.getDay()), iso = isoM(d);
  if (!dia || iso < mentoria.criado) return [];
  return dia.blocos.map((b, i) => ({ ...b, chave: `${iso}:${i}` }));
}
function aulaFeita(t, id) { return !!t.aulas[id]; }
const etapasFeitas = (t, id) => Object.keys(t.aulas).filter(k => k.startsWith(`${id}--`)).length + (aulaFeita(t, id) ? 1 : 0);
function proximaAulaM(materia) {
  if (!TRILHAS || !TRILHAS[materia]) return null;
  const t = lerTrilha(), aulas = TRILHAS[materia].modulos.flatMap(m => m.aulas);
  const ids = PLANO.ordemDasAulas(materia, aulas.map(a => a[0]).filter(id => PRONTAS.has(id)), mentoria.r, notasM()[materiaM(materia).area] || null);
  const id = ids.find(x => !aulaFeita(t, x));
  return id ? { id, nome: aulas.find(a => a[0] === id)[1], feitas: etapasFeitas(t, id), curso: !!window.TRILHAS_MM.cursos[id] } : null;
}
function tarefaM(b) {
  if (b.tipo === 'simulado') return { nome: 'Simulado com relógio', sub: 'treinar o tempo e os nervos', cor: 'var(--marca)' };
  const m = materiaM(b.materia), t = { cor: m.cor, materia: m.nome };
  const zeroRedacao = b.materia === 'redacao' && mentoria.r.redacoes === 'zero';
  const semNivel = m.area !== 'redacao' && !notasM()[m.area] && !(progresso[m.area]?.feitas >= 5);
  let tipo = semNivel ? 'questoes' : b.tipo;
  if (b.materia === 'redacao' && mentoria.r.redacoes === 'muitas') tipo = 'escrever';
  if (zeroRedacao && !lerTrilha().aulas['redacao-enem']) tipo = 'aula';
  if (tipo === 'aula') {
    const a = proximaAulaM(b.materia);
    if (a) return { ...t, tipo: 'aula', aula: a, nome: a.nome, sub: `${m.nome} · ${a.feitas ? `continuar da etapa ${a.feitas + 1}` : a.curso ? 'começar o curso' : 'aula interativa'}` };
    tipo = b.materia === 'redacao' ? 'escrever' : 'questoes';
  }
  if (tipo === 'escrever') return { ...t, tipo, nome: 'Escrever uma redação', sub: 'Redação · com correção' };
  const area = PLANO.NOME_AREA[m.area];
  return { ...t, tipo, nome: semNivel ? `Descobrir o seu nível em ${area}` : `Questões de ${area}`, sub: semNivel ? '5 questões do ENEM' : `${m.nome} · blocos de 5 questões` };
}
const medidaM = (b, t) => (t.tipo === 'aula' ? etapasFeitas(lerTrilha(), t.aula.id) : t.tipo === 'questoes' ? (progresso[materiaM(b.materia).area]?.feitas || 0) : 0);
function conferirFeitosM(blocos) {
  let mudou = false;
  for (const b of blocos) {
    const i = mentoria.inicio[b.chave];
    if (!i || mentoria.feitos[b.chave]) continue;
    const agora = i.tipo === 'aula' ? etapasFeitas(lerTrilha(), i.id) : i.tipo === 'questoes' ? (progresso[i.id]?.feitas || 0) : 0;
    if (agora >= i.n + (i.tipo === 'questoes' ? 5 : 1)) { mentoria.feitos[b.chave] = i.nome; mudou = true; }
  }
  if (mudou) salvarMentoria();
}
function comecarBlocoM(chave) {
  const b = blocosDe(new Date()).find(x => x.chave === chave);
  if (!b) return;
  const t = tarefaM(b);
  if (!mentoria.inicio[chave]) mentoria.inicio[chave] = { tipo: t.tipo || b.tipo, id: t.aula ? t.aula.id : b.materia ? materiaM(b.materia).area : '', n: medidaM(b, t), nome: t.nome };
  salvarMentoria();
  if (b.tipo === 'simulado') return irPara('simulado');
  if (t.tipo === 'escrever') return abrirRedacoes();
  if (t.tipo === 'aula') return abrirAula(t.aula.id);
  visitaNoProximoBloco = ler(CHAVE_VISITA) !== 'feita' && !totais().feitas;
  abrirMateria(materiaM(b.materia).area);
}
function marcarFeitoM(chave) {
  if (mentoria.feitos[chave]) { delete mentoria.feitos[chave]; delete mentoria.inicio[chave]; }
  else { const b = blocosDe(new Date()).find(x => x.chave === chave); mentoria.feitos[chave] = b ? tarefaM(b).nome : 'Feito'; }
  salvarMentoria();
  desenharMentoria();
}
function revisoesM() {
  if (mentoria.r.revisao === 'nao') return null;
  let erros = {};
  try { erros = JSON.parse(ler(`mm_curso_erros_${usuarioLogado ? usuarioLogado.id : 'visita'}`)) || {}; } catch (e) {}
  const lista = Object.entries(erros).map(([id, c]) => [id, Object.values(c).filter(x => x.em <= Date.now()).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
  return lista.length ? { id: lista[0][0], total: lista.reduce((s, x) => s + x[1], 0) } : null;
}

// ---------- a aba ----------
const mentoriaNaTela = () => !document.getElementById('tela-mentoria').classList.contains('escondido');
function abrirTelaMentoria() {
  mentoria = lerMentoria();
  buscarMetaDoRumo();
  if (!mentoria) return comecarPerguntasM();
  if (TRILHAS || trilhaPedidaM) return desenharMentoria();
  document.getElementById('conteudo-mentoria').innerHTML = '<p class="pista">Abrindo o seu plano…</p>';
  trilhaPedidaM = true;
  indiceTrilhas().catch(() => { trilhaPedidaM = false; }).then(() => { if (mentoriaNaTela()) desenharMentoria(); });
}
function cartaoMetaM() {
  const r = mentoria.r, curso = PLANO.CURSOS.find(c => c[0] === r.curso), semanas = PLANO.semanasAte(provaM());
  const f = PLANO.fase(semanas), prazo = `<span>cerca de ${semanas} ${semanas === 1 ? 'semana' : 'semanas'} até o ENEM ${r.ano}</span><span>Fase: ${f.nome.toLowerCase()}</span>`;
  if (!curso) return `<section class="painel mt-meta"><small>Minha meta</small><h2>Descobrir o meu curso</h2><p class="pista">Enquanto isso, o plano cuida da base, que serve para todos.</p>
      <div class="mt-prazo">${prazo}</div><button class="acao discreta pequena" onclick="abrirRumo()">Escolher um curso</button></section>`;
  const { nota, faltam } = PLANO.media(notasM(), r.pesos), falta = nota ? r.corte - nota : null, valida = nota && faltam <= 2;
  const meses = Math.max(1, semanas / 4.35);
  return `<section class="painel mt-meta"><div class="mt-linha"><div><small>Minha meta</small><h2>${escapar(curso[1])}</h2>${r.faculdade ? `<p class="pista">${escapar(r.faculdade)}</p>` : ''}</div>
      <div class="mt-corte"><b>${r.corte}</b><small>${r.faculdade ? 'nota de corte' : 'média das federais'}</small></div></div>
    ${valida ? `<div class="barra-rumo"><i style="width:${Math.max(4, Math.min(100, Math.round((nota - 300) / (r.corte - 300) * 100)))}%"></i></div>
      <p class="mt-falta">${falta > 0 ? `Você está em <b>${nota}</b>. Faltam <b>${falta} pontos</b>, uns ${Math.max(1, Math.round(falta / meses))} por mês até a prova.` : `Você está em <b>${nota}</b>, ${Math.abs(falta)} acima do corte. Agora é manter.`}</p>`
      : `<p class="mt-falta">${nota ? `Falta a nota de ${faltam} partes` : 'Faça 5 questões de cada área'} para saber quantos pontos faltam.</p>`}
    <div class="mt-prazo">${prazo}</div>
    <button class="acao discreta pequena" onclick="abrirRumo()">Ver no Rumo ao curso</button></section>`;
}
function blocoHtmlM(b, i, proximo) {
  const feito = mentoria.feitos[b.chave], t = tarefaM(b), comecou = mentoria.inicio[b.chave];
  return `<li class="mt-bloco${feito ? ' feito' : ''}${proximo ? ' vez' : ''}" style="--cor:${t.cor}"><span class="mt-bola">${feito ? '✓' : i + 1}</span>
    <span class="mt-txt"><b>${escapar(feito || t.nome)}</b><small>${escapar(feito && t.materia ? t.materia : t.sub)} · ${b.min} min</small></span>
    ${feito ? `<button class="mt-leve" onclick="marcarFeitoM('${b.chave}')">Desfazer</button>`
      : `<span class="mt-acoes"><button class="acao pequena${proximo ? '' : ' discreta'}" onclick="comecarBlocoM('${b.chave}')">${comecou ? 'Continuar' : 'Começar'}</button>${comecou ? `<button class="mt-leve" onclick="marcarFeitoM('${b.chave}')">Já fiz</button>` : ''}</span>`}</li>`;
}
function proximoDiaM() {
  for (let i = 1; i <= 7; i++) {
    const d = new Date(); d.setDate(d.getDate() + i);
    const blocos = blocosDe(d);
    if (blocos.length) return { quando: i === 1 ? 'Amanhã' : ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'][d.getDay()], blocos };
  }
  return null;
}
function voltouDepoisM() {
  let vazios = 0;
  for (let i = 1; i <= 7; i++) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const blocos = blocosDe(d);
    if (!blocos.length) continue;
    if (blocos.some(b => mentoria.feitos[b.chave])) break;
    vazios++;
  }
  return vazios >= 2;
}
function extraM() {
  if (mentoria.extrasDia === isoM()) return '';
  const e = EXTRAS_M.find(x => !mentoria.r[x.id]);
  return e ? `<section class="painel mt-extra"><small class="mt-n">Pergunta do dia</small><h3>${e.titulo}</h3>
    <div class="chips-turma mt-op">${e.ops.map(([v, n]) => `<button class="mt-chip" onclick="responderExtraM('${e.id}','${v}')">${n}</button>`).join('')}</div></section>` : '';
}
function responderExtraM(id, valor) {
  mentoria.r[id] = valor; mentoria.extrasDia = isoM(); salvarMentoria();
  avisoSim(EXTRAS_M.find(e => e.id === id).muda[valor] || 'Anotado na sua Mentoria.');
  desenharMentoria();
}
function desenharMentoria() {
  const alvo = document.getElementById('conteudo-mentoria'), r = mentoria.r, hoje = blocosDe(new Date());
  conferirFeitosM(hoje);
  const s = semanaM(), feitos = hoje.filter(b => mentoria.feitos[b.chave]).length, vez = hoje.find(b => !mentoria.feitos[b.chave]), rev = revisoesM(), depois = proximoDiaM();
  const seg = segundaM(new Date()), daSemana = PLANO.DIAS.map(([d, n], i) => { const x = new Date(seg); x.setDate(seg.getDate() + i); return { d, n, iso: isoM(x), blocos: blocosDe(x) }; });
  const total = daSemana.reduce((t, d) => t + d.blocos.length, 0), prontos = daSemana.reduce((t, d) => t + d.blocos.filter(b => mentoria.feitos[b.chave]).length, 0);
  const foco = s.pr.filter(m => m.p > 0).slice(0, 5), min = r.minutos * r.dias.length;
  const horario = { manha: 'de manhã', tarde: 'à tarde', noite: 'à noite' }[r.horario];
  const apoio = r.materiais.includes('livro') ? 'Tem livro ou apostila? Depois da aula, faça alguns exercícios do mesmo assunto.' : r.materiais.includes('video') ? 'Gosta de videoaula? Veja uma do mesmo assunto antes e use a aula daqui para praticar.' : '';
  const umaPorVez = r.atrapalha === 'comeco' && vez, visiveis = umaPorVez ? hoje.filter(b => mentoria.feitos[b.chave] || b === vez) : hoje;
  alvo.innerHTML = `<div class="mt-grade"><div class="mt-col">
    <section class="painel mt-hoje"><div class="mt-linha"><div><h2>Hoje</h2><p class="pista">${hoje.length ? `${tempoM(r.minutos)}${horario ? ` · ${horario}` : ''}` : 'Dia de folga no seu plano. Descansar também conta.'}</p></div>
        ${hoje.length ? `<span class="mt-anel" style="--k:${feitos / hoje.length}"><b>${feitos}/${hoje.length}</b></span>` : ''}</div>
      ${voltouDepoisM() && !feitos && hoje.length ? '<p class="mt-dica">Que bom que você voltou! O plano se ajustou. Hoje, comece só pelo primeiro bloco.</p>' : ''}
      ${rev ? `<button class="mt-revisao" onclick="abrirAula('${rev.id}')">${icM('ampulheta')}<span><b>Revisar ${rev.total} ${rev.total === 1 ? 'questão' : 'questões'} que você errou</b><small>uns minutinhos antes de começar</small></span></button>` : ''}
      <ol class="mt-lista">${visiveis.map(b => blocoHtmlM(b, hoje.indexOf(b), b === vez)).join('')}</ol>
      ${umaPorVez && hoje.length > visiveis.length ? '<p class="pista">O próximo aparece quando você terminar este.</p>' : ''}
      ${apoio && vez ? `<p class="pista mt-apoio">${apoio}</p>` : ''}
      ${hoje.length && !vez ? '<p class="mt-dica"><b>Dia completo!</b> Você fez tudo o que planejou.</p>' : ''}
      ${depois ? `<p class="mt-depois"><b>${depois.quando}:</b> ${escapar(depois.blocos.map(b => { const t = tarefaM(b); return t.materia ? `${t.materia}` : t.nome; }).filter((x, i, l) => l.indexOf(x) === i).join(' e '))} · ${tempoM(r.minutos)}</p>` : ''}</section>
    ${usuarioLogado ? '' : `<section class="painel mt-salvar"><b>Salve o seu plano</b><p class="pista">Sem conta, ele fica só neste aparelho e pode se perder.</p><button class="acao" onclick="abrirConta('criar')">Criar conta grátis</button></section>`}
    ${extraM()}</div>
    <div class="mt-col">${cartaoMetaM()}
    <section class="painel"><h2>Sua semana</h2><p class="pista">${tempoM(min)} · ${prontos} de ${total} blocos feitos</p>
      <div class="mt-semana">${daSemana.map(d => `<div class="${d.iso === isoM() ? 'hoje' : ''}${d.blocos.length ? '' : ' folga'}"><b>${d.n}</b>${d.blocos.map(b => { const t = b.materia ? materiaM(b.materia) : { nome: 'Simulado', cor: 'var(--marca)' }; return `<span style="--cor:${t.cor}" class="${mentoria.feitos[b.chave] ? 'feito' : ''}" title="${t.nome}">${t.nome.slice(0, 3)}</span>`; }).join('') || '<small>folga</small>'}</div>`).join('')}</div></section>
    <section class="painel"><h2>Onde focar</h2><p class="pista">Pelas suas notas, pelo seu curso e pelo que você contou.</p>
      <ul class="mt-foco">${foco.map(m => `<li><span><b>${m.nome}</b><small>${escapar(m.motivos.slice(0, 2).join(' · ') || 'manter em dia')}</small></span><i><em style="width:${Math.round(m.p / foco[0].p * 100)}%;background:${m.cor}"></em></i></li>`).join('')}</ul></section>
    <button class="acao discreta" onclick="comecarPerguntasM()">Mudar as minhas respostas</button></div></div>`;
}
function desenharMentoriaNoTreinar() {
  const alvo = document.getElementById('mentoria-treinar');
  if (!alvo) return;
  mentoria = lerMentoria();
  if (mentoria && !TRILHAS && !trilhaPedidaM) { trilhaPedidaM = true; indiceTrilhas().then(desenharMentoriaNoTreinar).catch(() => {}); }
  const cartao = (b, s) => { alvo.innerHTML = `<button class="atalho-inicio mt-atalho" onclick="irPara('mentoria')"><span class="icone">${icM('alvo')}</span><span><b>${b}</b><small>${s}</small></span></button>`; };
  if (!mentoria) return cartao('Monte o seu plano de estudos', 'Responda umas perguntas rápidas e saiba o que estudar hoje.');
  const hoje = blocosDe(new Date()); conferirFeitosM(hoje);
  const vez = hoje.find(b => !mentoria.feitos[b.chave]);
  cartao(vez ? `Hoje: ${escapar(tarefaM(vez).nome)}` : hoje.length ? 'Plano de hoje completo!' : 'Hoje é folga no seu plano', vez ? `${escapar(tarefaM(vez).sub)} · ${vez.min} min` : 'Ver a minha Mentoria');
}
function talvezAbrirMentoria() {
  if (document.documentElement.classList.contains('com-entrada')) return false;
  if (document.getElementById('tela-treinar').classList.contains('escondido') || document.querySelector('.fundo-modal:not(.escondido)')) return false;
  if (!lerMentoria() && (ler(LUGAR_PULOU) || totais().feitas > 0)) return false;
  irPara('mentoria');
  return true;
}
