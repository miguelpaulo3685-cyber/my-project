const test = require('node:test');
const assert = require('node:assert');
const { idDoYoutube } = require('../reels');

test('reels: lê o código do vídeo dos formatos de link do YouTube', () => {
  const id = 'dQw4w9WgXcQ';
  for (const link of [
    `https://www.youtube.com/shorts/${id}`, `https://youtube.com/shorts/${id}?feature=share`,
    `https://youtu.be/${id}`, `https://www.youtube.com/watch?v=${id}&t=10s`, `https://m.youtube.com/watch?v=${id}`,
    `https://www.youtube.com/embed/${id}`, `  https://youtu.be/${id}  `
  ]) assert.strictEqual(idDoYoutube(link), id, link);
});

test('reels: recusa link que não é do YouTube ou código inválido', () => {
  for (const link of ['https://www.tiktok.com/@x/video/1', 'https://youtube.com.golpe.com/shorts/dQw4w9WgXcQ',
    'javascript:alert(1)', 'https://youtu.be/curto', 'https://www.youtube.com/watch?v=<script>abcd', '', null, 42]) {
    assert.strictEqual(idDoYoutube(link), null, String(link));
  }
});

test('reels: título e canal pelo oEmbed; vídeo bloqueado fica de fora', async () => {
  const { infoDoYoutube } = require('../reels');
  const ok = async () => ({ ok: true, status: 200, json: async () => ({ title: ' Resolução ENEM 2019 Q.136 ', author_name: 'Prof. Fulano' }) });
  assert.deepStrictEqual(await infoDoYoutube('dQw4w9WgXcQ', ok), { titulo: 'Resolução ENEM 2019 Q.136', canal: 'Prof. Fulano' });
  assert.deepStrictEqual(await infoDoYoutube('dQw4w9WgXcQ', async () => ({ ok: false, status: 401 })), { indisponivel: true });
  assert.deepStrictEqual(await infoDoYoutube('dQw4w9WgXcQ', async () => { throw new Error('sem rede'); }), {});
});

test('reels: links do TikTok (completo e curto)', () => {
  const { lerLinkTiktok } = require('../reels');
  assert.deepStrictEqual(lerLinkTiktok('https://www.tiktok.com/@prof.fulano/video/7301234567890123456?is_from_webapp=1'),
    { id: '7301234567890123456', url: 'https://www.tiktok.com/@prof.fulano/video/7301234567890123456' });
  assert.deepStrictEqual(lerLinkTiktok('https://vt.tiktok.com/ZSgB2MjjX/'), { curto: true, url: 'https://vt.tiktok.com/ZSgB2MjjX/' });
  assert.ok(lerLinkTiktok('https://vm.tiktok.com/ZMabc123/').curto);
  assert.ok(lerLinkTiktok('https://www.tiktok.com/t/ZTabc123/').curto);
  for (const ruim of ['https://tiktok.com.golpe.com/@x/video/7301234567890123456', 'https://www.tiktok.com/@x', 'https://vt.tiktok.com/../../etc', 'javascript:alert(1)']) {
    assert.strictEqual(lerLinkTiktok(ruim), null, ruim);
  }
});

test('reels: link curto do TikTok vira o vídeo de verdade pelo oEmbed', async () => {
  const { infoDoVideo } = require('../reels');
  let pedido;
  const tiktok = async url => { pedido = url; return { ok: true, status: 200, json: async () => ({
    embed_product_id: '7301234567890123456', title: 'Dica de redação #enem', author_name: 'Prof. Fulano', author_url: 'https://www.tiktok.com/@prof.fulano' }) }; };
  assert.deepStrictEqual(await infoDoVideo('https://vt.tiktok.com/ZSgB2MjjX/', tiktok), {
    plataforma: 'tiktok', id: '7301234567890123456', titulo: 'Dica de redação #enem', canal: 'Prof. Fulano',
    link: 'https://www.tiktok.com/@prof.fulano/video/7301234567890123456' });
  assert.ok(pedido.startsWith('https://www.tiktok.com/oembed?url=https%3A%2F%2Fvt.tiktok.com%2FZSgB2MjjX%2F'));
  assert.deepStrictEqual(await infoDoVideo('https://vt.tiktok.com/ZSgB2MjjX/', async () => ({ ok: false, status: 404 })), { indisponivel: true });
  assert.deepStrictEqual(await infoDoVideo('https://vt.tiktok.com/ZSgB2MjjX/', async () => { throw new Error('rede'); }), {}, 'curto sem rede: tenta depois');
  assert.strictEqual((await infoDoVideo('https://youtu.be/dQw4w9WgXcQ', async () => { throw new Error('rede'); })).plataforma, 'youtube');
  assert.strictEqual(await infoDoVideo('https://www.instagram.com/reel/abc/'), null);
});

// Rotas com um app e um banco de mentira: guarda os handlers e as consultas.
function montarReels(responder) {
  const rotas = {};
  const app = {};
  for (const m of ['get', 'post', 'put', 'delete']) app[m] = (rota, ...h) => { rotas[`${m} ${rota}`] = h; };
  const feitas = [];
  const pool = { async query(sql, valores) { feitas.push({ sql, valores }); return responder(sql, valores); } };
  const passa = (req, res, next) => next();
  require('../reels')(app, { pool, auth: { criarFreio: () => ({}) }, limitar: () => passa,
    exigirLogin: (req, res, next) => (req.usuario ? next() : res.status(401).json({})), exigirModerador: passa });
  const chamar = async (chave, req) => {
    const res = { codigo: 200, status(c) { this.codigo = c; return this; }, json(d) { this.dados = d; return this; } };
    for (const h of rotas[chave]) { let seguiu = false; await h(req, res, () => { seguiu = true; }); if (!seguiu) break; }
    return res;
  };
  return { chamar, feitas };
}

test('reels: quem enviou apaga o próprio reel; outro aluno não', async () => {
  // O banco só apaga se autor_id = quem pediu (ou se é administrador).
  const dono = 7;
  const { chamar, feitas } = montarReels((sql, v) => {
    if (sql.startsWith('DELETE FROM reels')) return v[1] === dono || v[2] ? { rowCount: 1, rows: [{ youtube_id: 'dQw4w9WgXcQ' }] } : { rowCount: 0, rows: [] };
    if (sql.startsWith('SELECT 1 FROM reels')) return { rowCount: 1, rows: [] };
    return { rowCount: 1, rows: [] };
  });
  const outro = await chamar('delete /api/reels/:id', { params: { id: '5' }, usuario: { id: 8, admin: false } });
  assert.strictEqual(outro.codigo, 403);
  const meu = await chamar('delete /api/reels/:id', { params: { id: '5' }, usuario: { id: dono, admin: false } });
  assert.strictEqual(meu.codigo, 200);
  assert.ok(!feitas.some(f => f.sql.includes('reels_ignorados')), 'apagado pelo aluno não entra na lista de ignorados');
  const semConta = await chamar('delete /api/reels/:id', { params: { id: '5' } });
  assert.strictEqual(semConta.codigo, 401);
  const admin = await chamar('delete /api/reels/:id', { params: { id: '5' }, usuario: { id: 1, admin: true } });
  assert.strictEqual(admin.codigo, 200);
  assert.ok(feitas.some(f => f.sql.includes('reels_ignorados')));
});

test('reels: a lista diz quais são meus e filtra por autor só com conta', async () => {
  const { chamar, feitas } = montarReels(() => ({ rowCount: 0, rows: [] }));
  await chamar('get /api/reels', { query: { autor: '7' }, usuario: { id: 7, admin: false } });
  const lista = feitas.find(f => f.sql.includes('FROM reels r'));
  assert.ok(lista.sql.includes('AS meu'));
  assert.strictEqual(lista.valores[7], 7);
  feitas.length = 0;
  await chamar('get /api/reels', { query: { autor: '7' } });
  assert.strictEqual(feitas.find(f => f.sql.includes('FROM reels r')).valores[7], null);
});
