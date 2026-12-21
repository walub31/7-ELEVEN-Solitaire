const CACHE_NAME = '7eleven-solitaire-v1.0.0-build8';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-512.png', './apple-touch-icon.png', './monchhichi_sunglasses.jpg', './monchhichi_hearts.jpg', './monchhichi_smile.jpg', './monchhichi_bow.jpg', './monchhichi_hat.jpg', './card_art_sunglasses.jpg', './card_art_hearts.jpg', './card_art_smile.jpg', './card_art_bow.jpg', './card_art_hat.jpg', './card_face_sunglasses.jpg', './card_face_hearts.jpg', './card_face_smile.jpg', './card_face_bow.jpg', './card_face_hat.jpg'];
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
