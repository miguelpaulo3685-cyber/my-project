// Testes das telas principais num navegador de verdade, com o servidor simulado (não usa o banco).
// Rodar: npm run test:telas
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const QUESTOES = JSON.parse(fs.readFileSync(path.join(__dirname, 'dados', 'questoes.json'), 'utf8'));
const reel = (id, titulo, meu) => ({ id, youtube_id: 'dQw4w9WgXcQ', plataforma: 'youtube', titulo, descricao: '', tipo: 'dica', area: 'humanas',
  canal: 'Canal', curtidas: 1, comentarios: 0, curti: false, salvei: false, status: 'aprovado', meu });

// Player do YouTube de mentira: avisa o estado como o de verdade e obedece a pausar e continuar.
const PLAYER = `<html><body style="margin:0;background:#264"><script>
  let estado = -1;
  const avisa = s => { estado = s; parent.postMessage(JSON.stringify({ event: 'infoDelivery', info: { playerState: s } }), '*'); };
  addEventListener('message', e => { const d = JSON.parse(e.data);
    if (d.event === 'listening') avisa(estado === -1 ? 1 : estado);
    if (d.func === 'pauseVideo') avisa(2);
    if (d.func === 'playVideo') avisa(1); });
</script></body></html>`;

async function preparar(page) {
  const erros = [];
  page.on('pageerror', e => erros.push(e.message));
  await page.route(/^https?:\/\/(?!localhost)/, r => {
    const u = r.request().url();
    if (u.includes('youtube-nocookie.com/embed')) return r.fulfill({ body: PLAYER, contentType: 'text/html' });
    return r.abort();
  });
  await page.route('http://localhost:3000/**', r => {
    const u = new URL(r.request().url());
    if (u.pathname.startsWith('/api/questoes/')) return r.fulfill({ json: QUESTOES });
    if (u.pathname.includes('/comentarios')) return r.fulfill({ json: { comentarios: [] } });
    if (u.pathname.startsWith('/api/reels')) return r.fulfill({ json: { reels: [reel(1, 'Meu reel', true), reel(2, 'Reel de outra pessoa', false)], mais: false, moderador: false } });
    return r.fulfill({ status: 404, json: {} });
  });
  return erros;
}

async function entrarSemConta(page) {
  await page.goto('/index.html');
  await page.getByText('Pular para entrar').click();
  await page.getByText('Montar meu plano sem cadastro').click();
}

async function fecharBoasVindas(page) {
  await page.getByText('Agora não, quero explorar sozinho').click();
}

test('mentoria: quem chega sem conta responde, recebe o plano e começa', async ({ page }) => {
  const erros = await preparar(page);
  await entrarSemConta(page);
  const seguir = page.locator('#mt-seguir');
  const marcar = nome => page.locator('.mt-pergunta label', { hasText: nome }).first().click();
  await expect(seguir).toBeDisabled();
  await marcar('Ainda não sei'); await seguir.click();
  await marcar('ENEM 20'); await marcar('No ensino médio'); await seguir.click();
  await marcar('Não fiz ou não lembro'); await seguir.click();
  for (const dia of ['Sáb', 'Dom']) await marcar(dia);
  await seguir.click();
  await marcar('1 hora'); await seguir.click();
  await marcar('À noite'); await seguir.click();
  await marcar('Matemática'); await seguir.click();
  await marcar('Dois assuntos por dia'); await seguir.click();
  await marcar('Questões'); await seguir.click();
  await expect(page.locator('.mt-bloco')).toHaveCount(2);
  await page.evaluate(() => irPara('treinar'));
  await expect(page.locator('#mentoria-treinar')).toContainText('Hoje');
  await page.locator('#aba-mentoria').click();
  const questoes = page.locator('.mt-bloco', { hasText: 'questões' }).getByRole('button', { name: 'Começar' });
  if (await questoes.count()) {
    await questoes.first().click();
    await expect(page.locator('#lista-alts .alt').first()).toBeVisible();
  }
  expect(erros).toEqual([]);
});

test('questão: responder as 5 e ver o resultado', async ({ page }) => {
  const erros = await preparar(page);
  await entrarSemConta(page);
  await fecharBoasVindas(page);
  await page.evaluate(() => abrirMateria('matematica'));
  for (let i = 0; i < 5; i++) {
    await page.locator('#lista-alts .alt').first().tap();
    await page.locator('#confirmar-resposta').tap();
    const seguir = page.locator('#area-resultado .acao', { hasText: /Próxima questão|Ver resultado/ });
    await expect(seguir).toBeVisible();
    await seguir.tap();
  }
  await expect(page.locator('#tela-resultado')).toBeVisible();
  expect(erros).toEqual([]);
});

test('trilhas: a matéria escolhida aparece na barra e a aula abre', async ({ page }) => {
  const erros = await preparar(page);
  await entrarSemConta(page);
  await fecharBoasVindas(page);
  await page.evaluate(() => irPara('trilha'));
  const barra = page.locator('.tm-materias');
  await barra.locator('button', { hasText: 'História' }).tap();
  await expect(page.locator('.tr-topo h1')).toContainText('História');
  const ativa = await barra.locator('button.ativa').boundingBox(), caixa = await barra.boundingBox();
  expect(ativa.x).toBeGreaterThanOrEqual(caixa.x - 1);
  expect(ativa.x + ativa.width).toBeLessThanOrEqual(caixa.x + caixa.width + 1);
  await page.locator('.tr-continuar').tap();
  await expect(page.locator('.aula h1')).toBeVisible();
  expect(erros).toEqual([]);
});

test('aulas: todas as aulas das trilhas abrem sem erro', async ({ page }) => {
  test.setTimeout(600000);
  const erros = await preparar(page);
  await entrarSemConta(page);
  await fecharBoasVindas(page);
  await page.evaluate(() => indiceTrilhas());
  const ids = await page.evaluate(() => Object.values(TRILHAS).flatMap(m => m.modulos.flatMap(x => x.aulas.map(a => a[0]))));
  expect(ids.length).toBeGreaterThan(200);
  const falhas = [];
  for (const id of ids) {
    erros.length = 0;
    await page.evaluate(() => document.querySelectorAll('.aula h1').forEach(h => h.remove()));
    await page.evaluate(id => abrirAula(id), id);
    const abriu = await page.locator(`.aula h1`).first().waitFor({ timeout: 8000 }).then(() => true, () => false);
    await page.evaluate(() => document.querySelectorAll('.aula .au-cena input[type=range]').forEach(r => { r.value = r.max; r.dispatchEvent(new Event('input')); }));
    if (!abriu || erros.length) falhas.push(`${id}: ${abriu ? erros.join(' | ') : 'não abriu'}`);
  }
  expect(falhas).toEqual([]);
});

test('cursos: todas as etapas de todos os cursos completos abrem sem erro', async ({ page }) => {
  test.setTimeout(600000);
  const erros = await preparar(page);
  await entrarSemConta(page);
  await fecharBoasVindas(page);
  await page.evaluate(() => indiceTrilhas());
  const ids = await page.evaluate(() => Object.keys(window.TRILHAS_MM.cursos));
  expect(ids.length).toBeGreaterThan(30);
  const falhas = [];
  for (const id of ids) {
    erros.length = 0;
    await page.evaluate(id => abrirAula(id), id);
    const abriu = await page.waitForFunction(id => window.cursoMM && cursoMM.cursos[id], id, { timeout: 10000 }).then(() => true, () => false);
    if (!abriu) { falhas.push(`${id}: não abriu`); continue; }
    const etapas = await page.evaluate(id => cursoMM.cursos[id].etapas.filter(e => e.tipo !== 'aula').map(e => e.id), id);
    for (const e of etapas) {
      await page.evaluate(([id, e]) => { document.getElementById('tela-aula').innerHTML = ''; cursoMM.etapa(id, e); }, [id, e]);
      const ok = await page.waitForFunction(() => { const t = document.getElementById('tela-aula'); return t && t.querySelector('.cr-barra') && !/Abrindo…|Não consegui abrir/.test(t.textContent); }, null, { timeout: 8000 }).then(() => true, () => false);
      await page.evaluate(() => document.querySelectorAll('#tela-aula .cr-sim input[type=range]').forEach(r => { r.value = r.max; r.dispatchEvent(new Event('input')); r.value = r.min; r.dispatchEvent(new Event('input')); }));
      if (!ok || erros.length) { falhas.push(`${id}/${e}: ${ok ? erros.join(' | ') : 'não abriu'}`); erros.length = 0; }
    }
  }
  expect(falhas).toEqual([]);
});

test('cursos: dicas em degraus, simulação no erro e revisão em 1, 3 e 7 dias', async ({ page }) => {
  const erros = await preparar(page);
  await entrarSemConta(page);
  await fecharBoasVindas(page);
  await page.evaluate(() => indiceTrilhas());
  await page.evaluate(() => abrirAula('cadeias-alimentares'));
  await page.locator('.cr-etapa', { hasText: 'Nível 1' }).first().tap();
  for (let i = 0; i < 4; i++) await page.locator('[data-dica]').tap();
  await expect(page.locator('.cr-dicas li')).toHaveCount(4);
  await expect(page.locator('[data-dica]')).toHaveCount(0);
  // Acertar com a resposta à vista não conta como acerto: a questão volta na revisão.
  const letra = (await page.locator('.cr-dicas li').last().textContent()).match(/letra ([A-E])/)[1];
  await page.locator('.cr-alt').nth('ABCDE'.indexOf(letra)).tap();
  await expect(page.locator('.cr-quiz-topo')).toContainText('0 acertos');
  await page.locator('[data-ver-sim]').tap();
  await expect(page.locator('.cr-sim-aqui .cr-sim')).toBeVisible();
  const revisao = await page.evaluate(() => {
    const id = 'cadeias-alimentares', hoje = cursoMM.diaDaqui(0), dias = [];
    const ref = Object.keys(cursoMM.lerGuardado('erros')[id])[0];
    const em = () => cursoMM.lerGuardado('erros')[id][ref];
    dias.push(Math.round((em().em - hoje) / 864e5));
    for (let k = 0; k < 3; k++) { cursoMM.anotar(id, ref, true, true); if (em()) dias.push(Math.round((em().em - hoje) / 864e5)); }
    const saiu = !em();
    cursoMM.guardarNo('erros', { [id]: { [ref]: { p: 0, em: hoje } } });
    cursoMM.abrir(id);
    return { dias, saiu };
  });
  expect(revisao).toEqual({ dias: [1, 3, 7], saiu: true });
  await page.getByRole('button', { name: 'Revisar agora' }).tap();
  await page.locator('.cr-alt').first().tap();
  await page.locator('.cr-proxima').tap();
  await expect(page.locator('.cr-resultado')).toBeVisible();
  // Sem terminar a lista, ela volta do ponto em que a pessoa parou.
  await page.evaluate(() => cursoMM.etapa('cadeias-alimentares', 'n1'));
  await expect(page.locator('.cr-quiz-topo')).toContainText('Questão 2 de 12');
  // A dúvida vai para a Comunidade já com o enunciado, e só é publicada se a pessoa enviar.
  await page.evaluate(() => { usuarioLogado = { id: 1, username: 'teste' }; cursoMM.perguntarNaComunidade('cadeias-alimentares', cursoMM.cursos['cadeias-alimentares'].banco['n1.0']); });
  await expect(page.locator('#titulo-pergunta')).toHaveValue(/Dúvida em Cadeias alimentares/);
  await expect(page.locator('#texto-pergunta')).toHaveValue(/couves/);
  expect(erros).toEqual([]);
});

test('reels: toca, pausa com a capa por cima e a lixeira só aparece no reel da pessoa', async ({ page }) => {
  const erros = await preparar(page);
  await entrarSemConta(page);
  await fecharBoasVindas(page);
  await page.evaluate(() => irPara('reels'));
  const quadro = page.locator('.reel.tocando .reel-quadro');
  await expect(quadro.locator('iframe.yt')).toHaveCount(1);
  await expect(page.locator('.reel').nth(0).locator('[aria-label="Apagar reel"]')).toHaveCount(1);
  await expect(page.locator('.reel').nth(1).locator('[aria-label="Apagar reel"]')).toHaveCount(0);
  await page.evaluate(() => { somReels = true; });
  await quadro.locator('.reel-toque').click();
  await expect(quadro).toHaveClass(/pausado/);
  await quadro.locator('.reel-toque').click();
  await expect(quadro).not.toHaveClass(/pausado/);
  expect(erros).toEqual([]);
});

test('telas sem conta abrem sem erro', async ({ page }) => {
  const erros = await preparar(page);
  await entrarSemConta(page);
  await fecharBoasVindas(page);
  for (const tela of ['treinar', 'mentoria', 'explorar', 'comunidade', 'redacao', 'simulado']) {
    await page.evaluate(t => irPara(t), tela);
    await expect(page.locator(`#tela-${tela}`)).toBeVisible();
  }
  await page.evaluate(() => abrirArena());
  await expect(page.locator('#tela-arena')).toBeVisible();
  expect(erros).toEqual([]);
});

test('simulador do SISU: nota de corte de 2026, comparação com 2025 e concorrência', async ({ page }) => {
  const erros = await preparar(page);
  await page.goto('/sisu.html');
  for (const [id, v] of [['red', '820'], ['lin', '700'], ['hum', '710'], ['nat', '690'], ['mat', '760']]) await page.fill(`#nota-${id}`, v);
  await page.selectOption('#f-uf', 'CE');
  await page.selectOption('#f-ies', 'UFC');
  const curso = await page.$$eval('#f-curso option', os => os.find(o => o.textContent.startsWith('Ciência da Computação (Fortaleza'))?.value);
  await page.selectOption('#f-curso', curso);
  const cartao = page.locator('#resultado .cartao.destaque');
  await expect(cartao).toContainText('775,58');
  await expect(cartao).toContainText('765,82');
  await expect(cartao).toContainText('2.009 inscritos');
  expect(erros).toEqual([]);
});
