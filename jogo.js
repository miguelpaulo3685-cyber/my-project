// Conta Turbo (jogo.html): quantas contas você acerta antes de o tempo acabar.
// Cada conta tem o seu relógio, que volta cheio a cada acerto. Deixar o tempo acabar
// (ou pular) custa uma das 3 vidas. A cada 5 certas o nível sobe (soma, subtração, tabuada... até porcentagem e frações
// do jeito que cai no ENEM). Regras puras em cima (também usadas pelo servidor em
// jogo-contas.js e nos testes), tela embaixo.
//
// Desafio: as contas saem de uma semente. Quem recebe o link ?d=<semente>&r=<acertos>
// joga exatamente as mesmas contas: a k-ésima conta de cada nível é sempre a mesma,
// mesmo que um dos dois pule contas ou erre mais.
(function (raiz) {
  'use strict';

  const POR_NIVEL = 5;         // acertos para subir de nível
  const VIDAS = 3;             // tempo esgotado ou pulo custa uma
  const MAX_ACERTOS = 500;     // o servidor recusa partidas acima disso
  // Segundos para cada conta, por nível: as difíceis ganham mais tempo.
  const TEMPO_POR_NIVEL = [6, 6, 7, 7, 7, 12, 10, 10, 12, 12, 15];

  // Gerador pseudoaleatório com semente (mulberry32): mesma semente, mesma sequência.
  function aleatorioCom(semente) {
    let a = semente >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const inteiro = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const escolher = (r, lista) => lista[Math.floor(r() * lista.length)];

  // Cada nível devolve [conta em texto, resposta inteira e não negativa].
  const NIVEIS = [
    { nome: 'Soma', gerar: r => { const a = inteiro(r, 2, 9), b = inteiro(r, 2, 9); return [`${a} + ${b}`, a + b]; } },
    { nome: 'Subtração', gerar: r => { const b = inteiro(r, 2, 9), c = inteiro(r, 1, 12); return [`${b + c} − ${b}`, c]; } },
    { nome: 'Soma maior', gerar: r => { const a = inteiro(r, 12, 59), b = inteiro(r, 3, 9); return r() < 0.5 ? [`${a} + ${b}`, a + b] : [`${b} + ${a}`, a + b]; } },
    { nome: 'Tabuada', gerar: r => { const a = inteiro(r, 3, 9), b = inteiro(r, 3, 9); return [`${a} × ${b}`, a * b]; } },
    { nome: 'Divisão', gerar: r => { const b = inteiro(r, 2, 9), q = inteiro(r, 2, 9); return [`${b * q} ÷ ${b}`, q]; } },
    // Contas misturadas: só as 4 operações básicas, com a ordem certa (× e ÷ antes de + e −).
    { nome: 'Misturadas', dica: '× e ÷ antes de + e −', gerar: r => {
      const t = inteiro(r, 0, 5);
      if (t === 0) { const a = inteiro(r, 1, 20), b = inteiro(r, 2, 9), c = inteiro(r, 2, 9); return r() < 0.5 ? [`${a} + ${b} × ${c}`, a + b * c] : [`${b} × ${c} + ${a}`, a + b * c]; }
      if (t === 1) { const a = inteiro(r, 2, 9), b = inteiro(r, 2, 9), c = inteiro(r, 1, Math.min(20, a * b)); return [`${a} × ${b} − ${c}`, a * b - c]; }
      if (t === 2) { const b = inteiro(r, 2, 9), q = inteiro(r, 2, 9), c = inteiro(r, 1, 20); return r() < 0.5 ? [`${b * q} ÷ ${b} + ${c}`, q + c] : [`${c} + ${b * q} ÷ ${b}`, q + c]; }
      if (t === 3) { const b = inteiro(r, 2, 5), c = inteiro(r, 2, 5), a = b * c + inteiro(r, 0, 30); return [`${a} − ${b} × ${c}`, a - b * c]; }
      if (t === 4) { const a = inteiro(r, 10, 50), b = inteiro(r, 2, 20), c = inteiro(r, 1, a + b); return [`${a} + ${b} − ${c}`, a + b - c]; }
      const c = inteiro(r, 2, 9), k = inteiro(r, 2, 6), b = inteiro(r, 2, 9); return [`${c * k} × ${b} ÷ ${c}`, k * b];
    } },
    { nome: 'Dois dígitos', gerar: r => {
      if (r() < 0.5) { const a = inteiro(r, 15, 69), b = inteiro(r, 12, 29); return [`${a} + ${b}`, a + b]; }
      const a = inteiro(r, 40, 99), b = inteiro(r, 12, a - 10); return [`${a} − ${b}`, a - b];
    } },
    { nome: 'Multiplicação', gerar: r => { const a = inteiro(r, 12, 25), b = inteiro(r, 3, 9); return [`${a} × ${b}`, a * b]; } },
    { nome: 'Porcentagem', gerar: r => {
      // [porcentagem, base sempre múltipla de, base mínima, base máxima]: a resposta sai inteira.
      const [p, passo, min, max] = escolher(r, [[10, 10, 30, 500], [20, 5, 20, 250], [25, 4, 20, 200], [50, 2, 20, 300], [75, 4, 20, 120], [5, 20, 40, 400]]);
      const base = passo * inteiro(r, Math.ceil(min / passo), Math.floor(max / passo));
      return [`${p}% de ${base}`, base * p / 100];
    } },
    { nome: 'Frações e potências', gerar: r => {
      const t = inteiro(r, 0, 2);
      if (t === 0) { const d = inteiro(r, 2, 5), n = inteiro(r, 1, d - 1), k = inteiro(r, 3, 15); return [`${n}/${d} de ${d * k}`, n * k]; }
      if (t === 1) { const x = inteiro(r, 11, 15); return [`${x}²`, x * x]; }
      const x = inteiro(r, 4, 15); return [`√${x * x}`, x];
    } },
    // Mestre: contas misturadas maiores, ainda só com + − × ÷ (e parênteses).
    { nome: 'Mestre', dica: 'parênteses primeiro', gerar: r => {
      const t = inteiro(r, 0, 5);
      if (t === 0) { const a = inteiro(r, 2, 12), b = inteiro(r, 2, 9), c = inteiro(r, 2, 6); return [`(${a} + ${b}) × ${c}`, (a + b) * c]; }
      if (t === 1) { const b = inteiro(r, 2, 9), a = b + inteiro(r, 1, 9), c = inteiro(r, 2, 8); return [`(${a} − ${b}) × ${c}`, (a - b) * c]; }
      if (t === 2) { const a = inteiro(r, 2, 9), b = inteiro(r, 2, 9), c = inteiro(r, 2, 9), d = inteiro(r, 2, 9); return [`${a} × ${b} + ${c} × ${d}`, a * b + c * d]; }
      if (t === 3) {
        let a = inteiro(r, 3, 9), b = inteiro(r, 3, 9), c = inteiro(r, 2, 6), d = inteiro(r, 2, 6);
        if (a * b < c * d) [a, b, c, d] = [c, d, a, b];
        return [`${a} × ${b} − ${c} × ${d}`, a * b - c * d];
      }
      if (t === 4) { const c = inteiro(r, 2, 9), k = inteiro(r, 2, 9), a = inteiro(r, 1, c * k - 1); return [`(${a} + ${c * k - a}) ÷ ${c}`, k]; }
      const b = inteiro(r, 2, 9), q = inteiro(r, 2, 9), c = inteiro(r, 2, 9), d = inteiro(r, 2, 9); return [`${b * q} ÷ ${b} + ${c} × ${d}`, q + c * d];
    } }
  ];

  const nivelDe = acertos => Math.min(NIVEIS.length, Math.floor(acertos / POR_NIVEL) + 1);

  // Tempo da conta (segundos). No Mestre, cada acerto a mais tira 0,2 s, até o mínimo de 7 s:
  // assim a partida sempre termina, mesmo para quem é muito rápido.
  function tempoDaConta(acertos) {
    const nivel = nivelDe(acertos);
    const base = TEMPO_POR_NIVEL[nivel - 1];
    if (nivel < NIVEIS.length) return base;
    const alem = acertos - (NIVEIS.length - 1) * POR_NIVEL;
    return Math.max(7, Math.round((base - 0.2 * alem) * 10) / 10);
  }

  // Uma sequência de contas por nível, cada uma com o seu gerador: assim a k-ésima conta
  // do nível N é a mesma para todo mundo que joga com a mesma semente.
  function criarSequencia(semente) {
    const fluxos = {};
    return function proxima(nivel) {
      const f = fluxos[nivel] || (fluxos[nivel] = { r: aleatorioCom((semente ^ Math.imul(nivel, 0x9E3779B1)) >>> 0), ultima: null });
      let conta = NIVEIS[nivel - 1].gerar(f.r);
      for (let i = 0; i < 5 && conta[0] === f.ultima; i++) conta = NIVEIS[nivel - 1].gerar(f.r); // não repete a anterior
      f.ultima = conta[0];
      return conta;
    };
  }

  // Emblemas: só visuais. Com conta, vão para o baú (arena_itens, raridade 'jogo').
  const EMBLEMAS = [
    { id: 'jogo_10', emoji: '🛴', nome: 'Patinete', regra: 'Acerte 10 contas numa partida', ganhou: p => p.acertos >= 10 },
    { id: 'jogo_20', emoji: '🚲', nome: 'Bicicleta', regra: 'Acerte 20 contas numa partida', ganhou: p => p.acertos >= 20 },
    { id: 'jogo_30', emoji: '🏍️', nome: 'Moto', regra: 'Acerte 30 contas numa partida', ganhou: p => p.acertos >= 30 },
    { id: 'jogo_40', emoji: '🏎️', nome: 'Fórmula 1', regra: 'Acerte 40 contas numa partida', ganhou: p => p.acertos >= 40 },
    { id: 'jogo_50', emoji: '✈️', nome: 'Jato', regra: 'Acerte 50 contas numa partida', ganhou: p => p.acertos >= 50 },
    { id: 'jogo_limpo', emoji: '💯', nome: 'Sem errar', regra: 'Acerte 15 ou mais sem nenhum erro', ganhou: p => p.acertos >= 15 && p.erros === 0 }
  ];
  const emblemasDaPartida = p => EMBLEMAS.filter(e => e.ganhou(p)).map(e => e.id);

  // O que o servidor aceita guardar de uma partida.
  function partidaValida(p) {
    if (!p || typeof p !== 'object') return null;
    const { acertos, erros } = p;
    if (!Number.isInteger(acertos) || !Number.isInteger(erros)) return null;
    if (acertos < 0 || acertos > MAX_ACERTOS || erros < 0 || erros > 500) return null;
    return { acertos, erros };
  }

  // Link de desafio: ?d=<semente em base 36>&r=<acertos de quem desafiou>.
  function lerDesafio(busca) {
    const p = new URLSearchParams(busca || '');
    const d = p.get('d') || '', r = p.get('r') || '';
    if (!/^[0-9a-z]{1,7}$/.test(d)) return null;
    const semente = parseInt(d, 36) >>> 0;
    const alvo = /^\d{1,3}$/.test(r) && Number(r) <= MAX_ACERTOS ? Number(r) : null;
    return { semente, alvo };
  }
  const linkDoDesafio = (semente, acertos) => `https://mmestudos.com.br/jogo.html?d=${(semente >>> 0).toString(36)}&r=${acertos}`;

  const api = { POR_NIVEL, VIDAS, TEMPO_POR_NIVEL, tempoDaConta, MAX_ACERTOS, NIVEIS, nivelDe, aleatorioCom, criarSequencia, EMBLEMAS, emblemasDaPartida, partidaValida, lerDesafio, linkDoDesafio };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof document === 'undefined') return;

  // ===================== Tela =====================
  const API_URL = ['localhost', '127.0.0.1'].includes(location.hostname) ? 'http://localhost:3000' : 'https://enem-api-cbo6.onrender.com';
  const CHAVE = 'mm_jogo_contas';
  const $ = id => document.getElementById(id);
  const lerLocal = () => { try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { return {}; } };
  const gravarLocal = d => { try { localStorage.setItem(CHAVE, JSON.stringify(d)); } catch (e) { /* aba anônima: segue sem guardar */ } };
  const token = () => { try { return localStorage.getItem('mm_token'); } catch (e) { return null; } };

  const desafio = lerDesafio(location.search);
  let conta = null; // dados da conta da pessoa no servidor: { recorde, partidas, tem: [ids] }
  const j = { fase: 'inicio', semente: 0, proxima: null, acertos: 0, erros: 0, pulos: 0, estouros: 0, vidas: VIDAS, texto: '', resposta: 0, digitado: '', fimEm: 0, duracao: 0, quadro: 0, limpar: 0 };

  function mostrar(tela) {
    for (const t of ['tela-inicio', 'tela-jogo', 'tela-fim']) $(t).hidden = t !== tela;
    document.body.classList.toggle('jogando', tela === 'tela-jogo');
  }

  function recordeAtual() { return Math.max(lerLocal().recorde || 0, conta ? conta.recorde : 0); }

  function desenharInicio() {
    const rec = recordeAtual();
    $('recorde-inicio').textContent = rec ? `Seu recorde: ${rec} ${rec === 1 ? 'conta' : 'contas'}` : 'Você ainda não jogou. Bora?';
    if (desafio && desafio.alvo !== null) {
      $('aviso-desafio').hidden = false;
      $('aviso-desafio').textContent = `🔥 Desafio: alguém acertou ${desafio.alvo} ${desafio.alvo === 1 ? 'conta' : 'contas'} com estas mesmas contas. Você consegue passar?`;
    }
    desenharEmblemas($('emblemas-inicio'), new Set([...(lerLocal().emblemas || []), ...(conta ? conta.tem : [])]), new Set());
  }

  function desenharEmblemas(alvo, tem, novos) {
    alvo.textContent = '';
    for (const e of EMBLEMAS) {
      const el = document.createElement('span');
      el.className = 'emblema' + (tem.has(e.id) ? ' tem' : '') + (novos.has(e.id) ? ' novo' : '');
      el.title = tem.has(e.id) ? e.nome : e.regra;
      const ic = document.createElement('b'); ic.textContent = tem.has(e.id) ? e.emoji : '?';
      const nm = document.createElement('small'); nm.textContent = tem.has(e.id) ? e.nome : e.regra;
      el.append(ic, nm);
      alvo.append(el);
    }
  }

  function novaSemente() {
    try { return crypto.getRandomValues(new Uint32Array(1))[0]; } catch (e) { return Math.floor(Math.random() * 4294967296); }
  }

  function comecar() {
    Object.assign(j, { fase: 'contagem', semente: desafio ? desafio.semente : novaSemente(), acertos: 0, erros: 0, pulos: 0, estouros: 0, vidas: VIDAS, digitado: '' });
    j.proxima = criarSequencia(j.semente);
    mostrar('tela-jogo');
    window.scrollTo(0, 0);
    $('placar').textContent = '0';
    $('nivel').textContent = `Nível 1 · ${NIVEIS[0].nome}`;
    $('barra').style.transform = 'scaleX(1)';
    $('segundos').textContent = TEMPO_POR_NIVEL[0];
    desenharVidas();
    $('resposta').textContent = '';
    let n = 3;
    const contar = () => {
      if (j.fase !== 'contagem') return;
      if (n > 0) { $('conta').textContent = n; $('conta').classList.add('contagem'); n--; setTimeout(contar, 550); return; }
      $('conta').classList.remove('contagem');
      j.fase = 'jogando';
      proximaConta();
      j.quadro = requestAnimationFrame(relogio);
    };
    contar();
  }

  function proximaConta() {
    const nivel = nivelDe(j.acertos);
    [j.texto, j.resposta] = j.proxima(nivel);
    j.digitado = '';
    $('conta').textContent = j.texto;
    $('resposta').textContent = '';
    $('resposta').className = '';
    // O relógio volta cheio a cada conta nova.
    j.duracao = tempoDaConta(j.acertos) * 1000;
    j.fimEm = performance.now() + j.duracao;
  }

  function relogio() {
    if (j.fase !== 'jogando') return;
    const resta = Math.max(0, j.fimEm - performance.now());
    $('barra').style.transform = `scaleX(${resta / j.duracao})`;
    $('segundos').textContent = Math.ceil(resta / 1000);
    $('tempo').classList.toggle('acabando', resta < 2500);
    if (resta <= 0) { j.estouros++; return perderVida('Tempo!'); }
    j.quadro = requestAnimationFrame(relogio);
  }

  function desenharVidas() {
    $('vidas').textContent = '❤️'.repeat(j.vidas) + '🤍'.repeat(VIDAS - j.vidas);
    $('vidas').setAttribute('aria-label', `${j.vidas} de ${VIDAS} vidas`);
  }

  // Tempo esgotado ou pulo: mostra a resposta certa, tira uma vida e segue (ou acaba).
  function perderVida(motivo) {
    j.fase = 'pausa';
    cancelAnimationFrame(j.quadro);
    clearTimeout(j.limpar);
    j.vidas--;
    desenharVidas();
    piscar('erro');
    if (navigator.vibrate) navigator.vibrate(80);
    $('resposta').className = 'errado';
    $('resposta').textContent = `${motivo} Era ${j.resposta}`;
    setTimeout(() => {
      if (j.fase !== 'pausa') return; // saiu do jogo
      if (j.vidas <= 0) return terminar();
      j.fase = 'jogando';
      proximaConta();
      j.quadro = requestAnimationFrame(relogio);
    }, 1100);
  }

  function digitar(d) {
    if (j.fase !== 'jogando') return;
    clearTimeout(j.limpar);
    if ($('resposta').classList.contains('errado')) { j.digitado = ''; $('resposta').className = ''; }
    if (j.digitado.length >= 5) return;
    j.digitado += d;
    $('resposta').textContent = j.digitado;
    if (j.digitado.length >= String(j.resposta).length) conferir();
  }

  function conferir() {
    if (Number(j.digitado) === j.resposta) {
      const antes = nivelDe(j.acertos);
      j.acertos++;
      $('placar').textContent = j.acertos;
      piscar('certo');
      const agora = nivelDe(j.acertos);
      if (agora > antes) subiuDeNivel(agora);
      proximaConta();
    } else {
      j.erros++;
      $('resposta').className = 'errado';
      piscar('erro');
      if (navigator.vibrate) navigator.vibrate(40);
      j.limpar = setTimeout(() => { if (j.fase === 'jogando') { j.digitado = ''; $('resposta').textContent = ''; $('resposta').className = ''; } }, 400);
    }
  }

  function apagar() {
    if (j.fase !== 'jogando') return;
    if ($('resposta').classList.contains('errado')) { $('resposta').className = ''; j.digitado = ''; }
    j.digitado = j.digitado.slice(0, -1);
    $('resposta').textContent = j.digitado;
  }

  function pular() {
    if (j.fase !== 'jogando') return;
    j.pulos++;
    perderVida('Pulou.');
  }

  function piscar(tipo) {
    const el = $('quadro-conta');
    el.classList.remove('certo', 'erro');
    void el.offsetWidth; // reinicia a animação
    el.classList.add(tipo);
  }

  function subiuDeNivel(n) {
    $('nivel').textContent = `Nível ${n} · ${NIVEIS[n - 1].nome}`;
    const aviso = $('aviso-nivel');
    aviso.textContent = `Nível ${n}: ${NIVEIS[n - 1].nome}${NIVEIS[n - 1].dica ? `\n${NIVEIS[n - 1].dica}` : ''}`;
    aviso.classList.remove('aparece'); void aviso.offsetWidth; aviso.classList.add('aparece');
  }

  async function terminar() {
    j.fase = 'fim';
    cancelAnimationFrame(j.quadro);
    const partida = { acertos: j.acertos, erros: j.erros };
    const local = lerLocal();
    const recordeAntes = recordeAtual();
    const ganhos = emblemasDaPartida(partida);
    const tinha = new Set([...(local.emblemas || []), ...(conta ? conta.tem : [])]);
    const novos = new Set(ganhos.filter(id => !tinha.has(id)));
    gravarLocal({ recorde: Math.max(local.recorde || 0, j.acertos), partidas: (local.partidas || 0) + 1, emblemas: [...new Set([...(local.emblemas || []), ...ganhos])] });

    mostrar('tela-fim');
    window.scrollTo(0, 0);
    $('fim-acertos').textContent = j.acertos;
    $('fim-detalhe').textContent = `Chegou ao nível ${nivelDe(j.acertos)} (${NIVEIS[nivelDe(j.acertos) - 1].nome}) · ${j.erros} ${j.erros === 1 ? 'resposta errada' : 'respostas erradas'}${j.estouros ? ` · ${j.estouros}× o tempo acabou` : ''}${j.pulos ? ` · ${j.pulos} ${j.pulos === 1 ? 'pulo' : 'pulos'}` : ''}`;
    const novoRecorde = j.acertos > recordeAntes && j.acertos > 0;
    $('fim-recorde').textContent = novoRecorde ? `🏆 Novo recorde! (antes: ${recordeAntes})` : `Seu recorde: ${Math.max(recordeAntes, j.acertos)}`;
    $('fim-recorde').classList.toggle('novo', novoRecorde);
    if (desafio && desafio.alvo !== null) {
      const v = j.acertos - desafio.alvo;
      $('fim-desafio').hidden = false;
      $('fim-desafio').textContent = v > 0 ? `🔥 Você passou o desafio: ${j.acertos} contra ${desafio.alvo}!`
        : v === 0 ? `🤝 Empate no desafio: ${j.acertos} a ${desafio.alvo}.` : `Faltaram ${-v} para passar o desafio (${desafio.alvo}). Tenta de novo: as contas são as mesmas.`;
    }
    desenharEmblemas($('emblemas-fim'), new Set([...tinha, ...ganhos]), novos);
    $('fim-novos').textContent = novos.size ? `Emblema novo: ${[...novos].map(id => { const e = EMBLEMAS.find(x => x.id === id); return `${e.emoji} ${e.nome}`; }).join(', ')}` : '';
    $('compartilhar').href = 'https://wa.me/?text=' + encodeURIComponent(
      `Acertei ${j.acertos} ${j.acertos === 1 ? 'conta' : 'contas'} no Conta Turbo ⏱️ e cheguei no nível ${nivelDe(j.acertos)}. Com as mesmas contas, você consegue passar? ${linkDoDesafio(j.semente, j.acertos)}`);
    salvarNaConta(partida, novos);
  }

  async function salvarNaConta(partida, novosLocais) {
    const aviso = $('fim-conta');
    const t = token();
    if (!t) {
      aviso.textContent = '';
      const a = document.createElement('a'); a.href = '/?origem=jogo'; a.textContent = 'Entre na sua conta';
      aviso.append(a, ' para guardar o recorde e levar os emblemas para o seu baú.');
      return;
    }
    aviso.textContent = 'Salvando na sua conta…';
    try {
      const r = await fetch(`${API_URL}/api/jogo-contas/partida`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify(partida)
      });
      if (r.status === 401) { aviso.textContent = 'Sua sessão expirou. Entre de novo no site para salvar os próximos recordes.'; return; }
      if (!r.ok) throw new Error(r.status);
      const d = await r.json();
      conta = { recorde: d.recorde, partidas: d.partidas, tem: d.tem };
      aviso.textContent = d.novos.length ? 'Salvo! Os emblemas novos já estão no seu baú.' : 'Salvo na sua conta.';
    } catch (e) {
      aviso.textContent = 'Não consegui salvar na conta agora, mas o recorde ficou guardado neste aparelho.';
    }
  }

  async function carregarConta() {
    const t = token();
    if (!t) return;
    try {
      const r = await fetch(`${API_URL}/api/jogo-contas`, { headers: { Authorization: 'Bearer ' + t } });
      if (!r.ok) return;
      const d = await r.json();
      conta = { recorde: d.recorde, partidas: d.partidas, tem: d.tem };
      if (j.fase === 'inicio') desenharInicio();
    } catch (e) { /* sem internet ou servidor acordando: segue com o que está no aparelho */ }
  }

  async function copiarLink() {
    const link = linkDoDesafio(j.semente, j.acertos);
    try { await navigator.clipboard.writeText(link); $('copiar').textContent = 'Link copiado!'; }
    catch (e) { window.prompt('Copie o link do desafio:', link); }
    setTimeout(() => { $('copiar').textContent = 'Copiar link'; }, 2000);
  }

  function ligar() {
    // O teclado responde no toque (pointerdown), sem esperar o "click", que no celular atrasa.
    for (const b of document.querySelectorAll('#teclado button')) {
      const agir = () => { const v = b.dataset.tecla; if (v === 'apagar') apagar(); else if (v === 'pular') pular(); else digitar(v); };
      b.addEventListener('pointerdown', e => { e.preventDefault(); agir(); });
      b.addEventListener('click', e => { if (e.detail === 0) agir(); }); // ativado pelo teclado (Enter/espaço)
    }
    document.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (j.fase === 'jogando') {
        if (/^[0-9]$/.test(e.key)) { e.preventDefault(); digitar(e.key); }
        else if (e.key === 'Backspace') { e.preventDefault(); apagar(); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); pular(); }
      } else if (e.key === 'Enter' && (j.fase === 'inicio' || j.fase === 'fim') && !$('ajuda').open && !(e.target.closest && e.target.closest('a, button'))) {
        e.preventDefault(); comecar();
      }
    });
    $('comecar').addEventListener('click', comecar);
    const ajuda = $('ajuda');
    $('abrir-ajuda').addEventListener('click', () => {
      if (ajuda.showModal) ajuda.showModal(); else ajuda.setAttribute('open', '');
      ajuda.scrollTop = 0; $('ajuda-titulo').focus({ preventScroll: true }); // abre no começo, não no botão do fim
    });
    $('fechar-ajuda').addEventListener('click', () => { if (ajuda.close) ajuda.close(); else ajuda.removeAttribute('open'); });
    ajuda.addEventListener('click', e => { if (e.target === ajuda && ajuda.close) ajuda.close(); }); // toque fora fecha
    $('de-novo').addEventListener('click', comecar);
    $('copiar').addEventListener('click', copiarLink);
    $('sair').addEventListener('click', () => { if (['jogando', 'contagem', 'pausa'].includes(j.fase)) { j.fase = 'inicio'; cancelAnimationFrame(j.quadro); mostrar('tela-inicio'); desenharInicio(); } });
  }

  ligar();
  desenharInicio();
  carregarConta();
})(this);
