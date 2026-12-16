const test = require('node:test');
const assert = require('node:assert');
const j = require('../jogo');
const { ITEM_POR_ID, sortearItem } = require('../arena');
const { registrarPartida } = require('../jogo-contas');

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
        assert.ok(resposta < 10000, texto);
        assert.strictEqual(calcular(texto), resposta, texto);
      }
    }
  }
});

test('jogo: mesma semente, mesmas contas em cada nível (desafio justo)', () => {
  const a = j.criarSequencia(12345), b = j.criarSequencia(12345);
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
      assert.ok((t.match(/[+−×÷]/g) || []).length >= 2, t);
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
  assert.strictEqual(j.tempoDaConta(25), 12);
  assert.strictEqual(j.tempoDaConta(50), 15);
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

const { salvarPistas } = require('../jogo-contas');

test('pistas: toda conta das 50 fases de cada pista é inteira, não negativa, certa e cabe no teclado', () => {
  for (const p of j.PISTAS) {
    for (let f = 1; f <= j.FASES; f++) {
      const r = j.aleatorioCom(f * 131 + p.id.length);
      for (let k = 0; k < 40; k++) {
        const [texto, resposta] = p.gerar(r, f);
        assert.ok(Number.isInteger(resposta) && resposta >= 0, `${p.id} f${f}: ${texto} = ${resposta}`);
        assert.ok(String(resposta).length <= 5, `${p.id} f${f}: ${texto}`);
        assert.strictEqual(calcular(texto), resposta, `${p.id} f${f}: ${texto}`);
      }
    }
  }
});

test('pistas: as contas crescem com a fase', () => {
  const media = (id, f) => { const r = j.aleatorioCom(7), p = j.PISTAS.find(x => x.id === id); let s = 0; for (let i = 0; i < 200; i++) s += p.gerar(r, f)[1]; return s / 200; };
  for (const id of ['soma', 'subtracao', 'multiplicacao', 'divisao']) {
    assert.ok(media(id, 1) < media(id, 25) && media(id, 25) < media(id, 50), id);
  }
  const r = j.aleatorioCom(3);
  for (let i = 0; i < 100; i++) assert.match(j.PISTAS[0].gerar(r, 40)[0], /^[\d +]+$/);
});

test('pistas: tempo por ritmo e estrelas da fase', () => {
  assert.strictEqual(j.tempoNaPista('soma', 10, 'calma'), null);
  assert.strictEqual(j.tempoNaPista('soma', 1, 'normal'), 6);
  assert.ok(j.tempoNaPista('soma', 1, 'turbo') < j.tempoNaPista('soma', 1, 'normal'));
  assert.ok(j.tempoNaPista('misturadas', 50, 'normal') > j.tempoNaPista('soma', 50, 'normal'));
  assert.ok(j.tempoNaPista('soma', 1, 'turbo') >= 3);
  assert.deepStrictEqual([7, 8, 9, 10].map(c => j.estrelasDaFase(c, 'normal')), [0, 1, 2, 3]);
  assert.strictEqual(j.estrelasDaFase(10, 'calma'), 2);
  assert.strictEqual(j.estrelasDaFase(10, 'turbo'), 3);
});

test('pistas: progresso só aceita o formato certo e junta ficando com a melhor nota', () => {
  assert.deepStrictEqual(j.limparProgresso({ soma: { estrelas: [3, 9, -1, 2.5, 'x', 1] }, hack: { estrelas: [3] } }), { soma: { estrelas: [3, 0, 0, 0, 0, 1] } });
  assert.deepStrictEqual(j.limparProgresso('lixo'), {});
  assert.strictEqual(j.limparProgresso({ soma: { estrelas: Array(80).fill(3) } }).soma.estrelas.length, 50);
  const junto = j.juntarProgresso({ soma: { estrelas: [1, 3] } }, { soma: { estrelas: [2, 0, 1] }, divisao: { estrelas: [3] } });
  assert.deepStrictEqual(junto, { soma: { estrelas: [2, 3, 1] }, divisao: { estrelas: [3] } });
  assert.strictEqual(j.fasesPassadas(junto, 'soma'), 3);
  assert.strictEqual(j.faseLiberada(junto, 'soma'), 4);
  assert.strictEqual(j.faseLiberada({}, 'soma'), 1);
  assert.strictEqual(j.faseLiberada({ soma: { estrelas: Array(50).fill(1) } }, 'soma'), 50);
  assert.strictEqual(j.fasesPassadas({ soma: { estrelas: [3, 0, 3] } }, 'soma'), 1);
  assert.strictEqual(j.totalDeEstrelas(junto), 9);
});

test('pistas: o servidor junta o progresso do aparelho com o da conta', async () => {
  let salvo = { soma: { estrelas: [3, 1] } };
  const pool = {
    async query(sql, p) {
      if (sql.startsWith('SELECT pistas FROM')) return { rows: [{ pistas: salvo }] };
      if (sql.includes('INSERT INTO jogo_contas')) { salvo = JSON.parse(p[1]); return { rowCount: 1 }; }
      throw new Error('SQL inesperado: ' + sql);
    }
  };
  const r = await salvarPistas(pool, 1, { soma: { estrelas: [1, 2, 2] }, falsa: { estrelas: [3] } });
  assert.deepStrictEqual(r, { soma: { estrelas: [3, 2, 2] } });
  assert.deepStrictEqual(salvo, r);
});

test('pistas: as 10 contas de uma fase não se repetem e mudam quando a pessoa repete a fase', () => {
  for (const p of j.PISTAS) {
    for (let f = 1; f <= j.FASES; f++) {
      const lista = j.contasDaFase(p.id, f, j.aleatorioCom(f * 17 + 3));
      assert.strictEqual(lista.length, j.CONTAS_POR_FASE);
      assert.strictEqual(new Set(lista.map(c => j.chaveDaConta(c[0]))).size, j.CONTAS_POR_FASE, `${p.id} f${f}: ${lista.map(c => c[0])}`);
    }
  }
  const primeira = j.contasDaFase('multiplicacao', 3, j.aleatorioCom(1));
  const segunda = j.contasDaFase('multiplicacao', 3, j.aleatorioCom(2), new Set(primeira.map(c => j.chaveDaConta(c[0]))));
  const iguais = segunda.filter(c => primeira.some(x => j.chaveDaConta(x[0]) === j.chaveDaConta(c[0]))).length;
  assert.ok(iguais <= 3, `repetiu ${iguais}`);
});

test('pistas: a multiplicação sobe aos poucos, sem 1 × 1 e sem fator de 3 algarismos', () => {
  for (let f = 1; f <= j.FASES; f++) {
    const [a1, a2, b1, b2] = j.faixaMult(f);
    assert.ok(a1 >= 2 && b1 >= 2 && a2 < 100 && b2 < 100, `f${f}`);
  }
  assert.ok(j.faixaMult(2)[1] <= 5 && j.faixaMult(10)[1] <= 12, 'começo leve');
  assert.deepStrictEqual(j.faixaMult(50), [20, 91, 11, 31]);
});

test('pistas: subtração e misturadas obedecem à fase', () => {
  const sub = j.PISTAS.find(p => p.id === 'subtracao'), mis = j.PISTAS.find(p => p.id === 'misturadas');
  for (let f = 10; f <= j.FASES; f++) {
    const r = j.aleatorioCom(f);
    for (let i = 0; i < 50; i++) {
      const [t, res] = sub.gerar(r, f), [a, b] = t.split(' − ').map(Number);
      assert.ok(b >= a * 0.15 && res >= a * 0.15, `subtração f${f}: ${t}`);
    }
  }
  for (let f = 1; f <= j.FASES; f++) {
    const r = j.aleatorioCom(f * 3);
    for (let i = 0; i < 50; i++) {
      const t = mis.gerar(r, f)[0];
      if (f <= 10) assert.match(t, /^[\d +−]+$/, `f${f}: ${t}`);
      if (f <= 30) assert.ok(!t.includes('('), `f${f}: ${t}`);
      if (f >= 31) assert.ok(t.includes('(') || /×.*[+−].*×|÷/.test(t), `f${f}: ${t}`);
    }
  }
});
