/* صناع الأمل — offline cache */
const CACHE = 'sanaa-staff-v4';
const ASSETS = [
  './', 'index.html', 'site.webmanifest',
  'assets/css/main.css',
  'assets/fonts/fonts.css',
  'assets/fonts/cairo-arabic.woff2', 'assets/fonts/cairo-latin.woff2', 'assets/fonts/cairo-latin-ext.woff2',
  'assets/js/main.js',
  'assets/img/logo-horizontal.png', 'assets/img/logo-mark.png', 'assets/img/logo-mark-white.png',
  'assets/img/favicon-64.png', 'assets/img/icon-192.png', 'assets/img/icon-512.png', 'assets/img/maskable-512.png',
  'assets/img/apple-touch-icon.png',
  'assets/img/center-street.jpg', 'assets/img/center-garden.jpg',
  'assets/img/room-twin.jpg', 'assets/img/room-living.jpg', 'assets/img/room-vip.jpg', 'assets/img/room-sitting.jpg'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  // صفحات HTML: من الشبكة الأول عشان التحديثات تبان فورًا، ولو مفيش نت نرجع للكاش
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put('index.html', copy)).catch(() => {});
      return res;
    }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
