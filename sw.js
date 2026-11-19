const CACHE = 'sparrow-v1.0.27';
const FILES = [
  './', './index.html', './styles.css?v=1.0.27', './app.js?v=1.0.27', './manifest.webmanifest?v=1.0.27',
  './assets/icon-192.svg', './assets/icon-512.svg', './assets/logo-wordmark.svg', './assets/sparrow-badge.svg', './assets/app-icon-192.png', './assets/app-icon-192.png?v=1.0.27', './assets/app-icon-512.png', './assets/app-icon-maskable-512.png', './assets/apple-touch-icon-180.png?v=1.0.27', './assets/prep-countdown-10s.ogg.b64', './assets/end-work-game-3plus1.ogg.b64', './assets/start-work-go.ogg.b64?v=1.0.25', './assets/station-change-ticking.ogg.b64', './assets/training-complete-goodresult.ogg.b64'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('sparrow-v') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(hit => hit || fetch(event.request).then(response => {
    if(response.ok) { const copy=response.clone(); caches.open(CACHE).then(cache=>cache.put(event.request,copy)); }
    return response;
  })));
});