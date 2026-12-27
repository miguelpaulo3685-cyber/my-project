
const CACHE = 'mm-estudos-v5';
const CASCA = ['./', './index.html', './estilo.css?v=4', './js/base.js?v=4', './js/aparencia.js?v=4', './js/aulas.js?v=4', './js/treinar.js?v=4', './js/conta.js?v=4', './js/grupos.js?v=4', './js/simulado.js?v=4', './js/reels.js?v=4', './js/perfil.js?v=4', './js/desafio.js?v=4', './js/plano.js?v=4', './js/mentoria.js?v=4', './js/comunidade.js?v=4', './js/redacao.js?v=4', './js/admin.js?v=4', './js/avisos.js?v=4', './js/arena.js?v=4', './js/inicio.js?v=4', './manifest.webmanifest', './img/icone-192.png', './img/icone-512.png', './img/favicon-32.png'];

self.addEventListener('install', evento => {
  evento.waitUntil(caches.open(CACHE).then(c => c.addAll(CASCA)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', evento => {
  evento.waitUntil(
    caches.keys()
      .then(nomes => Promise.all(nomes.filter(n => n !== CACHE).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', evento => {
  const pedido = evento.request;
  const url = new URL(pedido.url);
  if (pedido.method !== 'GET' || url.origin !== self.location.origin) return;

  if (pedido.mode === 'navigate') {
    evento.respondWith(
      fetch(pedido)
        .then(resposta => {
          const raiz = new URL('./', self.location).pathname;
          const principal = url.pathname === raiz || url.pathname === raiz + 'index.html';
          if (principal && resposta.ok) {
            const copia = resposta.clone();
            caches.open(CACHE).then(c => c.put('./index.html', copia));
          }
          return resposta;
        })
        .catch(async () => (await caches.match(pedido)) || caches.match('./index.html'))
    );
    return;
  }

  if (/\/(js\/[a-z-]+\.js|estilo\.css)$/.test(url.pathname)) {
    evento.respondWith(
      fetch(pedido)
        .then(resposta => {
          if (resposta.ok) { const copia = resposta.clone(); caches.open(CACHE).then(c => c.put(pedido, copia)); }
          return resposta;
        })
        .catch(async () => (await caches.match(pedido)) || caches.match(pedido, { ignoreSearch: true }))
    );
    return;
  }

  if (url.pathname.includes('/img/')) {
    evento.respondWith(caches.open(CACHE).then(async c => {
      const guardado = await c.match(pedido);
      const daRede = fetch(pedido).then(r => { if (r.ok) c.put(pedido, r.clone()); return r; }).catch(() => guardado);
      return guardado || daRede;
    }));
  }
});

self.addEventListener('push', evento => {
  let dados = {};
  try { dados = evento.data ? evento.data.json() : {}; } catch (e) { dados = { titulo: evento.data && evento.data.text() }; }
  evento.waitUntil(self.registration.showNotification(dados.titulo || 'M&M Estudos', {
    body: dados.corpo || '',
    icon: './img/icone-192.png',
    badge: './img/icone-192.png',
    tag: dados.tag || 'mm',
    renotify: true,
    data: { url: dados.url || './' },
    lang: 'pt-BR'
  }));
});

self.addEventListener('notificationclick', evento => {
  evento.notification.close();
  const destino = new URL(evento.notification.data.url, self.location.href);
  const abrir = destino.searchParams.get('abrir');
  evento.waitUntil((async () => {
    const abertas = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const aqui = abertas.find(c => new URL(c.url).origin === self.location.origin);
    if (aqui) {
      await aqui.focus();
      aqui.postMessage({ abrir });
      return;
    }
    const local = new URL('./', self.location.href);
    if (abrir) local.searchParams.set('abrir', abrir);
    await self.clients.openWindow(local.href);
  })());
});
