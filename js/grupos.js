async function publicar() {
  const caixa = document.getElementById('texto-post');
  const conteudo = caixa.value.trim();
  if (!conteudo) return;

  const botao = document.getElementById('botao-publicar');
  botao.disabled = true;
  botao.textContent = 'Publicando…';

  try {
    const r = await fetch(`${API_URL}/api/posts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
      body: JSON.stringify({ conteudo, grupo_id: feedAtual === 'geral' ? null : feedAtual })
    });
    if (r.ok) { caixa.value = ''; await abrirFeed(); return; }
    avisoSim((await r.json()).error || 'Não consegui publicar.');
  } catch (e) {
    avisoSim(SEM_SERVIDOR);
  } finally {
    botao.disabled = false;
    botao.textContent = 'Publicar';
  }
}

let feedAtual = 'grupos';
let meusGrupos = [];

async function abrirFeed() {
  await carregarGrupos();
  desenharAbasFeed();
  if (feedAtual === 'grupos') return desenharPaginaGrupos();
  if (!meusGrupos.some(g => g.id === feedAtual)) { feedAtual = 'grupos'; return desenharPaginaGrupos(); }
  const grupo = meusGrupos.find(g => g.id === feedAtual);
  document.getElementById('cabecalho-grupo').innerHTML = grupo ? cabecalhoDoGrupo(grupo) : '';
  document.getElementById('area-publicar').innerHTML = usuarioLogado
    ? `<div class="painel" style="margin-bottom:22px">
         <textarea class="caixa-texto" id="texto-post" maxlength="2000"
           placeholder="${grupo ? `Escreva para ${escapar(grupo.nome)}…` : 'Compartilhe uma dica, tire uma dúvida, explique uma questão…'}"></textarea>
         <button class="acao" id="botao-publicar" onclick="publicar()" style="margin-top:14px">Publicar</button>
       </div>`
    : `<div class="painel" style="margin-bottom:22px;text-align:center">
         <p style="color:var(--texto-fraco);margin-bottom:14px">Entre na sua conta para escrever no feed.</p>
         <button class="acao" onclick="abrirConta('entrar')">Entrar</button>
       </div>`;

  const alvo = document.getElementById('lista-posts');
  alvo.innerHTML = '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg></span>Carregando…</div>';

  try {
    // Com o token, o servidor sabe quais posts são seus e se você modera.
    const dados = await (await fetch(`${API_URL}/api/posts${grupo ? '?grupo=' + grupo.id : ''}`, { headers: cabecalhoAuth() })).json();
    const posts = dados.posts || [];
    alvo.innerHTML = (dados.moderador
      ? '<div class="aviso-moderador"><svg class="ic" aria-hidden="true"><use href="#i-escudo"></use></svg> Você é administrador: vê também os posts escondidos por denúncia.</div>' : '') +
      (posts.length === 0
      ? `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg></span>${grupo ? 'Nenhum post no grupo ainda. Puxe o assunto!' : 'Nenhum post ainda. Seja o primeiro!'}</div>`
      : posts.map(p => {
          const acoes = [];
          if (p.oculto) acoes.push(`<button class="acao-post" onclick="moderarPost(${p.id}, 'restaurar')">Restaurar</button>`);
          if (p.pode_apagar) acoes.push(`<button class="acao-post perigo" onclick="moderarPost(${p.id}, 'apagar')">Apagar</button>`);
          if (usuarioLogado && !p.meu && !dados.moderador) acoes.push(p.denunciei
            ? '<span class="acao-post feito">Denunciado</span>'
            : `<button class="acao-post" onclick="moderarPost(${p.id}, 'denunciar')">Denunciar</button>`);
          return `
          <article class="post${p.oculto ? ' oculto' : ''}">
            <div class="post-autor">
              <span class="bolha">${escapar((p.usuario_id || '?').charAt(0).toUpperCase())}</span>
              ${p.autor_id
                ? `<button class="autor-link" onclick="abrirPerfil(${Number(p.autor_id)})">${escapar(p.usuario_id)}</button>`
                : `<b>${escapar(p.usuario_id)}</b>`}
              ${p.oculto ? `<span class="selo-oculto">Escondido · ${p.denuncias} denúncias</span>`
                : (p.denuncias ? `<span class="selo-oculto leve">${p.denuncias} ${p.denuncias === 1 ? 'denúncia' : 'denúncias'}</span>` : '')}
            </div>
            <p>${escapar(p.conteudo)}</p>
            ${acoes.length ? `<div class="post-acoes">${acoes.join('')}</div>` : ''}
          </article>`;
        }).join(''));
  } catch (e) {
    alvo.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-tomada"></use></svg></span>${escapar(SEM_SERVIDOR)}<br>
      <button class="acao" style="margin:18px auto 0" onclick="abrirFeed()">Tentar de novo</button></div>`;
  }
}

async function carregarGrupos() {
  try {
    const r = await fetch(`${API_URL}/api/grupos`, { headers: cabecalhoAuth() });
    const dados = await r.json();
    meusGrupos = (dados.grupos || []).filter(g => g.sou_membro);
    window.todosGrupos = dados.grupos || [];
  } catch (e) { meusGrupos = []; window.todosGrupos = []; }
}

function desenharAbasFeed() {
  const abas = [['grupos', 'Grupos'], ...meusGrupos.map(g => [g.id, g.nome])];
  document.getElementById('abas-feed').innerHTML = abas.map(([id, nome]) =>
    `<button aria-pressed="${id === feedAtual}" onclick="trocarFeed(${typeof id === 'number' ? id : `'${id}'`})">${escapar(nome)}</button>`).join('');
}

function trocarFeed(id) { feedAtual = id; abrirFeed(); }

function cabecalhoDoGrupo(g) {
  return `<div class="painel cabecalho-grupo">
    <div>
      <b>${g.tipo === 'turma' ? '<svg class="ic" aria-hidden="true"><use href="#i-escola"></use></svg>' : '<svg class="ic" aria-hidden="true"><use href="#i-alvo"></use></svg>'} ${escapar(g.nome)}</b>
      <small>${escapar(g.descricao || '')}${g.descricao ? ' · ' : ''}${g.membros} ${g.membros === 1 ? 'membro' : 'membros'}</small>
      ${g.codigo ? `<small class="codigo-turma">Código de convite: <b>${escapar(g.codigo)}</b> <button onclick="copiarCodigo('${escapar(g.codigo)}')">copiar</button></small>` : ''}
    </div>
    <div class="botoes-grupo">
      <button class="acao discreta pequena" onclick="verMembros(${g.id}, '${escapar(g.nome).replace(/'/g, '&#39;')}')">Membros</button>
      <button class="acao discreta pequena" onclick="abrirDesafio('grupo:${g.id}')"><svg class="ic" aria-hidden="true"><use href="#i-trofeu"></use></svg> Ranking</button>
      <button class="acao discreta pequena" onclick="sairDoGrupo(${g.id})">Sair</button>
    </div>
  </div>`;
}

async function copiarCodigo(codigo) {
  try { await navigator.clipboard.writeText(codigo); avisoSim('Código copiado! Mande para a turma.'); }
  catch (e) { avisoSim(`Código: ${codigo}`); }
}

function desenharPaginaGrupos() {
  document.getElementById('cabecalho-grupo').innerHTML = '';
  document.getElementById('area-publicar').innerHTML = '';
  const objetivos = (window.todosGrupos || []).filter(g => g.tipo === 'objetivo');
  const turmas = meusGrupos.filter(g => g.tipo === 'turma');
  document.getElementById('lista-posts').innerHTML = `
    ${usuarioLogado ? `<div class="grade-grupos-acoes">
      <form class="painel" onsubmit="entrarComCodigo(event)">
        <b>Entrar numa turma</b><small>Peça o código para quem criou a turma.</small>
        <div class="linha-form"><input class="entrada-modal" id="codigo-turma" maxlength="8" placeholder="Ex.: K7QX2M" autocomplete="off">
        <button class="acao">Entrar</button></div>
      </form>
      <form class="painel" onsubmit="criarTurma(event)">
        <b>Criar uma turma</b><small>A sala da escola, o grupo do cursinho… Só entra quem tiver o código.</small>
        <div class="linha-form"><input class="entrada-modal" id="nome-turma" maxlength="60" placeholder="Ex.: 3º B · E.E. Machado de Assis">
        <button class="acao">Criar</button></div>
      </form>
    </div>` : `<div class="painel vazio" style="margin-bottom:18px">Entre na sua conta para participar dos grupos.<br>
      <button class="acao" style="margin:14px auto 0" onclick="abrirConta('entrar')">Entrar</button></div>`}
    ${turmas.length ? `<div class="rotulo-galeria">Suas turmas</div><div class="lista-grupos">${turmas.map(cartaoGrupo).join('')}</div>` : ''}
    <div class="rotulo-galeria">Grupos por objetivo</div>
    <div class="lista-grupos">${objetivos.map(cartaoGrupo).join('')}</div>`;
}

function cartaoGrupo(g) {
  return `<div class="cartao-grupo">
    <div><b>${g.tipo === 'turma' ? '<svg class="ic" aria-hidden="true"><use href="#i-escola"></use></svg>' : '<svg class="ic" aria-hidden="true"><use href="#i-alvo"></use></svg>'} ${escapar(g.nome)}</b><small>${escapar(g.descricao || '')}</small>
      <small>${g.membros} ${g.membros === 1 ? 'membro' : 'membros'}</small></div>
    ${g.sou_membro ? `<button class="acao discreta pequena" onclick="trocarFeed(${g.id})">Abrir</button>`
      : `<button class="acao pequena" onclick="entrarNoGrupo(${g.id})">Entrar</button>`}
  </div>`;
}

async function acaoGrupo(rota, corpo, depois) {
  if (!usuarioLogado) return abrirConta('entrar');
  try {
    const r = await fetch(`${API_URL}${rota}`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() }, body: JSON.stringify(corpo || {}) });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    await depois(dados);
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}
const entrarNoGrupo = id => acaoGrupo(`/api/grupos/${id}/entrar`, {}, () => trocarFeed(id));
function entrarComCodigo(evento) {
  evento.preventDefault();
  acaoGrupo('/api/grupos/entrar', { codigo: document.getElementById('codigo-turma').value }, d => trocarFeed(d.id));
}
function criarTurma(evento) {
  evento.preventDefault();
  acaoGrupo('/api/grupos', { nome: document.getElementById('nome-turma').value }, d => {
    avisoSim(`Turma criada! Código de convite: ${d.codigo}`);
    trocarFeed(d.id);
  });
}
async function sairDoGrupo(id) {
  if (!await confirmar('Sair deste grupo? Se você for o dono de uma turma, ela passa para o membro mais antigo.', { sim: 'Sair' })) return;
  acaoGrupo(`/api/grupos/${id}/sair`, {}, () => trocarFeed('grupos'));
}

async function verMembros(id, nome) {
  abrirListaPessoas(`Membros · ${nome}`, async () => {
    const r = await fetch(`${API_URL}/api/grupos/${id}`, { headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    return dados.membros.map(m => ({ ...m, detalhe: m.papel === 'dono' ? 'criou a turma' : '' }));
  });
}

async function moderarPost(id, acao) {
  const perguntas = {
    apagar: 'Apagar este post para sempre?',
    denunciar: 'Denunciar este post? Ele é revisado pelos administradores e, com 3 denúncias, sai do ar.',
    restaurar: 'Restaurar este post? Ele volta para o feed e as denúncias são descartadas.'
  };
  if (!await confirmar(perguntas[acao], { sim: { apagar: 'Apagar', denunciar: 'Denunciar', restaurar: 'Restaurar' }[acao], perigo: acao === 'apagar' })) return;
  const pedido = {
    apagar: { metodo: 'DELETE', rota: `/api/posts/${id}` },
    denunciar: { metodo: 'POST', rota: `/api/posts/${id}/denunciar` },
    restaurar: { metodo: 'POST', rota: `/api/posts/${id}/restaurar` }
  }[acao];
  try {
    const r = await fetch(`${API_URL}${pedido.rota}`, {
      method: pedido.metodo,
      headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
      body: '{}'
    });
    const dados = await r.json();
    if (!r.ok || acao === 'denunciar') alert(dados.error || dados.message);
  } catch (e) {
    alert(SEM_SERVIDOR);
  }
  abrirFeed();
}

function confirmar(texto, { sim = 'Confirmar', nao = 'Voltar', perigo = false } = {}) {
  return new Promise(resolver => {
    const modal = document.getElementById('modal-confirmar');
    const botaoSim = document.getElementById('sim-confirmar');
    const botaoNao = document.getElementById('nao-confirmar');
    document.getElementById('texto-confirmar').textContent = texto;
    botaoSim.textContent = sim;
    botaoNao.textContent = nao;
    botaoSim.classList.toggle('perigo', perigo);
    const fechar = resposta => {
      modal.classList.add('escondido');
      document.removeEventListener('keydown', teclas, true);
      resolver(resposta);
    };
    const teclas = e => { if (e.key === 'Escape') { e.stopPropagation(); fechar(false); } };
    botaoSim.onclick = () => fechar(true);
    botaoNao.onclick = () => fechar(false);
    modal.onclick = e => { if (e.target === modal) fechar(false); };
    document.addEventListener('keydown', teclas, true);
    modal.classList.remove('escondido');
    botaoNao.focus();
  });
}
