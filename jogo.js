// Conta Turbo (jogo.html). Dois modos:
// - Pistas: Soma, Subtração, Multiplicação, Divisão e Misturadas, com 50 fases de 10 contas cada.
//   Passa a fase com 8 certas; 8 = 1 estrela, 9 = 2, 10 = 3 (no ritmo Calma, sem relógio, no máximo 2).
//   O ritmo (Calma, Normal, Turbo) muda o tempo de cada conta.
// - Corrida infinita: cada conta tem o seu relógio, que volta cheio a cada acerto. Deixar o tempo
//   acabar (ou pular) custa uma das 3 vidas. A cada 5 certas o nível sobe, da soma ao Mestre.
// Regras puras em cima (também usadas pelo servidor em jogo-contas.js e nos testes), tela embaixo.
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

  // ===================== Pistas =====================
  const FASES = 50, CONTAS_POR_FASE = 10, PARA_PASSAR = 8;
  const RITMOS = ['calma', 'normal', 'turbo'];
  const FATOR_DO_RITMO = { normal: 1, turbo: 0.6 }; // calma: sem relógio

  // O maior número da soma cresce devagar: 6 na fase 1, ~16 na 10, ~90 na 25, ~1.580 na 50.
  const teto = f => Math.round(5 * Math.pow(1.122, f));
  // [a mínimo, a máximo, b mínimo, b máximo] da multiplicação (e da divisão, ao contrário).
  function faixaMult(f) {
    if (f <= 8) return [2, f + 1, 2, 10];            // tabuada, um número de cada vez
    if (f <= 16) return [2, 12, 2, 12];              // tabuada completa até 12
    if (f <= 30) return [11, 9 + (f - 16) * 3, 3, 9]; // dois dígitos × um dígito
    return [12, 51 + (f - 30) * 2, 11, 11 + (f - 30)]; // dois dígitos × dois dígitos
  }

  const PISTAS = [
    { id: 'soma', nome: 'Soma', op: '+', resumo: 'de 3 + 4 até contas de milhar', gerar: (r, f) => {
      const M = teto(f), m = Math.max(1, Math.floor(M / 4));
      if (f >= 35 && r() < 0.35) {
        const h = Math.floor(M / 2), a = inteiro(r, m, h), b = inteiro(r, m, h), c = inteiro(r, m, h);
        return [`${a} + ${b} + ${c}`, a + b + c];
      }
      const a = inteiro(r, m, M), b = inteiro(r, m, M); return [`${a} + ${b}`, a + b];
    } },
    { id: 'subtracao', nome: 'Subtração', op: '−', resumo: 'de 8 − 3 até contas de milhar', gerar: (r, f) => {
      const M = Math.round(teto(f) * 1.3), a = inteiro(r, Math.max(2, Math.floor(M / 3)), M), b = inteiro(r, 1, a - 1);
      return [`${a} − ${b}`, a - b];
    } },
    { id: 'multiplicacao', nome: 'Multiplicação', op: '×', resumo: 'da tabuada até 91 × 31', gerar: (r, f) => {
      const [a1, a2, b1, b2] = faixaMult(f), a = inteiro(r, a1, a2), b = inteiro(r, b1, b2);
      return r() < 0.5 ? [`${a} × ${b}`, a * b] : [`${b} × ${a}`, a * b];
    } },
    { id: 'divisao', nome: 'Divisão', op: '÷', resumo: 'sempre exata, até 2.821 ÷ 31', gerar: (r, f) => {
      const [a1, a2, b1, b2] = faixaMult(f), q = inteiro(r, a1, a2), d = inteiro(r, Math.max(2, b1), b2);
      return [`${q * d} ÷ ${d}`, q];
    } },
    { id: 'misturadas', nome: 'Misturadas', op: '±', resumo: 'as quatro juntas, com parênteses no fim', gerar: (r, f) => {
      if (f <= 15) return NIVEIS[5].gerar(r);  // duas operações
      if (f <= 35) return NIVEIS[10].gerar(r); // três ou quatro números, parênteses
      const t = inteiro(r, 0, 3);
      if (t === 0) { const a = inteiro(r, 10, 40), b = inteiro(r, 10, 40), c = inteiro(r, 2, 9); return [`(${a} + ${b}) × ${c}`, (a + b) * c]; }
      if (t === 1) {
        let a = inteiro(r, 6, 15), b = inteiro(r, 6, 15), c = inteiro(r, 2, 9), d = inteiro(r, 2, 9);
        if (a * b < c * d) [a, b, c, d] = [c, d, a, b];
        return [`${a} × ${b} − ${c} × ${d}`, a * b - c * d];
      }
      if (t === 2) { const c = inteiro(r, 2, 9), k = inteiro(r, 3, 15), b = inteiro(r, 5, 60); return [`(${b + c * k} − ${b}) ÷ ${c}`, k]; }
      const a = inteiro(r, 6, 15), b = inteiro(r, 3, 9), d = inteiro(r, 2, 9), q = inteiro(r, 2, 12);
      return [`${a} × ${b} + ${d * q} ÷ ${d}`, a * b + q];
    } }
  ];
  const PISTA_POR_ID = Object.fromEntries(PISTAS.map(p => [p.id, p]));

  // Segundos para cada conta numa fase (null no ritmo Calma: sem relógio).
  function tempoNaPista(id, f, ritmo) {
    if (!FATOR_DO_RITMO[ritmo]) return null;
    const base = { soma: 6 + f * 0.14, subtracao: 6 + f * 0.14, multiplicacao: 7 + f * 0.2, divisao: 7 + f * 0.2, misturadas: 10 + f * 0.2 }[id];
    return Math.max(3, Math.round(base * FATOR_DO_RITMO[ritmo]));
  }

  // 8 certas = 1 estrela, 9 = 2, 10 = 3. Sem relógio (Calma), no máximo 2.
  function estrelasDaFase(certas, ritmo) {
    if (certas < PARA_PASSAR) return 0;
    if (certas === PARA_PASSAR) return 1;
    if (certas < CONTAS_POR_FASE) return 2;
    return ritmo === 'calma' ? 2 : 3;
  }

  // Progresso: { soma: { estrelas: [3, 2, 0, ...] }, ... } (posição = fase - 1). Só aceita o formato certo.
  function limparProgresso(p) {
    const saida = {};
    if (!p || typeof p !== 'object' || Array.isArray(p)) return saida;
    for (const { id } of PISTAS) {
      const e = p[id] && Array.isArray(p[id].estrelas) ? p[id].estrelas : null;
      if (e && e.length) saida[id] = { estrelas: e.slice(0, FASES).map(x => (Number.isInteger(x) && x >= 0 && x <= 3 ? x : 0)) };
    }
    return saida;
  }
  // Junta dois progressos (do aparelho e da conta) ficando com a melhor nota de cada fase.
  function juntarProgresso(a, b) {
    const A = limparProgresso(a), B = limparProgresso(b), saida = {};
    for (const { id } of PISTAS) {
      const ea = A[id] ? A[id].estrelas : [], eb = B[id] ? B[id].estrelas : [];
      const n = Math.max(ea.length, eb.length);
      if (n) saida[id] = { estrelas: Array.from({ length: n }, (_, i) => Math.max(ea[i] || 0, eb[i] || 0)) };
    }
    return saida;
  }
  const estrelasDe = (prog, id) => (prog && prog[id] ? prog[id].estrelas : []);
  // Fases passadas em sequência desde a 1: a seguinte é a que está liberada.
  function fasesPassadas(prog, id) { const e = estrelasDe(prog, id); let n = 0; while (n < e.length && e[n] > 0) n++; return n; }
  const faseLiberada = (prog, id) => Math.min(FASES, fasesPassadas(prog, id) + 1);
  const estrelasDaPista = (prog, id) => estrelasDe(prog, id).reduce((s, x) => s + x, 0);
  const totalDeEstrelas = prog => PISTAS.reduce((s, p) => s + estrelasDaPista(prog, p.id), 0);

  const api = {
    POR_NIVEL, VIDAS, TEMPO_POR_NIVEL, tempoDaConta, MAX_ACERTOS, NIVEIS, nivelDe, aleatorioCom, criarSequencia, EMBLEMAS, emblemasDaPartida, partidaValida, lerDesafio, linkDoDesafio,
    FASES, CONTAS_POR_FASE, PARA_PASSAR, RITMOS, PISTAS, faixaMult, tempoNaPista, estrelasDaFase, limparProgresso, juntarProgresso, fasesPassadas, faseLiberada, estrelasDaPista, totalDeEstrelas
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof document === 'undefined') return;

  // ===================== Tela =====================
  const API_URL = ['localhost', '127.0.0.1'].includes(location.hostname) ? 'http://localhost:3000' : 'https://enem-api-cbo6.onrender.com';
  const CHAVE = 'mm_jogo_contas';
  const $ = id => document.getElementById(id);
  const lerLocal = () => { try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { return {}; } };
  const gravarLocal = d => { try { localStorage.setItem(CHAVE, JSON.stringify(d)); } catch (e) { /* aba anônima: segue sem guardar */ } };
  const atualizarLocal = mudar => { const d = lerLocal(); mudar(d); gravarLocal(d); return d; };
  const token = () => { try { return localStorage.getItem('mm_token'); } catch (e) { return null; } };
  const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

  // Visual: espaco (o padrão do site), a (rodovia à noite), b (kart arcade), c (painel do carro), mistura ou atletismo.
  // ?tema= escolhe. O 3D do espaço já vem ligado (só em aparelho que aguenta, veja pode3D); ?3d=0 desliga,
  // ?3d=1 liga o do atletismo. TEMA_PADRAO e TEMA_3D (usados nas prévias) mudam esse padrão.
  const TEMAS = ['a', 'b', 'c', 'mistura', 'atletismo', 'espaco'];
  const temaPedido = new URLSearchParams(location.search).get('tema');
  const tema = TEMAS.includes(temaPedido) ? temaPedido : (TEMAS.includes(raiz.TEMA_PADRAO) ? raiz.TEMA_PADRAO : 'espaco');
  document.documentElement.dataset.tema = tema;
  const MEDALHAS = ['', 'bronze', 'prata', 'ouro'];
  const DESTINOS = { soma: 'à Lua', subtracao: 'a Marte', multiplicacao: 'a Júpiter', divisao: 'a Saturno', misturadas: 'a Netuno' };
  // Planetas do visual espaço, desenhados em SVG: superfície com textura (ruído e faixas que ondulam),
  // sombra do lado da noite, brilho da atmosfera na borda e anéis que passam por trás e pela frente.
  // k é um prefixo para os ids não se repetirem na página (cada planeta aparece uma vez por prefixo).
  function svgPlaneta(id, k) {
    const y = lat => (50 - 40 * Math.sin(lat * Math.PI / 180)).toFixed(1); // faixas mais finas perto dos polos, como numa esfera
    const faixas = lista => lista.map(([de, ate, cor]) => `<rect x="-15" y="${y(ate)}" width="130" height="${(y(de) - y(ate) + 0.8).toFixed(1)}" fill="${cor}"/>`).join('');
    const ruido = (freq, forca, semente) => `<filter id="${k}n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="5" seed="${semente}"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ${forca} 0 0 0 ${(-forca / 2.4).toFixed(2)}"/></filter>`;
    const ondas = escala => `<filter id="${k}d" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.16" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="${escala}" xChannelSelector="R" yChannelSelector="G"/></filter>`;
    const borrao = `<filter id="${k}b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.8"/></filter>`;
    const cratera = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#a3a9b6"/><circle cx="${cx + r * .18}" cy="${cy + r * .18}" r="${r * .78}" fill="#7d8494"/>`;
    const P = {
      soma: { atm: '#dfe6f5', defs: ruido(0.07, 2, 4) + borrao, sup: `<rect width="100" height="100" fill="#bcc2ce"/>
        <g filter="url(#${k}b)" fill="#7f8697" opacity=".6"><ellipse cx="38" cy="42" rx="13" ry="9"/><ellipse cx="60" cy="33" rx="9" ry="6"/><ellipse cx="56" cy="60" rx="14" ry="7"/></g>
        ${cratera(30, 64, 5)}${cratera(70, 66, 4)}${cratera(46, 24, 3)}${cratera(73, 45, 3.5)}${cratera(23, 44, 2.6)}${cratera(52, 80, 3)}
        <rect width="100" height="100" filter="url(#${k}n)" opacity=".6"/>` },
      subtracao: { atm: '#ff9a6b', defs: ruido(0.06, 2, 9) + borrao, sup: `<rect width="100" height="100" fill="#c9562c"/>
        <g filter="url(#${k}b)"><ellipse cx="44" cy="54" rx="17" ry="7" transform="rotate(-18 44 54)" fill="#7a2b14" opacity=".65"/><ellipse cx="66" cy="40" rx="10" ry="5" fill="#86331a" opacity=".55"/><ellipse cx="30" cy="34" rx="8" ry="5" fill="#e88a55" opacity=".6"/><ellipse cx="60" cy="72" rx="12" ry="5" fill="#e07a48" opacity=".5"/></g>
        <ellipse cx="50" cy="12" rx="17" ry="5" fill="#fff4ee" filter="url(#${k}b)"/>
        <rect width="100" height="100" filter="url(#${k}n)" opacity=".6"/>` },
      multiplicacao: { atm: '#ffd9a8', inclina: -10, defs: ondas(10) + ruido(0.09, 1.6, 2) + borrao, sup: `<g filter="url(#${k}d)">${faixas([[-90, -62, '#a8774f'], [-62, -44, '#e9d2ac'], [-44, -30, '#b36c3c'], [-30, -16, '#f2e0c2'], [-16, -6, '#c98d52'], [-6, 8, '#f6e8cf'], [8, 22, '#9c5a2f'], [22, 34, '#e4c497'], [34, 50, '#b97a45'], [50, 66, '#ecd7b4'], [66, 90, '#a37450']])}
        <ellipse cx="62" cy="63" rx="9" ry="5" fill="#e8b48a"/><ellipse cx="62" cy="63" rx="6.5" ry="3.4" fill="#c0503a"/></g>
        <rect width="100" height="100" filter="url(#${k}n)" opacity=".5"/>` },
      divisao: { atm: '#fbe7b4', inclina: -20, anel: true, defs: ondas(5) + ruido(0.09, 1.4, 5), sup: `<g filter="url(#${k}d)">${faixas([[-90, -60, '#cfae73'], [-60, -40, '#efdcae'], [-40, -24, '#dcbd85'], [-24, -8, '#f5e6bd'], [-8, 6, '#e6c98f'], [6, 20, '#f7ebc8'], [20, 36, '#d8b67b'], [36, 56, '#f0deb0'], [56, 90, '#c9a66b']])}</g>
        <ellipse cx="50" cy="56" rx="64" ry="11" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="5"/>
        <rect width="100" height="100" filter="url(#${k}n)" opacity=".4"/>` },
      misturadas: { atm: '#8fc4ff', inclina: -6, defs: ondas(6) + ruido(0.08, 1.4, 8) + borrao, sup: `<g filter="url(#${k}d)">${faixas([[-90, -55, '#2a48b8'], [-55, -30, '#3d68e2'], [-30, -12, '#5585f3'], [-12, 10, '#3a63dc'], [10, 30, '#4c7bee'], [30, 60, '#3157cc'], [60, 90, '#2441a6']])}</g>
        <g filter="url(#${k}b)"><ellipse cx="42" cy="57" rx="7" ry="4" fill="#172a7e"/><ellipse cx="38" cy="36" rx="12" ry="1.6" fill="#e6f1ff" opacity=".8"/><ellipse cx="64" cy="66" rx="9" ry="1.3" fill="#e6f1ff" opacity=".7"/><ellipse cx="47" cy="53" rx="6" ry="1.2" fill="#e6f1ff" opacity=".7"/></g>
        <rect width="100" height="100" filter="url(#${k}n)" opacity=".4"/>` }
    }[id];
    if (!P) return '';
    const g = P.inclina ? ` transform="rotate(${P.inclina} 50 50)"` : '';
    // Anéis: C (fraco), B (o mais claro), a divisão de Cassini (o vão), A e a borda fina de fora.
    const aneis = metade => `<g clip-path="url(#${k}${metade})" fill="none">
      <ellipse cx="50" cy="50" rx="54" ry="11.6" stroke="#8f7d62" stroke-opacity=".35" stroke-width="3.5"/>
      <ellipse cx="50" cy="50" rx="59" ry="12.7" stroke="#e8d3a4" stroke-opacity=".85" stroke-width="5"/>
      <ellipse cx="50" cy="50" rx="64" ry="13.8" stroke="#f4e4bc" stroke-opacity=".95" stroke-width="5"/>
      <ellipse cx="50" cy="50" rx="71" ry="15.3" stroke="#d9c194" stroke-opacity=".8" stroke-width="4.5"/>
      <ellipse cx="50" cy="50" rx="75.2" ry="16.2" stroke="#cdb385" stroke-opacity=".55" stroke-width="2"/></g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -30 160 160"><defs>${P.defs}
      <radialGradient id="${k}g" r=".5"><stop offset=".78" stop-color="${P.atm}" stop-opacity=".32"/><stop offset="1" stop-color="${P.atm}" stop-opacity="0"/></radialGradient>
      <clipPath id="${k}c"><circle cx="50" cy="50" r="40"/></clipPath>
      <clipPath id="${k}t"><rect x="-40" y="-40" width="180" height="90"/></clipPath>
      <clipPath id="${k}f"><rect x="-40" y="50" width="180" height="90"/></clipPath>
      <radialGradient id="${k}s" cx=".3" cy=".28" r=".9"><stop offset=".32" stop-color="#050818" stop-opacity="0"/><stop offset=".62" stop-color="#050818" stop-opacity=".5"/><stop offset=".82" stop-color="#050818" stop-opacity=".9"/><stop offset="1" stop-color="#050818" stop-opacity=".98"/></radialGradient>
      <radialGradient id="${k}l" cx=".3" cy=".27" r=".4"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <radialGradient id="${k}a" r=".5"><stop offset=".72" stop-color="${P.atm}" stop-opacity="0"/><stop offset="1" stop-color="${P.atm}" stop-opacity=".6"/></radialGradient></defs>
      <circle cx="50" cy="50" r="50" fill="url(#${k}g)"/>
      <g${g}>${P.anel ? aneis('t') : ''}<g clip-path="url(#${k}c)">${P.sup}</g></g>
      <circle cx="50" cy="50" r="40" fill="url(#${k}a)"/><circle cx="50" cy="50" r="40" fill="url(#${k}s)"/><circle cx="50" cy="50" r="40" fill="url(#${k}l)"/>
      ${P.anel ? `<g${g}>${aneis('f')}</g>` : ''}</svg>`;
  }
  // Vira <img>: o navegador desenha o planeta uma vez e guarda; SVG com filtros solto na página é redesenhado
  // sempre que algo anima por perto (era isso que deixava a tela travando).
  const imgPlaneta = (id, k) => `<img src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgPlaneta(id, k))}" alt="" decoding="async" draggable="false">`;
  function pode3D() {
    try {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      if (navigator.connection && navigator.connection.saveData) return false;
      if ((navigator.deviceMemory || 4) < 4 || (navigator.hardwareConcurrency || 4) < 4) return false;
      const c = document.createElement('canvas');
      return !!(c.getContext('webgl2') || c.getContext('webgl'));
    } catch (e) { return false; }
  }
  if (tema === 'espaco') { const fundo = document.querySelector('.ceu .planeta-fundo'); if (fundo) fundo.innerHTML = imgPlaneta('divisao', 'pf-'); }
  const pedido3D = new URLSearchParams(location.search).get('3d');
  const quer3D = (tema === 'atletismo' || tema === 'espaco') && pedido3D !== '0' &&
    (pedido3D === '1' || raiz.TEMA_3D === true || (tema === 'espaco' && raiz.TEMA_3D !== false));
  // Carrega o Three.js (já guardado no site) e a cena só depois que o jogo está pronto para usar.
  function carregar3D() {
    if (!quer3D || !pode3D()) return;
    const carregar = src => new Promise((ok, falha) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = falha; document.head.append(s); });
    const passos = [];
    if (!raiz.THREE) passos.push(() => carregar('aulas/vendor/three-r128.min.js'));
    if (!raiz.ContaTurbo3D) passos.push(() => carregar('jogo-3d.js'));
    passos.reduce((p, f) => p.then(f), Promise.resolve())
      .then(() => { document.documentElement.dataset.cena3d = 'on'; raiz.ContaTurbo3D.iniciar(); })
      .catch(() => { /* sem 3D: fica a versão em CSS */ });
  }
  const icone = (id, classe = '') => `<svg class="ic ${classe}" aria-hidden="true"><use href="#i-${id}"></use></svg>`;

  const desafio = lerDesafio(location.search);
  let conta = null; // dados da conta no servidor: { recorde, partidas, tem: [ids], pistas }
  const j = {
    modo: 'corrida', fase: 'inicio', semente: 0, proxima: null, acertos: 0, erros: 0, pulos: 0, estouros: 0, vidas: VIDAS,
    pista: null, nFase: 1, ritmo: 'normal', r: null, feitas: 0, certas: 0, marcas: [], tempoAtivo: 0, contaDesde: 0,
    texto: '', resposta: 0, digitado: '', fimEm: 0, duracao: 0, quadro: 0, limpar: 0
  };
  j.ritmo = RITMOS.includes(lerLocal().ritmo) ? lerLocal().ritmo : 'normal';

  const TELAS = ['tela-inicio', 'tela-mapa', 'tela-jogo', 'tela-fase', 'tela-fim'];
  function mostrar(tela) {
    for (const t of TELAS) $(t).hidden = t !== tela;
    document.documentElement.dataset.tela = tela;
    document.body.classList.toggle('jogando', tela === 'tela-jogo');
    window.scrollTo(0, 0);
  }

  const progresso = () => juntarProgresso(lerLocal().pistas, conta && conta.pistas);
  function recordeAtual() { return Math.max(lerLocal().recorde || 0, conta ? conta.recorde : 0); }
  const textoEstrelas = n => [1, 2, 3].map(i => icone('estrela', i <= n ? 'cheia' : 'vazia')).join('');

  // ---------- Tela inicial ----------
  function desenharInicio() {
    const prog = progresso();
    $('total-estrelas').innerHTML = `${icone('estrela')}<span>${totalDeEstrelas(prog)}</span>`;
    document.documentElement.dataset.ritmo = j.ritmo;
    desenharVelocimetro();
    desenharGiro();
    for (const b of document.querySelectorAll('#ritmos button')) {
      const ativo = b.dataset.ritmo === j.ritmo;
      b.classList.toggle('ativo', ativo);
      b.setAttribute('aria-checked', ativo);
    }
    $('pistas').innerHTML = PISTAS.map(p => {
      const feitas = fasesPassadas(prog, p.id), pct = Math.round(100 * feitas / FASES);
      const est = estrelasDaPista(prog, p.id), arco = (163.4 * Math.max(feitas, 0.4) / FASES).toFixed(1);
      return `<button type="button" class="pista c-${p.id}" data-pista="${p.id}" aria-label="${p.nome}: ${feitas >= FASES ? 'pista completa' : `fase ${feitas + 1} de ${FASES}`}, ${plural(est, 'estrela', 'estrelas')}">
        <span class="escudo" aria-hidden="true">${p.op}</span>
        <svg class="anel" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" class="anel-fundo"></circle><circle cx="32" cy="32" r="26" class="anel-cheio" stroke-dasharray="${arco} 163.4" transform="rotate(-90 32 32)"></circle><text x="32" y="42" text-anchor="middle">${p.op}</text></svg>
        <span class="planeta p-${p.id}" aria-hidden="true">${tema === 'espaco' ? imgPlaneta(p.id, 'pl-' + p.id) : ''}</span>
        <span class="info"><span class="destino">Rumo ${DESTINOS[p.id]}</span><span class="nome">${p.nome}</span><span class="resumo">${p.resumo}</span>
          <span class="estrada" aria-hidden="true"><i style="width:${pct}%"></i><em style="left:${pct}%">${icone('carro')}</em></span>
          <span class="andamento"><span>${feitas >= FASES ? 'Pista completa' : `Fase ${feitas + 1} de ${FASES}`}</span><span class="est">${icone('estrela')}${est}</span></span></span>
        <span class="selo" aria-hidden="true">${icone('estrela')}${est}</span>
        <span class="raia" aria-hidden="true">${PISTAS.indexOf(p) + 1}</span>
        <span class="medalhas" aria-hidden="true">${[3, 2, 1].map(n => `<span class="m-${MEDALHAS[n]}"><i></i>${estrelasDe(prog, p.id).filter(x => x === n).length}</span>`).join('')}</span>
      </button>`;
    }).join('');
    const rec = recordeAtual();
    $('recorde-inicio').textContent = rec ? `Recorde: ${plural(rec, 'conta', 'contas')}` : 'Ainda sem recorde';
    $('vidas-inicio').innerHTML = icone('coracao').repeat(VIDAS);
    if (desafio && desafio.alvo !== null) {
      $('aviso-desafio').hidden = false;
      $('aviso-desafio').textContent = `🔥 Desafio na Corrida infinita: alguém acertou ${plural(desafio.alvo, 'conta', 'contas')} com estas mesmas contas. Você consegue passar?`;
    }
    desenharEmblemas($('emblemas-inicio'), new Set([...(lerLocal().emblemas || []), ...(conta ? conta.tem : [])]), new Set());
  }

  // Velocímetro: contas certas por minuto na última fase de pista (0 a 60).
  const VEL_MAX = 60;
  function desenharVelocimetro() {
    const v = lerLocal().velocidade;
    const tem = Number.isFinite(v) && v > 0;
    const fracao = tem ? Math.min(1, v / VEL_MAX) : 0;
    $('vel-numero').textContent = tem ? v : '–';
    $('crono-numero').textContent = tem ? v : '–';
    $('vel-texto').textContent = tem ? 'contas por minuto na sua última fase' : 'jogue uma fase para medir sua velocidade';
    // O arco e o ponteiro vão de -120° (zero) a +120° (60 por minuto).
    requestAnimationFrame(() => {
      $('vel-ponteiro').style.transform = `rotate(${-120 + 240 * fracao}deg)`;
      $('vel-arco').style.strokeDashoffset = (1 - fracao).toFixed(3);
    });
  }
  // Conta-giros da Corrida: um traço por nível, aceso até o melhor nível já alcançado.
  function desenharGiro() {
    const melhor = lerLocal().melhorNivel || 0;
    $('giro').innerHTML = NIVEIS.map((n, i) => `<i class="${i < melhor ? 'aceso' : ''}${i >= 8 ? ' vermelho' : i >= 5 ? ' amarelo' : ''}" title="${n.nome}"></i>`).join('');
    $('giro').setAttribute('aria-label', melhor ? `Melhor nível: ${melhor} de ${NIVEIS.length}` : 'Nenhum nível ainda');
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

  function escolherRitmo(r) {
    j.ritmo = r;
    atualizarLocal(d => { d.ritmo = r; });
    desenharInicio();
  }

  // ---------- Mapa de fases de uma pista ----------
  function abrirMapa(id) {
    j.pista = id;
    j.fase = 'mapa';
    const p = PISTA_POR_ID[id], prog = progresso(), e = estrelasDe(prog, id), livre = faseLiberada(prog, id);
    $('mapa-placa').className = `placa-mapa c-${id}`;
    if (tema === 'espaco') { $('mapa-escudo').className = 'escudo planeta p-' + id; $('mapa-escudo').innerHTML = imgPlaneta(id, 'pm-'); }
    else $('mapa-escudo').textContent = p.op;
    $('mapa-titulo').textContent = p.nome;
    $('mapa-sobre').textContent = p.resumo;
    $('mapa-resumo').innerHTML = `<span>${icone('estrela')} ${estrelasDaPista(prog, id)} de ${FASES * 3}</span><span>Velocidade ${{ calma: '40, Calma', normal: '80, Normal', turbo: '120, Turbo' }[j.ritmo]}</span>`;
    let html = '';
    for (let n = 1; n <= FASES; n++) {
      const est = e[n - 1] || 0, aberta = n <= livre;
      const classe = (est ? 'feita' : aberta ? 'atual' : 'trancada') + (est ? ` m-${MEDALHAS[est]}` : '');
      html += `<button type="button" class="fase ${classe}" data-fase="${n}" ${aberta ? '' : 'disabled'} aria-label="Fase ${n}${est ? `, ${est} estrelas` : aberta ? ', liberada' : ', trancada'}">
        <span class="km">km</span><b>${n}</b><small>${est ? textoEstrelas(est) : aberta ? 'jogar' : icone('cadeado')}</small></button>`;
    }
    $('mapa-fases').innerHTML = html;
    $('mapa-fases').className = `fases c-${id}`;
    $('jogar-fase').textContent = fasesPassadas(prog, id) >= FASES ? `Jogar a fase ${FASES} de novo` : `Jogar a fase ${livre}`;
    $('jogar-fase').dataset.fase = livre;
    mostrar('tela-mapa');
  }

  function novaSemente() {
    try { return crypto.getRandomValues(new Uint32Array(1))[0]; } catch (e) { return Math.floor(Math.random() * 4294967296); }
  }

  // ---------- Partida (os dois modos usam a mesma tela) ----------
  function prepararTela() {
    const pista = j.modo === 'pista';
    $('vidas').hidden = pista;
    $('pontos-fase').hidden = !pista;
    $('tempo').hidden = pista && j.ritmo === 'calma';
    $('segundos-linha').hidden = pista && j.ritmo === 'calma';
    $('sem-relogio').hidden = !(pista && j.ritmo === 'calma');
    $('teclado').querySelector('[data-tecla="pular"]').textContent = pista ? 'Pular' : 'Pular (−1 vida)';
    $('tela-jogo').className = pista ? `c-${j.pista}` : '';
    $('barra').style.transform = 'scaleX(1)';
    $('resposta').textContent = '';
    $('resposta').className = '';
    $('placar').textContent = '0';
    mostrar('tela-jogo');
  }

  function contagemEComeca() {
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

  function comecar() { // Corrida infinita
    Object.assign(j, { modo: 'corrida', fase: 'contagem', semente: desafio ? desafio.semente : novaSemente(), acertos: 0, erros: 0, pulos: 0, estouros: 0, vidas: VIDAS, digitado: '' });
    j.proxima = criarSequencia(j.semente);
    prepararTela();
    $('nivel').textContent = `Nível 1: ${NIVEIS[0].nome}`;
    $('segundos').textContent = TEMPO_POR_NIVEL[0];
    desenharVidas();
    contagemEComeca();
  }

  function comecarFase(id, n) {
    Object.assign(j, { modo: 'pista', fase: 'contagem', pista: id, nFase: n, r: aleatorioCom(novaSemente()), feitas: 0, certas: 0, marcas: [], erros: 0, digitado: '', ultima: null, tempoAtivo: 0 });
    prepararTela();
    $('nivel').textContent = `${PISTA_POR_ID[id].nome}, fase ${n}`;
    $('segundos').textContent = tempoNaPista(id, n, j.ritmo) || '';
    desenharPontos();
    contagemEComeca();
  }

  function proximaConta() {
    if (j.modo === 'pista') {
      let c = PISTA_POR_ID[j.pista].gerar(j.r, j.nFase);
      for (let i = 0; i < 5 && c[0] === j.ultima; i++) c = PISTA_POR_ID[j.pista].gerar(j.r, j.nFase);
      [j.texto, j.resposta] = c;
      j.ultima = j.texto;
      const s = tempoNaPista(j.pista, j.nFase, j.ritmo);
      j.duracao = s ? s * 1000 : 0;
    } else {
      [j.texto, j.resposta] = j.proxima(nivelDe(j.acertos));
      j.duracao = tempoDaConta(j.acertos) * 1000; // o relógio volta cheio a cada conta nova
    }
    j.digitado = '';
    $('conta').textContent = j.texto;
    $('resposta').textContent = '';
    $('resposta').className = '';
    j.contaDesde = performance.now();
    j.fimEm = j.contaDesde + j.duracao;
  }

  function relogio() {
    if (j.fase !== 'jogando') return;
    if (!j.duracao) return; // ritmo Calma: sem relógio
    const resta = Math.max(0, j.fimEm - performance.now());
    $('barra').style.transform = `scaleX(${resta / j.duracao})`;
    $('segundos').textContent = Math.ceil(resta / 1000);
    $('tempo').classList.toggle('acabando', resta < 2500);
    if (resta <= 0) {
      if (j.modo === 'pista') return errouNaPista('Tempo!');
      j.estouros++;
      return perderVida('Tempo!');
    }
    j.quadro = requestAnimationFrame(relogio);
  }

  function seguirRelogio() { cancelAnimationFrame(j.quadro); if (j.duracao) j.quadro = requestAnimationFrame(relogio); }

  function desenharVidas() {
    $('vidas').innerHTML = icone('coracao').repeat(j.vidas) + icone('coracao', 'perdido').repeat(VIDAS - j.vidas);
    $('vidas').setAttribute('aria-label', `${j.vidas} de ${VIDAS} vidas`);
  }

  function desenharPontos() {
    $('pontos-fase').innerHTML = Array.from({ length: CONTAS_POR_FASE }, (_, i) =>
      `<i class="${i < j.marcas.length ? (j.marcas[i] ? 'ok' : 'nao') : i === j.marcas.length ? 'agora' : ''}"></i>`).join('');
    $('pontos-fase').setAttribute('aria-label', `${j.certas} certas de ${j.marcas.length} contas`);
  }

  // Corrida: tempo esgotado ou pulo mostra a resposta certa, tira uma vida e segue (ou acaba).
  function perderVida(motivo) {
    j.fase = 'pausa';
    cancelAnimationFrame(j.quadro);
    clearTimeout(j.limpar);
    j.vidas--;
    desenharVidas();
    mostrarErro(motivo, 80);
    setTimeout(() => {
      if (j.fase !== 'pausa') return; // saiu do jogo
      if (j.vidas <= 0) return terminar();
      j.fase = 'jogando';
      proximaConta();
      seguirRelogio();
    }, 1100);
  }

  // Pista: cada conta tem uma tentativa. Errou, o tempo acabou ou pulou: mostra a certa e vai para a próxima.
  function errouNaPista(motivo) {
    j.fase = 'pausa';
    cancelAnimationFrame(j.quadro);
    clearTimeout(j.limpar);
    j.erros++;
    marcar(false);
    mostrarErro(motivo, 60);
    setTimeout(() => {
      if (j.fase !== 'pausa') return;
      if (j.feitas >= CONTAS_POR_FASE) return terminarFase();
      j.fase = 'jogando';
      proximaConta();
      seguirRelogio();
    }, 1000);
  }

  function mostrarErro(motivo, vibrar) {
    piscar('erro');
    if (navigator.vibrate) navigator.vibrate(vibrar);
    $('resposta').className = 'errado';
    $('resposta').textContent = `${motivo ? motivo + ' ' : ''}Era ${j.resposta}`;
  }

  function marcar(ok) {
    j.tempoAtivo += performance.now() - j.contaDesde; // só o tempo diante das contas, sem as pausas
    j.marcas.push(ok);
    j.feitas++;
    if (ok) j.certas++;
    $('placar').textContent = j.certas;
    desenharPontos();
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
    const certo = Number(j.digitado) === j.resposta;
    if (j.modo === 'pista') {
      if (!certo) return errouNaPista('');
      marcar(true);
      piscar('certo');
      if (j.feitas >= CONTAS_POR_FASE) return terminarFase();
      return proximaConta();
    }
    if (certo) {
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
    if (j.modo === 'pista') return errouNaPista('Pulou.');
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
    $('nivel').textContent = `Nível ${n}: ${NIVEIS[n - 1].nome}`;
    const aviso = $('aviso-nivel');
    aviso.textContent = `Nível ${n}: ${NIVEIS[n - 1].nome}${NIVEIS[n - 1].dica ? `\n${NIVEIS[n - 1].dica}` : ''}`;
    aviso.classList.remove('aparece'); void aviso.offsetWidth; aviso.classList.add('aparece');
  }

  function sair() {
    if (!['jogando', 'contagem', 'pausa'].includes(j.fase)) return;
    cancelAnimationFrame(j.quadro);
    if (j.modo === 'pista') return abrirMapa(j.pista);
    j.fase = 'inicio';
    mostrar('tela-inicio');
    desenharInicio();
  }

  // ---------- Fim de uma fase ----------
  function terminarFase() {
    j.fase = 'fimfase';
    cancelAnimationFrame(j.quadro);
    const id = j.pista, n = j.nFase, est = estrelasDaFase(j.certas, j.ritmo);
    const antes = estrelasDe(progresso(), id)[n - 1] || 0;
    const nova = Array(n).fill(0); nova[n - 1] = est;
    const minutos = j.tempoAtivo / 60000;
    const velocidade = minutos > 0 ? Math.round(j.certas / minutos) : 0;
    const local = atualizarLocal(d => { d.pistas = juntarProgresso(d.pistas, { [id]: { estrelas: nova } }); if (velocidade > 0) d.velocidade = Math.min(999, velocidade); });
    mostrar('tela-fase');
    const passou = est > 0;
    $('fase-titulo').textContent = !passou ? 'Quase lá!' : n === FASES ? 'Pista completa!' : `Fase ${n} concluída!`;
    $('fase-nome').textContent = `${PISTA_POR_ID[id].nome}, fase ${n}`;
    $('fase-estrelas').innerHTML = [1, 2, 3].map(i => `<span class="${i <= est ? 'acesa' : ''}" style="animation-delay:${0.12 + i * 0.16}s">${icone('estrela')}</span>`).join('');
    $('fase-estrelas').setAttribute('aria-label', plural(est, 'estrela', 'estrelas'));
    $('fase-certas').textContent = `${j.certas} de ${CONTAS_POR_FASE} certas`;
    $('fase-velocidade').textContent = velocidade > 0 ? `${velocidade} contas por minuto` : '';
    $('fase-medalha').className = `medalha m-${MEDALHAS[est] || 'nenhuma'}`;
    $('fase-medalha-nome').textContent = est ? `Medalha de ${MEDALHAS[est]}` : 'Sem medalha desta vez';
    document.dispatchEvent(new CustomEvent('ct:medalha', { detail: { estrelas: est } }));
    $('fase-dica').textContent = !passou ? `Para passar, acerte pelo menos ${PARA_PASSAR}. Tenta de novo: as contas mudam.`
      : est < 3 && j.certas === CONTAS_POR_FASE && j.ritmo === 'calma' ? 'No ritmo Calma vale até 2 estrelas. Jogue no Normal ou no Turbo para a terceira.'
      : est > antes && antes ? `Melhorou: antes eram ${plural(antes, 'estrela', 'estrelas')}.`
      : est < 3 ? 'Acerte as 10 para ganhar 3 estrelas.' : 'Perfeito: 10 de 10!';
    $('fase-proxima').hidden = !(passou && n < FASES);
    $('fase-proxima').textContent = `Próxima: fase ${n + 1}`;
    salvarPistasNaConta(juntarProgresso(local.pistas, conta && conta.pistas));
  }

  async function salvarPistasNaConta(pistas) {
    const aviso = $('fase-conta'), t = token();
    if (!t) {
      aviso.textContent = '';
      const a = document.createElement('a'); a.href = '/?origem=jogo'; a.textContent = 'Entre na sua conta';
      aviso.append(a, ' para guardar o progresso das pistas em qualquer aparelho.');
      return;
    }
    aviso.textContent = '';
    try {
      const r = await fetch(`${API_URL}/api/jogo-contas/pistas`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify({ pistas })
      });
      if (!r.ok) throw new Error(r.status);
      const d = await r.json();
      conta = Object.assign(conta || { recorde: 0, partidas: 0, tem: [] }, { pistas: juntarProgresso(conta && conta.pistas, d.pistas) });
      aviso.textContent = 'Progresso salvo na sua conta.';
    } catch (e) {
      aviso.textContent = 'Não consegui salvar na conta agora, mas o progresso ficou neste aparelho.';
    }
  }

  // ---------- Fim da Corrida infinita ----------
  function terminar() {
    j.fase = 'fim';
    cancelAnimationFrame(j.quadro);
    const partida = { acertos: j.acertos, erros: j.erros };
    const local = lerLocal();
    const recordeAntes = recordeAtual();
    const ganhos = emblemasDaPartida(partida);
    const tinha = new Set([...(local.emblemas || []), ...(conta ? conta.tem : [])]);
    const novos = new Set(ganhos.filter(id => !tinha.has(id)));
    atualizarLocal(d => {
      d.recorde = Math.max(d.recorde || 0, j.acertos);
      d.melhorNivel = Math.max(d.melhorNivel || 0, nivelDe(j.acertos));
      d.partidas = (d.partidas || 0) + 1;
      d.emblemas = [...new Set([...(d.emblemas || []), ...ganhos])];
    });

    mostrar('tela-fim');
    $('fim-acertos').textContent = j.acertos;
    const extras = [plural(j.erros, 'resposta errada', 'respostas erradas')];
    if (j.estouros) extras.push(`o tempo acabou ${j.estouros === 1 ? '1 vez' : `${j.estouros} vezes`}`);
    if (j.pulos) extras.push(plural(j.pulos, 'pulo', 'pulos'));
    $('fim-detalhe').textContent = `Chegou ao nível ${nivelDe(j.acertos)} (${NIVEIS[nivelDe(j.acertos) - 1].nome}). ${extras.join(', ')}.`;
    const novoRecorde = j.acertos > recordeAntes && j.acertos > 0;
    $('fim-recorde').textContent = novoRecorde ? `Novo recorde! Antes eram ${recordeAntes}.` : `Seu recorde: ${Math.max(recordeAntes, j.acertos)}`;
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
      `Acertei ${plural(j.acertos, 'conta', 'contas')} no Conta Turbo ⏱️ e cheguei no nível ${nivelDe(j.acertos)}. Com as mesmas contas, você consegue passar? ${linkDoDesafio(j.semente, j.acertos)}`);
    salvarNaConta(partida);
  }

  async function salvarNaConta(partida) {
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
      conta = Object.assign(conta || {}, { recorde: d.recorde, partidas: d.partidas, tem: d.tem });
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
      conta = { recorde: d.recorde, partidas: d.partidas, tem: d.tem, pistas: limparProgresso(d.pistas) };
      if (j.fase === 'inicio') desenharInicio();
      else if (j.fase === 'mapa') abrirMapa(j.pista);
    } catch (e) { /* sem internet ou servidor acordando: segue com o que está no aparelho */ }
  }

  async function copiarLink() {
    const link = linkDoDesafio(j.semente, j.acertos);
    try { await navigator.clipboard.writeText(link); $('copiar').textContent = 'Link copiado!'; }
    catch (e) { $('copiar').textContent = 'Não deu para copiar'; }
    setTimeout(() => { $('copiar').textContent = 'Copiar link'; }, 2000);
  }

  function voltarAoInicio() { j.fase = 'inicio'; mostrar('tela-inicio'); desenharInicio(); }

  function ligar() {
    // O teclado responde no toque (pointerdown), sem esperar o "click", que no celular atrasa.
    for (const b of document.querySelectorAll('#teclado button')) {
      const agir = () => { const v = b.dataset.tecla; if (v === 'apagar') apagar(); else if (v === 'pular') pular(); else digitar(v); };
      b.addEventListener('pointerdown', e => { e.preventDefault(); agir(); });
      b.addEventListener('click', e => { if (e.detail === 0) agir(); }); // ativado pelo teclado (Enter/espaço)
    }
    document.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (j.fase !== 'jogando') return;
      if (/^[0-9]$/.test(e.key)) { e.preventDefault(); digitar(e.key); }
      else if (e.key === 'Backspace') { e.preventDefault(); apagar(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); pular(); }
    });
    $('ritmos').addEventListener('click', e => { const b = e.target.closest('[data-ritmo]'); if (b) escolherRitmo(b.dataset.ritmo); });
    $('pistas').addEventListener('click', e => { const b = e.target.closest('[data-pista]'); if (b) abrirMapa(b.dataset.pista); });
    $('mapa-fases').addEventListener('click', e => { const b = e.target.closest('[data-fase]'); if (b && !b.disabled) comecarFase(j.pista, Number(b.dataset.fase)); });
    $('jogar-fase').addEventListener('click', () => comecarFase(j.pista, Number($('jogar-fase').dataset.fase)));
    $('mapa-voltar').addEventListener('click', voltarAoInicio);
    $('fase-proxima').addEventListener('click', () => comecarFase(j.pista, j.nFase + 1));
    $('fase-repetir').addEventListener('click', () => comecarFase(j.pista, j.nFase));
    $('fase-mapa').addEventListener('click', () => abrirMapa(j.pista));
    $('comecar').addEventListener('click', comecar);
    $('de-novo').addEventListener('click', comecar);
    $('fim-voltar').addEventListener('click', voltarAoInicio);
    $('copiar').addEventListener('click', copiarLink);
    $('sair').addEventListener('click', sair);
    const ajuda = $('ajuda');
    $('abrir-ajuda').addEventListener('click', () => {
      if (ajuda.showModal) ajuda.showModal(); else ajuda.setAttribute('open', '');
      ajuda.scrollTop = 0; $('ajuda-titulo').focus({ preventScroll: true }); // abre no começo, não no botão do fim
    });
    $('fechar-ajuda').addEventListener('click', () => { if (ajuda.close) ajuda.close(); else ajuda.removeAttribute('open'); });
    ajuda.addEventListener('click', e => { if (e.target === ajuda && ajuda.close) ajuda.close(); }); // toque fora fecha
  }

  ligar();
  desenharInicio();
  carregarConta();
  if (document.readyState === 'complete') carregar3D(); else addEventListener('load', carregar3D, { once: true });
})(this);
