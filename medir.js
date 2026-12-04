// Medição das páginas de entrada (questões comentadas, SISU, Conta Turbo).
// Faz o mesmo que o site principal faz na chegada: anota UMA vez por dia, em
// cada aparelho, que esta página foi aberta e de onde a visita veio (uma
// palavra da lista: instagram, tiktok, busca...). Nada do endereço completo,
// nada de nome. O código do aparelho é o mesmo sorteado pelo site principal.
(function () {
  'use strict';
  const PARTE = (document.currentScript && document.currentScript.dataset.parte) || '';
  if (!/^(questoes|sisu|jogo)$/.test(PARTE)) return;
  const API_URL = ['localhost', '127.0.0.1'].includes(location.hostname) ? 'http://localhost:3000' : 'https://enem-api-cbo6.onrender.com';
  const ler = c => { try { return localStorage.getItem(c); } catch (e) { return null; } };
  const guardar = (c, v) => { try { localStorage.setItem(c, v); } catch (e) {} };

  let origem = 'direto';
  try {
    const p = new URLSearchParams(location.search);
    const marca = (p.get('origem') || p.get('utm_source') || '').toLowerCase();
    let ref = '';
    try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
    if (ref === location.hostname) ref = '';
    const pela = t => marca.includes(t) || ref.includes(t);
    origem = /tiktok[-_]?pago/.test(marca) ? 'tiktok_pago' : marca === 'tiktok2' ? 'tiktok2'
      : marca === 'story' ? 'story' : (marca === 'escola' || marca === 'colegio') ? 'escola'
      : pela('tiktok') ? 'tiktok' : pela('insta') ? 'instagram' : (pela('whatsapp') || marca === 'wa') ? 'whatsapp'
      : (pela('youtube') || ref === 'youtu.be') ? 'youtube' : /(^|\.)(google|bing|duckduckgo|yahoo)\./.test(ref) ? 'busca'
      : (marca || ref) ? 'outro' : 'direto';
    // Veio de outra página do próprio site: conta o uso, mas não é uma chegada nova.
    if (!marca && !ref && document.referrer) origem = null;
    // Se a pessoa criar conta depois, a origem dela é a de fora (Google, Instagram...), não "questão".
    if (origem && !ler('mm_origem')) guardar('mm_origem', JSON.stringify({ origem, convite: null }));
  } catch (e) {}

  const dia = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);
  const marcaUso = 'v:' + PARTE;
  let feito = {};
  try { feito = JSON.parse(ler('mm-uso')) || {}; } catch (e) {}
  if (feito.dia !== dia || !Array.isArray(feito.partes)) feito = { dia, partes: [] };
  if (feito.partes.includes(marcaUso)) return;
  feito.partes.push(marcaUso); guardar('mm-uso', JSON.stringify(feito));

  let visitante = ler('mm-visitante');
  if (!visitante) {
    visitante = Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(36).padStart(2, '0')).join('').slice(0, 20);
    guardar('mm-visitante', visitante);
  }
  const token = ler('mm_token');
  fetch(API_URL + '/api/uso', { method: 'POST', keepalive: true,
    headers: Object.assign({ 'Content-Type': 'application/json' }, token ? { Authorization: 'Bearer ' + token } : {}),
    body: JSON.stringify(Object.assign({ parte: PARTE, visitante }, origem ? { origem } : {})) }).catch(() => {});
})();
