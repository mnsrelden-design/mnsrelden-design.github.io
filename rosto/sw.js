const CACHE = 'rosto-menu-v1';
const FILES = ["./", "index.html", "menu.js", "manifest.json", "icon-192.png", "icon-512.png", "fonts/lalezar-arabic-400-normal.woff2", "fonts/tajawal-arabic-400-normal.woff2", "fonts/tajawal-arabic-700-normal.woff2", "fonts/tajawal-arabic-800-normal.woff2", "img/p01.jpg", "img/p02.jpg", "img/p03.jpg", "img/p04.jpg", "img/p05.jpg", "img/p06.jpg", "img/p07.jpg", "img/p08.jpg", "img/p09.jpg", "img/p10.jpg", "img/p11.jpg", "img/p12.jpg", "img/p13.jpg", "img/p14.jpg", "img/p15.jpg", "img/p16.jpg", "img/p17.jpg", "img/p18.jpg", "img/p19.jpg", "img/p20.jpg", "img/p21.jpg", "img/p22.jpg", "img/p23.jpg", "img/p24.jpg", "img/p25.jpg", "img/p26.jpg", "img/p27.jpg", "img/p28.jpg", "img/p29.jpg", "img/p30.jpg", "img/p31.jpg", "img/p32.jpg", "img/p33.jpg", "img/p34.jpg", "img/p35.jpg", "img/p36.jpg", "img/real_01.jpg", "img/real_02.jpg", "img/real_03.jpg", "img/real_04.jpg", "img/real_05.jpg", "img/real_06.jpg", "img/real_07.jpg", "img/real_08.jpg", "img/real_09.jpg", "img/real_10.jpg", "img/real_11.jpg", "img/real_12.jpg", "img/real_13.jpg", "img/real_14.jpg", "img/real_15.jpg", "img/real_16.jpg"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res;
  }).catch(() => caches.match('index.html'))));
});
