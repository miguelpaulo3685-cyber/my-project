let desafio = null;
let andamentoDesafio = null;
let rankingDesafio = 'geral';
let relogioDesafio = null;
const chaveDesafio = semana => `mm_desafio_${semana}`;

async function buscarDesafio() {
  const r = await fetch(`${API_URL}/api/desafio`, { headers: cabecalhoAuth() });
  const dados = await r.json();
  if (!r.ok) throw { daApi: dados.error };
  desafio = dados;
  return dados;
}

const diasAte = data => Math.max(0, Math.ceil((new Date(data) - Date.now()) / 86400000));

async function desenharCartaoDesafio() {
  const alvo = document.getElementById('cartao-desafio');
  if (!alvo) return;
  try { await buscarDesafio(); } catch (e) { alvo.innerHTML = ''; return; }
  const d = desafio;
  const faltam = diasAte(d.termina_em);
  const prazo = faltam <= 1 ? 'termina hoje' : `termina em ${faltam} dias`;
  const acao = !usuarioLogado ? "abrirConta('criar')" : 'abrirDesafio()';
  const detalhe = d.meu ? `Você fez ${d.meu.acertos}/${d.questoes.length}. Veja o ranking.`
    : `${d.questoes.length} questões · ${prazo} · ${d.participantes ? plural(d.participantes, 'participante', 'participantes') : 'seja o primeiro!'}`;
  alvo.innerHTML = `<button class="atalho-inicio" onclick="${acao}"><span class="icone"><svg class="ic" aria-hidden="true"><use href="#i-trofeu"></use></svg></span>
    <span><b>Desafio da semana${!d.meu && usuarioLogado && carregarAndamentoDesafio() ? ' · continuar' : ''}</b><small>${escapar(detalhe)}</small></span></button>`;
}

async function desenharAtalhoArena() {
  const alvo = document.getElementById('atalho-arena');
  if (!alvo) return;
  if (!alvo) return;
  let detalhe = '', titulo = '';
  if (usuarioLogado) {
    try {
      const [eu, ag] = await Promise.all([api('/api/arena/eu'), api('/api/arena/agenda')]);
      const hora = new Date(ag.comeca_em).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
      if (ag.aberta) { titulo = 'Arena da noite: aberta!'; detalhe = `${plural(ag.jogadores, 'pessoa esperando', 'pessoas esperando')}. Começa às ${hora}.`; }
      else if (eu.revanche) { titulo = 'Arena · revanche'; detalhe = `${plural(eu.revanche, 'questão que você errou voltou', 'questões que você errou voltaram')}. Agora você sabe?`; }
    } catch (e) {  }
  }
  if (!titulo && matchMedia('(max-width: 700px)').matches) { titulo = 'Arena'; detalhe = 'Partidas rápidas de questões contra amigos e a comunidade.'; }
  if (!titulo) { alvo.innerHTML = ''; return; }
  alvo.innerHTML = `<button class="atalho-inicio" onclick="abrirArena()"><span class="icone">⚡</span>
    <span><b>${escapar(titulo)}</b><small>${escapar(detalhe)}</small></span></button>`;
}

function carregarAndamentoDesafio() {
  try { andamentoDesafio = JSON.parse(localStorage.getItem(chaveDesafio(desafio.semana))); } catch (e) { andamentoDesafio = null; }
  return andamentoDesafio;
}
function salvarAndamentoDesafio() {
  try { localStorage.setItem(chaveDesafio(desafio.semana), JSON.stringify(andamentoDesafio)); } catch (e) {}
}

async function abrirDesafio(filtro) {
  if (filtro) rankingDesafio = filtro;
  irPara('desafio');
  const alvo = document.getElementById('conteudo-desafio');
  alvo.innerHTML = '<div class="vazio">Carregando o desafio…</div>';
  try { await buscarDesafio(); } catch (e) { alvo.innerHTML = `<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return; }
  if (desafio.meu || !usuarioLogado || filtro) return desenharResultadoDesafio();
  if (!carregarAndamentoDesafio()) andamentoDesafio = { atual: 0, respostas: {}, inicio: Date.now() };
  salvarAndamentoDesafio();
  desenharQuestaoDesafio();
  pararRelogioDesafio();
  relogioDesafio = setInterval(() => {
    const el = document.getElementById('tempo-desafio');
    if (el) el.textContent = formatarTempo(Date.now() - andamentoDesafio.inicio).replace(/^0:/, '');
  }, 1000);
}
function pararRelogioDesafio() { clearInterval(relogioDesafio); relogioDesafio = null; }

function desenharQuestaoDesafio() {
  const total = desafio.questoes.length;
  const i = andamentoDesafio.atual;
  const q = desafio.questoes[i];
  const alternativas = typeof q.alternativas === 'string' ? JSON.parse(q.alternativas) : (q.alternativas || []);
  const minha = andamentoDesafio.respostas[q.id];
  const respondidas = Object.keys(andamentoDesafio.respostas).length;
  document.getElementById('conteudo-desafio').innerHTML = `
    <div class="barra-prova">
      <span class="qual"><svg class="ic" aria-hidden="true"><use href="#i-trofeu"></use></svg> Desafio da semana</span>
      <span class="relogio-prova" id="tempo-desafio">${formatarTempo(Date.now() - andamentoDesafio.inicio).replace(/^0:/, '')}</span>
      <span class="contagem-prova">${respondidas}/${total}</span>
      <button class="acao" onclick="entregarDesafio()">Entregar</button>
    </div>
    <div class="painel">
      <div class="cabeca-prova"><b>Questão ${i + 1} <small>de ${total}</small></b>
        <small>${escapar(nomeDaArea(AREA_DA_DISCIPLINA[q.disciplina] || ''))} · ENEM ${escapar(q.ano)}</small></div>
      ${barraGrifo(q.id)}
      <div class="enunciado" data-q="${q.id}">${enunciadoComGrifos(q)}</div>
      <div id="alts-desafio">${alternativas.map((t, k) => `<button class="alt${k === minha ? ' escolhida' : classeRiscada(q.id, k)}" data-q="${q.id}" data-i="${k}" onclick="escolherDesafio(${k})" aria-pressed="${k === minha}">
        <span class="letra">${LETRAS[k]}</span><span>${formatarEnunciado(t)}</span></button>`).join('')}</div>
      <div class="rodape-prova">
        <button class="acao discreta" onclick="irQuestaoDesafio(${i - 1})" ${i === 0 ? 'disabled' : ''}>← Anterior</button>
        <span class="marcar"></span>
        ${i === total - 1 ? '<button class="acao" onclick="entregarDesafio()">Entregar</button>' : `<button class="acao" onclick="irQuestaoDesafio(${i + 1})">Próxima →</button>`}
      </div>
      <p class="dica-teclado">Uma tentativa por semana: o gabarito e a discussão aparecem quando você entregar.</p>
    </div>`;
}

function escolherDesafio(k) {
  const q = desafio.questoes[andamentoDesafio.atual];
  if (andamentoDesafio.respostas[q.id] === k) delete andamentoDesafio.respostas[q.id];
  else andamentoDesafio.respostas[q.id] = k;
  salvarAndamentoDesafio();
  desenharQuestaoDesafio();
}

function irQuestaoDesafio(i) {
  if (i < 0 || i >= desafio.questoes.length) return;
  andamentoDesafio.atual = i;
  salvarAndamentoDesafio();
  desenharQuestaoDesafio();
  window.scrollTo(0, 0);
}

async function entregarDesafio() {
  const brancas = desafio.questoes.length - Object.keys(andamentoDesafio.respostas).length;
  if (!await confirmar(brancas
    ? `Entregar o desafio? ${brancas} ${brancas === 1 ? 'questão está' : 'questões estão'} sem resposta. Você só tem uma tentativa nesta semana.`
    : 'Entregar o desafio? Você só tem uma tentativa nesta semana.', { sim: 'Entregar' })) return;
  pararRelogioDesafio();
  try {
    const r = await fetch(`${API_URL}/api/desafio`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
      body: JSON.stringify({ respostas: andamentoDesafio.respostas, segundos: Math.round((Date.now() - andamentoDesafio.inicio) / 1000) })
    });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    try { localStorage.removeItem(chaveDesafio(desafio.semana)); } catch (e) {}
    avisoSim(`${dados.acertos} de ${dados.total}! Veja sua posição no ranking.`);
    abrirDesafio();
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
    abrirDesafio();
  }
}

async function desenharResultadoDesafio() {
  const d = desafio;
  const meu = d.meu;
  if (meu) await buscarContagemDiscussao(d.questoes.map(q => q.id));
  if (usuarioLogado && !meusGrupos.length) await carregarGrupos();
  const abas = [['geral', 'Geral'], ...(usuarioLogado ? [['seguindo', 'Quem eu sigo']] : []),
    ...meusGrupos.map(g => [`grupo:${g.id}`, g.nome])];
  document.getElementById('conteudo-desafio').innerHTML = `
    <div class="cabecalho-secao">
      <h1><svg class="ic" aria-hidden="true"><use href="#i-trofeu"></use></svg> Desafio da semana</h1>
      <p>As mesmas 10 questões para todo mundo · ${d.participantes} ${d.participantes === 1 ? 'participante' : 'participantes'} · termina ${diasAte(d.termina_em) <= 1 ? 'hoje' : `em ${diasAte(d.termina_em)} dias`}</p>
    </div>
    ${meu ? `<div class="numeros-res" style="margin-bottom:18px">
        <div class="numero-res"><b>${meu.acertos}</b><span>acertos</span><small>de ${d.questoes.length}</small></div>
        <div class="numero-res"><b>${meu.nota || '—'}</b><span>nota TRI</span><small>${meu.nota ? 'estimada' : 'indisponível'}</small></div>
        <div class="numero-res"><b>${formatarTempo(meu.segundos * 1000).replace(/^0:/, '')}</b><span>tempo</span></div>
        <div class="numero-res"><b id="minha-posicao">…</b><span>posição</span><small id="total-ranking"></small></div>
      </div>` : !usuarioLogado ? `<div class="painel" style="margin-bottom:18px;text-align:center">Crie uma conta para participar e aparecer no ranking.
        <br><button class="acao" style="margin:14px auto 0" onclick="abrirConta('criar')">Criar conta</button></div>`
      : `<div class="painel" style="margin-bottom:18px;text-align:center">Você ainda não fez o desafio desta semana.
        <br><button class="acao" style="margin:14px auto 0" onclick="rankingDesafio = 'geral'; desafio.meu = null; abrirDesafio()">Participar agora</button></div>`}
    <div class="rotulo-galeria">Ranking</div>
    <div class="abas-feed" style="margin-bottom:12px">${abas.map(([id, nome]) => `<button data-filtro="${id}" aria-pressed="${id === rankingDesafio}" onclick="rankingDesafio = this.dataset.filtro; desenharRankingDesafio()">${escapar(nome)}</button>`).join('')}</div>
    <div id="lista-ranking"><div class="vazio">Carregando…</div></div>
    ${meu ? `<div class="rotulo-galeria" style="margin-top:28px">Correção</div>
      <div class="correcao-desafio">${d.questoes.map((q, i) => {
        const minha = meu.respostas[q.id];
        const certo = minha === q.correta;
        return `<div class="linha-correcao ${certo ? 'certo' : 'errado'}">
          <span class="num">${i + 1}</span>
          <span><b>${certo ? '✓ Acertou' : minha === undefined ? '— Em branco' : '✕ Errou'}</b>
            <small>${escapar(nomeDaArea(AREA_DA_DISCIPLINA[q.disciplina] || ''))} · ENEM ${escapar(q.ano)} · gabarito ${LETRAS[q.correta]}${minha !== undefined && !certo ? ` · você marcou ${LETRAS[minha]}` : ''}</small></span>
          ${botaoDiscussao(q.id)}
        </div>`;
      }).join('')}</div>` : ''}`;
  desenharRankingDesafio();
}

async function desenharRankingDesafio() {
  document.querySelectorAll('#conteudo-desafio .abas-feed button').forEach(b => b.setAttribute('aria-pressed', b.dataset.filtro === rankingDesafio));
  const lista = document.getElementById('lista-ranking');
  if (!lista) return;
  try {
    const r = await fetch(`${API_URL}/api/desafio/ranking?filtro=${encodeURIComponent(rankingDesafio)}`, { headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    const pos = document.getElementById('minha-posicao');
    if (pos) { pos.textContent = dados.minha ? `${dados.minha.posicao}º` : '—'; document.getElementById('total-ranking').textContent = `de ${dados.total}`; }
    const medalha = p => ({ 1: '🥇', 2: '🥈', 3: '🥉' }[p] || `${p}º`);
    lista.innerHTML = dados.ranking.length ? `<div class="ranking">${dados.ranking.map(l => `
      <div class="linha-ranking${l.eu ? ' eu' : ''}">
        <span class="pos">${medalha(l.posicao)}</span>
        <span class="bolha-autor">${l.foto ? `<img src="${escapar(urlImagem(l.foto))}" alt="">` : escapar((l.nome || '?').charAt(0).toUpperCase())}</span>
        ${usuarioLogado && l.id ? `<button class="autor-link nome" onclick="abrirPerfil(${Number(l.id)})">${escapar(l.nome)}${l.eu ? ' (você)' : ''}</button>`
          : `<b class="nome"${l.anonimo ? ' title="Esta pessoa preferiu não mostrar as notas"' : ''}>${escapar(l.nome)}</b>`}
        <span class="pontos"><b>${l.acertos}</b>/10${l.nota ? ` · ${l.nota}` : ''}</span>
        <small>${formatarTempo(l.segundos * 1000).replace(/^0:/, '')}</small>
      </div>`).join('')}</div>`
      : '<div class="vazio">Ninguém deste ranking fez o desafio ainda. Chame a galera!</div>';
  } catch (e) {
    lista.innerHTML = `<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  }
}

let rumo = null, rumoCursos = null, rankingRumo = 'curso', editandoRumo = false;
const PARTES_RUMO = { linguagens: ['Linguagens', 'linguagens'], 'ciencias-humanas': ['Humanas', 'humanas'],
  'ciencias-natureza': ['Natureza', 'natureza'], matematica: ['Matemática', 'matematica'], redacao: ['Redação', null] };
const ABAS_RANKING_RUMO = [['curso', 'Meu curso'], ['semana', 'Semana'], ['geral', 'Geral'], ['escola', 'Escola']];

async function buscarCursosRumo() {
  if (!rumoCursos) rumoCursos = await api('/api/rumo/cursos');
  return rumoCursos;
}
const nomeMetaRumo = m => `${m.curso_nome}${m.faculdade ? ` · ${m.faculdade}` : ''}`;
const textoFaltaRumo = r => r.passou ? `Você passaria hoje! ${Math.abs(r.falta)} pontos acima do corte`
  : `Faltam <b>${r.falta}</b> pontos`;

async function desenharCartaoRumo() {
  const alvo = document.getElementById('cartao-rumo');
  if (!alvo) return;
  if (!usuarioLogado) {
    alvo.innerHTML = `<button class="atalho-inicio rumo-atalho" onclick="abrirConta('criar')"><span class="icone"><svg class="ic" aria-hidden="true"><use href="#i-alvo"></use></svg></span>
      <span><b>Rumo ao curso</b><small>Escolha o curso dos sonhos e veja quantos pontos faltam para passar.</small></span></button>`;
    return;
  }
  try { rumo = await api('/api/rumo'); } catch (e) { alvo.innerHTML = ''; return; }
  if (!rumo.meta) {
    alvo.innerHTML = `<button class="atalho-inicio rumo-atalho" onclick="abrirRumo()"><span class="icone"><svg class="ic" aria-hidden="true"><use href="#i-alvo"></use></svg></span>
      <span><b>Rumo ao curso</b><small>Qual curso você quer? Escolha e dispute com quem quer o mesmo.</small></span></button>`;
    return;
  }
  const detalhe = rumo.valida ? `${rumo.passou ? 'Você passaria hoje!' : `Faltam ${rumo.falta} pontos`}${rumo.subida_semana > 0 ? ` · +${rumo.subida_semana} esta semana` : ''}`
    : `Faça mais ${plural(rumo.faltam_notas, 'área', 'áreas')} para liberar a sua nota`;
  alvo.innerHTML = `<button class="atalho-inicio rumo-atalho" onclick="abrirRumo()"><span class="icone">${rumo.passou ? '<svg class="ic" aria-hidden="true"><use href="#i-capelo"></use></svg>' : '<svg class="ic" aria-hidden="true"><use href="#i-alvo"></use></svg>'}</span>
    <span style="flex:1;min-width:0"><b>${escapar(nomeMetaRumo(rumo.meta))}</b><small>${detalhe}</small>
      ${rumo.valida ? `<span class="barra-rumo pequena"><i style="width:${rumo.pct}%"></i></span>` : ''}</span></button>`;
}

async function abrirRumo() {
  if (!usuarioLogado) return abrirConta('criar');
  irPara('rumo');
  const alvo = document.getElementById('tela-rumo');
  alvo.innerHTML = '<div class="vazio">Carregando o seu rumo…</div>';
  try { [rumo] = await Promise.all([api('/api/rumo'), buscarCursosRumo()]); }
  catch (e) { alvo.innerHTML = `<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return; }
  desenharRumo();
  if (rumo.novos && rumo.novos.length) {
    soltarConfete();
    const m = rumo.marcos.find(x => x.id === rumo.novos[rumo.novos.length - 1]);
    if (m) avisoSim(`Emblema novo: ${m.emoji} ${m.nome}!`);
  }
}

function desenharRumo() {
  const alvo = document.getElementById('tela-rumo');
  const cabecalho = `<div class="cabecalho-secao"><h1><svg class="ic" aria-hidden="true"><use href="#i-alvo"></use></svg> Rumo ao curso</h1>
    <p>Sua nota contra a nota de corte do curso que você quer. Cada treino, simulado e redação mexe na barra.</p></div>`;
  if (!rumo.meta || editandoRumo) {
    alvo.innerHTML = cabecalho + htmlEscolherRumo();
    const f = alvo.querySelector('.form-rumo');
    if (f && f.curso.value) preencherOfertasRumo(f);
    return;
  }
  const r = rumo;
  const partes = (r.partes_detalhe || []).map(p => {
    const [nome, areaFront] = PARTES_RUMO[p.parte] || [p.parte, null];
    const acao = areaFront ? `abrirMateria('${areaFront}')` : 'abrirRedacoes()';
    return `<button class="parte-rumo${p.nota !== null ? ' feita' : ''}" onclick="${acao}">
      <b>${p.nota !== null ? p.nota : '—'}</b><small>${nome}</small></button>`;
  }).join('');
  const marcos = r.marcos.map(m => `<span class="selo-conquista${m.tem ? '' : ' bloqueado'}"
      title="${escapar(m.nome)}${m.falta === null ? ' (liberar a nota)' : m.falta === 0 ? ' (passar do corte)' : ` (faltar ${m.falta} ou menos)`}">${m.emoji}</span>`).join('');
  alvo.innerHTML = `${cabecalho}
    <section class="painel rumo-principal">
      <div class="rumo-meta"><div><small>Meu curso</small><b>${escapar(nomeMetaRumo(r.meta))}</b>
        <small>Nota de corte: ${r.meta.nota_corte}${r.meta.corte_sugerido === r.meta.nota_corte ? ' (aproximada)' : ''}</small></div>
        <button class="acao discreta" onclick="editandoRumo = true; desenharRumo()">Trocar</button></div>
      ${r.valida ? `
        <div class="rumo-numeros"><div><b>${r.nota}</b><small>sua nota</small></div>
          <div class="${r.passou ? 'passou' : ''}"><b>${r.passou ? '<svg class="ic" aria-hidden="true"><use href="#i-capelo"></use></svg>' : r.falta}</b><small>${r.passou ? 'passaria hoje!' : 'pontos faltando'}</small></div>
          <div><b>${r.subida_semana > 0 ? '+' : ''}${r.subida_semana}</b><small>esta semana</small></div></div>
        <div class="barra-rumo"><i style="width:${r.pct}%"></i></div>
        <p class="pista" style="margin:6px 0 0">${textoFaltaRumo(r)} · ${r.pct}% do caminho</p>
        <button class="acao" style="margin-top:12px" onclick="compartilharRumo(this)"><svg class="ic" aria-hidden="true"><use href="#i-compartilhar"></use></svg> Postar nos stories</button>`
      : `<p style="margin:12px 0 0"><b>Falta pouco para liberar a sua nota.</b> Ela é a média das suas melhores notas
          nas 4 áreas e na redação, e precisa de pelo menos ${rumoCursos.minimo_de_notas} delas.
          Faça ${plural(r.faltam_notas, 'bloco de uma área nova', 'blocos de áreas novas')} (ou uma redação) para entrar na disputa.</p>`}
      <b style="display:block;margin-top:16px">Suas 5 notas</b>
      <div class="partes-rumo">${partes}</div>
      <p class="pista" style="margin:6px 0 0">Vale a melhor nota de cada área. Toque para treinar.</p>
      <b style="display:block;margin-top:16px">Marcos do caminho</b>
      <div class="selos" style="margin-top:6px">${marcos}</div>
      <p class="pista" style="margin:6px 0 0">Cada marco vira um emblema para usar ao lado do seu nome.</p>
    </section>
    <section class="painel">
      <div class="titulo-bloco"><b><svg class="ic" aria-hidden="true"><use href="#i-trofeu"></use></svg> Disputa</b></div>
      <p class="pista" style="margin:4px 0 10px">Quem mais subir até domingo ganha o <svg class="ic" aria-hidden="true"><use href="#i-trofeu"></use></svg>; 2º e 3º ganham o <svg class="ic" aria-hidden="true"><use href="#i-medalha"></use></svg>.
        ${r.semana.campeao ? 'Você já foi campeão da semana! ' : ''}</p>
      <div class="abas-feed" role="group" aria-label="Rankings">${ABAS_RANKING_RUMO.map(([id, n]) =>
        `<button data-filtro="${id}" aria-pressed="${rankingRumo === id}" onclick="rankingRumo = '${id}'; desenharRankingRumo()">${n}</button>`).join('')}</div>
      <p class="pista" id="minha-posicao-rumo" style="margin:10px 0 6px"></p>
      <div id="lista-ranking-rumo"><div class="vazio">Carregando…</div></div>
    </section>`;
  desenharRankingRumo();
}

function htmlEscolherRumo() {
  const m = rumo.meta || {};
  const cursos = rumoCursos.cursos;
  const atual = cursos.find(c => c.id === m.curso) || null;
  return `<section class="painel"><form onsubmit="salvarRumo(event)" class="form-rumo">
    <label>Curso que você quer
      <select name="curso" required onchange="sugerirCorteRumo(this)">
        <option value="">Escolha…</option>
        ${cursos.map(c => `<option value="${c.id}" data-corte="${c.corte}"${c.id === m.curso ? ' selected' : ''}>${escapar(c.nome)}</option>`).join('')}
      </select></label>
    <label>Universidade e campus (opcional)
      <select name="oferta" onchange="escolherOfertaRumo(this.form)" disabled><option value="">Escolha o curso primeiro</option></select></label>
    <label>Modalidade
      <select name="modalidade" onchange="escolherOfertaRumo(this.form, true)" disabled><option value="ampla">Ampla concorrência</option></select></label>
    <label>Faculdade (opcional)
      <input name="faculdade" maxlength="60" placeholder="Ex.: UFMG, USP, UFPE" value="${escapar(m.faculdade || '')}"></label>
    <label>Nota de corte
      <input name="nota_corte" type="number" min="300" max="1000" required value="${m.nota_corte || (atual ? atual.corte : '')}"></label>
    <p class="pista" style="margin:0" id="pista-corte-rumo">Escolha a universidade para usar a nota de corte real do SISU. Sem universidade, a nota é uma média aproximada das federais (ampla concorrência).</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="acao" type="submit">Salvar meta</button>
      ${rumo.meta ? `<button class="acao discreta" type="button" onclick="editandoRumo = false; desenharRumo()">Cancelar</button>
        <button class="acao discreta" type="button" onclick="tirarRumo()">Tirar meta</button>` : ''}
    </div></form></section>`;
}

function sugerirCorteRumo(sel) {
  const corte = sel.selectedOptions[0] && sel.selectedOptions[0].dataset.corte;
  if (corte) sel.form.nota_corte.value = corte;
  preencherOfertasRumo(sel.form);
}

// Notas de corte reais do SISU (o mesmo arquivo do simulador), baixadas só quando o aluno escolhe o curso.
let sisuRumo = null;
async function dadosSisuRumo() {
  if (!sisuRumo) sisuRumo = fetch('sisu/dados.json').then(r => r.json()).then(d => {
    for (const o of d.ofertas) {
      if (!o.m) continue;
      o.modalidades = o.m.map(x => x[0]); o.cortes = {}; o.antes = {};
      for (const [mod, corte, antes] of o.m) { if (corte) o.cortes[mod] = corte; if (antes) o.antes[mod] = antes; }
    }
    return d;
  }).catch(e => { sisuRumo = null; throw e; });
  return sisuRumo;
}

const NOME_CURTO_MODALIDADE = {
  ampla: 'Ampla concorrência', LI_EP: 'Escola pública', LB_EP: 'Escola pública, baixa renda',
  LI_PPI: 'Escola pública, pretos, pardos ou indígenas', LB_PPI: 'Escola pública, baixa renda, pretos, pardos ou indígenas',
  LI_PP: 'Escola pública, pretos ou pardos', LB_PP: 'Escola pública, baixa renda, pretos ou pardos',
  LI_I: 'Escola pública, indígenas', LB_I: 'Escola pública, baixa renda, indígenas',
  LI_Q: 'Escola pública, quilombolas', LB_Q: 'Escola pública, baixa renda, quilombolas',
  LI_PCD: 'Escola pública, pessoa com deficiência', LB_PCD: 'Escola pública, baixa renda, pessoa com deficiência'
};
const nomeModalidadeRumo = (d, mod) => NOME_CURTO_MODALIDADE[mod] || ((d.modalidades[mod] || mod).slice(0, 70) + ((d.modalidades[mod] || '').length > 70 ? '…' : ''));

async function preencherOfertasRumo(form) {
  const sel = form.oferta;
  sel.disabled = true; form.modalidade.disabled = true;
  if (!form.curso.value) { sel.innerHTML = '<option value="">Escolha o curso primeiro</option>'; return; }
  sel.innerHTML = '<option value="">Carregando…</option>';
  let d;
  try { d = await dadosSisuRumo(); } catch (e) { sel.innerHTML = '<option value="">Não consegui carregar agora</option>'; return; }
  const lista = d.ofertas.filter(o => o.curso === form.curso.value && Object.keys(o.cortes).length)
    .sort((a, b) => a.uf.localeCompare(b.uf) || a.ies.localeCompare(b.ies) || a.campus.localeCompare(b.campus, 'pt-BR'));
  const porUf = {};
  for (const o of lista) (porUf[o.uf] = porUf[o.uf] || []).push(o);
  sel.innerHTML = `<option value="">Nenhuma (usar a média aproximada)</option>` + Object.entries(porUf).map(([uf, os]) =>
    `<optgroup label="${escapar(uf)}">${os.map(o => `<option value="${escapar(o.id)}">${escapar(`${o.ies} – ${o.campus} (${o.turno})${o.cortes.ampla ? ` · corte ${o.cortes.ampla}` : ''}`)}</option>`).join('')}</optgroup>`).join('');
  sel.disabled = !lista.length;
}

async function escolherOfertaRumo(form, mudouModalidade) {
  const d = await dadosSisuRumo().catch(() => null);
  const o = d && d.ofertas.find(x => x.id === form.oferta.value);
  const pista = document.getElementById('pista-corte-rumo');
  if (!o) { form.modalidade.disabled = true; pista.textContent = 'Sem universidade, a nota é uma média aproximada das federais (ampla concorrência).'; return; }
  if (!mudouModalidade) {
    const mods = o.modalidades.filter(m => o.cortes[m]);
    form.modalidade.innerHTML = mods.map(m => `<option value="${escapar(m)}">${escapar(nomeModalidadeRumo(d, m))}</option>`).join('');
    form.modalidade.value = mods.includes('ampla') ? 'ampla' : mods[0];
    form.modalidade.disabled = mods.length < 2;
  }
  const mod = form.modalidade.value, corte = o.cortes[mod], antes = o.antes[mod];
  form.nota_corte.value = Math.round(corte);
  form.faculdade.value = `${o.ies} - ${o.campus} (${o.turno})`.replace(/[^\p{L}\p{N} .,'()&/-]/gu, '').slice(0, 60);
  pista.innerHTML = `Nota de corte do ${escapar(d.referencia)}: <b>${String(corte).replace('.', ',')}</b>${antes ? ` (no SISU ${d.ano_anterior}: ${String(antes).replace('.', ',')}${corte > antes ? ', subiu' : corte < antes ? ', desceu' : ''})` : ''}. Muda todo ano: use como referência, não como garantia.`;
}

async function salvarRumo(ev) {
  ev.preventDefault();
  const f = ev.target, botao = f.querySelector('button[type=submit]');
  botao.disabled = true;
  try {
    await api('/api/rumo', { method: 'PUT', body: JSON.stringify({ curso: f.curso.value, faculdade: f.faculdade.value, nota_corte: Number(f.nota_corte.value) }) });
    editandoRumo = false;
    rumo = await api('/api/rumo');
    desenharRumo();
    if (rumo.novos && rumo.novos.length) soltarConfete();
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); botao.disabled = false; }
}

async function tirarRumo() {
  if (!confirm('Tirar a sua meta de curso? Você sai dos rankings do Rumo (os emblemas ficam).')) return;
  try { await api('/api/rumo', { method: 'DELETE' }); editandoRumo = false; rumo = { meta: null }; desenharRumo(); }
  catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

async function desenharRankingRumo() {
  document.querySelectorAll('#tela-rumo .abas-feed button').forEach(b => b.setAttribute('aria-pressed', b.dataset.filtro === rankingRumo));
  const lista = document.getElementById('lista-ranking-rumo');
  if (!lista) return;
  const pos = document.getElementById('minha-posicao-rumo');
  lista.innerHTML = '<div class="vazio">Carregando…</div>';
  try {
    const d = await api(`/api/rumo/ranking?tipo=${rankingRumo}`);
    if (d.sem_escola) { pos.textContent = ''; lista.innerHTML = '<div class="vazio">Coloque a sua escola no perfil para disputar com os colegas.</div>'; return; }
    pos.textContent = d.minha ? `Você está em ${d.minha.posicao}º de ${d.total}.` : (rumo.valida ? '' : 'Libere a sua nota para entrar no ranking.');
    const medalha = p => ({ 1: '🥇', 2: '🥈', 3: '🥉' }[p] || `${p}º`);
    const valor = l => rankingRumo === 'semana' ? `<b>+${l.subida}</b>`
      : rankingRumo === 'curso' ? (l.passou ? '<b><svg class="ic" aria-hidden="true"><use href="#i-capelo"></use></svg></b>' : `<b>${l.falta}</b><small> faltam</small>`) : `<b>${l.pct}%</b>`;
    const sub = l => rankingRumo === 'curso' ? (l.faculdade ? escapar(l.faculdade) : '') : escapar(l.curso);
    lista.innerHTML = d.ranking.length ? `<div class="ranking">${d.ranking.map(l => `
      <div class="linha-ranking rumo${l.eu ? ' eu' : ''}">
        <span class="pos">${medalha(l.posicao)}</span>
        <span class="bolha-autor">${l.foto ? `<img src="${escapar(urlImagem(l.foto))}" alt="">` : escapar((l.nome || '?').charAt(0).toUpperCase())}</span>
        <span class="nome">${l.id ? `<button class="autor-link" onclick="abrirPerfil(${Number(l.id)})">${escapar(l.nome)}${l.emblema ? ` ${escapar(l.emblema)}` : ''}${l.eu ? ' (você)' : ''}</button>`
          : `<b title="Esta pessoa preferiu não mostrar as notas">${escapar(l.nome)}</b>`}${l.campeao ? ` <span title="Pódio da semana passada">${l.campeao === 1 ? '<svg class="ic" aria-hidden="true"><use href="#i-trofeu"></use></svg>' : '<svg class="ic" aria-hidden="true"><use href="#i-medalha"></use></svg>'}</span>` : ''}
          <small style="display:block">${sub(l)}</small></span>
        <span class="pontos">${valor(l)}</span>
      </div>`).join('')}</div>`
      : `<div class="vazio">${rankingRumo === 'semana' ? 'Ninguém subiu esta semana ainda. Treine e seja o primeiro!'
        : rankingRumo === 'curso' ? 'Ninguém mais escolheu esse curso ainda. Chame os amigos que querem o mesmo!' : 'Ninguém neste ranking ainda.'}</div>`;
  } catch (e) {
    lista.innerHTML = `<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  }
}

// Cartão 1080x1920 para os stories: sem nome nem foto (muitos alunos são menores).
async function desenharCartaoRumoStory(r) {
  try { await Promise.all(['700 120px Fraunces', '500 40px Fraunces', '600 40px Inter', '400 40px Inter'].map(f => document.fonts.load(f))); } catch (e) {}
  const W = 1080, H = 1920, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#0b0d0c'; g.fillRect(0, 0, W, H);
  const brilho = g.createRadialGradient(W / 2, 860, 40, W / 2, 860, 760);
  brilho.addColorStop(0, 'rgba(34,197,94,.28)'); brilho.addColorStop(1, 'rgba(34,197,94,0)');
  g.fillStyle = brilho; g.fillRect(0, 0, W, H);
  g.textAlign = 'center';
  g.fillStyle = '#f5f5f4'; g.font = '700 52px Fraunces, Georgia, serif'; g.fillText('M&M Estudos', W / 2, 322);
  const curso = r.meta.curso_nome;
  const ajustar = (texto, fonte, max) => { let t = fonte; g.font = `700 ${t}px Fraunces, Georgia, serif`; while (g.measureText(texto).width > max && t > 40) { t -= 4; g.font = `700 ${t}px Fraunces, Georgia, serif`; } };
  if (r.passou) {
    g.fillStyle = '#a8a29e'; g.font = '400 50px Inter, system-ui, sans-serif'; g.fillText('Hoje eu passaria em', W / 2, 620);
    g.fillStyle = '#ffffff'; ajustar(curso, 110, 940); g.fillText(curso, W / 2, 760);
    g.font = '260px serif'; g.fillText('🎓', W / 2, 1080);
  } else {
    g.fillStyle = '#a8a29e'; g.font = '400 50px Inter, system-ui, sans-serif'; g.fillText('Faltam', W / 2, 560);
    g.fillStyle = '#ffffff'; g.font = '700 330px Fraunces, Georgia, serif'; g.fillText(String(r.falta), W / 2, 880);
    g.fillStyle = '#a8a29e'; g.font = '400 50px Inter, system-ui, sans-serif'; g.fillText('pontos para', W / 2, 970);
    g.fillStyle = '#ffffff'; ajustar(curso, 96, 940); g.fillText(curso, W / 2, 1090);
  }
  const bx = 170, by = 1170, bw = W - 340, bh = 28;
  g.fillStyle = '#292524'; g.fillRect(bx, by, bw, bh);
  g.fillStyle = '#22c55e'; g.fillRect(bx, by, bw * Math.min(1, r.pct / 100), bh);
  g.fillStyle = '#d6d3d1'; g.font = '400 40px Inter, system-ui, sans-serif'; g.fillText(`${r.pct}% do caminho`, W / 2, by + 90);
  g.fillStyle = '#86efac'; g.font = '500 70px Fraunces, Georgia, serif'; g.fillText('E você, quer qual curso?', W / 2, 1450);
  g.fillStyle = '#22c55e'; g.font = '600 60px Inter, system-ui, sans-serif'; g.fillText('mmestudos.com.br', W / 2, 1600);
  return await new Promise(ok => c.toBlob(ok, 'image/png'));
}

async function compartilharRumo(botao) {
  const r = rumo;
  if (!r || !r.valida) return;
  if (botao) botao.disabled = true;
  try {
    const link = `${location.origin}${location.pathname}?origem=story&convite=${usuarioLogado.id}`;
    const texto = r.passou ? `Hoje eu passaria em ${r.meta.curso_nome}! E você, quer qual curso? ${link}`
      : `Faltam ${r.falta} pontos para eu passar em ${r.meta.curso_nome}. E você, quer qual curso? ${link}`;
    const blob = await desenharCartaoRumoStory(r);
    const arquivo = new File([blob], 'meu-rumo.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [arquivo] })) {
      try { await navigator.share({ files: [arquivo], text: texto }); return; }
      catch (e) { if (e.name === 'AbortError') return; }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'meu-rumo.png';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    try { await navigator.clipboard.writeText(texto); avisoSim('Imagem salva e texto com o link copiado. É só postar!'); }
    catch (e) { avisoSim('Imagem salva. Poste com o link mmestudos.com.br'); }
  } finally { if (botao) botao.disabled = false; }
}
