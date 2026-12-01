const CACHE_NAME = 'komori-v1';
const ASSETS = [
  '/Komori-S10-Fault_Finder/',
  '/Komori-S10-Fault_Finder/index.html',
  '/Komori-S10-Fault_Finder/L437SIII_Diagram.pdf'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});
