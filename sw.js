// 7-Eleven Solitaire PWA Service Worker — Version 2.0.0
const APP_VERSION = '2.0.0';
const CACHE_NAME = `7eleven-solitaire-v${APP_VERSION}-build1`;
const CORE_FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-512.png', './apple-touch-icon.png'];
const ART_FILES = Array.from({length:52}, (_,i)=>`./card-${String(i+1).padStart(2,'0')}.jpg`);
const FILES = [...CORE_FILES, ...ART_FILES];

self.addEventListener('install', event => {
  event.waitUntil((async()=>{
    const cache = await caches.open(CACHE_NAME);
    // Cache-bust the HTML during installation so a stale HTTP cache cannot seed the new app cache.
    const freshIndex = await fetch(`./index.html?app-version=${APP_VERSION}`, {cache:'reload'});
    if(!freshIndex.ok) throw new Error(`Could not precache index.html (${freshIndex.status})`);
    await cache.put('./index.html', freshIndex.clone());
    await cache.put('./', freshIndex.clone());
    const otherFiles = FILES.filter(file=>file!=='./' && file!=='./index.html');
    await cache.addAll(otherFiles);
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async()=>{
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key=>key.startsWith('7eleven-solitaire-') && key!==CACHE_NAME)
      .map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if(event.data && event.data.type==='SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  if(event.request.method!=='GET') return;
  const requestUrl = new URL(event.request.url);
  const isSameOrigin = requestUrl.origin===self.location.origin;
  if(!isSameOrigin) return;
  event.respondWith((async()=>{
    const cached = await caches.match(event.request);
    if(cached) return cached;
    try {
      const response = await fetch(event.request);
      if(response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache=>cache.put(event.request,copy)).catch(()=>{});
      }
      return response;
    } catch(error) {
      if(event.request.mode==='navigate') return (await caches.match('./index.html')) || Response.error();
      return Response.error();
    }
  })());
});
