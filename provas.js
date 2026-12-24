
function numeroDaQuestao(q) {
  if (Number.isInteger(q.index)) return q.index;
  const m = String(q.title || '').match(/quest[aã]o\s+(\d+)/i);
  return m ? Number(m[1]) : null;
}

const ehDeLingua = (ano, n) => (ano >= 2017 ? n <= 5 : ano >= 2010 && n >= 91 && n <= 95);

const ANULADAS = new Set(['2009:101', '2018:163', '2020:135', '2020:157', '2021:138', '2022:157', '2023:164', '2024:129', '2025:123', '2025:132', '2025:174']);
const foiAnulada = (ano, n) => ANULADAS.has(`${ano}:${n}`);

// A fonte das questões traz estas respostas diferentes do gabarito oficial do INEP.
const CORRECOES = {
  '2009:120': { correta: 'C' },
  '2010:112': { correta: 'C' },
  '2010:139': { correta: 'B' },
  '2011:81': { correta: 'D' },
  '2018:15': { correta: 'D' },
  '2021:15': { correta: 'D' },
  '2021:25': { correta: 'B' },
  '2021:38': { correta: 'C' },
  '2021:53': { correta: 'B', textos: { A: 'Alianças afetivas conectadas a ritual matrimonial.', B: 'Práticas místicas associadas a patrimônio cultural.' } },
  '2021:139': { correta: 'E' },
  '2021:145': { correta: 'C', textos: { E: '25 e 50.' } },
  '2021:152': { correta: 'E' },
  '2022:143': { correta: 'D' }
};
function corrigirPeloInep(ano, numero, alternativas, correta) {
  const c = CORRECOES[`${ano}:${numero}`];
  if (!c) return { alternativas, correta };
  return {
    alternativas: alternativas.map((texto, i) => c.textos?.['ABCDE'[i]] ?? texto),
    correta: 'ABCDE'.indexOf(c.correta)
  };
}

const PALAVRAS_DA_LINGUA = {
  espanhol: /\b(el|los|las|del|una|muy|pero|hay|y|es)\b/gi,
  ingles: /\b(the|and|of|to|is|that|with|you|it|for)\b/gi
};
function linguaPeloTexto(texto) {
  const conta = l => (String(texto || '').match(PALAVRAS_DA_LINGUA[l]) || []).length;
  const es = conta('espanhol'), en = conta('ingles');
  return es === en ? null : es > en ? 'espanhol' : 'ingles';
}

function completarLinguas(questoes) {
  const rotuladas = new Set(questoes.filter(q => q.language).map(q => `${q.year}:${numeroDaQuestao(q)}:${q.language}`));
  return questoes.map(q => {
    const n = numeroDaQuestao(q);
    if (q.language || !ehDeLingua(q.year, n)) return q;
    const ingles = rotuladas.has(`${q.year}:${n}:ingles`), espanhol = rotuladas.has(`${q.year}:${n}:espanhol`);
    const language = ingles !== espanhol ? (ingles ? 'espanhol' : 'ingles') : linguaPeloTexto(q.context);
    return language ? { ...q, language } : q;
  });
}

function pastasQueFaltam(ano, questoes) {
  const tem = new Set(questoes.map(q => `${numeroDaQuestao(q)}${q.language ? '-' + q.language : ''}`));
  const pastas = [];
  for (let n = 1; n <= 180; n++) {
    if (!ehDeLingua(ano, n)) { if (!tem.has(String(n))) pastas.push(String(n)); continue; }
    const sem = ['ingles', 'espanhol'].filter(l => !tem.has(`${n}-${l}`));
    if (sem.length) pastas.push(...sem.map(l => `${n}-${l}`), String(n));
  }
  return pastas;
}

const PALAVRAS_VISUAIS = 'figura|gr[aá]fico|tabela|charge|tirinha|cartum|quadrinhos?|infogr[aá]fico|imagem|imagens|fotografia|ilustra[cç][aã]o|esquema|diagrama|histograma|mapa';
const ANTES_DA_PALAVRA = 'd[aoe]s?|n[ao]s?|pel[ao]s?|conforme [ao]s?';
const REFERENCIA_VISUAL = new RegExp(`(?<![\\p{L}])(?:${ANTES_DA_PALAVRA}) (?:${PALAVRAS_VISUAIS})s?(?![\\p{L}])`, 'iu');
const MINIMO_DE_TEXTO = 220;

const PROVAS_DO_INEP = [2024, 2025].map(ano => require(`./questoes-inep/${ano}.json`)).flat();
const CONFERIDAS = require('./questoes-manuais.json').concat(PROVAS_DO_INEP).map(q => [q.ano, q.numero]).concat([
  [2009, 37], [2010, 11], [2010, 26], [2010, 128], [2010, 133], [2010, 139], [2011, 74], [2011, 152],
  [2012, 23], [2012, 125], [2012, 170], [2014, 50], [2014, 107], [2015, 86], [2017, 18], [2017, 38],
  [2017, 82], [2017, 86], [2017, 108], [2017, 128], [2018, 79], [2019, 9], [2019, 15], [2020, 54],
  [2020, 93], [2020, 151], [2021, 45], [2021, 129], [2022, 53], [2022, 130], [2023, 50], [2023, 178]
]);
const foiConferida = (ano, numero) => CONFERIDAS.some(([a, n]) => a === ano && n === numero);

const SEM_TEXTO = [
  [2009, 27], [2010, 68], [2010, 77], [2010, 149], [2010, 153], [2011, 46], [2011, 78], [2011, 84], [2011, 138],
  [2011, 157], [2011, 175], [2011, 177], [2011, 178], [2012, 67], [2012, 69], [2012, 73], [2012, 141], [2012, 143],
  [2012, 159], [2012, 169], [2013, 66], [2013, 72], [2013, 83], [2013, 85], [2013, 86], [2013, 142], [2013, 143],
  [2013, 147], [2013, 160], [2013, 162], [2013, 164], [2013, 168], [2014, 59], [2014, 64], [2014, 83], [2014, 147],
  [2014, 153], [2014, 155], [2014, 177], [2015, 53], [2015, 59], [2015, 81], [2015, 82], [2015, 85], [2015, 136],
  [2015, 160], [2015, 170], [2015, 177], [2016, 49], [2016, 61], [2016, 66], [2016, 74], [2016, 77], [2016, 82],
  [2016, 85], [2016, 86], [2016, 139], [2016, 148], [2016, 155], [2016, 176], [2017, 166], [2017, 168]
];
const semTexto = (ano, numero) => SEM_TEXTO.some(([a, n]) => a === ano && n === numero);
const IMAGEM_QUEBRADA = 'broken-image';

function questaoIncompleta(contexto, ano, numero) {
  const texto = String(contexto || '');
  if (texto.includes(IMAGEM_QUEBRADA) || semTexto(ano, numero)) return true;
  if (texto.includes('![](') || foiConferida(ano, numero)) return false;
  return texto.length < MINIMO_DE_TEXTO || REFERENCIA_VISUAL.test(texto);
}

const questaoCompletaSql = (coluna = 'contexto') => {
  const tabela = coluna.includes('.') ? coluna.slice(0, coluna.lastIndexOf('.') + 1) : '';
  const conferidas = CONFERIDAS.map(([a, n]) => `(${a},${n})`).join(',');
  const semTextoSql = SEM_TEXTO.map(([a, n]) => `(${a},${n})`).join(',');
  return `(NOT COALESCE(${tabela}em_revisao, FALSE) AND ${coluna} NOT LIKE '%${IMAGEM_QUEBRADA}%'` +
    ` AND (${tabela}ano, ${tabela}numero) NOT IN (${semTextoSql})` +
    ` AND (${coluna} LIKE '%![](%' OR (${tabela}ano, ${tabela}numero) IN (${conferidas})` +
    ` OR (length(${coluna}) >= ${MINIMO_DE_TEXTO} AND ${coluna} !~* '\\y(${ANTES_DA_PALAVRA}) (${PALAVRAS_VISUAIS})s?\\y')))`;
};

const semRepetir = questoes => [...new Map(questoes.map(q => [`${numeroDaQuestao(q)}|${q.language || ''}`, q])).values()];

module.exports = {
  numeroDaQuestao, ehDeLingua, foiAnulada, CORRECOES, corrigirPeloInep, linguaPeloTexto, completarLinguas, pastasQueFaltam, semRepetir,
  questaoIncompleta, questaoCompletaSql, PROVAS_DO_INEP
};
