// ===================== APP E AVISOS =====================
// O site pode ser instalado como app (Android, computador e, no iPhone, pelo
// "Adicionar à Tela de Início") e mandar avisos no aparelho.
const CHAVE_CONVITE_APP = 'mm_convite_app';
const CHAVE_PEDIU_AVISOS = 'mm_pediu_avisos';
let pedidoInstalar = null;

const noApp = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const ehIphone = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const avisosSuportados = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;

function registrarServiceWorker() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('message', e => { if (e.data && e.data.abrir) abrirPeloLink(e.data.abrir); });
}

window.addEventListener('beforeinstallprompt', evento => {
  evento.preventDefault();
  pedidoInstalar = evento;
  desenharConviteApp();
  if (!document.getElementById('tela-config').classList.contains('escondido')) desenharPainelAvisos();
});
window.addEventListener('appinstalled', () => {
  pedidoInstalar = null;
  desenharConviteApp();
  mostrarXp('App instalado! Procure o M&M na tela inicial.');
});

function desenharConviteApp() {
  const alvo = document.getElementById('convite-app');
  if (!alvo) return;
  const dispensou = Number(ler(CHAVE_CONVITE_APP) || 0) > Date.now() - 14 * 86400000;
  const daPraInstalar = pedidoInstalar || (ehIphone() && !noApp());
  if (noApp() || dispensou || !daPraInstalar || totais().feitas < 10) { alvo.innerHTML = ''; return; }
  alvo.innerHTML = `<section class="convite-app">
    <img src="img/icone-192.png" alt="" width="44" height="44">
    <div><b>Instale o M&M Estudos ${matchMedia('(pointer: coarse)').matches ? 'no celular' : 'no computador'}</b>
      <small>Abre direto da tela inicial, como um app, e avisa quando responderem você ou quando sua sequência estiver para acabar.</small></div>
    <div class="botoes-convite">
      <button class="acao pequena" onclick="instalarApp()">Instalar</button>
      <button class="acao discreta pequena" onclick="guardar(CHAVE_CONVITE_APP, String(Date.now())); desenharConviteApp()">Agora não</button>
    </div>
  </section>`;
}

async function instalarApp() {
  if (pedidoInstalar) {
    pedidoInstalar.prompt();
    const { outcome } = await pedidoInstalar.userChoice.catch(() => ({}));
    if (outcome === 'accepted') pedidoInstalar = null;
    desenharConviteApp();
    return;
  }
  abrirModal('modal-instalar');
}

function base64ParaBytes(texto) {
  const base = (texto + '='.repeat((4 - texto.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/');
  return Uint8Array.from(atob(base), c => c.charCodeAt(0));
}

async function inscricaoAtual() {
  if (!avisosSuportados()) return null;
  const reg = await navigator.serviceWorker.getRegistration();
  return reg ? reg.pushManager.getSubscription() : null;
}

async function ativarAvisos() {
  if (!usuarioLogado) { abrirConta('entrar'); return false; }
  guardar(CHAVE_PEDIU_AVISOS, String(Date.now()));
  if (!avisosSuportados()) {
    if (ehIphone() && !noApp()) abrirModal('modal-instalar');
    else avisoSim('Este navegador não aceita avisos. Tente pelo Chrome, Edge ou Firefox.');
    return false;
  }
  const permissao = await Notification.requestPermission();
  if (permissao !== 'granted') {
    avisoSim(permissao === 'denied'
      ? 'Os avisos estão bloqueados para este site. Libere nas configurações do navegador (o cadeado ao lado do endereço).'
      : 'Tudo bem! Dá para ligar depois, em Conta.');
    return false;
  }
  try {
    const { chave } = await api('/api/avisos/chave');
    const reg = await navigator.serviceWorker.ready;
    let inscricao = await reg.pushManager.getSubscription();
    try {
      if (!inscricao) inscricao = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: base64ParaBytes(chave) });
    } catch (e) {
      if (inscricao) await inscricao.unsubscribe();
      inscricao = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: base64ParaBytes(chave) });
    }
    await postar('/api/avisos/inscrever', { inscricao: inscricao.toJSON() });
    await postar('/api/avisos/teste');
    mostrarXp('Avisos ligados!');
    return true;
  } catch (e) {
    avisoSim(e.daApi || 'Não consegui ligar os avisos neste aparelho. Tente de novo.');
    return false;
  }
}

async function desligarAvisos() {
  const inscricao = await inscricaoAtual();
  if (inscricao) {
    await postar('/api/avisos/cancelar', { endpoint: inscricao.endpoint }).catch(() => {});
    await inscricao.unsubscribe().catch(() => {});
  }
}

async function oferecerAvisos(motivo) {
  if (!usuarioLogado || !avisosSuportados() || Notification.permission !== 'default') return;
  if (Number(ler(CHAVE_PEDIU_AVISOS) || 0) > Date.now() - 7 * 86400000) return;
  guardar(CHAVE_PEDIU_AVISOS, String(Date.now()));
  if (await confirmar(`${motivo} Quer receber um aviso no ${matchMedia('(pointer: coarse)').matches ? 'celular' : 'computador'}? Dá para desligar quando quiser, em Conta.`,
    { sim: 'Ligar avisos', nao: 'Agora não' })) ativarAvisos();
}

async function desenharPainelAvisos() {
  const alvo = document.getElementById('painel-avisos');
  if (!alvo || !usuarioLogado) return;
  let pref;
  try { pref = await api('/api/avisos/preferencias'); } catch (e) { alvo.innerHTML = ''; return; }
  const inscricao = await inscricaoAtual().catch(() => null);
  const ligado = Boolean(inscricao) && Notification.permission === 'granted';
  const bloqueado = avisosSuportados() && Notification.permission === 'denied';
  const caixa = (campo, texto, detalhe, desligada) => `<label class="opcao-aviso${desligada ? ' desligada' : ''}">
    <input type="checkbox" ${pref[campo] ? 'checked' : ''} ${desligada ? 'disabled' : ''} onchange="mudarPreferencia('${campo}', this.checked)">
    <span><b>${texto}</b><small>${detalhe}</small></span></label>`;
  alvo.innerHTML = `<div class="rotulo-modal">Avisos e app</div>
    <div class="linha-aviso">
      <span><svg class="ic" aria-hidden="true"><use href="#i-sino"></use></svg> <b>Avisos neste aparelho</b><small>${ligado ? 'Ligados.' : bloqueado ? 'Bloqueados no navegador: libere no cadeado ao lado do endereço.'
        : !avisosSuportados() ? (ehIphone() && !noApp() ? 'No iPhone, instale o app primeiro (Adicionar à Tela de Início).' : 'Este navegador não aceita avisos.') : 'Respostas, apoios, melhor resposta e lembretes.'}</small></span>
      ${ligado ? '<button class="acao discreta pequena" onclick="desligarAvisos().then(desenharPainelAvisos)">Desligar</button>'
        : bloqueado ? '' : `<button class="acao pequena" onclick="ativarAvisos().then(desenharPainelAvisos)">Ligar</button>`}
    </div>
    ${caixa('aviso_sequencia', 'Lembrete da sequência', 'Às 19h, se você ainda não estudou e sua sequência de dias vai acabar.', !ligado)}
    ${caixa('aviso_arena', 'Arena da noite', 'Um aviso às 19h25, 5 minutos antes da Arena das 19h30.', !ligado)}
    ${caixa('aviso_sessao', 'Sessão das 20h', 'Um aviso às 19h55 quando a comunidade vai estudar junto.', !ligado)}
    ${caixa('email_semanal', 'Resumo semanal por e-mail', pref.email_verificado ? 'Toda segunda de manhã: sua semana, o desafio novo e quem precisa de ajuda.' : 'Confirme seu e-mail para receber.', !pref.email_verificado)}
    ${noApp() ? '' : `<div class="linha-aviso"><span><svg class="ic" aria-hidden="true"><use href="#i-celular"></use></svg> <b>Instalar o app</b><small>Abre direto da tela inicial, sem a barra do navegador.</small></span>
      <button class="acao discreta pequena" onclick="instalarApp()">${pedidoInstalar ? 'Instalar' : 'Como instalar'}</button></div>`}`;
}

async function mudarPreferencia(campo, valor) {
  try { await postar('/api/avisos/preferencias', { [campo]: valor }); }
  catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); desenharPainelAvisos(); }
}
