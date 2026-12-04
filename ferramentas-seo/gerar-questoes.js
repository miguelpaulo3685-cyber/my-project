#!/usr/bin/env node
// Gera uma página estática por questão comentada (questoes/<ano>-<numero>.html),
// para o Google achar o site quando alguém busca "questão 97 enem 2024".
// Fonte: resolucoes.json + enunciados de questoes-inep/ (2024 e 2025) e de
// ferramentas-seo/questoes-antigas.json (anos anteriores, copiados da api.enem.dev).
// Rodar: node ferramentas-seo/gerar-questoes.js  (reescreve questoes/ e o sitemap)
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const SITE = 'https://mmestudos.com.br';
const LETRAS = 'ABCDE';
const AREAS = {
  linguagens: { nome: 'Linguagens', cor: '#e8893a' },
  humanas: { nome: 'Ciências Humanas', cor: '#d9568c' },
  natureza: { nome: 'Ciências da Natureza', cor: '#17a97a' },
  matematica: { nome: 'Matemática', cor: '#4a8fe0' }
};
const DA_API = { linguagens: 'linguagens', 'ciencias-humanas': 'humanas', 'ciencias-natureza': 'natureza', matematica: 'matematica' };
const LINGUA = { ingles: 'Inglês', espanhol: 'Espanhol' };

// Enunciados que citam figura, gráfico ou quadro que não temos em texto: ficam de fora até ganharem a imagem.
const PRECISAM_DE_FIGURA = /(figura|gr[aá]fico|imagem|ilustra|\bmapa|charge|tirinha|quadro|esquema)/i;

function areaPeloNumero(ano, numero) {
  const ordem = ano >= 2017 ? ['linguagens', 'humanas', 'natureza', 'matematica']
    : ano === 2009 ? ['natureza', 'humanas', 'linguagens', 'matematica']
    : ['humanas', 'natureza', 'linguagens', 'matematica'];
  return ordem[Math.floor((numero - 1) / 45)];
}

const escapar = t => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Markdown simples (o que aparece nos enunciados e resoluções): parágrafos, **negrito**, *itálico*,
// listas, tabelas com |, imagens ![](url) e quebras de linha com dois espaços.
function linha(t) {
  return escapar(t)
    .replace(/!\[([^\]]*)\]\(((?:https:\/\/|\/)[^\s)]+)\)/g, (_, alt, url) => `<img src="${url}" alt="${alt || 'Figura da questão'}" loading="lazy">`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
    .replace(/ {2}\n/g, '<br>');
}
function markdown(texto) {
  return String(texto || '').trim().split(/\n{2,}/).map(bloco => {
    const ls = bloco.split('\n');
    if (ls.every(l => /^\s*\d+\.\s/.test(l))) return `<ol>${ls.map(l => `<li>${linha(l.replace(/^\s*\d+\.\s/, ''))}</li>`).join('')}</ol>`;
    if (ls.every(l => /^\s*[-•]\s/.test(l))) return `<ul>${ls.map(l => `<li>${linha(l.replace(/^\s*[-•]\s/, ''))}</li>`).join('')}</ul>`;
    if (ls.length >= 2 && ls.every(l => l.trim().startsWith('|'))) {
      const celulas = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => linha(c.trim()));
      const corpo = ls.filter(l => !/^\s*\|[\s:|-]+\|\s*$/.test(l));
      const [cab, ...resto] = corpo;
      return `<table><thead><tr>${celulas(cab).map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${resto.map(r => `<tr>${celulas(r).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    }
    return `<p>${linha(bloco).replace(/\n/g, ' ')}</p>`;
  }).join('\n');
}
const textoPuro = md => String(md || '').replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/[*_|#>]/g, '').replace(/\s+/g, ' ').trim();
const resumo = (md, n) => { const t = textoPuro(md); return t.length <= n ? t : t.slice(0, t.lastIndexOf(' ', n)) + '…'; };

function carregarQuestoes() {
  const resolucoes = require(path.join(RAIZ, 'resolucoes.json'));
  const inep = [2024, 2025].flatMap(a => require(path.join(RAIZ, `questoes-inep/${a}.json`)));
  const antigas = require(path.join(__dirname, 'questoes-antigas.json'));
  const prontas = [], fora = [];
  for (const [chave, resolucao] of Object.entries(resolucoes)) {
    const [ano, numero, lingua] = chave.split('-');
    const q = Number(ano) >= 2024
      ? inep.find(x => x.ano === Number(ano) && x.numero === Number(numero) && (x.lingua || undefined) === lingua)
      : antigas[chave];
    if (!q) { fora.push([chave, 'enunciado não encontrado']); continue; }
    const tudo = q.contexto + ' ' + q.alternativas.join(' ') + ' ' + resolucao;
    const temImagem = /!\[[^\]]*\]\((https:|\/)/.test(tudo);
    if (!temImagem && PRECISAM_DE_FIGURA.test(tudo)) { fora.push([chave, 'cita figura que não temos']); continue; }
    const letra = /Resposta:\s*\**\s*([A-E])\b/.exec(resolucao)?.[1];
    if (letra && letra !== LETRAS[q.correta]) { fora.push([chave, `resolução diz ${letra}, gabarito diz ${LETRAS[q.correta]}`]); continue; }
    const area = (q.area_api && DA_API[q.area_api]) || areaPeloNumero(q.ano, q.numero);
    const local = t => t.split('https://miguelpaulo3685-cyber.github.io/my-project/').join('/');
    prontas.push({ chave, ano: q.ano, numero: q.numero, lingua: q.lingua || null, area, contexto: local(q.contexto), alternativas: q.alternativas.map(local), correta: q.correta, resolucao });
  }
  prontas.sort((a, b) => b.ano - a.ano || a.numero - b.numero || String(a.lingua).localeCompare(String(b.lingua)));
  return { prontas, fora };
}

const nomeDaQuestao = q => `Questão ${q.numero} do ENEM ${q.ano}${q.lingua ? ` (${LINGUA[q.lingua]})` : ''}`;
const linkDoTreino = q => `/?origem=questao&treinar=${q.area}`;

const CSS = `
:root{--fundo:#0e0d0b;--cartao:#1a1815;--borda:#2e2a24;--texto:#f3eee6;--fraco:#b3aa9c;--destaque:#f2c14e;--bom:#3cc48a}
@media (prefers-color-scheme: light){:root{--fundo:#f7f3ec;--cartao:#fff;--borda:#e4dccd;--texto:#1d1a16;--fraco:#5f574b;--destaque:#a8740a;--bom:#13804f}}
*{box-sizing:border-box}body{margin:0;background:var(--fundo);color:var(--texto);font:16px/1.65 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main,header,footer{max-width:760px;margin:0 auto;padding:0 16px}
header{display:flex;align-items:center;justify-content:space-between;padding-top:18px;gap:12px}
header a{color:var(--texto);text-decoration:none;font-weight:800}
.topo-cta{background:var(--destaque);color:#1d1a16!important;padding:7px 14px;border-radius:999px;font-size:.9rem}
nav.trilha{font-size:.85rem;color:var(--fraco);margin:22px 0 6px}nav.trilha a{color:var(--fraco)}
h1{font-size:1.55rem;line-height:1.25;margin:4px 0 6px}
.etiqueta{display:inline-block;font-size:.8rem;font-weight:700;padding:3px 10px;border-radius:999px;color:#fff}
.cartao{background:var(--cartao);border:1px solid var(--borda);border-radius:14px;padding:18px;margin:18px 0}
.cartao img{max-width:100%;height:auto;border-radius:8px;background:#fff}
table{border-collapse:collapse;width:100%;font-size:.92rem;margin:8px 0}th,td{border:1px solid var(--borda);padding:6px 8px;text-align:left}
ol.alternativas{list-style:none;padding:0;margin:0}ol.alternativas li{display:flex;gap:10px;padding:10px 12px;border:1px solid var(--borda);border-radius:10px;margin:8px 0}
ol.alternativas b{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--borda);font-size:.85rem}
ol.alternativas li p{margin:0}
details{margin:18px 0}summary{cursor:pointer;font-weight:700;background:var(--destaque);color:#1d1a16;padding:12px 16px;border-radius:12px;list-style:none;text-align:center}
summary::-webkit-details-marker{display:none}
.gabarito{font-size:1.1rem;font-weight:800;color:var(--bom)}
.cta{display:block;text-align:center;background:var(--bom);color:#fff;font-weight:800;text-decoration:none;padding:14px;border-radius:12px;margin:22px 0 6px}
.cta-sub{text-align:center;color:var(--fraco);font-size:.85rem;margin:0}
.mais{display:grid;gap:8px;padding:0;list-style:none}.mais a{color:var(--texto)}
footer{color:var(--fraco);font-size:.8rem;padding-bottom:32px;margin-top:28px}footer a{color:var(--fraco)}
`;

function cabeca({ titulo, descricao, url, jsonld }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self' https:; script-src 'self'; connect-src https://enem-api-cbo6.onrender.com http://localhost:3000; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="color-scheme" content="dark light">
<title>${escapar(titulo)}</title>
<meta name="description" content="${escapar(descricao)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="M&amp;M Estudos">
<meta property="og:title" content="${escapar(titulo)}">
<meta property="og:description" content="${escapar(descricao)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/img/icone-512.png">
<meta property="og:locale" content="pt_BR">
<link rel="icon" type="image/png" sizes="32x32" href="/img/favicon-32.png">
<style>${CSS}</style>
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
<header><a href="/?origem=questao">M&amp;M Estudos</a><a class="topo-cta" href="/?origem=questao">Treinar grátis</a></header>
`;
}
const RODAPE = `<footer><p>Questões do ENEM elaboradas pelo INEP. Resoluções comentadas pela equipe do M&amp;M Estudos. Site independente, sem vínculo com o INEP ou o MEC.
<a href="/questoes/">Todas as questões comentadas</a> · <a href="/sisu.html">Simulador do SISU</a> · <a href="/privacidade.html">Privacidade</a> · <a href="/termos.html">Termos</a></p></footer>
<script src="/medir.js" data-parte="questoes" defer></script>
</body>
</html>
`;

function paginaDaQuestao(q, todas) {
  const area = AREAS[q.area];
  const url = `${SITE}/questoes/${q.chave}.html`;
  const titulo = `${nomeDaQuestao(q)} – ${area.nome}: resolução comentada | M&M Estudos`;
  const descricao = `Gabarito e resolução passo a passo da ${nomeDaQuestao(q).toLowerCase().replace('questão', 'questão')}: ${resumo(q.contexto, 110)}`;
  const mesmaArea = todas.filter(o => o !== q && o.area === q.area).slice(0, 6);
  const jsonld = {
    '@context': 'https://schema.org',
    '@type': 'Quiz',
    name: nomeDaQuestao(q),
    about: { '@type': 'Thing', name: area.nome },
    educationalLevel: 'Ensino Médio',
    inLanguage: 'pt-BR',
    hasPart: [{
      '@type': 'Question',
      eduQuestionType: 'Multiple choice',
      text: resumo(q.contexto, 500),
      suggestedAnswer: q.alternativas.map((a, i) => i === q.correta ? null : { '@type': 'Answer', position: i, text: textoPuro(a) || `Alternativa ${LETRAS[i]}` }).filter(Boolean),
      acceptedAnswer: { '@type': 'Answer', position: q.correta, text: textoPuro(q.alternativas[q.correta]) || `Alternativa ${LETRAS[q.correta]}`, answerExplanation: { '@type': 'Comment', text: textoPuro(q.resolucao) } }
    }]
  };
  return cabeca({ titulo, descricao, url, jsonld }) + `<main>
<nav class="trilha"><a href="/questoes/">Questões comentadas</a> › ENEM ${q.ano} › ${escapar(area.nome)}</nav>
<span class="etiqueta" style="background:${area.cor}">${escapar(area.nome)}</span>
<h1>${escapar(nomeDaQuestao(q))}</h1>
<section class="cartao" aria-label="Enunciado">
${markdown(q.contexto)}
</section>
<section class="cartao" aria-label="Alternativas">
<ol class="alternativas">
${q.alternativas.map((a, i) => `<li><b>${LETRAS[i]}</b><div>${markdown(a)}</div></li>`).join('\n')}
</ol>
</section>
<details>
<summary>Ver gabarito e resolução</summary>
<section class="cartao" aria-label="Resolução">
<p class="gabarito">Gabarito: ${LETRAS[q.correta]}</p>
${markdown(q.resolucao)}
</section>
</details>
<a class="cta" href="${linkDoTreino(q)}">Treine mais questões de ${escapar(area.nome)} como essa</a>
<p class="cta-sub">Grátis, sem cadastro para começar. No fim do bloco você vê a sua nota TRI.</p>
${mesmaArea.length ? `<h2>Outras questões de ${escapar(area.nome)}</h2>
<ul class="mais">${mesmaArea.map(o => `<li><a href="/questoes/${o.chave}.html">${escapar(nomeDaQuestao(o))}</a> – ${escapar(resumo(o.contexto, 70))}</li>`).join('')}</ul>` : ''}
</main>
` + RODAPE;
}

function paginaIndice(todas) {
  const url = `${SITE}/questoes/`;
  const titulo = 'Questões do ENEM com resolução comentada | M&M Estudos';
  const descricao = 'Questões do ENEM 2009 a 2025 com gabarito e resolução passo a passo, por área. Treine grátis e veja sua nota TRI.';
  const porAno = {};
  for (const q of todas) (porAno[q.ano] ||= []).push(q);
  return cabeca({ titulo, descricao, url }) + `<main>
<h1>Questões do ENEM com resolução comentada</h1>
<p>Gabarito e explicação passo a passo. Escolha uma questão ou <a href="/?origem=questao">treine um bloco com nota TRI</a>.</p>
${Object.keys(porAno).sort((a, b) => b - a).map(ano => `<section class="cartao"><h2>ENEM ${ano}</h2>
<ul class="mais">${porAno[ano].map(q => `<li><a href="/questoes/${q.chave}.html">${escapar(nomeDaQuestao(q))}</a> · ${escapar(AREAS[q.area].nome)} – ${escapar(resumo(q.contexto, 70))}</li>`).join('')}</ul></section>`).join('\n')}
</main>
` + RODAPE;
}

function sitemap(todas) {
  const fixas = [
    ['/', 'weekly', '1.0'], ['/questoes/', 'weekly', '0.8'], ['/sisu.html', 'weekly', '0.8'], ['/jogo.html', 'monthly', '0.7'],
    ['/privacidade.html', 'yearly', '0.3'], ['/termos.html', 'yearly', '0.3']
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${fixas.map(([p, f, pr]) => `  <url><loc>${SITE}${p}</loc><changefreq>${f}</changefreq><priority>${pr}</priority></url>`).join('\n')}
${todas.map(q => `  <url><loc>${SITE}/questoes/${q.chave}.html</loc><changefreq>monthly</changefreq><priority>0.6</priority></url>`).join('\n')}
</urlset>
`;
}

function gerar() {
  const { prontas, fora } = carregarQuestoes();
  const pasta = path.join(RAIZ, 'questoes');
  fs.rmSync(pasta, { recursive: true, force: true });
  fs.mkdirSync(pasta);
  for (const q of prontas) fs.writeFileSync(path.join(pasta, `${q.chave}.html`), paginaDaQuestao(q, prontas));
  fs.writeFileSync(path.join(pasta, 'index.html'), paginaIndice(prontas));
  fs.writeFileSync(path.join(RAIZ, 'sitemap.xml'), sitemap(prontas));
  console.log(`✅ ${prontas.length} páginas em questoes/`);
  for (const [chave, motivo] of fora) console.log(`   fora: ${chave} (${motivo})`);
}

if (require.main === module) gerar();
module.exports = { markdown, carregarQuestoes, paginaDaQuestao, areaPeloNumero };
