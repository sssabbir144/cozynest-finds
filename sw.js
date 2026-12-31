const CACHE = 'cozynest-v2';
const CORE = ['./', './index.html', './style.css', './manifest.json',
  './kitchen-gadgets.html', './cozy-home-decor.html', './home-organization.html',
  './seasonal-gifting.html', './about.html', './privacy-policy.html', './affiliate-disclosure.html',
  './assets/logo.webp', './assets/icon-192.png', './assets/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
