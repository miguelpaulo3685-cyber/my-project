window.aulasMM = {
  aulas: {},
  calmo: matchMedia('(prefers-reduced-motion: reduce)').matches,
  br: (n, casas = 0) => Number(n).toFixed(casas).replace('.', ','),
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
      void palco.offsetWidth;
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
  partes(raiz, partes) {
    const $ = id => raiz.querySelector('#au-' + id);
    let atual = partes[0][0];
    function mostrar() {
      $('partes').innerHTML = partes.map(([id, ic, nome]) => `<button type="button" data-parte="${id}" aria-pressed="${id === atual}"><b>${ic}</b>${nome}</button>`).join('');
      const [, ic, nome, texto] = partes.find(p => p[0] === atual);
      $('recado').innerHTML = `<b>${ic} ${nome}.</b> ${texto}`;
      $('partes').querySelectorAll('[data-parte]').forEach(b => b.addEventListener('click', () => { atual = b.dataset.parte; mostrar(); $('recado').scrollIntoView({ block: 'nearest', behavior: aulasMM.calmo ? 'auto' : 'smooth' }); }));
    }
    mostrar();
  },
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

  ator(palco, html, x, y, classe = '') {
    const el = document.createElement('div');
    el.className = 'au-ator ' + classe;
    el.innerHTML = html;
    aulasMM.por(el, { x, y });
    palco.appendChild(el);
    return el;
  },
  por(el, { x, y, o, s, html, atraso }) {
    if (atraso !== undefined) el.style.transitionDelay = atraso + 'ms';
    if (x !== undefined) el.style.left = x + '%';
    if (y !== undefined) el.style.top = y + '%';
    if (o !== undefined) el.style.opacity = o;
    if (s !== undefined) el.style.setProperty('--au-s', s);
    if (html !== undefined) el.innerHTML = html;
    return el;
  },
  // Jogo de classificar: um caso por vez, com as mesmas opções. casos: [emoji, situação, certa, porque]
  casos(raiz, opcoes, casos) {
    const area = raiz.querySelector('#au-jogo');
    area.innerHTML = '<div class="au-caso" aria-live="polite"></div><div class="au-opcoes" role="group" aria-label="Opções"></div><div class="au-recado" aria-live="polite"></div><div class="au-atalhos"><button type="button" class="au-outro">Próximo caso →</button><span class="au-placar"></span></div>';
    const [caso, botoes, recado] = area.children, outro = area.querySelector('.au-outro'), placar = area.querySelector('.au-placar');
    let ordem = [], certos = 0, feitos = 0, respondeu = false;
    const novo = () => {
      if (!ordem.length) ordem = casos.map((_, k) => k).sort(() => Math.random() - 0.5);
      respondeu = false;
      caso.innerHTML = `<div class="au-dupla"><span><b>${casos[ordem[0]][0]}</b></span></div><p>${casos[ordem[0]][1]}</p>`;
      botoes.innerHTML = opcoes.map((o, k) => `<button type="button" class="au-alt" data-k="${k}">${o}</button>`).join('');
      recado.textContent = 'Escolha antes de ver a explicação.';
      outro.disabled = true;
    };
    botoes.addEventListener('click', e => {
      const b = e.target.closest('[data-k]');
      if (!b || respondeu) return;
      const [, , certa, porque] = casos[ordem.shift()], ok = +b.dataset.k === certa;
      respondeu = true; feitos++; certos += ok ? 1 : 0;
      botoes.children[certa].classList.add('au-certa');
      if (!ok) b.classList.add('au-errada');
      recado.innerHTML = `${ok ? 'Isso!' : `Quase: é <b>${opcoes[certa]}</b>.`} ${porque}`;
      placar.textContent = `${certos} de ${feitos} certos`;
      outro.disabled = false;
    });
    outro.addEventListener('click', novo);
    novo();
  }
};
