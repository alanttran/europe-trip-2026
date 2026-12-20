// Offline cache: network first, falls back to the last copy seen (page, data, libraries, fonts, map tiles already viewed).
const C = 'trip-v6';
// Pre-cache the app shell at install so it opens offline right after "Add to Home Screen".
const SHELL = ['./', 'manifest.webmanifest', 'img/icon-192.png', 'img/icon-512.png', 'img/apple-touch-icon.png', 'img/favicon.svg', 'castle.html', 'img/c07.svg', ...['05','08','09','11','12','13','16','19','21','22'].map(n => 'img/c' + n + '.svg'), ...['overview','square','matthias','second','vitus','palace','hall','george','golden','lobkowicz'].map(n => 'img/castle/' + n + '.jpg')];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).catch(() => {})); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.hostname === 'api.open-meteo.com') return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match(r, { ignoreSearch: r.mode === 'navigate' }).then(m => m || Response.error())));
});
