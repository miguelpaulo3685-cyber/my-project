window.cursoMM = {
  cursos: {},
  NOTA_FINAL: 70,
  DIAS_REVISAO: [1, 3, 7],

  chave: (id, etapa) => `${id}--${etapa}`,
  feita(t, id, etapa) { return !!t.aulas[this.chave(id, etapa)]; },
  nota(t, id, etapa) { const n = t.testes[this.chave(id, etapa)]; return Number.isInteger(n) ? n : null; },
  proxima(c, t, id) { return c.etapas.find(e => !this.feita(t, id, e.id)) || null; },

  marcar(id, etapa, nota) {
    const t = lerTrilha(), k = this.chave(id, etapa);
    if (!t.aulas[k]) t.aulas[k] = Date.now();
    if (Number.isInteger(nota)) t.testes[k] = Math.max(t.testes[k] || 0, nota);
    salvarTrilha(t);
  },

  // Erros e andamento ficam no aparelho, separados por conta.
  lerGuardado(nome) {
    try { return JSON.parse(ler(`mm_curso_${nome}_${usuarioLogado ? usuarioLogado.id : 'visita'}`)) || {}; } catch (e) { return {}; }
  },
  guardarNo(nome, dados) { guardar(`mm_curso_${nome}_${usuarioLogado ? usuarioLogado.id : 'visita'}`, JSON.stringify(dados)); },
  diaDaqui(n) { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d.getTime(); },
  anotar(id, ref, acertou, revisando) {
    if (!ref || ref.startsWith('teste.')) return;
    const erros = this.lerGuardado('erros'), c = erros[id] = erros[id] || {};
    if (!acertou) c[ref] = { p: 0, em: this.diaDaqui(this.DIAS_REVISAO[0]) };
    else if (revisando && c[ref]) {
      const p = c[ref].p + 1;
      if (p >= this.DIAS_REVISAO.length) delete c[ref]; else c[ref] = { p, em: this.diaDaqui(this.DIAS_REVISAO[p]) };
    } else return;
    this.guardarNo('erros', erros);
  },
  paraRevisar(id) {
    const c = this.lerGuardado('erros')[id] || {}, banco = this.cursos[id].banco;
    const todas = Object.entries(c).filter(([ref]) => banco[ref]);
    const hoje = todas.filter(([, x]) => x.em <= Date.now()).map(([ref]) => ref);
    return { hoje, total: todas.length, proxima: hoje.length || !todas.length ? null : Math.min(...todas.map(([, x]) => x.em)) };
  },
  cartaoRevisao(id) {
    const { hoje, total, proxima } = this.paraRevisar(id);
    if (!total) return '';
    if (hoje.length) return `<div class="cr-revisar"><div><b>🔁 Revisão de hoje: ${hoje.length} ${hoje.length === 1 ? 'questão' : 'questões'}</b><small>São as que você errou. Tentar de novo depois de um tempo é o que faz fixar.</small></div>
      <button class="acao" onclick="cursoMM.revisarErros('${id}')">Revisar agora</button></div>`;
    const dias = Math.round((proxima - this.diaDaqui(0)) / 864e5);
    return `<p class="pista" style="margin:0">🔁 ${total === 1 ? '1 questão que você errou volta' : `${total} questões que você errou voltam`} para revisão ${dias <= 1 ? 'amanhã' : `em ${dias} dias`}, neste aparelho.</p>`;
  },
  revisarErros(id) {
    const { hoje } = this.paraRevisar(id), banco = this.cursos[id].banco;
    if (!hoje.length) return this.abrir(id);
    this.parar();
    this.lista(id, { id: 'revisar', tipo: 'revisar', grupo: 'Revisão', nome: 'As que você errou', sobre: 'Acertou, ela volta em 3 e depois em 7 dias. Errou, volta amanhã.', questoes: hoje.map(ref => banco[ref]) });
  },

  abrir(id) {
    if (!/^[a-z0-9-]+$/.test(id)) return;
    const c = this.cursos[id], t = lerTrilha(), tela = document.getElementById('tela-aula');
    this.parar();
    window.scrollTo(0, 0);
    const feitas = c.etapas.filter(e => this.feita(t, id, e.id)).length, total = c.etapas.length;
    const minutos = c.etapas.reduce((s, e) => s + (e.min || 0), 0);
    const prox = this.proxima(c, t, id);
    const grupos = [...new Set(c.etapas.map(e => e.grupo))];
    const pct = Math.round(100 * feitas / total);
    tela.innerHTML = `<article class="aula cr">
      <button class="acao discreta pequena" style="align-self:flex-start;margin:0" onclick="irPara('trilha')">← Voltar para a trilha</button>
      <header class="cr-topo">
        <div class="au-trilha">${c.rotulo}</div>
        <h1>${c.titulo}</h1>
        <p class="au-abre">${c.abre}</p>
        <div class="cr-resumo">
          <div class="cr-anel" style="--p:${pct}"><b>${pct}%</b></div>
          <div><b>${feitas} de ${total} etapas</b><small>cerca de ${String(Math.round(minutos / 6) / 10).replace('.', ',')} h de estudo · ${c.etapas.filter(e => e.questoes).reduce((s, e) => s + e.questoes.length, 0)} questões</small></div>
          ${prox ? `<button class="acao" onclick="cursoMM.etapa('${id}','${prox.id}')">${feitas ? 'Continuar' : 'Começar'}</button>`
                 : `<span class="cr-selo-ok">✓ Assunto concluído</span>`}
        </div>
      </header>
      ${this.cartaoRevisao(id)}
      ${grupos.map(g => `<section class="cr-grupo"><h2>${g}</h2><ol class="cr-etapas">${c.etapas.filter(e => e.grupo === g).map(e => {
        const ok = this.feita(t, id, e.id), n = this.nota(t, id, e.id), atual = prox && prox.id === e.id;
        const meta = e.questoes ? `${e.questoes.length} questões${n !== null ? ` · melhor: ${n}%` : ''}` : `${e.min} min`;
        return `<li><button class="cr-etapa${ok ? ' ok' : ''}${atual ? ' atual' : ''}" onclick="cursoMM.etapa('${id}','${e.id}')">
          <span class="cr-bola">${ok ? '✓' : e.icone}</span><span class="cr-nome"><b>${e.nome}</b><small>${meta}</small></span><i>›</i></button></li>`;
      }).join('')}</ol></section>`).join('')}
      <p class="pista">${usuarioLogado ? 'Seu progresso fica salvo na sua conta.' : 'Sem conta, o progresso fica só neste aparelho.'}</p>
    </article>`;
  },

  etapa(id, etapaId) {
    if (!/^[a-z0-9-]+$/.test(id) || !/^[a-z0-9-]+$/.test(etapaId)) return;
    const c = this.cursos[id], e = c.etapas.find(x => x.id === etapaId);
    this.parar();
    window.scrollTo(0, 0);
    if (e.tipo === 'aula') { cursoNaBase = id; return abrirAula(id); }
    if (e.questoes && e.tipo !== 'revisao') return this.lista(id, e);
    return this.capitulo(id, e);
  },
  depois(id, etapaId) {
    const c = this.cursos[id], i = c.etapas.findIndex(x => x.id === etapaId);
    return i < 0 ? null : c.etapas[i + 1] || null;
  },
  barra(id, e) {
    const c = this.cursos[id], i = c.etapas.findIndex(x => x.id === e.id);
    return `<div class="cr-barra"><button class="acao discreta pequena" onclick="cursoMM.abrir('${id}')">← ${c.titulo}</button>
      <span>${i < 0 ? e.grupo : `Etapa ${i + 1} de ${c.etapas.length}`}</span></div>`;
  },
  rodape(id, e, rotulo = '✓ Concluir e seguir') {
    const prox = this.depois(id, e.id);
    return `<section class="au-bloco cr-fim"><p class="au-fim">
      <button type="button" class="au-seguir" onclick="cursoMM.concluirEtapa('${id}','${e.id}')">${rotulo}${prox ? ` →` : ''}</button>
      <button type="button" class="au-seguir au-seguir-leve" onclick="cursoMM.abrir('${id}')">Ver todas as etapas</button></p></section>`;
  },
  concluirEtapa(id, etapaId) {
    this.marcar(id, etapaId);
    const prox = this.depois(id, etapaId);
    if (prox) this.etapa(id, prox.id); else this.abrir(id);
  },

  async capitulo(id, e) {
    const tela = document.getElementById('tela-aula');
    tela.innerHTML = '<p class="pista">Abrindo…</p>';
    let html;
    const rev = e.tipo === 'revisao' && this.cursos[id].revisao;
    if (rev) html = this.htmlRevisao(this.cursos[id], rev);
    else if (this.cursos[id].paginas?.[e.id]) html = this.cursos[id].paginas[e.id];
    else try { html = await fetch(`aulas/cursos/${id}/${e.id}.html`).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); }); }
    catch (erro) { tela.innerHTML = `<p class="pista">Não consegui abrir agora. Confira a internet.</p><button class="acao" onclick="cursoMM.etapa('${id}','${e.id}')">Tentar de novo</button>`; return; }
    tela.innerHTML = `<article class="aula cr-capitulo">${this.barra(id, e)}${html}${e.tipo === 'revisao' ? '<div id="cr-teste-final"></div>' : this.rodape(id, e)}</article>`;
    const raiz = tela.firstElementChild;
    aulasMM.teste(raiz);
    const fn = this.cursos[id].capitulos?.[e.id], paradas = [];
    if (fn) paradas.push(fn(raiz));
    const filmes = this.cursos[id].filmes || {};
    raiz.querySelectorAll('[data-filme]').forEach(el => { if (filmes[el.dataset.filme]) paradas.push(aulasMM.filme(el, filmes[el.dataset.filme])); });
    this.pararCap = () => paradas.forEach(p => { if (typeof p === 'function') p(); });
    if (e.tipo === 'revisao') this.lista(id, e, raiz.querySelector('#cr-teste-final'));
  },

  // Mostra dentro da resolução a simulação do capítulo, já no ponto da questão, sem tirar o aluno da lista.
  simNaResolucao(caixa, id, q) {
    const c = this.cursos[id], [nome, ponto] = q.sim || [], molde = document.createElement('template');
    const cap = nome ? [q.cap, ...Object.keys(c.paginas)].find(k => c.paginas[k]?.includes(`data-sim="${nome}"`)) : q.cap;
    molde.innerHTML = c.paginas?.[cap] || '';
    const sim = molde.content.querySelector(nome ? `[data-sim="${nome}"]` : '.cr-sim');
    if (!sim || !c.capitulos[cap]) return false;
    caixa.replaceChildren(sim);
    const parar = c.capitulos[cap](caixa, ponto);
    this.pararCap = typeof parar === 'function' ? parar : null;
    return true;
  },
  perguntarNaComunidade(id, q) {
    if (!usuarioLogado) return abrirConta('entrar');
    const limpo = document.createElement('div');
    limpo.innerHTML = q.t.replace(/<\/p>|<br>/g, ' ');
    abrirPerguntar();
    areaNovaPergunta = this.cursos[id].area || null;
    desenharAreasPerguntar();
    document.getElementById('titulo-pergunta').value = `Dúvida em ${this.cursos[id].titulo}: `;
    document.getElementById('texto-pergunta').value = `${q.fonte ? q.fonte + '\n' : ''}${limpo.textContent.trim().replace(/\s+/g, ' ')}\n\n${q.a.map((a, k) => { limpo.innerHTML = a; return `${'ABCDE'[k]}) ${limpo.textContent}`; }).join('\n')}`.slice(0, 1900);
  },

  lista(id, e, dentro = null, soEstas = null) {
    const tela = dentro || document.getElementById('tela-aula');
    const ordem = soEstas || e.questoes.map((_, k) => k);
    const final = e.tipo === 'revisao', diagnostico = e.tipo === 'diagnostico', revisando = e.tipo === 'revisar';
    const estado = { i: 0, acertos: 0, erradas: [], respondeu: false };
    const kGuarda = !dentro && !soEstas && e.tipo === 'lista' ? this.chave(id, e.id) : null;
    const guardarAndamento = dados => {
      if (!kGuarda) return;
      const tudo = this.lerGuardado('andamento');
      if (dados) tudo[kGuarda] = dados; else delete tudo[kGuarda];
      this.guardarNo('andamento', tudo);
    };
    const antes = kGuarda && this.lerGuardado('andamento')[kGuarda];
    if (antes && antes.n === ordem.length && antes.i > 0) Object.assign(estado, { i: antes.i, acertos: antes.acertos, erradas: antes.erradas, voltou: true });
    const embaralhar = q => {
      const idx = q.a.map((_, k) => k);
      if (!q.fixa) for (let k = idx.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [idx[k], idx[j]] = [idx[j], idx[k]]; }
      return idx;
    };
    const letras = 'ABCDE';
    const desenhar = () => {
      this.parar();
      const k = ordem[estado.i], q = e.questoes[k], idx = embaralhar(q);
      estado.idx = idx; estado.respondeu = false; estado.dicas = 0;
      const topo = dentro ? `<h2>📝 Teste final</h2><p class="pista" style="margin:0">${ordem.length} questões · conclui o assunto com ${this.NOTA_FINAL}% ou mais.</p>` : this.barra(id, e) + `<header><div class="au-trilha">${e.grupo}</div><h1>${e.nome}</h1>${e.sobre ? `<p class="au-abre">${e.sobre}</p>` : ''}</header>`;
      const corpo = `<div class="cr-quiz">
        <div class="cr-quiz-topo"><span>Questão ${estado.i + 1} de ${ordem.length}</span><span>${estado.acertos} ${estado.acertos === 1 ? 'acerto' : 'acertos'}</span></div>
        <div class="au-barra"><i style="width:${Math.round(100 * estado.i / ordem.length)}%"></i></div>
        ${q.fonte ? `<div class="cr-fonte">${q.fonte}</div>` : q.nivel ? `<div class="cr-fonte">${q.nivel}</div>` : ''}
        ${estado.voltou ? '<p class="pista cr-voltou">Você parou aqui. <button type="button" data-recomecar>Recomeçar do início</button></p>' : ''}
        <div class="cr-enunciado">${q.t}</div>
        <div class="cr-alts">${idx.map((orig, pos) => `<button type="button" class="au-alt cr-alt" data-pos="${pos}"><b>${letras[pos]}</b><span>${q.a[orig]}</span></button>`).join('')}</div>
        ${q.d ? '<div class="cr-dicas"><ol hidden></ol><button type="button" class="acao discreta pequena" data-dica>💡 Quero uma dica (1 de 4)</button></div>' : ''}
        <div class="cr-resolucao" hidden></div>
      </div>`;
      if (dentro) tela.innerHTML = `<section class="au-bloco">${topo}${corpo}</section>`;
      else tela.innerHTML = `<article class="aula cr-capitulo">${topo}${corpo}</article>`;
      tela.querySelectorAll('.cr-alt').forEach(b => b.addEventListener('click', () => responder(Number(b.dataset.pos))));
      tela.querySelector('[data-dica]')?.addEventListener('click', () => dica(q));
      tela.querySelector('[data-recomecar]')?.addEventListener('click', () => { guardarAndamento(null); this.lista(id, e); });
      estado.voltou = false;
      if (!dentro) window.scrollTo(0, 0);
    };
    const dica = q => {
      const degraus = [['O objetivo', q.d[0]], ['A ideia', q.d[1]], ['O primeiro passo', q.r[0]], ['A resposta', `É a letra ${letras[estado.idx.indexOf(q.c)]}. Antes de marcar, explique para você mesmo por que ela está certa.`]];
      const lista = tela.querySelector('.cr-dicas ol'), botao = tela.querySelector('[data-dica]'), [nome, texto] = degraus[estado.dicas++];
      lista.hidden = false;
      lista.insertAdjacentHTML('beforeend', `<li><b>${nome}:</b> ${texto}</li>`);
      if (estado.dicas === degraus.length) botao.remove();
      else botao.textContent = estado.dicas === 3 ? '💡 Ver a resposta (4 de 4)' : `💡 Mais uma dica (${estado.dicas + 1} de 4)`;
    };
    const responder = pos => {
      if (estado.respondeu) return;
      estado.respondeu = true;
      const k = ordem[estado.i], q = e.questoes[k], certaPos = estado.idx.indexOf(q.c), acertou = pos === certaPos, sozinho = acertou && estado.dicas < 4;
      if (sozinho) estado.acertos++; else estado.erradas.push(k);
      this.anotar(id, q.ref, sozinho, revisando);
      guardarAndamento({ i: estado.i + 1, acertos: estado.acertos, erradas: estado.erradas, n: ordem.length });
      tela.querySelector('[data-dica]')?.remove();
      const alts = tela.querySelectorAll('.cr-alt');
      alts.forEach((b, p) => { b.disabled = true; if (p === certaPos) b.classList.add('au-certa'); else if (p === pos) b.classList.add('au-errada'); });
      const res = tela.querySelector('.cr-resolucao');
      res.hidden = false;
      const erro = !acertou && q.e && q.e[estado.idx[pos]], temSim = q.cap && this.cursos[id].capitulos[q.cap];
      res.innerHTML = `<p class="cr-veredito ${acertou ? 'sim' : 'nao'}">${sozinho ? '✓ Acertou!' : acertou ? '✓ Certo, com a resposta à vista. Ela volta na revisão.' : `✗ A certa é a ${letras[certaPos]}.`}</p>
        ${erro ? `<p class="cr-armadilha"><b>O que aconteceu:</b> ${erro}</p>` : ''}
        <h3>Resolução</h3><ol class="au-passos">${q.r.map(p => `<li>${p}</li>`).join('')}</ol>
        ${q.armadilha ? `<p class="cr-armadilha"><b>Armadilha:</b> ${q.armadilha}</p>` : ''}
        <div class="cr-ajudas">${temSim ? `<button type="button" class="acao discreta pequena" data-ver-sim>🔬 Ver na simulação</button>` : ''}
          <button type="button" class="acao discreta pequena" data-duvida>💬 Perguntar na Comunidade</button></div>
        <div class="cr-sim-aqui" hidden></div>
        <button type="button" class="acao cr-proxima">${estado.i + 1 < ordem.length ? 'Próxima questão →' : 'Ver resultado'}</button>`;
      res.querySelector('[data-duvida]').addEventListener('click', () => this.perguntarNaComunidade(id, q));
      res.querySelector('[data-ver-sim]')?.addEventListener('click', ev => {
        const caixa = res.querySelector('.cr-sim-aqui');
        caixa.hidden = false;
        if (this.simNaResolucao(caixa, id, q)) caixa.scrollIntoView({ behavior: aulasMM.calmo ? 'auto' : 'smooth', block: 'nearest' });
        ev.target.remove();
      });
      res.querySelector('.cr-proxima').addEventListener('click', () => { estado.i++; estado.i < ordem.length ? desenhar() : fim(); });
      res.scrollIntoView({ behavior: aulasMM.calmo ? 'auto' : 'smooth', block: 'nearest' });
    };
    const fim = () => {
      this.parar();
      guardarAndamento(null);
      const pct = Math.round(100 * estado.acertos / ordem.length);
      const inteira = !soEstas && !revisando;
      if (inteira) {
        if (final) { if (pct >= this.NOTA_FINAL) { this.marcar(id, e.id, pct); const t = lerTrilha(); if (!t.aulas[id]) { t.aulas[id] = Date.now(); salvarTrilha(t); } } else { const t = lerTrilha(); t.testes[this.chave(id, e.id)] = Math.max(t.testes[this.chave(id, e.id)] || 0, pct); salvarTrilha(t); } }
        else this.marcar(id, e.id, pct);
      }
      const prox = this.depois(id, e.id);
      const fracos = diagnostico ? [...new Set(estado.erradas.map(k => e.questoes[k].cap))].map(cap => this.cursos[id].etapas.find(x => x.id === cap)) : [];
      const frase = revisando ? 'Revisão feita. As que você acertou voltam daqui a mais dias; as que errou, amanhã.'
        : diagnostico ? (fracos.length ? 'Isto não vale nota: serve para mostrar por onde ir. Dê mais atenção a estes capítulos:' : 'Você já conhece a base. Faça os capítulos mais rápido, ou vá direto para o Nível 2 e volte se precisar.')
        : final ? (pct >= this.NOTA_FINAL ? `Assunto concluído! Você domina ${this.cursos[id].titulo.toLowerCase()} no nível do ENEM.` : `Faltou pouco: são ${this.NOTA_FINAL}% para concluir. Revise o resumo acima e tente de novo.`)
        : pct >= 80 ? 'Mandou muito bem.' : pct >= 50 ? 'Bom caminho. Refaça as que errou: é aí que a nota sobe.' : 'Volte aos capítulos e tente de novo, sem pressa.';
      const html = `<div class="cr-quiz cr-resultado">
        <div class="cr-anel grande" style="--p:${pct}"><b>${pct}%</b></div>
        <p class="cr-placar"><b>${estado.acertos} de ${ordem.length}</b> ${soEstas ? '(refazendo as que errou)' : ''}</p>
        <p>${frase}</p>
        ${fracos.length ? `<div class="cr-ajudas">${fracos.map(x => `<button type="button" class="acao discreta pequena" onclick="cursoMM.etapa('${id}','${x.id}')">${x.icone} ${x.nome}</button>`).join('')}</div>` : ''}
        <div class="au-fim">
          ${estado.erradas.length && !diagnostico && !revisando ? `<button type="button" class="au-seguir au-seguir-leve" data-refazer>Refazer as ${estado.erradas.length} que errei</button>` : ''}
          ${final ? (pct >= this.NOTA_FINAL ? `<button type="button" class="au-seguir" onclick="irPara('trilha')">Voltar para a trilha</button>` : `<button type="button" class="au-seguir" data-de-novo>Tentar de novo</button>`)
                  : prox ? `<button type="button" class="au-seguir" onclick="cursoMM.etapa('${id}','${prox.id}')">Próxima etapa →</button>` : ''}
          <button type="button" class="au-seguir au-seguir-leve" onclick="cursoMM.abrir('${id}')">Ver todas as etapas</button>
        </div></div>`;
      if (dentro) tela.innerHTML = `<section class="au-bloco"><h2>📝 Teste final</h2>${html}</section>`;
      else tela.innerHTML = `<article class="aula cr-capitulo">${this.barra(id, e)}<header><div class="au-trilha">${e.grupo}</div><h1>${e.nome}</h1></header>${html}</article>`;
      tela.querySelector('[data-refazer]')?.addEventListener('click', () => this.lista(id, e, dentro, estado.erradas.slice()));
      tela.querySelector('[data-de-novo]')?.addEventListener('click', () => this.lista(id, e, dentro));
      if (final && pct >= this.NOTA_FINAL) mostrarXp('Assunto concluído! ✓');
    };
    if (estado.i < ordem.length) desenhar(); else fim();
  },

  htmlRevisao(c, r) {
    const pos = [[10, 30, 110], [430, 30, 530], [0, 160, 90], [460, 160, 550], [10, 290, 110], [430, 290, 530]];
    const larg = (i) => (i === 2 || i === 3 ? 180 : 200);
    const nos = r.mapa.slice(0, 6).map(([t, sub], i) => { const [x, y, cx] = pos[i]; return `<rect class="cx" x="${x}" y="${y}" width="${larg(i)}" height="60" rx="14"/><text x="${cx}" y="${y + 25}" text-anchor="middle">${t}</text><text x="${cx}" y="${y + 46}" text-anchor="middle" style="font-weight:500">${sub}</text>`; }).join('');
    const w = Math.max(150, r.centro.length * 11 + 30);
    return `<header><div class="au-trilha">Fechar · Revisão</div><h1>${c.titulo} em uma página</h1>
      <p class="au-abre">Tudo o que você viu, organizado para revisar antes da prova. Depois, o teste final conclui o assunto.</p></header>
      <section class="cr-sim" aria-label="Mapa mental"><h3>Mapa mental</h3>
      <svg class="cr-mapa" viewBox="0 0 640 380" role="img" aria-label="${r.centro} no centro, ligado a: ${r.mapa.map(m => m[0]).join(', ')}">
        <line x1="320" y1="190" x2="110" y2="60"/><line x1="320" y1="190" x2="530" y2="60"/><line x1="320" y1="190" x2="90" y2="190"/>
        <line x1="320" y1="190" x2="550" y2="190"/><line x1="320" y1="190" x2="110" y2="320"/><line x1="320" y1="190" x2="530" y2="320"/>
        <rect class="cx-centro" x="${320 - w / 2}" y="165" width="${w}" height="50" rx="25"/><text class="tx-centro" x="320" y="196" text-anchor="middle">${r.centro}</text>${nos}
      </svg></section>
      <section class="au-bloco"><h2>Resumo</h2><div class="au-rolar"><table class="au-tabela"><tr><th>Situação</th><th>O que fazer</th></tr>
        ${r.resumo.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table></div></section>
      <section class="au-bloco"><h2>As armadilhas que mais derrubam</h2><ul class="au-pegadinhas">${r.armadilhas.map(x => `<li>${x}</li>`).join('')}</ul></section>`;
  },

  definir(id, d) {
    const banco = {};
    const guardarNoBanco = (lista, letra) => (lista || []).forEach((x, k) => { x.ref = x.ref || `${letra}.${k}`; });
    guardarNoBanco(d.teste, 'teste'); guardarNoBanco(d.basico, 'n1'); guardarNoBanco(d.enem, 'n2'); guardarNoBanco(d.dificil, 'n3'); guardarNoBanco(d.reais, 'enem'); guardarNoBanco(d.final, 'final');
    const L = (q, nivel) => q.map(x => ({ ...x, nivel }));
    // Lista longa vira partes: d.partes = { n1: [[10, 'nome da parte'], ...] }.
    const nivel = (nid, icone, nome, sobre, min, questoes) => {
      const partes = d.partes?.[nid];
      if (!partes) return [{ id: nid, tipo: 'lista', grupo: 'Praticar', icone, nome, sobre, min, questoes }];
      let de = 0;
      return partes.map(([n, parte], k) => { const qs = questoes.slice(de, de += n); return { id: k ? `${nid}-${k + 1}` : nid, tipo: 'lista', grupo: 'Praticar', icone, nome: `${nome} · ${parte}`, sobre, min: Math.round(n * min / 10), questoes: qs }; });
    };
    this.cursos[id] = {
      banco, area: d.area,
      rotulo: d.rotulo, titulo: d.titulo, abre: d.abre, capitulos: d.sims || {}, filmes: d.filmes || {}, revisao: d.revisao, paginas: d.paginas,
      etapas: [
        ...(d.teste ? [{ id: 'teste', tipo: 'diagnostico', grupo: 'Começar', icone: '🧭', nome: 'Teste rápido: por onde ir', sobre: 'Não vale nota. Responda o que souber: no fim, você vê em quais capítulos prestar mais atenção.', min: 5, questoes: d.teste }] : []),
        { id: 'base', tipo: 'aula', grupo: 'Aprender', icone: d.icone || '▶️', nome: 'Base: a aula interativa', min: 12 },
        ...d.caps.map(([cid, icone, nome, min]) => ({ id: cid, tipo: 'capitulo', grupo: 'Aprender', icone, nome, min: min || 15 })),
        ...nivel('n1', '🟢', 'Nível 1 · Básico', 'Para fixar o essencial.', 15, L(d.basico, 'Básico')),
        ...nivel('n2', '🟡', 'Nível 2 · ENEM', 'No estilo e na dificuldade média do ENEM.', 22, L(d.enem, 'Nível ENEM')),
        ...nivel('n3', '🔴', 'Nível 3 · ENEM difícil', 'As que separam as notas altas.', 25, L(d.dificil, 'ENEM difícil')),
        ...(d.reais && d.reais.length ? [{ id: 'enem', tipo: 'lista', grupo: 'ENEM de verdade', icone: '📄', nome: 'Questões reais do ENEM', sobre: `${d.reais.length} ${d.reais.length === 1 ? 'questão' : 'questões'} das provas do INEP, com resolução passo a passo.`, min: Math.max(10, d.reais.length * 4), questoes: d.reais }] : []),
        { id: 'final', tipo: 'revisao', grupo: 'Fechar', icone: '🏁', nome: 'Revisão e teste final', min: 20, questoes: d.final }
      ]
    };
    this.cursos[id].etapas.forEach(e => { if (e.questoes && e.tipo !== 'diagnostico') e.questoes.forEach(q => { banco[q.ref] = banco[q.ref] || q; }); });
  },
  real(fonte, t, a, c, r, armadilha) {
    return { fonte, fixa: true, t: t.split('\n\n').map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join(''), a, c, r, armadilha };
  },

  kit() {
    const { ator, por } = aulasMM;
    const N = (t, cls = '') => `<span class="au-numero ${cls}">${t}</span>`;
    const COR = { azul: '#3f87c9', verde: '#2f9e6a', vermelho: '#c94b4b', amarelo: '#c9971d', roxo: '#8a55c9', cinza: '#7d7d84' };
    const barra = (p, txt, x, y, larg, cor, alto = 26) => {
      const b = ator(p, txt, x, y, 'au-barra-filme');
      b.style.cssText += `;width:${larg}%;height:${alto}px;line-height:${alto}px;background:${cor};transform:translate(0,-50%)`;
      return b;
    };
    const largura = (b, larg, txt, cor) => { b.style.width = larg + '%'; if (txt !== undefined) por(b, { html: txt }); if (cor) b.style.background = cor; };
    const grade = (p, x, y, cel = 11, n = 10) => ator(p, `<div class="au-grade-filme" style="grid-template-columns:repeat(${n}, var(--au-cel));--au-cel:${cel}px;gap:2px">${'<b></b>'.repeat(n * n)}</div>`, x, y);
    const pinta = (g, teste, cls = 'au-on', passo = 18) => [...g.querySelectorAll('b')].forEach((c, k) => { if (teste(k)) setTimeout(() => { c.className = cls; }, (aulasMM.calmo ? 0 : k * passo)); });
    const texto = (p, t, x, y, cls = 'au-medio') => ator(p, N(t, cls), x, y);
    const some = el => por(el, { o: 0 });
    const br = (n, c = 2) => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: c });
    return { ator, por, N, COR, barra, largura, grade, pinta, texto, some, br };
  },

  // Peças de texto, botões e questões que os cursos completos dividem.
  pecas() {
    const { COR, br } = this.kit();
    const botoes = (nome, lista) => `<div class="au-atalhos" role="group" aria-label="${nome}">${lista.map(([v, t]) => `<button type="button" data-${nome}="${v}">${t}</button>`).join('')}</div>`;
    const T = (x, y, t, { s = 13, p = 600, cor = 'var(--texto)', a = 'start' } = {}) => `<text x="${x}" y="${y}" text-anchor="${a}" style="font-size:${s}px;font-weight:${p};fill:${cor}">${t}</text>`;
    const bloco = titulo => h => `<section class="au-bloco"><h2>${titulo}</h2>${h}</section>`;
    return {
      COR, botoes, bloco,
      br: (n, c) => br(n, c).replace(/\./g, '\u00a0'),
      $: (raiz, id) => raiz.querySelector('#' + id),
      perg: (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque.replace(/"/g, '&quot;')}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`,
      lembra: bloco('Antes de começar, sem olhar'),
      confira: bloco('Confira se entendeu'),
      porque: (p, r) => `<details class="cr-porque"><summary>${p}</summary><p>${r}</p></details>`,
      lista: itens => `<ul class="au-pegadinhas">${itens.map(x => `<li>${x}</li>`).join('')}</ul>`,
      passos: itens => `<ol class="au-passos">${itens.map(x => `<li>${x}</li>`).join('')}</ol>`,
      tabela: linhas => `<div class="au-rolar"><table class="au-tabela">${linhas.map((l, i) => `<tr>${l.map(c => i ? `<td>${c}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</table></div>`,
      ctl: (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`,
      trio: ids => `<div class="cr-trio">${ids.map(([id, rot]) => `<div><small>${rot}</small><span class="cr-num" id="${id}" style="font-size:20px"></span></div>`).join('')}</div>`,
      recado: id => `<div class="au-recado" id="${id}" aria-live="polite"></div>`,
      ideia: h => `<p class="cr-ideia"><b>Ideia-chave:</b> ${h}</p>`,
      sim: (nome, titulo, pista, h) => `<section class="cr-sim" data-sim="${nome}" aria-label="${titulo}"><h3>${titulo}</h3><p class="pista">${pista}</p>${h}</section>`,
      topo: (n, titulo, abre) => `<header><div class="au-trilha">Aprender · Capítulo ${n}</div><h1>${titulo}</h1><p class="au-abre">${abre}</p></header>`,
      fig: (id, l, a, rot) => `<svg id="${id}" class="cr-fig" viewBox="0 0 ${l} ${a}" role="img" aria-label="${rot}"></svg>`,
      escolher: (raiz, nome, valor) => raiz.querySelectorAll(`[data-${nome}]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[nome] === String(valor)))),
      // Texto de figura com estilo próprio, porque o CSS das aulas muda o tamanho do texto em SVG.
      tx: T,
      // Gráfico simples de 340 por 185: x e y vão de 0 a 1 dentro dos eixos.
      eixos: (x, y) => `<path d="M34 14V155H332" fill="none" stroke="var(--texto-fraco)" stroke-width="1.5"/>${T(332, 171, x, { s: 11, a: 'end', cor: 'var(--texto-fraco)' })}${T(38, 12, y, { s: 11, cor: 'var(--texto-fraco)' })}`,
      linha: (f, cor, extra = '', ate = 1) => {
        const p = [];
        for (let k = 0; k <= 80; k++) { const v = f(ate * k / 80); if (v > 1.05) break; p.push(`${(34 + 296 * ate * k / 80).toFixed(1)},${(155 - 135 * Math.max(0, v)).toFixed(1)}`); }
        return `<polyline fill="none" stroke="${cor}" stroke-width="2.6" ${extra} points="${p.join(' ')}"/>`;
      },
      ponto: (x, y, cor) => `<circle cx="${(34 + 296 * x).toFixed(1)}" cy="${(155 - 135 * Math.min(1.03, y)).toFixed(1)}" r="6" fill="${cor}" stroke="var(--superficie)" stroke-width="2"/>`,
      nivel: (y, cor, rot) => `<path d="M34 ${155 - 135 * y}H332" stroke="${cor}" stroke-dasharray="6 4"/>${T(330, 150 - 135 * y, rot, { s: 11, a: 'end', cor })}`,
      marca: (x, cor) => `<path d="M${34 + 296 * x} 16V155" stroke="${cor}" stroke-width="2"/>`,
      legendas: itens => itens.map(([t, cor], i) => T(170 + (i - (itens.length - 1) / 2) * 290 / itens.length, 184, '● ' + t, { s: 12, a: 'middle', cor })).join(''),
      // Barras verticais: itens = [rótulo, valor de 0 a 1, texto do valor, cor].
      barras: itens => itens.map(([rot, v, t, cor], i) => { const c = 340 * (i + 0.5) / itens.length, l = Math.min(62, 240 / itens.length); return `<rect x="${c - l / 2}" y="${(150 - 125 * v).toFixed(1)}" width="${l}" height="${(125 * v).toFixed(1)}" rx="5" fill="${cor}"/>${T(c, 144 - 125 * v, t, { a: 'middle' })}${T(c, 167, rot, { s: 12, a: 'middle', p: 500 })}`; }).join(''),
      // Junta os controles de uma simulação: lê os valores, mostra ao lado e redesenha.
      ligar: (raiz, ids, desenhar, ponto, botoes) => {
        const c = ids.map(k => raiz.querySelector('#' + k));
        if (Array.isArray(ponto)) c.forEach((x, i) => { if (ponto[i] !== undefined) x.value = ponto[i]; });
        // Três palavras longas não cabem lado a lado no celular: a letra do trio diminui junto.
        const maior = t => Math.max(...t.split(/\s/).map(w => w.length));
        const caber = () => raiz.querySelectorAll('.cr-trio').forEach(t => {
          const soma = [...t.children].reduce((n, d) => n + Math.max(4, maior(d.children[1].textContent), 0.75 * maior(d.children[0].textContent)), 0);
          t.querySelectorAll('.cr-num').forEach(x => { x.style.fontSize = Math.max(12, Math.min(20, Math.floor(20 * 22 / soma))) + 'px'; });
        });
        const f = () => {
          desenhar(...c.map(x => { raiz.querySelector(`#${x.id}-o`).textContent = (+x.value).toLocaleString('pt-BR'); return +x.value; }));
          caber();
        };
        const g = e => { for (const nome of Object.keys(botoes || {})) { const b = e.target.closest(`[data-${nome}]`); if (b) { botoes[nome](b.dataset[nome]); f(); } } };
        raiz.addEventListener('input', f);
        raiz.addEventListener('click', g);
        f();
        return () => { raiz.removeEventListener('input', f); raiz.removeEventListener('click', g); };
      },
      ouvir: (raiz, tipo, f) => { raiz.addEventListener(tipo, f); return () => raiz.removeEventListener(tipo, f); },
      // Questão própria: a certa vem primeiro (a lista embaralha); os erros seguem a ordem das outras quatro.
      Q: (cap, sim, t, a, r, d, erros, armadilha) => ({ cap, sim, t, a, c: 0, r, d, e: Object.fromEntries(erros.map((x, k) => [k + 1, x])), armadilha }),
      R: (cap, sim, d, q) => ({ ...q, cap, sim, d })
    };
  },

  parar() {
    if (this.pararCap) { try { this.pararCap(); } catch (e) {} this.pararCap = null; }
  }
};
