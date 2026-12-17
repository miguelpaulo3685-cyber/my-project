const CORES_LETRAS = ['#d9822b', '#3f8fd2', '#8e6bd1', '#2fa38a', '#d0567f'];
const NOMES_NIVEL_ARENA = { 1: 'Fácil', 2: 'Média', 3: 'Difícil', 4: 'Muito difícil' };
const ARENA_NIVEIS = [['aquecimento', 'Aquecimento: só fáceis'], ['normal', 'Normal: fáceis e médias'], ['desafio', 'Desafio: médias e difíceis']];
const ARENA_RITMOS = [['tranquilo', 'Tranquilo: mais tempo'], ['normal', 'Normal'], ['relampago', 'Relâmpago: menos tempo']];
const ARENA_AREAS = [['', 'Todas as áreas'], ['linguagens', 'Linguagens'], ['ciencias-humanas', 'Humanas'], ['ciencias-natureza', 'Natureza'], ['matematica', 'Matemática']];
let arena = { codigo: null, estado: null, conexao: null, offset: 0, tique: null, chave: null, eu: null, agenda: null, bauAberto: false, tentativas: 0, criando: false };

// Modo foco (sem menu nem barras) só com uma questão, um simulado ou a Arena na tela: uma atualização
// atrasada da Arena não pode esconder a navegação de outra tela.
function modoFoco(ligado) {
  const tela = [...document.querySelectorAll('main.pagina')].find(m => !m.classList.contains('escondido'));
  document.body.classList.toggle('modo-foco', !!ligado && !!tela && ['tela-questao', 'tela-prova', 'tela-arena'].includes(tela.id));
}

function abrirArena(codigo) {
  irPara('arena');
  if (codigo) return entrarNaArena(codigo);
  if (arena.codigo) return desenharArena();
  desenharInicioArena();
}

function sairDaTelaArena() {
  if (!arena.estado || ['fim', 'espera'].includes(arena.estado.estado)) fecharConexaoArena();
  clearInterval(arena.tique); arena.tique = null;
}

function fecharConexaoArena() {
  if (arena.conexao) arena.conexao.abort();
  arena.conexao = null;
  clearInterval(arena.vigia);
}

function reconectarArena() {
  if (arena.codigo && arena.conexao) conectarArena(arena.codigo, true);
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reconectarArena(); });

async function desenharInicioArena() {
  modoFoco(false);
  const alvo = document.getElementById('conteudo-arena');
  const cabecalho = `<div class="cabecalho-secao"><h1>Arena <button class="botao-ajuda" onclick="abrirAjuda('arena')" aria-label="Como funciona a Arena">?</button></h1>
    <p>Questões do ENEM ao vivo, com os amigos ou com a turma. Todo mundo responde junto e o placar muda a cada rodada.</p></div>`;
  if (!usuarioLogado) {
    alvo.innerHTML = `${cabecalho}<section class="painel vazio"><span class="cara">⚡</span>
      Entre na sua conta para jogar: o resultado conta no seu progresso.<br><br>
      <button class="acao" onclick="abrirConta('entrar')">Entrar</button></section>`;
    return;
  }
  alvo.innerHTML = `${cabecalho}<div class="arena-inicio">
    <div id="arena-noite"></div>
    <div class="arena-botoes">
      <section class="painel">
        <b>Criar uma sala</b>
        <p>Você recebe um código de 6 números para os amigos entrarem.</p>
        <div id="form-sala"><button class="acao" onclick="mostrarFormSala()">Criar sala</button></div>
      </section>
      <section class="painel">
        <b>Entrar numa sala</b>
        <p>Digite o código que apareceu para quem criou.</p>
        <form class="codigo-entrada" onsubmit="event.preventDefault(); entrarNaArena(document.getElementById('codigo-arena').value)">
          <input id="codigo-arena" inputmode="numeric" autocomplete="off" maxlength="7" placeholder="000000" aria-label="Código da sala">
          <button class="acao" type="submit">Entrar</button>
        </form>
      </section>
    </div>
    <div id="arena-revanche"></div>
    <div id="arena-eu"></div>
  </div>`;
  if (!ler('mm_arena_ajuda')) { guardar('mm_arena_ajuda', '1'); abrirAjuda('arena'); }
  desenharArenaDaNoite();
  try {
    arena.eu = await api('/api/arena/eu');
    desenharMinhaArena();
  } catch (e) {  }
}

async function desenharArenaDaNoite() {
  const alvo = document.getElementById('arena-noite');
  if (!alvo) return;
  try { arena.agenda = await api('/api/arena/agenda'); } catch (e) { alvo.innerHTML = ''; return; }
  const ag = arena.agenda;
  arena.offset = ag.agora - Date.now();
  const comeca = Date.parse(ag.comeca_em);
  const hora = new Date(comeca).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
  let texto, botao = '';
  if (ag.aberta) {
    texto = `Aberta! ${plural(ag.jogadores, 'pessoa esperando', 'pessoas esperando')}. Começa às ${hora}.`;
    botao = `<button class="acao" onclick="entrarNaArenaDaNoite()">Entrar</button>`;
  } else if (ag.rolando) {
    texto = 'Rolando agora. Amanhã tem de novo!';
  } else {
    texto = `Todo dia às ${hora}, aberta a todos. <span id="falta-noite"></span>`;
  }
  alvo.innerHTML = `<section class="painel arena-noite"><span class="lua"><svg class="ic" aria-hidden="true"><use href="#i-lua"></use></svg></span>
    <div class="info"><b>Arena da noite</b><small>${texto} 10 questões contra a comunidade.</small></div>${botao}</section>`;
  const atualizar = () => {
    const el = document.getElementById('falta-noite');
    if (!el) return;
    const ms = comeca - (Date.now() + arena.offset);
    el.textContent = ms > 0 ? `Começa em ${ms > 3600000 ? `${Math.floor(ms / 3600000)}h ${Math.floor(ms % 3600000 / 60000)}min` : mmss(ms)}.` : '';
    if (ms <= 10 * 60000 && ms > 0 && !ag.aberta && !arena.recarregouNoite) { arena.recarregouNoite = true; setTimeout(desenharArenaDaNoite, 1500); }
  };
  atualizar();
  clearInterval(arena.tique);
  arena.tique = setInterval(atualizar, 1000);
}

function desenharMinhaArena() {
  const e = arena.eu;
  const revanche = document.getElementById('arena-revanche');
  if (revanche) revanche.innerHTML = e.revanche ? `<section class="painel arena-noite"><span class="lua"><svg class="ic" aria-hidden="true"><use href="#i-repetir"></use></svg></span>
    <div class="info"><b>Revanche contra a questão</b><small>${plural(e.revanche, 'questão que você errou voltou', 'questões que você errou voltaram')}. Agora você sabe?</small></div>
    <button class="acao" onclick="abrirRevanche()">Tentar de novo</button></section>` : '';
  const alvo = document.getElementById('arena-eu');
  if (!alvo) return;
  const usando = e.colecao.find(i => i.id === e.emblema);
  alvo.innerHTML = `<section class="painel">
    <div class="meus-numeros-arena">
      <div><b>${e.partidas}</b><small>partidas</small></div>
      <div><b>${e.vitorias}</b><small>vitórias</small></div>
      <div><b>${e.recorde}</b><small>recorde de pontos</small></div>
    </div>
    <p class="pista" style="margin:12px 0 0">XP da Arena hoje: ${e.xp_hoje} de ${e.xp_limite}. ${e.xp_hoje >= e.xp_limite ? 'Chegou no limite: jogar continua valendo como treino.' : ''}</p>
  </section>
  <section class="painel">
    <b>Seus emblemas</b>
    <p class="pista" style="margin:4px 0 0">Cada partida com amigos abre um baú. ${usando ? `Usando: ${usando.emoji} ${escapar(usando.nome)}.` : 'Toque num emblema para usar ao lado do seu nome.'}</p>
    <div class="colecao">${e.colecao.filter(i => !['convite', 'rumo', 'jogo'].includes(i.raridade)).map(botaoEmblema).join('')}</div>
    <b style="display:block;margin-top:16px">Emblemas de convite</b>
    <p class="pista" style="margin:4px 0 0">Crie uma sala e chame amigos pelo WhatsApp. ${e.convidados
      ? `${plural(e.convidados, 'amigo já entrou', 'amigos já entraram')} pelo seu convite.` : 'Ninguém entrou pelo seu convite ainda.'}
      1 amigo dá o 🤝, 5 amigos dão o 📣.</p>
    <div class="colecao">${e.colecao.filter(i => i.raridade === 'convite').map(botaoEmblema).join('')}</div>
    <b style="display:block;margin-top:16px">Emblemas do Rumo ao curso</b>
    <p class="pista" style="margin:4px 0 0">Chegue perto da nota de corte do seu curso ou fique no pódio da semana. <button class="autor-link" onclick="abrirRumo()">Abrir o Rumo</button></p>
    <div class="colecao">${e.colecao.filter(i => i.raridade === 'rumo').map(botaoEmblema).join('')}</div>
    <b style="display:block;margin-top:16px">Emblemas do Conta Turbo</b>
    <p class="pista" style="margin:4px 0 0">Acerte o máximo de contas antes de o tempo acabar. <a class="autor-link" href="jogo.html">Jogar</a></p>
    <div class="colecao">${e.colecao.filter(i => i.raridade === 'jogo').map(botaoEmblema).join('')}</div>
  </section>`;
}

const NOME_RARIDADE = { comum: 'comum', raro: 'raro', epico: 'épico', convite: 'por convite', rumo: 'Rumo ao curso', jogo: 'Conta Turbo' };
function botaoEmblema(i) {
  const falta = i.raridade === 'convite' ? (i.id === 'turma' ? 'Chame 5 amigos para ganhar' : 'Chame 1 amigo para ganhar') : (i.regra || 'Ainda não ganhou');
  return `<button class="${i.raridade}${i.id === arena.eu.emblema ? ' usando' : ''}" ${i.tem ? '' : 'disabled'}
    title="${escapar(i.tem ? `${i.nome} (${NOME_RARIDADE[i.raridade] || i.raridade})` : falta)}"
    onclick="usarEmblema('${i.id}')">${i.tem ? i.emoji : '?'}</button>`;
}

async function usarEmblema(id) {
  const novo = arena.eu.emblema === id ? null : id;
  try {
    await postar('/api/arena/emblema', { item: novo });
    arena.eu.emblema = novo;
    desenharMinhaArena();
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

function mostrarFormSala() {
  const opcoes = (lista, atual) => lista.map(([v, n]) => `<option value="${v}"${v === atual ? ' selected' : ''}>${n}</option>`).join('');
  document.getElementById('form-sala').innerHTML = `<form class="form-sala" onsubmit="event.preventDefault(); criarSalaArena()">
    <label>Área<select id="sala-area">${opcoes(ARENA_AREAS, '')}</select></label>
    <label>Nível<select id="sala-nivel">${opcoes(ARENA_NIVEIS, 'aquecimento')}</select></label>
    <label>Tempo<select id="sala-ritmo">${opcoes(ARENA_RITMOS, 'normal')}</select></label>
    <label>Questões<select id="sala-qtd">${opcoes([['5', '5 questões (uns 5 minutos)'], ['10', '10 questões'], ['15', '15 questões']], '5')}</select></label>
    <label class="caixa"><input type="checkbox" id="sala-joga" checked> Eu também vou jogar</label>
    <small class="pista" style="margin:-4px 0 0">Professor projetando para a turma? Desmarque para só apresentar.</small>
    <button class="acao" type="submit">Criar sala</button>
  </form>`;
}

async function criarSalaArena() {
  if (arena.criando) return;
  arena.criando = true;
  try {
    const { codigo } = await postar('/api/arena/salas', {
      area: document.getElementById('sala-area').value || null, nivel: document.getElementById('sala-nivel').value,
      ritmo: document.getElementById('sala-ritmo').value, quantidade: Number(document.getElementById('sala-qtd').value),
      criador_joga: document.getElementById('sala-joga').checked
    });
    conectarArena(codigo);
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
  arena.criando = false;
}

async function entrarNaArena(codigo) {
  const c = String(codigo || '').replace(/\D/g, '');
  if (c.length !== 6) return avisoSim('O código tem 6 números.');
  if (!usuarioLogado) return abrirConta('entrar');
  try {
    await postar(`/api/arena/salas/${c}/entrar`);
    conectarArena(c);
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

async function entrarNaArenaDaNoite() {
  try {
    const { codigo } = await postar('/api/arena/noite/entrar');
    conectarArena(codigo);
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); desenharArenaDaNoite(); }
}

function conectarArena(codigo, deNovo = false) {
  fecharConexaoArena();
  if (!deNovo) {
    arena.codigo = codigo; arena.estado = null; arena.chave = null; arena.bauAberto = false; arena.vistos = new Set();
    document.getElementById('conteudo-arena').innerHTML = '<div class="vazio">Entrando na sala…</div>';
  }
  const ctrl = new AbortController();
  arena.conexao = ctrl;
  arena.ultimoSinal = Date.now();
  arena.vigia = setInterval(() => { if (Date.now() - arena.ultimoSinal > 45000) reconectarArena(); }, 5000);
  (async () => {
    try {
      const r = await fetch(`${API_URL}/api/arena/salas/${codigo}/eventos`, { headers: cabecalhoAuth(), signal: ctrl.signal });
      if (!r.ok) {
        const d = await r.json().catch(() => ({}));
        return arenaAcabou(d.error || 'Não consegui entrar na sala.');
      }
      arena.tentativas = 0;
      const leitor = r.body.getReader();
      const dec = new TextDecoder();
      let buf = '';
      for (;;) {
        const { value, done } = await leitor.read();
        if (done) break;
        arena.ultimoSinal = Date.now();
        buf += dec.decode(value, { stream: true });
        let i;
        while ((i = buf.indexOf('\n\n')) >= 0) {
          const linha = buf.slice(0, i).split('\n').find(l => l.startsWith('data: '));
          buf = buf.slice(i + 2);
          if (linha) receberArena(JSON.parse(linha.slice(6)));
        }
      }
    } catch (e) {
      if (ctrl.signal.aborted) return;
    }
    if (arena.conexao !== ctrl || ctrl.signal.aborted) return;
    arena.tentativas++;
    if (arena.tentativas > 8) return arenaAcabou('Perdi a conexão com a sala. Confira a internet e entre de novo.');
    setTimeout(() => { if (arena.conexao === ctrl) conectarArena(codigo, true); }, Math.min(10000, 1000 * arena.tentativas));
  })();
}

function arenaAcabou(motivo) {
  fecharConexaoArena();
  arena.codigo = null; arena.estado = null;
  modoFoco(false);
  avisoSim(motivo);
  if (!document.getElementById('tela-arena').classList.contains('escondido')) desenharInicioArena();
}

function receberArena(e) {
  if (e.removido) return arenaAcabou('Quem criou a sala tirou você da partida.');
  if (e.cancelada) return arenaAcabou('A Arena da noite não juntou gente suficiente hoje. Amanhã tem de novo!');
  arena.estado = e;
  arena.offset = e.agora - Date.now();
  if (!document.getElementById('tela-arena').classList.contains('escondido')) desenharArena();
}

const faltaNaFase = () => arena.estado && arena.estado.fim_da_fase ? Math.max(0, arena.estado.fim_da_fase - (Date.now() + arena.offset)) : 0;

function desenharArena() {
  const e = arena.estado;
  if (!e) return;
  const alvo = document.getElementById('conteudo-arena');
  const jogando = ['leitura', 'resposta', 'resultado', 'placar'].includes(e.estado);
  modoFoco(jogando);
  // Só redesenha a questão quando muda a fase ou a rodada; o resto atualiza no lugar.
  const chave = `${e.estado}:${e.rodada}:${e.minha ? e.minha.alternativa : '-'}`;
  if (chave === arena.chave) {
    if (e.estado === 'resposta') return atualizarRespostasArena();
    if (e.estado === 'espera') return desenharEsperaArena(alvo);
    return;
  }
  arena.chave = chave;
  if (e.estado === 'leitura' && e.rodada === 0) { arena.festejou = false; arena.bauAberto = false; }
  if (e.estado === 'espera') desenharEsperaArena(alvo);
  else if (e.estado === 'placar') desenharPlacarArena(alvo);
  else if (e.estado === 'fim') desenharFimArena(alvo);
  else desenharQuestaoArena(alvo);
  clearInterval(arena.tique);
  arena.tique = setInterval(tiqueArena, 250);
  tiqueArena();
}

function tiqueArena() {
  const e = arena.estado;
  if (!e) return;
  const falta = faltaNaFase();
  const rel = document.getElementById('relogio-arena');
  if (rel && ['leitura', 'resposta'].includes(e.estado)) {
    const total = e.estado === 'resposta' ? e.questao.tempo * 1000 : Math.max(falta, 1000);
    const s = Math.ceil(falta / 1000);
    rel.querySelector('span').textContent = s;
    rel.style.setProperty('--p', e.estado === 'resposta' ? (falta / total) * 100 : 100);
    rel.classList.toggle('acabando', e.estado === 'resposta' && s <= 10);
    const fase = document.getElementById('fase-arena');
    if (fase) fase.textContent = e.estado === 'leitura' ? `Leia com calma · as alternativas abrem em ${s} s` : (e.minha ? 'Resposta enviada' : `Responda! Faltam ${s} s`);
  }
  const espera = document.getElementById('espera-noite');
  if (espera && e.comeca_em) {
    const ms = e.comeca_em - (Date.now() + arena.offset);
    espera.textContent = ms > 0 ? `Começa em ${mmss(ms)}` : (e.jogadores.length >= 2 ? 'Começando…' : 'Esperando mais alguém entrar…');
  }
}

// Só quem acabou de entrar ganha a animação (a lista é redesenhada a cada novidade).
function novoNaSala(id) {
  arena.vistos = arena.vistos || new Set();
  if (arena.vistos.has(id)) return false;
  arena.vistos.add(id);
  return true;
}

const nomeComEmblema = j => `${j.emblema ? j.emblema + ' ' : ''}${escapar(j.nome)}`;

function desenharEsperaArena(alvo) {
  const e = arena.estado;
  const daNoite = e.publica;
  const podeComecar = e.criador && !daNoite;
  alvo.innerHTML = `<div class="cabecalho-secao"><h1>${daNoite ? '<svg class="ic" aria-hidden="true"><use href="#i-lua"></use></svg> Arena da noite' : 'Sala da Arena'}</h1>
      <p>${daNoite ? 'Aberta para toda a comunidade.' : `Criada por ${escapar(e.criador_nome)} · ${nomeArenaConfig(e.config)}`}</p></div>
    ${daNoite ? `<section class="painel" style="text-align:center"><b id="espera-noite" style="font-size:1.3rem"></b>
        <p class="pista" style="margin:6px 0 0">10 questões · começa sozinha no horário</p></section>`
      : `<section class="painel" style="text-align:center">
        <div class="pista">Código da sala</div>
        <div class="codigo-sala">${e.codigo.slice(0, 3)} ${e.codigo.slice(3)}</div>
        <p class="pista" style="margin:8px 0 12px">Os amigos entram em <b>Arena → Entrar numa sala</b> ou pelo link do convite.</p>
        <div class="convite-arena">
          <a class="acao whatsapp" href="${linkWhatsAppArena()}" target="_blank" rel="noopener">Chamar amigos no WhatsApp</a>
          <button class="acao secundaria" onclick="convidarArena()">Outro app ou copiar link</button>
        </div>
        <p class="pista" style="margin:10px 0 0">Amigo que criar conta pelo seu link te dá o emblema 🤝.</p>
      </section>`}
    <section class="painel">
      <b>${plural(e.jogadores.length, 'pessoa na sala', 'pessoas na sala')}</b>
      <div class="chips-jogadores" style="margin-top:12px">${e.jogadores.map(j => `<span class="chip-jogador${j.eu ? ' eu' : ''}${j.ausente ? ' ausente' : ''}${novoNaSala(j.id) ? ' novo' : ''}">
        <span class="ini">${escapar(j.nome.charAt(0).toUpperCase())}</span>${nomeComEmblema(j)}
        ${e.criador && !j.eu && !daNoite ? `<button onclick="removerDaArena(${j.id}, '${escapar(j.nome).replace(/'/g, '&#39;')}')" aria-label="Tirar ${escapar(j.nome)} da sala">✕</button>` : ''}</span>`).join('')}</div>
    </section>
    <div class="acoes-arena">
      ${podeComecar ? `<button class="acao" onclick="comecarArena()">${e.jogadores.length < 2 ? 'Começar mesmo assim' : 'Começar'}</button>` : ''}
      ${!e.criador && !daNoite ? `<span class="pista" style="align-self:center">Esperando ${escapar(e.criador_nome)} começar…</span>` : ''}
      <button class="acao discreta" onclick="sairDaArena()">Sair da sala</button>
    </div>
    ${podeComecar && e.jogadores.length < 2 ? '<p class="pista">A Arena é mais divertida com 2 ou mais. Mande o código para alguém!</p>' : ''}`;
}

function nomeArenaConfig(c) {
  const area = (ARENA_AREAS.find(a => a[0] === (c.area || '')) || ARENA_AREAS[0])[1];
  const nivel = (ARENA_NIVEIS.find(n => n[0] === c.nivel) || ARENA_NIVEIS[0])[1].split(':')[0];
  return `${area} · ${nivel} · ${c.quantidade} questões`;
}

function linkDaSalaArena(origem) {
  const p = new URLSearchParams({ arena: arena.estado.codigo });
  if (usuarioLogado) p.set('convite', usuarioLogado.id);
  if (origem) p.set('origem', origem);
  return `${location.origin}${location.pathname}?${p}`;
}

const TEXTO_CONVITE_ARENA = codigo => `Bora jogar questões do ENEM comigo na Arena do M&M Estudos? É grátis. Sala ${codigo}:`;

function linkWhatsAppArena() {
  return 'https://wa.me/?text=' + encodeURIComponent(`${TEXTO_CONVITE_ARENA(arena.estado.codigo)} ${linkDaSalaArena('whatsapp')}`);
}

async function convidarArena() {
  const link = linkDaSalaArena();
  const texto = TEXTO_CONVITE_ARENA(arena.estado.codigo);
  try {
    if (navigator.share) return await navigator.share({ title: 'Arena · M&M Estudos', text: texto, url: link });
    await navigator.clipboard.writeText(`${texto}\n${link}`);
    avisoSim('Convite copiado! É só colar no grupo.');
  } catch (e) {  }
}

async function comecarArena() {
  try { await postar(`/api/arena/salas/${arena.estado.codigo}/comecar`); }
  catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

async function removerDaArena(id, nome) {
  if (!confirm(`Tirar ${nome} da sala?`)) return;
  try { await postar(`/api/arena/salas/${arena.estado.codigo}/remover`, { usuario_id: id }); }
  catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}

function confirmarSaidaArena() {
  if (confirm('Sair da partida? O que você já fez continua no placar.')) sairDaArena();
}

async function sairDaArena() {
  const codigo = arena.codigo;
  fecharConexaoArena();
  arena.codigo = null; arena.estado = null;
  modoFoco(false);
  desenharInicioArena();
  try { await postar(`/api/arena/salas/${codigo}/sair`); } catch (e) {  }
}

function desenharQuestaoArena(alvo) {
  const e = arena.estado;
  const q = e.questao;
  const resultado = e.estado === 'resultado';
  const podeResponder = e.estado === 'resposta' && e.jogando && !e.minha;
  const alternativas = q.alternativas || ['', '', '', '', ''];
  const minha = e.minha ? e.minha.alternativa : null;
  let aviso = '';
  if (resultado && e.jogando) {
    aviso = !e.minha ? `<div class="aviso-arena ruim">O tempo acabou! A certa era a ${LETRAS[q.correta]}.</div>`
      : e.minha.acertou ? `<div class="aviso-arena bom">Acertou! +${e.minha.ganhou} pontos${(e.jogadores.find(j => j.eu) || {}).seguidas >= 2 ? ` · <svg class="ic" aria-hidden="true"><use href="#i-fogo"></use></svg> ${(e.jogadores.find(j => j.eu) || {}).seguidas} seguidas` : ''}</div>`
      : `<div class="aviso-arena ruim">Não foi dessa vez. A certa era a ${LETRAS[q.correta]}. Ela volta para a sua revanche.</div>`;
    if (e.minha && e.minha.acertou) soltarConfete();
  } else if (resultado) {
    aviso = `<div class="aviso-arena neutro">A certa era a ${LETRAS[q.correta]}.</div>`;
  } else if (e.minha) {
    aviso = '<div class="aviso-arena neutro">Resposta enviada! Esperando os outros…</div>';
  }
  alvo.innerHTML = `<div class="topo-arena">
      <button class="btn-sair" onclick="confirmarSaidaArena()" title="Sair da partida" aria-label="Sair da partida">✕</button>
      <div class="onde" style="margin-right:auto">Questão ${e.rodada + 1} de ${e.total}<small>${escapar(q.area || '')} · ENEM ${q.ano} · ${NOMES_NIVEL_ARENA[q.nivel] || ''} · ${q.tempo} s</small></div>
      ${resultado ? '' : '<div class="relogio-arena" id="relogio-arena"><span></span></div>'}
    </div>
    <div class="fase-arena" id="fase-arena">${resultado ? 'Resultado' : ''}</div>
    <section class="painel"><div class="enunciado">${formatarEnunciado(q.contexto)}</div></section>
    <div class="alts-arena">${alternativas.map((t, i) => {
      const classes = ['alt'];
      if (e.estado === 'leitura' || (minha !== null && i !== minha && !resultado)) classes.push('bloqueada');
      if (i === minha) classes.push('minha');
      if (resultado && i === q.correta) classes.push('certa');
      else if (resultado && i === minha) classes.push('errada');
      const votos = resultado && e.votos ? e.votos[i] : 0;
      return `<button class="${classes.join(' ')}" ${podeResponder ? '' : 'disabled'} onclick="responderArena(${i})">
        <span class="letra" style="background:${CORES_LETRAS[i]}">${LETRAS[i]}</span>
        <span>${e.estado === 'leitura' ? '<span class="pista">…</span>' : formatarEnunciado(t)}</span>
        ${votos ? `<span class="votos">${plural(votos, 'pessoa', 'pessoas')}</span>` : ''}</button>`;
    }).join('')}</div>
    ${aviso}
    <p class="pista" id="arena-responderam" style="margin-top:10px"></p>
    ${!e.jogando ? '<p class="pista">Você está só apresentando: projete esta tela para a turma.</p>' : ''}`;
  atualizarRespostasArena();
}

function atualizarRespostasArena() {
  const e = arena.estado;
  const el = document.getElementById('arena-responderam');
  if (!el || e.estado !== 'resposta') { if (el) el.textContent = ''; return; }
  const n = e.jogadores.filter(j => j.respondeu).length;
  el.textContent = `${n} de ${e.jogadores.length} já responderam`;
}

async function responderArena(i) {
  const e = arena.estado;
  if (!e || e.estado !== 'resposta' || e.minha) return;
  e.minha = { alternativa: i };
  arena.chave = null;
  desenharArena();
  try { await postar(`/api/arena/salas/${e.codigo}/responder`, { rodada: e.rodada, alternativa: i }); }
  catch (erro) { avisoSim(erro.daApi || SEM_SERVIDOR); }
}

function desenharPlacarArena(alvo) {
  const e = arena.estado;
  const ultima = e.rodada + 1 >= e.total;
  alvo.innerHTML = `<div class="cabecalho-secao"><h1>Placar</h1><p>${ultima ? 'Última rodada! Já já sai o pódio…' : `Depois da questão ${e.rodada + 1} de ${e.total}`}</p></div>
    <div class="placar-arena">${e.jogadores.slice(0, 15).map((j, i) => `<div class="linha-placar${j.eu ? ' eu' : ''}" style="animation-delay:${i * 40}ms">
      <span class="pos">${j.posicao}º</span>
      <span class="nome">${nomeComEmblema(j)}${j.seguidas >= 2 ? ` <span class="sobe"><svg class="ic" aria-hidden="true"><use href="#i-fogo"></use></svg>${j.seguidas}</span>` : ''}</span>
      <span class="mudou ${j.subiu > 0 ? 'sobe' : j.subiu < 0 ? 'desce' : ''}">${j.subiu > 0 ? `▲${j.subiu}` : j.subiu < 0 ? `▼${-j.subiu}` : ''}${j.ganhou ? ` +${j.ganhou}` : ''}</span>
      <span class="pts">${j.pontos}</span></div>`).join('')}</div>
    ${e.jogadores.length > 15 && !e.jogadores.slice(0, 15).some(j => j.eu) ? (() => { const eu = e.jogadores.find(j => j.eu); return eu ? `<p class="pista">Você está em ${eu.posicao}º com ${eu.pontos} pontos.</p>` : ''; })() : ''}
    <p class="pista" style="margin-top:14px">${ultima ? '' : 'A próxima questão começa sozinha.'}</p>`;
}

function desenharFimArena(alvo) {
  const e = arena.estado;
  const f = e.final || { podio: [], destaques: [], meu: null };
  const lugar = (i, classe, med) => f.podio[i] ? `<div class="degrau-arena ${classe}"><span class="med">${med}</span><b>${nomeComEmblema(f.podio[i])}</b><small>${f.podio[i].pontos} pts</small></div>` : '<div></div>';
  const m = f.meu;
  if (m && m.posicao === 1 && e.jogadores.length >= 2 && !arena.festejou) { arena.festejou = true; soltarConfete(); }
  alvo.innerHTML = `<div class="cabecalho-secao" style="text-align:center"><h1 style="justify-content:center">Fim de jogo!</h1></div>
    <div class="podio-arena">${lugar(1, 'p2', '🥈')}${lugar(0, 'p1', '🥇')}${lugar(2, 'p3', '🥉')}</div>
    ${m ? `<section class="painel">
      <b>${m.posicao}º lugar · ${m.acertos} de ${m.total} acertos · ${m.pontos} pontos</b>
      <ul class="vitorias-arena">${m.vitorias.map(v => `<li>${escapar(v)}</li>`).join('')}
        ${m.xp ? `<li>+${m.xp} XP${m.xp_limite ? ' · chegou no limite de XP da Arena hoje' : ''}</li>` : ''}</ul>
    </section>
    ${m.bau ? `<section class="painel bau" id="bau-arena">${m.bau.fechado ? `<p class="pista">${escapar(m.bau.motivo)}</p>`
      : arena.bauAberto ? htmlItemDoBau(m.bau)
      : `<button class="fechado" onclick="abrirBauArena()" aria-label="Abrir o baú"><svg class="ic" aria-hidden="true"><use href="#i-presente"></use></svg></button><p class="pista">Toque para abrir seu baú</p>`}</section>` : ''}
    ${m.erradas.length ? `<section class="painel"><b>Para revisar</b>
      <p class="pista" style="margin:4px 0 8px">Essas voltam em 2 dias para a sua revanche. Veja a explicação da comunidade:</p>
      <ul class="destaques-arena">${m.erradas.map(q => `<li>${escapar(q.area || '')} · ENEM ${q.ano}: a certa era a <b>${LETRAS[q.correta]}</b> ·
        <a href="#" onclick="event.preventDefault(); abrirDiscussao(${Number(q.id)})">ver discussão</a></li>`).join('')}</ul></section>` : ''}` : ''}
    ${f.destaques.length ? `<section class="painel"><b>Destaques</b><ul class="destaques-arena" style="margin-top:8px">${f.destaques.map(d => `<li>${escapar(d.texto)}</li>`).join('')}</ul></section>` : ''}
    <div class="acoes-arena">
      ${e.criador && !e.publica ? '<button class="acao" onclick="comecarArena()">Jogar de novo</button>' : ''}
      ${!e.criador && !e.publica ? `<span class="pista" style="align-self:center">Se ${escapar(e.criador_nome)} chamar a revanche, você joga daqui mesmo.</span>` : ''}
      <button class="acao discreta" onclick="sairDaArena()">Sair</button>
    </div>`;
}

function htmlItemDoBau(b) {
  const nomes = { comum: 'Comum', raro: 'Raro', epico: 'Épico' };
  return `<span class="item">${b.item.emoji}</span><b>${escapar(b.item.nome)}</b><br>
    <span class="raridade ${b.item.raridade}">${nomes[b.item.raridade]}</span>
    <p class="pista" style="margin:6px 0 0">${b.novo ? 'Novo na sua coleção! Use ao lado do seu nome na Arena.' : 'Você já tinha esse. Continue jogando para completar a coleção!'}</p>`;
}

function abrirBauArena() {
  arena.bauAberto = true;
  const m = arena.estado.final.meu;
  document.getElementById('bau-arena').innerHTML = htmlItemDoBau(m.bau);
  if (m.bau.item.raridade !== 'comum') soltarConfete();
}

let revanche = null;
async function abrirRevanche() {
  try { revanche = { questoes: (await api('/api/arena/revanche')).questoes, i: 0, acertos: 0, respondida: null }; }
  catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  if (!revanche.questoes.length) return avisoSim('Nenhuma revanche agora!');
  irPara('arena');
  desenharRevanche();
}

function desenharRevanche() {
  const alvo = document.getElementById('conteudo-arena');
  const q = revanche.questoes[revanche.i];
  if (!q) {
    alvo.innerHTML = `<div class="cabecalho-secao"><h1>Revanche</h1></div><section class="painel vazio"><span class="cara">${revanche.acertos ? '<svg class="ic" aria-hidden="true"><use href="#i-subir"></use></svg>' : '<svg class="ic" aria-hidden="true"><use href="#i-livro"></use></svg>'}</span>
      ${revanche.acertos ? `Você venceu ${plural(revanche.acertos, 'questão', 'questões')} que tinha errado!` : 'Essas ainda vão voltar. Errar e tentar de novo é como a matéria fixa.'}<br><br>
      <button class="acao" onclick="revanche = null; desenharInicioArena()">Voltar para a Arena</button></section>`;
    return;
  }
  const r = revanche.respondida;
  alvo.innerHTML = `<div class="topo-arena"><div class="onde">Revanche ${revanche.i + 1} de ${revanche.questoes.length}<small>${escapar(q.area || '')} · ENEM ${q.ano} · você errou essa na Arena</small></div></div>
    <section class="painel"><div class="enunciado">${formatarEnunciado(q.contexto)}</div></section>
    <div class="alts-arena">${q.alternativas.map((t, i) => {
      const c = ['alt'];
      if (r) { if (i === r.correta) c.push('certa'); else if (i === r.minha) c.push('errada'); else c.push('bloqueada'); }
      return `<button class="${c.join(' ')}" ${r ? 'disabled' : ''} onclick="responderRevanche(${i})"><span class="letra" style="background:${CORES_LETRAS[i]}">${LETRAS[i]}</span><span>${formatarEnunciado(t)}</span></button>`;
    }).join('')}</div>
    ${r ? `<div class="aviso-arena ${r.acertou ? 'bom' : 'ruim'}">${r.acertou ? 'Agora foi! Essa você venceu!' : `Ainda não. A certa é a ${LETRAS[r.correta]}; ela volta em 3 dias.`}</div>
      <div class="acoes-arena"><button class="acao" onclick="revanche.i++; revanche.respondida = null; desenharRevanche()">Continuar</button>
      <button class="acao discreta" onclick="abrirDiscussao(${Number(q.id)})">Ver explicações</button></div>` : ''}`;
}

async function responderRevanche(i) {
  const q = revanche.questoes[revanche.i];
  try {
    const r = await postar(`/api/arena/revanche/${q.id}`, { alternativa: i });
    revanche.respondida = { ...r, minha: i };
    if (r.acertou) { revanche.acertos++; soltarConfete(); }
    desenharRevanche();
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); }
}
