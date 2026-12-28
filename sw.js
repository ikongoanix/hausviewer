const CACHE = 'hausviewer-v1';
const CDN = 'https://cdn.jsdelivr.net/npm/three@0.160.0/';
const DATEIEN = [
  './', 'index.html', 'manifest.webmanifest',
  CDN + 'build/three.module.js',
  CDN + 'examples/jsm/controls/OrbitControls.js',
  CDN + 'examples/jsm/loaders/GLTFLoader.js',
  CDN + 'examples/jsm/utils/BufferGeometryUtils.js'
];
self.addEventListener('install', e =>
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN))));
self.addEventListener('fetch', e =>
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));