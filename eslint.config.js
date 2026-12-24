const js = require('@eslint/js');
const globals = require('globals');
const html = require('eslint-plugin-html');
const fs = require('fs');
const espree = require('espree');

const arquivosDoSite = fs.readdirSync('js').filter(n => n.endsWith('.js')).map(n => `js/${n}`);
const declarados = Object.fromEntries(arquivosDoSite.map(arquivo => {
  const ast = espree.parse(fs.readFileSync(arquivo, 'utf8'), { ecmaVersion: 'latest', sourceType: 'script' });
  const nomes = ast.body.flatMap(st => st.type === 'VariableDeclaration' ? st.declarations.map(d => d.id.name).filter(Boolean) : st.id ? [st.id.name] : []);
  return [arquivo, nomes];
}));
const globaisDoSite = arquivo => Object.fromEntries(arquivosDoSite.filter(a => a !== arquivo).flatMap(a => declarados[a]).map(n => [n, 'writable']));

const comuns = {
  ...js.configs.recommended.rules,
  'no-unused-vars': ['error', { args: 'none', caughtErrors: 'none', varsIgnorePattern: '^_' }],
  'no-empty': ['error', { allowEmptyCatch: true }]
};

module.exports = [
  { ignores: ['node_modules/**', 'aulas/vendor/**', 'questoes/**', '.claude/**'] },
  {
    files: ['**/*.js'],
    languageOptions: { ecmaVersion: 'latest', sourceType: 'commonjs', globals: { ...globals.node } },
    rules: comuns
  },
  {
    files: ['aulas/**/*.js', 'trilhas/**/*.js', 'jarvis.js', 'jogo-3d.js', 'medir.js', 'jogo.js', 'sisu.js', 'sw.js'],
    languageOptions: { sourceType: 'script', globals: { ...globals.browser, ...globals.serviceworker, aulasMM: 'writable', cursoMM: 'writable', THREE: 'readonly', module: 'readonly', arquivoDaAula: 'readonly' } },
    rules: { ...comuns, 'no-unused-vars': 'off' }
  },
  {
    // O código dentro de page.evaluate roda na página, com as funções do site.
    files: ['telas/**/*.js'],
    languageOptions: { globals: { ...globals.browser } },
    rules: { 'no-undef': 'off' }
  },
  { files: ['jarvis.js'], languageOptions: { sourceType: 'module' } },
  {
    // O curso usa funções do index.html, que já estão na página quando ele é carregado.
    files: ['aulas/curso.js'],
    languageOptions: { globals: { lerTrilha: 'readonly', salvarTrilha: 'readonly', usuarioLogado: 'readonly', cursoNaBase: 'writable', abrirAula: 'readonly', mostrarXp: 'readonly', ler: 'readonly', guardar: 'readonly', abrirConta: 'readonly', abrirPerguntar: 'readonly', desenharAreasPerguntar: 'readonly', areaNovaPergunta: 'writable' } }
  },
  // Os arquivos de js/ dividem o mesmo escopo global na página: cada um enxerga o que os outros declaram.
  ...arquivosDoSite.map(arquivo => ({
    files: [arquivo],
    languageOptions: { sourceType: 'script', globals: { ...globals.browser, ...globaisDoSite(arquivo), google: 'readonly', THREE: 'readonly', aulasMM: 'writable', cursoMM: 'writable', TRILHAS_MM: 'readonly' } },
    // As funções são chamadas pelo onclick do index.html, que o ESLint não enxerga.
    rules: { ...comuns, 'no-unused-vars': 'off' }
  })),
  {
    files: ['**/*.html'],
    plugins: { html },
    languageOptions: { sourceType: 'script', globals: { ...globals.browser, google: 'readonly', THREE: 'readonly', aulasMM: 'writable', cursoMM: 'writable', TRILHAS_MM: 'readonly' } },
    // As funções das páginas são chamadas pelo onclick do HTML, que o ESLint não enxerga.
    rules: { ...comuns, 'no-unused-vars': 'off' }
  }
];
