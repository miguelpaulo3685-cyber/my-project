const test = require('node:test');
const assert = require('node:assert');
const j = require('../jogo');
const { ITEM_POR_ID, sortearItem } = require('../arena');
const { registrarPartida } = require('../jogo-contas');

// Calcula a conta a partir do texto que aparece na tela, para conferir a resposta do gerador.
function calcular(texto) {
  let m;
  if ((m = texto.match(/^(\d+)% de (\d+)$/))) return Number(m[1]) * Number(m[2]) / 100;
  if ((m = texto.match(/^(\d+)\/(\d+) de (\d+)$/))) return Number(m[1]) * Number(m[3]) / Number(m[2]);
  if ((m = texto.match(/^√(\d+)$/))) return Math.sqrt(Number(m[1]));
  const js = texto.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/(\d+)²/g, '($1**2)');
  assert.match(js, /^[\d+\-*/() ]+$/, texto);
  return Function(`return (${js})`)();
}

test('jogo: toda conta de todo nível tem resposta inteira, não negativa e certa', () => {
  for (let semente = 1; semente <= 40; semente++) {
    const proxima = j.criarSequencia(semente * 7919);
    for (let nivel = 1; nivel <= j.NIVEIS.length; nivel++) {
      for (let k = 0; k < 25; k++) {
        const [texto, resposta] = proxima(nivel);
        assert.ok(Number.isInteger(resposta) && resposta >= 0, `${texto} = ${resposta}`);
        assert.ok(resposta < 10000, texto); // cabe nos 5 dígitos do teclado
        assert.strictEqual(calcular(texto), resposta, texto);
      }
    }
  }
});

test('jogo: mesma semente, mesmas contas em cada nível (desafio justo)', () => {
  const a = j.criarSequencia(12345), b = j.criarSequencia(12345);
  // "a" pula contas no nível 1; "b" não. A sequência do nível 2 continua igual para os dois.
  for (let i = 0; i < 9; i++) a(1);
  for (let i = 0; i < 5; i++) b(1);
  const doA = [a(2), a(2), a(2)], doB = [b(2), b(2), b(2)];
  assert.deepStrictEqual(doA, doB);
  const s1 = j.criarSequencia(1), s2 = j.criarSequencia(2);
  assert.notDeepStrictEqual(Array.from({ length: 10 }, () => s1(4)), Array.from({ length: 10 }, () => s2(4)));
});

test('jogo: contas misturadas e Mestre usam só + − × ÷ (e parênteses)', () => {
  const proxima = j.criarSequencia(2024);
  for (const nome of ['Misturadas', 'Mestre']) {
    const nivel = j.NIVEIS.findIndex(n => n.nome === nome) + 1;
    const vistos = new Set();
    for (let i = 0; i < 300; i++) {
      const [t] = proxima(nivel);
      assert.match(t, /^[\d +−×÷()]+$/, t);
      assert.ok((t.match(/[+−×÷]/g) || []).length >= 2, t); // pelo menos duas operações
      for (const op of t.match(/[+−×÷]/g)) vistos.add(op);
    }
    assert.deepStrictEqual([...vistos].sort(), ['+', '×', '÷', '−'].sort(), nome);
  }
});

test('jogo: não repete a mesma conta duas vezes seguidas', () => {
  const proxima = j.criarSequencia(99);
  let antes = null;
  for (let i = 0; i < 300; i++) { const [t] = proxima(1); assert.notStrictEqual(t, antes); antes = t; }
});

test('jogo: o nível sobe a cada 5 acertos e para no Mestre', () => {
  assert.strictEqual(j.nivelDe(0), 1);
  assert.strictEqual(j.nivelDe(4), 1);
  assert.strictEqual(j.nivelDe(5), 2);
  assert.strictEqual(j.nivelDe(49), 10);
  assert.strictEqual(j.nivelDe(50), 11);
  assert.strictEqual(j.nivelDe(90), 11);
  assert.strictEqual(j.NIVEIS[j.nivelDe(90) - 1].nome, 'Mestre');
});

test('jogo: tempo por conta volta cheio, maior nas difíceis, e o Mestre aperta até 7 s', () => {
  assert.strictEqual(j.TEMPO_POR_NIVEL.length, j.NIVEIS.length);
  assert.strictEqual(j.tempoDaConta(0), 6);
  assert.strictEqual(j.tempoDaConta(4), 6);
  assert.strictEqual(j.tempoDaConta(25), 12); // Misturadas
  assert.strictEqual(j.tempoDaConta(50), 15); // começo do Mestre
  assert.strictEqual(j.tempoDaConta(60), 13);
  assert.strictEqual(j.tempoDaConta(400), 7);
  assert.strictEqual(j.VIDAS, 3);
});

test('jogo: emblemas da partida', () => {
  assert.deepStrictEqual(j.emblemasDaPartida({ acertos: 9, erros: 0 }), []);
  assert.deepStrictEqual(j.emblemasDaPartida({ acertos: 14, erros: 0 }), ['jogo_10']);
  assert.deepStrictEqual(j.emblemasDaPartida({ acertos: 15, erros: 0 }), ['jogo_10', 'jogo_limpo']);
  assert.deepStrictEqual(j.emblemasDaPartida({ acertos: 33, erros: 2 }), ['jogo_10', 'jogo_20', 'jogo_30']);
});

test('jogo: o servidor só aceita partidas possíveis', () => {
  assert.deepStrictEqual(j.partidaValida({ acertos: 23, erros: 4, extra: 'x' }), { acertos: 23, erros: 4 });
  assert.strictEqual(j.partidaValida({ acertos: j.MAX_ACERTOS + 1, erros: 0 }), null);
  assert.strictEqual(j.partidaValida({ acertos: -1, erros: 0 }), null);
  assert.strictEqual(j.partidaValida({ acertos: '20', erros: 0 }), null);
  assert.strictEqual(j.partidaValida({ acertos: 2.5, erros: 0 }), null);
  assert.strictEqual(j.partidaValida(null), null);
});

test('jogo: link de desafio ida e volta', () => {
  const link = j.linkDoDesafio(4000000000, 27);
  const d = j.lerDesafio(new URL(link).search);
  assert.deepStrictEqual(d, { semente: 4000000000, alvo: 27 });
  assert.deepStrictEqual(j.lerDesafio('?d=abc'), { semente: parseInt('abc', 36), alvo: null });
  assert.strictEqual(j.lerDesafio('?d=<script>'), null);
  assert.strictEqual(j.lerDesafio('?r=10'), null);
  assert.strictEqual(j.lerDesafio('?d=abc&r=999').alvo, null);
});

test('jogo: emblemas no baú, mas nunca sorteados', () => {
  for (const e of j.EMBLEMAS) assert.strictEqual(ITEM_POR_ID.get(e.id).raridade, 'jogo');
  for (let i = 0; i < 200; i++) assert.notStrictEqual(sortearItem(new Set(), Math.random).raridade, 'jogo');
});

test('jogo: registrar partida sobe o recorde e entrega só os emblemas novos', async () => {
  const banco = { recorde: null, partidas: 0, itens: new Set(['jogo_10']) };
  const pool = {
    async query(sql, p) {
      if (sql.startsWith('SELECT recorde FROM')) return { rows: banco.recorde === null ? [] : [{ recorde: banco.recorde }] };
      if (sql.startsWith('SELECT recorde, partidas')) return { rows: banco.recorde === null ? [] : [{ recorde: banco.recorde, partidas: banco.partidas }] };
      if (sql.includes('INSERT INTO jogo_contas')) { banco.recorde = Math.max(banco.recorde || 0, p[1]); banco.partidas++; return { rowCount: 1 }; }
      if (sql.includes('INSERT INTO arena_itens')) { const novo = !banco.itens.has(p[1]); banco.itens.add(p[1]); return { rowCount: novo ? 1 : 0 }; }
      if (sql.startsWith('SELECT item FROM arena_itens')) return { rows: [...banco.itens].filter(i => p[1].includes(i)).map(item => ({ item })) };
      throw new Error('SQL inesperado: ' + sql);
    }
  };
  const r1 = await registrarPartida(pool, 1, { acertos: 21, erros: 3 });
  assert.deepStrictEqual(r1.novos, ['jogo_20']);
  assert.strictEqual(r1.recorde, 21);
  assert.strictEqual(r1.novo_recorde, true);
  const r2 = await registrarPartida(pool, 1, { acertos: 12, erros: 0 });
  assert.deepStrictEqual(r2.novos, []);
  assert.strictEqual(r2.recorde, 21);
  assert.strictEqual(r2.partidas, 2);
  assert.strictEqual(r2.novo_recorde, false);
});
