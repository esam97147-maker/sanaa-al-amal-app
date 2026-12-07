/* رفيق التعافي — offline cache */
const CACHE = 'refiq-v2';
const ASSETS = [
  './', './index.html', './manifest.webmanifest',
  './assets/css/app.css', './assets/css/fonts.css',
  './assets/js/data.js', './assets/js/ui.js', './assets/js/store.js',
  './assets/js/views.js', './assets/js/views2.js', './assets/js/views3.js',
  './assets/js/dashboard.js', './assets/js/app.js',
  './assets/fonts/cairo-arabic.woff2', './assets/fonts/cairo-latin.woff2',
  './assets/img/logo-horizontal.png', './assets/img/logo-mark-white.png',
  './assets/img/assets/img/center-garden.jpg', './assets/img/center-street.jpg',
  './assets/img/room-twin.jpg', './assets/img/room-living.jpg',
  './assets/img/room-sitting.jpg', './assets/img/room-vip.jpg', './assets/img/room-bedroom.jpg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
