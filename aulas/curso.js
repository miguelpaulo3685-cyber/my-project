// Cursos das trilhas (pedido do Miguel, 04/12): um assunto deixa de ser uma aula só e vira um curso com
// profundidade de cursinho, sem perder o jeito interativo. Etapas:
//   Aprender  – a aula interativa de sempre (Base) e capítulos com teoria completa, cada um com uma simulação;
//   Praticar  – listas em 3 níveis (básico, ENEM, ENEM difícil), uma questão por vez, com resolução passo a passo;
//   ENEM      – questões reais de provas anteriores, resolvidas;
//   Fechar    – revisão (resumo e mapa) e teste final, que conclui o assunto na trilha.
// O conteúdo de cada curso fica em aulas/cursos/<id>/ (curso.js e um .html por capítulo) e só é baixado
// quando a pessoa abre o curso. O progresso de cada etapa vai para a trilha com o nome "<id>--<etapa>"
// (feita) e, nas listas, a melhor nota em porcentagem.
window.cursoMM = {
  cursos: {},
  NOTA_FINAL: 70, // % no teste final para concluir o assunto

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

  // ---------- tela do curso ----------
  abrir(id) {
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
      ${grupos.map(g => `<section class="cr-grupo"><h2>${g}</h2><ol class="cr-etapas">${c.etapas.filter(e => e.grupo === g).map(e => {
        const ok = this.feita(t, id, e.id), n = this.nota(t, id, e.id), atual = prox && prox.id === e.id;
        const meta = e.questoes ? `${e.questoes.length} questões${n !== null ? ` · melhor: ${n}%` : ''}` : `${e.min} min`;
        return `<li><button class="cr-etapa${ok ? ' ok' : ''}${atual ? ' atual' : ''}" onclick="cursoMM.etapa('${id}','${e.id}')">
          <span class="cr-bola">${ok ? '✓' : e.icone}</span><span class="cr-nome"><b>${e.nome}</b><small>${meta}</small></span><i>›</i></button></li>`;
      }).join('')}</ol></section>`).join('')}
      <p class="pista">${usuarioLogado ? 'Seu progresso fica salvo na sua conta.' : 'Sem conta, o progresso fica só neste aparelho.'}</p>
    </article>`;
  },

  // ---------- uma etapa ----------
  etapa(id, etapaId) {
    const c = this.cursos[id], e = c.etapas.find(x => x.id === etapaId);
    this.parar();
    window.scrollTo(0, 0);
    if (e.tipo === 'aula') { cursoNaBase = id; return abrirAula(id); }
    if (e.questoes && e.tipo !== 'revisao') return this.lista(id, e);
    return this.capitulo(id, e);
  },
  depois(id, etapaId) {
    const c = this.cursos[id], i = c.etapas.findIndex(x => x.id === etapaId);
    return c.etapas[i + 1] || null;
  },
  barra(id, e) {
    const c = this.cursos[id], i = c.etapas.findIndex(x => x.id === e.id);
    return `<div class="cr-barra"><button class="acao discreta pequena" onclick="cursoMM.abrir('${id}')">← ${c.titulo}</button>
      <span>Etapa ${i + 1} de ${c.etapas.length}</span></div>`;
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
    // Filminhos do capítulo: <div class="au-filme" data-filme="nome">, roteiro em cursos[id].filmes
    const filmes = this.cursos[id].filmes || {};
    raiz.querySelectorAll('[data-filme]').forEach(el => { if (filmes[el.dataset.filme]) paradas.push(aulasMM.filme(el, filmes[el.dataset.filme])); });
    this.pararCap = () => paradas.forEach(p => { if (typeof p === 'function') p(); });
    if (e.tipo === 'revisao') this.lista(id, e, raiz.querySelector('#cr-teste-final'));
  },

  // ---------- listas de questões: uma por vez, resolução passo a passo ----------
  lista(id, e, dentro = null, soEstas = null) {
    const tela = dentro || document.getElementById('tela-aula');
    const ordem = soEstas || e.questoes.map((_, k) => k);
    const final = e.tipo === 'revisao';
    const estado = { i: 0, acertos: 0, erradas: [], respondeu: false };
    const embaralhar = q => {
      const idx = q.a.map((_, k) => k);
      if (!q.fixa) for (let k = idx.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [idx[k], idx[j]] = [idx[j], idx[k]]; }
      return idx;
    };
    const letras = 'ABCDE';
    const desenhar = () => {
      const k = ordem[estado.i], q = e.questoes[k], idx = embaralhar(q);
      estado.idx = idx; estado.respondeu = false;
      const topo = dentro ? `<h2>📝 Teste final</h2><p class="pista" style="margin:0">${ordem.length} questões · conclui o assunto com ${this.NOTA_FINAL}% ou mais.</p>` : this.barra(id, e) + `<header><div class="au-trilha">${e.grupo}</div><h1>${e.nome}</h1>${e.sobre ? `<p class="au-abre">${e.sobre}</p>` : ''}</header>`;
      const corpo = `<div class="cr-quiz">
        <div class="cr-quiz-topo"><span>Questão ${estado.i + 1} de ${ordem.length}</span><span>${estado.acertos} ${estado.acertos === 1 ? 'acerto' : 'acertos'}</span></div>
        <div class="au-barra"><i style="width:${Math.round(100 * estado.i / ordem.length)}%"></i></div>
        ${q.fonte ? `<div class="cr-fonte">${q.fonte}</div>` : q.nivel ? `<div class="cr-fonte">${q.nivel}</div>` : ''}
        <div class="cr-enunciado">${q.t}</div>
        <div class="cr-alts">${idx.map((orig, pos) => `<button type="button" class="au-alt cr-alt" data-pos="${pos}"><b>${letras[pos]}</b><span>${q.a[orig]}</span></button>`).join('')}</div>
        <div class="cr-resolucao" hidden></div>
      </div>`;
      if (dentro) tela.innerHTML = `<section class="au-bloco">${topo}${corpo}</section>`;
      else tela.innerHTML = `<article class="aula cr-capitulo">${topo}${corpo}</article>`;
      tela.querySelectorAll('.cr-alt').forEach(b => b.addEventListener('click', () => responder(Number(b.dataset.pos))));
      if (!dentro) window.scrollTo(0, 0);
    };
    const responder = pos => {
      if (estado.respondeu) return;
      estado.respondeu = true;
      const k = ordem[estado.i], q = e.questoes[k], certaPos = estado.idx.indexOf(q.c), acertou = pos === certaPos;
      if (acertou) estado.acertos++; else estado.erradas.push(k);
      const alts = tela.querySelectorAll('.cr-alt');
      alts.forEach((b, p) => { b.disabled = true; if (p === certaPos) b.classList.add('au-certa'); else if (p === pos) b.classList.add('au-errada'); });
      const res = tela.querySelector('.cr-resolucao');
      res.hidden = false;
      res.innerHTML = `<p class="cr-veredito ${acertou ? 'sim' : 'nao'}">${acertou ? '✓ Acertou!' : `✗ A certa é a ${letras[certaPos]}.`}</p>
        <h3>Resolução</h3><ol class="au-passos">${q.r.map(p => `<li>${p}</li>`).join('')}</ol>
        ${q.armadilha ? `<p class="cr-armadilha"><b>Armadilha:</b> ${q.armadilha}</p>` : ''}
        <button type="button" class="acao cr-proxima">${estado.i + 1 < ordem.length ? 'Próxima questão →' : 'Ver resultado'}</button>`;
      res.querySelector('.cr-proxima').addEventListener('click', () => { estado.i++; estado.i < ordem.length ? desenhar() : fim(); });
      res.scrollIntoView({ behavior: aulasMM.calmo ? 'auto' : 'smooth', block: 'nearest' });
    };
    const fim = () => {
      const pct = Math.round(100 * estado.acertos / ordem.length);
      const inteira = !soEstas;
      if (inteira) {
        if (final) { if (pct >= this.NOTA_FINAL) { this.marcar(id, e.id, pct); const t = lerTrilha(); if (!t.aulas[id]) { t.aulas[id] = Date.now(); salvarTrilha(t); } } else { const t = lerTrilha(); t.testes[this.chave(id, e.id)] = Math.max(t.testes[this.chave(id, e.id)] || 0, pct); salvarTrilha(t); } }
        else this.marcar(id, e.id, pct);
      }
      const prox = this.depois(id, e.id);
      const frase = final ? (pct >= this.NOTA_FINAL ? `Assunto concluído! Você domina ${this.cursos[id].titulo.toLowerCase()} no nível do ENEM.` : `Faltou pouco: são ${this.NOTA_FINAL}% para concluir. Revise o resumo acima e tente de novo.`)
        : pct >= 80 ? 'Mandou muito bem.' : pct >= 50 ? 'Bom caminho. Refaça as que errou: é aí que a nota sobe.' : 'Volte aos capítulos e tente de novo, sem pressa.';
      const html = `<div class="cr-quiz cr-resultado">
        <div class="cr-anel grande" style="--p:${pct}"><b>${pct}%</b></div>
        <p class="cr-placar"><b>${estado.acertos} de ${ordem.length}</b> ${soEstas ? '(refazendo as que errou)' : ''}</p>
        <p>${frase}</p>
        <div class="au-fim">
          ${estado.erradas.length ? `<button type="button" class="au-seguir au-seguir-leve" data-refazer>Refazer as ${estado.erradas.length} que errei</button>` : ''}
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
    desenhar();
  },

  // Revisão gerada a partir dos dados (mapa mental com 6 ideias, tabela-resumo e armadilhas), sem arquivo .html.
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

  // Monta um curso no formato padrão: Base (aula interativa) + capítulos + 3 níveis + ENEM real + revisão.
  definir(id, d) {
    const L = (q, nivel) => q.map(x => ({ ...x, nivel }));
    this.cursos[id] = {
      rotulo: d.rotulo, titulo: d.titulo, abre: d.abre, capitulos: d.sims || {}, filmes: d.filmes || {}, revisao: d.revisao, paginas: d.paginas,
      etapas: [
        { id: 'base', tipo: 'aula', grupo: 'Aprender', icone: d.icone || '▶️', nome: 'Base: a aula interativa', min: 12 },
        ...d.caps.map(([cid, icone, nome, min]) => ({ id: cid, tipo: 'capitulo', grupo: 'Aprender', icone, nome, min: min || 15 })),
        { id: 'n1', tipo: 'lista', grupo: 'Praticar', icone: '🟢', nome: 'Nível 1 · Básico', sobre: 'Para fixar o essencial.', min: 15, questoes: L(d.basico, 'Básico') },
        { id: 'n2', tipo: 'lista', grupo: 'Praticar', icone: '🟡', nome: 'Nível 2 · ENEM', sobre: 'No estilo e na dificuldade média do ENEM.', min: 22, questoes: L(d.enem, 'Nível ENEM') },
        { id: 'n3', tipo: 'lista', grupo: 'Praticar', icone: '🔴', nome: 'Nível 3 · ENEM difícil', sobre: 'As que separam as notas altas.', min: 25, questoes: L(d.dificil, 'ENEM difícil') },
        ...(d.reais && d.reais.length ? [{ id: 'enem', tipo: 'lista', grupo: 'ENEM de verdade', icone: '📄', nome: 'Questões reais do ENEM', sobre: `${d.reais.length} ${d.reais.length === 1 ? 'questão' : 'questões'} das provas do INEP, com resolução passo a passo.`, min: Math.max(10, d.reais.length * 4), questoes: d.reais }] : []),
        { id: 'final', tipo: 'revisao', grupo: 'Fechar', icone: '🏁', nome: 'Revisão e teste final', min: 20, questoes: d.final }
      ]
    };
  },
  // Questão real do ENEM: texto em parágrafos, alternativas na ordem da prova.
  real(fonte, t, a, c, r, armadilha) {
    return { fonte, fixa: true, t: t.split('\n\n').map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join(''), a, c, r, armadilha };
  },

  // Peças dos filminhos, iguais em todos os cursos (aulasMM.filme): barras, grades de 100, textos.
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

  parar() {
    if (this.pararCap) { try { this.pararCap(); } catch (e) {} this.pararCap = null; }
  }
};
