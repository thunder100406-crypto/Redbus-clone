const CACHE_NAME = 'bus-ticket-booker-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './search.html',
  './seat-selection.html',
  './passenger.html',
  './payment.html',
  './ticket.html',
  './css/style.css',
  './css/animations.css',
  './css/responsive.css',
  './js/app.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => response || fetch(e.request))
  );
});
