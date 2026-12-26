// Działanie bez internetu: same pliki aplikacji. Lekcje i postęp są w pamięci telefonu, nie tutaj.
const WERSJA = 'dykcja-v2';
const PLIKI = ['./', './index.html', './manifest.json', './ikona-180.png', './ikona-512.png', './font-latin.woff2', './font-latin-ext.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(WERSJA).then(c => c.addAll(PLIKI)).then(() => self.skipWaiting())));
// Kasuje tylko własne stare wersje: na tym samym adresie działa też inna aplikacja.
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(n => n.startsWith('dykcja-') && n !== WERSJA).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(WERSJA).then(c => c.put(e.request, k)); } return r; })
    .catch(() => caches.open(WERSJA).then(c => c.match(e.request).then(r => r || c.match('./index.html')))));
});
