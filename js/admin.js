async function desenharPainelAdmin() {
  const alvo = document.getElementById('painel-admin');
  if (!usuarioLogado || !usuarioLogado.admin) { alvo.innerHTML = ''; return; }
  alvo.innerHTML = '<div class="rotulo-modal">Administração</div><p class="pista">Carregando…</p>';
  let d;
  try { d = await api('/api/admin/resumo'); } catch (e) { alvo.innerHTML = `<div class="rotulo-modal">Administração</div><p class="pista">${escapar(e.daApi || SEM_SERVIDOR)}</p>`; return; }
  const n = d.numeros;
  const numero = (valor, rotulo) => `<div><b>${valor}</b><small>${rotulo}</small></div>`;
  const moderar = [
    [n.reels_pendentes, 'reels esperando aprovação', "irPara('reels'); filtrarReels('pendentes')"],
    [n.posts_ocultos, 'posts escondidos por denúncia', "abrirComunidade('feed')"],
    [n.perguntas_ocultas + n.respostas_ocultas, 'perguntas ou respostas escondidas', "trocarAbaComunidade('perguntas')"],
    [n.comentarios_ocultos, 'comentários de questões escondidos', null],
    [n.redacoes_ocultas, 'redações escondidas', null],
    [n.correcoes_denunciadas, 'correções de redação denunciadas', null]
  ].filter(([q]) => q);
  const total = d.provas.por_dia;
  alvo.innerHTML = `<div class="rotulo-modal">Administração</div>
    <div class="numeros-admin">
      ${numero(n.contas, `contas (+${n.contas_semana} na semana)`)}
      ${numero(n.ativos_dia, 'estudaram hoje')}
      ${numero(n.ativos_semana, 'estudaram na semana')}
      ${numero(n.voltaram_semana, 'voltaram em 2+ dias')}
      ${numero(n.questoes_semana, 'questões na semana')}
      ${numero(n.aparelhos_com_avisos, 'aparelhos com avisos')}
    </div>
    <p class="pista">"Voltaram em 2+ dias" é o número mais importante: mostra quem criou o hábito.</p>
    <div id="admin-ia"></div>
    <div id="admin-feedback"></div>
    <div id="admin-erros"></div>
    <div id="admin-crescimento"></div>
    <div class="rotulo-modal">Moderação</div>
    ${moderar.length ? moderar.map(([q, texto, acao]) => `<div class="linha-aviso"><span><b>${q}</b> ${texto}</span>
      ${acao ? `<button class="acao discreta pequena" onclick="${acao}">Ver</button>` : ''}</div>`).join('')
      : '<p class="pista">Nada esperando moderação.</p>'}
    <div id="admin-mensagens"></div>
    <div id="admin-professores"></div>
    <div class="rotulo-modal">Provas no banco (de ${total} por dia)</div>
    <div class="provas-admin">${d.provas.anos.map(a => {
      const completo = a.dia1 >= total && a.dia2 >= total;
      return `<div class="${completo ? '' : 'incompleto'}"><b>${a.ano}</b><small>Dia 1: ${a.dia1} · Dia 2: ${a.dia2}</small>
        ${completo ? '<span>✓</span>' : a.ano >= 2024 ? '<small>do caderno do INEP</small>' : `<button class="acao discreta pequena" onclick="buscarAno(${a.ano}, this)">Buscar o que falta</button>`}</div>`;
    }).join('')}</div>
    <p class="pista">As questões vêm da api.enem.dev. Se depois de buscar ainda faltar, é porque a fonte não tem essas questões
      (o aviso mostra quais). Dá para cadastrar essas à mão logo abaixo, copiando do caderno do INEP.</p>
    <div id="admin-revisao"></div>
    <div id="admin-erradas"></div>
    <div class="rotulo-modal">Questões que faltam</div>
    <div id="lista-faltando"><p class="pista">Carregando…</p></div>`;
  desenharFaltando();
  desenharMensagensDenunciadas();
  desenharIaAdmin();
  desenharProfessoresAdmin();
  desenharCrescimento();
  desenharErrosAdmin();
  desenharFeedbackAdmin();
  desenharRevisao();
  desenharMaisErradas();
}

let maisErradas = [];
async function desenharMaisErradas() {
  const alvo = document.getElementById('admin-erradas');
  let d;
  try { d = await api('/api/admin/mais-erradas'); } catch (e) { alvo.innerHTML = ''; return; }
  maisErradas = d.questoes;
  alvo.innerHTML = `<div class="rotulo-modal">Mais erradas (${d.com_resolucao} questões já têm resolução)</div>
    ${maisErradas.length ? `<p class="pista">Comece por estas. Abra, confira a questão e escreva a resolução comentada.</p>
    ${maisErradas.map(q => `<details class="item-revisao"><summary><b>${q.ano} · Questão ${q.numero}</b>
        <span>${q.acerto}% de acerto · ${q.respostas} respostas</span> ${q.resolucao ? '<svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg>' : ''}</summary>
      <div class="enunciado">${formatarEnunciado(q.contexto || '')}</div>
      <ol class="alts-revisao">${(typeof q.alternativas === 'string' ? JSON.parse(q.alternativas) : q.alternativas).map((a, i) =>
        `<li class="${i === q.correta ? 'certa' : ''}"><b>${LETRAS[i]}</b> ${formatarEnunciado(a)}</li>`).join('')}</ol>
      <button class="acao pequena" onclick="editarResolucao(${q.id}, maisErradas.find(x => x.id === ${q.id}).resolucao || '')">
        ${q.resolucao ? '<svg class="ic" aria-hidden="true"><use href="#i-caneta"></use></svg> Editar resolução' : '<svg class="ic" aria-hidden="true"><use href="#i-caneta"></use></svg> Escrever resolução'}</button></details>`).join('')}`
    : '<p class="pista">Ainda não há questões com 10 ou mais respostas.</p>'}`;
}

let revisao = [];
async function desenharRevisao() {
  const alvo = document.getElementById('admin-revisao');
  try { revisao = (await api('/api/admin/revisao')).questoes; } catch (e) { alvo.innerHTML = ''; return; }
  if (!revisao.length) { alvo.innerHTML = ''; return; }
  alvo.innerHTML = `<div class="rotulo-modal">Questões em revisão (${revisao.length})</div>
    <p class="pista">Abra o caderno na página indicada e compare texto, figuras, alternativas e gabarito.
      Se estiver igual, toque em "Está certa": a questão passa a cair no treino e no simulado.</p>
    ${revisao.map(q => `<details class="item-revisao" id="rev-${q.id}"><summary><b>${q.ano} · Questão ${q.numero}${q.lingua ? ` (${q.lingua === 'ingles' ? 'inglês' : 'espanhol'})` : ''}</b>
      ${q.caderno ? `<a href="${escapar(q.caderno)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">caderno, página ${q.pagina}</a>` : ''}</summary>
      <div class="rotulo-revisao">No caderno do INEP:</div>
      <img class="original-revisao" src="${escapar(q.original)}" alt="Questão no caderno original" loading="lazy">
      <div class="rotulo-revisao">Como fica no site:</div>
      <div class="enunciado">${formatarEnunciado(q.contexto)}</div>
      <ol class="alts-revisao">${(typeof q.alternativas === 'string' ? JSON.parse(q.alternativas) : q.alternativas).map((a, i) =>
        `<li class="${i === q.correta ? 'certa' : ''}"><b>${LETRAS[i]}</b> ${formatarEnunciado(a)}</li>`).join('')}</ol>
      <button class="acao pequena" onclick="liberarQuestao(${q.id})">Está certa: liberar</button></details>`).join('')}`;
}

async function liberarQuestao(id) {
  try { avisoSim((await postar(`/api/admin/revisao/${id}/liberar`)).message); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  document.getElementById('rev-' + id)?.remove();
  revisao = revisao.filter(q => q.id !== id);
  const rotulo = document.querySelector('#admin-revisao .rotulo-modal');
  if (rotulo) rotulo.textContent = `Questões em revisão (${revisao.length})`;
}

async function desenharFeedbackAdmin() {
  const alvo = document.getElementById('admin-feedback');
  if (!alvo) return;
  let d;
  try { d = await api('/api/admin/feedback'); } catch (e) { alvo.innerHTML = ''; return; }
  const icone = { ideia: '<svg class="ic" aria-hidden="true"><use href="#i-lampada"></use></svg>', problema: '<svg class="ic" aria-hidden="true"><use href="#i-inseto"></use></svg>', elogio: '<svg class="ic" aria-hidden="true"><use href="#i-coracao"></use></svg>', outro: '<svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg>' };
  alvo.innerHTML = `<div class="rotulo-modal">Feedback ${d.feedback.length ? `(${d.feedback.length} para ler)` : ''}</div>
    ${d.feedback.length ? d.feedback.map(f => `<div class="linha-aviso" id="fb-${f.id}"><span>
        <b>${icone[f.tipo] || '<svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg>'} ${escapar(f.texto)}</b>
        <small>${f.username ? '@' + escapar(f.username) : 'sem conta'}${f.tela ? ` · em ${escapar(f.tela)}` : ''} · ${tempoAtras(f.created_at)}</small></span>
        <button class="acao discreta pequena" onclick="marcarFeedbackLido(${f.id})">Lido</button></div>`).join('')
      : '<p class="pista">Nenhum feedback novo.</p>'}`;
}

async function marcarFeedbackLido(id) {
  try { await postar(`/api/admin/feedback/${id}/lido`); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  desenharFeedbackAdmin();
}

async function desenharErrosAdmin() {
  const alvo = document.getElementById('admin-erros');
  let d;
  try { d = await api('/api/admin/erros'); } catch (e) { alvo.innerHTML = ''; return; }
  const recentes = d.erros.filter(e => Date.now() - new Date(e.ultima_vez) < 7 * 86400000);
  alvo.innerHTML = `<div class="rotulo-modal">Erros do site ${recentes.length ? `(${recentes.length} na semana)` : ''}</div>
    ${d.erros.length ? `${d.erros.map(e => `<div class="linha-aviso erro-admin"><span>
        <b>${e.origem === 'site' ? '<svg class="ic" aria-hidden="true"><use href="#i-tela"></use></svg>' : '<svg class="ic" aria-hidden="true"><use href="#i-engrenagem"></use></svg>'} ${escapar(e.mensagem)}</b>
        <small>${e.onde ? `${escapar(e.onde)} · ` : ''}${plural(e.vezes, 'vez', 'vezes')} · última ${tempoAtras(e.ultima_vez)}</small></span></div>`).join('')}
      <p class="pista"><svg class="ic" aria-hidden="true"><use href="#i-engrenagem"></use></svg> = servidor, <svg class="ic" aria-hidden="true"><use href="#i-tela"></use></svg> = navegador de quem usa. Depois de corrigir, limpe a lista: se o erro voltar, vocês são avisados de novo.</p>
      <button class="acao discreta pequena" onclick="limparErrosAdmin()">Marcar todos como resolvidos</button>`
      : '<p class="pista">Nenhum erro registrado. Se aparecer um novo, vocês recebem e-mail e aviso no celular.</p>'}`;
}

async function limparErrosAdmin() {
  if (!await confirmar('Tirar todos os erros da lista? Os que voltarem a acontecer aparecem de novo.', { sim: 'Limpar' })) return;
  try { await api('/api/admin/erros', { method: 'DELETE' }); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  desenharErrosAdmin();
}

function blocoComunidade(c, pct) {
  if (!c) return '';
  if (!c.novos) return `<div class="rotulo-modal">Comunidade na 1ª semana</div><p class="pista">Ainda não há contas novas nos últimos 30 dias.</p>`;
  const linha = (nome, n) => `<div class="barra-admin"><span>${nome}</span>
    <div class="trilho"><i style="width:${pct(n, c.novos)}%"></i></div><b>${pct(n, c.novos)}%</b><small>${n} de ${c.novos}</small></div>`;
  const volta = (nome, v, t) => `<div class="barra-admin"><span>${nome}</span>
    <div class="trilho"><i style="width:${pct(v, t)}%"></i></div><b>${t ? pct(v, t) + '%' : '–'}</b><small>${v} de ${t}</small></div>`;
  const pouco = c.laco_7 + c.sem_laco_7 < 20;
  return `<div class="rotulo-modal">Comunidade na 1ª semana (contas novas em 30 dias: ${c.novos})</div>
    ${linha('<b>Criaram algum laço</b>', c.com_laco)}
    ${linha('Seguiram alguém', c.seguiu)}
    ${linha('Entraram num grupo', c.grupo)}
    ${linha('Deram ou receberam boas-vindas', c.boas_vindas)}
    ${linha('Formaram dupla', c.dupla)}
    ${linha('Mandaram mensagem ou comentaram', c.conversou)}
    <p class="pista">Conta o que a pessoa fez nos 7 primeiros dias depois de criar a conta.</p>
    <div class="rotulo-modal">Quem cria laço volta mais?</div>
    ${volta('Com laço', c.laco_voltou, c.laco_7)}
    ${volta('Sem laço', c.sem_laco_voltou, c.sem_laco_7)}
    <p class="pista">Voltou = respondeu ao menos uma questão num dos 7 dias seguintes ao cadastro (só contas que já tiveram os 7 dias).
      ${pouco ? '<b>Ainda é pouca gente para concluir:</b> esperem umas 20 contas com mais de 7 dias.' : 'Se a barra "Com laço" for bem maior, a comunidade está segurando as pessoas.'}</p>`;
}

function blocoPessoas(dias, dataCurta) {
  if (!dias || !dias.length) return '';
  const maior = Math.max(1, ...dias.map(x => x.pessoas));
  const total = dias.reduce((s, x) => s + x.pessoas, 0), sem = dias.reduce((s, x) => s + x.sem_conta, 0);
  return `<div class="rotulo-modal">Pessoas que usaram o site por dia (14 dias)</div>
    <div class="grafico-dias" role="img" aria-label="Pessoas que usaram o site por dia">${dias.map(x =>
      `<span title="${dataCurta(x.dia)}: ${plural(x.pessoas, 'pessoa', 'pessoas')} (${x.sem_conta} sem conta)"><i style="height:${x.pessoas ? Math.max(4, x.pessoas / maior * 100) : 0}%"></i></span>`).join('')}</div>
    <div class="eixo-dias"><small>${dataCurta(dias[0].dia)}</small><small>${plural(sem, 'visita sem conta', 'visitas sem conta')} no período</small><small>hoje</small></div>
    <details class="tabela-admin"><summary>Ver em tabela</summary>${dias.slice().reverse().map(x =>
      `<div><span>${dataCurta(x.dia)}</span><b>${x.pessoas}</b><small>${x.sem_conta} sem conta</small></div>`).join('')}</details>
    <p class="pista">Conta quem abriu alguma parte do site (uma vez por dia em cada aparelho), com ou sem conta.
      Se esse número sobe nos dias de vídeo e os cadastros não, o problema está em pedir a conta, não nos vídeos.
      ${total ? '' : 'Nenhuma visita registrada nesses 14 dias.'}</p>`;
}

function blocoFunil(f, pct) {
  if (!f) return '';
  const tot = f.origens.reduce((a, o) => ({ c: a.c + o.chegaram, t: a.t + o.comecaram }), { c: 0, t: 0 });
  return `<div class="rotulo-modal">Funil: abriram o site → fizeram questões → criaram conta (7 dias)</div>
    ${tot.c ? `<div class="barra-admin"><span><b>Total</b></span><div class="trilho"><i style="width:${pct(tot.t, tot.c)}%"></i></div>
      <b>${tot.c}</b><small>${tot.t} fizeram questões (${pct(tot.t, tot.c)}%) · ${f.contas} contas novas</small></div>` : ''}
    ${f.origens.map(o => `<div class="barra-admin"><span>${escapar(o.nome)}</span>
      <div class="trilho"><i style="width:${pct(o.comecaram, o.chegaram)}%"></i></div>
      <b>${o.chegaram}</b><small>${o.comecaram} fizeram questões${o.contas ? ` · ${o.contas} contas` : ''}</small></div>`).join('')
      || '<p class="pista">Ainda sem dados: a contagem de chegadas começou em 01/12.</p>'}
    <p class="pista">"Abriram" conta cada aparelho uma vez por dia, mesmo quem fecha na primeira tela. Se muita gente abre
      e pouca faz questões, o problema está na primeira tela; se pouca gente abre, está no caminho do vídeo até o site.</p>`;
}

function blocoUso(uso, pct) {
  if (!uso) return '';
  const maior = Math.max(1, ...uso.map(u => u.pessoas_7));
  const nada = !uso.some(u => u.pessoas_7);
  return `<div class="rotulo-modal">Quem usa cada parte (últimos 7 dias)</div>
    ${nada ? '<p class="pista">Ainda sem dados: a contagem começou em 16/11.</p>' : uso.map(u => `<div class="barra-admin"><span>${escapar(u.nome)}</span>
      <div class="trilho"><i style="width:${pct(u.pessoas_7, maior)}%"></i></div>
      <b>${u.pessoas_7}</b><small>${u.contas_7} com conta · ${u.hoje} hoje</small></div>`).join('')}
    <p class="pista">Pessoas diferentes que abriram cada parte, contando uma vez por dia. Treinar conta quem fez questões
      (não quem só viu a tela). Quem entrou sem conta e depois criou uma pode aparecer duas vezes.</p>`;
}

async function desenharCrescimento() {
  const alvo = document.getElementById('admin-crescimento');
  let d;
  try { d = await api('/api/admin/crescimento'); } catch (e) {
    alvo.innerHTML = `<div class="rotulo-modal">Crescimento</div><p class="pista">Não consegui carregar os números (${escapar(e.daApi || SEM_SERVIDOR)}). Tente de novo daqui a pouco.</p>`;
    return;
  }
  const dataCurta = iso => { const [, m, dia] = String(iso).slice(0, 10).split('-'); return `${dia}/${m}`; };
  const pct = (a, b) => (b ? Math.round(a / b * 100) : 0);
  const maior = Math.max(1, ...d.por_dia.map(x => x.cadastros));
  const total30 = d.por_dia.reduce((s, x) => s + x.cadastros, 0);
  const totalMes = d.origens.reduce((s, o) => s + o.mes, 0);
  const coorte = d.semanas.reduce((s, x) => ({ c: s.c + x.cadastros, v: s.v + x.voltaram }), { c: 0, v: 0 });
  alvo.innerHTML = `${blocoMetas(d.metas, dataCurta)}
    <div class="rotulo-modal">Cadastros por dia (últimos 30 dias: ${total30})</div>
    <div class="grafico-dias" role="img" aria-label="Cadastros por dia nos últimos 30 dias">${d.por_dia.map(x =>
      `<span title="${dataCurta(x.dia)}: ${plural(x.cadastros, 'cadastro', 'cadastros')}"><i style="height:${x.cadastros ? Math.max(4, x.cadastros / maior * 100) : 0}%"></i></span>`).join('')}</div>
    <div class="eixo-dias"><small>${dataCurta(d.por_dia[0].dia)}</small><small>maior dia: ${maior === 1 && !total30 ? 0 : maior}</small><small>hoje</small></div>
    <details class="tabela-admin"><summary>Ver em tabela</summary>${d.por_dia.slice().reverse().map(x =>
      `<div><span>${dataCurta(x.dia)}</span><b>${x.cadastros}</b></div>`).join('')}</details>

    <div class="rotulo-modal">Voltaram em 7 dias ${coorte.c ? `(${pct(coorte.v, coorte.c)}% no total)` : ''}</div>
    ${d.semanas.length ? d.semanas.map(s => `<div class="barra-admin"><span>Semana de ${dataCurta(s.semana)}</span>
      <div class="trilho"><i style="width:${pct(s.voltaram, s.cadastros)}%"></i></div>
      <b>${pct(s.voltaram, s.cadastros)}%</b><small>${s.voltaram} de ${s.cadastros}</small></div>`).join('')
      : '<p class="pista">Ainda não há contas com mais de 7 dias.</p>'}
    <p class="pista">Conta quem criou a conta naquela semana e respondeu ao menos uma questão (treino, simulado ou Arena)
      em algum dos 7 dias seguintes. Acima de 30% é bom sinal.</p>

    ${blocoFunil(d.funil, pct)}

    ${blocoPessoas(d.pessoas, dataCurta)}

    ${blocoUso(d.uso, pct)}

    ${blocoComunidade(d.comunidade, pct)}

    <div class="rotulo-modal">De onde vieram (últimos 30 dias: ${totalMes})</div>
    ${d.origens.filter(o => o.total).map(o => `<div class="barra-admin"><span>${escapar(o.nome)}</span>
      <div class="trilho"><i style="width:${pct(o.mes, totalMes)}%"></i></div>
      <b>${o.mes}</b><small>${o.total} no total</small></div>`).join('')}
    <p class="pista">${plural(d.convites.mes, 'conta nova veio', 'contas novas vieram')} por convite de amigo neste mês
      (${plural(d.convites.quem_convidou, 'pessoa já trouxe', 'pessoas já trouxeram')} alguém).
      Para saber o que funciona, use links com <b>?origem=tiktok</b>, <b>?origem=instagram</b>, <b>?origem=tiktok2</b> (2ª conta),
      <b>?origem=tiktok-pago</b> (anúncio) ou <b>?origem=escola</b> (colégio parceiro). O cartão da nota já leva <b>?origem=story</b>.</p>`;
}

function blocoMetas(m, dataCurta) {
  if (!m) return '';
  const nf = n => Number(n).toLocaleString('pt-BR');
  const emDia = m.contas >= m.previstas_hoje;
  const fechadas = m.semanas.slice(0, -1), atual = m.semanas[m.semanas.length - 1];
  const linha = (s, corrente) => `<div class="barra-admin"><span>${corrente ? 'Esta semana' : `Semana de ${dataCurta(s.semana)}`}</span>
      <div class="trilho"><i style="width:${Math.min(100, Math.round(s.cadastros / s.meta * 100))}%"></i></div>
      <b>${s.cadastros}</b><small>meta ${s.meta} · ${s.ativos} ativas</small></div>`;
  const ok = v => (v ? '<svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg>' : '—');
  const p = m.pro;
  return `<div class="rotulo-modal">Metas: 5.000 contas até 31/08/2027</div>
    <div class="barra-admin"><span>Contas hoje</span>
      <div class="trilho"><i style="width:${Math.min(100, Math.round(m.contas / m.meta_final * 100))}%"></i></div>
      <b>${nf(m.contas)}</b><small>${emDia ? '<svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg> em dia' : '<svg class="ic" aria-hidden="true"><use href="#i-alerta"></use></svg> atrás'}: o plano previa ${nf(m.previstas_hoje)} hoje</small></div>
    ${fechadas.map(s => linha(s, false)).join('')}${linha(atual, true)}
    <p class="pista">Barra = contas novas da semana contra a meta do período (60 em dezembro, 180 de janeiro a março,
      100 de abril a julho, 140 em agosto). "Ativas" = contas que responderam ao menos uma questão na semana.
      Pontos de controle: 300 em 31/12, 2.650 em 31/03, 4.350 em 31/07.</p>
    <div class="rotulo-modal">Condições do PRO</div>
    <p class="pista" style="margin-top:0">
      ${ok(p.lista_espera.liberada)} Lista de espera: 100 contas ativas por 2 semanas seguidas (agora: ${p.lista_espera.semanas_com_100})<br>
      ${ok(p.lancar.ativos_ok)} Lançar: 200 contas ativas por 3 semanas seguidas (agora: ${p.lancar.semanas_com_200})<br>
      ${ok(p.lancar.contas_ok)} Lançar: 1.000 contas (agora: ${nf(m.contas)})<br>
      ⬜ Lançar: 100 pessoas na lista de espera (a lista ainda não existe)</p>`;
}

async function desenharMensagensDenunciadas() {
  const alvo = document.getElementById('admin-mensagens');
  let d;
  try { d = await api('/api/admin/mensagens-denunciadas'); } catch (e) { return; }
  if (!d.mensagens.length) { alvo.innerHTML = ''; return; }
  alvo.innerHTML = `<div class="rotulo-modal">Mensagens denunciadas</div>${d.mensagens.map(m => `<div class="linha-aviso"><span>
      <b>${escapar(m.de)}</b> → ${escapar(m.para)}: “${escapar(m.texto)}” <small>${tempoAtras(m.created_at)}</small></span>
      <span><button class="acao discreta pequena" onclick="abrirPerfil(${m.de_id})">Perfil</button>
      <button class="acao discreta pequena" onclick="apagarMensagemAdmin(${m.id})">Apagar</button></span></div>`).join('')}`;
}

async function apagarMensagemAdmin(id) {
  try { await api(`/api/admin/mensagens/${id}`, { method: 'DELETE' }); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  desenharMensagensDenunciadas();
}

const NOME_AREA_ADMIN = { linguagens: 'Linguagens', 'ciencias-humanas': 'Humanas', 'ciencias-natureza': 'Natureza', matematica: 'Matemática' };
let questaoNova = null;

async function desenharFaltando() {
  const alvo = document.getElementById('lista-faltando');
  if (!alvo) return;
  let faltam;
  try { ({ faltam } = await api('/api/admin/faltando')); } catch (e) { alvo.innerHTML = `<p class="pista">${escapar(e.daApi || SEM_SERVIDOR)}</p>`; return; }
  if (!faltam.length) { alvo.innerHTML = '<p class="pista">Nenhuma! Todas as provas estão completas.</p>'; return; }
  faltam.sort((a, b) => (a.lingua === 'espanhol') - (b.lingua === 'espanhol') || b.ano - a.ano || a.numero - b.numero);
  alvo.innerHTML = `<p class="pista" style="margin-top:0">${faltam.length} no total.
      Pegue o caderno e o gabarito no <a href="${PROVAS_DO_INEP}" target="_blank" rel="noopener">site do INEP</a>
      (caderno azul do dia certo: a numeração é a mesma).</p>
    <div class="provas-admin">${faltam.map(f => `<div class="incompleto">
      <b>${f.ano}</b><small>Questão ${f.numero}${f.lingua ? ` (${f.lingua === 'ingles' ? 'inglês' : 'espanhol'})` : ''} · ${NOME_AREA_ADMIN[f.area]} · Dia ${f.numero <= 90 ? 1 : 2} da prova original</small>
      <button class="acao discreta pequena" onclick='abrirNovaQuestao(${JSON.stringify(f)})'>Adicionar</button></div>`).join('')}</div>`;
}

function abrirNovaQuestao(f) {
  questaoNova = { ...f, contexto: '', alternativas: ['', '', '', '', ''], correta: null };
  desenharNovaQuestao();
  abrirModal('modal-questao');
}

function desenharNovaQuestao() {
  const q = questaoNova;
  document.getElementById('titulo-questao-nova').textContent = `ENEM ${q.ano} · Questão ${q.numero}${q.lingua ? ` (${q.lingua === 'ingles' ? 'inglês' : 'espanhol'})` : ''}`;
  document.getElementById('form-questao').innerHTML = `
    <p class="pista" style="margin-top:0">${NOME_AREA_ADMIN[q.area]}. Copie do caderno oficial do INEP o texto e as alternativas como estão na prova.
      Figuras, gráficos e tabelas viram imagem: tire um print só da figura e envie.</p>
    <div class="rotulo-modal">Texto da questão</div>
    <textarea class="caixa-texto" id="contexto-nova" style="min-height:180px" placeholder="Texto de apoio, enunciado e o comando da questão…"
      oninput="questaoNova.contexto = this.value; previaNovaQuestao()">${escapar(q.contexto)}</textarea>
    <label class="acao discreta pequena botao-imagem"><svg class="ic" aria-hidden="true"><use href="#i-imagem"></use></svg> Pôr imagem no texto<input type="file" accept="image/*" hidden onchange="imagemNaQuestao(this, 'contexto')"></label>
    <div class="rotulo-modal">Alternativas <span class="pista" style="text-transform:none;letter-spacing:0;margin:0 0 0 6px">marque a correta (gabarito oficial)</span></div>
    ${q.alternativas.map((a, i) => `<div class="alternativa-nova">
      <input type="radio" name="correta-nova" aria-label="Alternativa ${LETRAS[i]} é a correta" ${q.correta === i ? 'checked' : ''} onchange="questaoNova.correta = ${i}; previaNovaQuestao()">
      <b>${LETRAS[i]}</b>
      <input class="entrada-modal" value="${escapar(a)}" placeholder="Texto da alternativa ${LETRAS[i]}" oninput="questaoNova.alternativas[${i}] = this.value; previaNovaQuestao()">
      <label class="acao discreta pequena botao-imagem" title="A alternativa é uma imagem"><svg class="ic" aria-hidden="true"><use href="#i-imagem"></use></svg><input type="file" accept="image/*" hidden onchange="imagemNaQuestao(this, ${i})"></label>
    </div>`).join('')}
    <div class="rotulo-modal">Como vai aparecer</div>
    <div class="painel previa-questao" id="previa-nova"></div>
    <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:14px">
      <button type="button" class="acao discreta" style="margin:0" onclick="fecharModal('modal-questao')">Cancelar</button>
      <button class="acao" style="margin:0" id="salvar-nova">Salvar questão</button>
    </div>`;
  previaNovaQuestao();
}

function previaNovaQuestao() {
  const q = questaoNova;
  document.getElementById('previa-nova').innerHTML = `<div class="enunciado">${formatarEnunciado(q.contexto) || '<span class="pista">O texto aparece aqui.</span>'}</div>
    ${q.alternativas.map((a, i) => `<div class="alt${q.correta === i ? ' gabarito' : ''}"><span class="letra">${LETRAS[i]}</span><span>${formatarEnunciado(a)}</span></div>`).join('')}`;
}

async function imagemNaQuestao(input, onde) {
  const arquivo = input.files[0];
  input.value = '';
  if (!arquivo) return;
  try {
    const original = await new Promise((ok, falha) => { const l = new FileReader(); l.onload = () => ok(l.result); l.onerror = falha; l.readAsDataURL(arquivo); });
    const img = await testarImagem(original);
    let dados = null;
    for (const [maximo, qualidade] of [[1400, .88], [1100, .8], [900, .72], [700, .65]]) {
      const escala = Math.min(1, maximo / Math.max(img.naturalWidth, img.naturalHeight));
      const tela = document.createElement('canvas');
      tela.width = Math.round(img.naturalWidth * escala); tela.height = Math.round(img.naturalHeight * escala);
      const ctx = tela.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, tela.width, tela.height);
      ctx.drawImage(img, 0, 0, tela.width, tela.height);
      dados = tela.toDataURL('image/jpeg', qualidade);
      if ((dados.length - 23) * 3 / 4 < 440 * 1024) break;
      dados = null;
    }
    if (!dados) throw new Error('Imagem grande demais. Recorte só a figura.');
    const { caminho } = await postar('/api/admin/questoes-imagens', { imagem: dados });
    const marcacao = `![](${API_URL}${caminho})`;
    if (onde === 'contexto') questaoNova.contexto = (questaoNova.contexto ? questaoNova.contexto + '\n\n' : '') + marcacao;
    else questaoNova.alternativas[onde] = marcacao;
    desenharNovaQuestao();
  } catch (e) { avisoSim(e.daApi || e.message || SEM_SERVIDOR); }
}

async function salvarNovaQuestao(evento) {
  evento.preventDefault();
  const q = questaoNova;
  const botao = document.getElementById('salvar-nova');
  botao.disabled = true;
  try {
    const d = await postar('/api/admin/questoes', { ano: q.ano, numero: q.numero, lingua: q.lingua, contexto: q.contexto, alternativas: q.alternativas, correta: q.correta });
    fecharModal('modal-questao');
    avisoSim(`${d.titulo} salva! ENEM ${q.ano} agora tem Dia 1 com ${d.dia1} e Dia 2 com ${d.dia2}.`);
    desenharPainelAdmin();
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
    botao.disabled = false;
  }
}

async function buscarAno(ano, botao) {
  botao.disabled = true;
  botao.textContent = 'Buscando… (pode levar 1 min)';
  try {
    const d = await postar(`/api/admin/carregar-ano/${ano}`);
    avisoSim(`ENEM ${ano}: ${d.inseridas} ${d.inseridas === 1 ? 'questão nova' : 'questões novas'}, ${d.atualizadas} corrigidas. `
      + `Agora: Dia 1 com ${d.dia1}, Dia 2 com ${d.dia2}.`
      + (d.faltam_na_fonte.length ? ` A fonte não tem ${d.faltam_na_fonte.length === 1 ? 'a questão' : 'as questões'} ${d.faltam_na_fonte.join(', ')}.` : ''));
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
  desenharPainelAdmin();
}
