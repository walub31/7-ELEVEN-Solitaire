const CACHE_NAME = '7eleven-solitaire-v1.1.0-build1';
const CORE_FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-512.png', './apple-touch-icon.png'];
const ART_FILES = ['./card-01.jpg', './card-02.jpg', './card-03.jpg', './card-04.jpg', './card-05.jpg', './card-06.jpg', './card-07.jpg', './card-08.jpg', './card-09.jpg', './card-10.jpg', './card-11.jpg', './card-12.jpg', './card-13.jpg', './card-14.jpg', './card-15.jpg', './card-16.jpg', './card-17.jpg', './card-18.jpg', './card-19.jpg', './card-20.jpg', './card-21.jpg', './card-22.jpg', './card-23.jpg', './card-24.jpg', './card-25.jpg', './card-26.jpg', './card-27.jpg', './card-28.jpg', './card-29.jpg', './card-30.jpg', './card-31.jpg', './card-32.jpg', './card-33.jpg', './card-34.jpg', './card-35.jpg', './card-36.jpg', './card-37.jpg', './card-38.jpg', './card-39.jpg', './card-40.jpg', './card-41.jpg', './card-42.jpg', './card-43.jpg', './card-44.jpg', './card-45.jpg', './card-46.jpg', './card-47.jpg', './card-48.jpg', './card-49.jpg', './card-50.jpg', './card-51.jpg', './card-52.jpg'];
const FILES = [...CORE_FILES, ...ART_FILES];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(FILES)));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('7eleven-solitaire-') && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    const copy = response.clone();
    caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
    return response;
  }).catch(() => caches.match('./index.html'))));
});
