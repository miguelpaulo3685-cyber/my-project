// Curso de Sistemas de equações (Matemática · Módulo 3). Conteúdo próprio do M&M Estudos.
(() => {
  const { por, N, COR, barra, largura, texto, br } = cursoMM.kit();
  const $ = (raiz, id) => raiz.querySelector('#' + id);
  const P = (h) => `<section class="au-bloco"><h2>Confira se entendeu</h2>${h}</section>`;
  const perg = (txt, alts, certa, porque) => `<div class="au-pergunta" data-certa="${certa}" data-porque="${porque}"><p>${txt}</p>${alts.map(a => `<button type="button" class="au-alt">${a}</button>`).join('')}<div class="au-retorno" aria-live="polite"></div></div>`;
  const ctl = (id, rot, min, max, v) => `<div class="au-controle"><label for="${id}">${rot}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><output id="${id}-o">${v}</output></div>`;
  const m = n => String(n).replace('-', '−');

  const paginas = {
    c1: `<header><div class="au-trilha">Aprender · Capítulo 1</div><h1>Duas incógnitas, duas pistas</h1>
      <p class="au-abre">Com uma só informação, "x + y = 10" tem infinitas respostas. Uma segunda pista corta as possibilidades até sobrar uma. Isso é um sistema.</p></header>
      <section class="cr-sim" aria-label="Galinhas e coelhos"><h3>Galinhas e coelhos: 20 cabeças e quantos pés?</h3>
        ${ctl('s1-g', 'Galinhas (chute)', 0, 20, 10)}${ctl('s1-p', 'Pés contados', 40, 80, 56)}
        <div id="s1-bichos" style="font-size:1.3rem;line-height:1.6;word-break:break-all"></div>
        <p class="au-formula" id="s1-conta"></p><div class="au-recado" id="s1-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Uma pista não basta</h2>
        <div class="au-filme" data-filme="pistas" aria-label="Animação: x + y = 10 e x − y = 4"></div>
        <p>x + y = 10: pode ser 1 e 9, 2 e 8, 5 e 5... Agora junte "x − y = 4". Entre os pares que somam 10, só <b>7 e 3</b> têm diferença 4. Duas equações, duas incógnitas: uma solução.</p></section>
      <section class="au-bloco"><h2>Montar o sistema</h2>
        <p>Galinhas (g) e coelhos (c): 20 cabeças → <b>g + c = 20</b>; 56 pés → <b>2g + 4c = 56</b>. Cada frase com número vira uma equação. Chame de letras <b>as duas coisas que você não sabe</b>.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> uma equação para cada informação; duas incógnitas pedem duas equações independentes.</p></section>
      ${P(perg('Dois números somam 15 e a diferença é 3. O maior é:', ['9', '6', '12', '7,5'], 0, 'x + y = 15 e x − y = 3 → 2x = 18 → 9.') + perg('Num estacionamento há carros e motos, 30 veículos e 100 rodas. Quantas motos?', ['10', '20', '15', '25'], 0, 'c + m = 30; 4c + 2m = 100 → 2c = 40 → c = 20, m = 10.'))}`,
    c2: `<header><div class="au-trilha">Aprender · Capítulo 2</div><h1>Substituição e adição</h1>
      <p class="au-abre">Dois métodos, a mesma ideia: transformar duas equações com duas letras em uma equação com uma letra só.</p></header>
      <section class="cr-sim" aria-label="Método da adição"><h3>Escolha por quanto multiplicar para sumir com o y</h3>
        ${ctl('s2-k', 'Multiplicar a 2ª equação por', -3, 3, 2)}
        <p class="au-formula" id="s2-eq"></p><div class="au-recado" id="s2-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Substituição</h2>
        <div class="au-filme" data-filme="subst" aria-label="Animação: substituição"></div>
        <p>{ x + y = 10; x − y = 4 }. Da 1ª: x = 10 − y. Na 2ª: (10 − y) − y = 4 → 10 − 2y = 4 → y = 3. Volta: x = 7. Use quando uma letra já está quase sozinha.</p></section>
      <section class="au-bloco"><h2>Adição (eliminação)</h2>
        <p>{ 3x + 2y = 16; x − y = 2 }. Multiplique a 2ª por 2: 2x − 2y = 4. Some com a 1ª: <b>5x = 20</b> → x = 4. Volta: y = 2. Use quando dá para deixar os coeficientes de uma letra opostos.</p>
        <p><b>Sempre confira</b> nas duas equações: 3 · 4 + 2 · 2 = 16 ✓; 4 − 2 = 2 ✓.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> substituição isola e troca; adição soma para cancelar uma letra. Confira nas duas.</p></section>
      ${P(perg('{ 2x + y = 11; x − y = 1 } → x =', ['4', '3', '5', '6'], 0, 'Somando: 3x = 12 → x = 4 (e y = 3).') + perg('{ y = 2x; x + y = 12 } → y =', ['8', '4', '6', '24'], 0, 'x + 2x = 12 → x = 4, y = 8.'))}`,
    c3: `<header><div class="au-trilha">Aprender · Capítulo 3</div><h1>O gráfico do sistema e os problemas</h1>
      <p class="au-abre">Cada equação do 1º grau com duas letras é uma reta. A solução do sistema é o ponto onde as retas se cruzam. E se elas não se cruzarem?</p></header>
      <section class="cr-sim" aria-label="Retas do sistema"><h3>Mova a segunda reta: cruzam, coincidem ou são paralelas?</h3>
        ${ctl('s3-a', 'Inclinação da reta 2', -3, 3, -1)}${ctl('s3-b', 'Onde corta o eixo y', -6, 8, 6)}
        <svg id="s3-svg" viewBox="-8 -8 16 16" style="width:100%;max-width:300px;display:block;margin:auto;background:var(--superficie-2);border-radius:8px"></svg>
        <p class="au-formula" id="s3-conta"></p><div class="au-recado" id="s3-recado" aria-live="polite"></div></section>
      <section class="au-bloco"><h2>Três possibilidades</h2>
        <div class="au-filme" data-filme="retas" aria-label="Animação: retas que se cruzam, paralelas e coincidentes"></div>
        <ul class="au-pegadinhas"><li><b>Cruzam num ponto:</b> uma solução (sistema possível e determinado).</li><li><b>Paralelas:</b> nenhuma solução (impossível). Ex.: x + y = 3 e x + y = 5.</li><li><b>Coincidentes:</b> infinitas soluções (indeterminado). Ex.: x + y = 3 e 2x + 2y = 6.</li></ul></section>
      <section class="au-bloco"><h2>Problemas clássicos</h2>
        <p><b>Ingressos:</b> inteira R$ 20, meia R$ 10, 50 pessoas, R$ 800 → i + m = 50; 20i + 10m = 800 → i = 30, m = 20.</p>
        <p><b>Idades:</b> "hoje o pai tem o triplo; daqui a 10 anos terá o dobro" → p = 3f; p + 10 = 2(f + 10) → f = 10, p = 30.</p>
        <p class="cr-ideia"><b>Ideia-chave:</b> solução = ponto de encontro das retas. Paralelas: nenhuma; mesma reta: infinitas.</p></section>
      ${P(perg('O sistema { x + 2y = 4; 2x + 4y = 10 } tem:', ['uma solução', 'nenhuma solução', 'infinitas soluções', 'duas soluções'], 1, 'A 2ª dividida por 2 dá x + 2y = 5: paralela à 1ª.') + perg('Um teatro vendeu 200 ingressos, inteira a R$ 30 e meia a R$ 15, arrecadando R$ 4 800. Quantas meias?', ['80', '120', '100', '60'], 0, 'i + m = 200; 30i + 15m = 4 800 → 2i + m = 320 → i = 120, m = 80.'))}`
  };

  const sims = {
    c1(raiz) {
      const g = $(raiz, 's1-g'), p = $(raiz, 's1-p');
      const des = () => {
        const G = +g.value, Pp = +p.value, C = 20 - G, pes = 2 * G + 4 * C; $(raiz, 's1-g-o').textContent = G; $(raiz, 's1-p-o').textContent = Pp;
        $(raiz, 's1-bichos').textContent = '🐔'.repeat(G) + '🐇'.repeat(C);
        $(raiz, 's1-conta').textContent = `${G} galinhas × 2 + ${C} coelhos × 4 = ${pes} pés (meta: ${Pp})`;
        const certo = (80 - Pp) / 2;
        $(raiz, 's1-recado').textContent = pes === Pp ? `Acertou! g + c = 20 e 2g + 4c = ${Pp} → ${G} galinhas e ${C} coelhos.` : Pp % 2 ? 'Com número ímpar de pés não há solução.' : `${pes > Pp ? 'Pés demais: troque coelhos por galinhas' : 'Pés de menos: troque galinhas por coelhos'} (cada troca muda 2 pés). Resposta: ${certo} galinhas.`;
      };
      g.addEventListener('input', des); p.addEventListener('input', des); des();
    },
    c2(raiz) {
      const k = $(raiz, 's2-k');
      const des = () => {
        const K = +k.value; $(raiz, 's2-k-o').textContent = m(K);
        const [a2, b2, c2] = [1 * K, -1 * K, 2 * K];
        $(raiz, 's2-eq').textContent = `3x + 2y = 16  |  ${m(a2)}x ${b2 < 0 ? '−' : '+'} ${Math.abs(b2)}y = ${m(c2)}  →  soma: ${m(3 + a2)}x ${2 + b2 < 0 ? '−' : '+'} ${Math.abs(2 + b2)}y = ${m(16 + c2)}`;
        $(raiz, 's2-recado').textContent = 2 + b2 === 0 ? `O y sumiu! ${3 + a2}x = ${16 + c2} → x = ${(16 + c2) / (3 + a2)}; volta e acha y = 2.` : K === 0 ? 'Multiplicar por 0 apaga a equação: perdeu a informação.' : 'O y ainda está lá. Os coeficientes do y precisam ser opostos (+2 e −2).';
      };
      k.addEventListener('input', des); des();
    },
    c3(raiz) {
      const a = $(raiz, 's3-a'), b = $(raiz, 's3-b');
      const reta = (k, c, cor) => `<line x1="-8" y1="${-(k * -8 + c)}" x2="8" y2="${-(k * 8 + c)}" stroke="${cor}" stroke-width=".18"/>`;
      const des = () => {
        const A = +a.value, B = +b.value; $(raiz, 's3-a-o').textContent = m(A); $(raiz, 's3-b-o').textContent = m(B);
        let pt = '', txt;
        if (A === 1) txt = B === 0 ? 'Coincidentes: infinitas soluções (indeterminado).' : 'Paralelas: nenhuma solução (impossível).';
        else { const x = B / (1 - A), y = x; pt = `<circle cx="${x}" cy="${-y}" r=".35" fill="${COR.verde}"/>`; txt = `Cruzam em (${br(x, 2)}; ${br(y, 2)}): uma solução.`; }
        $(raiz, 's3-svg').innerHTML = `<line x1="-8" y1="0" x2="8" y2="0" stroke="currentColor" stroke-width=".06" opacity=".5"/><line x1="0" y1="-8" x2="0" y2="8" stroke="currentColor" stroke-width=".06" opacity=".5"/>${reta(1, 0, COR.azul)}${reta(A, B, COR.amarelo)}${pt}`;
        $(raiz, 's3-conta').textContent = `{ y = x ;  y = ${m(A)}x ${B < 0 ? '−' : '+'} ${Math.abs(B)} }`;
        $(raiz, 's3-recado').textContent = txt;
      };
      a.addEventListener('input', des); b.addEventListener('input', des); des();
    }
  };

  const filmes = {
    pistas: { montar: p => ({ t: texto(p, 'x + y = 10', 50, 18, 'au-medio'), u: texto(p, '', 50, 44, 'au-pequeno'), v: texto(p, '', 50, 68, 'au-medio'), w: texto(p, '', 50, 90, 'au-medio') }), passos: [
      [2200, 'Só com x + y = 10, há muitas respostas.', a => por(a.u, { html: '1 e 9 · 2 e 8 · 3 e 7 · 5 e 5 · 7 e 3 ...' })],
      [2600, 'Segunda pista: <b>x − y = 4</b>.', a => por(a.v, { html: N('x − y = 4', 'au-medio') })],
      [3000, 'Só um par serve nas duas: <b>7 e 3</b>.', a => por(a.w, { html: N('x = 7, y = 3', 'au-medio au-certo-txt') })]] },
    subst: { montar: p => ({ t: texto(p, 'x + y = 10 · x − y = 4', 50, 16, 'au-medio'), u: texto(p, '', 50, 40, 'au-medio'), v: texto(p, '', 50, 64, 'au-medio'), w: texto(p, '', 50, 88, 'au-medio') }), passos: [
      [2200, 'Isole x na 1ª: x = 10 − y.', a => por(a.u, { html: N('x = 10 − y', 'au-medio') })],
      [2600, 'Substitua na 2ª: (10 − y) − y = 4.', a => por(a.v, { html: N('10 − 2y = 4 → y = 3', 'au-medio au-cor-d') })],
      [2800, 'Volte: x = 10 − 3 = 7.', a => por(a.w, { html: N('(7; 3)', 'au-medio au-certo-txt') })]] },
    retas: { montar: p => ({ a: barra(p, 'cruzam: 1 solução', 6, 22, 0, COR.verde), b: barra(p, 'paralelas: nenhuma', 6, 48, 0, COR.vermelho), c: barra(p, 'coincidem: infinitas', 6, 74, 0, COR.azul) }), passos: [
      [2400, 'Retas com inclinações diferentes se cruzam: <b>uma solução</b>.', a => largura(a.a, 70, 'cruzam: 1 solução')],
      [2600, 'Mesma inclinação, alturas diferentes: <b>paralelas</b>, nenhuma.', a => largura(a.b, 70, 'paralelas: nenhuma')],
      [2600, 'Mesma reta escrita de dois jeitos: <b>infinitas</b>.', a => largura(a.c, 70, 'coincidem: infinitas')]] }
  };

  const basico = [
    { t: '{ x + y = 12; x − y = 2 } → x =', a: ['7', '5', '6', '10'], c: 0, r: ['Somando: 2x = 14.', '<b>x = 7</b>.'] },
    { t: '{ x = 3y; x + y = 20 } → y =', a: ['5', '15', '4', '6,67'], c: 0, r: ['3y + y = 20.', '<b>y = 5</b>.'] },
    { t: '{ 2x + 3y = 12; x + 3y = 9 } → x =', a: ['3', '2', '1', '6'], c: 0, r: ['Subtraindo: x = 3.', '<b>3</b>.'] },
    { t: '{ 3x − y = 5; x + y = 7 } → y =', a: ['4', '3', '2', '5'], c: 0, r: ['Somando: 4x = 12 → x = 3.', 'y = 7 − 3 = <b>4</b>.'] },
    { t: 'O sistema { x + y = 2; 3x + 3y = 6 } é:', a: ['determinado', 'impossível', 'indeterminado', 'sem sentido'], c: 2, r: ['A 2ª é a 1ª × 3: mesma reta.', '<b>Indeterminado</b>.'] },
    { t: 'Um lanche e um suco custam R$ 13; dois lanches e um suco, R$ 22. O suco custa:', a: ['R$ 4', 'R$ 9', 'R$ 5', 'R$ 3'], c: 0, r: ['Subtraindo: lanche = 9.', 'Suco: 13 − 9 = <b>R$ 4</b>.'] }
  ];
  const enem = [
    { t: 'Numa prova de 20 questões, cada acerto vale +5 e cada erro −2. Um aluno respondeu tudo e fez 51 pontos. Quantas acertou?', a: ['13', '11', '15', '7', '10'], c: 0, r: ['a + e = 20; 5a − 2e = 51 → 5a − 2(20 − a) = 51 → 7a = 91.', '<b>a = 13</b>.'], armadilha: 'Esquecer que o erro desconta pontos.' },
    { t: 'Uma loja vendeu 40 camisetas de R$ 25 e R$ 40, faturando R$ 1 300. Quantas de R$ 40?', a: ['20', '10', '30', '25', '15'], c: 0, r: ['x + y = 40; 25x + 40y = 1 300 → 25(40 − y) + 40y = 1 300 → 15y = 300.', '<b>y = 20</b>.'] },
    { t: 'Hoje a mãe tem o quádruplo da idade da filha. Daqui a 6 anos terá o triplo. Quantos anos a filha tem hoje?', a: ['12', '6', '8', '10', '18'], c: 0, r: ['m = 4f; m + 6 = 3(f + 6) → 4f + 6 = 3f + 18.', '<b>f = 12</b> (mãe com 48).'] },
    { t: 'Um café com 2 pães custa R$ 8 e 2 cafés com 1 pão custam R$ 10. Quanto custam 1 café e 1 pão?', a: ['R$ 6', 'R$ 4', 'R$ 9', 'R$ 3', 'R$ 18'], c: 0, r: ['c + 2p = 8; 2c + p = 10. Somando: 3c + 3p = 18.', 'c + p = <b>R$ 6</b> (sem precisar achar cada um).'] },
    { t: 'Duas torneiras A e B enchem juntas 900 L por hora. A sozinha enche o dobro de B. Quanto A enche por hora?', a: ['600 L', '450 L', '300 L', '1 800 L', '500 L'], c: 0, r: ['a + b = 900; a = 2b → 3b = 900.', 'b = 300; <b>a = 600 L</b>.'] },
    { t: 'Num cofre há 50 moedas de 25 e de 50 centavos, somando R$ 17,50. Quantas moedas de 50 centavos?', a: ['20', '30', '25', '15', '35'], c: 0, r: ['x + y = 50; 0,25x + 0,50y = 17,5 → x + 2y = 70.', 'Subtraindo: <b>y = 20</b>.'] }
  ];
  const dificil = [
    { t: 'Para que valor de k o sistema { x + 2y = 3; 2x + ky = 5 } não tem solução?', a: ['4', '2', '−4', '1', '6'], c: 0, r: ['Sem solução: retas paralelas → coeficientes proporcionais: 1/2 = 2/k → k = 4.', 'E 3/5 ≠ 1/2: paralelas distintas. <b>k = 4</b>.'] },
    { t: '{ x + y + z = 6; x − y = 1; y − z = 1 } → x =', a: ['3', '2', '1', '4', '6'], c: 0, r: ['x = y + 1 e z = y − 1.', '(y + 1) + y + (y − 1) = 6 → y = 2; <b>x = 3</b>.'] },
    { t: 'Um número de dois algarismos tem soma dos algarismos 9. Invertendo os algarismos, aumenta 27. O número é:', a: ['36', '63', '45', '27', '18'], c: 0, r: ['a + b = 9; (10b + a) − (10a + b) = 27 → b − a = 3.', 'b = 6, a = 3: <b>36</b>.'] },
    { t: 'Uma lancha sobe um rio a 12 km/h e desce a 20 km/h (em relação à margem). A velocidade da correnteza é:', a: ['4 km/h', '8 km/h', '16 km/h', '2 km/h', '6 km/h'], c: 0, r: ['v − c = 12; v + c = 20.', '2c = 8 → <b>c = 4 km/h</b> (e v = 16).'] },
    { t: 'Três amigos: A e B pesam juntos 130 kg; B e C, 140 kg; A e C, 150 kg. O mais pesado tem:', a: ['80 kg', '70 kg', '60 kg', '75 kg', '90 kg'], c: 0, r: ['Somando tudo: 2(A + B + C) = 420 → A + B + C = 210.', 'C = 210 − 130 = <b>80 kg</b> (A = 70, B = 60).'] }
  ];

  cursoMM.definir('sistemas', {
    rotulo: 'Matemática · Módulo 3 · Curso completo', titulo: 'Sistemas de equações', icone: '🔀',
    abre: 'Duas incógnitas e duas pistas: montar o sistema, substituição e adição, a solução como encontro de retas, e os problemas de ingressos, idades e moedas.',
    caps: [['c1', '🐔', 'Montar o sistema', 12], ['c2', '🔧', 'Substituição e adição', 14], ['c3', '✖️', 'Retas e problemas', 15]],
    paginas, sims, filmes, basico, enem, dificil, reais: [],
    final: [basico[3], basico[5], enem[0], enem[2], enem[3], dificil[0], dificil[2], dificil[4]],
    revisao: { centro: 'SISTEMAS', mapa: [['2 incógnitas', '2 equações'], ['Substituição', 'isola e troca'], ['Adição', 'cancela uma letra'], ['Cruzam', '1 solução'], ['Paralelas', 'nenhuma'], ['Coincidentes', 'infinitas']],
      resumo: [['Cada informação', 'uma equação'], ['Coeficientes opostos', 'some as equações'], ['Letra quase sozinha', 'substituição'], ['Pedem x + y', 'some as equações direto'], ['Paralelas', 'coeficientes proporcionais, termo não'], ['Confira', 'nas duas equações'], ['3 incógnitas', '3 equações']],
      armadilhas: ['Multiplicar só um lado ao preparar a adição.', 'Achar x e esquecer de voltar para achar y.', 'Responder x quando a pergunta pede y.', 'Montar com centavos e reais misturados.'] }
  });
})();
