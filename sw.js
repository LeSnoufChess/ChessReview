// Chess.review : petit « service worker », nécessaire pour qu'Android installe le site comme une application.
// Il passe toujours par le réseau d'abord : une nouvelle version mise en ligne sur GitHub est prise tout de suite.
// Il garde seulement une copie des fichiers du site (page, icônes) au cas où le réseau ne répond pas.
// Tout le reste (chess.com, Stockfish, GitHub, bibliothèques) passe sans qu'il y touche.
const CACHE = 'chess-review-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req).then(hit => hit || Response.error()))
  );
});
