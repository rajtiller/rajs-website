
const cacheName = 'pocket-turn:' + self.registration.scope + ':' + "./|./index.html|./manifest.webmanifest|./icon-192.png|./icon-512.png|./assets/index-DNyQbPZo.css|./assets/index-Co5Q6iU7.js";
const urls = ["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./assets/index-DNyQbPZo.css","./assets/index-Co5Q6iU7.js"].map(path => new URL(path, self.registration.scope).href);
self.addEventListener('install', event => event.waitUntil(
  caches.open(cacheName).then(cache => cache.addAll(urls)).then(() => self.skipWaiting())
));
self.addEventListener('activate', event => event.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(key =>
    key.startsWith('pocket-turn:' + self.registration.scope + ':') && key !== cacheName
  ).map(key => caches.delete(key)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = event.request.url;
  if (event.request.mode === 'navigate' && new URL(url).pathname === new URL(self.registration.scope).pathname) {
    event.respondWith(caches.open(cacheName).then(cache => cache.match(urls[0])));
  } else if (urls.includes(url)) {
    event.respondWith(caches.open(cacheName).then(cache => cache.match(url)));
  }
});