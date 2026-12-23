// Prima la rete, poi la copia salvata: gli aggiornamenti arrivano subito e l'app si apre anche offline.
const CACHE = 'fanta-bepu-2';
const FILE = ['./', 'style.css', 'app.js', 'db.js', 'config.js', 'manifest.webmanifest', 'vendor/firebase.js', 'vendor/fredoka.woff2', 'vendor/nunito.woff2', 'icone/icona-180.png', 'icone/icona-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('fanta-bepu-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => {
    if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copia))); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || Response.error())));
});
