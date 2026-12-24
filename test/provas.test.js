const test = require('node:test');
const assert = require('node:assert');
const { ehDeLingua, foiAnulada, linguaPeloTexto, completarLinguas, pastasQueFaltam, semRepetir } = require('../provas');

const q = (year, index, language = null, context = '') => ({ year, index, language, context, title: `Questão ${index} - ENEM ${year}` });

test('questões de língua estrangeira pela posição na prova', () => {
  assert.ok(ehDeLingua(2023, 1) && ehDeLingua(2023, 5) && !ehDeLingua(2023, 6) && !ehDeLingua(2023, 91));
  assert.ok(ehDeLingua(2012, 91) && ehDeLingua(2012, 95) && !ehDeLingua(2012, 1));
  assert.ok(!ehDeLingua(2009, 91));
});

test('questão anulada pelo INEP', () => {
  assert.ok(foiAnulada(2009, 101) && !foiAnulada(2009, 100) && !foiAnulada(2010, 101));
});

test('questão sem idioma vira a versão que falta', () => {
  const [ingles, semIdioma] = completarLinguas([q(2020, 5, 'ingles'), q(2020, 5)]);
  assert.strictEqual(ingles.language, 'ingles');
  assert.strictEqual(semIdioma.language, 'espanhol');
  assert.strictEqual(completarLinguas([q(2011, 91, 'espanhol'), q(2011, 91)])[1].language, 'ingles');
});

test('sem a outra versão, o idioma sai do texto de apoio', () => {
  assert.strictEqual(linguaPeloTexto('En México se producen más de 10 millones de m3 de basura y es un problema'), 'espanhol');
  assert.strictEqual(linguaPeloTexto('Going to university seems to reduce the risk of dying from heart disease'), 'ingles');
  assert.strictEqual(linguaPeloTexto('![](https://enem.dev/x.png)'), null);
  assert.strictEqual(completarLinguas([q(2011, 95, null, 'Es posible reducir la basura en el país')])[0].language, 'espanhol');
});

test('questões que não são de língua ficam como estão', () => {
  const fora = q(2023, 40);
  assert.strictEqual(completarLinguas([fora])[0], fora);
});

test('pastas do GitHub que ainda faltam buscar', () => {
  const tem = [];
  for (let n = 1; n <= 180; n++) {
    if (!ehDeLingua(2023, n)) tem.push(q(2023, n));
    else tem.push(q(2023, n, 'ingles'), q(2023, n, 'espanhol'));
  }
  assert.deepStrictEqual(pastasQueFaltam(2023, tem), []);
  const semAlgumas = tem.filter(x => !(x.index === 34 || (x.index === 2 && x.language === 'espanhol')));
  assert.deepStrictEqual(pastasQueFaltam(2023, semAlgumas), ['2-espanhol', '2', '34']);
});

test('não repete a mesma questão', () => {
  assert.strictEqual(semRepetir([q(2023, 1, 'ingles'), q(2023, 1, 'ingles'), q(2023, 1, 'espanhol'), q(2023, 7), q(2023, 7)]).length, 3);
});

test('questão incompleta: só a pergunta, ou cita figura que não veio', () => {
  const { questaoIncompleta } = require('../provas');
  const longo = 'x '.repeat(150);
  assert.ok(questaoIncompleta('Qual desses jogadores apresentou maior desempenho?'));
  assert.ok(questaoIncompleta(`${longo} Considerando os versos e as informações da tabela, a qual planeta o cordel faz referência?`));
  assert.ok(questaoIncompleta(`${longo} Conforme o gráfico, a produção caiu.`));
  assert.ok(!questaoIncompleta(`![](https://enem.dev/x.png) De acordo com a tabela, quanto?`));
  assert.ok(!questaoIncompleta(`${longo} A figura do índio no Brasil de hoje não pode ser aquela de 500 anos atrás.`));
  assert.ok(!questaoIncompleta(`${longo} O texto descreve o fenômeno da tabelação de preços.`));
  assert.ok(!questaoIncompleta(`${longo} para que se dê a percepção da imagem.`, 2009, 37));
  assert.ok(questaoIncompleta(`${longo} para que se dê a percepção da imagem.`, 2009, 38));
  assert.ok(questaoIncompleta('![](https://enem.dev/2016/questions/148/a.png)\n\nNessa disposição, o número representado na figura é', 2016, 148));
  assert.ok(questaoIncompleta('![](https://enem.dev/broken-image.svg)\n\nEssa campanha publicitária visa', 2023, 44));
  assert.ok(!questaoIncompleta('![](https://enem.dev/2016/questions/147/a.png)\n\nQual é a área?', 2016, 147));
  const sql = require('../provas').questaoCompletaSql('q.contexto');
  assert.match(sql, /NOT LIKE '%broken-image%'/);
  assert.match(sql, /NOT IN \(\(2009,27\)/);
});

test('2024 e 2025: anuladas, em revisão fora do sorteio e todas com 5 alternativas e gabarito', () => {
  const p2 = require('../provas');
  assert.ok(p2.foiAnulada(2024, 129) && p2.foiAnulada(2025, 174));
  assert.match(p2.questaoCompletaSql('q.contexto'), /NOT COALESCE\(q\.em_revisao, FALSE\)/);
  for (const q of p2.PROVAS_DO_INEP) {
    assert.strictEqual(q.alternativas.length, 5, `${q.ano}-${q.numero}`);
    assert.ok(q.alternativas.every(Boolean) && [0, 1, 2, 3, 4].includes(q.correta), `${q.ano}-${q.numero}`);
    assert.ok(!/\{fig/.test(q.contexto), `figura sem trocar em ${q.ano}-${q.numero}`);
  }
});

test('provas: o servidor e o simulado têm a mesma lista de anuladas pelo INEP', () => {
  const texto = require('fs').readFileSync(require('path').join(__dirname, '../js/simulado.js'), 'utf8');
  const lista = new Function(`return ${texto.match(/ANULADAS_SIM = (\{.*\});/)[1]}`)();
  const pares = Object.entries(lista).flatMap(([ano, dias]) => Object.values(dias).flat().map(n => [Number(ano), n]));
  const doServidor = [];
  for (let ano = 2009; ano <= 2025; ano++) for (let n = 1; n <= 180; n++) if (foiAnulada(ano, n)) doServidor.push([ano, n]);
  assert.deepStrictEqual(pares, doServidor);
  assert.ok(foiAnulada(2018, 163) && foiAnulada(2020, 135) && foiAnulada(2023, 164));
});

test('provas: as respostas corrigidas são as do gabarito oficial do INEP', () => {
  const { CORRECOES } = require('../provas');
  const itens = require('../tri').carregar();
  for (const [chave, c] of Object.entries(CORRECOES)) {
    const [ano, numero] = chave.split(':').map(Number);
    const letras = new Set(itens.get(ano).filter(i => i.pos === numero && /azul/i.test(i.cor)).map(i => i.gab));
    assert.ok(letras.has(c.correta), `ENEM ${ano}, questão ${numero}: ${[...letras]} no INEP`);
  }
});

test('provas: a correção troca só o que está na lista', () => {
  const { corrigirPeloInep } = require('../provas');
  const alts = ['10 e 80.', '10 e 90.', '20 e 60.', '20 e 80.', '25 e 5'];
  assert.deepStrictEqual(corrigirPeloInep(2021, 145, alts, 0), { alternativas: ['10 e 80.', '10 e 90.', '20 e 60.', '20 e 80.', '25 e 50.'], correta: 2 });
  // Nesta, as figuras da fonte estão em outra ordem: a letra difere do INEP, mas o desenho é o certo.
  assert.deepStrictEqual(corrigirPeloInep(2012, 165, alts, 4), { alternativas: alts, correta: 4 });
});
