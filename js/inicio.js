const AJUDA = {
  arena: ['Arena', [
    '<b>Crie uma sala</b> e mande o código de 6 números para os amigos, ou <b>entre</b> com o código de alguém.',
    'Primeiro aparece o texto da questão para ler com calma. Depois abrem as alternativas e o relógio começa.',
    '<b>Acertar vale 600 pontos</b>, e responder rápido dá até mais 400. Acertos seguidos dão bônus. Errar não tira pontos.',
    '<b>Empate em pontos?</b> Ganha quem acertou mais questões; se ainda empatar, quem foi mais rápido somando o tempo das que acertou.',
    'No fim todo mundo ganha XP e abre um baú com um emblema. As questões que você errou voltam em 2 dias para a revanche.',
    'Todo dia às 19h30 tem a <b>Arena da noite</b>, aberta para toda a comunidade.'
  ]],
  treinar: ['Treinar', [
    'Toque em <b>Treino rápido</b> para 5 questões reais do ENEM (uns 10 minutos), ou escolha uma área.',
    'Depois de responder, você vê se acertou e pode abrir as <b>explicações da comunidade</b>.',
    'Com 5 questões ou mais numa área, aparece a sua <b>nota TRI</b> estimada, calculada como no ENEM.'
  ]],
  simulado: ['Simulado', [
    'É a prova do ENEM de um ano inteiro, com relógio, como no dia da prova.',
    'Dá para pausar e continuar depois. No fim sai a nota de cada área.'
  ]],
  comunidade: ['Comunidade', [
    'No alto ficam os <b>Reels</b>: vídeos curtos de estudo. Toque numa capa para assistir e use as setas para passar.',
    'Logo abaixo, os atalhos: <b>Salas de estudo</b> (estudar junto no mesmo relógio), <b>Perguntas</b> (tirar dúvida ou ajudar), <b>Redações</b> (mandar a sua e corrigir a dos outros) e <b>Grupos</b>.',
    'Mais embaixo: quem está estudando agora, as metas do dia e o que está rolando. Para voltar de qualquer parte, toque em <b>← Comunidade</b>.'
  ]]
};

function abrirAjuda(tema) {
  const [titulo, passos] = AJUDA[tema];
  const fundo = document.createElement('div');
  fundo.className = 'fundo-modal';
  fundo.onclick = ev => { if (ev.target === fundo) fundo.remove(); };
  fundo.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-label="Como funciona: ${titulo}">
    <div class="modal-topo"><h2>Como funciona</h2><button class="btn-sair" onclick="this.closest('.fundo-modal').remove()" aria-label="Fechar">✕</button></div>
    <ol class="ajuda-lista">${passos.map(p => `<li>${p}</li>`).join('')}</ol>
    <button class="acao" style="width:100%;margin-top:18px" onclick="this.closest('.fundo-modal').remove()">Entendi</button></div>`;
  document.body.appendChild(fundo);
}

function abrirPeloLink(abrir) {
  const [tipo, valor] = String(abrir).split(':');
  const id = Number(valor);
  if (tipo === 'pergunta' && id) return abrirPergunta(id);
  if (tipo === 'questao' && id) return abrirDiscussao(id);
  if (tipo === 'redacao' && id) return abrirRedacao(id);
  if (tipo === 'redacoes') return abrirRedacoes('estatisticas');
  if (tipo === 'sala' && valor) return entrarNaSala(valor);
  if (tipo === 'salas') return abrirComunidade('salas');
  if (tipo === 'comunidade') return abrirComunidade('agora');
  if (tipo === 'reels') return irPara('reels');
  if (tipo === 'treinar') return irPara('treinar');
  if (tipo === 'arena') return abrirArena();
  if (tipo === 'admin' && usuarioLogado && usuarioLogado.admin) {
    abrirConta('logado');
    return setTimeout(() => document.getElementById('painel-admin').scrollIntoView({ behavior: 'smooth' }), 600);
  }
  if (tipo === 'conversa' && id) return abrirConversa(id);
}

async function tratarLinkDeAviso(sessaoRestaurada) {
  const params = new URLSearchParams(location.search);
  const abrir = params.get('abrir');
  const descadastrar = params.get('descadastrar');
  const codigoArena = params.get('arena');
  if (!abrir && !descadastrar && !params.get('app') && !codigoArena) return;
  history.replaceState(null, '', location.pathname);
  if (codigoArena) {
    await sessaoRestaurada;
    if (usuarioLogado) return abrirArena(codigoArena);
    avisoTopo('Crie sua conta ou entre: depois disso você vai direto para a sala da Arena.', 'bom');
    recadoConta('Te chamaram para a Arena! Crie sua conta ou entre e você vai direto para a sala.', 'bom');
    return;
  }
  if (descadastrar) {
    try {
      const r = await fetch(`${API_URL}/api/avisos/descadastrar`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: descadastrar }) });
      const d = await r.json();
      avisoTopo(r.ok ? d.message : d.error, r.ok ? 'bom' : 'ruim');
    } catch (e) { avisoTopo(SEM_SERVIDOR, 'ruim'); }
    return;
  }
  await sessaoRestaurada;
  if (abrir && usuarioLogado) abrirPeloLink(abrir);
}

function verificarAPI() {
  const faixa = document.getElementById('faixa-status');
  const bolinha = document.getElementById('bolinha');
  const texto = document.getElementById('texto-status');
  const problema = msg => { faixa.classList.remove('escondido'); bolinha.className = 'bolinha ruim'; texto.textContent = msg; };
  fetch(`${API_URL}/api/health?banco=1`)
    .then(r => r.json())
    .then(d => {
      if (d.banco === 'conectado') faixa.classList.add('escondido');
      else problema('O site está com um problema no banco de dados. Tente de novo em instantes.');
    })
    .catch(() => {
      problema('O servidor está acordando (leva até 1 minuto). Já já funciona.');
      setTimeout(verificarAPI, 15000);
    });
}

iniciarTema();
aplicarImagemFundo();
aplicarEstilo(estiloGuardado());
ajustarMenuFixo();
carregarProgresso();
desenharTudo();
abrirConta('entrar', false);
if (document.documentElement.classList.contains('com-entrada') && !pc3d.ligar()) { livroEmPontos.ligar(); historia.ligar(); }
const CHAVE_INICIO = 'mm_inicio';
function abrirNaPaginaCerta(linkEspecial) {
  if (usuarioLogado) guardar(CHAVE_INICIO, totais().feitas >= 5 ? 'comunidade' : 'treinar');
  if (linkEspecial || !usuarioLogado || totais().feitas < 5) return;
  if (document.getElementById('tela-treinar').classList.contains('escondido')) return;
  if (document.documentElement.classList.contains('com-entrada') || document.querySelector('.fundo-modal:not(.escondido):not([id])')) return;
  if (lerMentoria()) return irPara('mentoria');
  abrirComunidade('agora');
}

const linkEspecial = [...new URLSearchParams(location.search).keys()].some(k => !['origem', 'convite'].includes(k) && !k.startsWith('utm_')) || Boolean(location.hash);
if (!linkEspecial && ler(CHAVE_TOKEN) && ler(CHAVE_INICIO) === 'comunidade' && !document.documentElement.classList.contains('com-entrada')) {
  try { usuarioLogado = usuarioLogado || JSON.parse(ler(CHAVE_USUARIO)); } catch (e) {}
  if (usuarioLogado) lerMentoria() ? irPara('mentoria') : abrirComunidade('agora');
}
const sessao = restaurarSessao();
sessao.then(() => abrirNaPaginaCerta(linkEspecial)).catch(() => {});
tratarLinkDoEmail(sessao);
tratarLinkDeAviso(sessao);
sessao.then(() => setTimeout(() => { if (!linkEspecial && !talvezAbrirMentoria()) talvezPerguntarTurma(); }, 800)).catch(() => {});
{
  const aulaDoLink = new URLSearchParams(location.search).get('aula');
  if (aulaDoLink && /^[a-z0-9-]{2,40}$/.test(aulaDoLink)) setTimeout(() => abrirAula(aulaDoLink), 300);
}
{
  const areaDoLink = new URLSearchParams(location.search).get('treinar');
  if (areaDoLink === 'redacao') setTimeout(() => abrirRedacoes(), 300);
  else if (AREAS.some(a => a.id === areaDoLink)) setTimeout(() => abrirMateria(areaDoLink), 300);
}
try { registrarUso('chegada', sessionStorage.getItem('mm_origem_visita') || 'direto'); } catch (e) {}
window.addEventListener('load', () => {
  verificarAPI(); carregarGoogle(); registrarServiceWorker(); desenharConviteApp();
});
