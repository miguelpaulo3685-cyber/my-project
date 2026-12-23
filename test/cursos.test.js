// Confere o conteúdo dos cursos com dicas (os que seguem o padrão de cursinho).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const raiz = path.join(__dirname, '..');
const janela = { aulasMM: { ator() {}, por() {} } };
janela.window = janela;
vm.createContext(janela);
const rodar = arquivo => vm.runInContext(fs.readFileSync(path.join(raiz, arquivo), 'utf8'), janela);
rodar('aulas/curso.js');
rodar('trilhas/indice.js');
const pasta = path.join(raiz, 'aulas', 'cursos');
fs.readdirSync(pasta).forEach(id => rodar(`aulas/cursos/${id}/curso.js`));

test('cursos: o índice diz o número certo de etapas', () => {
  const erros = Object.entries(janela.TRILHAS_MM.cursos).filter(([id, n]) => janela.cursoMM.cursos[id]?.etapas.length !== n).map(([id, n]) => `${id}: índice ${n}, curso ${janela.cursoMM.cursos[id]?.etapas.length}`);
  assert.deepStrictEqual(erros, []);
});

for (const [id, curso] of Object.entries(janela.cursoMM.cursos)) {
  const questoes = Object.values(curso.banco || {});
  if (!questoes.some(q => q.d)) continue;
  test(`${id}: toda questão tem resposta, resolução, dicas e simulação`, () => {
    const erros = [];
    const enunciados = new Set();
    questoes.forEach(q => {
      const nome = `${q.ref}`;
      if (q.a.length !== 5 || new Set(q.a).size !== 5) erros.push(`${nome}: alternativas`);
      if (!(q.c >= 0 && q.c < 5)) erros.push(`${nome}: gabarito`);
      if (!q.r?.length) erros.push(`${nome}: sem resolução`);
      if (q.d?.length !== 2) erros.push(`${nome}: dicas`);
      if (!q.fonte && Object.keys(q.e || {}).length !== 4) erros.push(`${nome}: faltam explicações dos erros`);
      if (!curso.capitulos[q.cap]) erros.push(`${nome}: capítulo ${q.cap} sem simulação`);
      if (q.sim?.[0] && !Object.values(curso.paginas).some(p => p.includes(`data-sim="${q.sim[0]}"`))) erros.push(`${nome}: simulação ${q.sim[0]} não existe`);
      if (enunciados.has(q.t)) erros.push(`${nome}: enunciado repetido`);
      enunciados.add(q.t);
    });
    assert.deepStrictEqual(erros, []);
  });
  test(`${id}: o tamanho da alternativa não entrega a resposta`, () => {
    const proprias = questoes.filter(q => !q.fonte);
    const maiores = proprias.filter(q => q.a[q.c].length > 1.12 * Math.max(...q.a.filter((_, k) => k !== q.c).map(x => x.length)));
    assert.ok(maiores.length <= proprias.length * 0.2, `${maiores.length} de ${proprias.length} têm a certa como a mais comprida: ${maiores.map(q => q.ref).join(', ')}`);
  });
}
