// Aulas interativas (aba Aprender). Cada aula é um par de arquivos:
// aulas/<id>.html (o texto e os controles) e aulas/<id>.js, que registra
// aulasMM.aulas[id] = raiz => parar. O site só baixa a aula quando o aluno abre.
window.aulasMM = {
  aulas: {},
  calmo: matchMedia('(prefers-reduced-motion: reduce)').matches,
  br: (n, casas = 0) => Number(n).toFixed(casas).replace('.', ','),
  // Teste rápido: marca a certa e explica o porquê.
  teste(raiz) {
    raiz.querySelectorAll('.au-pergunta').forEach(p => {
      const certa = Number(p.dataset.certa), alts = [...p.querySelectorAll('.au-alt')], retorno = p.querySelector('.au-retorno');
      alts.forEach((b, i) => b.addEventListener('click', () => {
        alts.forEach(x => x.classList.remove('au-certa', 'au-errada'));
        b.classList.add(i === certa ? 'au-certa' : 'au-errada');
        if (i !== certa) alts[certa].classList.add('au-certa');
        retorno.textContent = (i === certa ? 'Isso! ' : 'Quase. ') + p.dataset.porque;
      }));
    });
  },

  // Filminho: uma animação que toca sozinha, em passos, com a legenda de cada passo
  // embaixo. Não dá para mexer (só pausar e voltar ao começo). Só anda quando está
  // na tela. roteiro = { montar(palco) => atores, passos: [[ms, legenda, atores => {...}], ...] }.
  // Devolve a função que para tudo.
  filme(el, roteiro) {
    el.innerHTML = '<div class="au-palco" aria-hidden="true"></div><div class="au-filme-rodape">'
      + '<button type="button" class="au-filme-botao" aria-label="Pausar">❚❚</button>'
      + '<p class="au-filme-legenda" aria-live="polite"></p><span class="au-filme-pontos"></span></div>';
    const palco = el.querySelector('.au-palco'), legenda = el.querySelector('.au-filme-legenda');
    const botao = el.querySelector('.au-filme-botao'), pontos = el.querySelector('.au-filme-pontos');
    const passos = roteiro.passos;
    pontos.innerHTML = passos.map(() => '<i></i>').join('');
    let i = 0, relogio = null, atores = null, pausado = false, visivel = false;
    function montar() {
      palco.classList.add('au-sem-transicao');
      palco.innerHTML = '';
      atores = roteiro.montar(palco);
      void palco.offsetWidth; // aplica a posição inicial sem animar
      palco.classList.remove('au-sem-transicao');
      i = 0;
    }
    function tocar() {
      clearTimeout(relogio);
      if (pausado || !visivel) return;
      if (i >= passos.length) { montar(); }
      const [ms, texto, acao] = passos[i];
      legenda.innerHTML = texto;
      [...pontos.children].forEach((p, k) => p.classList.toggle('au-aceso', k <= i));
      if (acao) acao(atores);
      i++;
      relogio = setTimeout(tocar, (aulasMM.calmo ? 1.4 : 1) * ms);
    }
    botao.addEventListener('click', () => {
      pausado = !pausado;
      botao.textContent = pausado ? '▶' : '❚❚';
      botao.setAttribute('aria-label', pausado ? 'Continuar' : 'Pausar');
      if (!pausado) tocar(); else clearTimeout(relogio);
    });
    montar();
    legenda.innerHTML = passos[0][1];
    const olho = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
      if (visivel) tocar(); else clearTimeout(relogio);
    }, { threshold: .4 }) : null;
    if (olho) olho.observe(el); else { visivel = true; tocar(); }
    return () => { clearTimeout(relogio); if (olho) olho.disconnect(); };
  },
  // ---------- peças prontas das aulas de Humanas (usadas pelas aulas geradas em ferramentas-aulas/) ----------
  // Linha do tempo: paradas = [[ano, título, ícone, texto], ...]. Usa #au-tempo, #au-ano, #au-titulo, #au-o-tempo, #au-faixa e #au-recado.
  linhaDoTempo(raiz, paradas) {
    const $ = id => raiz.querySelector('#au-' + id);
    function mostrar() {
      const k = Number($('tempo').value), [ano, titulo, , texto] = paradas[k];
      $('ano').textContent = ano; $('titulo').textContent = titulo; $('o-tempo').textContent = ano;
      $('recado').innerHTML = texto;
      $('faixa').innerHTML = paradas.map(([a, t, ic], i) => `<span class="${i <= k ? 'au-aceso' : ''}${i === k ? ' au-agora' : ''}" title="${a}: ${t}"><b>${ic}</b><small>${a}</small></span>`).join('');
      $('faixa').setAttribute('aria-label', `Linha do tempo até ${ano}: ${titulo}`);
    }
    $('tempo').addEventListener('input', mostrar);
    mostrar();
  },
  // Toque em cada parte: partes = [[id, ícone, nome, texto], ...]. Usa #au-partes e #au-recado.
  partes(raiz, partes) {
    const $ = id => raiz.querySelector('#au-' + id);
    let atual = partes[0][0];
    function mostrar() {
      $('partes').innerHTML = partes.map(([id, ic, nome]) => `<button type="button" data-parte="${id}" aria-pressed="${id === atual}"><b>${ic}</b>${nome}</button>`).join('');
      const [, ic, nome, texto] = partes.find(p => p[0] === atual);
      $('recado').innerHTML = `<b>${ic} ${nome}.</b> ${texto}`;
      // Com muitas partes (ex.: as 20 regras da vírgula), a explicação fica abaixo da tela: rola até ela.
      $('partes').querySelectorAll('[data-parte]').forEach(b => b.addEventListener('click', () => { atual = b.dataset.parte; mostrar(); $('recado').scrollIntoView({ block: 'nearest', behavior: aulasMM.calmo ? 'auto' : 'smooth' }); }));
    }
    mostrar();
  },
  // Mito ou verdade: frases = [[frase, é verdade?, explicação], ...]. Usa #au-frases e #au-recado.
  mitoVerdade(raiz, frases) {
    const $ = id => raiz.querySelector('#au-' + id);
    const respostas = frases.map(() => null);
    function mostrar() {
      $('frases').innerHTML = frases.map(([frase, verdade, explica], i) => {
        const r = respostas[i], estado = r === null ? '' : (r === verdade ? ' au-certa' : ' au-errada');
        return `<div class="au-his-frase${estado}"><p>${frase}</p>
          <div class="au-his-botoes au-atalhos"><button type="button" data-i="${i}" data-v="0" aria-pressed="${r === false}">Mito</button><button type="button" data-i="${i}" data-v="1" aria-pressed="${r === true}">Verdade</button></div>
          ${r === null ? '' : `<p class="au-his-explica">${r === verdade ? '✓ ' : '✗ '}${explica}</p>`}</div>`;
      }).join('');
      $('frases').querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => { respostas[b.dataset.i] = b.dataset.v === '1'; mostrar(); }));
      const feitas = respostas.filter(r => r !== null).length, certas = respostas.filter((r, i) => r === frases[i][1]).length;
      $('recado').innerHTML = feitas < frases.length ? `Respondidas: <b>${feitas} de ${frases.length}</b>.`
        : `Você acertou <b>${certas} de ${frases.length}</b>. ${certas === frases.length ? 'Mandou bem!' : 'Leia as explicações: elas são exatamente o que o ENEM cobra.'}`;
    }
    mostrar();
  },
  // Classificar: o aluno escolhe um item e toca na categoria certa (aulas de Química, pedido de 11/12).
  // categorias = [[id, nome], ...]; itens = [[ícone, nome, detalhe, id da categoria certa, explicação], ...].
  // Usa #au-itens, #au-opcoes, #au-leituras e #au-recado.
  classificar(raiz, categorias, itens, rotulos = ['Item', 'Detalhe']) {
    const $ = id => raiz.querySelector('#au-' + id);
    const respostas = itens.map(() => null);
    let k = 0;
    function mostrar() {
      const [ic, nome, detalhe, certa, explica] = itens[k], r = respostas[k];
      $('itens').innerHTML = itens.map(([ic2, n2], i) => `<button type="button" data-i="${i}" aria-pressed="${i === k}">${respostas[i] === null ? '' : respostas[i] === itens[i][3] ? '✓ ' : '✗ '}${ic2} ${n2}</button>`).join('');
      $('leituras').innerHTML = `<div class="au-leitura"><small>${rotulos[0]}</small><strong>${ic} ${nome}</strong></div><div class="au-leitura"><small>${rotulos[1]}</small><strong>${detalhe}</strong></div>`;
      $('opcoes').innerHTML = categorias.map(([id, n]) => `<button type="button" data-c="${id}" aria-pressed="${r === id}">${n}</button>`).join('');
      const feitas = respostas.filter(x => x !== null).length, certas = respostas.filter((x, i) => x === itens[i][3]).length;
      const proxima = respostas.findIndex((x, i) => x === null && i !== k);
      $('recado').innerHTML = r === null ? `Qual é a resposta? Feitas: <b>${feitas} de ${itens.length}</b>.`
        : `${r === certa ? '✓ Isso!' : `✗ A resposta é <b>${categorias.find(c => c[0] === certa)[1]}</b>.`} ${explica}`
          + (feitas === itens.length ? ` <b>Você acertou ${certas} de ${itens.length}.</b>` : proxima >= 0 ? ` <button type="button" class="au-alt" data-prox="${proxima}" style="margin-top:6px">Próxima →</button>` : '');
      $('itens').querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => { k = Number(b.dataset.i); mostrar(); }));
      $('opcoes').querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => { if (respostas[k] === null) respostas[k] = b.dataset.c; mostrar(); }));
      $('recado').querySelector('[data-prox]')?.addEventListener('click', e => { k = Number(e.currentTarget.dataset.prox); mostrar(); });
    }
    mostrar();
  },
  // Filminho em cadeia (causa → consequência): passos = [[ms, legenda, ícone, rótulo], ...], até 4.
  // Cada passo acende um cartão, da esquerda para a direita. Devolve a função que para o filme.
  filmeCadeia(el, passos, fecho) {
    const { ator, por } = aulasMM, n = passos.length;
    const x = k => n === 1 ? 50 : 12 + k * (76 / (n - 1));
    return aulasMM.filme(el, {
      montar(p) {
        return {
          cartoes: passos.map(([, , ic, rotulo], k) => por(ator(p, `<span style="font-size:40px">${ic}</span>`, x(k), 40), { o: 0 })),
          rotulos: passos.map(([, , , rotulo], k) => por(ator(p, `<span class="au-numero au-pequeno">${rotulo}</span>`, x(k), 64), { o: 0 })),
          setas: passos.slice(1).map((_, k) => por(ator(p, '<span class="au-numero">→</span>', (x(k) + x(k + 1)) / 2, 40), { o: 0 })),
          fecho: por(ator(p, `<span class="au-numero au-pequeno au-certo-txt">${fecho || ''}</span>`, 50, 88), { o: 0 })
        };
      },
      passos: passos.map(([ms, legenda], k) => [ms, legenda, a => {
        por(a.cartoes[k], { o: 1 }); por(a.rotulos[k], { o: 1 });
        if (k > 0) por(a.setas[k - 1], { o: 1 });
        if (k === n - 1 && fecho) por(a.fecho, { o: 1 });
      }])
    });
  },

  // Um "ator" do filminho: um elemento posto no palco em x/y (% do palco), pelo centro.
  ator(palco, html, x, y, classe = '') {
    const el = document.createElement('div');
    el.className = 'au-ator ' + classe;
    el.innerHTML = html;
    aulasMM.por(el, { x, y });
    palco.appendChild(el);
    return el;
  },
  // Muda posição (x, y), opacidade (o), tamanho (s) e conteúdo (html) de um ator; a transição do CSS anima.
  por(el, { x, y, o, s, html, atraso }) {
    if (atraso !== undefined) el.style.transitionDelay = atraso + 'ms';
    if (x !== undefined) el.style.left = x + '%';
    if (y !== undefined) el.style.top = y + '%';
    if (o !== undefined) el.style.opacity = o;
    if (s !== undefined) el.style.setProperty('--au-s', s);
    if (html !== undefined) el.innerHTML = html;
    return el;
  }
};
