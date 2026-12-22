const CACHE_NAME = "hsmm-v11";
const ASSETS = [
  "./",
  "./index.html",
  "./suallar.html",
  "./viktorina.html",
  "./movzular.html",
  "./suretler.html",
  "./xerite.html",
  "./data-it.js",
  "./data-tunel.js",
  "./data-tiq.js",
  "./data-manevr.js",
  "./data-istifade.js",
  "./data-hspn.js",
  "./data-abmn.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(c => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      if (res && res.ok && new URL(e.request.url).origin === location.origin) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(e.request, copy));
      }
      return res;
    }))
  );
});
