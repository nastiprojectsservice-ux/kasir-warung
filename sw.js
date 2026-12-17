const CACHE = 'kasir-v2';
const FILE = ['./', 'index.html', 'manifest.json', 'logo-192.png', 'logo-512.png', 'logo-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE)));
});

// Ambil dari internet dulu; kalau offline, pakai salinan tersimpan
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) {
        const salinan = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, salinan));
      }
      return res;
    }).catch(() => caches.match(e.request))
  );
});
