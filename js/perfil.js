let perfilAberto = null;
let editorPub = null;
let fotoPerfilNova;

const urlImagem = caminho => (caminho ? API_URL + caminho : null);
const dataCurta = d => new Date(d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' });
const inicial = nome => escapar((nome || '?').trim().charAt(0).toUpperCase());

function abrirModal(id) { document.getElementById(id).classList.remove('escondido'); }
function fecharModal(id) { document.getElementById(id).classList.add('escondido'); }
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  for (const id of ['modal-ver', 'modal-pub', 'modal-editar-perfil']) {
    if (!document.getElementById(id).classList.contains('escondido')) { fecharModal(id); break; }
  }
});

function abrirMeuPerfil() {
  if (usuarioLogado) return abrirPerfil(usuarioLogado.id);
  irPara('perfil');
  document.getElementById('conteudo-perfil').innerHTML = `
    <div class="painel vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-usuario"></use></svg></span>
      Perfis, fotos e publicações aparecem só para quem tem conta.<br>
      Crie a sua para ter um perfil e ver o dos colegas.<br>
      <button class="acao" style="margin:18px auto 0" onclick="abrirConta('criar')">Criar conta</button>
      <p style="margin-top:12px;font-size:.88rem">Já tem? <a class="autor-link" onclick="abrirConta('entrar')">Entrar</a></p>
    </div>`;
}

async function abrirPerfil(id) {
  if (!usuarioLogado) return abrirMeuPerfil();
  irPara('perfil');
  const alvo = document.getElementById('conteudo-perfil');
  alvo.innerHTML = '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg></span>Carregando perfil…</div>';
  try {
    const r = await fetch(`${API_URL}/api/perfil/${Number(id)}`, { headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    perfilAberto = dados;
    desenharPaginaPerfil();
  } catch (e) {
    alvo.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-tomada"></use></svg></span>${escapar(e.daApi || SEM_SERVIDOR)}<br>
      <button class="acao" style="margin:18px auto 0" onclick="abrirPerfil(${Number(id)})">Tentar de novo</button></div>`;
  }
}

function desenharPaginaPerfil() {
  const { perfil: u, publicacoes, reels: seusReels = [] } = perfilAberto;
  const foto = u.foto ? `<img src="${escapar(urlImagem(u.foto))}" alt="Foto de ${escapar(u.nome)}">` : inicial(u.nome);
  const cartoes = publicacoes.map(p => `
    <button class="cartao-pub${p.oculto ? ' oculta' : ''}" onclick="verPublicacao(${p.id})">
      ${p.capa
        ? `<div class="capa"><img src="${escapar(urlImagem(p.capa))}" alt="" loading="lazy" style="object-position:50% ${Number(p.capa_posicao)}%"></div>`
        : `<div class="previa-texto">${escapar(p.texto || p.titulo)}</div>`}
      <div class="corpo"><b>${escapar(p.titulo)}</b><small>${dataCurta(p.created_at)}${p.oculto ? ' · escondida por denúncias' : ''}</small></div>
    </button>`).join('');

  document.getElementById('conteudo-perfil').innerHTML = `
    <div class="perfil-topo">
      <div class="perfil-foto">${foto}</div>
      <div class="perfil-info">
        <h1>${escapar(u.nome)}</h1>
        <div class="perfil-numeros">
          <span><b>${u.publicacoes}</b>${u.publicacoes === 1 ? 'publicação' : 'publicações'}</span>
          <span><b>${u.questoes}</b>questões</span>
          <span><b>${u.acerto === null ? '—' : u.acerto + '%'}</b>de acerto</span>
        </div>
        <div class="perfil-numeros" style="margin-top:6px">
          <button class="autor-link" onclick="verSeguidores(${u.id}, 'seguidores')"><b>${u.seguidores || 0}</b> ${u.seguidores === 1 ? 'seguidor' : 'seguidores'}</button>
          <button class="autor-link" onclick="verSeguidores(${u.id}, 'seguindo')"><b>${u.seguindo || 0}</b> seguindo</button>
        </div>
      </div>
    </div>
    ${u.escola || u.cidade || u.uf ? `<p class="perfil-escola">${[u.escola ? `<svg class="ic" aria-hidden="true"><use href="#i-escola"></use></svg> ${escapar(u.escola)}` : '', u.cidade || u.uf ? `<svg class="ic" aria-hidden="true"><use href="#i-pino"></use></svg> ${escapar([u.cidade, u.uf].filter(Boolean).join(' - '))}` : ''].filter(Boolean).join(' · ')}</p>` : ''}
    <p class="perfil-bio">${escapar(u.bio)}</p>
    ${!u.meu ? `<div class="perfil-botoes"><button class="acao${u.sigo ? ' discreta' : ''}" onclick="seguirPerfil(${u.id})">${u.sigo ? '✓ Seguindo' : '＋ Seguir'}</button>
        <button class="acao discreta" onclick="abrirConversa(${u.id})"><svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg> Mensagem</button>
        <button class="acao discreta" onclick="convidarDupla(${u.id})"><svg class="ic" aria-hidden="true"><use href="#i-aperto"></use></svg> Dupla de estudo</button></div>` : ''}
    ${u.meu ? `<div class="perfil-botoes">
        <button class="acao" onclick="abrirEditorPublicacao()">＋ Nova publicação</button>
        <button class="acao discreta" onclick="abrirEdicaoPerfil()">Editar perfil</button>
        <button class="acao discreta config-no-perfil" onclick="abrirConta('logado')"><svg class="ic" aria-hidden="true"><use href="#i-engrenagem"></use></svg> Configurações</button>
        <button class="acao discreta config-no-perfil" onclick="abrirFeedback()"><svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg> Feedback</button>
      </div>` : ''}
    ${seusReels.length ? `<div class="rotulo-galeria">Reels</div>
    <div class="galeria-reels">${seusReels.map(r => `<button onclick="abrirReelsDoPerfil(${u.id}, ${r.id})" aria-label="${escapar(r.titulo)}">
      ${r.plataforma === 'tiktok' ? '<div class="capa-tiktok">TikTok</div>' : `<img src="${escapar(capaEmPe(r.youtube_id))}" alt="" loading="lazy" onerror="this.onerror = null; this.src = '${escapar(capaDoReel(r.youtube_id))}'">`}
      ${r.status === 'pendente' ? '<em><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg> esperando aprovação</em>' : ''}<span>${escapar(r.titulo)}</span></button>`).join('')}</div>` : ''}
    <div class="rotulo-galeria">Publicações</div>
    <div class="galeria">${cartoes || `<div class="vazio galeria-vazia"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-imagem"></use></svg></span>
      ${u.meu ? 'Sua galeria está vazia. Publique um resumo, uma foto do caderno ou uma conquista!' : 'Nenhuma publicação ainda.'}</div>`}</div>`;
}

function verPublicacao(id) {
  const p = perfilAberto.publicacoes.find(x => x.id === id);
  if (!p) return;
  const acoes = [];
  if (p.meu) acoes.push(`<button class="acao-post" onclick="abrirEditorPublicacao(${p.id})">Editar</button>`);
  if (p.oculto && perfilAberto.moderador) acoes.push(`<button class="acao-post" onclick="acaoPublicacao(${p.id}, 'restaurar')">Restaurar</button>`);
  if (p.pode_apagar) acoes.push(`<button class="acao-post perigo" onclick="acaoPublicacao(${p.id}, 'apagar')">Apagar</button>`);
  if (usuarioLogado && !p.meu) acoes.push(p.denunciei
    ? '<span class="acao-post feito">Denunciada</span>'
    : `<button class="acao-post" onclick="acaoPublicacao(${p.id}, 'denunciar')">Denunciar</button>`);
  document.getElementById('conteudo-ver').innerHTML = `
    ${p.capa ? `<div class="capa-grande"><img src="${escapar(urlImagem(p.capa))}" alt="" style="object-position:50% ${Number(p.capa_posicao)}%"></div>` : ''}
    <div class="modal-topo" style="align-items:flex-start;gap:12px">
      <h2>${escapar(p.titulo)}</h2>
      <button class="btn-sair" onclick="fecharModal('modal-ver')" title="Fechar">✕</button>
    </div>
    <div class="data">${escapar(perfilAberto.perfil.nome)} · ${dataCurta(p.created_at)}</div>
    <div class="texto">${escapar(p.texto)}</div>
    ${acoes.length ? `<div class="acoes-pub">${acoes.join('')}</div>` : ''}
    <div id="recado-ver"></div>`;
  abrirModal('modal-ver');
}

async function acaoPublicacao(id, acao) {
  if (acao === 'apagar' && !await confirmar('Apagar esta publicação? Não dá para desfazer.', { sim: 'Apagar', perigo: true })) return;
  const pedido = {
    apagar: { metodo: 'DELETE', rota: `/api/publicacoes/${id}` },
    denunciar: { metodo: 'POST', rota: `/api/publicacoes/${id}/denunciar` },
    restaurar: { metodo: 'POST', rota: `/api/publicacoes/${id}/restaurar` }
  }[acao];
  try {
    const r = await fetch(`${API_URL}${pedido.rota}`, { method: pedido.metodo, headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() } });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    fecharModal('modal-ver');
    if (acao === 'denunciar') avisoTopo(dados.message, 'bom');
    if (perfilAberto.daComunidade) { fotos.lista = null; abrirComunidade('agora'); }
    else abrirPerfil(perfilAberto.perfil.id);
  } catch (e) {
    document.getElementById('recado-ver').innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  }
}

async function fotoParaEnviar(arquivo, { lado = 1280, quadrado = false } = {}) {
  if (!arquivo.type.startsWith('image/')) throw new Error('Esse arquivo não é uma imagem.');
  if (arquivo.size > 25 * 1024 * 1024) throw new Error('Imagem grande demais (máximo 25 MB).');
  const original = await new Promise((ok, falha) => {
    const leitor = new FileReader();
    leitor.onload = () => ok(leitor.result);
    leitor.onerror = falha;
    leitor.readAsDataURL(arquivo);
  });
  const img = await testarImagem(original);
  let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
  if (quadrado) { const m = Math.min(sw, sh); sx = (sw - m) / 2; sy = (sh - m) / 2; sw = sh = m; }
  for (const [maximo, qualidade] of [[lado, .82], [lado * .8, .74], [lado * .6, .68], [lado * .45, .6]]) {
    const escala = Math.min(1, maximo / Math.max(sw, sh));
    const tela = document.createElement('canvas');
    tela.width = Math.round(sw * escala); tela.height = Math.round(sh * escala);
    tela.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, tela.width, tela.height);
    const dados = tela.toDataURL('image/jpeg', qualidade);
    if ((dados.length - 23) * 3 / 4 < 440 * 1024) return dados;
  }
  throw new Error('Não consegui deixar essa imagem pequena o bastante. Tente outra.');
}

function abrirEditorPublicacao(id, origem) {
  if (!usuarioLogado) return abrirConta('criar');
  const p = id ? perfilAberto.publicacoes.find(x => x.id === id) : null;
  editorPub = { id: p ? p.id : null, capa: p && p.capa ? urlImagem(p.capa) : null, capaMudou: false, posicao: p ? p.capa_posicao : 50,
    daComunidade: origem === 'comunidade' || Boolean(perfilAberto && perfilAberto.daComunidade) };
  document.getElementById('titulo-modal-pub').textContent = p ? 'Editar publicação' : 'Nova publicação';
  document.getElementById('salvar-pub').textContent = p ? 'Salvar' : 'Publicar';
  document.getElementById('pub-titulo').value = p ? p.titulo : '';
  document.getElementById('pub-texto').value = p ? p.texto : '';
  document.getElementById('recado-pub').innerHTML = '';
  contarTexto();
  desenharEditorCapa();
  fecharModal('modal-ver');
  abrirModal('modal-pub');
  document.getElementById('pub-titulo').focus();
}

function contarTexto() {
  document.getElementById('contador-pub').textContent = `${document.getElementById('pub-texto').value.length}/2000`;
}

function desenharEditorCapa() {
  const tem = Boolean(editorPub.capa);
  document.getElementById('editor-capa').classList.toggle('escondido', !tem);
  document.getElementById('remover-capa').classList.toggle('escondido', !tem);
  document.getElementById('texto-botao-capa').textContent = tem ? 'Trocar capa' : 'Adicionar capa';
  const img = document.getElementById('img-capa');
  if (tem && img.getAttribute('src') !== editorPub.capa) img.src = editorPub.capa;
  img.style.objectPosition = `50% ${editorPub.posicao}%`;
}

async function escolherCapa(input) {
  const arquivo = input.files && input.files[0];
  input.value = '';
  if (!arquivo) return;
  try {
    document.getElementById('recado-pub').innerHTML = '<div class="recado">Preparando a imagem…</div>';
    editorPub.capa = await fotoParaEnviar(arquivo);
    editorPub.capaMudou = true;
    editorPub.posicao = 50;
    document.getElementById('recado-pub').innerHTML = '';
    desenharEditorCapa();
  } catch (e) {
    document.getElementById('recado-pub').innerHTML = `<div class="recado ruim">${escapar(e.message || 'Não consegui ler essa imagem.')}</div>`;
  }
}

function removerCapaEditor() {
  editorPub.capa = null;
  editorPub.capaMudou = true;
  desenharEditorCapa();
}

(() => {
  const area = document.getElementById('editor-capa');
  let inicio = null;
  area.addEventListener('pointerdown', e => {
    inicio = { y: e.clientY, posicao: editorPub.posicao };
    area.setPointerCapture(e.pointerId);
    area.classList.add('arrastando');
  });
  area.addEventListener('pointermove', e => {
    if (!inicio) return;
    const delta = (e.clientY - inicio.y) / area.clientHeight * 100 * 1.6;
    editorPub.posicao = Math.round(Math.min(100, Math.max(0, inicio.posicao - delta)));
    document.getElementById('img-capa').style.objectPosition = `50% ${editorPub.posicao}%`;
  });
  const soltar = () => { inicio = null; area.classList.remove('arrastando'); };
  area.addEventListener('pointerup', soltar);
  area.addEventListener('pointercancel', soltar);
})();

async function salvarPublicacao() {
  const botao = document.getElementById('salvar-pub');
  const corpo = {
    titulo: document.getElementById('pub-titulo').value.trim(),
    texto: document.getElementById('pub-texto').value.trim(),
    capa_posicao: editorPub.posicao
  };
  if (!corpo.titulo) {
    document.getElementById('recado-pub').innerHTML = '<div class="recado ruim">Dê um título para a publicação.</div>';
    return;
  }
  if (editorPub.capaMudou) corpo.capa = editorPub.capa;
  else if (!editorPub.id && editorPub.capa) corpo.capa = editorPub.capa;
  const textoBotao = botao.textContent;
  botao.disabled = true;
  botao.textContent = 'Salvando…';
  try {
    const r = await fetch(`${API_URL}/api/publicacoes${editorPub.id ? '/' + editorPub.id : ''}`, {
      method: editorPub.id ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
      body: JSON.stringify(corpo)
    });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    fecharModal('modal-pub');
    if (editorPub.daComunidade) { mostrarXp(editorPub.id ? 'Publicação salva!' : 'Publicado na comunidade!'); fotos.lista = null; abrirComunidade('agora'); }
    else abrirPerfil(perfilAberto.perfil.id);
  } catch (e) {
    document.getElementById('recado-pub').innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  } finally {
    botao.disabled = false;
    botao.textContent = textoBotao;
  }
}

function desenharFotoEdicao() {
  const u = perfilAberto.perfil;
  const src = fotoPerfilNova === undefined ? urlImagem(u.foto) : fotoPerfilNova;
  document.getElementById('foto-edicao').innerHTML = src ? `<img src="${escapar(src)}" alt="">` : inicial(u.nome);
}

function abrirEdicaoPerfil() {
  fotoPerfilNova = undefined;
  document.getElementById('perfil-bio').value = perfilAberto.perfil.bio;
  document.getElementById('perfil-escola').value = perfilAberto.perfil.escola || '';
  const uf = document.getElementById('perfil-uf');
  if (uf.options.length < 2) uf.insertAdjacentHTML('beforeend', UFS.map(u => `<option>${u}</option>`).join(''));
  document.getElementById('perfil-cidade').value = perfilAberto.perfil.cidade || '';
  uf.value = perfilAberto.perfil.uf || '';
  document.getElementById('recado-perfil').innerHTML = '';
  desenharFotoEdicao();
  abrirModal('modal-editar-perfil');
}

async function escolherFotoPerfil(input) {
  const arquivo = input.files && input.files[0];
  input.value = '';
  if (!arquivo) return;
  try {
    fotoPerfilNova = await fotoParaEnviar(arquivo, { lado: 480, quadrado: true });
    desenharFotoEdicao();
  } catch (e) {
    document.getElementById('recado-perfil').innerHTML = `<div class="recado ruim">${escapar(e.message || 'Não consegui ler essa imagem.')}</div>`;
  }
}

function removerFotoPerfil() {
  fotoPerfilNova = null;
  desenharFotoEdicao();
}

async function salvarPerfil() {
  const botao = document.getElementById('salvar-perfil');
  const corpo = { bio: document.getElementById('perfil-bio').value.trim(), escola: document.getElementById('perfil-escola').value.trim() || null,
    cidade: document.getElementById('perfil-cidade').value.trim() || null, uf: document.getElementById('perfil-uf').value || null };
  if (fotoPerfilNova !== undefined) corpo.foto = fotoPerfilNova;
  botao.disabled = true;
  botao.textContent = 'Salvando…';
  try {
    const r = await fetch(`${API_URL}/api/perfil`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
      body: JSON.stringify(corpo)
    });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    usuarioLogado.foto = dados.foto;
    desenharPerfil();
    fecharModal('modal-editar-perfil');
    abrirPerfil(perfilAberto.perfil.id);
  } catch (e) {
    document.getElementById('recado-perfil').innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  } finally {
    botao.disabled = false;
    botao.textContent = 'Salvar';
  }
}

let discussaoDe = null;
let respondendoA = null;
const contagemDiscussao = {};

async function buscarContagemDiscussao(ids) {
  const faltam = ids.filter(id => Number.isInteger(id) && !(id in contagemDiscussao));
  if (!faltam.length) return;
  try {
    const r = await fetch(`${API_URL}/api/discussao/contagem?questoes=${faltam.join(',')}`);
    const { contagem } = await r.json();
    for (const id of faltam) contagemDiscussao[id] = contagem[id] || 0;
  } catch (e) {  }
}

const botaoDiscussao = (id, texto = '<svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg> Discussão') =>
  `<button class="acao discreta botao-discussao" onclick="abrirDiscussao(${Number(id)})">${texto}${contagemDiscussao[id] ? ` (${contagemDiscussao[id]})` : ''}</button>`;

function abrirDiscussao(questaoId) {
  discussaoDe = questaoId;
  respondendoA = null;
  abrirModal('modal-discussao');
  carregarDiscussao();
}

async function carregarDiscussao() {
  const id = discussaoDe;
  const lista = document.getElementById('lista-discussao');
  desenharFormDiscussao();
  lista.innerHTML = '<div class="vazio">Carregando…</div>';
  try {
    const r = await fetch(`${API_URL}/api/questoes/${id}/discussao`, { headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    if (discussaoDe !== id) return;
    contagemDiscussao[id] = dados.total;
    document.getElementById('titulo-discussao').textContent = `Discussão · ${dados.total}`;
    lista.innerHTML = dados.comentarios.length
      ? dados.comentarios.map(c => htmlDoComentarioQuestao(c, dados.moderador)).join('')
      : '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-lampada"></use></svg></span>Ninguém explicou esta questão ainda.<br>Seja a primeira pessoa a mostrar como resolveu!</div>';
  } catch (e) {
    lista.innerHTML = `<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  }
}

function htmlDoComentarioQuestao(c, moderador, resposta = false) {
  const nome = escapar(c.autor || '?');
  const bolha = c.foto ? `<img src="${escapar(urlImagem(c.foto))}" alt="">` : escapar((c.autor || '?').trim().charAt(0).toUpperCase());
  const acoes = [];
  if (usuarioLogado && !c.meu) acoes.push(`<button class="${c.achei_util ? 'ligado' : ''}" onclick="acaoDiscussao(${c.id}, 'util')"><svg class="ic" aria-hidden="true"><use href="#i-joinha"></use></svg> Útil${c.uteis ? ` · ${c.uteis}` : ''}</button>`);
  else if (c.uteis) acoes.push(`<span><svg class="ic" aria-hidden="true"><use href="#i-joinha"></use></svg> ${c.uteis}</span>`);
  if (usuarioLogado && !resposta) acoes.push(`<button onclick="responderDiscussao(${c.id}, '${nome.replace(/'/g, '&#39;')}')">Responder</button>`);
  if (moderador && !resposta) acoes.push(`<button onclick="acaoDiscussao(${c.id}, 'fixar')">${c.fixado ? 'Desafixar' : '<svg class="ic" aria-hidden="true"><use href="#i-fixar"></use></svg> Fixar'}</button>`);
  if (moderador && c.oculto) acoes.push(`<button onclick="acaoDiscussao(${c.id}, 'restaurar')">Restaurar</button>`);
  if (c.pode_apagar) acoes.push(`<button onclick="acaoDiscussao(${c.id}, 'apagar')">Apagar</button>`);
  if (usuarioLogado && !c.meu) acoes.push(c.denunciei ? '<button disabled>Denunciado</button>' : `<button onclick="acaoDiscussao(${c.id}, 'denunciar')">Denunciar</button>`);
  return `<div class="comentario${c.oculto ? ' oculto' : ''}${c.fixado ? ' fixado' : ''}${resposta ? ' resposta' : ''}">
    <span class="bolha-autor">${bolha}</span>
    <div>
      ${c.fixado ? '<span class="selo-fixado"><svg class="ic" aria-hidden="true"><use href="#i-fixar"></use></svg> Explicação fixada pela equipe</span>' : ''}
      <div class="cabeca">${usuarioLogado ? `<button class="autor-link" onclick="fecharModal('modal-discussao'); abrirPerfil(${Number(c.autor_id)})">${nome}</button>` : `<b>${nome}</b>`}
        ${c.autor_admin ? '<span class="selo-equipe">equipe</span>' : ''}
        <small>${tempoAtras(c.created_at)}${c.oculto ? ' · escondido por denúncias' : ''}</small></div>
      <p>${escapar(c.texto)}</p>
      ${acoes.length ? `<div class="acoes">${acoes.join('')}</div>` : ''}
      ${(c.respostas || []).map(r => htmlDoComentarioQuestao(r, moderador, true)).join('')}
    </div>
  </div>`;
}

function desenharFormDiscussao() {
  const form = document.getElementById('escrever-discussao');
  form.innerHTML = usuarioLogado
    ? `${respondendoA ? `<div class="respondendo">Respondendo a ${respondendoA.nome} <button type="button" onclick="responderDiscussao(null)">cancelar</button></div>` : ''}
       <textarea id="texto-discussao" maxlength="1000" rows="2" placeholder="${respondendoA ? 'Escreva sua resposta…' : 'Como você resolveu? Qual foi a sua dúvida?'}" aria-label="Escrever na discussão"
         onkeydown="if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { event.preventDefault(); this.form.requestSubmit(); }"></textarea>
       <button class="acao" id="enviar-discussao">Publicar</button>`
    : `<p class="entrar-para"><button type="button" onclick="fecharModal('modal-discussao'); abrirConta('entrar')">Entre</button> para participar da discussão.</p>`;
}

function responderDiscussao(id, nome) {
  respondendoA = id ? { id, nome } : null;
  desenharFormDiscussao();
  document.getElementById('texto-discussao')?.focus();
}

async function enviarDiscussao(evento) {
  evento.preventDefault();
  const campo = document.getElementById('texto-discussao');
  const texto = campo.value.trim();
  if (!texto) return;
  const botao = document.getElementById('enviar-discussao');
  botao.disabled = true;
  try {
    const r = await fetch(`${API_URL}/api/questoes/${discussaoDe}/discussao`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
      body: JSON.stringify({ texto, resposta_a: respondendoA ? respondendoA.id : null })
    });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    respondendoA = null;
    await carregarDiscussao();
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
    botao.disabled = false;
  }
}

async function acaoDiscussao(id, acao) {
  if (acao === 'apagar' && !await confirmar('Apagar este comentário?', { sim: 'Apagar', perigo: true })) return;
  if (acao === 'denunciar' && !await confirmar('Denunciar este comentário? Com 3 denúncias ele sai do ar até a equipe revisar.', { sim: 'Denunciar' })) return;
  try {
    const r = await fetch(`${API_URL}/api/discussao/${id}${acao === 'apagar' ? '' : '/' + acao}`, {
      method: acao === 'apagar' ? 'DELETE' : 'POST', headers: cabecalhoAuth()
    });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    if (acao === 'denunciar') avisoSim(dados.message);
    carregarDiscussao();
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
  }
}

let relogioSino = null;
const TEXTO_DA_NOTIFICACAO = {
  seguidor: n => `<b>${escapar(n.ator)}</b> começou a seguir você.`,
  boas_vindas: n => `<b>${escapar(n.ator)}</b> te deu boas-vindas Que bom ter você aqui!`,
  dupla_convite: n => `<b>${escapar(n.ator)}</b> quer ser sua dupla de estudo Toque para responder.`,
  dupla_aceita: n => `<b>${escapar(n.ator)}</b> aceitou ser sua dupla de estudo Agora vocês se acompanham.`,
  dupla_toque: n => `<b>${escapar(n.ator)}</b> te chamou pra estudar Bora?`,
  convite: n => `<b>${escapar(n.ator)}</b> entrou no site pelo seu convite ${Number(n.texto) >= 5 ? 'Você já trouxe a turma: emblema 📣 liberado!' : 'Emblema de convite liberado na Arena!'}`,
  resposta: n => `<b>${escapar(n.ator)}</b> respondeu seu comentário: “${escapar(n.texto || '')}”`,
  util: n => `<b>${escapar(n.ator)}</b> achou sua explicação útil`,
  fixado: () => 'A equipe fixou a sua explicação como a melhor da questão',
  publicacao: n => `<b>${escapar(n.ator)}</b> publicou: “${escapar(n.texto || '')}”`,
  curtida_publicacao: n => `<b>${escapar(n.ator)}</b> curtiu a sua publicação “${escapar(n.texto || '')}” ♥`,
  reel_aprovado: n => `Seu reel “${escapar(n.texto || '')}” foi aprovado e está no ar`,
  reel_recusado: n => `Seu reel “${escapar(n.texto || '')}” não foi aprovado desta vez.`,
  apoio: n => `<b>${escapar(n.ator)}</b> apoiou a sua meta de hoje ${escapar(n.texto || '')}`,
  reacao: n => `<b>${escapar(n.ator)}</b> reagiu ${escapar(n.texto || '')} ao que você fez`,
  meta_cumprida: n => `<b>${escapar(n.ator)}</b> cumpriu a meta que você apoiou: “${escapar(n.texto || '')}”`,
  resposta_pergunta: n => `<b>${escapar(n.ator)}</b> respondeu a sua pergunta “${escapar(n.texto || '')}”`,
  correcao: n => `Sua redação recebeu uma correção: <b>${escapar(n.texto || '')} pontos</b>`,
  redacao_corrigida: n => `Sua redação foi corrigida! Nota final: <b>${escapar(n.texto || '')}</b>`,
  correcao_util: n => `<b>${escapar(n.ator)}</b> marcou a sua correção como útil +5 XP`,
  melhor_resposta: n => `<b>${escapar(n.ator)}</b> escolheu a sua resposta como a melhor em “${escapar(n.texto || '')}” +25 XP`,
  mensagem: n => `<b>${escapar(n.ator)}</b> mandou uma mensagem: “${escapar(n.texto || '')}”`
};

function iniciarSino() {
  document.getElementById('btn-sino').classList.toggle('escondido', !usuarioLogado);
  document.getElementById('btn-mensagens').classList.toggle('escondido', !usuarioLogado);
  clearInterval(relogioSino);
  if (!usuarioLogado) return;
  atualizarSino();
  relogioSino = setInterval(() => { if (document.visibilityState === 'visible') atualizarSino(); }, 30000);
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && usuarioLogado) atualizarSino(); });

let ultimoSino = 0;
function talvezAtualizarSino() {
  if (usuarioLogado && Date.now() - ultimoSino > 15000) atualizarSino();
}

async function atualizarSino() {
  ultimoSino = Date.now();
  atualizarSeloMensagens();
  try {
    const r = await fetch(`${API_URL}/api/notificacoes/contagem`, { headers: cabecalhoAuth() });
    if (!r.ok) return;
    mostrarSeloSino((await r.json()).nao_lidas);
  } catch (e) {  }
}

function mostrarSeloSino(n) {
  const selo = document.getElementById('selo-sino');
  selo.textContent = n > 9 ? '9+' : n;
  selo.classList.toggle('escondido', !n);
}

async function abrirNotificacoes() {
  abrirModal('modal-notificacoes');
  const lista = document.getElementById('lista-notificacoes');
  lista.innerHTML = '<div class="vazio">Carregando…</div>';
  try {
    const r = await fetch(`${API_URL}/api/notificacoes`, { headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    lista.innerHTML = dados.notificacoes.length ? dados.notificacoes.map(n => `
      <button class="notificacao${n.lida ? '' : ' nova'}" onclick='abrirNotificacao(${JSON.stringify({ tipo: n.tipo, alvo_tipo: n.alvo_tipo, alvo_id: n.alvo_id, ator_id: n.ator_id })})'>
        <span class="bolha-autor">${n.foto ? `<img src="${escapar(urlImagem(n.foto))}" alt="">` : (n.ator ? escapar(n.ator.charAt(0).toUpperCase()) : '<svg class="ic" aria-hidden="true"><use href="#i-estrela"></use></svg>')}</span>
        <span><span class="texto-notificacao">${(TEXTO_DA_NOTIFICACAO[n.tipo] || (() => 'Novidade para você.'))(n)}</span>
        <small>${tempoAtras(n.created_at)}</small></span>
      </button>`).join('')
      : '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-sino"></use></svg></span>Nada por aqui ainda.<br>Comente nas questões e siga colegas para começar a conversa!</div>';
    if (dados.nao_lidas) {
      mostrarSeloSino(0);
      fetch(`${API_URL}/api/notificacoes/lidas`, { method: 'POST', headers: cabecalhoAuth() }).catch(() => {});
    }
  } catch (e) {
    lista.innerHTML = `<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  }
}

function abrirNotificacao(n) {
  fecharModal('modal-notificacoes');
  if (n.alvo_tipo === 'conversa' && n.alvo_id) return abrirConversa(n.alvo_id);
  if (n.alvo_tipo === 'questao' && n.alvo_id) return abrirDiscussao(n.alvo_id);
  if (n.alvo_tipo === 'pergunta' && n.alvo_id) return abrirPergunta(n.alvo_id);
  if (n.tipo === 'correcao_util') return abrirPeloLink('redacoes');
  if (n.alvo_tipo === 'redacao' && n.alvo_id) return abrirRedacao(n.alvo_id);
  if (n.alvo_tipo === 'atividade' || n.alvo_tipo === 'dupla') return abrirComunidade('agora');
  if (n.alvo_tipo === 'reel') return irPara('reels');
  if (n.alvo_tipo === 'perfil' && n.alvo_id) return abrirPerfil(n.alvo_id);
  if (n.ator_id) return abrirPerfil(n.ator_id);
}

let conversaAberta = null;
let relogioConversa = null;

async function atualizarSeloMensagens() {
  try {
    const { nao_lidas: n } = await api('/api/mensagens/nao-lidas');
    ['selo-mensagens', 'selo-conversa'].forEach(id => {
      const selo = document.getElementById(id);
      selo.textContent = n > 9 ? '9+' : n;
      selo.classList.toggle('escondido', !n);
    });
  } catch (e) {  }
}

function pararConversa() { clearInterval(relogioConversa); relogioConversa = null; conversaAberta = null; }

let fluxoMensagens = null;
function abrirFluxoMensagens() {
  if (fluxoMensagens || !usuarioLogado) return;
  const ctrl = new AbortController();
  fluxoMensagens = ctrl;
  (async () => {
    try {
      const r = await fetch(`${API_URL}/api/mensagens/eventos`, { headers: cabecalhoAuth(), signal: ctrl.signal });
      if (!r.ok) throw new Error();
      const leitor = r.body.getReader();
      const dec = new TextDecoder();
      let buf = '';
      for (;;) {
        const { value, done } = await leitor.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        let i;
        while ((i = buf.indexOf('\n\n')) >= 0) {
          const linha = buf.slice(0, i).split('\n').find(l => l.startsWith('data: '));
          buf = buf.slice(i + 2);
          if (linha) chegouMensagem(JSON.parse(linha.slice(6)));
        }
      }
    } catch (e) {  }
    if (fluxoMensagens !== ctrl || ctrl.signal.aborted) return;
    fluxoMensagens = null;
    setTimeout(() => { if (!document.getElementById('tela-mensagens').classList.contains('escondido')) abrirFluxoMensagens(); }, 3000);
  })();
}
function fecharFluxoMensagens() {
  if (fluxoMensagens) fluxoMensagens.abort();
  fluxoMensagens = null;
}
function chegouMensagem(d) {
  if (conversaAberta && d.de === conversaAberta) carregarConversa();
  else if (!conversaAberta) abrirMensagens();
  else atualizarSeloMensagens();
}

async function abrirMensagens() {
  if (!usuarioLogado) return abrirConta('entrar');
  clearInterval(relogioConversa); relogioConversa = null; conversaAberta = null;
  irPara('mensagens');
  abrirFluxoMensagens();
  const alvo = document.getElementById('conteudo-mensagens');
  alvo.innerHTML = '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg></span>Carregando…</div>';
  let conversas;
  try { ({ conversas } = await api('/api/mensagens')); } catch (e) {
    alvo.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-tomada"></use></svg></span>${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return;
  }
  alvo.innerHTML = `<div class="cabecalho-secao"><h1>Mensagens</h1><p>Para começar uma conversa, abra o perfil de alguém e toque em <svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg> Mensagem.</p></div>
    <div class="lista-conversas">${conversas.length ? conversas.map(c => `
      <button class="item-conversa${c.nao_lidas ? ' nova' : ''}" onclick="abrirConversa(${c.id})">
        ${bolha(c)}<span class="meio"><b>${escapar(c.nome)}</b><small>${c.minha ? 'Você: ' : ''}${escapar(c.texto)}</small></span>
        <span class="fim"><small>${tempoAtras(c.quando)}</small>${c.nao_lidas ? `<i>${c.nao_lidas}</i>` : ''}</span>
      </button>`).join('') : '<div class="painel vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg></span>Nenhuma conversa ainda.</div>'}</div>`;
  atualizarSeloMensagens();
}

async function abrirConversa(id) {
  if (!usuarioLogado) return abrirConta('entrar');
  if (conversaAberta !== id) { irPara('mensagens'); conversaAberta = id; }
  abrirFluxoMensagens();
  await carregarConversa(true);
  clearInterval(relogioConversa);
  relogioConversa = setInterval(() => { if (document.visibilityState === 'visible') carregarConversa(); }, 15000);
}

async function carregarConversa(primeira) {
  const id = conversaAberta;
  const alvo = document.getElementById('conteudo-mensagens');
  if (primeira) alvo.innerHTML = '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg></span>Carregando…</div>';
  let d;
  try { d = await api(`/api/mensagens/${id}`); } catch (e) {
    if (primeira) alvo.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-tomada"></use></svg></span>${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
    return;
  }
  if (conversaAberta !== id) return;
  const lista = document.getElementById('chat-lista');
  const noFim = !lista || lista.scrollHeight - lista.scrollTop - lista.clientHeight < 60;
  const rascunho = document.getElementById('chat-texto')?.value || '';
  const html = d.mensagens.map(m => `<div class="msg${m.minha ? ' minha' : ''}">${escapar(m.texto)}
      <small>${tempoAtras(m.created_at)}${!m.minha ? (m.denunciada ? ' · denunciada' : ` · <button onclick="denunciarMensagem(${m.id})">denunciar</button>`) : ''}</small></div>`).join('')
    || '<p class="pista chat-vazio">Diga oi!</p>';
  if (lista && !primeira) {
    if (lista.dataset.n !== String(d.mensagens.length) || lista.querySelector('.enviando')) { lista.innerHTML = html; lista.dataset.n = d.mensagens.length; }
  } else {
    alvo.innerHTML = `<div class="chat">
      <div class="chat-topo">
        <button class="voltar-comunidade" onclick="abrirMensagens()" aria-label="Voltar para as mensagens">←</button>
        <button class="chat-pessoa" onclick="abrirPerfil(${d.pessoa.id})">${bolha(d.pessoa)}<b>${escapar(d.pessoa.nome)}</b></button>
        <button class="acao discreta pequena" onclick="bloquearConversa(${d.pessoa.id}, ${d.bloqueei})">${d.bloqueei ? 'Desbloquear' : 'Bloquear'}</button>
      </div>
      <p class="chat-aviso"><svg class="ic" aria-hidden="true"><use href="#i-cadeado"></use></svg> Não passe telefone, endereço ou redes sociais. Se algo te incomodar, bloqueie e denuncie.</p>
      <div class="chat-lista" id="chat-lista" data-n="${d.mensagens.length}">${html}</div>
      ${d.bloqueei ? '<p class="pista">Você bloqueou este perfil.</p>' : `<form class="chat-escrever" onsubmit="enviarMensagem(event)">
        <textarea id="chat-texto" maxlength="1000" rows="1" placeholder="Escreva uma mensagem…" onkeydown="if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); this.form.requestSubmit(); }"></textarea>
        <button class="acao" id="chat-enviar">Enviar</button></form>`}
    </div>`;
    const campo = document.getElementById('chat-texto');
    if (campo) { campo.value = rascunho; if (!matchMedia('(pointer: coarse)').matches) campo.focus(); }
  }
  const nova = document.getElementById('chat-lista');
  if (primeira || noFim) nova.scrollTop = nova.scrollHeight;
  atualizarSeloMensagens();
}

async function enviarMensagem(evento) {
  evento.preventDefault();
  const campo = document.getElementById('chat-texto');
  const texto = campo.value.trim();
  if (!texto) return;
  const botao = document.getElementById('chat-enviar');
  const lista = document.getElementById('chat-lista');
  lista.querySelector('.chat-vazio')?.remove();
  lista.insertAdjacentHTML('beforeend', `<div class="msg minha enviando">${escapar(texto)}<small>enviando…</small></div>`);
  const provisoria = lista.lastElementChild;
  lista.scrollTop = lista.scrollHeight;
  campo.value = '';
  botao.disabled = true;
  try {
    await postar(`/api/mensagens/${conversaAberta}`, { texto });
    await carregarConversa();
    const atual = document.getElementById('chat-lista');
    atual.scrollTop = atual.scrollHeight;
  } catch (e) {
    provisoria.remove();
    if (!campo.value) campo.value = texto;
    avisoSim(e.daApi || SEM_SERVIDOR);
  }
  botao.disabled = false;
  campo.focus();
}

async function bloquearConversa(id, bloqueado) {
  if (!bloqueado && !await confirmar('Bloquear este perfil? Vocês não vão conseguir mandar mensagens um para o outro.', { sim: 'Bloquear', perigo: true })) return;
  try { await postar(`/api/mensagens/${id}/bloquear`); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  if (conversaAberta === id) carregarConversa(true);
}

async function denunciarMensagem(id) {
  if (!await confirmar('Denunciar esta mensagem? A equipe vai ler.', { sim: 'Denunciar' })) return;
  try { avisoSim((await postar(`/api/mensagens/denunciar/${id}`)).message); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  carregarConversa(true);
}

async function desenharPreferenciaMensagens() {
  const alvo = document.getElementById('painel-mensagens');
  let d;
  try { d = await api('/api/mensagens/preferencia'); } catch (e) { alvo.innerHTML = ''; return; }
  const opcoes = [['todos', 'Todo mundo'], ['seguindo', 'Só quem eu sigo'], ['ninguem', 'Ninguém']];
  const opcoesNotas = [['todos', 'Todo mundo'], ['amigos', 'Só amigos (quem eu sigo e me segue)'], ['eu', 'Só eu']];
  alvo.innerHTML = `<div class="rotulo-modal">Privacidade</div>
    <label class="linha-aviso"><span>Quem pode me mandar mensagem</span>
      <select onchange="salvarPreferenciaMensagens(this.value)">${opcoes.map(([v, t]) => `<option value="${v}"${d.quem === v ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
    <label class="linha-aviso"><span>Quem vê minhas notas<small class="pista" style="display:block;margin:2px 0 0">Nota TRI na comunidade e nome no ranking do Desafio. Redações só você vê.</small></span>
      <select onchange="salvarPreferenciaNotas(this.value)">${opcoesNotas.map(([v, t]) => `<option value="${v}"${d.notas === v ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
    ${d.bloqueados.length ? `<small class="pista">Bloqueados:</small>${d.bloqueados.map(b => `<div class="linha-aviso"><span>${escapar(b.nome)}</span>
      <button class="acao discreta pequena" onclick="bloquearConversa(${b.id}, true).then(desenharPreferenciaMensagens)">Desbloquear</button></div>`).join('')}` : ''}`;
}

async function salvarPreferenciaNotas(notas) {
  try { await api('/api/mensagens/preferencia', { method: 'PUT', body: JSON.stringify({ notas }) }); avisoSim('Pronto, salvo.'); }
  catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

async function salvarPreferenciaMensagens(quem) {
  try { await api('/api/mensagens/preferencia', { method: 'PUT', body: JSON.stringify({ quem }) }); avisoSim('Pronto, salvo.'); }
  catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

async function seguirPerfil(id) {
  if (!usuarioLogado) return abrirConta('entrar');
  try {
    const r = await fetch(`${API_URL}/api/perfil/${id}/seguir`, { method: 'POST', headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    perfilAberto.perfil.sigo = dados.sigo;
    perfilAberto.perfil.seguidores = dados.seguidores;
    desenharPaginaPerfil();
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
  }
}

function verSeguidores(id, lista) {
  abrirListaPessoas(lista === 'seguidores' ? 'Seguidores' : 'Seguindo', async () => {
    const r = await fetch(`${API_URL}/api/perfil/${id}/${lista}`, { headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    return dados.pessoas;
  });
}

async function abrirListaPessoas(titulo, buscar) {
  document.getElementById('titulo-pessoas').textContent = titulo;
  const lista = document.getElementById('lista-pessoas');
  lista.innerHTML = '<div class="vazio">Carregando…</div>';
  abrirModal('modal-pessoas');
  try {
    const pessoas = await buscar();
    lista.innerHTML = pessoas.length ? pessoas.map(p => `
      <button class="pessoa" onclick="fecharModal('modal-pessoas'); abrirPerfil(${Number(p.id)})">
        <span class="bolha-autor">${p.foto ? `<img src="${escapar(urlImagem(p.foto))}" alt="">` : escapar((p.nome || '?').charAt(0).toUpperCase())}</span>
        <span><b>${escapar(p.nome)}</b>${p.detalhe ? `<small>${escapar(p.detalhe)}</small>` : ''}</span>
      </button>`).join('') : '<div class="vazio">Ninguém por aqui ainda.</div>';
  } catch (e) {
    lista.innerHTML = `<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  }
}
