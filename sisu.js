// Simulador do SISU (sisu.html). Cálculo puro em cima, tela embaixo.
// Os dados ficam em sisu/dados.json: pesos, notas mínimas e notas de corte de
// cada curso e modalidade, sempre de uma edição passada ("referência").
(function (raiz) {
  'use strict';

  const AREAS = [
    { id: 'red', nome: 'Redação', treino: null },
    { id: 'lin', nome: 'Linguagens', treino: 'linguagens' },
    { id: 'hum', nome: 'Ciências Humanas', treino: 'humanas' },
    { id: 'nat', nome: 'Ciências da Natureza', treino: 'natureza' },
    { id: 'mat', nome: 'Matemática', treino: 'matematica' }
  ];

  // Nota válida do ENEM: número de 0 a 1000. Aceita vírgula ("712,4").
  function lerNota(texto) {
    if (texto === null || texto === undefined) return null;
    const t = String(texto).trim().replace(',', '.');
    if (!/^\d{1,4}(\.\d{1,2})?$/.test(t)) return null;
    const n = Number(t);
    return n >= 0 && n <= 1000 ? n : null;
  }

  // Média ponderada do SISU: soma(nota × peso) / soma(pesos), com 2 casas.
  function mediaPonderada(notas, pesos) {
    let soma = 0, somaPesos = 0;
    for (let i = 0; i < 5; i++) { soma += notas[i] * pesos[i]; somaPesos += pesos[i]; }
    return somaPesos ? Math.round((soma / somaPesos) * 100) / 100 : 0;
  }

  // Notas mínimas exigidas pela faculdade (por área e/ou média simples). Devolve a lista do que faltou.
  function faltasNosMinimos(notas, minimos) {
    if (!minimos) return [];
    const faltas = [];
    AREAS.forEach((a, i) => {
      const m = minimos[i];
      if (m && notas[i] < m) faltas.push(`${a.nome}: mínimo ${formatar(m)}`);
    });
    if (minimos[5]) {
      const simples = notas.reduce((s, n) => s + n, 0) / 5;
      if (simples < minimos[5]) faltas.push(`média simples mínima ${formatar(minimos[5])}`);
    }
    return faltas;
  }

  // Quanto a média deste curso sobe a cada +10 pontos em cada área: é aí que vale mais estudar.
  function ondeRendeMais(notas, pesos) {
    const somaPesos = pesos.reduce((s, p) => s + p, 0);
    return AREAS.map((a, i) => ({
      area: a.nome,
      treino: a.treino,
      peso: pesos[i],
      por10: Math.round((10 * pesos[i] / somaPesos) * 100) / 100,
      jaNoTeto: notas[i] >= 990
    })).sort((x, y) => y.por10 - x.por10);
  }

  // Nota "alta": perto do máximo, subir mais é difícil (redação vai até 1000; nas provas objetivas a TRI raramente passa de 900).
  const perto = (id, nota) => nota >= (id === 'red' ? 960 : 900);

  // Por onde começar: a área que mais sobe a média neste curso, sem contar as que já estão perto do máximo.
  // Empate (ou todas com o mesmo peso): a de nota mais baixa, que tem mais espaço para subir.
  function recomendacao(notas, pesos) {
    const areas = ondeRendeMais(notas, pesos).map(x => {
      const i = AREAS.findIndex(a => a.nome === x.area);
      return { ...x, id: AREAS[i].id, nota: notas[i], alta: perto(AREAS[i].id, notas[i]) };
    });
    const pesoIgual = new Set(pesos).size === 1;
    const candidatas = areas.filter(x => !x.alta);
    const lista = candidatas.length ? candidatas : areas;
    const melhor = [...lista].sort((a, b) => b.por10 - a.por10 || a.nota - b.nota)[0];
    return { areas, alvo: melhor, pesoIgual, empate: !pesoIgual && lista.filter(x => x.por10 === melhor.por10).length > 1 };
  }

  // Quantos pontos a mais, só numa área, para chegar ao corte (null se nem com 1000 dá).
  function pontosQueFaltam(notas, pesos, corte) {
    const somaPesos = pesos.reduce((s, p) => s + p, 0);
    const media = mediaPonderada(notas, pesos);
    if (media >= corte) return [];
    return AREAS.map((a, i) => {
      const precisa = Math.ceil(((corte - media) * somaPesos) / pesos[i] * 10) / 10;
      return { area: a.nome, precisa, possivel: pesos[i] > 0 && notas[i] + precisa <= 1000 };
    }).filter(x => x.possivel).sort((x, y) => x.precisa - y.precisa);
  }

  // Nota bruta: a média simples das 5 notas, sem peso nenhum.
  const mediaSimples = notas => Math.round((notas.reduce((x, y) => x + y, 0) / 5) * 100) / 100;

  function avaliar(notas, oferta, modalidade) {
    const media = mediaPonderada(notas, oferta.pesos);
    const bruta = mediaSimples(notas);
    const corte = (oferta.cortes || {})[modalidade];
    const faltas = faltasNosMinimos(notas, oferta.minimos);
    return {
      media,
      bruta,
      corte: corte ?? null,
      diferenca: corte == null ? null : Math.round((media - corte) * 100) / 100,
      passaria: corte != null && media >= corte && faltas.length === 0,
      faltas
    };
  }

  // Todos os cursos de um estado (ou do Brasil) em que a pessoa entraria, do corte mais alto (o mais disputado
  // que ela alcança, com menos folga) para o mais baixo.
  function ondePassaria(notas, ofertas, modalidade, uf) {
    return ofertas
      .filter(o => (!uf || o.uf === uf) && (o.cortes || {})[modalidade] != null)
      .map(o => ({ oferta: o, ...avaliar(notas, o, modalidade) }))
      .filter(r => r.passaria)
      .sort((a, b) => b.oferta.cortes[modalidade] - a.oferta.cortes[modalidade]);
  }

  // Simulados feitos sem conta (guardados no navegador, o mais novo primeiro): a nota de cada área no mais recente que a tem.
  const AREA_DO_SIMULADO = { linguagens: 'lin', humanas: 'hum', natureza: 'nat', matematica: 'mat' };
  function notasDosSimuladosLocais(lista) {
    const notas = { red: null, lin: null, hum: null, nat: null, mat: null };
    for (const sim of Array.isArray(lista) ? lista : []) {
      for (const a of sim?.areas || []) {
        const id = AREA_DO_SIMULADO[a?.area];
        if (id && notas[id] === null && Number.isFinite(a.nota) && a.nota > 0) notas[id] = Math.round(a.nota);
      }
    }
    return notas;
  }

  function formatar(n) {
    return Number(n).toLocaleString('pt-BR', { minimumFractionDigits: n % 1 ? 1 : 0, maximumFractionDigits: 2 });
  }

  const calculo = { AREAS, lerNota, mediaSimples, recomendacao, notasDosSimuladosLocais, mediaPonderada, faltasNosMinimos, ondeRendeMais, pontosQueFaltam, avaliar, ondePassaria, formatar };
  if (typeof module !== 'undefined' && module.exports) { module.exports = calculo; return; }

  // ---------------- Tela ----------------
  const $ = id => document.getElementById(id);
  const escapar = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let dados = null;
  const CHAVE_NOTAS = 'mm_sisu_notas';
  const API_URL = ['localhost', '127.0.0.1'].includes(location.hostname) ? 'http://localhost:3000' : 'https://enem-api-cbo6.onrender.com';
  const NOME_DA_FONTE = { simulado: 'do seu último simulado', treino: 'das suas melhores notas no treino' };

  function lerLocal(chave) { try { return localStorage.getItem(chave); } catch (e) { return null; } }

  // null = sem conta neste aparelho; { erro: true } = tem conta, mas o servidor não respondeu.
  async function notasDaConta() {
    const token = lerLocal('mm_token');
    if (!token) return null;
    try {
      const r = await fetch(`${API_URL}/api/sisu/minhas-notas`, { headers: { Authorization: 'Bearer ' + token } });
      return r.ok ? await r.json() : { erro: true };
    } catch (e) { return { erro: true }; }
  }

  const vazia = notas => !notas || AREAS.every(a => notas[a.id] == null);
  let pedidoAtual = 0; // cada clique ou digitação invalida a resposta que ainda estiver a caminho

  // Preenche os campos com as notas do site. O que faltar fica vazio, com o caminho para conseguir.
  async function usarNotasDoSite(fonte) {
    const aviso = $('aviso-fonte');
    const pedido = ++pedidoAtual;
    marcarFonte(fonte);
    if (fonte === 'digitar') { aviso.textContent = ''; return; }
    aviso.textContent = 'Buscando suas notas…';
    const daConta = await notasDaConta();
    if (pedido !== pedidoAtual) return; // a pessoa já digitou ou escolheu outra coisa
    let notas = daConta && !daConta.erro ? daConta[fonte] : null;
    if (fonte === 'simulado') {
      // Simulado salvo só no aparelho (feito sem conta ou sem rede) completa o que a conta não tem.
      let locais;
      try { locais = notasDosSimuladosLocais(JSON.parse(lerLocal('mm_simulados_feitos') || '[]')); } catch (e) { locais = notasDosSimuladosLocais([]); }
      const daNuvem = notas || {};
      notas = Object.fromEntries(AREAS.map(a => [a.id, daNuvem[a.id] ?? locais[a.id]]));
    }
    if (vazia(notas)) {
      aviso.innerHTML = daConta && daConta.erro
        ? 'Não consegui buscar suas notas agora (o servidor pode estar acordando). Tente de novo em 1 minuto.'
        : fonte === 'simulado'
          ? 'Você ainda não tem nota de simulado. <a href="/?origem=sisu">Faça o simulado</a> (Dia 1 e Dia 2) ou digite as notas.'
          : daConta ? 'Você ainda não tem nota no treino. <a href="/?origem=sisu">Faça um bloco de cada área</a> ou digite as notas.'
            : 'Para usar as notas do treino, <a href="/?origem=sisu">entre na sua conta</a> e faça um bloco de cada área.';
      return;
    }
    // Os campos passam a mostrar só esta fonte: o que ela não tem fica vazio, para não misturar notas.
    AREAS.forEach(a => { $(`nota-${a.id}`).value = notas[a.id] != null ? String(notas[a.id]) : ''; });
    const faltam = AREAS.filter(a => notas[a.id] == null);
    const caminho = fonte === 'simulado'
      ? { lin: 'Dia 1', hum: 'Dia 1', red: 'redação do Dia 1, corrigida', nat: 'Dia 2', mat: 'Dia 2' }
      : { lin: 'um bloco', hum: 'um bloco', nat: 'um bloco', mat: 'um bloco', red: 'uma redação corrigida' };
    aviso.innerHTML = faltam.length
      ? `Usei as notas ${NOME_DA_FONTE[fonte]}. Ainda falta: ${faltam.map(a => `<b>${escapar(a.nome)}</b> (${escapar(caminho[a.id])})`).join(', ')}. <a href="/?origem=sisu">Fazer agora</a> ou digite a nota.`
      : `Usei as notas ${NOME_DA_FONTE[fonte]}.`;
    desenhar();
  }

  function marcarFonte(fonte) {
    document.querySelectorAll('.fonte button').forEach(b => b.classList.toggle('ativa', b.dataset.fonte === fonte));
  }

  function notasDigitadas() {
    const notas = AREAS.map(a => lerNota($(`nota-${a.id}`).value));
    AREAS.forEach((a, i) => $(`nota-${a.id}`).classList.toggle('invalida', $(`nota-${a.id}`).value !== '' && notas[i] === null));
    return notas.every(n => n !== null) ? notas : null;
  }

  // Remontar um <select> com milhares de opções trava o celular: só remonta quando a lista mudou.
  function opcoes(sel, lista, vazio, desativado = false) {
    const chave = vazio + '\u0001' + lista.map(([v]) => v).join('\u0001');
    sel.disabled = desativado;
    if (sel.dataset.chave === chave) return;
    const atual = sel.value;
    sel.innerHTML = `<option value="">${vazio}</option>` + lista.map(([v, t]) => `<option value="${escapar(v)}">${escapar(t)}</option>`).join('');
    sel.dataset.chave = chave;
    if (lista.some(([v]) => v === atual)) sel.value = atual;
  }

  function preencherFiltros() {
    const uf = $('f-uf').value, ies = $('f-ies').value;
    const unicos = (lista, chave, nome) => [...new Map(lista.map(o => [chave(o), nome(o)])).entries()].sort((a, b) => a[1].localeCompare(b[1], 'pt-BR'));
    opcoes($('f-uf'), unicos(dados.ofertas, o => o.uf, o => o.uf), 'Estado');
    const doEstado = dados.ofertas.filter(o => !uf || o.uf === uf);
    opcoes($('f-ies'), unicos(doEstado, o => o.ies, o => `${o.ies} – ${o.nome_ies}`), 'Faculdade');
    // Lista de cursos só depois de escolher a faculdade (o Brasil todo são quase 5 mil cursos).
    const daIes = ies ? doEstado.filter(o => o.ies === ies) : [];
    opcoes($('f-curso'), unicos(daIes, o => o.id, o => `${o.nome_curso} (${o.campus}, ${o.turno})`), ies ? 'Curso' : 'Escolha a faculdade primeiro', !ies);
    const oferta = dados.ofertas.find(o => o.id === $('f-curso').value);
    const mods = oferta ? (oferta.modalidades || Object.keys(oferta.cortes)) : ['ampla'];
    opcoes($('f-mod'), mods.map(m => [m, dados.modalidades[m] || m]), 'Modalidade');
    // Sem modalidade escolhida: ampla, ou a primeira que o curso tiver (alguns não têm ampla na lista).
    if (!$('f-mod').value && mods.length) $('f-mod').value = mods.includes('ampla') ? 'ampla' : mods[0];
  }

  // Um curso da lista "Onde você entraria": nome, faculdade e a folga sobre o corte.
  const itemDaLista = x => `<li><b>${escapar(x.oferta.nome_curso)}</b> – ${escapar(x.oferta.ies)}, ${escapar(x.oferta.campus)} (${escapar(x.oferta.turno)})<span>média ${formatar(x.media)} · corte ${formatar(x.corte)} · folga de ${formatar(x.diferenca)}</span></li>`;
  let listaAberta = false; // "Ver todos" continua aberto quando a pessoa muda uma nota
  const semAcento = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  // Siglas das faculdades que já têm nota de corte.
  const comCorte = () => [...new Set(dados.ofertas.filter(o => o.cortes && Object.keys(o.cortes).length).map(o => o.ies))];

  // Digitar nota não mexe nos filtros: só recalcula o resultado (e espera a pessoa parar de digitar).
  let espera = null;
  const agendarDesenho = () => { clearTimeout(espera); espera = setTimeout(() => desenhar(false), 150); };

  function desenhar(filtros = true) {
    if (filtros) preencherFiltros();
    const notas = notasDigitadas();
    const saida = $('resultado');
    if (!notas) { saida.innerHTML = '<p class="dica">Preencha as 5 notas (de 0 a 1000) para ver o resultado.</p>'; return; }
    try { localStorage.setItem(CHAVE_NOTAS, JSON.stringify(notas)); } catch (e) {}
    const oferta = dados.ofertas.find(o => o.id === $('f-curso').value);
    const mod = $('f-mod').value || 'ampla';
    let html = '';
    if (oferta) {
      const r = avaliar(notas, oferta, mod);
      const nomeMod = dados.modalidades[mod] || mod;
      html += `<section class="cartao destaque ${r.corte == null ? '' : r.passaria ? 'bom' : 'ruim'}">
        <h2>${escapar(oferta.nome_curso)} – ${escapar(oferta.ies)} (${escapar(oferta.campus)})</h2>
        <p class="pequeno">${escapar(nomeMod)}${oferta.bonus ? ` · esta faculdade tem bônus de até ${formatar(oferta.bonus)}% para alguns candidatos` : ''} · pesos ${AREAS.map((a, i) => `${a.nome.split(' ').pop()} ${oferta.pesos[i]}`).join(', ')}</p>
        <div class="numeros">
          <div><span>Nota bruta (média simples)</span><b>${formatar(r.bruta)}</b><small>as 5 notas somadas ÷ 5</small></div>
          <div class="principal"><span>Com os pesos deste curso</span><b>${formatar(r.media)}</b><small>é esta que o SISU usa</small></div>
          <div><span>Nota de corte</span><b>${r.corte == null ? '—' : formatar(r.corte)}</b>${r.corte == null ? '' : `<small>${escapar(oferta.corte_ref || dados.referencia)}</small>`}</div>
        </div>
        <p class="pequeno">${r.media === r.bruta ? 'Neste curso todas as notas pesam igual: as duas médias são iguais.'
          : `Os pesos deste curso ${r.media > r.bruta ? 'sobem' : 'descem'} a sua nota em <b>${formatar(Math.abs(Math.round((r.media - r.bruta) * 100) / 100))} pontos</b>.`}</p>
        ${r.corte == null ? `<p>Ainda não temos a nota de corte ${Object.keys(oferta.cortes || {}).length ? 'desta modalidade' : 'desta faculdade'}. ${comCorte().length ? `Por enquanto ela está disponível para: ${comCorte().map(escapar).join(', ')}.` : ''} As outras entram em janeiro, com o SISU 2027.</p>`
          : r.passaria ? `<p class="veredito">Com essas notas você entraria, com ${formatar(r.diferenca)} pontos de folga.</p>`
          : `<p class="veredito">Faltariam ${formatar(Math.max(0, -r.diferenca))} pontos na média.</p>`}
        ${r.faltas.length ? `<p class="aviso">Atenção: a faculdade exige ${r.faltas.map(escapar).join('; ')}.</p>` : ''}
      </section>`;
      const falta = r.corte != null && !r.passaria ? pontosQueFaltam(notas, oferta.pesos, r.corte) : [];
      const rec = recomendacao(notas, oferta.pesos);
      const alvo = rec.alvo;
      const topo = rec.areas[0];
      const pulou = topo.id !== alvo.id && topo.alta
        ? `${escapar(topo.area)} é a que mais pesa, mas a sua nota (${formatar(topo.nota)}) já está perto do máximo. ` : '';
      const parceira = rec.empate ? rec.areas.find(x => x.id !== alvo.id && !x.alta && x.por10 === alvo.por10) : null;
      const porque = rec.pesoIgual
        ? `Neste curso todas as notas pesam igual. Então vale mais começar por onde a sua nota está mais baixa: <b>${escapar(alvo.area)}</b> (${formatar(alvo.nota)}).`
        : pulou + (parceira
          ? `Comece por <b>${escapar(alvo.area)}</b>: pesa o mesmo que ${escapar(parceira.area)}, mas a sua nota é mais baixa (${formatar(alvo.nota)} contra ${formatar(parceira.nota)}), então tem mais espaço para subir.`
          : `Comece por <b>${escapar(alvo.area)}</b>: é a que mais pesa${pulou ? ' entre as outras' : ''} (cada 10 pontos sobem +${formatar(alvo.por10)} na média).`);
      html += `<section class="cartao"><h2>Onde vale mais a pena estudar</h2>
        <p class="pequeno">Neste curso, cada 10 pontos a mais em uma área sobem a sua média em:</p>
        <ol class="rende">${rec.areas.map(x => `<li class="${x.id === alvo.id ? 'alvo' : ''}"><span>${escapar(x.area)}<small>sua nota ${formatar(x.nota)}${x.alta ? ' · já perto do máximo' : ''}</small></span><b>+${formatar(x.por10)}</b></li>`).join('')}</ol>
        <p>${porque}</p>
        ${falta.length ? `<p class="pequeno">Para chegar ao corte mexendo em uma área só: ${falta.slice(0, 3).map(x => `<b>+${formatar(x.precisa)}</b> em ${escapar(x.area)}`).join(', ')}.</p>` : ''}
        <a class="botao" href="/?origem=sisu&treinar=${alvo.treino || 'redacao'}">${alvo.treino ? `Treinar ${escapar(alvo.area)} com nota TRI` : 'Escrever uma redação e receber correção'}</a>
      </section>`;
    }
    const uf = $('f-uf').value;
    // Só faculdades que já têm nota de corte. Se a modalidade escolhida não existir nelas, usa a ampla.
    const doLugar = dados.ofertas.filter(o => (!uf || o.uf === uf) && o.cortes && Object.keys(o.cortes).length);
    if (!doLugar.length) { saida.innerHTML = html; return; }
    const modLista = doLugar.some(o => o.cortes[mod] != null) ? mod : 'ampla';
    const lista = ondePassaria(notas, dados.ofertas, modLista, uf);
    html += `<section class="cartao"><h2>Onde você entraria ${uf ? `em ${escapar(uf)}` : ''}</h2>
      <p class="pequeno">${escapar(dados.modalidades[modLista] || modLista)}. Só faculdades com nota de corte: ${[...new Set(doLugar.map(o => o.ies))].map(escapar).join(', ')}. Do mais disputado (folga pequena: arriscado, o corte muda todo ano) ao mais tranquilo.</p>
      ${lista.length ? `<ul class="lista">${lista.slice(0, 5).map(itemDaLista).join('')}</ul>${lista.length > 5 ? `
      <details class="ver-todos"${listaAberta ? ' open' : ''}>
        <summary>Ver todos os ${lista.length} cursos</summary>
        <input class="filtro-lista" type="search" placeholder="Procurar curso ou faculdade" aria-label="Procurar na lista" autocomplete="off">
        <ul class="lista">${lista.slice(5).map(itemDaLista).join('')}</ul>
        <p class="pequeno sem-resultado" hidden>Nenhum curso com esse nome na lista.</p>
      </details>` : ''}`
        : '<p>Nenhum curso da lista com essas notas. Veja acima onde vale mais a pena estudar.</p>'}
    </section>`;
    saida.innerHTML = html;
  }

  async function iniciar() {
    try {
      dados = await (await fetch('sisu/dados.json', { cache: 'no-cache' })).json();
    } catch (e) {
      $('resultado').innerHTML = '<p class="aviso">Não consegui carregar os dados agora. Recarregue a página.</p>';
      return;
    }
    $('referencia').textContent = dados.referencia;
    if (dados.exemplo) $('aviso-exemplo').hidden = false;
    try {
      const salvas = JSON.parse(localStorage.getItem(CHAVE_NOTAS) || 'null');
      if (Array.isArray(salvas) && salvas.length === 5) AREAS.forEach((a, i) => { $(`nota-${a.id}`).value = String(salvas[i]).replace('.', ','); });
    } catch (e) {}
    document.querySelectorAll('.fonte button').forEach(b => b.addEventListener('click', () => usarNotasDoSite(b.dataset.fonte)));
    // Lista completa: procurar dentro dela e lembrar se está aberta.
    $('resultado').addEventListener('input', e => {
      if (!e.target.classList.contains('filtro-lista')) return;
      const termo = semAcento(e.target.value.trim());
      const caixa = e.target.closest('.ver-todos');
      let visiveis = 0;
      caixa.closest('section').querySelectorAll('ul.lista li').forEach(li => {
        const ok = !termo || semAcento(li.textContent).includes(termo);
        li.hidden = !ok;
        if (ok) visiveis++;
      });
      caixa.querySelector('.sem-resultado').hidden = visiveis > 0;
    });
    $('resultado').addEventListener('toggle', e => { if (e.target.classList && e.target.classList.contains('ver-todos')) listaAberta = e.target.open; }, true);
    document.querySelectorAll('.notas input').forEach(el => el.addEventListener('input', () => { pedidoAtual++; marcarFonte('digitar'); }));
    document.querySelectorAll('.notas input').forEach(el => el.addEventListener('input', agendarDesenho));
    document.querySelectorAll('.filtros select').forEach(el => el.addEventListener('change', () => desenhar(true)));
    desenhar();
  }
  document.addEventListener('DOMContentLoaded', iniciar);
})(typeof window !== 'undefined' ? window : globalThis);
