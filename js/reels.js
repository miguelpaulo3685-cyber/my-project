// ===================== REELS =====================
// Vídeos curtos de resolução de questões e dicas, num feed vertical como o
// do TikTok. Os vídeos ficam no YouTube (modo de privacidade aprimorada) ou
// no TikTok (player oficial de incorporação). Só o reel que está na tela carrega o player; os
// outros mostram só a capa, para o celular não baixar vários vídeos de uma vez.
const FILTROS_REELS = [
  { id: 'todos', nome: 'Todos' }, { id: 'series', nome: '<svg class="ic" aria-hidden="true"><use href="#i-tv"></use></svg> Séries' }, { id: 'resolucao', nome: 'Resoluções', tipo: 'resolucao' }, { id: 'dica', nome: 'Dicas', tipo: 'dica' },
  { id: 'linguagens', nome: 'Linguagens', area: 'linguagens' }, { id: 'humanas', nome: 'Humanas', area: 'humanas' },
  { id: 'natureza', nome: 'Natureza', area: 'natureza' }, { id: 'matematica', nome: 'Matemática', area: 'matematica' },
  { id: 'redacao', nome: 'Redação', area: 'redacao' }, { id: 'salvos', nome: '<svg class="ic" aria-hidden="true"><use href="#i-marcador"></use></svg> Salvos' }
];
const NOME_AREA_REEL = { linguagens: 'Linguagens', humanas: 'Humanas', natureza: 'Natureza', matematica: 'Matemática', redacao: 'Redação' };
let reels = [];
let filtroReels = 'todos';
let maisReels = false;
let carregandoReels = false;
let somReels = false;
let observadorReels = null;
let reelAtivo = null;
let moderadorReels = false;
let pendentesReels = 0;
let relogioAssistido = null;
let serieAberta = null;
let autorAberto = null;
let seriesCarregadas = [];

const capaDoReel = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const capaEmPe = id => `https://i.ytimg.com/vi/${id}/oar2.jpg`;
const playerDoReel = r => r.plataforma === 'tiktok'
  ? `https://www.tiktok.com/player/v1/${r.youtube_id}?autoplay=1&loop=1&music_info=0&description=0&rel=0&controls=1&progress_bar=1&play_button=1&volume_control=1&fullscreen_button=0&timestamp=0&closed_caption=0`
  : `https://www.youtube-nocookie.com/embed/${r.youtube_id}?autoplay=1&mute=${somReels ? 0 : 1}&playsinline=1&loop=1&playlist=${r.youtube_id}&rel=0&modestbranding=1&controls=0&disablekb=1&fs=0&iv_load_policy=3&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
const nomeDaPlataforma = r => (r.plataforma === 'tiktok' ? 'TikTok' : 'YouTube');

function medirTopo() {
  document.documentElement.style.setProperty('--altura-topo', document.querySelector('.topo').offsetHeight + 'px');
}
addEventListener('resize', medirTopo);

function abrirReels() {
  medirTopo();
  desenharFiltrosReels();
  carregarReels(true);
}

function desenharFiltrosReels() {
  const filtros = [...FILTROS_REELS, ...(moderadorReels && (pendentesReels || filtroReels === 'pendentes') ? [{ id: 'pendentes', nome: `<svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg> Para aprovar (${pendentesReels})` }] : [])];
  const naSerie = serieAberta && filtroReels === `serie:${serieAberta.id}`;
  document.getElementById('filtros-reels').innerHTML = filtros.map(f =>
    `<button aria-pressed="${f.id === filtroReels || (naSerie && f.id === 'series')}" onclick="filtrarReels('${f.id}')">${f.nome}</button>`).join('')
    + (naSerie ? `<button aria-pressed="true" onclick="filtrarReels('series')"><svg class="ic" aria-hidden="true"><use href="#i-tv"></use></svg> ${escapar(serieAberta.titulo)} ✕</button>` : '')
    + (autorAberto && filtroReels === `autor:${autorAberto.id}` ? `<button aria-pressed="true" onclick="filtrarReels('todos')"><svg class="ic" aria-hidden="true"><use href="#i-usuario"></use></svg> ${escapar(autorAberto.nome)} ✕</button>` : '');
}

function filtrarReels(id) {
  if (id === 'salvos' && !usuarioLogado) return abrirConta('entrar');
  filtroReels = id;
  abrirReels();
}

async function carregarReels(doComeco) {
  const modoSeries = filtroReels === 'series';
  document.getElementById('lista-series').classList.toggle('escondido', !modoSeries);
  document.getElementById('reels-corpo').classList.toggle('escondido', modoSeries);
  if (modoSeries) { pararReels(); return desenharSeries(); }
  if (carregandoReels) return;
  carregandoReels = true;
  const lista = document.getElementById('reels-lista');
  if (doComeco) { reels = []; pararReels(); lista.scrollTop = 0; lista.innerHTML = '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg></span>Carregando reels…</div>'; }
  const f = FILTROS_REELS.find(x => x.id === filtroReels) || {};
  const busca = new URLSearchParams();
  if (f.tipo) busca.set('tipo', f.tipo);
  if (f.area) busca.set('area', f.area);
  if (!doComeco && reels.length) busca.set('antes', reels[reels.length - 1].id);
  if (filtroReels.startsWith('serie:')) busca.set('serie', filtroReels.slice(6));
  if (filtroReels.startsWith('autor:')) busca.set('autor', filtroReels.slice(6));
  try {
    const rota = { salvos: '/salvos', pendentes: '/pendentes' }[filtroReels] || '';
    const r = await fetch(`${API_URL}/api/reels${rota}?${busca}`, { headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    moderadorReels = dados.moderador;
    const mudouFila = pendentesReels !== dados.pendentes;
    pendentesReels = dados.pendentes || 0;
    if (mudouFila) desenharFiltrosReels();
    const novo = document.getElementById('novo-reel');
    novo.classList.toggle('escondido', !usuarioLogado);
    novo.textContent = dados.moderador ? '＋ Novo reel' : '＋ Enviar reel';
    maisReels = dados.mais;
    const novos = dados.reels;
    reels.push(...novos);
    if (doComeco) lista.innerHTML = '';
    if (!reels.length) {
      lista.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-claquete"></use></svg></span>${filtroReels === 'pendentes' ? 'Nenhum reel esperando aprovação.'
        : filtroReels === 'salvos'
        ? 'Você ainda não salvou nenhum reel. Toque em <svg class="ic" aria-hidden="true"><use href="#i-marcador"></use></svg> para guardar os que quiser rever.'
        : 'Nenhum reel aqui ainda. Em breve tem resolução de questão e dica rápida!'}</div>`;
      atualizarSetasReel();
      return;
    }
    lista.insertAdjacentHTML('beforeend', novos.map(htmlDoReel).join(''));
    if (reelParaAbrir) {
      const i = reels.findIndex(x => x.id === reelParaAbrir);
      if (i > 0) lista.scrollTop = i * lista.clientHeight;
      reelParaAbrir = null;
    }
    observarReels();
    atualizarSetasReel();
  } catch (e) {
    if (doComeco) lista.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-tomada"></use></svg></span>${escapar(e.daApi || SEM_SERVIDOR)}<br>
      <button class="acao" style="margin:18px auto 0" onclick="carregarReels(true)">Tentar de novo</button></div>`;
  } finally {
    carregandoReels = false;
  }
}

const icone = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICONES_REEL = {
  curtir: '<path d="M12 20.5s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.8a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10-7.5 10z"/>',
  salvar: '<path d="M6.5 3.5h11v17l-5.5-4-5.5 4z"/>',
  compartilhar: '<path d="M4 12v7.5h16V12M12 3.5v12M7.5 8 12 3.5 16.5 8"/>',
  comentar: '<path d="M20.5 11.5a8 8 0 0 1-11.7 7.1L3.5 20l1.4-4.9A8 8 0 1 1 20.5 11.5z"/>',
  apagar: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>'
};

function htmlDoReel(r) {
  const preenchido = (ligado, d) => icone(d).replace('fill="none"', `fill="${ligado ? 'currentColor' : 'none'}"`);
  return `<section class="reel" data-id="${r.id}" aria-label="${escapar(r.titulo)}">
    <div class="reel-quadro">
      ${r.plataforma === 'tiktok' ? '<div class="capa-tiktok" aria-hidden="true">TikTok</div>' : `<img src="${escapar(capaEmPe(r.youtube_id))}" alt="" ${reels.indexOf(r) < 2 ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="if (this.src.includes('oar2')) this.src = '${escapar(capaDeitada(r.youtube_id))}'; else { this.onerror = null; this.src = '${escapar(capaDoReel(r.youtube_id))}'; }">`}
      <button class="reel-play" onclick="tocarReel(${r.id})" aria-label="Assistir">${icone('<path d="m8 5 11 7-11 7z" fill="currentColor"/>')}</button>
    </div>
    <div class="reel-info">
      <div class="reel-legenda">
        ${r.original ? '<span class="selo-reel original">✦ Original M&amp;M</span>' : ''}${r.serie_id ? `<button class="selo-reel serie" onclick="abrirSerie(${r.serie_id}, ${r.id})"><svg class="ic" aria-hidden="true"><use href="#i-tv"></use></svg> ${escapar(r.serie_titulo || 'Série')} · Ep. ${r.episodio}</button>` : ''}
        <span class="selo-reel">${r.tipo === 'resolucao' ? 'Resolução' : 'Dica'}</span>${r.area ? `<span class="selo-reel">${escapar(NOME_AREA_REEL[r.area] || '')}</span>` : ''}
        <b>${escapar(r.titulo)}</b>
        ${r.descricao ? `<p>${escapar(r.descricao)}</p>` : ''}
        ${r.canal ? `<small class="canal-reel">▶ ${escapar(r.canal)} · ${nomeDaPlataforma(r)}</small>` : ''}
        ${r.status === 'pendente' && r.enviado_por ? `<small class="canal-reel"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg> Enviado por ${escapar(r.enviado_por)} · esperando aprovação</small>`
          : r.status === 'pendente' && r.meu ? '<small class="canal-reel"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg> Seu reel · esperando aprovação</small>' : ''}
      </div>
      <div class="reel-lado">
        <button class="${r.curti ? 'ligado' : ''}" onclick="alternarReel(${r.id}, 'curtir', this)" aria-pressed="${r.curti}" aria-label="Curtir">${preenchido(r.curti, ICONES_REEL.curtir)}</button>
        <small data-curtidas="${r.id}">${r.curtidas}</small>
        <button class="salvo ${r.salvei ? 'ligado' : ''}" onclick="alternarReel(${r.id}, 'salvar', this)" aria-pressed="${r.salvei}" aria-label="Salvar">${preenchido(r.salvei, ICONES_REEL.salvar)}</button>
        <button class="so-celular" onclick="abrirComentarios(${r.id})" aria-label="Comentários">${icone(ICONES_REEL.comentar)}</button>
        <small class="so-celular" data-comentarios="${r.id}">${r.comentarios || 0}</small>
        <button onclick="compartilharReel(${r.id})" aria-label="Compartilhar">${icone(ICONES_REEL.compartilhar)}</button>
        ${r.status === 'pendente' && moderadorReels ? `
          <button class="aprovar" onclick="decidirReel(${r.id}, 'aprovar')" aria-label="Aprovar">${icone('<path d="m5 12.5 4.5 4.5L19 7.5"/>')}</button>
          <button class="recusar" onclick="decidirReel(${r.id}, 'recusar')" aria-label="Recusar">${icone('<path d="M6 6l12 12M18 6 6 18"/>')}</button>`
          : `${moderadorReels ? `<button onclick="abrirSerieDoReel(${r.id})" aria-label="Pôr numa série" title="Pôr numa série"><svg class="ic" aria-hidden="true"><use href="#i-tv"></use></svg></button>` : ''}
            ${r.meu || moderadorReels ? `<button onclick="apagarReel(${r.id})" aria-label="Apagar reel">${icone(ICONES_REEL.apagar)}</button>` : ''}`}
      </div>
    </div>
  </section>`;
}

function observarReels() {
  if (observadorReels) observadorReels.disconnect();
  const lista = document.getElementById('reels-lista');
  observadorReels = new IntersectionObserver(entradas => {
    for (const e of entradas) {
      const id = Number(e.target.dataset.id);
      if (e.intersectionRatio >= 0.3) {
        tocarReel(id);
        if (maisReels && id === reels[reels.length - 1].id) carregarReels(false);
      } else if (reelAtivo === id && e.intersectionRatio === 0) pararReels();
    }
  }, { root: lista, threshold: [0, 0.3] });
  lista.querySelectorAll('.reel').forEach(el => observadorReels.observe(el));
}

function tocarReel(id) {
  if (reelAtivo === id) return;
  pararReels();
  const el = document.querySelector(`.reel[data-id="${id}"]`);
  const r = reels.find(x => x.id === id);
  if (!el || !r) return;
  reelAtivo = id;
  el.classList.add('tocando');
  agendarComentarios(id);
  clearTimeout(relogioAssistido);
  if (usuarioLogado && !r.assistido) relogioAssistido = setTimeout(() => {
    if (reelAtivo !== id) return;
    r.assistido = true;
    postar(`/api/reels/${id}/assistido`).catch(() => {});
  }, 8000);
  el.querySelector('.reel-play').remove();
  const quadro = el.querySelector('.reel-quadro');
  quadro.insertAdjacentHTML('afterbegin', `<iframe ${r.plataforma === 'tiktok' ? '' : 'class="yt" '}src="${escapar(playerDoReel(r))}" title="${escapar(r.titulo)}"
    allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`);
  if (r.plataforma !== 'tiktok') {
    quadro.insertAdjacentHTML('beforeend', `<div class="reel-toque" onclick="toqueNoReel(${id})" aria-hidden="true"></div>`);
    escutarPlayer(quadro.querySelector('iframe'));
  } else quadro.querySelector('iframe').style.pointerEvents = 'auto';
  reelPausado = false;
  estadoReel = null;
  if (!somReels && r.plataforma !== 'tiktok') quadro.insertAdjacentHTML('beforeend', '<button class="reel-som" onclick="ligarSomReels()"><svg class="ic" aria-hidden="true"><use href="#i-mudo"></use></svg> Ativar som</button>');
}

// Toque no vídeo: o primeiro liga o som; depois, pausa e continua.
// Pausado, a capa cobre o vídeo (no iPhone o YouTube põe os próprios botões
// por cima do vídeo parado) e fica só o ▶ no meio.
let reelPausado = false;
let estadoReel = null;
function toqueNoReel(id) {
  if (reelAtivo !== id) return;
  if (!somReels) return ligarSomReels();
  const quadro = document.querySelector(`.reel[data-id="${id}"] .reel-quadro`);
  const player = quadro?.querySelector('iframe');
  if (!player) return;
  reelPausado = !reelPausado;
  player.contentWindow.postMessage(JSON.stringify({ event: 'command', func: reelPausado ? 'pauseVideo' : 'playVideo', args: [] }), '*');
  quadro.classList.toggle('pausado', reelPausado);
  quadro.querySelector('.reel-pausa')?.remove();
  if (reelPausado) quadro.insertAdjacentHTML('beforeend', `<div class="reel-pausa">${icone('<path d="m8 5 11 7-11 7z" fill="currentColor"/>')}</div>`);
  else setTimeout(() => reelAtivo === id && avaliarPlayer(), 1200);
}

// O player do YouTube avisa quando toca ou para. Se ele parou sem a pessoa ter
// pausado (o iPhone não deixa começar com som sozinho), a camada de toque sai
// da frente e o toque vai direto para o ▶ do próprio YouTube.
function escutarPlayer(iframe) {
  const pedir = () => { try { iframe.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: reelAtivo, channel: 'widget' }), '*'); } catch (e) {} };
  iframe.addEventListener('load', () => { pedir(); setTimeout(pedir, 600); setTimeout(pedir, 2000); });
}
addEventListener('message', e => {
  if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin) || !reelAtivo) return;
  const player = document.querySelector(`.reel[data-id="${reelAtivo}"] iframe.yt`);
  if (!player || e.source !== player.contentWindow) return;
  let d;
  try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (erro) { return; }
  const estado = d && (d.event === 'onStateChange' ? d.info : d.info && d.info.playerState);
  if (typeof estado !== 'number') return;
  estadoReel = estado;
  avaliarPlayer();
});
function avaliarPlayer() {
  const quadro = reelAtivo && document.querySelector(`.reel[data-id="${reelAtivo}"] .reel-quadro`);
  if (!quadro || estadoReel === null) return;
  const tocando = estadoReel === 1 || estadoReel === 3;
  quadro.classList.toggle('travado', !tocando && !reelPausado);
}

function pararReels() {
  clearTimeout(relogioAssistido);
  const el = reelAtivo && document.querySelector(`.reel[data-id="${reelAtivo}"]`);
  if (el) {
    const r = reels.find(x => x.id === reelAtivo);
    el.querySelector('iframe')?.remove();
    el.querySelector('.reel-som')?.remove();
    el.querySelector('.reel-toque')?.remove();
    el.querySelector('.reel-pausa')?.remove();
    el.querySelector('.reel-quadro').classList.remove('pausado', 'travado');
    el.classList.remove('tocando');
    if (r && !el.querySelector('.reel-play')) {
      el.querySelector('.reel-quadro > img, .capa-tiktok').insertAdjacentHTML('afterend',
        `<button class="reel-play" onclick="tocarReel(${r.id})" aria-label="Assistir">${icone('<path d="m8 5 11 7-11 7z" fill="currentColor"/>')}</button>`);
    }
  }
  reelAtivo = null;
}

function ligarSomReels() {
  somReels = true;
  const id = reelAtivo;
  pararReels();
  if (id) tocarReel(id);
}

async function alternarReel(id, acao, botao) {
  if (!usuarioLogado) return abrirConta('entrar');
  try {
    const r = await fetch(`${API_URL}/api/reels/${id}/${acao}`, { method: 'POST', headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    const reel = reels.find(x => x.id === id);
    if (acao === 'curtir') { reel.curti = dados.ligado; reel.curtidas = dados.curtidas; document.querySelector(`[data-curtidas="${id}"]`).textContent = dados.curtidas; }
    else reel.salvei = dados.ligado;
    botao.classList.toggle('ligado', dados.ligado);
    botao.setAttribute('aria-pressed', dados.ligado);
    botao.querySelector('svg').setAttribute('fill', dados.ligado ? 'currentColor' : 'none');
    if (acao === 'salvar') avisoSim(dados.ligado ? 'Salvo! Veja em "Salvos".' : 'Removido dos salvos.');
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
  }
}

async function compartilharReel(id) {
  const r = reels.find(x => x.id === id);
  const link = r.link || `https://youtube.com/shorts/${r.youtube_id}`;
  if (navigator.share) {
    try { await navigator.share({ title: r.titulo, text: `${r.titulo} · M&M Estudos`, url: link }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(link); avisoSim('Link copiado!'); }
  catch (e) { avisoSim(link); }
}

async function apagarReel(id) {
  const r0 = reels.find(x => x.id === id);
  const aviso = r0 && r0.meu ? 'Apagar este reel? Ele sai dos Reels e do seu perfil.' : 'Apagar este reel do site?';
  if (!await confirmar(`${aviso} O vídeo continua no ${r0 ? nomeDaPlataforma(r0) : 'YouTube'}.`, { sim: 'Apagar', perigo: true })) return;
  try {
    const r = await fetch(`${API_URL}/api/reels/${id}`, { method: 'DELETE', headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    carregarReels(true);
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
  }
}

const pareceTiktok = link => { try { return /(^|\.)tiktok\.com$/.test(new URL(link.trim()).hostname); } catch (e) { return false; } };

function idDoYoutube(link) {
  try {
    const url = new URL(link.trim());
    const host = url.hostname.replace(/^(www\.|m\.)/, '');
    let id = null;
    if (host === 'youtu.be') id = url.pathname.slice(1).split('/')[0];
    else if (host === 'youtube.com') { const m = url.pathname.match(/^\/(shorts|embed|live)\/([^/]+)/); id = m ? m[2] : url.searchParams.get('v'); }
    return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
  } catch (e) { return null; }
}

async function decidirReel(id, acao) {
  if (acao === 'recusar' && !await confirmar('Recusar este reel? Ele some da fila e quem enviou é avisado.', { sim: 'Recusar', perigo: true })) return;
  try {
    const r = await fetch(`${API_URL}/api/reels/${id}/${acao}`, { method: 'POST', headers: cabecalhoAuth() });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    avisoSim(dados.message);
    carregarReels(true);
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
  }
}

async function desenharSeries() {
  const alvo = document.getElementById('lista-series');
  alvo.innerHTML = '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg></span>Carregando séries…</div>';
  let d;
  try { d = await api('/api/reels/series'); } catch (e) {
    alvo.innerHTML = `<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-tomada"></use></svg></span>${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return;
  }
  seriesCarregadas = d.series;
  const capa = s => !s.capa_id ? '<div class="capa-tiktok">Em breve</div>'
    : s.capa_plataforma === 'tiktok' ? '<div class="capa-tiktok">TikTok</div>'
    : `<img src="${escapar(capaDeitada(s.capa_id))}" alt="" loading="lazy" onerror="this.onerror=null; this.src='${escapar(capaDoReel(s.capa_id))}'">`;
  const cartao = (s, continuar) => `<article class="cartao-serie">
    <button class="capa-serie" onclick="abrirSerie(${s.id}, ${continuar ? s.proximo_id : 'null'})" aria-label="Assistir ${escapar(s.titulo)}">${capa(s)}
      ${s.original ? '<span class="selo-reel original">✦ Original M&amp;M</span>' : ''}
      ${s.assistidos ? `<i class="progresso-serie" style="width:${Math.round(s.assistidos / Math.max(1, s.episodios) * 100)}%"></i>` : ''}</button>
    <div class="info-serie">
      <b>${escapar(s.titulo)}</b>
      <small>${plural(s.episodios, 'episódio', 'episódios')}${s.area ? ` · ${escapar(NOME_AREA_REEL[s.area] || '')}` : ''}${s.assistidos ? ` · ${s.assistidos} visto${s.assistidos > 1 ? 's' : ''}` : ''}</small>
      ${s.descricao ? `<p>${escapar(s.descricao)}</p>` : ''}
      <div class="acoes-serie">
        ${s.episodios ? `<button class="acao pequena" onclick="abrirSerie(${s.id}, ${s.proximo_id && s.assistidos ? s.proximo_id : 'null'})">${
          s.assistidos && s.proximo_id ? `▶ Continuar: ep. ${s.proximo_episodio}` : s.assistidos ? '↺ Ver de novo' : '▶ Assistir do início'}</button>` : ''}
        ${moderadorReels ? `<button class="acao discreta pequena" onclick="editarSerie(${s.id})">Editar</button>` : ''}
      </div>
    </div></article>`;
  alvo.innerHTML = `${d.continuar.length ? `<h2 class="titulo-series">Continuar assistindo</h2>
      <div class="grade-series">${d.continuar.map(s => cartao(s, true)).join('')}</div>` : ''}
    <h2 class="titulo-series">Séries ${moderadorReels ? '<button class="acao discreta pequena" onclick="editarSerie(null)">＋ Nova série</button> <button class="acao discreta pequena" onclick="abrirCanais()"><svg class="ic" aria-hidden="true"><use href="#i-antena"></use></svg> Canais automáticos</button>' : ''}</h2>
    ${d.series.length ? `<div class="grade-series">${d.series.map(s => cartao(s, false)).join('')}</div>`
      : '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-tv"></use></svg></span>As primeiras séries estão chegando: aulas em episódios curtos, na ordem certa.</div>'}
    ${usuarioLogado ? '' : '<p class="pista">Entre na sua conta para o site lembrar em que episódio você parou.</p>'}`;
}

function abrirReelsDoPerfil(usuarioId, reelId) {
  autorAberto = { id: usuarioId, nome: perfilAberto?.perfil?.nome || 'Perfil' };
  reelParaAbrir = reelId;
  filtroReels = `autor:${usuarioId}`;
  irPara('reels');
}

function abrirSerie(id, reelId) {
  const s = seriesCarregadas.find(x => x.id === id);
  const r = reels.find(x => x.serie_id === id);
  serieAberta = { id, titulo: s ? s.titulo : (r && r.serie_titulo) || 'Série' };
  reelParaAbrir = reelId || null;
  filtroReels = `serie:${id}`;
  if (document.getElementById('tela-reels').classList.contains('escondido')) irPara('reels');
  abrirReels();
}

async function editarSerie(id) {
  const s = id ? seriesCarregadas.find(x => x.id === id) : { titulo: '', descricao: '', original: false, area: '' };
  const fundo = document.createElement('div');
  fundo.className = 'fundo-modal';
  fundo.innerHTML = `<form class="modal form-serie" onsubmit="salvarSerie(event, ${id || 'null'})">
    <div class="modal-topo"><h2>${id ? 'Editar série' : 'Nova série'}</h2><button type="button" class="btn-sair" onclick="this.closest('.fundo-modal').remove()" aria-label="Fechar">✕</button></div>
    <label>Nome<input name="titulo" maxlength="80" required value="${escapar(s.titulo)}" placeholder="Ex.: Funções em 5 episódios"></label>
    <label>Descrição<textarea name="descricao" maxlength="300" rows="3">${escapar(s.descricao || '')}</textarea></label>
    <label>Área<select name="area"><option value="">Várias</option>${Object.entries(NOME_AREA_REEL).map(([v, n]) => `<option value="${v}"${v === s.area ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
    <label class="caixa"><input type="checkbox" name="original"${s.original ? ' checked' : ''}> Selo <b>Original M&amp;M</b> (vídeos gravados por vocês)</label>
    <p class="pista">Para pôr vídeos na série, toque em <svg class="ic" aria-hidden="true"><use href="#i-tv"></use></svg> ao lado de cada reel.</p>
    <div class="botoes-visita"><button class="acao" type="submit">Salvar</button>
      ${id ? `<button class="acao discreta" type="button" onclick="apagarSerie(${id}, this)">Apagar série</button>` : ''}</div>
    <div class="recado-serie"></div></form>`;
  document.body.appendChild(fundo);
}

async function salvarSerie(ev, id) {
  ev.preventDefault();
  const f = ev.target;
  const corpo = { titulo: f.titulo.value, descricao: f.descricao.value, area: f.area.value || null, original: f.original.checked };
  try {
    await api(id ? `/api/reels/series/${id}` : '/api/reels/series', { method: id ? 'PUT' : 'POST', body: JSON.stringify(corpo) });
    f.closest('.fundo-modal').remove();
    desenharSeries();
  } catch (e) { f.querySelector('.recado-serie').innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; }
}

async function apagarSerie(id, botao) {
  if (!await confirmar('Apagar a série? Os vídeos continuam no site como reels avulsos.', { sim: 'Apagar', perigo: true })) return;
  try { await api(`/api/reels/series/${id}`, { method: 'DELETE' }); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  botao.closest('.fundo-modal').remove();
  desenharSeries();
}

async function abrirCanais() {
  const fundo = document.createElement('div');
  fundo.className = 'fundo-modal';
  fundo.innerHTML = `<div class="modal form-serie">
    <div class="modal-topo"><h2><svg class="ic" aria-hidden="true"><use href="#i-antena"></use></svg> Canais automáticos</h2><button type="button" class="btn-sair" onclick="this.closest('.fundo-modal').remove()" aria-label="Fechar">✕</button></div>
    <p class="pista">De 3 em 3 horas o site confere estes canais do YouTube. Cada Short novo entra na fila de aprovação dos Reels,
      ou direto no ar se o canal for de confiança. Só YouTube: o TikTok não deixa conferir sozinho.</p>
    <div class="lista-canais"><div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg></span>Carregando…</div></div>
    <form onsubmit="adicionarCanal(event)">
      <label>Link do canal<input name="link" required placeholder="https://www.youtube.com/@nomedocanal"></label>
      <label>Os vídeos são<select name="tipo"><option value="resolucao">Resoluções de questões</option><option value="dica">Dicas</option></select></label>
      <label>Área<select name="area"><option value="">Várias</option>${Object.entries(NOME_AREA_REEL).map(([v, n]) => `<option value="${v}">${n}</option>`).join('')}</select></label>
      <label class="caixa"><input type="checkbox" name="direto"> Publicar direto, sem passar pela fila (só para canal de confiança)</label>
      <div class="botoes-visita"><button class="acao" type="submit">Adicionar canal</button>
        <button class="acao discreta" type="button" onclick="buscarCanaisAgora(this)">Buscar agora</button></div>
    </form>
    <div class="recado-serie"></div></div>`;
  document.body.appendChild(fundo);
  desenharCanais();
}

async function desenharCanais() {
  const alvo = document.querySelector('.lista-canais');
  if (!alvo) return;
  let d;
  try { d = await api('/api/reels/canais'); } catch (e) {
    alvo.innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return;
  }
  alvo.innerHTML = d.canais.length ? d.canais.map(c => `<div class="linha-canal">
      <div><b>${escapar(c.nome)}</b><small>${c.tipo === 'resolucao' ? 'Resoluções' : 'Dicas'}${c.area ? ` · ${escapar(NOME_AREA_REEL[c.area] || '')}` : ''}
        · ${c.direto ? 'direto no ar' : 'pela fila'} · ${plural(c.reels, 'reel', 'reels')}${c.ultimo_erro ? ` · <svg class="ic" aria-hidden="true"><use href="#i-alerta"></use></svg> ${escapar(c.ultimo_erro)}` : ''}</small></div>
      <button class="acao discreta pequena" onclick="removerCanal(${c.id})">Remover</button></div>`).join('')
    : '<p class="pista">Nenhum canal ainda. Comece por canais de professores de cursinho que postam Shorts de questões do ENEM.</p>';
}

async function adicionarCanal(ev) {
  ev.preventDefault();
  const f = ev.target, recado = f.closest('.modal').querySelector('.recado-serie'), botao = f.querySelector('[type=submit]');
  botao.disabled = true; recado.innerHTML = '<div class="recado">Procurando o canal…</div>';
  try {
    const r = await api('/api/reels/canais', { method: 'POST', body: JSON.stringify({ link: f.link.value, tipo: f.tipo.value, area: f.area.value || null, direto: f.direto.checked }) });
    recado.innerHTML = `<div class="recado bom">${escapar(r.message)}</div>`;
    f.reset(); desenharCanais();
  } catch (e) { recado.innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; }
  botao.disabled = false;
}

async function removerCanal(id) {
  if (!await confirmar('Parar de buscar vídeos deste canal? Os que já entraram continuam no site.', { sim: 'Remover', perigo: true })) return;
  try { await api(`/api/reels/canais/${id}`, { method: 'DELETE' }); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  desenharCanais();
}

async function buscarCanaisAgora(botao) {
  const recado = botao.closest('.modal').querySelector('.recado-serie');
  botao.disabled = true; recado.innerHTML = '<div class="recado">Conferindo os canais…</div>';
  try { const r = await api('/api/reels/canais/buscar', { method: 'POST' }); recado.innerHTML = `<div class="recado bom">${escapar(r.message)}</div>`; desenharCanais(); }
  catch (e) { recado.innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; }
  botao.disabled = false;
}

async function abrirSerieDoReel(reelId) {
  const r = reels.find(x => x.id === reelId);
  let d;
  try { d = await api('/api/reels/series'); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  seriesCarregadas = d.series;
  if (!d.series.length) { avisoSim('Crie uma série primeiro, no filtro Séries.'); return; }
  const fundo = document.createElement('div');
  fundo.className = 'fundo-modal';
  fundo.innerHTML = `<form class="modal form-serie" onsubmit="salvarSerieDoReel(event, ${reelId})">
    <div class="modal-topo"><h2>Série do reel</h2><button type="button" class="btn-sair" onclick="this.closest('.fundo-modal').remove()" aria-label="Fechar">✕</button></div>
    <p class="pista">${escapar(r ? r.titulo : '')}</p>
    <label>Série<select name="serie"><option value="">Nenhuma (reel avulso)</option>${d.series.map(s =>
      `<option value="${s.id}"${r && r.serie_id === s.id ? ' selected' : ''}>${escapar(s.titulo)}${s.original ? ' ✦' : ''}</option>`).join('')}</select></label>
    <label>Episódio<input name="episodio" type="number" min="1" max="999" value="${r && r.episodio ? r.episodio : ''}" placeholder="Em branco: vira o último"></label>
    <button class="acao" type="submit">Salvar</button>
    <div class="recado-serie"></div></form>`;
  document.body.appendChild(fundo);
}

async function salvarSerieDoReel(ev, reelId) {
  ev.preventDefault();
  const f = ev.target;
  try {
    const d = await api(`/api/reels/${reelId}/serie`, { method: 'PUT',
      body: JSON.stringify({ serie_id: f.serie.value ? Number(f.serie.value) : null, episodio: f.episodio.value || null }) });
    f.closest('.fundo-modal').remove();
    avisoSim(d.message);
    const r = reels.find(x => x.id === reelId);
    if (r) {
      const s = seriesCarregadas.find(x => x.id === d.serie_id);
      Object.assign(r, { serie_id: d.serie_id, episodio: d.episodio, serie_titulo: s ? s.titulo : null, original: s ? s.original : false });
      const el = document.querySelector(`.reel[data-id="${reelId}"]`);
      if (el && reelAtivo !== reelId) el.outerHTML = htmlDoReel(r);
      observarReels();
    }
  } catch (e) { f.querySelector('.recado-serie').innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; }
}

function abrirNovoReel() {
  infoPedida = null;
  document.getElementById('titulo-modal-reel').textContent = moderadorReels ? 'Novo reel' : 'Enviar reel';
  document.getElementById('publicar-reel').textContent = moderadorReels ? 'Publicar' : 'Enviar para aprovação';
  for (const id of ['reel-link', 'reel-titulo', 'reel-descricao']) document.getElementById(id).value = '';
  document.getElementById('reel-area').value = '';
  document.getElementById('recado-reel').innerHTML = '';
  document.getElementById('previa-reel').innerHTML = '';
  abrirModal('modal-reel');
  document.getElementById('reel-link').focus();
}

let infoPedida = null;
async function previaDoReel() {
  const link = document.getElementById('reel-link').value;
  const tiktok = pareceTiktok(link);
  const id = idDoYoutube(link) || (tiktok ? link.trim() : null);
  const previa = document.getElementById('previa-reel');
  previa.innerHTML = !link.trim() ? ''
    : id ? `${tiktok ? '<div class="capa-tiktok pequena">TikTok</div>' : `<img src="${escapar(capaDoReel(id))}" alt="Capa do vídeo">`}<small id="canal-previa">Buscando título e canal…</small>`
    : '<small style="color:var(--errado)">Esse link não parece ser de um vídeo do YouTube ou do TikTok.</small>';
  if (!id || id === infoPedida) return;
  infoPedida = id;
  try {
    const r = await fetch(`${API_URL}/api/reels/info?link=${encodeURIComponent(link)}`, { headers: cabecalhoAuth() });
    const dados = await r.json();
    const aviso = document.getElementById('canal-previa');
    if (!aviso || infoPedida !== id) return;
    if (!r.ok) { aviso.textContent = dados.error; aviso.style.color = 'var(--errado)'; return; }
    const titulo = document.getElementById('reel-titulo');
    if (!titulo.value.trim() && dados.titulo) titulo.value = dados.titulo;
    aviso.textContent = dados.canal ? `Crédito: ▶ ${dados.canal} · ${dados.plataforma === 'tiktok' ? 'TikTok' : 'YouTube'}` : '';
  } catch (e) {
    const aviso = document.getElementById('canal-previa');
    if (aviso) aviso.textContent = '';
  }
}

function escolherTipoReel(botao) {
  document.querySelectorAll('#reel-tipo button').forEach(b => b.setAttribute('aria-pressed', b === botao));
}

async function publicarReel() {
  const botao = document.getElementById('publicar-reel');
  const corpo = {
    link: document.getElementById('reel-link').value,
    titulo: document.getElementById('reel-titulo').value.trim(),
    descricao: document.getElementById('reel-descricao').value.trim(),
    tipo: document.querySelector('#reel-tipo button[aria-pressed="true"]').dataset.tipo,
    area: document.getElementById('reel-area').value || null
  };
  botao.disabled = true;
  try {
    const r = await fetch(`${API_URL}/api/reels`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() }, body: JSON.stringify(corpo) });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    fecharModal('modal-reel');
    if (!dados.pendente) { filtroReels = 'todos'; abrirReels(); }
    avisoSim(dados.pendente ? dados.message : 'Reel publicado!');
  } catch (e) {
    document.getElementById('recado-reel').innerHTML = `<div class="recado ruim">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  } finally {
    botao.disabled = false;
  }
}

let comentariosDe = null;
let comentariosDepois = null;
const tempoAtras = d => {
  const s = Math.max(1, Math.round((Date.now() - new Date(d)) / 1000));
  if (s < 60) return 'agora';
  if (s < 3600) return `${Math.floor(s / 60)} min`;
  if (s < 86400) return `${Math.floor(s / 3600)} h`;
  if (s < 7 * 86400) return `${Math.floor(s / 86400)} d`;
  return new Date(d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' });
};
const celularReels = () => matchMedia('(max-width: 1000px)').matches;

function agendarComentarios(id) {
  clearTimeout(comentariosDepois);
  if (celularReels() && !document.getElementById('painel-comentarios').classList.contains('aberto')) return;
  comentariosDepois = setTimeout(() => carregarComentarios(id), 350);
}

function abrirComentarios(id) {
  document.getElementById('painel-comentarios').classList.add('aberto');
  carregarComentarios(id);
}
function fecharComentarios() {
  document.getElementById('painel-comentarios').classList.remove('aberto');
}

async function carregarComentarios(id) {
  const r = reels.find(x => x.id === id);
  if (!r) return;
  comentariosDe = id;
  document.getElementById('titulo-comentarios').textContent = `Comentários · ${r.comentarios || 0}`;
  document.getElementById('sobre-comentarios').textContent = r.titulo;
  desenharFormComentario();
  const lista = document.getElementById('lista-comentarios');
  lista.innerHTML = '<div class="vazio">Carregando…</div>';
  try {
    const resp = await fetch(`${API_URL}/api/reels/${id}/comentarios`, { headers: cabecalhoAuth() });
    const dados = await resp.json();
    if (!resp.ok) throw { daApi: dados.error };
    if (comentariosDe !== id) return;
    r.comentarios = dados.comentarios.filter(c => !c.oculto).length;
    atualizarContagemComentarios(r);
    lista.innerHTML = dados.comentarios.length ? dados.comentarios.map(htmlDoComentario).join('')
      : '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-balao"></use></svg></span>Ninguém comentou ainda.<br>Tire uma dúvida ou conte como você resolveu!</div>';
  } catch (e) {
    if (comentariosDe === id) lista.innerHTML = `<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`;
  }
}

function atualizarContagemComentarios(r) {
  document.getElementById('titulo-comentarios').textContent = `Comentários · ${r.comentarios}`;
  const n = document.querySelector(`[data-comentarios="${r.id}"]`);
  if (n) n.textContent = r.comentarios;
}

function htmlDoComentario(c) {
  const nome = escapar(c.autor || '?');
  const bolha = c.foto ? `<img src="${escapar(urlImagem(c.foto))}" alt="">` : escapar((c.autor || '?').trim().charAt(0).toUpperCase());
  const acoes = [];
  if (c.pode_apagar) acoes.push(`<button onclick="acaoComentario(${c.id}, 'apagar')">Apagar</button>`);
  if (usuarioLogado && !c.meu) acoes.push(c.denunciei ? '<button disabled>Denunciado</button>' : `<button onclick="acaoComentario(${c.id}, 'denunciar')">Denunciar</button>`);
  return `<div class="comentario${c.oculto ? ' oculto' : ''}">
    <span class="bolha-autor">${bolha}</span>
    <div>
      <div class="cabeca">${usuarioLogado ? `<button class="autor-link" onclick="abrirPerfil(${Number(c.autor_id)})">${nome}</button>` : `<b>${nome}</b>`}
        <small>${tempoAtras(c.created_at)}${c.oculto ? ' · escondido por denúncias' : ''}</small></div>
      <p>${escapar(c.texto)}</p>
      ${acoes.length ? `<div class="acoes">${acoes.join('')}</div>` : ''}
    </div>
  </div>`;
}

function desenharFormComentario() {
  const form = document.getElementById('escrever-comentario');
  form.innerHTML = usuarioLogado
    ? `<textarea id="texto-comentario" maxlength="500" rows="1" placeholder="Comente sobre o vídeo…" aria-label="Escrever comentário"
         oninput="this.style.height = 'auto'; this.style.height = this.scrollHeight + 'px'"
         onkeydown="if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); this.form.requestSubmit(); }"></textarea>
       <button class="acao" id="enviar-comentario">Enviar</button>`
    : `<p class="entrar-para"><button type="button" onclick="abrirConta('entrar')">Entre</button> para comentar.</p>`;
}

async function enviarComentario(evento) {
  evento.preventDefault();
  const campo = document.getElementById('texto-comentario');
  const texto = campo.value.trim();
  if (!texto || !comentariosDe) return;
  const botao = document.getElementById('enviar-comentario');
  botao.disabled = true;
  try {
    const r = await fetch(`${API_URL}/api/reels/${comentariosDe}/comentarios`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() }, body: JSON.stringify({ texto })
    });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    campo.value = '';
    campo.style.height = 'auto';
    await carregarComentarios(comentariosDe);
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
  } finally {
    botao.disabled = false;
  }
}

async function acaoComentario(id, acao) {
  const pergunta = acao === 'apagar' ? 'Apagar este comentário?' : 'Denunciar este comentário? Com 3 denúncias ele sai do ar até um administrador revisar.';
  if (!await confirmar(pergunta, { sim: acao === 'apagar' ? 'Apagar' : 'Denunciar', perigo: acao === 'apagar' })) return;
  try {
    const r = await fetch(`${API_URL}/api/reels/comentarios/${id}${acao === 'denunciar' ? '/denunciar' : ''}`, {
      method: acao === 'apagar' ? 'DELETE' : 'POST', headers: cabecalhoAuth()
    });
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    if (acao === 'denunciar') avisoSim(dados.message);
    carregarComentarios(comentariosDe);
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
  }
}

function passarReel(direcao) {
  const lista = document.getElementById('reels-lista');
  lista.scrollBy({ top: direcao * lista.clientHeight, behavior: 'smooth' });
}

function atualizarSetasReel() {
  const lista = document.getElementById('reels-lista');
  const temReel = Boolean(lista.querySelector('.reel'));
  document.getElementById('seta-reel-ante').disabled = !temReel || lista.scrollTop < 8;
  document.getElementById('seta-reel-prox').disabled = !temReel || (lista.scrollTop + lista.clientHeight >= lista.scrollHeight - 8 && !maisReels);
  const quadro = lista.querySelector('.reel-quadro');
}
addEventListener('resize', () => { if (!document.getElementById('tela-reels').classList.contains('escondido')) atualizarSetasReel(); });

document.addEventListener('keydown', e => {
  if (document.getElementById('tela-reels').classList.contains('escondido')) return;
  if (e.target.closest('input, textarea, select') || document.querySelector('.fundo-modal:not(.escondido)')) return;
  if (e.key === 'Escape') { fecharComentarios(); return; }
  const direcao = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  if (!direcao) return;
  e.preventDefault();
  passarReel(direcao);
});
