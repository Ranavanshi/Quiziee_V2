/* Shows pictures saved by the "Save pictures for offline use" button when there is no internet.
   Other requests go to the network as usual. */
var CK = "neet-v2";
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.open(CK).then(function (c) { return c.match(e.request); })
    .then(function (r) { return r || fetch(e.request); })
  );
});
