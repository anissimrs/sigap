/* Service worker sederhana: menyimpan halaman pintasan & ikon agar ikon SIGAP bisa dipasang sebagai aplikasi.
 * Data SIGAP tidak disimpan di sini; semua data tetap di Google Sheets. */
var CACHE = 'sigap-shortcut-v1';
var FILES = ['./', 'index.html', 'manifest.webmanifest', 'sigap-32.png', 'sigap-180.png', 'sigap-192.png', 'sigap-512.png',
  'sigap-maskable-192.png', 'sigap-maskable-512.png', 'favicon.ico'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

// Ambil versi terbaru dari internet; bila gagal (offline), pakai salinan tersimpan.
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) {
    var salin = r.clone();
    caches.open(CACHE).then(function (c) { c.put(e.request, salin); });
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
