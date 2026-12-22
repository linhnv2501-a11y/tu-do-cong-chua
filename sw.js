// Có mạng: luôn lấy bản mới nhất. Mất mạng hoặc mạng chậm: dùng bản đã lưu.
const CACHE = 'cong-chua-2';
const FILES = ['./', 'index.html', 'style.css', 'art.js', 'game.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  'img/arm.webp', 'img/armm.webp', 'img/ball-s.webp', 'img/ball.webp', 'img/c1.webp', 'img/c2.webp', 'img/c3.webp', 'img/c4.webp', 'img/c5.webp', 'img/c6.webp', 'img/c7.webp', 'img/c8.webp', 'img/cat.webp', 'img/d1.webp', 'img/d10.webp', 'img/d11.webp', 'img/d12.webp', 'img/d2.webp', 'img/d3.webp', 'img/d4.webp', 'img/d5.webp', 'img/d6.webp', 'img/d7.webp', 'img/d8.webp', 'img/d9.webp', 'img/forest-s.webp', 'img/forest.webp', 'img/h1.webp', 'img/h1m.webp', 'img/h2.webp', 'img/h2m.webp', 'img/h3.webp', 'img/h3m.webp', 'img/h4.webp', 'img/h4f.webp', 'img/h4fm.webp', 'img/h4m.webp', 'img/h5.webp', 'img/h5m.webp', 'img/h6.webp', 'img/h6m.webp', 'img/h7.webp', 'img/h7m.webp', 'img/h8.webp', 'img/h8m.webp', 'img/j1.webp', 'img/j2.webp', 'img/j3.webp', 'img/j4.webp', 'img/j5.webp', 'img/j6.webp', 'img/room-s.webp', 'img/room.webp', 'img/s1.webp', 'img/s1w.webp', 'img/s1wm.webp', 'img/s2.webp', 'img/s2w.webp', 'img/s2wm.webp', 'img/s3.webp', 'img/s3w.webp', 'img/s3wm.webp', 'img/s4.webp', 'img/s4w.webp', 'img/s4wm.webp', 'img/s5.webp', 'img/s5w.webp', 'img/s5wm.webp', 'img/s6.webp', 'img/s6w.webp', 'img/s6wm.webp', 'img/s7.webp', 'img/s7w.webp', 'img/s7wm.webp', 'img/sea-s.webp', 'img/sea.webp', 'img/snow-s.webp', 'img/snow.webp', 'img/tea-s.webp', 'img/tea.webp', 'img/tet-s.webp', 'img/tet.webp', 'img/x1.webp', 'img/x2.webp', 'img/x3.webp', 'img/x4.webp', 'img/x4c.webp'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('cong-chua-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.url.includes('/img/')) return e.respondWith(caches.open(CACHE).then(async c => { // ảnh không đổi: lấy bản đã lưu cho nhanh
    const hit = await c.match(e.request.url); if (hit) return hit;
    const r = await fetch(e.request); if (r.ok) c.put(e.request.url, r.clone()); return r;
  }));
  const net = fetch(e.request.url, { cache: 'no-cache' }).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(e.request.url, r.clone());
    return r;
  });
  e.waitUntil(net.catch(() => {}));
  e.respondWith((async () => {
    const hit = await caches.match(e.request, { ignoreSearch: true });
    if (!hit) return net;
    const slow = new Promise(ok => setTimeout(ok, 2500, hit));
    return Promise.race([net.then(r => r.ok ? r : hit).catch(() => hit), slow]);
  })());
});
