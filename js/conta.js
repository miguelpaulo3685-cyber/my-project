function cabecalhoAuth() {
  const t = ler(CHAVE_TOKEN);
  return t ? { 'Authorization': 'Bearer ' + t } : {};
}

function desenharPerfil() {
  iniciarSino();
  carregarJunto();
  iniciarComunidade();
  const botao = document.getElementById('btn-perfil');
  if (usuarioLogado && usuarioLogado.foto) {
    botao.innerHTML = `<img src="${escapar(urlImagem(usuarioLogado.foto))}" alt="">`;
    botao.title = usuarioLogado.username + ' — meu perfil';
  } else if (usuarioLogado) {
    botao.textContent = (usuarioLogado.username || '?').trim().charAt(0).toUpperCase();
    botao.title = usuarioLogado.username + ' — meu perfil';
  } else {
    botao.textContent = '?';
    botao.title = 'Entrar ou criar conta';
  }
  document.getElementById('avatar-aba').innerHTML = botao.innerHTML;
  document.getElementById('nome-aba-perfil').textContent = usuarioLogado ? (usuarioLogado.username || 'Perfil') : 'Entrar';
}

function abrirConfiguracoes() {
  if (usuarioLogado) abrirConta('logado'); else abrirConta('entrar');
}

function abrirFeedback() {
  document.getElementById('recado-feedback').innerHTML = '';
  abrirModal('modal-feedback');
  document.getElementById('texto-feedback').focus();
}

async function enviarFeedback() {
  const campo = document.getElementById('texto-feedback');
  const recado = document.getElementById('recado-feedback');
  const texto = campo.value.trim();
  if (texto.length < 3) { recado.innerHTML = '<p class="pista">Escreva um pouquinho mais.</p>'; return; }
  const tipo = document.querySelector('input[name="tipo-feedback"]:checked')?.value || 'outro';
  const tela = (document.querySelector('main.pagina:not(.escondido)')?.id || '').replace('tela-', '');
  const botao = document.getElementById('btn-enviar-feedback');
  botao.disabled = true;
  try {
    const r = await postar('/api/feedback', { texto, tipo, tela });
    campo.value = '';
    fecharModal('modal-feedback');
    avisoSim(r.message);
  } catch (e) {
    recado.innerHTML = `<p class="pista">${escapar(e.daApi || SEM_SERVIDOR)}</p>`;
  } finally { botao.disabled = false; }
}

function cliqueNoPerfil() {
  if (usuarioLogado) abrirMeuPerfil(); else abrirConta('entrar');
}

// Entrar, criar conta, esqueci e nova senha aparecem na tela de entrada, por
// cima do site. Já logado, a conta e as configurações têm uma página só delas.
function abrirConta(modo, mostrar = true) {
  if (modo === 'logado') {
    prepararConta();
    irPara('config');
    return;
  }
  abrirFormularioConta(modo, mostrar);
}

function prepararConta() {
  document.getElementById('conta-inicial').textContent = (usuarioLogado.username || '?').charAt(0).toUpperCase();
  document.getElementById('conta-nome-exibido').textContent = usuarioLogado.username;
  document.getElementById('conta-email-exibido').textContent = usuarioLogado.email;
  // Conta criada pelo Google não tem senha: confirma digitando o e-mail.
  const semSenha = usuarioLogado.tem_senha === false;
  const campoExcluir = document.getElementById('excluir-senha');
  document.getElementById('rotulo-excluir').textContent = semSenha ? 'Digite seu e-mail para confirmar' : 'Confirme sua senha';
  campoExcluir.type = semSenha ? 'email' : 'password';
  campoExcluir.autocomplete = semSenha ? 'off' : 'current-password';
  campoExcluir.value = '';
  document.getElementById('recado-excluir').innerHTML = '';
  document.querySelector('.zona-perigo').open = false;
  desenharStatusEmail();
  desenharPainelAvisos();
  desenharPreferenciaMensagens();
  desenharPainelAdmin();
}

function abrirFormularioConta(modo, mostrar) {
  modoConta = modo;
  const m = MODOS_CONTA[modo];
  const tem = campo => m.campos.includes(campo);
  for (const campo of ['nome', 'email', 'senha', 'aceite']) {
    document.getElementById('campo-' + campo).classList.toggle('escondido', !tem(campo));
  }
  document.getElementById('conta-nome').required = tem('nome');
  document.getElementById('conta-email').required = tem('email');
  document.getElementById('conta-senha').required = tem('senha');

  const senhaNova = modo === 'criar' || modo === 'redefinir';
  document.getElementById('titulo-entrada').textContent = m.titulo;
  document.getElementById('sub-entrada').textContent = m.sub;
  document.getElementById('area-google').classList.toggle('escondido', !googleLigado || !['entrar', 'criar'].includes(modo));
  if (['entrar', 'criar'].includes(modo) && typeof ligarGoogle === 'function') ligarGoogle();
  document.getElementById('botao-conta').textContent = m.botao;
  document.getElementById('rotulo-senha').textContent = modo === 'redefinir' ? 'Nova senha' : 'Senha';
  document.getElementById('conta-senha').autocomplete = senhaNova ? 'new-password' : 'current-password';
  document.getElementById('pista-senha').textContent = senhaNova ? 'Ao menos 8 caracteres, com letras e números.' : '';
  document.getElementById('pista-email').textContent = modo === 'criar' ? 'Conferimos se o domínio existe de verdade.' : '';
  document.getElementById('recado-conta').innerHTML = '';
  document.getElementById('form-conta').reset();
  document.getElementById('alternar-conta').innerHTML = m.alternar;
  document.getElementById('link-esqueci').classList.toggle('escondido', modo !== 'entrar');
  mostrarSenha(false);

  if (mostrar) abrirEntrada();
}

const pc3d = (() => {
  // Celular: metade das partículas, para não pesar.
  // Versão leve (3.000 pontos desenhados sem a placa de vídeo) para aparelho
  // fraco ou com economia de dados; também entra sozinha se a completa travar.
  const conexao = navigator.connection || {};
  let leve = /[?&]entrada=leve/.test(location.search) || conexao.saveData === true
    || (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
  let N, POEIRA;
  const definirTamanho = () => {
    N = leve ? 3000 : innerWidth < 700 ? 14000 : 26000;
    POEIRA = leve ? 150 : innerWidth < 700 ? 350 : 600;
  };
  definirTamanho();
  const R = Math.random;
  const gauss = () => (R() + R() + R() - 1.5) / 1.5;
  const rotX = (p, a) => [p[0], p[1] * Math.cos(a) - p[2] * Math.sin(a), p[1] * Math.sin(a) + p[2] * Math.cos(a)];
  const rotY = (p, a) => [p[0] * Math.cos(a) + p[2] * Math.sin(a), p[1], -p[0] * Math.sin(a) + p[2] * Math.cos(a)];
  let poeira = null;

  function gerar(fn) {
    if (!poeira) poeira = Array.from({ length: POEIRA }, () => [(R() * 2 - 1) * 2.2, (R() * 2 - 1) * 1.2, (R() * 2 - 1) * .8]);
    const a = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const p = i < POEIRA ? poeira[i] : fn(i);
      a[i * 3] = p[0]; a[i * 3 + 1] = p[1]; a[i * 3 + 2] = p[2];
    }
    return emOrdem(a);
  }

  function emOrdem(a) {
    const M = N - POEIRA, idx = new Uint32Array(M), FAIXA = 96;
    for (let k = 0; k < M; k++) idx[k] = POEIRA + k;
    idx.sort((p, q) => a[p * 3 + 1] - a[q * 3 + 1]);
    for (let k = 0; k < M; k += FAIXA) idx.subarray(k, Math.min(M, k + FAIXA)).sort((p, q) => a[p * 3] - a[q * 3]);
    const b = new Float32Array(a.length);
    b.set(a.subarray(0, POEIRA * 3));
    for (let k = 0; k < M; k++) {
      const de = idx[k] * 3, para = (POEIRA + k) * 3;
      b[para] = a[de]; b[para + 1] = a[de + 1]; b[para + 2] = a[de + 2];
    }
    return b;
  }

  function deDesenho(desenhar, escala, prof) {
    const T = 256, c = document.createElement('canvas'); c.width = c.height = T;
    const g = c.getContext('2d'); g.fillStyle = '#fff'; desenhar(g, T);
    const d = g.getImageData(0, 0, T, T).data, cheio = (x, y) => d[(y * T + x) * 4 + 3] > 128;
    const miolo = [], borda = [];
    for (let y = 1; y < T - 1; y++) for (let x = 1; x < T - 1; x++) {
      if (!cheio(x, y)) continue;
      miolo.push(x, y);
      if (!cheio(x + 1, y) || !cheio(x - 1, y) || !cheio(x, y + 1) || !cheio(x, y - 1)) borda.push(x, y);
    }
    if (miolo.length < 400) return null;
    return gerar(() => {
      const naBorda = R() < .4, arr = naBorda ? borda : miolo, k = Math.floor(R() * arr.length / 2) * 2;
      const x = (arr[k] + R() - T / 2) / (T / 2) * escala, y = -(arr[k + 1] + R() - T / 2) / (T / 2) * escala;
      return [x, y, naBorda ? (R() * 2 - 1) * prof : (R() < .5 ? -1 : 1) * prof];
    });
  }

  const nuvem = () => gerar(() => [gauss() * 2.2, gauss() * 1.3, gauss() * 1.2]);

  function livro() {
    return gerar(() => {
      const r = R(), s = R() < .5 ? -1 : 1;
      let p;
      const folha = (u, v, camada) => [s * (.03 + u * (.92 - camada * .03)), v * (.62 - camada * .02),
        .22 * Math.sin(Math.min(1, u * 1.8) * Math.PI / 2) - .12 - camada * .1];
      if (r < .5) {
        let u = R(), v = R() * 2 - 1;
        if (R() < .4) { v = Math.round(v * 8) / 8 * .86 + (R() - .5) * .012; u = .12 + R() * (.55 + .2 * Math.abs(Math.sin(v * 13))); }
        p = folha(u, v, 0);
      } else if (r < .7) {
        const L = R(), q = R();
        p = q < .5 ? folha(1, R() * 2 - 1, L) : folha(R(), q < .75 ? -1 : 1, L);
      } else if (r < .8) {
        p = [s * R() * .98, (R() * 2 - 1) * .66, -.24 + .06 * Math.sin(R() * Math.PI)];
      } else {
        const th = [.3, .62, 2.6][Math.floor(R() * 3)], u = R(), v = R() * 2 - 1;
        p = [Math.cos(th) * u * .9, v * .6, -.1 + Math.sin(th) * u * .9 - .12 * Math.sin(u * Math.PI)];
      }
      p = rotX(p, -.62);
      return [p[0] * .95, p[1] * .95 - .2, p[2] * .95 - .25];
    });
  }

  function fatias() {
    const n = 16, Rr = .78;
    return gerar(() => {
      const j = Math.floor(R() * n), y = -Rr + (j + .5) * 2 * Rr / n, rr = Math.sqrt(Rr * Rr - y * y), a = R() * Math.PI * 2;
      const k = R() < .7 ? rr * (.9 + .1 * R()) : rr * Math.sqrt(R());
      return rotX([Math.cos(a) * k + Math.sin(j * 2.3) * .09, y + (j >= n / 2 ? .08 : -.02), Math.sin(a) * k], .3);
    });
  }

  function globo() {
    return gerar(() => {
      let u = R() * 2 - 1, a = R() * Math.PI * 2;
      const q = R();
      if (q < .12) u = Math.round(u * 4) / 4;
      else if (q < .24) a = Math.round(a / (Math.PI / 6)) * Math.PI / 6;
      const k = Math.sqrt(1 - u * u), r = .72 * (R() < .9 ? 1 : Math.cbrt(R()));
      return [Math.cos(a) * k * r, u * r, Math.sin(a) * k * r];
    });
  }

  const BRASIL = [[-60.7,5.2],[-59.8,4.4],[-57.9,4.0],[-55.9,2.5],[-54.0,2.2],[-51.6,4.2],[-50.4,1.8],[-49.9,1.0],[-48.5,-1.2],
    [-47.3,-0.6],[-45.3,-1.3],[-44.3,-2.5],[-41.8,-2.9],[-39.9,-2.8],[-38.5,-3.7],[-37.2,-4.7],[-35.4,-5.2],[-34.8,-7.1],
    [-35.1,-9.0],[-36.4,-10.5],[-37.4,-11.6],[-38.5,-13.0],[-39.0,-15.0],[-39.2,-17.7],[-39.7,-19.6],[-40.9,-21.6],[-42.0,-22.9],
    [-43.2,-23.0],[-44.7,-23.3],[-46.3,-24.0],[-47.9,-25.1],[-48.6,-26.4],[-48.7,-28.5],[-50.2,-30.9],[-52.1,-32.2],[-53.4,-33.7],
    [-53.5,-32.6],[-55.6,-31.0],[-57.6,-30.2],[-56.0,-28.5],[-54.6,-27.3],[-53.8,-27.1],[-54.6,-25.6],[-54.3,-24.0],[-55.4,-23.9],
    [-55.8,-22.3],[-57.9,-22.1],[-58.1,-20.1],[-57.6,-18.0],[-58.4,-16.3],[-60.2,-16.2],[-60.4,-13.7],[-62.2,-13.1],[-63.9,-12.5],
    [-65.3,-11.0],[-66.6,-9.9],[-68.6,-11.0],[-70.6,-11.0],[-70.5,-9.5],[-72.7,-9.4],[-73.9,-7.3],[-73.1,-5.8],[-72.9,-5.2],
    [-70.6,-4.2],[-69.9,-4.2],[-69.4,-1.2],[-69.8,1.7],[-67.8,1.9],[-66.9,1.2],[-65.5,0.7],[-64.0,1.8],[-63.4,3.9],[-62.0,4.1]];
  const MAPA = (lon, lat) => [(lon + 53.5) * .043, (lat + 14) * .043];
  function brasil() {
    const pol = BRASIL.map(([a, b]) => MAPA(a, b));
    const dentro = (x, y) => {
      let c = false;
      for (let i = 0, j = pol.length - 1; i < pol.length; j = i++) {
        const [xi, yi] = pol[i], [xj, yj] = pol[j];
        if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
      }
      return c;
    };
    return gerar(() => {
      if (R() < .22) {
        const i = Math.floor(R() * pol.length), [a, b] = pol[i], [c, d] = pol[(i + 1) % pol.length], t = R();
        return [a + (c - a) * t + (R() - .5) * .012, b + (d - b) * t + (R() - .5) * .012, (R() - .5) * .03];
      }
      for (;;) {
        const x = -.95 + R() * 1.85, y = -.9 + R() * 1.75;
        if (dentro(x, y)) return [x, y, (R() - .5) * .05];
      }
    });
  }

  function fita() {
    return gerar(() => {
      const s = R() * 2 - 1, fio = R() < .5 ? 0 : 1, phi = s * Math.PI * 1.6 + fio * Math.PI;
      const t = R() < .45 ? (R() < .5 ? -1 : 1) * (.9 + .1 * R()) : R() * 2 - 1, w = .26;
      return [s * 2.1, s * .55 + .08 * Math.sin(s * 4 + fio) + Math.cos(phi) * t * w, .1 * Math.sin(s * 3) + Math.sin(phi) * t * w];
    });
  }

  function parabola() {
    return gerar(() => {
      let a, b;
      if (R() < .75) {
        const k = Math.floor(R() * 13) / 12 * 2 - 1, q = R() * 2 - 1;
        if (R() < .5) { a = k; b = q; } else { a = q; b = k; }
      } else { a = R() * 2 - 1; b = R() * 2 - 1; }
      const p = rotX(rotY([a * .9, (a * a - b * b) * .45, b * .9], .75), .45);
      return [p[0] * 1.05, p[1] * 1.05 - .05, p[2] * 1.05];
    });
  }

  function sistema() {
    const orbitas = [.36, .5, .66, .84, 1.04, 1.26];
    const planetas = [[.36, .5, .03], [.5, 2.4, .045], [.66, 4.1, .05], [.84, 5.6, .035], [1.04, 1.2, .1], [1.26, 3.3, .08]];
    return gerar(() => {
      const r = R();
      let p;
      if (r < .24) {
        const u = R() * 2 - 1, a = R() * Math.PI * 2, k = Math.sqrt(1 - u * u), rr = .2 * (R() < .8 ? 1 : Math.cbrt(R()));
        p = [Math.cos(a) * k * rr, u * rr, Math.sin(a) * k * rr];
      } else if (r < .62) {
        const o = orbitas[Math.floor(R() * orbitas.length)], a = R() * Math.PI * 2;
        p = [Math.cos(a) * o, (R() - .5) * .006, Math.sin(a) * o];
      } else {
        const j = Math.floor(R() * planetas.length), [o, ang, raio] = planetas[j];
        const cx = Math.cos(ang) * o, cz = Math.sin(ang) * o;
        if (j === 5 && R() < .45) {
          const a = R() * Math.PI * 2, rr = raio * (1.5 + R() * .6);
          p = rotX([cx + Math.cos(a) * rr, 0, cz + Math.sin(a) * rr], 0);
        } else {
          const u = R() * 2 - 1, a = R() * Math.PI * 2, k = Math.sqrt(1 - u * u);
          p = [cx + Math.cos(a) * k * raio, u * raio, cz + Math.sin(a) * k * raio];
        }
      }
      return rotX(p, .45);
    });
  }

  function volumeDeDesenho(desenhar, T = 220) {
    const c = document.createElement('canvas'); c.width = c.height = T;
    const g = c.getContext('2d'); g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = g.lineJoin = 'round';
    desenhar(g, T);
    const d = g.getImageData(0, 0, T, T).data, dist = new Float32Array(T * T);
    for (let k = 0; k < T * T; k++) dist[k] = d[k * 4 + 3] > 128 ? 1e9 : 0;
    const r2 = Math.SQRT2;
    for (let y = 1; y < T - 1; y++) for (let x = 1; x < T - 1; x++) {
      const k = y * T + x;
      if (dist[k]) dist[k] = Math.min(dist[k], dist[k - 1] + 1, dist[k - T] + 1, dist[k - T - 1] + r2, dist[k - T + 1] + r2);
    }
    for (let y = T - 2; y > 0; y--) for (let x = T - 2; x > 0; x--) {
      const k = y * T + x;
      if (dist[k]) dist[k] = Math.min(dist[k], dist[k + 1] + 1, dist[k + T] + 1, dist[k + T + 1] + r2, dist[k + T - 1] + r2);
    }
    const dentro = [], borda = []; let max = 1;
    for (let k = 0; k < T * T; k++) if (dist[k] > 0 && dist[k] < 1e9) {
      dentro.push(k); if (dist[k] < 1.6) borda.push(k); if (dist[k] > max) max = dist[k];
    }
    if (dentro.length < 400) return null;
    return () => {
      const naBorda = R() < .42, arr = naBorda ? borda : dentro, k = arr[Math.floor(R() * arr.length)];
      const u = (k % T + R()) / T * 100, v = (Math.floor(k / T) + R()) / T * 100;
      const fundo = naBorda ? R() * .25 : Math.sqrt(dist[k] / max);
      return [u, v, (R() < .5 ? -1 : 1) * fundo];
    };
  }

  const PERFIL_BASE = [[-.95, .43], [-.92, .47], [-.88, .47], [-.85, .44], [-.82, .39], [-.79, .41], [-.76, .41],
    [-.73, .36], [-.66, .31], [-.58, .29], [-.53, .31], [-.49, .35], [-.46, .35], [-.43, .31], [-.41, .29]];
  const ANEIS_BASE = [[-.92, .47], [-.88, .47], [-.79, .41], [-.76, .41], [-.49, .35], [-.46, .35]];
  function pontoDaBase(cx) {
    const a = R() * Math.PI * 2;
    if (R() < .22) {
      const [y, r] = ANEIS_BASE[Math.floor(R() * ANEIS_BASE.length)];
      return [cx + Math.cos(a) * r, y, Math.sin(a) * r];
    }
    let soma = 0; const pesos = [];
    for (let k = 1; k < PERFIL_BASE.length; k++) {
      const [y0, r0] = PERFIL_BASE[k - 1], [y1, r1] = PERFIL_BASE[k];
      soma += Math.hypot(y1 - y0, r1 - r0) * (r0 + r1); pesos.push(soma);
    }
    const alvo = R() * soma; let k = 0; while (pesos[k] < alvo) k++;
    const [y0, r0] = PERFIL_BASE[k], [y1, r1] = PERFIL_BASE[k + 1], t = R();
    const r = r0 + (r1 - r0) * t;
    return [cx + Math.cos(a) * r, y0 + (y1 - y0) * t, Math.sin(a) * r];
  }

  let sorteiaCabeca;
  function cavaleiro() {
    if (sorteiaCabeca === undefined) sorteiaCabeca = volumeDeDesenho((g, T) => {
      g.scale(T / 100, T / 100);
      g.beginPath();
      g.moveTo(34, 99);
      g.bezierCurveTo(30, 88, 30, 78, 38, 68);
      g.bezierCurveTo(30, 70, 18, 74, 10, 72);
      g.bezierCurveTo(4, 71, 2, 64, 4, 58);
      g.bezierCurveTo(6, 52, 10, 46, 14, 40);
      g.bezierCurveTo(19, 32, 25, 24, 32, 18);
      g.bezierCurveTo(33, 12, 35, 6, 37, 1);
      g.bezierCurveTo(41, 5, 44, 9, 46, 11);
      g.bezierCurveTo(62, 12, 76, 24, 81, 42);
      g.bezierCurveTo(86, 60, 84, 82, 82, 99);
      g.closePath(); g.fill();
      g.globalCompositeOperation = 'destination-out';
      g.lineWidth = 2.2;
      g.beginPath(); g.ellipse(27, 29, 3.8, 2.4, -.55, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(8.5, 51, 2, 1.4, -.9, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(4, 64.5); g.quadraticCurveTo(10, 66, 17, 63.5); g.stroke();
      g.beginPath(); g.moveTo(33, 37); g.bezierCurveTo(41, 46, 41, 56, 34, 63); g.stroke();
      const crista = [[50, 13], [58, 15], [65, 19], [71, 25], [76, 32], [79, 40], [81.5, 48], [83, 56], [83.5, 64], [83.5, 72], [83, 80]];
      g.lineWidth = 1.8;
      crista.forEach(([x, y], k) => {
        g.beginPath(); g.moveTo(x + .8, y - .8);
        g.quadraticCurveTo(x - 4, y + 3, x - 9 + k * .2, y + 4 + k * .5); g.stroke();
      });
    }, 220);
    if (!sorteiaCabeca) return globo();
    const S = 1.12, E = .82, cx = (58 - 46) / 100 * S;
    return gerar(() => {
      let p;
      if (R() < .66) {
        const [u, v, fundo] = sorteiaCabeca();
        const larg = .15 * Math.min(1, .55 + v / 100 * .6);
        p = [(u - 46) / 100 * S, .82 - v / 100 * S, fundo * larg];
      } else {
        const b = pontoDaBase(0);
        p = [cx + b[0] * E, -.3 + (b[1] + .41) * E, b[2] * E];
      }
      p = rotY(p, -.22);
      return rotX(p, .1);
    });
  }

  function vulcao() {
    const BOCA = .11, TOPO = .1, PE = -.62, RAIO = .8;
    const altura = rho => PE + (TOPO - PE) * Math.pow(Math.max(0, (RAIO - rho) / (RAIO - BOCA)), 1.55);
    const sulco = a => Math.abs(Math.sin(a * 5 + .7)) * .5 + Math.abs(Math.sin(a * 11 + 2.1)) * .3 + Math.abs(Math.sin(a * 19 + .4)) * .2;
    const naEncosta = (a, rho, sobe = 0) => {
      const r = rho * (1 + .07 * (sulco(a) - .5) * Math.min(1, (rho - BOCA) * 3));
      return [Math.cos(a) * r, altura(rho) + sobe, Math.sin(a) * r];
    };
    const rios = [[.4, 1.3], [1.9, -.8], [3.3, 1.1], [4.6, -1.4], [5.6, .9]];
    const nuvens = [];
    for (let k = 0; k < 18; k++) {
      const t = k / 17, ang = k * 2.4;
      nuvens.push([.5 * t * t + Math.cos(ang) * .06 * t, TOPO + .05 + t * .64 - t * t * .08, Math.sin(ang) * .07 * t, .045 + .17 * t]);
    }
    return gerar(() => {
      const r = R();
      let p;
      if (r < .5) {
        let a, rho;
        do { a = R() * Math.PI * 2; rho = BOCA + (RAIO - BOCA) * Math.pow(R(), R() < .5 ? .5 : 1.3); } while (R() > .45 + .55 * sulco(a));
        p = naEncosta(a, rho);
      } else if (r < .55) {
        const a = R() * Math.PI * 2, rho = RAIO + Math.pow(R(), 2.5) * .55;
        p = [Math.cos(a) * rho, PE + (R() - .5) * .02, Math.sin(a) * rho];
      } else if (r < .7) {
        const [a0, curva] = rios[Math.floor(R() * rios.length)], t = Math.pow(R(), .8);
        const rho = BOCA + (RAIO * .97 - BOCA) * t, a = a0 + Math.sin(t * 3.2) * .22 * curva + (R() - .5) * .025 * (1 + t * 2);
        p = naEncosta(a, rho, .012);
      } else if (r < .735) {
        const a = R() * Math.PI * 2, rr = BOCA * (1 + (R() - .5) * .12);
        p = [Math.cos(a) * rr, TOPO + (R() - .5) * .015, Math.sin(a) * rr];
      } else if (r < .765) {
        const a = R() * Math.PI * 2, rr = BOCA * Math.sqrt(R()) * .9;
        p = [Math.cos(a) * rr, TOPO - .05 + rr * .3, Math.sin(a) * rr];
      } else if (r < .985) {
        const n = nuvens[Math.floor(Math.pow(R(), 1.25) * nuvens.length)];
        const u = R() * 2 - 1, a = R() * Math.PI * 2, k = Math.sqrt(1 - u * u), rr = n[3] * (.75 + R() * .3);
        p = [n[0] + Math.cos(a) * k * rr, n[1] + u * rr * .8, n[2] + Math.sin(a) * k * rr * .8];
      } else {
        const a = R() * Math.PI * 2, v = .3 + R() * .45, t = R();
        p = [Math.cos(a) * v * t * .6, TOPO + v * t * 1.4 - t * t * .7, Math.sin(a) * v * t * .6];
      }
      p = rotX(p, .3);
      return [p[0] - .1, p[1] + .08, p[2]];
    });
  }

  const letras = () => deDesenho((g, T) => {
    g.font = `700 ${T * .62}px Georgia, "Times New Roman", serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('Aa', T / 2, T * .5);
    g.fillRect(T * .2, T * .78, T * .6, T * .025);
  }, 1.05, .09) || globo();

  function arcos() {
    return gerar(() => {
      const x = R() * 4.4 - 2.2, fio = R() < .6 ? 0 : 1;
      const y = -.62 + .52 * Math.abs(Math.cos((x + fio * .32) * Math.PI / .95));
      return rotX([x, y + (R() - .5) * .03, (R() * 2 - 1) * .22 - fio * .3], .2);
    });
  }

  function galaxia() {
    return gerar(() => {
      let p;
      if (R() < .14) {
        const u = R() * 2 - 1, a = R() * Math.PI * 2, k = Math.sqrt(1 - u * u), rr = .14 * Math.cbrt(R());
        p = [Math.cos(a) * k * rr, u * rr * .6, Math.sin(a) * k * rr];
      } else {
        const braco = Math.floor(R() * 2), rr = .08 + Math.pow(R(), .7) * 1.1;
        const a = rr * 5 + braco * Math.PI + gauss() * .35 * (1 - rr * .4), abre = .04 + .08 * rr;
        p = [Math.cos(a) * rr + gauss() * abre, gauss() * .03 * (1.2 - rr), Math.sin(a) * rr + gauss() * abre];
      }
      return rotX(p, .75);
    });
  }

  function moldura(cx, cy, w, h) {
    const e = .07;
    return gerar(() => {
      const per = 2 * (w + h), d = R() * per;
      let x, y;
      if (d < w) { x = cx - w / 2 + d; y = cy + h / 2 - R() * e; }
      else if (d < 2 * w) { x = cx - w / 2 + (d - w); y = cy - h / 2 + R() * e; }
      else if (d < 2 * w + h) { x = cx - w / 2 + R() * e; y = cy - h / 2 + (d - 2 * w); }
      else { x = cx + w / 2 - R() * e; y = cy - h / 2 + (d - 2 * w - h); }
      return [x, y, (R() - .5) * .04];
    });
  }

  const FORMAS = [livro, fatias, globo, brasil, fita, parabola, sistema, cavaleiro, vulcao, letras, arcos, galaxia];
  const ULTIMA = FORMAS.length;
  const VS = `
    attribute vec3 aDe; attribute vec3 aPara; attribute vec4 aSorte;
    uniform float uMix, uTempo, uAspecto, uPx, uEscala; uniform vec2 uRot, uPonteiro;
    varying float vA;
    vec3 girar(vec3 p, vec2 r) {
      float cy = cos(r.y), sy = sin(r.y);
      p = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);
      float cx = cos(r.x), sx = sin(r.x);
      return vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
    }
    void main() {
      float m = clamp(uMix * 1.5 - aSorte.x * .5, 0., 1.);
      m = m * m * (3. - 2. * m);
      vec3 p = mix(aDe, aPara, m);
      p += (aSorte.yzw - .5) * .32 * sin(m * 3.14159);
      p += .008 * vec3(sin(uTempo * 1.1 + aSorte.x * 40.), cos(uTempo * .9 + aSorte.y * 40.), sin(uTempo * .7 + aSorte.z * 40.));
      p = girar(p, uRot) * uEscala;
      float persp = 3. / (3. - clamp(p.z, -3., 2.4));
      vec2 tela = vec2(p.x * persp / uAspecto, p.y * persp);
      vec2 d = (tela - uPonteiro) * vec2(uAspecto, 1.);
      float perto = smoothstep(.26, 0., length(d));
      tela += normalize(d + 1e-5) * perto * .05 / vec2(uAspecto, 1.);
      gl_Position = vec4(tela, 0., 1.);
      gl_PointSize = uPx * (.7 + aSorte.y * 1.1) * persp * (1. + perto * .8);
      vA = (.22 + .5 * aSorte.z) * (1. + perto * 1.8) * clamp(persp - .2, .3, 1.3);
    }`;
  const FS = `
    precision mediump float; varying float vA;
    void main() {
      float a = smoothstep(.5, .1, length(gl_PointCoord - .5)) * vA;
      gl_FragColor = vec4(vec3(.95) * a, a);
    }`;

  let gl, prog, loc = {}, bufs = [], bufNuvem, pronto = false, ligado = false, raf = 0, dpr = 1, W = 0, H = 0, escala = 1;
  let devicePixelRatioMax = innerWidth < 700 ? 1.5 : 2;
  let f = 0, intro = 0, rotAtual = [0, 0], pAlvo = [5, 5], pAtual = [5, 5], ultimoQuadro = 0;
  const caixa = () => document.getElementById('entrada');
  const el = id => document.getElementById(id);
  const ativo = () => innerHeight >= 480 || innerWidth < innerHeight;
  const calmo = matchMedia('(prefers-reduced-motion: reduce)');

  function iniciarGL() {
    const c = el('pc-canvas');
    gl = c.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return false;
    const sh = (tipo, src) => { const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);
    ['aDe', 'aPara', 'aSorte'].forEach(n => { loc[n] = gl.getAttribLocation(prog, n); gl.enableVertexAttribArray(loc[n]); });
    ['uMix', 'uTempo', 'uAspecto', 'uPx', 'uEscala', 'uRot', 'uPonteiro'].forEach(n => { loc[n] = gl.getUniformLocation(prog, n); });
    const sorte = new Float32Array(N * 4); for (let i = 0; i < sorte.length; i++) sorte[i] = R();
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, sorte, gl.STATIC_DRAW);
    gl.vertexAttribPointer(loc.aSorte, 4, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    return true;
  }
  const subir = dados => {
    if (leve) return dados;
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, dados, gl.STATIC_DRAW); return b;
  };
  let ctx2 = null, sorte2 = null;
  function iniciar2D() {
    leve = true; definirTamanho(); poeira = null; devicePixelRatioMax = 1;
    let c = el('pc-canvas');
    if (gl) { const novo = c.cloneNode(); c.replaceWith(novo); c = novo; gl = null; }
    ctx2 = c.getContext('2d', { alpha: false });
    sorte2 = new Float32Array(N * 4); for (let i = 0; i < sorte2.length; i++) sorte2[i] = R();
    bufs = []; bufNuvem = null; pronto = false;
  }
  function desenhar2D(de, para, mix, seg, fora) {
    if (!de || !para) return;
    const c = ctx2, u = H / 2, cx = W / 2, cy = H / 2;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.fillStyle = '#232227'; c.fillRect(0, 0, W, H); c.fillStyle = '#f2f2f2';
    const cY = Math.cos(rotAtual[1]), sY = Math.sin(rotAtual[1]), cX = Math.cos(rotAtual[0]), sX = Math.sin(rotAtual[0]);
    const pxp = cx + pAtual[0] * cx, pyp = cy - pAtual[1] * cy;
    for (let i = 0; i < N; i++) {
      const s0 = sorte2[i * 4], s1 = sorte2[i * 4 + 1], s2 = sorte2[i * 4 + 2], s3 = sorte2[i * 4 + 3], k = i * 3;
      let m = Math.min(1, Math.max(0, mix * 1.5 - s0 * .5)); m = m * m * (3 - 2 * m);
      const esp = Math.sin(m * Math.PI) * .32;
      const x = de[k] + (para[k] - de[k]) * m + (s1 - .5) * esp + .008 * Math.sin(seg * 1.1 + s0 * 40);
      const y = de[k + 1] + (para[k + 1] - de[k + 1]) * m + (s2 - .5) * esp;
      const z = de[k + 2] + (para[k + 2] - de[k + 2]) * m + (s3 - .5) * esp;
      const x1 = x * cY + z * sY, z0 = -x * sY + z * cY, y1 = y * cX - z0 * sX, z1 = (y * sX + z0 * cX) * escala;
      const persp = 3 / (3 - Math.max(-3, Math.min(2.4, z1)));
      const px = cx + x1 * escala * persp * u, py = cy - y1 * escala * persp * u;
      const perto = fora ? 0 : Math.max(0, 1 - Math.hypot(px - pxp, py - pyp) / 110);
      const tam = (.9 + s1 * 1.3) * persp * (1 + perto * .8) * 1.4;
      c.globalAlpha = Math.min(1, (.35 + .55 * s2) * (1 + perto * 1.6));
      c.fillRect(px, py, tam, tam);
    }
  }

  function refazerMoldura() {
    const cartao = document.querySelector('#entrada-form .entrada-cartao');
    if (!cartao || !(gl || ctx2)) return;
    const cx0 = caixa(), fim = cx0.scrollHeight - cx0.clientHeight;
    const r = cartao.getBoundingClientRect(), topo = r.top + cx0.scrollTop - fim, u = H / 2 * escala, folga = W < 700 ? 10 : 26;
    const cabe = r.height + folga * 2 < H * .94;
    const dados = cabe ? moldura((r.left + r.width / 2 - W / 2) / u, -(topo + r.height / 2 - H / 2) / u, (r.width + folga * 2) / u, (r.height + folga * 2) / u) : nuvem();
    if (bufs[ULTIMA] && !leve) gl.deleteBuffer(bufs[ULTIMA]);
    bufs[ULTIMA] = subir(dados);
  }

  function medir() {
    dpr = Math.min(devicePixelRatio || 1, devicePixelRatioMax); W = innerWidth; H = innerHeight;
    escala = Math.min(1, (W / H) / 1.05);
    const c = el('pc-canvas'); c.width = W * dpr; c.height = H * dpr;
    el('pc-espaco').style.height = `${ULTIMA * 100}vh`;
    if (gl) gl.viewport(0, 0, c.width, c.height);
    if (pronto && (gl || ctx2)) refazerMoldura();
    const circ = document.querySelector('.pc-circulo');
    if (circ) circ.style.setProperty('--d', `${(.72 * escala * H / 2 * 1.02 + 30) / .44}px`);
  }

  function montar() {
    const carregando = el('pc-carregando');
    bufNuvem = subir(nuvem());
    let i = 0;
    const folga = typeof requestIdleCallback === 'function' ? fn => requestIdleCallback(fn, { timeout: 400 }) : fn => setTimeout(fn, 0);
    const passo = () => {
      if (i >= FORMAS.length) return;
      bufs[i] = subir(FORMAS[i]()); i++;
      if (i === 1) { pronto = true; medir(); carregando.classList.add('pronto'); }
      folga(passo);
    };
    passo();
  }

  const onPonteiro = e => { pAlvo = [e.clientX / W * 2 - 1, -(e.clientY / H * 2 - 1)]; };
  const onSair = () => { pAlvo = [5, 5]; };
  const onSairToque = e => { if (e.pointerType !== 'mouse') onSair(); };

  function textos() {
    document.querySelectorAll('#pc-historia .pc-t').forEach(t => {
      const k = +t.dataset.e, k2 = t.dataset.ate ? +t.dataset.ate : k;
      const op = Math.max(0, Math.min(1, (f - (k - .2)) / .15, ((k2 + .62) - f) / .15));
      t.style.opacity = op.toFixed(3);
      const sobe = (1 - op) * 14;
      if (t.classList.contains('pc-circulo')) t.style.transform = `scale(${.96 + op * .04})`;
      else if (!t.classList.contains('pc-marca')) t.style.transform = `translateY(${sobe}px)`;
    });
    const marca = el('pc-marca');
    if (marca && marca.style.opacity !== '0') {
      let [x, y] = MAPA(-47.9, -15.8), z = 0;
      const cy = Math.cos(rotAtual[1]), sy = Math.sin(rotAtual[1]);
      [x, z] = [x * cy + z * sy, -x * sy + z * cy];
      const cx = Math.cos(rotAtual[0]), sx = Math.sin(rotAtual[0]);
      [y, z] = [y * cx - z * sx, y * sx + z * cx];
      const persp = 3 / (3 - z);
      marca.style.transform = `translate(${W / 2 + x * persp * escala * H / 2}px, ${H / 2 - y * persp * escala * H / 2}px)`;
    }
  }

  let amostras = [], ultimoMs = 0, aliviado = false;
  function talvezAliviar(ms) {
    if (aliviado || !ultimoMs) { ultimoMs = ms; return; }
    amostras.push(ms - ultimoMs); ultimoMs = ms;
    if (amostras.length < 120) return;
    const media = amostras.reduce((a, b) => a + b, 0) / amostras.length;
    aliviado = true;
    if (media > 26 && !leve) { iniciar2D(); medir(); montar(); }
  }
  function quadro(ms) {
    raf = requestAnimationFrame(quadro);
    if (!pronto) return;
    talvezAliviar(ms);
    if (!pronto) return;
    const c = caixa(), fim = Math.max(1, c.scrollHeight - c.clientHeight);
    const alvo = Math.min(ULTIMA, c.scrollTop / fim * ULTIMA);
    const dt = Math.min(.1, ultimoQuadro ? (ms - ultimoQuadro) / 1000 : 1 / 60); ultimoQuadro = ms;
    const suave = rate => 1 - Math.exp(-dt * rate);
    f += (alvo - f) * suave(5.2);
    if (Math.abs(alvo - f) < .0005) f = alvo;
    intro = Math.min(1, intro + dt / 1.6);
    pAtual[0] += (pAlvo[0] - pAtual[0]) * suave(7.5); pAtual[1] += (pAlvo[1] - pAtual[1]) * suave(7.5);
    const fora = Math.abs(pAlvo[0]) > 2, seg = ms / 1000;
    const calma = Math.max(0, Math.min(1, (ULTIMA - .5 - f) * 2));
    const balanco = calmo.matches ? 0 : 1;
    const alvoRot = fora ? [0, Math.sin(seg * .3) * .15 * balanco] : [-pAtual[1] * .22, pAtual[0] * .45 + Math.sin(seg * .3) * .05 * balanco];
    rotAtual[0] += (alvoRot[0] * calma - rotAtual[0]) * suave(3.6); rotAtual[1] += (alvoRot[1] * calma - rotAtual[1]) * suave(3.6);

    const a = Math.min(ULTIMA, Math.floor(f)), t = f - a;
    const forma = k => { while (k > 0 && !bufs[k]) k--; return bufs[k]; };
    let de = forma(a), para = forma(Math.min(ULTIMA, a + 1)), mix = Math.max(0, (t - .55) / .45);
    if (intro < 1 && f < .55) { de = bufNuvem; para = bufs[0]; mix = intro; }
    if (a >= ULTIMA) { de = para = bufs[ULTIMA]; mix = 0; }
    if (leve) { desenhar2D(de, para, mix, seg, fora); textos(); return; }
    gl.bindBuffer(gl.ARRAY_BUFFER, de); gl.vertexAttribPointer(loc.aDe, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, para); gl.vertexAttribPointer(loc.aPara, 3, gl.FLOAT, false, 0, 0);
    gl.uniform1f(loc.uMix, mix); gl.uniform1f(loc.uTempo, seg);
    gl.uniform1f(loc.uAspecto, W / H); gl.uniform1f(loc.uPx, 1.5 * dpr); gl.uniform1f(loc.uEscala, escala);
    gl.uniform2f(loc.uRot, rotAtual[0], rotAtual[1]);
    gl.uniform2f(loc.uPonteiro, fora ? 9 : pAtual[0], fora ? 9 : pAtual[1]);
    gl.clearColor(.137, .133, .153, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, N);
    textos();
  }

  return {
    ligar() {
      if (!ativo()) { document.documentElement.classList.remove('pc-3d'); return false; }
      if (ligado) return true;
      if (!gl && !ctx2 && (leve || !iniciarGL())) iniciar2D();
      document.documentElement.classList.add('pc-3d');
      ligado = true;
      medir();
      if (!bufNuvem) montar();
      addEventListener('resize', medir); addEventListener('pointermove', onPonteiro, { passive: true });
      document.addEventListener('pointerleave', onSair); addEventListener('pointerup', onSairToque);
      raf = requestAnimationFrame(quadro);
      return true;
    },
    desligar() {
      if (!ligado) return;
      ligado = false; cancelAnimationFrame(raf);
      removeEventListener('resize', medir); removeEventListener('pointermove', onPonteiro);
      document.removeEventListener('pointerleave', onSair); removeEventListener('pointerup', onSairToque);
    },
  };
})();

function abrirEntrada() {
  document.documentElement.classList.add('com-entrada');
  if (!pc3d.ligar()) { livroEmPontos.ligar(); historia.ligar(); }
  requestAnimationFrame(() => document.getElementById('entrada-form').scrollIntoView());
}

function fecharEntrada() {
  document.documentElement.classList.remove('com-entrada');
  livroEmPontos.desligar();
  historia.desligar();
  pc3d.desligar();
}
const historia = (() => {
  let ligada = false, pedido = 0;
  const caixa = () => document.getElementById('entrada');
  function atualizar() {
    pedido = 0;
    const alto = caixa().clientHeight;
    document.querySelectorAll('#historia .cena').forEach(c => {
      const r = c.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (alto - r.top) / (alto + r.height * .6)));
      c.style.setProperty('--p', p.toFixed(3));
    });
  }
  const pedir = () => { if (!pedido) pedido = requestAnimationFrame(atualizar); };
  function gotasDeLava() {
    const g = document.getElementById('lava');
    if (!g || g.childElementCount) return;
    for (let i = 0; i < 14; i++) {
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', 192 + Math.random() * 16); c.setAttribute('cy', 100); c.setAttribute('r', 3 + Math.random() * 4);
      c.setAttribute('fill', ['#ff8a3d', '#ffc14d', '#e5633b'][i % 3]); c.setAttribute('class', 'gota');
      c.style.setProperty('--dx', `${(Math.random() - .5) * 160}px`);
      c.style.animationDelay = `${(i * .11).toFixed(2)}s`;
      c.style.transformBox = 'fill-box';
      g.appendChild(c);
    }
    g.setAttribute('transform', 'translate(0,-60)');
  }
  return {
    ligar() {
      if (ligada) return;
      ligada = true;
      gotasDeLava();
      caixa().addEventListener('scroll', pedir, { passive: true });
      addEventListener('resize', pedir);
      atualizar();
    },
    desligar() {
      ligada = false;
      caixa().removeEventListener('scroll', pedir);
      removeEventListener('resize', pedir);
    }
  };
})();

(() => {
  document.querySelectorAll('#historia .cena .arte').forEach(a => {
    const c = document.createElement('div'); c.className = 'arte-caixa'; a.replaceWith(c); c.appendChild(a);
  });
  if (!matchMedia('(any-pointer: fine)').matches) return;
  document.documentElement.classList.add('com-mouse');
  let x = innerWidth / 2, y = innerHeight / 2, sx = x, sy = y, ligado = false, arraste = null, rastro = [];
  const seta = () => document.getElementById('seta-cursor');
  const tela = document.querySelector('#seta-cursor canvas'), ctx = tela.getContext('2d');
  let dpr = 1;
  const medir = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    tela.width = innerWidth * dpr; tela.height = innerHeight * dpr;
    tela.style.width = innerWidth + 'px'; tela.style.height = innerHeight + 'px';
  };
  medir(); addEventListener('resize', medir);
  function desenharRastro(t) {
    const u = rastro[rastro.length - 1];
    if (!u || Math.hypot(sx - u.x, sy - u.y) >= 1.5) rastro.push({ x: sx, y: sy, t });
    while (rastro.length && t - rastro[0].t > 150) rastro.shift();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, innerWidth, innerHeight);
    const n = rastro.length; if (n < 3) return;
    const esq = [], dir = [];
    for (let i = 0; i < n; i++) {
      const o = rastro[i], a = rastro[Math.max(0, i - 1)], b = rastro[Math.min(n - 1, i + 1)];
      let dx = b.x - a.x, dy = b.y - a.y; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
      const r = (1.5 + 7.5 * Math.max(0, 1 - (t - o.t) / 150)) / 2;
      esq.push([o.x - dy * r, o.y + dx * r]); dir.push([o.x + dy * r, o.y - dx * r]);
    }
    const g = ctx.createLinearGradient(rastro[0].x, rastro[0].y, sx, sy);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, '#fff');
    ctx.beginPath(); ctx.moveTo(...esq[0]);
    esq.forEach(p => ctx.lineTo(...p)); dir.reverse().forEach(p => ctx.lineTo(...p));
    ctx.closePath(); ctx.fillStyle = g; ctx.fill();
  }
  function quadro(t) {
    if (!document.documentElement.classList.contains('com-entrada')) { ligado = false; rastro = []; return; }
    sx += (x - sx) * .28; sy += (y - sy) * .28;
    const cab = document.querySelector('#seta-cursor .seta-cabeca');
    if (cab) cab.style.transform = `translate3d(${sx}px, ${sy}px, 0)`;
    desenharRastro(t);
    requestAnimationFrame(quadro);
  }
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY;
    const s = seta(); if (!s) return;
    const naHistoria = !!e.target.closest?.('#entrada');
    s.classList.toggle('visivel', naHistoria);
    const arte = e.target.closest?.('.arte-caixa');
    s.classList.toggle('sobre', !!e.target.closest?.('a, button'));
    if (arraste) {
      arraste.el.style.transform = `translate(${x - arraste.x0}px, ${y - arraste.y0}px) rotate(${(x - arraste.x0) / 18}deg)`;
    } else if (arte) {
      const r = arte.getBoundingClientRect();
      const dx = (x - r.left) / r.width - .5, dy = (y - r.top) / r.height - .5;
      arte.style.transform = `perspective(700px) rotateY(${dx * 16}deg) rotateX(${-dy * 16}deg) translate(${dx * 14}px, ${dy * 14}px)`;
      arte.style.setProperty('--mx', (dx + .5) * 100 / 1.2 + 8.33 + '%'); arte.style.setProperty('--my', (dy + .5) * 100 / 1.2 + 8.33 + '%');
      arte.classList.add('acesa');
    }
    if (!ligado && document.documentElement.classList.contains('com-entrada')) { ligado = true; requestAnimationFrame(quadro); }
  }, { passive: true });
  addEventListener('pointerdown', e => {
    const arte = e.pointerType === 'mouse' && e.target.closest?.('.arte-caixa');
    if (!arte) return;
    e.preventDefault();
    arraste = { el: arte, x0: e.clientX, y0: e.clientY };
    arte.classList.add('arrastando'); seta()?.classList.add('segurando');
  });
  const soltar = () => {
    if (!arraste) return;
    arraste.el.classList.remove('arrastando'); arraste.el.style.transform = '';
    arraste = null; seta()?.classList.remove('segurando');
  };
  addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
  document.addEventListener('pointerout', e => {
    const arte = e.target.closest?.('.arte-caixa');
    if (arte && !arte.contains(e.relatedTarget) && !arraste) { arte.style.transform = ''; arte.classList.remove('acesa'); }
  });
})();

function pularHistoria() {
  document.getElementById('entrada-form').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

// Olho do campo de senha: mostra o que foi digitado, para ninguém errar a
// senha sem perceber (sobretudo no celular).
function mostrarSenha(mostrar) {
  const campo = document.getElementById('conta-senha');
  const botao = document.getElementById('botao-olho');
  const visivel = mostrar ?? campo.type === 'password';
  campo.type = visivel ? 'text' : 'password';
  botao.setAttribute('aria-label', visivel ? 'Esconder senha' : 'Mostrar senha');
  botao.title = botao.getAttribute('aria-label');
  botao.innerHTML = visivel
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
}

// ===================== LIVRO EM PONTOS =====================
// Um livro aberto desenhado num canvas escondido e redesenhado como uma
// grade de quadradinhos, cada um com o brilho do pedaço que cobre. Na borda
// voltada para o formulário os pontos se espalham e somem no vidro, e uma
// faixa de luz passa devagar pelo livro.
const livroEmPontos = (() => {
  const CELULA = 6;
  let canvas, ctx, celulas = [], largura = 0, altura = 0, quadro = null, ultimo = 0;
  const parado = matchMedia('(prefers-reduced-motion: reduce)');

  function desenharLivro(w, h) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d');
    const cx = w / 2, cy = h * .5;
    const lw = Math.min(w * .42, h * .62), lh = lw * .95;

    const pagina = (lado, desce = 0, folga = 0) => {
      const fora = cx + lado * (lw + folga);
      g.beginPath();
      g.moveTo(cx, cy - lh * .34 + desce);
      g.bezierCurveTo(cx + lado * lw * .25, cy - lh * .62 + desce, cx + lado * lw * .7, cy - lh * .6 + desce, fora, cy - lh * .44 + desce);
      g.lineTo(fora, cy + lh * .4 + desce);
      g.bezierCurveTo(cx + lado * lw * .7, cy + lh * .3 + desce, cx + lado * lw * .25, cy + lh * .32 + desce, cx, cy + lh * .5 + desce);
      g.closePath();
    };

    const halo = g.createRadialGradient(cx, cy, 10, cx, cy, lw * 1.4);
    halo.addColorStop(0, 'rgba(255,255,255,.10)'); halo.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = halo; g.fillRect(0, 0, w, h);

    for (const lado of [-1, 1]) {
      pagina(lado, 16, 10); g.fillStyle = 'rgba(255,255,255,.30)'; g.fill();
      pagina(lado, 9, 3); g.fillStyle = 'rgba(255,255,255,.55)'; g.fill();
      const luz = g.createLinearGradient(cx, 0, cx + lado * lw, 0);
      luz.addColorStop(0, 'rgba(255,255,255,.12)');
      luz.addColorStop(.12, 'rgba(255,255,255,.62)');
      luz.addColorStop(.5, 'rgba(255,255,255,.95)');
      luz.addColorStop(1, lado < 0 ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,.82)');
      pagina(lado); g.fillStyle = luz; g.fill();
      g.save(); pagina(lado); g.clip();
      g.strokeStyle = 'rgba(0,0,0,.78)'; g.lineWidth = Math.max(5, lh * .028); g.lineCap = 'round';
      for (let i = 0; i < 7; i++) {
        const t = i / 6;
        const y = cy - lh * .3 + t * lh * .62;
        const curva = (1 - t) * lh * .14;
        const ini = cx + lado * lw * .16, fim = cx + lado * lw * (i === 6 ? .5 : .84);
        g.beginPath();
        g.moveTo(ini, y - curva * 1.1);
        g.quadraticCurveTo(cx + lado * lw * .45, y - curva * 1.5, fim, y - curva * .6);
        g.stroke();
      }
      g.restore();
    }
    g.strokeStyle = 'rgba(0,0,0,.9)'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(cx, cy - lh * .34); g.lineTo(cx, cy + lh * .5); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.9)';
    g.beginPath();
    g.moveTo(cx + lw * .3, cy + lh * .36); g.lineTo(cx + lw * .4, cy + lh * .35);
    g.lineTo(cx + lw * .4, cy + lh * .7); g.lineTo(cx + lw * .35, cy + lh * .63); g.lineTo(cx + lw * .3, cy + lh * .7);
    g.closePath(); g.fill();
    return g.getImageData(0, 0, w, h).data;
  }

  function preparar() {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    largura = r.width; altura = r.height;
    canvas.width = Math.round(largura * dpr); canvas.height = Math.round(altura * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const pixels = desenharLivro(Math.round(largura), Math.round(altura));
    const emFaixa = matchMedia('(max-width: 760px)').matches;
    celulas = [];
    for (let y = CELULA / 2; y < altura; y += CELULA) {
      for (let x = CELULA / 2; x < largura; x += CELULA) {
        const i = (Math.floor(y) * Math.round(largura) + Math.floor(x)) * 4;
        let brilho = (pixels[i + 3] / 255) * (pixels[i] / 255);
        if (brilho < .04 && Math.random() < .05) brilho = .05 + Math.random() * .08;
        const perto = emFaixa ? 1 - y / altura : 1 - x / largura;
        if (perto > .7 && Math.random() < (perto - .7) / .3 * 1.3) continue;
        if (brilho > .03) celulas.push({ x, y, brilho, piscar: Math.random() * 6.28 });
      }
    }
    return true;
  }

  function pintar(t) {
    ctx.clearRect(0, 0, largura, altura);
    const faixa = (t / 22) % (largura + altura + 300) - 150;
    const lado = CELULA - 1.4;
    for (const c of celulas) {
      const luz = Math.exp(-((((c.x + c.y * .6) - faixa) / 70) ** 2)) * .55;
      const a = Math.min(1, c.brilho * (.82 + .12 * Math.sin(t / 900 + c.piscar)) + luz * c.brilho);
      ctx.fillStyle = `rgba(232,232,232,${a.toFixed(3)})`;
      ctx.fillRect(c.x - lado / 2, c.y - lado / 2, lado, lado);
    }
  }

  function animar(t) {
    quadro = requestAnimationFrame(animar);
    if (t - ultimo < 40) return;
    ultimo = t; pintar(t);
  }

  function ligar() {
    canvas = canvas || document.getElementById('livro-pontos');
    if (!canvas) return;
    ctx = ctx || canvas.getContext('2d');
    desligar();
    requestAnimationFrame(() => {
      if (!preparar()) return;
      if (parado.matches) pintar(0); else quadro = requestAnimationFrame(animar);
    });
  }
  function desligar() { if (quadro) cancelAnimationFrame(quadro); quadro = null; }

  addEventListener('resize', () => { if (document.documentElement.classList.contains('com-entrada')) ligar(); });
  return { ligar, desligar };
})();

function continuarSemConta() {
  try { sessionStorage.setItem('mm_sem_conta', '1'); } catch (e) {}
  fecharEntrada();
  setTimeout(talvezAbrirMentoria, 100);
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.documentElement.classList.contains('com-entrada') && modoConta !== 'redefinir') {
    continuarSemConta();
  }
});

const MODOS_CONTA = {
  entrar: {
    titulo: 'Entrar', sub: 'Sua turma está estudando. Bora junto?', botao: 'Entrar', carregando: 'Entrando…',
    campos: ['email', 'senha'], rota: 'login',
    alternar: `Ainda não tem conta?<br><a href="#" onclick="abrirConta('criar'); return false">Criar conta</a>`
  },
  criar: {
    titulo: 'Criar sua conta', sub: 'Em menos de um minuto você entra, acha seus colegas e começa a treinar com questões reais do ENEM.', botao: 'Criar minha conta', carregando: 'Criando…',
    campos: ['nome', 'email', 'senha', 'aceite'], rota: 'registrar',
    alternar: `Já tem conta? <a onclick="abrirConta('entrar')">Entrar</a>`
  },
  esqueci: {
    titulo: 'Esqueci minha senha', sub: 'Digite o e-mail da sua conta. Enviamos um link para você criar uma senha nova.',
    botao: 'Enviar link', carregando: 'Enviando…', campos: ['email'], rota: 'esqueci',
    alternar: `Lembrou? <a onclick="abrirConta('entrar')">Entrar</a>`
  },
  redefinir: {
    titulo: 'Nova senha', sub: 'Escolha a nova senha da sua conta.', botao: 'Salvar nova senha', carregando: 'Salvando…',
    campos: ['senha'], rota: 'redefinir',
    alternar: `<a onclick="abrirConta('esqueci')">Pedir outro link</a>`
  }
};

let tokenRedefinir = null;

function recadoConta(texto, tipo) {
  document.getElementById('recado-conta').innerHTML = `<div class="recado ${tipo}">${escapar(texto)}</div>`;
}

async function enviarConta(evento) {
  evento.preventDefault();
  const botao = document.getElementById('botao-conta');
  const modo = modoConta;
  const m = MODOS_CONTA[modo];

  const corpo = {};
  if (m.campos.includes('email')) corpo.email = document.getElementById('conta-email').value.trim();
  if (m.campos.includes('senha')) corpo.senha = document.getElementById('conta-senha').value;
  if (modo === 'redefinir') corpo.token = tokenRedefinir;
  if (modo === 'criar') {
    corpo.nome = document.getElementById('conta-nome').value.trim();
    corpo.aceite = document.getElementById('conta-aceite').checked;
    Object.assign(corpo, origemDaVisita());
    if (!corpo.aceite) {
      recadoConta('Para criar a conta, aceite os Termos de Uso e a Política de Privacidade.', 'ruim');
      return;
    }
  }

  botao.disabled = true;
  botao.textContent = m.carregando;

  try {
    const r = await fetch(`${API_URL}/api/auth/${m.rota}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(corpo)
    });
    const dados = await r.json();

    if (!r.ok) { recadoConta(dados.error || 'Não deu certo.', 'ruim'); return; }

    if (modo === 'esqueci') { recadoConta(dados.message, 'bom'); return; }

    if (modo === 'redefinir') tokenRedefinir = null;
    await concluirEntrada(dados, {
      criar: 'Conta criada! Enviamos um link para confirmar seu e-mail.',
      entrar: 'Bem-vindo de volta!',
      redefinir: 'Senha trocada! Você já está dentro.'
    }[modo]);
  } catch (e) {
    recadoConta(SEM_SERVIDOR, 'ruim');
  } finally {
    botao.disabled = false;
    botao.textContent = m.botao;
  }
}

function origemDaVisita() {
  let origem = {};
  try { origem = JSON.parse(localStorage.getItem('mm_origem')) || {}; } catch (e) {}
  return { ...origem, visitante: codigoVisitante() };
}

async function concluirEntrada(dados, mensagem) {
  if (dados.respostas_juntadas > 0) mensagem += ` ${plural(dados.respostas_juntadas, 'questão que você fez sem conta foi', 'questões que você fez sem conta foram')} para ela.`;
  historicoSim = null;
  guardar(CHAVE_TOKEN, dados.token);
  usuarioLogado = dados.usuario;
  guardar(CHAVE_USUARIO, JSON.stringify(usuarioLogado));
  desenharPerfil();
  await sincronizarProgresso();
  recadoConta(mensagem, 'bom');
  let sala = null;
  try { sala = sessionStorage.getItem('mm_arena_pendente'); sessionStorage.removeItem('mm_arena_pendente'); } catch (e) {}
  setTimeout(() => {
    fecharEntrada();
    if (sala) abrirArena(sala); else { irPara('treinar'); abrirNaPaginaCerta(false); setTimeout(() => { if (!talvezAbrirMentoria()) talvezPerguntarTurma(); }, 300); }
    avisoTopo(mensagem + ' Seu progresso agora fica salvo na conta.', 'bom');
  }, 700);
}

let googleLigado = false;
let iaRedacaoLigada = false;
let iaExplicacaoLigada = false;

async function carregarGoogle() {
  let clientId;
  try {
    const r = await fetch(`${API_URL}/api/config`);
    const config = await r.json();
    clientId = config.google_client_id;
    iaRedacaoLigada = Boolean(config.ia_redacao);
    iaExplicacaoLigada = Boolean(config.ia_explicacao);
  } catch (e) { return; }
  if (!clientId) return;
  googleClientId = clientId;
  const form = document.getElementById('entrada-form');
  if (form && 'IntersectionObserver' in window) {
    const olho = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { olho.disconnect(); ligarGoogle(); } }, { rootMargin: '400px' });
    olho.observe(form);
  }
}

let googleClientId = null, googlePedido = false;
function ligarGoogle() {
  if (googlePedido || !googleClientId) return;
  googlePedido = true;
  const clientId = googleClientId;
  const script = document.createElement('script');
  script.src = 'https://accounts.google.com/gsi/client';
  script.async = true;
  script.onload = () => {
    google.accounts.id.initialize({ client_id: clientId, callback: entrarComGoogle, ux_mode: 'popup' });
    googleLigado = true;
    const area = document.getElementById('area-google');
    area.classList.toggle('escondido', !['entrar', 'criar'].includes(modoConta));
    // Redesenha quando a área aparece ou muda de largura (tela de login aberta,
    // celular girado): assim o botão acompanha a largura dos campos.
    new ResizeObserver(desenharBotaoGoogle).observe(area);
  };
  document.head.appendChild(script);
}

// O Google desenha o botão com largura fixa (de 200 a 400 px), então ele só
// pode ser desenhado com a área visível, para ter a mesma largura dos campos.
let larguraBotaoGoogle = 0;
function desenharBotaoGoogle() {
  const largura = Math.round(document.getElementById('area-google').clientWidth);
  if (!googleLigado || largura < 1) return;
  const ajustada = Math.max(200, Math.min(400, largura));
  if (ajustada === larguraBotaoGoogle) return;
  larguraBotaoGoogle = ajustada;
  const botao = document.getElementById('botao-google');
  botao.innerHTML = '';
  google.accounts.id.renderButton(botao, {
    theme: 'filled_black', size: 'large', shape: 'pill', text: 'continue_with', logo_alignment: 'center',
    width: ajustada, locale: 'pt-BR'
  });
}

async function entrarComGoogle(resposta) {
  recadoConta('Entrando com o Google…', 'bom');
  try {
    const r = await fetch(`${API_URL}/api/auth/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ credencial: resposta.credential, ...origemDaVisita() })
    });
    const dados = await r.json();
    if (!r.ok) { recadoConta(dados.error || 'Não deu certo.', 'ruim'); return; }
    await concluirEntrada(dados, dados.nova ? 'Conta criada com o Google!' : 'Bem-vindo de volta!');
  } catch (e) {
    recadoConta(SEM_SERVIDOR, 'ruim');
  }
}

function desenharStatusEmail() {
  document.getElementById('status-email').innerHTML = usuarioLogado.email_verificado ? '' :
    `<div class="recado aviso">Seu e-mail ainda não foi confirmado. Abra o link que enviamos
     para garantir que ele está certo: é por ele que você recupera a conta.
     <button onclick="reenviarConfirmacao(this)">Reenviar e-mail de confirmação</button></div>`;
}

async function reenviarConfirmacao(botao) {
  botao.disabled = true;
  botao.textContent = 'Enviando…';
  try {
    const r = await fetch(`${API_URL}/api/auth/reenviar-confirmacao`, { method: 'POST', headers: cabecalhoAuth() });
    const dados = await r.json();
    botao.outerHTML = `<span style="display:block;margin-top:8px;font-weight:700">${escapar(dados.message || dados.error)}</span>`;
  } catch (e) {
    botao.disabled = false;
    botao.textContent = 'Não consegui enviar. Tentar de novo';
  }
}

function avisoTopo(texto, tipo) {
  document.getElementById('aviso-topo').innerHTML = `<div class="recado ${tipo}">${escapar(texto)}</div>`;
}

// Links dos e-mails chegam como ?redefinir=... ou ?confirmar=... O token sai
// da barra de endereço na hora, para não ficar no histórico nem ser copiado.
async function tratarLinkDoEmail(sessaoRestaurada) {
  const params = new URLSearchParams(location.search);
  const redefinir = params.get('redefinir');
  const confirmar = params.get('confirmar');
  if (!redefinir && !confirmar) return;
  history.replaceState(null, '', location.pathname);

  if (redefinir) {
    tokenRedefinir = redefinir;
    abrirConta('redefinir');
    return;
  }

  try {
    const r = await fetch(`${API_URL}/api/auth/confirmar`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: confirmar })
    });
    const dados = await r.json();
    await sessaoRestaurada;
    if (r.ok && usuarioLogado) usuarioLogado.email_verificado = true;
    avisoTopo(r.ok ? 'E-mail confirmado! Sua conta está completa.' : dados.error, r.ok ? 'bom' : 'ruim');
  } catch (e) {
    avisoTopo(SEM_SERVIDOR, 'ruim');
  }
}

async function excluirConta(evento) {
  evento.preventDefault();
  if (!await confirmar('Tem certeza? Sua conta e tudo o que está nela serão apagados para sempre.', { sim: 'Excluir conta', perigo: true })) return;

  const botao = document.getElementById('botao-excluir');
  const recado = texto => {
    document.getElementById('recado-excluir').innerHTML = `<div class="recado ruim">${escapar(texto)}</div>`;
  };
  botao.disabled = true;
  botao.textContent = 'Excluindo…';

  try {
    const r = await fetch(`${API_URL}/api/conta`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
      body: JSON.stringify({ senha: document.getElementById('excluir-senha').value })
    });
    const dados = await r.json();
    if (!r.ok) { recado(dados.error || 'Não deu certo.'); return; }

    esquecerConta();
    alert('Sua conta foi excluída.');
  } catch (e) {
    recado(SEM_SERVIDOR);
  } finally {
    botao.disabled = false;
    botao.textContent = 'Excluir conta para sempre';
  }
}

function esquecerConta() {
  historicoSim = null;
  guardar(CHAVE_TOKEN, null);
  guardar(CHAVE_USUARIO, null);
  usuarioLogado = null;
  trilhaConta = null; trilhaDeQuem = null;
  guardar(CHAVE_INICIO, null);
  esquecerMentoria();
  desenharPerfil();
  carregarProgresso();
  notasTri = {};
  desenharTudo();
  buscarNotasTri();
  irPara('treinar');
  abrirConta('entrar');
}

async function sair() {
  await desligarAvisos().catch(() => {});
  try { await fetch(`${API_URL}/api/auth/sair`, { method: 'POST', headers: cabecalhoAuth() }); } catch (e) {}
  esquecerConta();
}

async function restaurarSessao(tentativa = 0) {
  if (!ler(CHAVE_TOKEN)) { desenharPerfil(); await buscarNotasTri(); return; }
  if (!usuarioLogado) {
    try { usuarioLogado = JSON.parse(ler(CHAVE_USUARIO)); } catch (e) { usuarioLogado = null; }
    if (usuarioLogado) desenharPerfil();
  }
  let r = null;
  try { r = await fetch(`${API_URL}/api/auth/eu`, { headers: cabecalhoAuth() }); } catch (e) {  }
  if (r && r.ok) {
    usuarioLogado = (await r.json()).usuario;
    guardar(CHAVE_USUARIO, JSON.stringify(usuarioLogado));
  } else if (r && (r.status === 401 || r.status === 403)) {
    guardar(CHAVE_TOKEN, null); guardar(CHAVE_USUARIO, null);
    usuarioLogado = null;
    let pulou = false;
    try { pulou = sessionStorage.getItem('mm_sem_conta'); } catch (e) {}
    if (!pulou) abrirConta('entrar');
  } else {
    if (tentativa < 12) setTimeout(() => restaurarSessao(tentativa + 1), 5000);
    if (!usuarioLogado) desenharPerfil();
    return;
  }
  desenharPerfil();
  await sincronizarProgresso();
}
