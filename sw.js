const CACHE = 'trening-v39';
const FILES = ['./', './index.html', './manifest.json', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('trening-') && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// Najpierw sieć (żeby dostać nową wersję). Bez zasięgu albo gdy sieć nie odpowie w 3 sekundy – kopia z pamięci telefonu,
// a nowa wersja pobiera się dalej w tle i będzie gotowa przy następnym uruchomieniu.
const WAIT = 3000;
const ROOT = new URL('./', self.location).pathname;

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (url.origin !== location.origin) return; // serwer, YouTube itp. – bez pamięci podręcznej
  const app = url.pathname === ROOT || url.pathname === ROOT + 'index.html';
  const key = app ? './index.html' : url.origin + url.pathname; // bez dopisku ?v=…, żeby kopie się nie mnożyły
  const cached = () => caches.open(CACHE).then(c => c.match(key)).then(r => r || (req.mode === 'navigate' ? caches.open(CACHE).then(c => c.match('./index.html')) : undefined));
  // zawsze pytaj serwer o świeżą wersję, z pominięciem pamięci przeglądarki
  let stored = Promise.resolve();
  const net = fetch(req, { cache: 'no-cache' }).then(r => {
    if (r.ok) { const copy = r.clone(); stored = caches.open(CACHE).then(c => c.put(key, copy)).catch(() => {}); }
    return r;
  });
  e.waitUntil(net.then(() => stored, () => {}));
  if (req.cache === 'no-store') { e.respondWith(net); return; } // sprawdzanie nowej wersji – tylko z serwera
  e.respondWith(new Promise((ok, no) => {
    let done = false;
    const t = setTimeout(() => cached().then(r => { if (r && !done) { done = true; ok(r); } }), self.navigator.onLine === false ? 0 : WAIT);
    net.then(r => { clearTimeout(t); if (!done) { done = true; ok(r); } },
      err => { clearTimeout(t); cached().then(r => { if (!done) { done = true; r ? ok(r) : no(err); } }); });
  }));
});
