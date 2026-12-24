/* 離線也能開：先用網路抓最新版，沒有網路時用存下來的版本 */
const C = 'planner-1798027600', FILES = ['./', 'app.js', 'art.js', 'cubic11.woff2', 'detect.js', 'ink.js', 'look-pixel.css', 'look-sketch.css', 'pets.js', 'pet.js', 'purify.min.js', 'rec.js', 'store.js', 'style.css', 'manifest.webmanifest', 'icon-flower-180.png', 'icon-flower-512.png', 'icon-flower-tab.png', 'cover-pixel.png', 'cover-sketch.webp', 'hi-pixel.png', 'hi-sketch.webp', 'empty-pixel.png', 'empty-sketch.webp'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C && x.startsWith('planner-')).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return;
  const font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname); if (u.origin !== location.origin && !font) return;
  const net = () => fetch(r).then(x => { if (x.ok || x.type === 'opaque') { const y = x.clone(); caches.open(font ? 'fonts-1' : C).then(c => c.put(r, y)); } return x; });
  e.respondWith(font ? caches.match(r).then(x => x || net()) : net().catch(() => caches.match(r, { ignoreSearch: true }).then(x => x || (r.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
