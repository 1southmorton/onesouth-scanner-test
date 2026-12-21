/* Lets the pass open with no signal. Pages: network first, then the saved copy.
   It never stores API answers; the pass data is kept in localStorage by pass.html. */
var CACHE = 'os-pass-v8';
var FILES = ['pass.html', 'index.html', 'register.html', 'waiver.html', 'schedule.html', 'book.html', 'assets/app.css', 'assets/app.js', 'assets/logo-320.png',
  'assets/icon-192.png', 'assets/apple-touch-icon.png', 'vendor/qrcode-generator.js', 'manifest.webmanifest'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;   // API calls go straight to Google
  e.respondWith(fetch(e.request).then(function (res) {
    if (res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(e.request, { ignoreSearch: true });
  }));
});
