// Service worker van de sport-app: werkt ook zonder internet. Eerst het netwerk, anders de bewaarde versie.
const CACHE = 'sport-v7';
const FILES = ['/sport/', '/sport/app.css?v=7', '/sport/program.js?v=7', '/sport/alarm.js?v=7', '/sport/food.js?v=7',
  '/sport/app.js?v=7', '/sport/manifest.webmanifest', '/sport/icon.svg', '/sport/icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('sport-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith('/sport')) return;
  e.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then(hit => hit || (req.mode === 'navigate' ? caches.match('/sport/') : Response.error())))
  );
});
