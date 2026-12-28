const CACHE = 'hausviewer-v3';
const CDN = 'https://cdn.jsdelivr.net/npm/three@0.160.0/';
const DATEIEN = [
  './', 'index.html', 'manifest.webmanifest',
  CDN + 'build/three.module.js',
  CDN + 'examples/jsm/controls/OrbitControls.js',
  CDN + 'examples/jsm/loaders/GLTFLoader.js',
  CDN + 'examples/jsm/utils/BufferGeometryUtils.js'
];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c =>
    c.addAll(DATEIEN.map(u => new Request(u, {cache: 'reload'})))));
});
self.addEventListener('activate', e =>
  e.waitUntil(caches.keys()
    .then(namen => Promise.all(namen.filter(n => n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim())));
self.addEventListener('fetch', e =>
  e.respondWith(caches.open(CACHE)
    .then(c => c.match(e.request))
    .then(r => r || fetch(e.request))));