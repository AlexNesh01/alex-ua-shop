/* ALEX.UA digital — офлайн-кеш.
   Версия v5 — network-first: всегда берём свежие файлы из сети,
   кеш используется только для офлайн-режима. */
var CACHE = 'alex-ua-v5';

self.addEventListener('install', function (e) {
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { if (k !== CACHE) return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function isContent(url) {
  return /\/content\//.test(url);
}

/* Network-first strategy: сначала сеть, потом кеш.
   Это гарантирует, что посетители всегда видят свежую версию сайта. */
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;

  e.respondWith(
    fetch(e.request).then(function (res) {
      if (res.ok && new URL(e.request.url).origin === location.origin) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
        return hit || caches.match('index.html');
      });
    })
  );
});
