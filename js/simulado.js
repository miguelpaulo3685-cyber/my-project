const CHAVE_SIMULADO = 'mm_simulado';
const CHAVE_SIMULADOS_FEITOS = 'mm_simulados_feitos';
const DIAS_SIM = {
  1: { nome: 'Dia 1', areas: ['linguagens', 'humanas'], minutos: 330, sobre: 'Linguagens, Ciências Humanas e Redação' },
  2: { nome: 'Dia 2', areas: ['natureza', 'matematica'], minutos: 300, sobre: 'Ciências da Natureza e Matemática' }
};
const AREA_DA_DISCIPLINA = { 'linguagens': 'linguagens', 'ciencias-humanas': 'humanas', 'ciencias-natureza': 'natureza', 'matematica': 'matematica' };
const AVISOS_SIM = [60, 30, 15, 5];
const ANULADAS_SIM = { 2009: { 1: [101] }, 2018: { 2: [163] }, 2020: { 2: [135, 157] }, 2021: { 2: [138] }, 2022: { 2: [157] }, 2023: { 2: [164] }, 2024: { 2: [129] }, 2025: { 2: [123, 132, 174] } };
const anuladasDoDia = (ano, dia) => ((ANULADAS_SIM[ano] || {})[dia]) || [];
const anuladasDoAno = ano => [...anuladasDoDia(ano, 1), ...anuladasDoDia(ano, 2)];
function textoQuestoesDoDia(ano, dia, n) {
  if (n >= 90) return '90 questões';
  const anuladas = anuladasDoDia(ano, dia);
  if (anuladas.length && n + anuladas.length >= 90) return `${n} questões · ${anuladas.length === 1 ? '1 anulada' : anuladas.length + ' anuladas'} pelo INEP`;
  return `${n} de 90 questões no banco`;
}
function avisoAnuladas(ano) {
  const lista = anuladasDoAno(ano);
  if (!lista.length) return '';
  const nums = lista.map(n => `${n}`).join(', ').replace(/, (\d+)$/, ' e $1');
  return `<div class="aviso-anuladas" role="note"><b>ℹ️ ${lista.length === 1 ? 'Falta 1 questão' : `Faltam ${lista.length} questões`}, e está certo assim.</b>
    O INEP anulou ${lista.length === 1 ? 'a questão' : 'as questões'} ${nums} do ENEM ${ano} (depois da prova, achou um problema ${lista.length === 1 ? 'nela' : 'nelas'}).
    Questão anulada não vale ponto para ninguém, então ela fica fora do simulado. A prova não está incompleta.</div>`;
}

const TEMAS_REDACAO = {
  2026: 'A valorização do Sistema Único de Saúde (SUS) como direito universal',
  2025: 'Perspectivas acerca do envelhecimento na sociedade brasileira',
  2024: 'Desafios para a valorização da herança africana no Brasil',
  2023: 'Desafios para o enfrentamento da invisibilidade do trabalho de cuidado realizado pela mulher no Brasil',
  2022: 'Desafios para a valorização de comunidades e povos tradicionais no Brasil',
  2021: 'Invisibilidade e registro civil: garantia de acesso à cidadania no Brasil',
  2020: 'O estigma associado às doenças mentais na sociedade brasileira',
  2019: 'Democratização do acesso ao cinema no Brasil',
  2018: 'Manipulação do comportamento do usuário pelo controle de dados na internet',
  2017: 'Desafios para a formação educacional de surdos no Brasil',
  2016: 'Caminhos para combater a intolerância religiosa no Brasil',
  2015: 'A persistência da violência contra a mulher na sociedade brasileira',
  2014: 'Publicidade infantil em questão no Brasil',
  2013: 'Efeitos da implantação da Lei Seca no Brasil',
  2012: 'Movimento imigratório para o Brasil no século XXI',
  2011: 'Viver em rede no século XXI: os limites entre o público e o privado',
  2010: 'O trabalho na construção da dignidade humana',
  2009: 'O indivíduo frente à ética nacional'
};
const PROVAS_DO_INEP = 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos';
const CARACTERES_POR_LINHA = 72;
const LINHAS_REDACAO = { minimo: 7, maximo: 30 };

let sim = null;
let escolhaSim = { ano: null, lingua: 'ingles' };
let anosSim = null;
let historicoSim = null;
let relogioProva = null;

function salvarSim() {
  try { if (sim) localStorage.setItem(CHAVE_SIMULADO, JSON.stringify(sim)); else localStorage.removeItem(CHAVE_SIMULADO); }
  catch (e) { avisoSim('Não consegui salvar o simulado neste navegador. Não feche a página.'); }
}
function carregarSim() {
  try { sim = JSON.parse(localStorage.getItem(CHAVE_SIMULADO)); } catch (e) { sim = null; }
}
function historicoLocal() {
  try { return JSON.parse(localStorage.getItem(CHAVE_SIMULADOS_FEITOS)) || []; } catch (e) { return []; }
}

async function carregarHistoricoSim() {
  if (!usuarioLogado) { historicoSim = historicoLocal(); return; }
  try {
    const r = await fetch(`${API_URL}/api/simulados`, { headers: cabecalhoAuth() });
    if (!r.ok) throw new Error();
    historicoSim = (await r.json()).simulados;
  } catch (e) {
    historicoSim = historicoLocal();
  }
}

async function guardarNoHistorico(registro) {
  if (usuarioLogado) {
    try {
      const r = await fetch(`${API_URL}/api/simulados`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() }, body: JSON.stringify(registro)
      });
      if (r.ok) { historicoSim = null; return; }
    } catch (e) {  }
  }
  const lista = historicoLocal();
  lista.unshift({ ...registro, data: Date.now() });
  try { localStorage.setItem(CHAVE_SIMULADOS_FEITOS, JSON.stringify(lista.slice(0, 40))); } catch (e) {}
  historicoSim = null;
}

const restanteSim = () => sim.duracaoMs - sim.gastoMs - (sim.retomadoEm ? Date.now() - sim.retomadoEm : 0);
function formatarTempo(ms) {
  const t = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(t / 3600)}:${String(Math.floor(t / 60) % 60).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
}
const duracaoTexto = min => `${Math.floor(min / 60)}h${min % 60 ? String(min % 60).padStart(2, '0') : ''}`;
const nomeDaProva = s => (s.ano === 'misto' ? 'Simulado misto' : `ENEM ${s.ano}`);
const respondidasSim = () => Object.keys(sim.respostas).length;
const ultimoDoDia = (ano, dia) => (historicoSim || []).find(h => String(h.ano) === String(ano) && h.dia === dia);

function contarLinhas(texto) {
  return texto.split('\n').reduce((t, p) => t + (p.trim() ? Math.ceil(p.length / CARACTERES_POR_LINHA) : 0), 0);
}

async function abrirSimulado() {
  carregarSim();
  if (sim && sim.entregue && sim.resultado) return desenharResultadoSim();
  desenharTelaSim();
  const pedidos = [];
  if (!anosSim) pedidos.push(fetch(`${API_URL}/api/simulado/anos`).then(r => r.json()).then(d => { anosSim = d.anos || []; }).catch(() => { anosSim = []; }));
  if (!historicoSim) pedidos.push(carregarHistoricoSim());
  if (pedidos.length) {
    await Promise.all(pedidos);
    if (!document.getElementById('tela-simulado').classList.contains('escondido') && !(sim && sim.entregue)) desenharTelaSim();
  }
}

function desenharTelaSim() {
  const andamento = sim && !sim.entregue ? `
    <div class="painel em-andamento" style="margin-bottom:22px">
      <div><b>Em andamento: ${escapar(nomeDaProva(sim))} · ${DIAS_SIM[sim.dia].nome}</b>
        <small>${respondidasSim()} de ${sim.questoes.length} respondidas · ${formatarTempo(restanteSim())} restantes${sim.retomadoEm ? '' : ' (pausado)'}</small></div>
      <button class="acao" onclick="continuarSimulado()">Continuar</button>
      <button class="acao discreta" onclick="descartarSimulado()">Descartar</button>
    </div>` : '';
  document.getElementById('conteudo-simulado').innerHTML = andamento +
    (escolhaSim.ano === null ? listaDeEnems() : paginaDoEnem(escolhaSim.ano));
}

function listaDeEnems() {
  const anos = anosSim === null ? null : anosSim.filter(a => a.dia1 || a.dia2);
  const cartao = a => {
    const feito = [1, 2].map(d => ultimoDoDia(a.ano, d));
    const faltam = 180 - a.dia1 - a.dia2;
    const soAnuladas = faltam > 0 && faltam <= anuladasDoAno(a.ano).length;
    return `<button class="cartao-enem" onclick="abrirEnem(${a.ano})">
      <span class="ano-enem">ENEM ${a.ano}</span>
      <span class="tema-enem">Redação: ${escapar(TEMAS_REDACAO[a.ano] || '—')}</span>
      <span class="dias-enem">
        ${[1, 2].map(d => `<span class="${feito[d - 1] ? 'feito' : ''}">${feito[d - 1] ? `✓ Dia ${d} · ${feito[d - 1].acertos}/${feito[d - 1].total}` : `Dia ${d}`}</span>`).join('')}
      </span>
      ${soAnuladas ? `<small>${a.dia1 + a.dia2} questões · ${faltam === 1 ? '1 anulada' : faltam + ' anuladas'} pelo INEP</small>`
        : faltam > 0 ? `<small>${a.dia1 + a.dia2} de 180 questões no banco</small>` : ''}
    </button>`;
  };
  return `
    <div class="cabecalho-secao">
      <h1>Simulado <button class="botao-ajuda" onclick="abrirAjuda('simulado')" aria-label="Como funciona o simulado">?</button></h1>
      <p>Escolha um ENEM e faça a prova inteira: os dois dias, com a redação daquele ano e o tempo oficial.</p>
    </div>
    <div class="lista-enems">
      ${anos === null ? '<div class="vazio">Carregando as provas…</div>' : anos.map(cartao).join('')}
      <button class="cartao-enem misto" onclick="abrirEnem('misto')">
        <span class="ano-enem">Simulado misto</span>
        <span class="tema-enem">Questões sorteadas de vários anos e uma proposta de redação sorteada.</span>
      </button>
    </div>
    ${historicoHtml()}`;
}

function paginaDoEnem(ano) {
  const info = ano === 'misto' ? { dia1: 90, dia2: 90 } : (anosSim || []).find(a => a.ano === ano) || { dia1: 0, dia2: 0 };
  const ocupado = sim && !sim.entregue;
  const feitos = [1, 2].map(d => ultimoDoDia(ano, d));
  const temLingua = ano === 'misto' || Number(ano) >= 2010;
  const diaCartao = dia => {
    const d = DIAS_SIM[dia];
    const f = feitos[dia - 1];
    const emAndamento = ocupado && String(sim.ano) === String(ano) && sim.dia === dia;
    const botao = emAndamento
      ? `<button class="acao" onclick="continuarSimulado()">Continuar</button>`
      : `<button class="acao${f ? ' discreta' : ''}" onclick="comecarSimulado(${dia}, this)" ${ocupado || !info['dia' + dia] ? 'disabled' : ''}>${f ? 'Refazer' : 'Começar'} ${d.nome}</button>`;
    return `<div class="dia-sim">
      <b>${d.nome}</b>
      <span>${d.sobre}<br>${ano === 'misto' ? '90 questões' : textoQuestoesDoDia(ano, dia, info['dia' + dia])}${dia === 1 && temLingua ? ' · 5 de língua estrangeira' : ''}</span>
      <span class="tempo"><svg class="ic" aria-hidden="true"><use href="#i-relogio"></use></svg> ${duracaoTexto(d.minutos)}</span>
      ${f ? `<span class="ultimo">Último resultado: <b>${f.acertos}/${f.total}</b> · ${f.areas.map(a => `${escapar(nomeDaArea(a.area))} ${a.nota ? 'TRI ' + a.nota : a.acertos + '/' + a.total}`).join(' · ')}</span>` : ''}
      ${botao}
    </div>`;
  };
  const tema = ano === 'misto' ? null : TEMAS_REDACAO[ano];
  const completo = feitos[0] && feitos[1] && ano !== 'misto';
  return `
    <button class="voltar-sim" onclick="abrirEnem(null)">← Todos os ENEMs</button>
    <div class="cabecalho-secao">
      <h1>${ano === 'misto' ? 'Simulado misto' : `ENEM ${ano}`}</h1>
      <p>${tema ? `Tema da redação: <b>${escapar(tema)}</b>` : 'Questões sorteadas de vários anos e uma proposta de redação sorteada.'}</p>
    </div>
    ${completo ? resultadoDoEnem(feitos) : ''}
    <div class="dias-sim">${diaCartao(1)}${diaCartao(2)}</div>
    ${ano === 'misto' ? '' : avisoAnuladas(ano)}
    ${temLingua ? `<div class="opcoes-sim" style="grid-template-columns:1fr">
      <div>
        <label>Língua estrangeira (dia 1)</label>
        <div class="chaves" style="max-width:360px">
          ${['ingles', 'espanhol'].map(l => `<button aria-pressed="${escolhaSim.lingua === l}" onclick="escolhaSim.lingua = '${l}'; desenharTelaSim()">${l === 'ingles' ? 'Inglês' : 'Espanhol'}</button>`).join('')}
        </div>
      </div>
    </div>` : '<p class="pista">O ENEM 2009 não tinha língua estrangeira: ela só entrou na prova em 2010.</p>'}
    <p class="aviso-sim">O tempo é o oficial: 5h30 no dia 1 (já com a redação) e 5h no dia 2. Dá para pausar se precisar de um intervalo.
      O gabarito e a nota TRI aparecem quando você entregar. ${usuarioLogado ? 'O resultado fica salvo na sua conta.' : 'Sem conta, o resultado fica só neste navegador.'}</p>`;
}

function resultadoDoEnem(feitos) {
  const areas = feitos.flatMap(f => f.areas);
  const notas = areas.map(a => a.nota).filter(Boolean);
  const media = notas.length === 4 ? Math.round(notas.reduce((t, n) => t + n, 0) / 4) : null;
  return `<div class="painel boletim">
    <div class="rotulo-modal" style="margin-top:0">Seu ENEM completo</div>
    <div class="boletim-notas">${areas.map(a => `<div><small>${escapar(nomeDaArea(a.area))}</small><b>${a.nota || '—'}</b><small>${a.acertos}/${a.total}</small></div>`).join('')}
      <div class="media"><small>Média das 4 áreas</small><b>${media || '—'}</b><small>${feitos[0].acertos + feitos[1].acertos}/180 acertos</small></div>
    </div>
    <p class="aviso-sim" style="margin:10px 0 0">A nota da redação não entra na média: ela precisa de correção humana.</p>
  </div>`;
}

function historicoHtml() {
  const lista = historicoSim || [];
  if (!lista.length) return '';
  return `<div class="rotulo-galeria" style="margin-top:34px">Seus simulados${usuarioLogado ? '' : ' (neste navegador)'}</div>
    <div class="historico-sim">${lista.slice(0, 20).map(f => `
      <div class="linha-hist">
        <span><b>${escapar(nomeDaProva(f))} · ${DIAS_SIM[f.dia].nome}</b><br>
          <small>${new Date(f.data).toLocaleDateString('pt-BR')} · ${f.areas.map(a => `${escapar(nomeDaArea(a.area))}: ${a.acertos}/${a.total}${a.nota ? ` (TRI ${a.nota})` : ''}`).join(' · ')}${f.redacao ? ' · com redação' : ''}</small></span>
        <b class="total">${f.acertos}/${f.total}</b>
      </div>`).join('')}</div>`;
}

function abrirEnem(ano) {
  escolhaSim.ano = ano;
  desenharTelaSim();
  window.scrollTo(0, 0);
}

async function comecarSimulado(dia, botao) {
  const ano = escolhaSim.ano;
  if (botao) { botao.disabled = true; botao.textContent = 'Montando a prova…'; }
  try {
    const r = await fetch(`${API_URL}/api/simulado?dia=${dia}&ano=${ano}&lingua=${escolhaSim.lingua}`);
    const dados = await r.json();
    if (!r.ok) throw { daApi: dados.error };
    const anosComTema = Object.keys(TEMAS_REDACAO);
    const anoDoTema = ano === 'misto' ? anosComTema[Math.floor(Math.random() * anosComTema.length)] : ano;
    sim = {
      dia, ano, lingua: escolhaSim.lingua, questoes: dados.questoes,
      respostas: {}, marcadas: [], atual: 0, avisos: [], vendoRedacao: false,
      redacao: dia === 1 && TEMAS_REDACAO[anoDoTema] ? { ano: Number(anoDoTema), tema: TEMAS_REDACAO[anoDoTema], texto: '' } : null,
      duracaoMs: DIAS_SIM[dia].minutos * 60000, gastoMs: 0, retomadoEm: Date.now(), entregue: false
    };
    salvarSim();
    continuarSimulado();
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
    desenharTelaSim();
  }
}

async function descartarSimulado() {
  if (!await confirmar('Descartar este simulado? As respostas e a redação dele se perdem.', { sim: 'Descartar', perigo: true })) return;
  sim = null;
  salvarSim();
  desenharTelaSim();
}

function continuarSimulado() {
  irPara('prova');
  if (!sim.entregue && !sim.retomadoEm) mostrarPausa();
  desenharProva();
  if (!sim.entregue) iniciarRelogioProva();
}

function iniciarRelogioProva() {
  pararRelogioProva();
  atualizarRelogioProva();
  relogioProva = setInterval(atualizarRelogioProva, 1000);
}
function pararRelogioProva() { if (relogioProva) clearInterval(relogioProva); relogioProva = null; }

function atualizarRelogioProva() {
  if (!sim || sim.entregue) return;
  const resta = restanteSim();
  const relogio = document.getElementById('relogio-prova');
  relogio.textContent = formatarTempo(resta);
  relogio.classList.toggle('pouco', resta < 15 * 60000);
  const pausa = document.getElementById('relogio-pausa');
  if (pausa) pausa.textContent = formatarTempo(resta);
  for (const min of AVISOS_SIM) {
    if (sim.retomadoEm && resta <= min * 60000 && resta > (min - 1) * 60000 && !sim.avisos.includes(min)) {
      sim.avisos.push(min);
      salvarSim();
      avisoSim(min === 60 ? 'Falta 1 hora para acabar a prova.' : `Faltam ${min} minutos para acabar a prova.`);
    }
  }
  if (resta <= 0) entregarSimulado(true);
}

function avisoSim(texto) {
  document.querySelector('.toast-sim')?.remove();
  const t = document.createElement('div');
  t.className = 'toast-sim';
  t.setAttribute('role', 'status');
  t.textContent = texto;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 6000);
}

function desenharProva() {
  if (sim.vendoRedacao && sim.redacao) return desenharRedacao();
  const q = sim.questoes[sim.atual];
  const total = sim.questoes.length;
  const area = AREA_DA_DISCIPLINA[q.disciplina];
  const alternativas = typeof q.alternativas === 'string' ? JSON.parse(q.alternativas) : (q.alternativas || []);
  const minha = sim.respostas[sim.atual];
  const marcada = sim.marcadas.includes(sim.atual);
  const corrigindo = sim.entregue;

  desenharBarraProva();
  document.getElementById('painel-prova').innerHTML = `
    <div class="cabeca-prova">
      <b>Questão ${sim.atual + 1} <small>de ${total}</small></b>
      <small>${escapar(nomeDaArea(area))}${q.lingua ? ` · ${q.lingua === 'ingles' ? 'Inglês' : 'Espanhol'}` : ''} · ENEM ${escapar(q.ano)}</small>
    </div>
    ${corrigindo ? '' : barraGrifo(q.id)}
    <div class="enunciado" data-q="${q.id}">${enunciadoComGrifos(q)}</div>
    <div id="lista-alts">${alternativas.map((t, i) => {
      let classe = '';
      if (corrigindo) classe = i === q.correta ? ' gabarito' : (i === minha ? ' errou' : '');
      else if (i === minha) classe = ' escolhida';
      else classe = classeRiscada(q.id, i);
      return `<button class="alt${classe}" data-q="${q.id}" data-i="${i}" ${corrigindo ? 'disabled' : ''} onclick="escolherSim(${i})" aria-pressed="${i === minha}">
        <span class="letra">${LETRAS[i] || i + 1}</span><span>${formatarEnunciado(t)}</span></button>`;
    }).join('')}</div>
    ${corrigindo ? `<div class="nota-gabarito" style="margin-top:6px"><strong>Gabarito: ${LETRAS[q.correta]}</strong> ·
      ${minha === undefined ? 'você deixou em branco' : minha === q.correta ? 'você acertou' : `você marcou ${LETRAS[minha]}`}
      <div style="margin-top:10px">${botaoDiscussao(q.id)}</div></div>` : ''}
    <div class="rodape-prova">
      <button class="acao discreta" onclick="irParaQuestaoSim(${sim.atual - 1})" ${sim.atual === 0 ? 'disabled' : ''}>← Anterior</button>
      ${corrigindo ? '<span class="marcar"></span>' : `<button class="acao discreta marcar" aria-pressed="${marcada}" onclick="marcarSim()">${marcada ? '⚑ Marcada para revisar' : '⚐ Marcar para revisar'}</button>`}
      <button class="acao" onclick="${sim.atual === total - 1 ? 'abrirGrade()' : `irParaQuestaoSim(${sim.atual + 1})`}">${sim.atual === total - 1 ? 'Ver todas' : 'Próxima →'}</button>
    </div>
    <p class="dica-teclado">Atalhos: <kbd>A</kbd>–<kbd>E</kbd> marcam · <kbd>←</kbd> <kbd>→</kbd> mudam de questão</p>`;
}

function desenharBarraProva() {
  const corrigindo = sim.entregue;
  document.getElementById('qual-prova').textContent = `${nomeDaProva(sim)} · ${DIAS_SIM[sim.dia].nome}`;
  document.getElementById('contagem-prova').textContent = corrigindo
    ? `${sim.resultado.acertos}/${sim.questoes.length} acertos` : `${respondidasSim()}/${sim.questoes.length}`;
  document.getElementById('botao-pausar').classList.toggle('escondido', corrigindo);
  const red = document.getElementById('botao-redacao');
  red.classList.toggle('escondido', !sim.redacao);
  red.setAttribute('aria-pressed', Boolean(sim.vendoRedacao));
  red.onclick = () => { sim.vendoRedacao = !sim.vendoRedacao; salvarSim(); desenharProva(); window.scrollTo(0, 0); };
  const entregar = document.getElementById('botao-entregar');
  entregar.textContent = corrigindo ? 'Voltar ao resultado' : 'Entregar';
  entregar.onclick = corrigindo ? () => irPara('simulado') : () => entregarSimulado();
  if (corrigindo) document.getElementById('relogio-prova').textContent = 'Correção';
}

let textosMotivadores = {};
addEventListener('load', () => setTimeout(() => fetch('textos-motivadores.json').then(r => r.json()).then(d => { textosMotivadores = d; }).catch(() => {}), 5000));

const anoDoTema = tema => Object.keys(TEMAS_REDACAO).find(a => TEMAS_REDACAO[a] === tema) || null;

function htmlTextosMotivadores(ano) {
  const textos = (textosMotivadores[ano] && textosMotivadores[ano].textos) || [];
  if (!textos.length) {
    return `<p class="pista">Os textos motivadores estão no caderno oficial, no
      <a href="${PROVAS_DO_INEP}" target="_blank" rel="noopener">site do INEP (provas e gabaritos${ano ? ` de ${ano}` : ''})</a>.</p>`;
  }
  return `<div class="textos-motivadores">${textos.map((t, i) => `<figure>
      <figcaption>Texto ${['I', 'II', 'III', 'IV', 'V', 'VI'][i] || i + 1}</figcaption>
      ${t.imagem ? `<img src="${escapar(t.imagem)}" alt="${escapar(t.descricao || '')}" loading="lazy">` : ''}
      ${t.texto ? `<p>${escapar(t.texto)}</p>` : ''}
      ${t.fonte ? `<small>${escapar(t.fonte)}</small>` : ''}
    </figure>`).join('')}</div>`;
}

const PROPOSTA_ENEM = tema => `A partir da leitura dos textos motivadores e com base nos conhecimentos construídos ao longo de sua
  formação, redija texto dissertativo-argumentativo em modalidade escrita formal da língua portuguesa sobre o tema
  <b>“${escapar(tema)}”</b>, apresentando proposta de intervenção que respeite os direitos humanos. Selecione,
  organize e relacione, de forma coerente e coesa, argumentos e fatos para defesa de seu ponto de vista.`;

function htmlPropostaDoTema(tema, aberta) {
  const ano = anoDoTema(tema);
  if (!ano) return '';
  return `<details class="proposta-dobravel"${aberta ? ' open' : ''}><summary>Proposta e textos motivadores do ENEM ${ano}</summary>
    <div class="proposta"><p>${PROPOSTA_ENEM(tema)}</p>${htmlTextosMotivadores(ano)}</div></details>`;
}

function desenharRedacao() {
  desenharBarraProva();
  const r = sim.redacao;
  const corrigindo = sim.entregue;
  document.getElementById('painel-prova').innerHTML = `
    <div class="cabeca-prova"><b>Redação</b><small>ENEM ${r.ano} · texto dissertativo-argumentativo</small></div>
    <div class="proposta">
      <p>${PROPOSTA_ENEM(r.tema)}</p>
      ${htmlTextosMotivadores(r.ano)}
      <p class="pista">A redação tem de ${LINHAS_REDACAO.minimo} a ${LINHAS_REDACAO.maximo} linhas e deve ter um título só se você quiser.</p>
    </div>
    <textarea class="folha-redacao" id="folha-redacao" maxlength="6000" ${corrigindo ? 'readonly' : ''}
      placeholder="Escreva sua redação aqui…" oninput="escreverRedacao(this.value)">${escapar(r.texto)}</textarea>
    <div class="contador" id="linhas-redacao"></div>
    <div class="rodape-prova">
      <button class="acao discreta" onclick="sim.vendoRedacao = false; salvarSim(); desenharProva()">← Voltar às questões</button>
    </div>`;
  atualizarLinhas();
}

let salvarRedacaoDepois = null;
function escreverRedacao(texto) {
  sim.redacao.texto = texto;
  atualizarLinhas();
  clearTimeout(salvarRedacaoDepois);
  salvarRedacaoDepois = setTimeout(salvarSim, 500);
}

function atualizarLinhas() {
  const alvo = document.getElementById('linhas-redacao');
  if (!alvo) return;
  const n = contarLinhas(sim.redacao.texto);
  const { minimo, maximo } = LINHAS_REDACAO;
  alvo.textContent = `${n} de ${maximo} linhas (aprox.)${n > maximo ? ' · passou do limite' : n > 0 && n < minimo ? ` · mínimo de ${minimo}` : ''}`;
  alvo.style.color = n > maximo || (n > 0 && n < minimo) ? 'var(--errado)' : '';
}

function escolherSim(i) {
  if (!sim || sim.entregue) return;
  if (sim.respostas[sim.atual] === i) delete sim.respostas[sim.atual];
  else sim.respostas[sim.atual] = i;
  salvarSim();
  desenharProva();
}

function marcarSim() {
  const i = sim.marcadas.indexOf(sim.atual);
  if (i >= 0) sim.marcadas.splice(i, 1); else sim.marcadas.push(sim.atual);
  salvarSim();
  desenharProva();
}

function irParaQuestaoSim(i) {
  if (i < 0 || i >= sim.questoes.length) return;
  sim.atual = i;
  sim.vendoRedacao = false;
  salvarSim();
  fecharModal('modal-grade');
  desenharProva();
  window.scrollTo(0, 0);
}

function abrirRedacaoSim() {
  sim.vendoRedacao = true;
  salvarSim();
  fecharModal('modal-grade');
  desenharProva();
  window.scrollTo(0, 0);
}

function abrirGrade() {
  const dia = DIAS_SIM[sim.dia];
  const blocos = dia.areas.map(area => {
    const indices = sim.questoes.map((q, i) => (AREA_DA_DISCIPLINA[q.disciplina] === area ? i : -1)).filter(i => i >= 0);
    return `<div class="rotulo-modal">${escapar(nomeDaArea(area))}</div>
      <div class="grade-questoes">${indices.map(i => {
        const q = sim.questoes[i];
        let classe = '';
        if (sim.entregue) classe = sim.respostas[i] === q.correta ? 'certo' : 'errado';
        else if (sim.respostas[i] !== undefined) classe = 'feita';
        if (!sim.entregue && sim.marcadas.includes(i)) classe += ' marcada';
        if (i === sim.atual && !sim.vendoRedacao) classe += ' atual';
        return `<button class="${classe}" onclick="irParaQuestaoSim(${i})" aria-label="Questão ${i + 1}">${i + 1}</button>`;
      }).join('')}</div>`;
  }).join('');
  const redacao = sim.redacao ? `<div class="rotulo-modal">Redação</div>
    <button class="acao ${sim.redacao.texto.trim() ? '' : 'discreta'}" style="width:100%;margin:0 0 6px" onclick="abrirRedacaoSim()">
      ${sim.redacao.texto.trim() ? `✓ Redação · ${contarLinhas(sim.redacao.texto)} linhas` : 'Redação (ainda em branco)'}</button>` : '';
  const legenda = sim.entregue
    ? '<i style="background:rgba(34,197,94,.18);border-color:var(--certo)"></i>acertou <i style="background:rgba(239,68,68,.16);border-color:var(--errado)"></i>errou ou deixou em branco'
    : `<span><i style="background:var(--marca-suave);border-color:var(--marca)"></i>respondida</span>
       <span><i style="background:var(--aviso);border-color:var(--aviso);border-radius:50%"></i>marcada para revisar</span>
       <span><i></i>sem resposta</span>`;
  const anuladas = anuladasDoDia(sim.ano, sim.dia);
  const nota = anuladas.length ? `<p class="aviso-anuladas" style="margin:12px 0 0">ℹ️ Este dia tem ${sim.questoes.length} questões porque o INEP anulou
    ${anuladas.length === 1 ? 'a questão' : 'as questões'} ${anuladas.join(', ').replace(/, (\d+)$/, ' e $1')} do ENEM ${escapar(String(sim.ano))}. Não falta nada.</p>` : '';
  document.getElementById('conteudo-grade').innerHTML = redacao + blocos + `<div class="legenda-grade">${legenda}</div>` + nota;
  abrirModal('modal-grade');
}

function pausarSimulado() {
  if (!sim || sim.entregue || !sim.retomadoEm) return;
  sim.gastoMs += Date.now() - sim.retomadoEm;
  sim.retomadoEm = null;
  salvarSim();
  mostrarPausa();
}
function mostrarPausa() {
  document.querySelector('.pausa-sim')?.remove();
  const tela = document.createElement('div');
  tela.className = 'pausa-sim';
  tela.innerHTML = `<b style="font-size:1.2rem">Simulado pausado</b>
    <span class="relogio-prova" id="relogio-pausa">${formatarTempo(restanteSim())}</span>
    <p>O tempo está parado e as questões ficam escondidas. Quando voltar, o cronômetro continua de onde parou.</p>
    <button class="acao" style="padding:13px 28px;margin:0" onclick="retomarSimulado()">Continuar prova</button>
    <button class="acao discreta pequena" style="margin:0" onclick="document.querySelector('.pausa-sim').remove(); irPara('simulado')">Sair e continuar depois</button>`;
  document.body.appendChild(tela);
}
function retomarSimulado() {
  sim.retomadoEm = Date.now();
  salvarSim();
  document.querySelector('.pausa-sim')?.remove();
  iniciarRelogioProva();
}

async function entregarSimulado(acabouOTempo) {
  if (!sim || sim.entregue) return;
  const brancas = sim.questoes.length - respondidasSim();
  const semRedacao = sim.redacao && !sim.redacao.texto.trim();
  const avisos = [];
  if (brancas) avisos.push(`${brancas} ${brancas === 1 ? 'questão está' : 'questões estão'} sem resposta e ${brancas === 1 ? 'conta' : 'contam'} como erro`);
  if (semRedacao) avisos.push('a redação está em branco');
  if (!acabouOTempo && !await confirmar(avisos.length
    ? `Entregar a prova? Atenção: ${avisos.join(' e ')}.`
    : 'Entregar a prova? Depois não dá para mudar as respostas.', { sim: 'Entregar' })) return;
  if (sim.entregue) return;

  pararRelogioProva();
  clearTimeout(salvarRedacaoDepois);
  if (sim.retomadoEm) { sim.gastoMs += Date.now() - sim.retomadoEm; sim.retomadoEm = null; }
  sim.gastoMs = Math.min(sim.gastoMs, sim.duracaoMs);
  sim.entregue = true;
  sim.vendoRedacao = false;
  document.querySelector('.pausa-sim')?.remove();

  const porArea = {};
  sim.questoes.forEach((q, i) => {
    const area = AREA_DA_DISCIPLINA[q.disciplina];
    porArea[area] = porArea[area] || { area, acertos: 0, total: 0, brancas: 0, nota: null };
    porArea[area].total++;
    if (sim.respostas[i] === undefined) porArea[area].brancas++;
    else if (sim.respostas[i] === q.correta) porArea[area].acertos++;
  });
  sim.resultado = { acertos: Object.values(porArea).reduce((t, a) => t + a.acertos, 0), areas: DIAS_SIM[sim.dia].areas.map(a => porArea[a]).filter(Boolean) };
  salvarSim();
  if (acabouOTempo) avisoSim('O tempo acabou e a prova foi entregue.');

  try {
    const r = await fetch(`${API_URL}/api/tri`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...cabecalhoAuth() },
      body: JSON.stringify({ so_estas: true, respostas: sim.questoes.map((q, i) => ({ questao_id: q.id, acertou: sim.respostas[i] === q.correta })) })
    });
    const notas = (await r.json()).notas || {};
    for (const a of sim.resultado.areas) if (notas[a.area] && notas[a.area].nota !== null) a.nota = notas[a.area].nota;
  } catch (e) {  }
  salvarSim();

  const segundos = Math.max(1, Math.round(sim.gastoMs / 1000 / Math.max(1, respondidasSim())));
  sim.questoes.forEach((q, i) => {
    if (sim.respostas[i] === undefined) return;
    const acertou = sim.respostas[i] === q.correta;
    anotarResposta(AREA_DA_DISCIPLINA[q.disciplina], acertou);
    anotarRespostaLocal(q.id, acertou);
    registrarResposta(q.id, acertou, segundos);
  });
  desenharTudo();
  buscarNotasTri();

  await guardarNoHistorico({
    dia: sim.dia, ano: sim.ano, acertos: sim.resultado.acertos, total: sim.questoes.length,
    areas: sim.resultado.areas, tempo_ms: Math.round(sim.gastoMs), redacao: sim.redacao ? sim.redacao.texto : null
  });
  irPara('simulado');
}

function desenharResultadoSim() {
  setTimeout(() => mostrarRumoNoResultado('res-rumo-sim'), 1200);
  const r = sim.resultado;
  const total = sim.questoes.length;
  const red = sim.redacao;
  const pct = (acertos, de) => (de ? Math.round(100 * acertos / de) : 0);
  const notas = r.areas.map(a => a.nota).filter(Boolean);
  const triMedia = notas.length ? Math.round(notas.reduce((t, n) => t + n, 0) / notas.length) : null;
  const brancas = r.areas.reduce((t, a) => t + a.brancas, 0);
  const numero = (valor, rotulo, detalhe = '') => `<div class="numero-res"><b>${valor}</b><span>${rotulo}</span>${detalhe ? `<small>${detalhe}</small>` : ''}</div>`;
  document.getElementById('conteudo-simulado').innerHTML = `
    <div class="resultado-sim">
      <div class="cabecalho-secao">
        <h1>Resultado · ${escapar(nomeDaProva(sim))} · ${DIAS_SIM[sim.dia].nome}</h1>
        <p>Tempo usado: ${formatarTempo(sim.gastoMs)} de ${formatarTempo(sim.duracaoMs)}</p>
      </div>
      <div class="painel">
        <div id="res-rumo-sim"></div>
        <div class="numeros-res">
          ${numero(r.acertos, 'acertos', `de ${total} questões`)}
          ${numero(total - r.acertos, 'erros', brancas ? `${brancas} em branco` : '')}
          ${numero(pct(r.acertos, total) + '%', 'aproveitamento')}
          ${numero(triMedia || '—', 'nota TRI', triMedia ? (notas.length > 1 ? 'média das áreas' : 'estimada') : 'indisponível')}
        </div>
        <div class="areas-res">${r.areas.map(a => `
          <div class="area-res">
            <b>${escapar(nomeDaArea(a.area))}</b>
            <div class="linha-area-res">
              <span><b>${a.acertos}</b>acertos</span>
              <span><b>${a.total - a.acertos}</b>erros</span>
              <span><b>${pct(a.acertos, a.total)}%</b>aproveitamento</span>
              <span><b>${a.nota || '—'}</b>TRI</span>
            </div>
            ${a.brancas ? `<small>${a.brancas} em branco (contam como erro)</small>` : ''}
          </div>`).join('')}</div>
        ${red ? `<div class="area-res" style="margin-bottom:18px">
            <b>Redação · ${escapar(red.tema)}</b>
            ${red.texto.trim() ? `<small>${contarLinhas(red.texto)} linhas (aprox.). A redação é corrigida por pessoas, nas 5 competências do ENEM.</small>
              ${red.texto.trim().length >= 300 ? `<button class="acao secundaria pequena" style="margin:10px 0 0" onclick="enviarRedacaoDoSimulado()"><svg class="ic" aria-hidden="true"><use href="#i-caneta"></use></svg> Mandar para a comunidade corrigir</button>` : ''}`
              : '<small>Você entregou a redação em branco.</small>'}
          </div>` : ''}
        <div class="botoes-final" style="max-width:none;grid-template-columns:1fr 1fr">
          <button class="acao" onclick="corrigirSimulado()">Ver correção</button>
          <button class="acao discreta" onclick="novoSimulado()">${sim.ano !== 'misto' && sim.dia === 1 ? `Fazer o Dia 2 do ${escapar(nomeDaProva(sim))}` : 'Voltar aos simulados'}</button>
        </div>
      </div>
    </div>`;
}

async function corrigirSimulado() {
  await buscarContagemDiscussao(sim.questoes.map(q => q.id));
  sim.atual = 0;
  sim.vendoRedacao = false;
  irPara('prova');
  desenharProva();
}

function novoSimulado() {
  escolhaSim.ano = sim.ano;
  sim = null;
  salvarSim();
  abrirSimulado();
}

document.addEventListener('keydown', e => {
  if (document.getElementById('tela-prova').classList.contains('escondido') || !sim) return;
  if (document.querySelector('.pausa-sim') || sim.vendoRedacao || !document.getElementById('modal-grade').classList.contains('escondido')) return;
  if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input, textarea, select, [contenteditable]')) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); irParaQuestaoSim(sim.atual + 1); return; }
  if (e.key === 'ArrowLeft') { e.preventDefault(); irParaQuestaoSim(sim.atual - 1); return; }
  const i = LETRAS.indexOf(e.key.toUpperCase());
  const q = sim.questoes[sim.atual];
  const quantas = (typeof q.alternativas === 'string' ? JSON.parse(q.alternativas) : q.alternativas || []).length;
  if (i >= 0 && i < quantas && !sim.entregue) { e.preventDefault(); escolherSim(i); }
});
