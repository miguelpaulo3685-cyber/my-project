const test = require('node:test');
const assert = require('node:assert');
const s = require('../sisu');
const dados = require('../sisu/dados.json');

test('lê notas com vírgula e recusa o que não é nota do ENEM', () => {
  assert.strictEqual(s.lerNota('712,4'), 712.4);
  assert.strictEqual(s.lerNota(' 980 '), 980);
  assert.strictEqual(s.lerNota('1001'), null);
  assert.strictEqual(s.lerNota('abc'), null);
  assert.strictEqual(s.lerNota(''), null);
});

test('média ponderada do SISU', () => {
  // (800*2 + 700*1 + 650*1 + 720*2 + 760*2) / 8 = 738.75
  assert.strictEqual(s.mediaPonderada([800, 700, 650, 720, 760], [2, 1, 1, 2, 2]), 738.75);
  assert.strictEqual(s.mediaPonderada([600, 600, 600, 600, 600], [1, 1, 1, 1, 1]), 600);
});

test('notas mínimas por área e média simples', () => {
  assert.deepStrictEqual(s.faltasNosMinimos([580, 700, 700, 700, 700], [600, 0, 0, 0, 0, 0]), ['Redação: mínimo 600']);
  assert.deepStrictEqual(s.faltasNosMinimos([500, 500, 500, 500, 500], [0, 0, 0, 0, 0, 550]), ['média simples mínima 550']);
  assert.deepStrictEqual(s.faltasNosMinimos([500, 500, 500, 500, 500], null), []);
});

test('onde rende mais: área de maior peso primeiro', () => {
  const r = s.ondeRendeMais([700, 700, 700, 700, 700], [1, 1, 1, 2, 4]);
  assert.strictEqual(r[0].area, 'Matemática');
  assert.strictEqual(r[0].por10, 4.44);
});

test('pontos que faltam numa área só para chegar ao corte', () => {
  const r = s.pontosQueFaltam([700, 700, 700, 700, 700], [1, 1, 1, 1, 1], 710);
  assert.strictEqual(r[0].precisa, 50);
  assert.deepStrictEqual(s.pontosQueFaltam([800, 800, 800, 800, 800], [1, 1, 1, 1, 1], 710), []);
});

test('passa só com média acima do corte e sem faltar mínimo', () => {
  const med = { pesos: [2, 1, 1, 2, 2], minimos: [600, 0, 0, 0, 0, 0], cortes: { ampla: 790.4 } };
  assert.strictEqual(s.avaliar([800, 800, 800, 800, 800], med, 'ampla').passaria, true);
  assert.strictEqual(s.avaliar([590, 900, 900, 900, 900], med, 'ampla').passaria, false);
  assert.strictEqual(s.avaliar([800, 800, 800, 800, 800], med, 'L9').corte, null);
});

test('dados do SISU no formato certo', () => {
  assert.ok(dados.referencia);
  const ids = new Set();
  for (const o of dados.ofertas) {
    assert.ok(!ids.has(o.id), `id repetido ${o.id}`); ids.add(o.id);
    assert.strictEqual(o.pesos.length, 5, o.id);
    assert.ok(o.pesos.every(p => p >= 0) && o.pesos.some(p => p > 0), o.id);
    assert.ok(!o.minimos || o.minimos.length === 6, o.id);
    for (const m of o.modalidades || []) assert.ok(dados.modalidades[m], `${o.id}: modalidade ${m} sem nome`);
    for (const [m, c] of Object.entries(o.cortes || {})) {
      assert.ok(dados.modalidades[m], `${o.id}: modalidade ${m} sem nome`);
      assert.ok(c > 0 && c <= 1000, `${o.id}: corte ${c}`);
    }
  }
});

test('notas dos simulados sem conta: a mais recente de cada área', () => {
  const lista = [
    { areas: [{ area: 'linguagens', nota: 650 }, { area: 'humanas', nota: null }] },
    { areas: [{ area: 'natureza', nota: 580.6 }, { area: 'matematica', nota: 700 }] },
    { areas: [{ area: 'linguagens', nota: 600 }, { area: 'humanas', nota: 610 }] }
  ];
  assert.deepStrictEqual(s.notasDosSimuladosLocais(lista), { red: null, lin: 650, hum: 610, nat: 581, mat: 700 });
  assert.deepStrictEqual(s.notasDosSimuladosLocais(null), { red: null, lin: null, hum: null, nat: null, mat: null });
});

test('dados do SISU: nenhum curso aparece duas vezes com o mesmo nome na lista', () => {
  const vistos = new Set();
  for (const o of dados.ofertas) {
    const rotulo = [o.ies, o.nome_curso, o.campus, o.turno].join('|');
    assert.ok(!vistos.has(rotulo), `rótulo repetido: ${rotulo}`);
    vistos.add(rotulo);
  }
});

test('nota bruta (média simples) e com pesos lado a lado', () => {
  const r = s.avaliar([800, 700, 650, 720, 760], { pesos: [2, 1, 1, 2, 2], minimos: null, cortes: {} }, 'ampla');
  assert.strictEqual(r.bruta, 726);
  assert.strictEqual(r.media, 738.75);
});

test('notas de corte da UFMG (SISU 2026, chamada regular) conferidas com o PDF', () => {
  const ufmg = dados.ofertas.filter(o => o.ies === 'UFMG');
  const med = ufmg.find(o => o.nome_curso === 'Medicina');
  assert.strictEqual(med.cortes.ampla, 818.5);
  const dir = ufmg.find(o => o.nome_curso === 'Direito' && o.turno === 'Matutino');
  assert.deepStrictEqual([dir.cortes.ampla, dir.cortes.LB_PPI, dir.cortes.LI_EP], [783.14, 682.64, 766.38]);
  assert.ok(ufmg.every(o => o.corte_ref && o.cortes.ampla > 0));
});

test('notas de corte da UFC (SISU 2025) e da UTFPR (SISU 2026) conferidas com os PDFs', () => {
  const achar = (ies, nome, campus, turno) => dados.ofertas.find(o => o.ies === ies && o.nome_curso === nome && o.campus === campus && (!turno || o.turno === turno));
  assert.strictEqual(achar('UFC', 'Medicina', 'Fortaleza').cortes.ampla, 804.14);
  assert.strictEqual(achar('UFC', 'Administração', 'Fortaleza', 'Integral').cortes.ampla, 689.64);
  assert.strictEqual(achar('UTFPR', 'Engenharia Civil', 'Apucarana').cortes.ampla, 670.03);
  for (const o of dados.ofertas.filter(o => o.corte_ref)) {
    assert.ok(o.modalidades.every(m => dados.modalidades[m]), o.id);
    assert.ok(Object.keys(o.cortes).every(m => o.modalidades.includes(m)), o.id);
  }
});

test('onde vale estudar: maior peso, mas pula área perto do máximo; peso igual vai para a nota mais baixa', () => {
  // UFPE Computação (2023): Matemática pesa 4
  assert.strictEqual(s.recomendacao([820, 690, 700, 710, 760], [2, 2, 1, 1, 4]).alvo.area, 'Matemática');
  // Matemática já 930: vai para a próxima de maior peso, e no empate (Redação x Linguagens) a de nota mais baixa
  const r = s.recomendacao([820, 690, 700, 710, 930], [2, 2, 1, 1, 4]);
  assert.strictEqual(r.alvo.area, 'Linguagens');
  assert.ok(r.areas.find(x => x.area === 'Matemática').alta);
  // Peso igual (UFMG): nota mais baixa
  const u = s.recomendacao([820, 690.5, 700, 710, 760], [1, 1, 1, 1, 1]);
  assert.strictEqual(u.pesoIgual, true);
  assert.strictEqual(u.alvo.area, 'Linguagens');
  // Redação pesa mais e tem espaço: a recomendação é redação (sem treino de questões)
  assert.strictEqual(s.recomendacao([700, 700, 700, 700, 700], [3, 1, 1, 1, 1]).alvo.treino, null);
});
