// Conta Turbo (jogo.html): guarda o recorde da Corrida infinita, as estrelas das pistas
// (coluna pistas, JSON) de quem tem conta e entrega os emblemas do jogo no baú (arena_itens, raridade 'jogo'). As regras (níveis, emblemas, o que
// vale como partida) moram em jogo.js, o mesmo arquivo que roda na página.
//
// O jogo roda no aparelho, então o servidor não tem como provar a partida: só recusa
// números impossíveis e segura o ritmo de envio. Por isso as recompensas são só visuais
// e não há ranking público.

const { partidaValida, emblemasDaPartida, EMBLEMAS, MAX_ACERTOS, limparProgresso, juntarProgresso } = require('./jogo');

const IDS_EMBLEMAS = EMBLEMAS.map(e => e.id);

async function estado(pool, usuarioId) {
  const r = (await pool.query('SELECT recorde, partidas, pistas FROM jogo_contas WHERE usuario_id = $1', [usuarioId])).rows[0];
  const tem = (await pool.query('SELECT item FROM arena_itens WHERE usuario_id = $1 AND item = ANY($2)', [usuarioId, IDS_EMBLEMAS])).rows.map(x => x.item);
  return { recorde: r ? r.recorde : 0, partidas: r ? r.partidas : 0, tem, pistas: limparProgresso(r && r.pistas) };
}

// Estrelas das pistas: junta o que veio do aparelho com o que já estava salvo (fica a melhor nota de cada fase).
async function salvarPistas(pool, usuarioId, pistas) {
  const r = (await pool.query('SELECT pistas FROM jogo_contas WHERE usuario_id = $1', [usuarioId])).rows[0];
  const juntas = juntarProgresso(r && r.pistas, pistas);
  await pool.query(
    `INSERT INTO jogo_contas (usuario_id, pistas) VALUES ($1, $2)
     ON CONFLICT (usuario_id) DO UPDATE SET pistas = EXCLUDED.pistas, updated_at = NOW()`,
    [usuarioId, JSON.stringify(juntas)]);
  return juntas;
}

// Grava a partida: soma uma partida, sobe o recorde se for o caso e entrega os emblemas novos.
async function registrarPartida(pool, usuarioId, partida) {
  const antes = (await pool.query('SELECT recorde FROM jogo_contas WHERE usuario_id = $1', [usuarioId])).rows[0];
  await pool.query(
    `INSERT INTO jogo_contas (usuario_id, recorde, partidas, recorde_em) VALUES ($1, $2, 1, NOW())
     ON CONFLICT (usuario_id) DO UPDATE SET partidas = jogo_contas.partidas + 1,
       recorde_em = CASE WHEN EXCLUDED.recorde > jogo_contas.recorde THEN NOW() ELSE jogo_contas.recorde_em END,
       recorde = GREATEST(jogo_contas.recorde, EXCLUDED.recorde), updated_at = NOW()`,
    [usuarioId, partida.acertos]);
  const novos = [];
  for (const id of emblemasDaPartida(partida)) {
    const r = await pool.query('INSERT INTO arena_itens (usuario_id, item) VALUES ($1, $2) ON CONFLICT DO NOTHING', [usuarioId, id]);
    if (r.rowCount) novos.push(id);
  }
  const e = await estado(pool, usuarioId);
  return { ...e, novos, novo_recorde: partida.acertos > (antes ? antes.recorde : 0) && partida.acertos > 0 };
}

function registrarJogoContas(app, { pool, auth, limitar, exigirLogin }) {
  // Partidas que acabam rápido levam uns 20 s: mais de 120 envios por hora não é gente jogando.
  const freio = limitar(auth.criarFreio(120, 60 * 60 * 1000), 'Muitas partidas seguidas. Descanse um pouco.', req => `u${req.usuario.id}`);

  app.get('/api/jogo-contas', exigirLogin, async (req, res) => {
    try {
      res.json(await estado(pool, req.usuario.id));
    } catch (erro) {
      console.error('Erro ao abrir o Conta Turbo:', erro.message);
      res.status(500).json({ error: 'Não consegui buscar seu recorde agora.' });
    }
  });

  app.post('/api/jogo-contas/partida', exigirLogin, freio, async (req, res) => {
    const partida = partidaValida(req.body);
    if (!partida) return res.status(400).json({ error: `Partida inválida (no máximo ${MAX_ACERTOS} acertos).` });
    try {
      res.json(await registrarPartida(pool, req.usuario.id, partida));
    } catch (erro) {
      console.error('Erro ao salvar partida do Conta Turbo:', erro.message);
      res.status(500).json({ error: 'Não consegui salvar a partida agora.' });
    }
  });

  app.put('/api/jogo-contas/pistas', exigirLogin, freio, async (req, res) => {
    const p = req.body && req.body.pistas;
    if (!p || typeof p !== 'object' || Array.isArray(p)) return res.status(400).json({ error: 'Progresso inválido.' });
    try {
      res.json({ pistas: await salvarPistas(pool, req.usuario.id, p) });
    } catch (erro) {
      console.error('Erro ao salvar as pistas do Conta Turbo:', erro.message);
      res.status(500).json({ error: 'Não consegui salvar o progresso agora.' });
    }
  });
}

module.exports = registrarJogoContas;
Object.assign(module.exports, { estado, registrarPartida, salvarPistas });
