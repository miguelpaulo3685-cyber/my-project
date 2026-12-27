const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const P = require('../js/plano.js');

const base = { curso: 'medicina', corte: 790, dias: [1, 2, 3, 4, 5], minutos: 60, dificeis: [], foco: 'dois', jeito: 'equilibrado', materiais: [], redacao: 'sim', lingua: 'ingles' };
const materias = s => s.dias.flatMap(d => d.blocos.map(b => b.materia));

test('mentoria: os cursos e as notas de corte são os mesmos do Rumo ao curso', () => {
  const rumo = fs.readFileSync('rumo.js', 'utf8');
  const lista = new Function(`return ${rumo.match(/const CURSOS = (\[[\s\S]*?\]);/)[1]}`)();
  assert.deepStrictEqual(P.CURSOS, lista.map(c => (Array.isArray(c) ? c.slice(0, 3) : [c.id, c.nome, c.corte])));
});

test('mentoria: o dia soma exatamente o tempo escolhido e só usa os dias marcados', () => {
  for (const minutos of [15, 30, 60, 90, 120, 180]) for (const foco of ['um', 'dois', 'curtos']) for (const dias of [[6, 0], [1, 3, 5], [0, 1, 2, 3, 4, 5, 6]]) {
    const s = P.semana({ ...base, minutos, foco, dias }, {}, 2, 30);
    assert.deepStrictEqual(s.dias.map(d => d.d).sort(), dias.slice().sort());
    for (const d of s.dias) assert.strictEqual(d.blocos.reduce((t, b) => t + b.min, 0), minutos);
  }
});

test('mentoria: o que a pessoa mais erra aparece mais, e nenhuma matéria some', () => {
  const conta = r => { let n = 0; for (let k = 0; k < 6; k++) n += materias(P.semana(r, {}, k, 40)).filter(m => m === 'quimica').length; return n; };
  assert.ok(conta({ ...base, dificeis: ['quimica'] }) > conta(base));
  const vistas = new Set();
  for (let k = 0; k < 6; k++) materias(P.semana(base, {}, k, 40)).forEach(m => vistas.add(m));
  assert.strictEqual(vistas.size, P.MATERIAS.length);
});

test('mentoria: quem chega no domingo já começa pelo mais importante, com áreas diferentes no dia', () => {
  const s = P.semana({ ...base, dias: [0, 1, 2, 3, 4, 5, 6], dificeis: ['matematica'] }, {}, 0, 40, 0);
  const hoje = s.dias.find(d => d.d === 0).blocos.map(b => b.materia);
  assert.strictEqual(hoje[0], 'matematica');
  for (const d of s.dias) assert.strictEqual(new Set(d.blocos.map(b => P.MATERIAS.find(m => m.id === b.materia).area)).size, d.blocos.length);
});

test('mentoria: nota longe da meta e peso do curso sobem a prioridade', () => {
  const p = (r, n, id) => P.prioridades(r, n).find(m => m.id === id).p;
  assert.ok(p(base, { natureza: 500 }, 'biologia') > p(base, { natureza: 780 }, 'biologia'));
  assert.ok(p({ ...base, pesos: [1, 1, 1, 3, 1] }, {}, 'biologia') > p(base, {}, 'biologia'));
  assert.strictEqual(p({ ...base, redacao: 'nao' }, {}, 'redacao'), 0);
});

test('mentoria: quem já tem nota em Matemática não recomeça pela soma', () => {
  const ids = ['soma', 'divisao', 'fracoes', 'razao'];
  assert.strictEqual(P.ordemDasAulas('matematica', ids, base, 650)[0], 'razao');
  assert.strictEqual(P.ordemDasAulas('matematica', ids, base, 500)[0], 'fracoes');
  assert.strictEqual(P.ordemDasAulas('matematica', ids, base, 400)[0], 'soma');
  assert.strictEqual(P.ordemDasAulas('matematica', ids, { ...base, momento: 'voltando' }, 650)[0], 'soma');
});

test('mentoria: perto da prova vira revisão com simulado; longe, aula', () => {
  assert.strictEqual(P.semana(base, {}, 0, 5).dias.at(-1).blocos[0].tipo, 'simulado');
  const aulas = (n, r = base) => P.semana(r, {}, 1, n).dias.flatMap(d => d.blocos).filter(b => b.tipo === 'aula').length;
  assert.ok(aulas(40) > aulas(5));
  assert.ok(aulas(40, { ...base, jeito: 'questoes' }) < aulas(40, { ...base, jeito: 'aulas' }));
});

test('mentoria: com pouco tempo, Biologia começa pelo que mais cai', () => {
  const ids = ['origem-vida', 'mendel', 'cadeias-alimentares'];
  assert.strictEqual(P.ordemDasAulas('biologia', ids, { ...base, minutos: 30 })[0], 'cadeias-alimentares');
  assert.deepStrictEqual(P.ordemDasAulas('biologia', ids, { ...base, minutos: 120 }), ids);
});
