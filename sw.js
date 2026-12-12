// Life Dashboard online: Offline-Hülle (nur statische Dateien, nie Daten). Bau 6c6c4573ad
var CACHE = "ld-online-6c6c4573ad";
var DATEIEN = ["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/apple-touch-icon.png"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(DATEIEN.map(function (d) {
      return fetch(new Request(d, { cache: "reload" })).then(function (r) { if (r && r.ok) return c.put(d, r); });
    }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (n) {
    return Promise.all(n.filter(function (x) { return /^ld-online-/.test(x) && x !== CACHE; }).map(function (x) { return caches.delete(x); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf("/daten/") !== -1) return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).catch(function () { return caches.open(CACHE).then(function (c) { return c.match("index.html"); }); }));
    return;
  }
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(req).then(function (t) {
      return t || fetch(req).then(function (r) { if (r && r.ok) c.put(req, r.clone()); return r; });
    });
  }));
});
