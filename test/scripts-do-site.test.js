const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const espree = require('espree');

const raiz = path.join(__dirname, '..');
const ler = arquivo => fs.readFileSync(path.join(raiz, arquivo), 'utf8');
const naPagina = [...ler('index.html').matchAll(/<script src="(js\/[a-z-]+\.js)\?v=(\d+)"><\/script>/g)];
const ordem = naPagina.map(m => m[1]);

test('scripts: todo arquivo de js/ está no index.html, e o sw.js guarda os mesmos', () => {
  const naPasta = fs.readdirSync(path.join(raiz, 'js')).filter(n => n.endsWith('.js')).map(n => `js/${n}`);
  assert.deepStrictEqual([...ordem].sort(), naPasta.sort());
  const versoes = new Set(naPagina.map(m => m[2]));
  assert.strictEqual(versoes.size, 1, 'todos os scripts devem ter o mesmo ?v=');
  const casca = ler('sw.js').match(/const CASCA = \[([^\]]*)\]/)[1];
  const noSw = [...casca.matchAll(/'\.\/(js\/[a-z-]+\.js)\?v=(\d+)'/g)];
  assert.deepStrictEqual(noSw.map(m => m[1]), ordem);
  assert.ok(noSw.every(m => versoes.has(m[2])), 'o ?v= do sw.js deve ser o mesmo do index.html');
});

// Uma função declarada num arquivo só existe depois que ele carrega. O código que roda na hora
// em que um arquivo carrega (fora de funções) não pode depender de um arquivo que vem depois.
test('scripts: o que roda ao carregar só usa o que já foi carregado', () => {
  const arquivos = ordem.map(a => espree.parse(ler(a), { ecmaVersion: 'latest', sourceType: 'script' }));
  const onde = new Map(), corpo = new Map();
  arquivos.forEach((ast, i) => ast.body.forEach(st => {
    if (st.type === 'VariableDeclaration') for (const d of st.declarations) {
      onde.set(d.id.name, i);
      if (d.init && /Function/.test(d.init.type)) corpo.set(d.id.name, d.init.body);
    } else if (st.id) {
      onde.set(st.id.name, i);
      if (st.type === 'FunctionDeclaration') corpo.set(st.id.name, st.body);
    }
  }));
  const nomes = (no, dentroDeFuncoes, saida = new Set()) => {
    if (!no || typeof no.type !== 'string') return saida;
    if (!dentroDeFuncoes && /Function/.test(no.type)) return saida;
    if (no.type === 'Identifier') saida.add(no.name);
    for (const [k, v] of Object.entries(no)) {
      if ((no.type === 'MemberExpression' || no.type === 'Property') && (k === 'property' || k === 'key') && !no.computed) continue;
      for (const filho of Array.isArray(v) ? v : [v]) if (filho && typeof filho === 'object') nomes(filho, dentroDeFuncoes, saida);
    }
    return saida;
  };
  const problemas = [];
  arquivos.forEach((ast, i) => ast.body.forEach(st => {
    if (st.type === 'FunctionDeclaration') return;
    const alvos = st.type === 'VariableDeclaration' ? st.declarations.map(d => d.init).filter(x => x && !/Function/.test(x.type)) : [st];
    const vistos = new Set(), fila = alvos.flatMap(x => [...nomes(x, false)]);
    while (fila.length) {
      const n = fila.pop();
      if (vistos.has(n)) continue;
      vistos.add(n);
      if (onde.get(n) > i) problemas.push(`${ordem[i]} usa ${n} (de ${ordem[onde.get(n)]}) ao carregar`);
      if (corpo.has(n)) fila.push(...nomes(corpo.get(n), true));
    }
  }));
  assert.deepStrictEqual(problemas, []);
});
