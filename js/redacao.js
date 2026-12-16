const COMPETENCIAS = [
  { nome: 'Norma culta', resumo: 'Escrita formal: gramática, ortografia, acentuação, pontuação e escolha de palavras.',
    niveis: ['Desconhece a escrita formal.', 'Desvios graves e variados, o tempo todo.', 'Muitos desvios: domínio insuficiente.', 'Alguns desvios: domínio mediano.', 'Poucos desvios: bom domínio.', 'Desvios só como exceção, sem repetir: excelente.'] },
  { nome: 'Tema e repertório', resumo: 'Entende a proposta, desenvolve o tema num texto dissertativo-argumentativo e traz repertório de outras áreas.',
    niveis: ['Fuga ao tema ou não é dissertativo-argumentativo.', 'Tangencia o tema ou mistura outros tipos de texto.', 'Copia os textos motivadores; repertório fraco.', 'Argumentação previsível; repertório pertinente mas pouco usado.', 'Argumentação consistente; repertório pertinente e bem usado.', 'Argumentação consistente e repertório produtivo; excelente domínio do tipo de texto.'] },
  { nome: 'Argumentação', resumo: 'Seleciona, organiza e relaciona argumentos em defesa de um ponto de vista (o projeto de texto).',
    niveis: ['Sem relação com o tema e sem ponto de vista.', 'Pouco relacionado ao tema ou incoerente.', 'Desorganizado ou contraditório, preso aos textos motivadores.', 'Relacionado ao tema, mas pouco organizado.', 'Organizado, com indícios de autoria.', 'Consistente e organizado, com autoria clara.'] },
  { nome: 'Coesão', resumo: 'Liga frases e parágrafos com conectivos e retomadas bem usados.',
    niveis: ['Não articula as partes do texto.', 'Articulação precária.', 'Articulação insuficiente, com muitas inadequações.', 'Articulação mediana, com algumas inadequações.', 'Boa articulação, poucas inadequações e conectivos variados.', 'Articulação excelente, com recursos coesivos variados.'] },
  { nome: 'Proposta de intervenção', resumo: 'Solução que respeita os direitos humanos, com agente, ação, modo, finalidade e detalhamento.',
    niveis: ['Sem proposta, fora do tema ou desrespeita os direitos humanos.', 'Proposta vaga ou precária (1 elemento).', 'Proposta insuficiente (2 elementos).', 'Proposta mediana (3 elementos).', 'Proposta bem elaborada (4 elementos).', 'Proposta muito bem elaborada e detalhada (os 5 elementos).'] }
];
const NIVEIS_REDACAO = [0, 40, 80, 120, 160, 200];
const MOTIVOS_ANULAR = {
  fuga_ao_tema: 'Fuga total ao tema', nao_dissertativo: 'Não é dissertativo-argumentativo', ate_7_linhas: 'Até 7 linhas',
  copia: 'Cópia dos textos motivadores ou de outro texto', improprios: 'Ofensas, desenhos ou partes sem relação com o texto'
};
const SITUACAO_REDACAO = {
  aguardando: ['<svg class="ic" aria-hidden="true"><use href="#i-ampulheta"></use></svg> Na fila', 'Esperando 2 correções da comunidade.'],
  parcial: ['<svg class="ic" aria-hidden="true"><use href="#i-relogio"></use></svg> 1 de 2 correções', 'Esta é uma prévia: a nota final sai com a segunda correção.'],
  discrepante: ['<svg class="ic" aria-hidden="true"><use href="#i-balanca"></use></svg> Indo para a 3ª correção', 'As duas correções ficaram muito diferentes. Como no ENEM, uma terceira pessoa corrige e a nota final é a média dela com a mais próxima.'],
  corrigida: ['<svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg> Corrigida', 'Nota final: média das correções, como no ENEM.']
};
let telaRedacoes = { modo: 'menu' };
let correcaoAtual = null;

const alvoRedacao = () => document.getElementById('conteudo-redacao');
const redacaoNaTela = () => !document.getElementById('tela-redacao').classList.contains('escondido');
function abrirRedacoes(modo = 'menu', extra = {}) { telaRedacoes = { modo, ...extra }; irPara('redacao'); }
function abrirRedacao(id) { abrirRedacoes('ver', { id }); }

function desenharRedacoes() {
  const modo = telaRedacoes.modo;
  if (modo === 'menu') return desenharMenuRedacao();
  if (modo === 'temas') return desenharTemasRedacao();
  if (modo === 'treinar') return desenharTemasParaTreinar();
  if (!usuarioLogado) { alvoRedacao().innerHTML = voltarRedacoes() + htmlConvite('Crie sua conta para mandar sua redação para correção e ganhar XP corrigindo as dos outros.'); return; }
  if (modo === 'escrever') return desenharEscreverRedacao();
  if (modo === 'ver') return desenharRedacaoCorrigida(telaRedacoes.id);
  if (modo === 'formas') return desenharFormasDeCorrecao();
  if (modo === 'corrigir') return desenharCorrecao();
  if (modo === 'professor') return desenharFilaDoProfessor();
  return desenharEstatisticasRedacao();
}

const voltarRedacoes = () => `<button class="link-bloco" onclick="abrirRedacoes()">← Redação</button>`;

const ICONES_REDACAO = {
  temas: '<path d="M14.5 4.5l5 5L9 20H4v-5z"/><path d="M12.5 6.5l5 5"/>',
  correcao: '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.2 2.4 2.4 4.8-5"/>',
  estatisticas: '<path d="M4 19.5h16"/><path d="M5.5 15.5l4-4.5 3.5 3 5.5-6.5"/><path d="M15 7.5h3.5V11"/>',
  minhas: '<path d="M6.5 3.5h7l4 4v13h-11z"/><path d="M13.5 3.5v4h4"/><path d="M9 12.5h6M9 16h4"/>',
  comunidade: '<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19c.8-3 2.9-4.7 5.5-4.7s4.7 1.7 5.5 4.7"/><circle cx="16.5" cy="9.5" r="2.4"/><path d="M15.5 14.6c2.3-.2 4.1 1.3 4.8 4.4"/>',
  professores: '<path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4.2c1.4 1.3 3.3 2 5.5 2s4.1-.7 5.5-2v-4.2"/><path d="M21.5 9.5v5"/>',
  ia: '<path d="M12 3.5l1.8 4.7 4.7 1.8-4.7 1.8L12 16.5l-1.8-4.7L5.5 10l4.7-1.8z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>'
};
const iconeRedacao = nome => `<span class="icone-redacao">${icone(ICONES_REDACAO[nome])}</span>`;

function desenharMenuRedacao() {
  const quadrado = (modo, icone, nome, sobre) => `<button class="quadrado-redacao" onclick="abrirRedacoes('${modo}')">
      ${iconeRedacao(icone)}<b>${nome}</b><small>${sobre}</small></button>`;
  alvoRedacao().innerHTML = `<div class="menu-redacao">
      ${quadrado('temas', 'temas', 'Anos anteriores', 'Escreva sobre os temas do ENEM')}
      ${quadrado('formas', 'correcao', 'Correção', 'Comunidade, professores ou IA')}
      ${quadrado('treinar', 'estatisticas', 'Estatísticas', 'O que tem mais chance de cair, pela matemática')}
      ${quadrado('estatisticas', 'minhas', 'Minhas redações', 'Suas notas e correções')}
    </div>`;
}

function desenharTemasRedacao() {
  const anos = Object.keys(TEMAS_REDACAO).sort((a, b) => b - a);
  alvoRedacao().innerHTML = `${voltarRedacoes()}
    <section class="opcao-redacao" style="margin-top:12px">
      <h2>${iconeRedacao('temas')} Temas do ENEM</h2>
      <p>Escolha um ano e escreva. A nota vai de 0 a 1000, como no ENEM: é a soma das 5 competências (a redação não usa TRI).</p>
      <div class="lista-temas">${anos.map(a => `<button class="tema-ano" onclick="escreverTemaDoAno('${a}')">
        <span class="ano">${a}</span><span>${escapar(TEMAS_REDACAO[a])}</span></button>`).join('')}</div>
    </section>`;
}

async function desenharTemasParaTreinar() {
  const alvo = alvoRedacao();
  alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">Carregando…</div>`;
  let d;
  try { d = await api('/api/redacoes/estatisticas'); } catch (e) { alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return; }
  if (!redacaoNaTela() || telaRedacoes.modo !== 'treinar') return;
  const maior = d.ranking[0].chance;
  const nasNoticias = d.noticias ? Object.fromEntries(d.noticias.eixos.map(n => [n.eixo, n])) : {};
  alvo.innerHTML = `${voltarRedacoes()}
    <section class="opcao-redacao" style="margin-top:12px">
      <h2>${iconeRedacao('estatisticas')} O que treinar para o ENEM ${d.alvo}</h2>
      <p>Classificamos os ${d.ate - d.desde + 1} temas do ENEM (${d.desde} a ${d.ate}) em 8 eixos e calculamos a chance de cada eixo cair.
        Não dá para adivinhar o tema: serve para escolher o que treinar primeiro.</p>
      <div class="ranking-eixos">${d.ranking.map((r, i) => `<div class="eixo">
          <div class="topo-eixo"><b>${i + 1}. ${escapar(r.nome)}</b><span>${r.chance}%</span></div>
          <i><em style="width:${Math.round(r.chance / maior * 100)}%"></em></i>
          <small>Caiu ${plural(r.vezes, 'vez', 'vezes')} · última em ${r.ultima}</small>
          ${i < 3 ? `<small>Para treinar: ${r.assuntos.map(escapar).join(' · ')}</small>` : ''}
          ${nasNoticias[r.eixo] && nasNoticias[r.eixo].exemplo ? `<small>Nas notícias: ${nasNoticias[r.eixo].parte}% · <a href="${escapar(nasNoticias[r.eixo].exemplo.link)}" target="_blank" rel="noopener">${escapar(nasNoticias[r.eixo].exemplo.titulo)}</a></small>` : ''}
        </div>`).join('')}</div>
      <p class="aviso-redacao"><b>Dá para confiar?</b> Testamos a conta nos últimos ${d.teste.total} anos, usando só os temas anteriores a cada um:
        o eixo que caiu ficou entre os 3 primeiros em <b>${d.teste.top3} de ${d.teste.total}</b> (chutando, seriam uns ${d.teste.ao_acaso}).
        Ou seja: ajuda um pouco, mas o ENEM surpreende. Treine vários eixos.</p>
      <details class="resolucao" style="margin-top:12px"><summary>Ver todos os temas e eixos</summary>
        <div class="lista-historico">${d.historico.map(h => `<div><b>${h.ano}</b><span>${escapar(h.tema)}<small>${escapar(h.eixo)}</small></span></div>`).join('')}</div>
      </details>
      ${d.noticias ? `<p class="pista" style="margin-top:10px">"Nas notícias" é a parte de cada eixo em ${d.noticias.total} notícias da Agência Brasil
        (a agência do governo federal) nos últimos ${d.noticias.dias} dias, lidas sozinhas pelo site. É um sinal a mais e não entra na conta das chances.</p>` : ''}
      <p class="pista" style="margin-top:10px">Como é a conta: ${escapar(d.teste.como)}. Os assuntos "para treinar" são sugestões da equipe, não estatística.</p>
    </section>`;
}

async function desenharFormasDeCorrecao() {
  const alvo = alvoRedacao();
  alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">Carregando…</div>`;
  let d;
  try { d = await api('/api/redacoes/painel'); } catch (e) { alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return; }
  if (!redacaoNaTela() || telaRedacoes.modo !== 'formas') return;
  alvo.innerHTML = `${voltarRedacoes()}
    <div class="formas-correcao">
      <section class="opcao-redacao">
        <h2>${iconeRedacao('comunidade')} Pela comunidade</h2>
        <p>Duas pessoas corrigem a sua redação nas 5 competências, sem saber quem escreveu. Cada correção que você faz libera mais um envio seu (+15 XP).</p>
        ${d.pode_enviar ? '' : `<p class="aviso-redacao">${escapar(d.motivo)}</p>`}
        <div class="botoes-forma">
          <button class="acao" onclick="abrirRedacoes('temas')">Mandar uma redação</button>
          ${d.na_fila ? `<button class="acao secundaria" onclick="comecarCorrecao()">Corrigir as dos outros (${d.na_fila})</button>`
            : '<small class="pista" style="margin:0">Nenhuma redação esperando correção agora.</small>'}
        </div>
      </section>
      <section class="opcao-redacao">
        <h2>${iconeRedacao('professores')} Por professores ${usuarioLogado.professor ? '' : '<span class="selo-breve">Em breve</span>'}</h2>
        <p>${usuarioLogado.professor ? 'Você é professor: veja as redações dos alunos da sua escola. A sua correção fecha a nota e leva o selo de professor.'
          : 'Professores parceiros corrigindo com comentários.'}</p>
        ${usuarioLogado.professor ? `<div class="botoes-forma"><button class="acao" onclick="abrirRedacoes('professor')">Fila da minha escola</button></div>` : ''}
      </section>
      <section class="opcao-redacao">
        <h2>${iconeRedacao('ia')} Por IA ${iaRedacaoLigada ? '' : '<span class="selo-breve">Em breve</span>'}</h2>
        <p>${iaRedacaoLigada ? 'Automática: toda redação que você manda recebe uma correção da IA nas 5 competências em cerca de 1 minuto (até 3 por dia). É uma estimativa para treinar, não a nota oficial.'
          : 'Uma primeira leitura na hora, com dicas por competência.'}</p>
        ${iaRedacaoLigada ? `<div class="botoes-forma"><button class="acao" onclick="abrirRedacoes('temas')">Escrever e corrigir com IA</button></div>` : ''}
      </section>
    </div>`;
}

async function desenharEstatisticasRedacao() {
  const alvo = alvoRedacao();
  alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">Carregando…</div>`;
  let d;
  try { d = await api('/api/redacoes/painel'); } catch (e) { alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return; }
  if (!redacaoNaTela() || telaRedacoes.modo !== 'estatisticas') return;
  const notas = d.minhas.filter(r => r.situacao === 'corrigida' && r.nota !== null).map(r => r.nota);
  const numero = (valor, nome) => `<div class="numero-redacao"><b>${valor}</b><small>${nome}</small></div>`;
  alvo.innerHTML = `${voltarRedacoes()}
    <h2 class="titulo-redacao">${iconeRedacao('minhas')} Minhas redações</h2>
    <div class="numeros-redacao">
      ${numero(d.minhas.length, d.minhas.length === 1 ? 'redação enviada' : 'redações enviadas')}
      ${numero(notas.length ? Math.max(...notas) : '—', 'melhor nota')}
      ${numero(notas.length ? Math.round(notas.reduce((t, n) => t + n, 0) / notas.length) : '—', 'nota média')}
      ${numero(d.correcoes || 0, d.correcoes === 1 ? 'correção feita' : 'correções feitas')}
    </div>
    ${d.uteis ? `<p class="pista" style="margin:0 0 14px">${plural(d.uteis, 'correção sua foi marcada', 'correções suas foram marcadas')} como útil.</p>` : ''}
    <div class="rotulo-galeria">Histórico</div>
    ${d.minhas.length ? `<div class="lista-redacoes">${d.minhas.map(r => `<button class="cartao-redacao" onclick="abrirRedacao(${r.id})">
        <span class="nota-redacao${r.situacao === 'corrigida' ? '' : ' previa'}">${r.nota === null ? '—' : r.nota}<small>${r.situacao === 'corrigida' ? 'nota' : r.nota === null ? '' : 'prévia'}</small></span>
        <span><b>${escapar(r.tema)}</b><small>${SITUACAO_REDACAO[r.situacao][0]} · ${new Date(r.created_at).toLocaleDateString('pt-BR')}${r.oculto ? ' · escondida por denúncias' : ''}</small></span>
      </button>`).join('')}</div>`
      : '<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-caneta"></use></svg></span>Você ainda não mandou nenhuma redação. Dica: a do simulado também pode ir para correção.</div>'}`;
}

function escreverTemaDoAno(ano) {
  abrirRedacoes('escrever', { tema: TEMAS_REDACAO[ano] });
}

function desenharEscreverRedacao() {
  const alvo = alvoRedacao();
  const anos = Object.keys(TEMAS_REDACAO).sort((a, b) => b - a);
  const escolhido = telaRedacoes.tema || TEMAS_REDACAO[anos[0]];
  alvo.innerHTML = `${voltarRedacoes()}
    <form class="painel escrever-redacao" onsubmit="enviarRedacao(event)" style="margin-top:12px">
      <div class="rotulo-modal" style="margin-top:0">Tema</div>
      <select class="entrada-modal" id="tema-redacao" onchange="document.getElementById('outro-tema').classList.toggle('escondido', this.value !== 'outro');
        document.getElementById('proposta-escrever').innerHTML = htmlPropostaDoTema(this.value)">
        ${anos.map(a => `<option value="${escapar(TEMAS_REDACAO[a])}"${TEMAS_REDACAO[a] === escolhido ? ' selected' : ''}>ENEM ${a}: ${escapar(TEMAS_REDACAO[a])}</option>`).join('')}
        <option value="outro">Outro tema (escrever)</option>
      </select>
      <input class="entrada-modal escondido" id="outro-tema" maxlength="200" placeholder="Escreva o tema da sua redação" style="margin-top:8px">
      <div id="proposta-escrever">${htmlPropostaDoTema(escolhido)}</div>
      <div class="rotulo-modal">Sua redação <span class="pista" id="linhas-redacao" style="margin:0 0 0 8px;text-transform:none;letter-spacing:0">0 linhas</span></div>
      <textarea class="folha-redacao" id="texto-redacao" maxlength="5000" placeholder="Escreva aqui, com título opcional na primeira linha. No ENEM são de 7 a 30 linhas."
        oninput="document.getElementById('linhas-redacao').textContent = plural(contarLinhas(this.value), 'linha', 'linhas') + ' (aprox.)'"></textarea>
      <p class="pista">Os colegas que corrigem não veem o seu nome; só o professor da sua escola, se houver, vê. Você vê o nome de quem corrigiu e pode marcar as correções que ajudaram.</p>
      <div style="display:flex;justify-content:flex-end;margin-top:12px"><button class="acao" style="margin:0" id="botao-enviar-redacao">Mandar para correção</button></div>
    </form>`;
}

async function enviarRedacao(evento, dados) {
  if (evento) evento.preventDefault();
  if (!dados) {
    const escolha = document.getElementById('tema-redacao').value;
    dados = { tema: escolha === 'outro' ? document.getElementById('outro-tema').value : escolha, texto: document.getElementById('texto-redacao').value, origem: 'livre' };
  }
  const botao = document.getElementById('botao-enviar-redacao');
  if (botao) botao.disabled = true;
  try {
    const d = await postar('/api/redacoes', dados);
    mostrarXp(d.ia === 'corrigindo' ? 'Redação enviada! A IA já está corrigindo.' : 'Redação na fila! Você recebe um aviso a cada correção.');
    if (d.ia === 'limite') avisoSim('Você já usou as correções por IA de hoje. A comunidade corrige esta, e amanhã tem mais IA!');
    abrirRedacao(d.id);
    oferecerAvisos('Quando sua redação for corrigida, você fica sabendo.');
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
    if (botao) botao.disabled = false;
  }
}

function enviarRedacaoDoSimulado() {
  if (!usuarioLogado) return abrirConta('entrar');
  enviarRedacao(null, { tema: sim.redacao.tema, texto: sim.redacao.texto, origem: 'simulado' });
}

let relogioIa = null;
async function desenharRedacaoCorrigida(id, silencioso) {
  clearTimeout(relogioIa);
  const alvo = alvoRedacao();
  if (!silencioso) alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">Carregando…</div>`;
  let d;
  try { d = await api(`/api/redacoes/${id}`); } catch (e) { if (!silencioso) alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return; }
  if (!redacaoNaTela() || telaRedacoes.modo !== 'ver' || telaRedacoes.id !== id) return;
  if (d.ia && d.ia.status === 'corrigindo') relogioIa = setTimeout(() => desenharRedacaoCorrigida(id, true), 5000);
  const { redacao: r, resultado: res } = d;
  const [rotulo, explicacao] = res.professor ? ['<svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg> Corrigida por professor', 'Nota final: a correção de um professor da sua escola.'] : SITUACAO_REDACAO[res.situacao];
  alvo.innerHTML = `${voltarRedacoes()}
    ${htmlCorrecaoIa(d, r)}
    <div class="redacao-aberta">
      <section class="painel resultado-redacao">
        <div class="topo-resultado"><span class="nota-grande">${res.nota === null ? '—' : res.nota}</span>
          <div><b>${rotulo}</b><small>${explicacao}</small></div></div>
        ${res.competencias ? `<div class="barras-competencias">${COMPETENCIAS.map((c, i) => `
          <div class="barra-competencia"><span>C${i + 1} · ${c.nome}</span><b>${Math.round(res.competencias[i])}</b>
            <i><em style="width:${res.competencias[i] / 2}%"></em></i></div>`).join('')}</div>` : ''}
      </section>
      <section class="painel">
        <small class="pista" style="display:block;margin:0 0 4px">${new Date(r.created_at).toLocaleDateString('pt-BR')}${r.origem === 'simulado' ? ' · do simulado' : ''}</small>
        <b class="tema-redacao">${escapar(r.tema)}</b>
        ${htmlPropostaDoTema(r.tema)}
        <div class="texto-redacao">${escapar(r.texto)}</div>
        ${r.minha ? `<button class="acao discreta pequena" style="margin:12px 0 0" onclick="apagarRedacao(${r.id})">Apagar redação</button>` : ''}
      </section>
    </div>
    <div class="rotulo-galeria" style="margin-top:22px">${d.correcoes.length ? plural(d.correcoes.length, 'correção', 'correções') : 'Nenhuma correção ainda'}</div>
    ${d.correcoes.map((c, n) => htmlCorrecao(c, n, r.minha, !res.professor && res.situacao === 'corrigida' && d.correcoes.filter(x => !x.oculto).length === 3
      && !c.oculto && !res.usadas.includes(d.correcoes.filter(x => !x.oculto).indexOf(c)))).join('')}`;
}

function htmlCorrecaoIa(d, r) {
  const ia = d.ia;
  const cabeca = `<div class="titulo-bloco"><b>${iconeRedacao('ia')} Correção da IA</b></div>`;
  if (!ia) {
    return d.ia_ligada && r.minha ? `<section class="painel correcao-ia">${cabeca}
      <p class="pista">Esta redação ainda não foi corrigida pela IA.</p>
      <button class="acao" onclick="pedirCorrecaoIa(${r.id})">Corrigir com IA</button></section>` : '';
  }
  if (ia.status === 'corrigindo') {
    return `<section class="painel correcao-ia">${cabeca}<p class="ia-carregando"><span class="ponto-vivo"></span>A IA está lendo sua redação… leva cerca de 1 minuto.</p></section>`;
  }
  if (ia.status !== 'pronta') {
    return `<section class="painel correcao-ia">${cabeca}<p class="pista">Não deu certo desta vez.</p>
      ${r.minha ? `<button class="acao secundaria" onclick="pedirCorrecaoIa(${r.id})">Tentar de novo</button>` : ''}</section>`;
  }
  return `<section class="painel correcao-ia">${cabeca}
    <div class="topo-resultado"><span class="nota-grande">${ia.total}</span>
      <div><b>Nota estimada pela IA</b><small>Serve para treinar: a IA pode errar, e a nota oficial só a banca do ENEM dá.</small></div></div>
    ${ia.anulada ? `<p class="aviso-redacao">Nota zero: ${escapar(ia.anulada)}.</p>` : `<div class="notas-correcao">${COMPETENCIAS.map((comp, i) => `
      <div><span>C${i + 1} · ${comp.nome}</span><b>${ia.notas[i]}</b>
        ${ia.comentarios[i] ? `<p>${escapar(ia.comentarios[i])}</p>` : ''}</div>`).join('')}</div>`}
    ${ia.geral ? `<div class="geral-correcao"><b>Comentário geral</b><p>${escapar(ia.geral)}</p></div>` : ''}
  </section>`;
}

async function pedirCorrecaoIa(id) {
  try { await postar(`/api/redacoes/${id}/ia`); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  desenharRedacaoCorrigida(id, true);
}

function htmlCorrecao(c, n, minha, foraDaMedia) {
  return `<article class="painel correcao${c.oculto ? ' oculta' : ''}">
    <div class="topo-correcao">${bolha(c.corretor)}
      <div><button class="autor-link" style="font-weight:700" onclick="abrirPerfil(${c.corretor.id})">${escapar(c.corretor.nome)}</button>
        ${c.professor ? '<span class="selo-equipe">professor</span>' : c.corretor.equipe ? '<span class="selo-equipe">equipe</span>' : ''}
        <small>${n + 1}ª correção · ${tempoAtras(c.created_at)} · corrigiu ${plural(c.corretor.corrigidas, 'redação', 'redações')}</small>
        ${foraDaMedia ? '<small class="fora-da-media">Ficou longe das outras e não entrou na nota final, como no ENEM.</small>' : ''}</div>
      <span class="total-correcao">${c.total}</span></div>
    ${c.anulada ? `<p class="aviso-redacao">Nota zero: ${escapar(MOTIVOS_ANULAR[c.anulada] || c.anulada)}.</p>` : `<div class="notas-correcao">${COMPETENCIAS.map((comp, i) => `
      <div><span>C${i + 1} · ${comp.nome}</span><b>${c.notas[i]}</b>
        <small>${escapar(comp.niveis[NIVEIS_REDACAO.indexOf(c.notas[i])] || '')}</small>
        ${c.comentarios[i] ? `<p>${escapar(c.comentarios[i])}</p>` : ''}</div>`).join('')}</div>`}
    ${c.geral ? `<div class="geral-correcao"><b>Comentário geral</b><p>${escapar(c.geral)}</p></div>` : ''}
    ${minha ? `<div class="acoes-resposta">
      <button class="${c.util ? 'ligado' : ''}" onclick="correcaoUtil(${c.id})"><svg class="ic" aria-hidden="true"><use href="#i-joinha"></use></svg> ${c.util ? 'Me ajudou' : 'Esta correção me ajudou'}</button>
      ${c.oculto ? '' : `<button class="leve" onclick="denunciarCorrecao(${c.id})">Denunciar correção</button>`}</div>` : ''}
  </article>`;
}

async function correcaoUtil(id) {
  try { const d = await postar(`/api/redacoes/correcoes/${id}/util`); if (d.util) mostrarXp('Valeu! Quem corrigiu ganhou +5 XP.'); }
  catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  desenharRedacaoCorrigida(telaRedacoes.id);
}

async function denunciarCorrecao(id) {
  if (!await confirmar('Denunciar esta correção (ofensiva ou sem sentido)? Ela sai da sua redação na hora, a equipe revisa e a redação volta para a fila.', { sim: 'Denunciar', perigo: true })) return;
  try { avisoSim((await postar(`/api/redacoes/correcao/${id}/denunciar`)).message); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  desenharRedacaoCorrigida(telaRedacoes.id);
}

async function apagarRedacao(id) {
  if (!await confirmar('Apagar esta redação e as correções dela?', { sim: 'Apagar', perigo: true })) return;
  try { await api(`/api/redacoes/${id}`, { method: 'DELETE' }); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  telaRedacoes = { modo: 'estatisticas' };
  desenharRedacoes();
}

async function comecarCorrecao(pulados = []) {
  telaRedacoes = { modo: 'corrigir' };
  const alvo = alvoRedacao();
  alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">Buscando uma redação…</div>`;
  let d;
  try { d = await api(`/api/redacoes/fila${pulados.length ? '?pular=' + pulados.join(',') : ''}`); }
  catch (e) { alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return; }
  if (!redacaoNaTela() || telaRedacoes.modo !== 'corrigir') return;
  correcaoAtual = d.redacao ? { redacao: d.redacao, notas: [null, null, null, null, null], comentarios: ['', '', '', '', ''], anulada: null, pulados, restam: d.na_fila, prova: d.prova || null } : null;
  desenharCorrecao();
}

function desenharCorrecao() {
  const alvo = alvoRedacao();
  const c = correcaoAtual;
  if (!c) {
    alvo.innerHTML = `${voltarRedacoes()}<div class="vazio"><span class="cara">🎉</span>Não tem mais redação esperando correção agora. Obrigado por ajudar!</div>`;
    return;
  }
  alvo.innerHTML = `${voltarRedacoes()}
    <div class="corrigindo">
      <section class="painel">
        ${c.prova ? `<div class="aviso-prova"><b>Prova de corretor · ${c.prova.etapa} de ${c.prova.de}</b>
          Antes de corrigir a redação dos colegas, corrija ${c.prova.de} redações que já têm nota fechada pela comunidade.
          Passa quem chegar perto da nota (até 100 pontos no total e 80 em cada competência). Aqui não precisa escrever comentários.</div>`
          : c.professor ? `<div class="aviso-prova"><b>Revisão do professor · ${escapar(c.redacao.aluno || '')}</b>${c.professor.origem
              ? `As notas já vêm marcadas com ${c.professor.origem === 'ia' ? 'a estimativa da IA' : 'a média da comunidade'}. Ajuste só o que discordar: a sua correção fecha a nota.`
              : 'Ninguém corrigiu esta ainda. A sua correção fecha a nota.'}</div>`
          : `<small class="pista" style="display:block;margin:0 0 4px">Correção às cegas · ${plural(c.restam, 'redação na fila', 'redações na fila')}</small>`}
        <b class="tema-redacao">${escapar(c.redacao.tema)}</b>
        ${htmlPropostaDoTema(c.redacao.tema)}
        <div class="texto-redacao">${escapar(c.redacao.texto)}</div>
        <p class="pista">${plural(contarLinhas(c.redacao.texto), 'linha', 'linhas')} (aprox.)</p>
      </section>
      <form class="painel ficha-correcao" onsubmit="enviarCorrecao(event)">
        <div class="titulo-bloco"><b>Sua correção</b><span class="total-ficha" id="total-ficha">—</span></div>
        <label class="anular"><input type="checkbox" id="anular" ${c.anulada ? 'checked' : ''} onchange="correcaoAtual.anulada = this.checked ? 'fuga_ao_tema' : null; desenharCorrecao()"> Nota zero (anular a redação)</label>
        ${c.anulada ? `<select class="entrada-modal" onchange="correcaoAtual.anulada = this.value">${Object.entries(MOTIVOS_ANULAR).map(([k, v]) =>
          `<option value="${k}" ${c.anulada === k ? 'selected' : ''}>${v}</option>`).join('')}</select>`
          : COMPETENCIAS.map((comp, i) => `<div class="competencia">
            <div class="nome-competencia"><b>C${i + 1} · ${comp.nome}</b><small>${comp.resumo}</small></div>
            <div class="niveis" role="group" aria-label="Nota da competência ${i + 1}">${NIVEIS_REDACAO.map(n =>
              `<button type="button" aria-pressed="${c.notas[i] === n}" onclick="darNota(${i}, ${n})">${n}</button>`).join('')}</div>
            <small class="descricao-nivel" id="descricao-${i}">${c.notas[i] === null ? 'Escolha a nota.' : comp.niveis[NIVEIS_REDACAO.indexOf(c.notas[i])]}</small>
            ${c.professor ? `${c.professor.comunidade.length ? `<small class="pista" style="display:block;margin:6px 0 0">Comunidade: ${c.professor.comunidade.map(x => x.notas[i]).join(' e ')}</small>` : ''}
              <div class="prontos">${COMENTARIOS_PRONTOS[i].map((t, k) => `<button type="button" onclick="comentarioPronto(${i}, ${k})">${t}</button>`).join('')}</div>` : ''}
            ${c.prova ? '' : `<textarea class="caixa-texto comentario-competencia" maxlength="600" placeholder="O que melhorar aqui? (opcional)"
              oninput="correcaoAtual.comentarios[${i}] = this.value">${escapar(c.comentarios[i])}</textarea>`}
          </div>`).join('')}
        ${c.prova ? '' : `<div class="rotulo-modal">Comentário geral${c.professor ? ' (opcional)' : ''}</div>
        <textarea class="caixa-texto" id="geral-correcao" maxlength="2000" ${c.professor ? '' : 'required'} oninput="correcaoAtual.geral = this.value"
          placeholder="O que ficou bom, o que mais pesou na nota e uma dica principal para a próxima. Seja gentil e específico.">${escapar(c.geral || '')}</textarea>`}
        <div class="botoes-ficha">
          ${c.prova ? '' : c.professor ? `<button type="button" class="acao discreta" onclick="abrirRedacoes('professor')">Voltar à fila</button>`
            : `<button type="button" class="acao discreta" onclick="comecarCorrecao([...correcaoAtual.pulados, correcaoAtual.redacao.id])">Pular esta</button>`}
          <button class="acao" id="botao-correcao">${c.prova ? 'Conferir minhas notas' : c.professor ? 'Enviar correção' : 'Enviar correção · +15 XP'}</button>
        </div>
        <button type="button" class="link-bloco" style="margin-top:10px" onclick="denunciarRedacao(${c.redacao.id})">Denunciar redação (ofensiva ou que não é redação)</button>
      </form>
    </div>`;
  atualizarTotalFicha();
}

function darNota(i, nota) {
  correcaoAtual.notas[i] = nota;
  document.querySelectorAll('.competencia')[i].querySelectorAll('.niveis button').forEach(b => b.setAttribute('aria-pressed', Number(b.textContent) === nota));
  document.getElementById('descricao-' + i).textContent = COMPETENCIAS[i].niveis[NIVEIS_REDACAO.indexOf(nota)];
  atualizarTotalFicha();
}

function atualizarTotalFicha() {
  const c = correcaoAtual;
  const el = document.getElementById('total-ficha');
  if (!el) return;
  el.textContent = c.anulada ? '0' : c.notas.every(n => n !== null) ? String(c.notas.reduce((t, n) => t + n, 0)) : `${c.notas.filter(n => n !== null).length}/5`;
}

async function enviarCorrecao(evento) {
  evento.preventDefault();
  const c = correcaoAtual;
  if (!c.anulada && c.notas.some(n => n === null)) return avisoSim('Dê uma nota em cada uma das 5 competências.');
  if (c.prova) return enviarProva(c);
  if (c.professor) return enviarCorrecaoDoProfessor(c);
  const botao = document.getElementById('botao-correcao');
  botao.disabled = true;
  try {
    const d = await postar(`/api/redacoes/${c.redacao.id}/correcoes`, {
      notas: c.anulada ? [0, 0, 0, 0, 0] : c.notas, comentarios: c.comentarios, anulada: c.anulada,
      geral: document.getElementById('geral-correcao').value
    });
    mostrarXp(`Correção enviada! +${d.xp} XP`);
    atualizarMeuProgresso();
    comecarCorrecao(c.pulados);
  } catch (e) {
    avisoSim(e.daApi || SEM_SERVIDOR);
    botao.disabled = false;
  }
}

const COMENTARIOS_PRONTOS = [
  ['Revise a acentuação.', 'Atenção às vírgulas.', 'Cuidado com a concordância.', 'Evite marcas de oralidade.'],
  ['Faltou repertório de outras áreas.', 'Ligue o repertório ao tema.', 'Não copie os textos motivadores.'],
  ['Deixe a tese clara na introdução.', 'Aprofunde os argumentos.', 'Organize melhor a ordem das ideias.'],
  ['Use conectivos entre os parágrafos.', 'Varie os conectivos.', 'Evite repetir as mesmas palavras.'],
  ['A proposta precisa de agente, ação, meio, finalidade e detalhamento.', 'Faltou detalhar a proposta.', 'Ligue a proposta aos problemas discutidos.']
];
function comentarioPronto(i, k) {
  const frase = COMENTARIOS_PRONTOS[i][k];
  const atual = correcaoAtual.comentarios[i];
  if (atual.includes(frase)) return;
  correcaoAtual.comentarios[i] = (atual.trim() ? atual.trim() + ' ' : '') + frase;
  const caixa = document.querySelectorAll('.comentario-competencia')[i];
  if (caixa) caixa.value = correcaoAtual.comentarios[i];
}

async function desenharFilaDoProfessor() {
  const alvo = alvoRedacao();
  alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">Carregando…</div>`;
  let d;
  try { d = await api('/api/professor/fila'); } catch (e) { alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return; }
  if (!redacaoNaTela() || telaRedacoes.modo !== 'professor') return;
  if (!d.escola) {
    alvo.innerHTML = `${voltarRedacoes()}<div class="vazio"><span class="cara"><svg class="ic" aria-hidden="true"><use href="#i-escola"></use></svg></span>Coloque a sua escola no perfil para ver as redações dos seus alunos.</div>`;
    return;
  }
  alvo.innerHTML = `${voltarRedacoes()}
    <h2 class="titulo-redacao">${iconeRedacao('professores')} ${escapar(d.escola)}</h2>
    <p class="pista" style="margin:0 0 14px">${d.redacoes.length ? `${plural(d.redacoes.length, 'redação espera', 'redações esperam')} a sua correção. As urgentes vêm primeiro.` : ''}</p>
    ${d.redacoes.length ? `<div class="lista-redacoes">${d.redacoes.map(r => `<button class="cartao-redacao" onclick="revisarComoProfessor(${r.id})">
        <span class="nota-redacao previa">${r.nota === null ? '—' : r.nota}<small>${r.nota === null ? '' : 'comunidade'}</small></span>
        <span><b>${escapar(r.tema)}${r.urgente ? '<span class="selo-urgente">urgente</span>' : ''}</b>
          <small>${escapar(r.aluno)} · ${new Date(r.created_at).toLocaleDateString('pt-BR')} · ${r.correcoes ? plural(r.correcoes, 'correção da comunidade', 'correções da comunidade') : 'ninguém corrigiu ainda'}</small></span>
      </button>`).join('')}</div>`
      : '<div class="vazio"><span class="cara">🎉</span>Nenhuma redação da sua escola esperando correção.</div>'}`;
}

async function revisarComoProfessor(id) {
  telaRedacoes = { modo: 'corrigir' };
  const alvo = alvoRedacao();
  alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">Abrindo a redação…</div>`;
  let d;
  try { d = await api(`/api/professor/redacoes/${id}`); }
  catch (e) { alvo.innerHTML = `${voltarRedacoes()}<div class="vazio">${escapar(e.daApi || SEM_SERVIDOR)}</div>`; return; }
  if (!redacaoNaTela() || telaRedacoes.modo !== 'corrigir') return;
  correcaoAtual = { redacao: d.redacao, notas: d.sugestao.notas.slice(), comentarios: ['', '', '', '', ''], anulada: null, pulados: [], restam: 0, prova: null,
    professor: { origem: d.sugestao.origem, comunidade: d.comunidade.filter(x => !x.anulada) } };
  desenharCorrecao();
  window.scrollTo(0, 0);
}

async function enviarCorrecaoDoProfessor(c) {
  const botao = document.getElementById('botao-correcao');
  botao.disabled = true;
  try {
    await postar(`/api/professor/redacoes/${c.redacao.id}/correcao`, {
      notas: c.anulada ? [0, 0, 0, 0, 0] : c.notas, comentarios: c.comentarios, anulada: c.anulada,
      geral: document.getElementById('geral-correcao').value
    });
  } catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); botao.disabled = false; return; }
  mostrarXp('Correção enviada! O aluno já foi avisado.');
  let fila = null;
  try { fila = await api('/api/professor/fila'); } catch (e) {  }
  if (fila && fila.redacoes.length) return revisarComoProfessor(fila.redacoes[0].id);
  abrirRedacoes('professor');
}

async function desenharIaAdmin() {
  const alvo = document.getElementById('admin-ia');
  if (!alvo) return;
  let d;
  try { d = (await api('/api/admin/ia')).explicacao; } catch (e) { alvo.innerHTML = ''; return; }
  const texto = !d.ligada ? 'desligada (falta a GEMINI_API_KEY no Render).'
    : d.ok === null ? `ligada, ainda sem pedidos desde que o servidor reiniciou. ${plural(d.guardadas || 0, 'explicação guardada', 'explicações guardadas')}.`
    : d.ok ? `<svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg> funcionando com ${escapar(d.modelo)}${(d.antes || []).map(a => ` (antes falhou ${escapar(a.modelo)}: ${escapar(a.erro)})`).join('')}. ${plural(d.guardadas || 0, 'explicação guardada', 'explicações guardadas')}.`
    : `<svg class="ic" aria-hidden="true"><use href="#i-alerta"></use></svg> o último pedido falhou (${escapar(d.modelo || '')}): ${escapar(d.erro || 'erro desconhecido')}`;
  const barradas = (d.recusadas || []).length ? `<br>A trava de qualidade barrou explicações destas questões (vale conferir o enunciado e o gabarito): ${d.recusadas.map(r => `<b>${escapar(r.questao)}</b> (${escapar(r.motivo)})`).join('; ')}` : '';
  alvo.innerHTML = `<p class="pista" style="margin:10px 0"><b>"Por que errei?" (IA):</b> ${texto}${barradas}</p>`;
}

async function desenharProfessoresAdmin() {
  const alvo = document.getElementById('admin-professores');
  if (!alvo) return;
  let d;
  try { d = await api('/api/admin/professores'); } catch (e) { alvo.innerHTML = ''; return; }
  alvo.innerHTML = `<div class="rotulo-modal">Professores</div>
    ${d.professores.map(p => `<div class="linha-aviso"><span><b>${escapar(p.nome)}</b> · ${escapar(p.escola || 'sem escola no perfil')} · ${plural(p.corrigidas, 'correção', 'correções')}</span></div>`).join('')
      || '<p class="pista">Nenhum professor ainda.</p>'}
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
      <input class="entrada-modal" id="email-professor" type="email" placeholder="E-mail da conta do professor" style="flex:1;min-width:200px;margin:0">
      <button class="acao pequena" style="margin:0" onclick="marcarProfessor(true)">Tornar professor</button>
      <button class="acao discreta pequena" style="margin:0" onclick="marcarProfessor(false)">Tirar</button>
    </div>
    <p class="pista">O professor vê só as redações de quem pôs a mesma escola no perfil, com o nome do aluno.</p>`;
}
async function marcarProfessor(professor) {
  const email = document.getElementById('email-professor').value;
  try {
    const d = await postar('/api/admin/professores', { email, professor });
    avisoSim(professor ? `${d.nome} agora é professor.` : `${d.nome} não é mais professor.`);
  } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  desenharProfessoresAdmin();
}

async function enviarProva(c) {
  const botao = document.getElementById('botao-correcao');
  botao.disabled = true;
  let d;
  try { d = await postar(`/api/redacoes/${c.redacao.id}/prova`, { notas: c.anulada ? [0, 0, 0, 0, 0] : c.notas, anulada: c.anulada }); }
  catch (e) { avisoSim(e.daApi || SEM_SERVIDOR); botao.disabled = false; return; }
  const total = d.minhas.reduce((t, n) => t + n, 0);
  alvoRedacao().innerHTML = `${voltarRedacoes()}
    <section class="painel resultado-prova" style="margin-top:12px">
      <b class="titulo-prova">${d.aprovado ? '🎉 Você agora é corretor!' : d.ok ? '<svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg> Perto da nota!' : '<svg class="ic" aria-hidden="true"><use href="#i-regua"></use></svg> Ficou longe da nota'}</b>
      <p class="pista">${d.aprovado ? 'Agora você pode corrigir as redações dos colegas. Cada correção vale +15 XP e libera mais um envio seu.'
        : d.ok ? 'Mais uma assim e você vira corretor.' : 'Compare com a nota da comunidade abaixo, veja onde mais diferiu e tente de novo.'}</p>
      <div class="tabela-prova">
        <span></span><b>Você</b><b>Comunidade</b>
        ${COMPETENCIAS.map((comp, i) => `<span>C${i + 1} · ${comp.nome}</span><span>${d.minhas[i]}</span><span>${d.oficial.competencias[i]}</span>`).join('')}
        <span><b>Total</b></span><b>${total}</b><b>${d.oficial.nota}</b>
      </div>
      <button class="acao" style="margin-top:14px" onclick="comecarCorrecao()">${d.aprovado ? 'Corrigir redações' : 'Próxima redação'}</button>
    </section>`;
}

async function denunciarRedacao(id) {
  if (!await confirmar('Denunciar esta redação? Use só para conteúdo ofensivo ou que não é uma redação. Para texto fraco, dê a nota justa e explique.', { sim: 'Denunciar' })) return;
  try { avisoSim((await postar(`/api/redacoes/redacao/${id}/denunciar`)).message); } catch (e) { return avisoSim(e.daApi || SEM_SERVIDOR); }
  comecarCorrecao([...correcaoAtual.pulados, id]);
}
