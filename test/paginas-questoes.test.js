const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { markdown, carregarQuestoes, paginaDaQuestao, areaPeloNumero } = require('../ferramentas-seo/gerar-questoes');

test('markdown das páginas de questões escapa HTML e entende negrito, listas e imagens', () => {
  assert.strictEqual(markdown('a <script>x</script>'), '<p>a &lt;script&gt;x&lt;/script&gt;</p>');
  assert.strictEqual(markdown('**Resposta: D**.'), '<p><strong>Resposta: D</strong>.</p>');
  assert.match(markdown('1. um\n2. dois'), /^<ol><li>um<\/li><li>dois<\/li><\/ol>$/);
  assert.match(markdown('![](/img/questoes/x.jpg)'), /<img src="\/img\/questoes\/x.jpg"/);
  assert.doesNotMatch(markdown('![](javascript:alert(1))'), /<img/);
});

test('área pela posição na prova', () => {
  assert.strictEqual(areaPeloNumero(2024, 97), 'natureza');
  assert.strictEqual(areaPeloNumero(2013, 92), 'linguagens');
  assert.strictEqual(areaPeloNumero(2009, 154), 'matematica');
});

test('cada página tem gabarito que bate com a resolução, link de treino e está no sitemap', () => {
  const { prontas } = carregarQuestoes();
  assert.ok(prontas.length >= 40);
  const sitemap = fs.readFileSync(path.join(__dirname, '..', 'sitemap.xml'), 'utf8');
  for (const q of prontas) {
    const html = paginaDaQuestao(q, prontas);
    const letra = 'ABCDE'[q.correta];
    assert.match(html, new RegExp(`Gabarito: ${letra}<`), q.chave);
    assert.match(html, new RegExp(`href="/\\?origem=questao&treinar=${q.area}"`), q.chave);
    assert.match(html, new RegExp(`<link rel="canonical" href="https://mmestudos.com.br/questoes/${q.chave}.html">`));
    assert.doesNotMatch(html, /github\.io/, q.chave);
    assert.ok(sitemap.includes(`/questoes/${q.chave}.html`), `${q.chave} fora do sitemap (rode node ferramentas-seo/gerar-questoes.js)`);
    assert.ok(fs.existsSync(path.join(__dirname, '..', 'questoes', `${q.chave}.html`)), `${q.chave} sem página`);
  }
});

test('imagens citadas nas páginas existem no repositório', () => {
  for (const arq of fs.readdirSync(path.join(__dirname, '..', 'questoes'))) {
    const html = fs.readFileSync(path.join(__dirname, '..', 'questoes', arq), 'utf8');
    for (const [, src] of html.matchAll(/<img src="(\/[^"]+)"/g)) {
      assert.ok(fs.existsSync(path.join(__dirname, '..', src)), `${arq}: ${src}`);
    }
  }
});
