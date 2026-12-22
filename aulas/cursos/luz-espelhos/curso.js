(() => {
  const { COR, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v, passo = 1) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const botoes = (nome, lista) => `<div class="au-atalhos" role="group" aria-label="${nome}">${lista.map(([v, t]) => `<button type="button" data-${nome}="${v}">${t}</button>`).join('')}</div>`;
  const trio = (ids) => `<div class="cr-trio">${ids.map(([id, rot]) => `<div><small>${rot}</small><span class="cr-num" id="${id}"></span></div>`).join('')}</div>`;
  const escolher = (raiz, nome, valor) => raiz.querySelectorAll(`[data-${nome}]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[nome] === String(valor))));
  const linha = (x1, y1, x2, y2, cor, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${cor}" stroke-width="2" ${extra}/>`;
  const flecha = (x, y0, h, cor, extra = '') => `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0 - h}" stroke="${cor}" stroke-width="3" ${extra}/><polygon points="${x},${y0 - h} ${x - 5},${y0 - h + Math.sign(h) * 8} ${x + 5},${y0 - h + Math.sign(h) * 8}" fill="${cor}"/>`;

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>A luz e sua propagação</h1>
      <p class="au-abre">A luz do Sol leva cerca de 8 minutos para chegar até você. A da estrela mais próxima, depois do Sol, leva mais de 4 anos. E, no caminho, ela anda em linha reta: é por isso que existem sombras e eclipses.</p></header>
      <section class="au-bloco"><h2>Linha reta, a 300 000 km/s</h2>
        <ul class="au-pegadinhas"><li><b>Velocidade da luz no vácuo:</b> c ≈ 3 × 10⁸ m/s = 300 000 km/s. <b>Ano-luz</b> é uma <b>distância</b>: o que a luz percorre em 1 ano (≈ 9,5 × 10¹² km).</li><li><b>Propagação retilínea:</b> num meio homogêneo, a luz anda em linha reta. Explica a sombra, a penumbra (fonte extensa) e os eclipses.</li><li><b>Fontes:</b> primárias emitem luz própria (Sol, lâmpada); secundárias só refletem (Lua, esta tela desligada).</li><li><b>Meios:</b> transparente (vidro), translúcido (vidro fosco), opaco (parede).</li></ul>
        <p><b>Câmara escura:</b> uma caixa com um furinho forma, no fundo, uma imagem <b>invertida</b>. Por semelhança de triângulos: <b>o/i = p/p'</b> (tamanho do objeto/imagem = distância do objeto/profundidade da caixa).</p>
        <p><b>Exemplo 1 (resolvido).</b> Uma árvore de 6 m a 30 m de uma câmara de 20 cm: i = 6 × 20/30 = <b>4 cm</b>.</p></section>
      <section class="cr-sim" aria-label="Câmara escura"><h3>Câmara escura de orifício</h3>
        <p class="pista">Antes de mexer: afastando a câmara da árvore, a imagem fica maior ou menor?</p>
        ${ctl('o1-h', 'Altura da árvore (m)', 2, 12, 6)}${ctl('o1-p', 'Distância até a câmara (m)', 10, 50, 30, 5)}${ctl('o1-c', 'Profundidade da caixa (cm)', 10, 40, 20, 5)}
        <svg id="o1-svg" viewBox="0 0 320 130" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['o1-i', 'Imagem'], ['o1-r', 'Razão o/i'], ['o1-t', 'Imagem é']])}
        <div class="au-recado" id="o1-recado" aria-live="polite"></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> luz em linha reta → sombras, eclipses e câmara escura (o/i = p/p', imagem invertida). Ano-luz mede distância.</p></section>
      ${P(perg('O ano-luz é uma unidade de:', ['distância', 'tempo', 'velocidade', 'brilho'], 0, 'Distância percorrida pela luz em um ano.') + perg('A formação de sombras é uma evidência de que a luz:', ['se propaga em linha reta', 'é uma onda mecânica', 'tem cor', 'é mais rápida que o som'], 0, 'Propagação retilínea.'))}`,

    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>As cores</h1>
      <p class="au-abre">Revisão: a luz anda em linha reta. Mas por que uma camisa é vermelha? Ela não "tem" cor: ela devolve parte da luz que recebe. Mude a luz e a cor muda junto.</p></header>
      <section class="au-bloco"><h2>Cor-luz e cor do objeto</h2>
        <p>A luz branca é a mistura de todas as cores (o prisma separa). Nossos olhos têm três tipos de <b>cones</b>: vermelho, verde e azul. Misturando luzes (adição): <b>vermelho + verde = amarelo</b>, <b>vermelho + azul = magenta</b>, <b>verde + azul = ciano</b>; as três juntas = <b>branco</b>.</p>
        <p>Um objeto <b>reflete</b> a cor que vemos e <b>absorve</b> o resto. Camisa vermelha sob luz branca: reflete só o vermelho. Sob luz azul: não há vermelho para refletir, então ela parece <b>preta</b>. Objeto branco reflete tudo; preto absorve tudo (e esquenta mais ao sol).</p>
        <p><b>Filtro</b> deixa passar a própria cor e barra as outras. Um filtro magenta (vermelho + azul) barra o verde.</p>
        <p><b>Bastonetes</b> só percebem intensidade, sem cor: por isso, no escuro, vemos tudo em tons de cinza.</p></section>
      <section class="cr-sim" aria-label="Cor dos objetos"><h3>Luz colorida sobre objetos coloridos</h3>
        <p class="pista">Antes de mexer: uma bandeira azul sob luz amarela parece de que cor?</p>
        <p><b>Luz:</b></p>${botoes('luz', [['RGB', 'Branca'], ['R', 'Vermelha'], ['G', 'Verde'], ['B', 'Azul'], ['RG', 'Amarela']])}
        <p><b>Objeto:</b></p>${botoes('obj', [['RGB', 'Branco'], ['R', 'Vermelho'], ['G', 'Verde'], ['B', 'Azul'], ['RG', 'Amarelo']])}
        <svg id="o2-svg" viewBox="0 0 320 90" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['o2-l', 'Luz traz'], ['o2-o', 'Objeto reflete'], ['o2-v', 'Você vê']])}
        <div class="au-recado" id="o2-recado" aria-live="polite"></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> vemos só a parte da luz que o objeto reflete. Se a luz não traz a cor dele, ele parece preto.</p></section>
      ${P(perg('Uma camisa vermelha iluminada só com luz azul parece:', ['preta', 'vermelha', 'roxa', 'azul'], 0, 'Não há luz vermelha para ela refletir.') + perg('Misturando luz vermelha e luz verde obtém-se luz:', ['amarela', 'marrom', 'branca', 'azul'], 0, 'Adição de cores-luz.'))}`,

    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>Reflexão e espelhos</h1>
      <p class="au-abre">Revisão: objetos refletem luz. Num espelho, a reflexão é organizada e forma imagens: o do banheiro, o côncavo de maquiagem, o convexo do retrovisor e da garagem.</p></header>
      <section class="au-bloco"><h2>Leis da reflexão e espelho plano</h2>
        <p>O <b>ângulo de incidência é igual ao de reflexão</b>, medidos em relação à normal (reta perpendicular ao espelho).</p>
        <ul class="au-pegadinhas"><li>Espelho plano: imagem <b>virtual</b>, <b>direita</b>, do <b>mesmo tamanho</b> e à mesma distância atrás do espelho. Troca esquerda e direita (AMBULÂNCIA escrita ao contrário).</li><li>Para se ver de corpo inteiro, o espelho precisa ter <b>metade da sua altura</b>, a qualquer distância.</li><li>Dois espelhos em ângulo α formam n = 360°/α − 1 imagens.</li></ul></section>
      <section class="au-bloco"><h2>Espelhos esféricos</h2>
        <p><b>Côncavo</b> (como o interior de uma colher): concentra raios paralelos no <b>foco</b> (fornos solares, faróis ao contrário). <b>Convexo</b> (costas da colher): espalha a luz; imagem sempre virtual, direita e <b>menor</b>, mas com <b>campo visual maior</b> (retrovisor, saída de garagem).</p>
        <p><b>Equação de Gauss:</b> <b>1/f = 1/p + 1/p'</b> e aumento <b>A = −p'/p</b>. p' positivo: imagem real (na frente); negativo: virtual (atrás). f é positivo no côncavo e negativo no convexo; f = R/2.</p>
        <p><b>Exemplo 1 (resolvido).</b> Côncavo de f = 10 cm, objeto a 30 cm: 1/p' = 1/10 − 1/30 = 2/30 → p' = <b>15 cm</b>, A = −0,5: real, invertida, metade do tamanho.</p></section>
      <section class="cr-sim" aria-label="Espelho esférico"><h3>Mova o objeto diante do espelho (f = 10 cm)</h3>
        <p class="pista">Antes de mexer: no espelho de maquiagem, o rosto fica antes ou depois do foco para aparecer ampliado e direito?</p>
        ${botoes('esp', [['10', 'Côncavo'], ['-10', 'Convexo']])}
        ${ctl('o3-p', 'Distância do objeto (cm)', 2, 40, 30)}
        <svg id="o3-svg" viewBox="0 0 320 140" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['o3-pi', 'Imagem a'], ['o3-a', 'Aumento'], ['o3-n', 'Natureza']])}
        <div class="au-recado" id="o3-recado" aria-live="polite"></div>
        <p class="cr-ideia"><b>Ideia-chave:</b> 1/f = 1/p + 1/p'; A = −p'/p. Côncavo: real e invertida além do foco; virtual e ampliada antes dele. Convexo: sempre virtual, direita, menor.</p></section>
      ${P(perg('Uma pessoa está a 2 m de um espelho plano. A distância entre ela e sua imagem é:', ['4 m', '2 m', '1 m', '0'], 0, 'A imagem está 2 m atrás do espelho.') + perg('Retrovisores de moto e espelhos de saída de garagem são convexos porque:', ['oferecem um campo visual maior', 'ampliam a imagem', 'formam imagem real', 'concentram a luz'], 0, 'Imagem menor, mas mostra uma área maior.'))}`,

    c4: `<header><div class="au-trilha">Aprender · Capítulo 4</div><h1>Refração</h1>
      <p class="au-abre">Revisão: na reflexão a luz volta. Na refração ela atravessa e muda de velocidade: o canudo parece quebrado no copo, a piscina parece mais rasa e a fibra óptica leva internet pelo fundo do mar.</p></header>
      <section class="au-bloco"><h2>n = c / v e a lei de Snell</h2>
        <p>O <b>índice de refração</b> n = c/v diz quantas vezes a luz é mais lenta no meio do que no vácuo: ar ≈ 1; água ≈ 1,33; vidro ≈ 1,5; diamante ≈ 2,4.</p>
        <p><b>Lei de Snell:</b> <b>n₁ · sen i = n₂ · sen r</b>. Entrando num meio de n maior (mais lento), o raio <b>se aproxima da normal</b>; saindo para n menor, se afasta. A frequência (a cor) não muda; mudam velocidade e comprimento de onda.</p>
        <p><b>Exemplo 1 (resolvido).</b> No vidro (n = 1,5), v = 300 000/1,5 = <b>200 000 km/s</b>.</p></section>
      <section class="cr-sim" aria-label="Lei de Snell"><h3>Um raio de luz mudando de meio</h3>
        <p class="pista">Antes de mexer: saindo da água para o ar, a luz sempre consegue sair?</p>
        ${botoes('par', [['1-1.33', 'ar → água'], ['1-1.5', 'ar → vidro'], ['1.33-1', 'água → ar'], ['1.5-1', 'vidro → ar'], ['2.42-1', 'diamante → ar']])}
        ${ctl('o4-i', 'Ângulo de incidência (°)', 0, 89, 40)}
        <svg id="o4-svg" viewBox="0 0 320 150" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['o4-r', 'Ângulo refratado'], ['o4-l', 'Ângulo limite'], ['o4-v', 'Luz no meio 2']])}
        <div class="au-recado" id="o4-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Reflexão total e dispersão</h2>
        <ul class="au-pegadinhas"><li><b>Reflexão total:</b> indo do meio de n maior para o de n menor, acima do <b>ângulo limite</b> (sen L = n<sub>menor</sub>/n<sub>maior</sub>) a luz não sai: volta toda. É o que guia a luz na <b>fibra óptica</b> e faz o diamante brilhar.</li><li><b>Dispersão:</b> n depende da cor (violeta desvia mais que vermelho). O prisma e as gotas de chuva separam a luz branca: <b>arco-íris</b>.</li><li><b>Profundidade aparente:</b> a piscina parece mais rasa; o peixe parece mais perto da superfície.</li></ul>
        <p class="cr-ideia"><b>Ideia-chave:</b> n₁ sen i = n₂ sen r. Para n maior, aproxima da normal. Do mais para o menos refringente, além do ângulo limite: reflexão total.</p></section>
      ${P(perg('A luz passa do ar para a água. Sua velocidade:', ['diminui, e o raio se aproxima da normal', 'aumenta, e o raio se afasta da normal', 'não muda', 'diminui, e o raio se afasta da normal'], 0, 'n maior: luz mais lenta e mais perto da normal.') + perg('A fibra óptica guia a luz por:', ['reflexão total', 'dispersão', 'absorção', 'difração'], 0, 'A luz bate na parede acima do ângulo limite e volta sempre.'))}`,

    c5: `<header><div class="au-trilha">Aprender · Capítulo 5</div><h1>Lentes e a visão</h1>
      <p class="au-abre">Revisão: refração. Uma lente é um pedaço de vidro curvo que usa a refração para juntar ou espalhar a luz. Seu olho tem uma, o cristalino, e os óculos corrigem quando ela não acerta a retina.</p></header>
      <section class="au-bloco"><h2>Convergentes e divergentes</h2>
        <p><b>Convergente</b> (mais grossa no meio): junta raios paralelos no foco (lupa, projetor, câmera, olho). <b>Divergente</b> (mais fina no meio): espalha a luz. A mesma equação de Gauss vale: <b>1/f = 1/p + 1/p'</b>, com f &gt; 0 na convergente e f &lt; 0 na divergente.</p>
        <p><b>Vergência</b> (o "grau" dos óculos): <b>V = 1/f</b>, em dioptrias (di), com f em metros. 2 di → f = 0,5 m; −4 di → divergente de f = −25 cm.</p>
        <ul class="au-pegadinhas"><li><b>Lupa:</b> objeto entre a lente e o foco → imagem virtual, direita, ampliada.</li><li><b>Projetor e câmera:</b> objeto além do foco → imagem real e invertida.</li></ul></section>
      <section class="cr-sim" aria-label="Defeitos da visão"><h3>Onde a imagem se forma no olho</h3>
        <p class="pista">Antes de mexer: o míope enxerga mal de longe. A imagem forma antes ou depois da retina?</p>
        ${botoes('olho', [['normal', 'Olho normal'], ['miope', 'Miopia'], ['hiper', 'Hipermetropia']])}
        ${botoes('oc', [['0', 'Sem óculos'], ['1', 'Com óculos']])}
        <svg id="o5-svg" viewBox="0 0 320 140" style="width:100%;max-width:420px;display:block;margin:auto"></svg>
        ${trio([['o5-f', 'Imagem se forma'], ['o5-n', 'Na retina'], ['o5-c', 'Lente que corrige']])}
        <div class="au-recado" id="o5-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Defeitos da visão</h2>
        <ul class="au-pegadinhas"><li><b>Miopia:</b> olho "comprido"; imagem de longe se forma <b>antes</b> da retina. Corrige com lente <b>divergente</b>.</li><li><b>Hipermetropia:</b> olho "curto"; imagem de perto se forma <b>depois</b> da retina. Corrige com lente <b>convergente</b>.</li><li><b>Presbiopia</b> (vista cansada, com a idade): o cristalino perde flexibilidade; convergente para ler.</li><li><b>Astigmatismo:</b> córnea irregular; lente cilíndrica.</li></ul>
        <p>Na retina, a imagem é <b>real e invertida</b>; o cérebro desvira.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> V = 1/f (di). Miopia: antes da retina, divergente. Hipermetropia: depois, convergente.</p></section>
      ${P(perg('A miopia é corrigida com lentes:', ['divergentes', 'convergentes', 'cilíndricas', 'planas'], 0, 'Afastam a imagem, que formava antes da retina.') + perg('Uma lente de +2 di tem distância focal de:', ['0,5 m', '2 m', '20 cm', '−0,5 m'], 0, 'f = 1/V.'))}`
  };

  const NOMES = { '': 'preto', R: 'vermelho', G: 'verde', B: 'azul', RG: 'amarelo', RB: 'magenta', GB: 'ciano', RGB: 'branco' };
  const HEX = { '': '#111', R: '#e53935', G: '#43a047', B: '#1e63e5', RG: '#fdd835', RB: '#d81b9a', GB: '#26c6da', RGB: '#fafafa' };
  const sims = {
    c1(raiz) {
      const h = $(raiz, 'o1-h'), p = $(raiz, 'o1-p'), c = $(raiz, 'o1-c');
      const des = () => {
        const H = +h.value, D = +p.value, C = +c.value, I = H * C / D;
        $(raiz, 'o1-h-o').textContent = H + ' m'; $(raiz, 'o1-p-o').textContent = D + ' m'; $(raiz, 'o1-c-o').textContent = C + ' cm';
        const xf = 200, yf = 65, xo = xf - D * 3.6, hb = 110, ht = 110 - H * 8, xs = xf + C * 2.5;
        const yImg = y => yf + (yf - y) * (xs - xf) / (xf - xo);
        $(raiz, 'o1-svg').innerHTML = `<rect x="${xf}" y="20" width="${xs - xf}" height="95" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="${xf}" cy="${yf}" r="3" fill="${COR.amarelo}"/>` +
          `<line x1="${xo}" y1="${hb}" x2="${xo}" y2="${ht}" stroke="${COR.verde}" stroke-width="5"/><circle cx="${xo}" cy="${ht}" r="6" fill="${COR.verde}"/>` +
          linha(xo, ht, xs, yImg(ht), COR.amarelo, 'opacity=".8"') + linha(xo, hb, xs, yImg(hb), COR.amarelo, 'opacity=".8"') +
          `<line x1="${xs - 2}" y1="${yImg(hb)}" x2="${xs - 2}" y2="${yImg(ht)}" stroke="${COR.verde}" stroke-width="3"/><text x="${xs + 4}" y="${yImg(ht) + 4}" font-size="10" fill="currentColor">imagem</text>`;
        $(raiz, 'o1-i').textContent = br(I, 1) + ' cm'; $(raiz, 'o1-r').textContent = br(D * 100 / C, 0) + ' : 1'; $(raiz, 'o1-t').textContent = 'invertida';
        $(raiz, 'o1-recado').textContent = `o/i = p/p': ${H} m / i = ${D} m / ${C} cm → i = ${H} × ${C}/${D} = ${br(I, 1)} cm. Os raios se cruzam no furo: o topo da árvore vai para baixo na imagem.`;
      };
      [h, p, c].forEach(x => x.addEventListener('input', des)); des();
    },
    c2(raiz) {
      let luz = 'RGB', obj = 'R';
      const inter = (a, b) => ['R', 'G', 'B'].filter(k => a.includes(k) && b.includes(k)).join('');
      const des = () => {
        const v = inter(luz, obj);
        $(raiz, 'o2-svg').innerHTML = `<circle cx="50" cy="40" r="22" fill="${HEX[luz]}" stroke="currentColor"/><text x="50" y="80" font-size="11" fill="currentColor" text-anchor="middle">lâmpada</text>` +
          `<line x1="76" y1="40" x2="190" y2="40" stroke="${HEX[luz]}" stroke-width="4" stroke-dasharray="6 4"/><rect x="200" y="12" width="70" height="56" rx="6" fill="${HEX[v]}" stroke="currentColor"/><text x="235" y="80" font-size="11" fill="currentColor" text-anchor="middle">objeto ${NOMES[obj]}</text>`;
        ['o2-l', 'o2-o', 'o2-v'].forEach(id => { $(raiz, id).style.fontSize = '1.05rem'; });
        $(raiz, 'o2-l').textContent = NOMES[luz]; $(raiz, 'o2-o').textContent = NOMES[obj]; $(raiz, 'o2-v').textContent = NOMES[v];
        $(raiz, 'o2-recado').textContent = `A luz traz ${luz.split('').map(k => NOMES[k]).join(' + ')}. O objeto ${NOMES[obj]} só devolve ${obj.split('').map(k => NOMES[k]).join(' + ')}. Sobra ${v ? v.split('').map(k => NOMES[k]).join(' + ') : 'nada'}: você vê ${NOMES[v]}.`;
        escolher(raiz, 'luz', luz); escolher(raiz, 'obj', obj);
      };
      raiz.querySelectorAll('[data-luz]').forEach(b => b.addEventListener('click', () => { luz = b.dataset.luz; des(); }));
      raiz.querySelectorAll('[data-obj]').forEach(b => b.addEventListener('click', () => { obj = b.dataset.obj; des(); }));
      des();
    },
    c3(raiz) {
      let f = 10;
      const p = $(raiz, 'o3-p');
      const des = () => {
        const P = +p.value, xm = 250, y0 = 75, e = 5.5, ho = 24;
        $(raiz, 'o3-p-o').textContent = P + ' cm';
        let h = `<line x1="0" y1="${y0}" x2="320" y2="${y0}" stroke="currentColor" opacity=".35"/><path d="M ${xm + (f > 0 ? -10 : 10)} 10 Q ${xm + (f > 0 ? 10 : -10)} ${y0} ${xm + (f > 0 ? -10 : 10)} 140" fill="none" stroke="currentColor" stroke-width="3"/>`;
        const xF = xm - f * e, xC = xm - 2 * f * e;
        if (xF > 0 && xF < 320) h += `<circle cx="${xF}" cy="${y0}" r="3" fill="currentColor"/><text x="${xF}" y="${y0 + 15}" font-size="10" fill="currentColor" text-anchor="middle">F</text>`;
        if (xC > 0 && xC < 320) h += `<circle cx="${xC}" cy="${y0}" r="3" fill="currentColor"/><text x="${xC}" y="${y0 + 15}" font-size="10" fill="currentColor" text-anchor="middle">C</text>`;
        h += flecha(xm - P * e, y0, ho, COR.azul);
        if (P === f) {
          $(raiz, 'o3-pi').textContent = 'infinito'; $(raiz, 'o3-a').textContent = '—'; $(raiz, 'o3-n').textContent = 'imprópria';
          $(raiz, 'o3-recado').textContent = 'Objeto no foco: os raios saem paralelos e não formam imagem (é o princípio do farol e da lanterna).';
        } else {
          const pl = P * f / (P - f), A = -pl / P, xi = xm - pl * e, hi = Math.max(-62, Math.min(62, A * ho));
          if (xi > -20 && xi < 330) h += flecha(Math.max(4, Math.min(316, xi)), y0, hi, COR.vermelho, pl < 0 ? 'stroke-dasharray="4 3"' : '');
          const real = pl > 0;
          $(raiz, 'o3-pi').textContent = br(Math.abs(pl), 1) + ' cm ' + (real ? 'na frente' : 'atrás'); $(raiz, 'o3-a').textContent = br(A, 2);
          $(raiz, 'o3-n').textContent = (real ? 'real' : 'virtual') + ', ' + (A < 0 ? 'invertida' : 'direita');
          $(raiz, 'o3-recado').textContent = `1/p' = 1/${f < 0 ? '(−10)' : f} − 1/${P} → p' = ${br(pl, 1)} cm; A = −p'/p = ${br(A, 2)}. Imagem ${real ? 'real' : 'virtual'}, ${A < 0 ? 'invertida' : 'direita'} e ${Math.abs(A) > 1.001 ? 'maior' : Math.abs(A) < 0.999 ? 'menor' : 'do mesmo tamanho'}` + (f < 0 ? '. No convexo é sempre assim, onde quer que o objeto esteja.' : P < f ? ': é o espelho de maquiagem.' : P > 2 * f ? ': além do centro C, menor.' : '.') + (pl < 0 ? ' (Tracejada: imagem atrás do espelho.)' : '');
        }
        $(raiz, 'o3-svg').innerHTML = h;
        escolher(raiz, 'esp', f);
      };
      raiz.querySelectorAll('[data-esp]').forEach(b => b.addEventListener('click', () => { f = +b.dataset.esp; des(); }));
      p.addEventListener('input', des); des();
    },
    c4(raiz) {
      let n1 = 1, n2 = 1.33;
      const nome = n => ({ 1: 'ar', 1.33: 'água', 1.5: 'vidro', 2.42: 'diamante' })[n];
      const ang = $(raiz, 'o4-i');
      const des = () => {
        const i = +ang.value, ri = i * Math.PI / 180, s = n1 * Math.sin(ri) / n2, total = s > 1, x0 = 160, y0 = 75, L = 80;
        $(raiz, 'o4-i-o').textContent = i + '°';
        let h = `<rect x="0" y="${y0}" width="320" height="75" fill="${COR.azul}" opacity="${n2 > 1 ? 0.25 : 0.05}"/><rect x="0" y="0" width="320" height="${y0}" fill="${COR.azul}" opacity="${n1 > 1 ? 0.25 : 0.05}"/><line x1="${x0}" y1="5" x2="${x0}" y2="145" stroke="currentColor" stroke-dasharray="4 4" opacity=".6"/><text x="8" y="16" font-size="11" fill="currentColor">${nome(n1)} (n = ${br(n1, 2)})</text><text x="8" y="142" font-size="11" fill="currentColor">${nome(n2)} (n = ${br(n2, 2)})</text>`;
        h += linha(x0 - L * Math.sin(ri), y0 - L * Math.cos(ri), x0, y0, COR.amarelo, 'stroke-width="3"');
        h += linha(x0, y0, x0 + L * Math.sin(ri), y0 - L * Math.cos(ri), COR.amarelo, `opacity="${total ? 1 : 0.3}"`);
        if (!total) { const rr = Math.asin(s); h += linha(x0, y0, x0 + L * Math.sin(rr), y0 + L * Math.cos(rr), COR.amarelo, 'stroke-width="3"'); }
        $(raiz, 'o4-svg').innerHTML = h;
        const lim = n1 > n2 ? Math.asin(n2 / n1) * 180 / Math.PI : null;
        $(raiz, 'o4-r').textContent = total ? 'não sai' : br(Math.asin(s) * 180 / Math.PI, 1) + '°';
        $(raiz, 'o4-l').textContent = lim === null ? 'não há' : br(lim, 1) + '°';
        $(raiz, 'o4-v').textContent = br(300 / n2, 0) + ' mil km/s';
        $(raiz, 'o4-recado').textContent = total ? `Reflexão total: ${i}° passa do ângulo limite (${br(lim, 1)}°). A luz volta inteira para o ${nome(n1)}, como na fibra óptica.` : `${br(n1, 2)} × sen ${i}° = ${br(n2, 2)} × sen r → r = ${br(Math.asin(s) * 180 / Math.PI, 1)}°. ` + (n2 > n1 ? 'Meio mais refringente: o raio se aproxima da normal.' : n2 < n1 ? `Meio menos refringente: o raio se afasta da normal. Passe de ${br(lim, 1)}° e veja a reflexão total.` : '');
        raiz.querySelectorAll('[data-par]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.par === n1 + '-' + n2)));
      };
      raiz.querySelectorAll('[data-par]').forEach(b => b.addEventListener('click', () => { [n1, n2] = b.dataset.par.split('-').map(Number); des(); }));
      ang.addEventListener('input', des); des();
    },
    c5(raiz) {
      let olho = 'miope', oc = '0';
      const des = () => {
        const ret = 250, foco0 = { normal: 250, miope: 222, hiper: 280 }[olho], corr = oc === '1' && olho !== 'normal', fx = corr ? 250 : foco0;
        let h = `<ellipse cx="200" cy="70" rx="${olho === 'miope' ? 56 : olho === 'hiper' ? 46 : 50}" ry="50" fill="none" stroke="currentColor" stroke-width="2"/><ellipse cx="152" cy="70" rx="5" ry="20" fill="${COR.azul}" opacity=".6"/><text x="152" y="108" font-size="9" fill="currentColor" text-anchor="middle">cristalino</text><line x1="${ret}" y1="40" x2="${ret}" y2="100" stroke="${COR.vermelho}" stroke-width="3"/><text x="${ret + 4}" y="36" font-size="10" fill="currentColor">retina</text>`;
        if (corr) h += olho === 'miope' ? `<path d="M 96 45 Q 102 70 96 95 L 106 95 Q 100 70 106 45 Z" fill="${COR.verde}" opacity=".7"/>` : `<ellipse cx="101" cy="70" rx="5" ry="25" fill="${COR.verde}" opacity=".7"/>`;
        [52, 70, 88].forEach(y => {
          const yo = corr ? 70 + (y - 70) * (olho === 'miope' ? 1.18 : 0.85) : y;
          h += linha(5, y, corr ? 101 : 152, y, COR.amarelo) + (corr ? linha(101, y, 152, yo, COR.amarelo) : '');
          const yEnd = 70 + (yo - 70) * (fx - ret) / (fx - 152);
          h += fx <= ret ? linha(152, yo, fx, 70, COR.amarelo) + linha(fx, 70, ret, 70 + (70 - yo) * (ret - fx) / (fx - 152), COR.amarelo) : linha(152, yo, ret, yEnd, COR.amarelo);
        });
        h += `<circle cx="${fx}" cy="70" r="3" fill="${COR.amarelo}"/>`;
        $(raiz, 'o5-svg').innerHTML = h;
        const onde = fx < ret ? 'antes' : fx > ret ? 'depois' : 'na retina';
        $(raiz, 'o5-f').textContent = onde; $(raiz, 'o5-n').textContent = fx === ret ? 'nítida' : 'borrada';
        $(raiz, 'o5-c').textContent = olho === 'normal' ? 'nenhuma' : olho === 'miope' ? 'divergente' : 'convergente';
        $(raiz, 'o5-recado').textContent = olho === 'normal' ? 'Olho normal: os raios de um objeto distante se juntam exatamente na retina.' : corr ? `A lente ${olho === 'miope' ? 'divergente abre' : 'convergente fecha'} um pouco os raios antes do olho, e a imagem volta para a retina.` : olho === 'miope' ? 'Miopia: o olho é longo demais (ou o cristalino converge demais). A imagem de longe se forma antes da retina; na retina chega um borrão. Ponha os óculos.' : 'Hipermetropia: olho curto demais. Os raios chegariam juntos depois da retina; ela recebe um borrão, pior para objetos perto. Ponha os óculos.';
        escolher(raiz, 'olho', olho); escolher(raiz, 'oc', oc);
      };
      raiz.querySelectorAll('[data-olho]').forEach(b => b.addEventListener('click', () => { olho = b.dataset.olho; des(); }));
      raiz.querySelectorAll('[data-oc]').forEach(b => b.addEventListener('click', () => { oc = b.dataset.oc; des(); }));
      des();
    }
  };

  const basico = [
    { t: 'O ano-luz é uma unidade de:', a: ['distância', 'tempo', 'velocidade', 'intensidade luminosa'], c: 0, r: ['É o caminho que a luz percorre em 1 ano.', 'Unidade de <b>distância</b> (≈ 9,5 trilhões de km).'] },
    { t: 'Uma árvore de 6 m está a 30 m de uma câmara escura de 20 cm de profundidade. A imagem tem:', a: ['4 cm', '9 cm', '1 m', '45 cm'], c: 0, r: ['o/i = p/p\'.', 'i = 6 × 20/30 = <b>4 cm</b>, invertida.'] },
    { t: 'Sombras e eclipses mostram que a luz:', a: ['se propaga em linha reta', 'é uma onda mecânica', 'é absorvida pelo ar', 'muda de cor'], c: 0, r: ['Os corpos opacos bloqueiam a luz em linha reta.', '<b>Propagação retilínea</b>.'] },
    { t: 'Uma camisa vermelha, iluminada apenas por luz azul, parece:', a: ['preta', 'vermelha', 'roxa', 'azul'], c: 0, r: ['A camisa só reflete vermelho.', 'Sem vermelho na luz: <b>preta</b>.'] },
    { t: 'A imagem num espelho plano é:', a: ['virtual, direita e do mesmo tamanho', 'real e invertida', 'virtual e menor', 'real e do mesmo tamanho'], c: 0, r: ['Forma-se atrás do espelho.', '<b>Virtual, direita, mesmo tamanho</b>.'] },
    { t: 'Uma pessoa está a 2 m de um espelho plano. A distância entre ela e sua imagem é:', a: ['4 m', '2 m', '1 m', '8 m'], c: 0, r: ['A imagem fica 2 m atrás do espelho.', '2 + 2 = <b>4 m</b>.'] },
    { t: 'Um raio incide num espelho a 30° da normal. O ângulo de reflexão é:', a: ['30°', '60°', '90°', '15°'], c: 0, r: ['Incidência = reflexão.', '<b>30°</b>.'] },
    { t: 'Retrovisores de moto e espelhos de garagem são convexos porque:', a: ['ampliam o campo visual', 'aumentam a imagem', 'formam imagens reais', 'concentram a luz'], c: 0, r: ['Imagem menor e direita.', 'Mostram uma <b>área maior</b>.'] },
    { t: 'Quando a luz passa do ar para a água:', a: ['sua velocidade diminui e o raio se aproxima da normal', 'sua velocidade aumenta', 'sua frequência muda', 'o raio sempre se afasta da normal'], c: 0, r: ['A água tem n maior.', 'Mais lenta e <b>mais perto da normal</b>.'] },
    { t: 'O vidro tem índice de refração 1,5. A velocidade da luz nele é:', a: ['200 000 km/s', '450 000 km/s', '300 000 km/s', '150 000 km/s'], c: 0, r: ['v = c/n.', '300 000/1,5 = <b>200 000 km/s</b>.'] },
    { t: 'A miopia é corrigida com lentes:', a: ['divergentes', 'convergentes', 'planas', 'bifocais sempre'], c: 0, r: ['A imagem se forma antes da retina.', 'A lente <b>divergente</b> a empurra para a retina.'] },
    { t: 'Uma lente de +2 dioptrias tem distância focal de:', a: ['0,5 m', '2 m', '20 cm', '5 cm'], c: 0, r: ['f = 1/V.', '1/2 = <b>0,5 m</b>, convergente.'] }
  ];
  const enem = [
    { t: 'O Sol está a cerca de 150 milhões de km da Terra. A luz que vemos dele saiu de lá há cerca de:', a: ['8 minutos', '8 segundos', '8 horas', '1 segundo', '8 dias'], c: 0, r: ['t = d/c = 1,5 × 10⁸ km / 3 × 10⁵ km/s = 500 s.', '500 s ≈ <b>8 minutos</b>.'] },
    { t: 'Numa festa iluminada só com luz amarela, uma camiseta azul aparece:', a: ['preta, porque a luz amarela não tem a componente azul', 'azul, porque a cor é do tecido', 'verde, mistura de amarelo e azul', 'branca', 'amarela'], c: 0, r: ['Luz amarela = vermelho + verde.', 'O tecido azul não tem o que refletir: <b>preto</b>.'], armadilha: 'Misturar como tinta (amarelo + azul = verde).' },
    { t: 'O arco-íris aparece porque, nas gotas de chuva, a luz do Sol:', a: ['se refrata e se separa em cores, pois o índice de refração depende da cor', 'é absorvida e reemitida em cores', 'é refletida sem mudar de direção', 'sofre só difração', 'se transforma em calor'], c: 0, r: ['Cada cor desvia um pouco diferente.', '<b>Dispersão</b> na refração (e reflexão dentro da gota).'] },
    { t: 'A fibra óptica transmite luz por quilômetros, mesmo fazendo curvas, porque a luz:', a: ['sofre reflexão total nas paredes internas da fibra', 'é absorvida e reemitida', 'segue a fibra por gravidade', 'se refrata para fora e volta', 'sofre dispersão'], c: 0, r: ['O núcleo tem n maior que a casca, e a luz incide acima do ângulo limite.', '<b>Reflexão total</b>.'] },
    { t: 'Quem olha uma piscina de fora acha que ela é mais rasa do que realmente é. Isso se deve:', a: ['à refração da luz ao sair da água para o ar', 'à reflexão da luz no fundo', 'à cor da água', 'à difração', 'à absorção da luz pela água'], c: 0, r: ['A luz se afasta da normal ao sair da água.', 'O cérebro prolonga o raio: <b>profundidade aparente</b> menor.'] },
    { t: 'Uma pessoa de 1,80 m quer comprar um espelho plano vertical para se ver de corpo inteiro. O espelho precisa ter altura mínima de:', a: ['0,90 m, a qualquer distância', '1,80 m', '0,90 m, só se ela estiver a 1 m', '3,60 m', '0,45 m'], c: 0, r: ['Por semelhança de triângulos, o espelho usado é metade da altura da pessoa.', '<b>0,90 m</b>, independente da distância.'] },
    { t: 'Um forno solar usa um espelho côncavo para cozinhar. A panela deve ficar:', a: ['no foco do espelho', 'no centro de curvatura', 'encostada no espelho', 'atrás do espelho', 'em qualquer posição'], c: 0, r: ['Raios do Sol chegam praticamente paralelos.', 'Um côncavo os junta no <b>foco</b>.'] },
    { t: 'No espelho de maquiagem (côncavo), o rosto aparece ampliado e direito. Isso ocorre porque o rosto está:', a: ['entre o foco e o espelho, gerando imagem virtual', 'além do centro de curvatura, gerando imagem real', 'no foco', 'no centro de curvatura', 'atrás do espelho'], c: 0, r: ['Objeto antes do foco num côncavo.', 'Imagem <b>virtual, direita e ampliada</b>.'] },
    { t: 'Uma pessoa com hipermetropia tem dificuldade para ler de perto, porque a imagem se forma:', a: ['depois da retina, e corrige com lente convergente', 'antes da retina, e corrige com lente divergente', 'depois da retina, e corrige com lente divergente', 'na retina, mas invertida', 'antes da retina, e corrige com lente convergente'], c: 0, r: ['Olho curto: a imagem "cairia" atrás da retina.', 'Lente <b>convergente</b> antecipa a convergência.'] },
    { t: 'Com a idade, muitas pessoas passam a afastar o celular para ler. Essa presbiopia acontece porque:', a: ['o cristalino perde flexibilidade e não se acomoda para perto', 'a retina perde os cones', 'a córnea fica irregular', 'o olho fica mais longo', 'a pupila não dilata mais'], c: 0, r: ['Para ver de perto, o cristalino precisa se curvar mais.', 'Com a idade ele <b>enrijece</b>; corrige-se com convergente.'] },
    { t: 'Uma lupa amplia uma letra porque é uma lente:', a: ['convergente, com a letra entre a lente e o foco, formando imagem virtual e maior', 'divergente, formando imagem real', 'convergente, com a letra além do foco', 'divergente, com imagem virtual e maior', 'plana'], c: 0, r: ['Objeto entre a lente convergente e o foco.', 'Imagem <b>virtual, direita e ampliada</b>.'] },
    { t: 'Ao meio-dia o céu é azul e, no pôr do sol, avermelhado. A explicação é que:', a: ['o ar espalha mais a luz azul; no pôr do sol a luz atravessa mais ar e chega mais o vermelho', 'o Sol muda de cor ao longo do dia', 'o oceano reflete o azul no céu', 'à tarde há mais poluição vermelha', 'o vermelho é mais espalhado'], c: 0, r: ['Moléculas do ar espalham mais as cores de onda curta.', 'Azul espalhado pelo céu; no fim do dia, o caminho é longo e <b>sobra o vermelho</b>.'] }
  ];
  const dificil = [
    { t: 'Um objeto está a 30 cm de um espelho côncavo de distância focal 10 cm. A imagem é:', a: ['real, invertida, a 15 cm, com metade do tamanho', 'virtual, direita, a 15 cm', 'real, invertida, a 30 cm, do mesmo tamanho', 'virtual, a 7,5 cm', 'real, direita, a 15 cm'], c: 0, r: ['1/p\' = 1/10 − 1/30 = 2/30 → p\' = 15 cm.', 'A = −15/30 = −0,5: <b>real, invertida, metade</b>.'] },
    { t: 'Um objeto está a 20 cm de um espelho convexo de distância focal −20 cm. A imagem fica:', a: ['10 cm atrás do espelho, virtual, direita e com metade do tamanho', '20 cm na frente, real', 'no infinito', '40 cm atrás, maior', '10 cm na frente, invertida'], c: 0, r: ['1/p\' = −1/20 − 1/20 = −1/10 → p\' = −10 cm.', 'A = 10/20 = +0,5: <b>virtual, direita, metade</b>.'] },
    { t: 'Num projetor, o slide fica a 6 cm de uma lente convergente de f = 5 cm. A imagem na tela fica a:', a: ['30 cm da lente, 5 vezes maior e invertida', '11 cm, 2 vezes maior', '30 cm, 5 vezes maior e direita', '1 cm, menor', '6 cm, do mesmo tamanho'], c: 0, r: ['1/p\' = 1/5 − 1/6 = 1/30 → p\' = 30 cm.', 'A = −30/6 = −5: <b>5 vezes maior, invertida</b> (por isso o slide vai de cabeça para baixo).'] },
    { t: 'Um raio passa do ar (n = 1) para um líquido, incidindo a 60° e refratando a 30° da normal. O índice de refração do líquido é (sen 60° ≈ 0,87):', a: ['≈ 1,73', '2', '0,58', '1,5', '1,33'], c: 0, r: ['1 × sen 60° = n × sen 30°.', 'n = 0,87/0,5 ≈ <b>1,73</b> (= √3).'] },
    { t: 'Um vidro tem n = √2 ≈ 1,41. O ângulo limite para a luz passando desse vidro para o ar é:', a: ['45°', '30°', '60°', '90°', '41°'], c: 0, r: ['sen L = 1/√2.', 'L = <b>45°</b>: acima disso, reflexão total.'] },
    { t: 'Um míope enxerga nitidamente só até 50 cm (ponto remoto). A lente que corrige tem vergência de:', a: ['−2 di', '+2 di', '−0,5 di', '+0,5 di', '−50 di'], c: 0, r: ['Lente divergente com foco no ponto remoto: f = −0,5 m.', 'V = 1/f = <b>−2 di</b>.'] },
    { t: 'Um hipermétrope só enxerga nítido a partir de 1 m. Para ler a 25 cm, sua lente deve ter:', a: ['+3 di', '+4 di', '−3 di', '+1 di', '+5 di'], c: 0, r: ['A lente leva o objeto a 25 cm para uma imagem a 1 m (virtual): V = 1/0,25 − 1/1.', '4 − 1 = <b>+3 di</b>, convergente.'] },
    { t: 'Dois espelhos planos formam um ângulo de 90°. Uma vela entre eles gera quantas imagens?', a: ['3', '4', '2', '1', 'infinitas'], c: 0, r: ['n = 360°/α − 1.', '360/90 − 1 = <b>3</b>.'] }
  ];

  const reais = [
    cursoMM.real('ENEM 2014 · Questão 68', 'Uma proposta de dispositivo capaz de indicar a qualidade da gasolina vendida em postos e, consequentemente, evitar fraudes, poderia utilizar o conceito de refração luminosa. Nesse sentido, a gasolina não adulterada, na temperatura ambiente, apresenta razão entre os senos dos raios incidente e refratado igual a 1,4. Desse modo, fazendo incidir o feixe de luz proveniente do ar com um angulo fixo e maior que zero, qualquer modificação no angulo do feixe refratado indicará adulteração no combustível.\n\nEm uma fiscalização rotineira, o teste apresentou o valor de 1,9. Qual foi o comportamento do raio refratado?',
      ['Mudou de sentido.', 'Sofreu reflexão total.', 'Atingiu o valor do ângulo limite.', 'Direcionou-se para a superfície de separação.', 'Aproximou-se da normal à superfície de separação.'], 4,
      ['A razão sen i/sen r é o índice de refração relativo. Subiu de 1,4 para 1,9 com o mesmo i.', 'Então sen r diminuiu: o ângulo refratado ficou menor, o raio <b>se aproximou da normal</b>. Resposta: E.'], 'Marcar reflexão total: ela só ocorre indo de um meio mais refringente para um menos refringente, não do ar para a gasolina.'),
    cursoMM.real('ENEM 2014 · Questão 50', 'É comum aos fotógrafos tirar fotos coloridas em ambiente iluminados por lampadas fluorescentes, que contêm uma forte composição de luz verde. A consequências desse fato na fotografia é que todos os objetos claros, principalmente os brancos, aparecerão esverdeados. Para equilibrar as cores, deve-se usar um filtro adequado para diminuir a intensidade da luz verde que chega aos sensores da câmera fotográfica. Na escolha desse filtro, utiliza-se o conhecimento da composição das cores-luz primárias: vermelho, verde e azul; e das cores-luz secundárias: amarelo = vermelho + verde, ciano = verde + azul e magenta = vermelho + azul.\n\nDisponível em: http://nautilus.fis.uc.pt. Acesso em 20 maio 2014 (adaptado)\n\nNa situação descrita, qual deve ser o filtro utilizado para que a fotografia apresente as cores naturais dos objetos?',
      ['Ciano.', 'Verde.', 'Amarelo.', 'Magenta.', 'Vermelho.'], 3,
      ['O filtro deve barrar o verde e deixar passar as outras duas primárias.', 'Vermelho + azul = <b>magenta</b>. Resposta: D.'], 'Escolher verde: ele deixaria passar justamente o excesso.'),
    cursoMM.real('ENEM 2009 · Questão 37', 'Sabe-se que o olho humano não consegue diferenciar componentes de cores e vê apenas a cor resultante, diferentemente do ouvido, que consegue distinguir, por exemplo, dois instrumentos diferentes tocados simultaneamente. Os raios luminosos do espectro visível, que têm comprimento de onda entre 380 nm e 780 nm, incidem na córnea, passam pelo cristalino e são projetados na retina. Na retina, encontram-se dois tipos de fotorreceptores, os cones e os bastonetes, que convertem a cor e a intensidade da luz recebida em impulsos nervosos. Os cones distinguem as cores primárias: vermelho, verde e azul, e os bastonetes diferenciam apenas níveis de intensidade, sem separar comprimentos de onda. Os impulsos nervosos produzidos são enviados ao cérebro por meio do nervo óptico, para que se dê a percepção da imagem.\n\nUm indivíduo que, por alguma deficiência, não consegue captar as informações transmitidas pelos cones, perceberá um objeto branco, iluminado apenas por luz vermelha, como',
      ['Um objeto indefinido, pois as células que captam a luz estão inativas.', 'Um objeto rosa, pois haverá mistura da luz vermelha com o branco do objeto.', 'Um objeto verde, pois o olho não consegue diferenciar componentes de cores.', 'Um objeto cinza, pois os bastonetes captam luminosidade, porém não diferenciam cor.', 'Um objeto vermelho, pois a retina capta a luz refletida pelo objeto, transformando-a em vermelho.'], 3,
      ['O objeto branco reflete a luz vermelha que recebe.', 'Sem os cones, só os bastonetes funcionam: percebem a intensidade, não a cor. O objeto aparece <b>cinza</b>. Resposta: D.']),
    cursoMM.real('ENEM 2017 · Questão 128', 'A retina é um tecido sensível à luz, localizado na parte posterior do olho, onde ocorre o processo de formação de imagem. Nesse tecido, encontram-se vários tipos celulares específicos. Um desses tipos celulares são cones, os quais convertem os diferentes comprimentos de onda da luz visível em sinais elétricos, que são transmitidos pelo nervo óptico até o cérebro.\n\nDisponível em: www.portaldaretina.com.br. Acesso em: 13 jun. 2012 (adaptado)\n\nEm relação à visão, a degeneração desse tipo celular irá',
      ['Comprometer a capacidade de visão em cores.', 'Impedir a projeção dos raios luminosos na retina.', 'Provocar a formação de imagens invertidas na retina.', 'Causar dificuldade de visualização de objetos próximos.', 'Acarretar a perda da capacidade de alterar o diâmetro da pupila.'], 0,
      ['O texto diz que os cones distinguem os comprimentos de onda, isto é, as cores.', 'Perdê-los <b>compromete a visão em cores</b>. Resposta: A.'], 'Escolher D: dificuldade para perto é hipermetropia ou presbiopia, ligadas ao foco, não aos cones.'),
    cursoMM.real('ENEM 2025 · Questão 101', 'Por que os olhos ficam vermelhos em algumas fotografias?\n\nEm fotos tiradas com câmeras fotográficas antigas, por vezes as pessoas aparecem com os olhos vermelhos. Isso ocorre porque a luz do flash da câmera incide diretamente no globo ocular, sendo refletida por uma região repleta de vasos sanguíneos.\n\nDisponível em: www.uol.com.br. Acesso em: 14 jun. 2017 (adaptado).\n\nEsse efeito é mais comum à noite ou em lugares pouco iluminados porque, com a pupila',
      ['dilatada, chega mais luz à retina.', 'retraída, chega mais luz vermelha à retina.', 'retraída, chega mais luz vermelha aos bastonetes.', 'retraída, chegam menos luzes azul e verde aos cones.', 'dilatada, chegam menos luzes azul e verde aos bastonetes.'], 0,
      ['No escuro, a pupila se abre (dilata) para entrar mais luz.', 'O flash entra inteiro, <b>chega mais luz à retina</b>, cheia de vasos, e volta vermelha para a câmera. Resposta: A.'])
  ];

  cursoMM.definir('luz-espelhos', {
    rotulo: 'Física · Módulo 6 · Curso completo', titulo: 'Óptica', icone: '🪞',
    abre: 'Propagação da luz, sombras e câmara escura, cores e filtros, reflexão, espelhos planos e esféricos, refração, lei de Snell, reflexão total e fibra óptica, dispersão, lentes, olho humano e defeitos da visão.',
    caps: [['c1', '☀️', 'A luz e sua propagação', 12], ['c2', '🎨', 'As cores', 12], ['c3', '🪞', 'Reflexão e espelhos', 16], ['c4', '🌈', 'Refração', 16], ['c5', '👓', 'Lentes e a visão', 15]],
    paginas, sims, basico, enem, dificil, reais,
    final: [basico[1], basico[3], enem[1], enem[3], enem[5], enem[8], enem[10], dificil[0], dificil[5], reais[2]],
    revisao: { centro: 'LUZ', mapa: [['Câmara escura', 'o/i = p/p\''], ['Cor', 'reflete a sua, absorve as outras'], ['Reflexão', 'i = r'], ['Gauss', '1/f = 1/p + 1/p\''], ['Aumento', 'A = −p\'/p'], ['Snell', 'n₁ sen i = n₂ sen r'], ['Vergência', 'V = 1/f (di)']],
      resumo: [['Espelho plano', 'virtual, direita, mesmo tamanho'], ['Convexo', 'campo maior, imagem menor'], ['Côncavo', 'foco junta os raios'], ['n maior', 'aproxima da normal'], ['Reflexão total', 'fibra óptica, diamante'], ['Miopia', 'antes da retina, divergente'], ['Hipermetropia', 'depois da retina, convergente']],
      armadilhas: ['Misturar luzes como se fossem tintas.', 'Esquecer o sinal negativo do foco no convexo e na divergente.', 'Achar que a frequência (cor) muda na refração.', 'Achar que reflexão total acontece do ar para a água.', 'Trocar as lentes da miopia e da hipermetropia.'] }
  });
})();
