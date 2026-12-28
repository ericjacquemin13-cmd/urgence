const CACHE_NAME = 'secours-v6';
const FILES_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './images/urgence.png',
  './images/112.png',
  './images/15.png',
  './images/18.png',
  './images/17.png',
  './images/114.png',
  './images/pls.png',
  './images/massage.png',
  './images/heimlich.png',
  './images/hemorragie.png',
  './images/brulure.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        FILES_TO_CACHE.map((url) => cache.add(url))
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
