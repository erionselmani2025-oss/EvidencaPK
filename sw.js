const CACHE_NAME = "evidenca-2026-v2";
const ASSETS = [
"./",
"./index.html",
"./manifest.json",
"./sw.js",
"./icons/icon-192.png",
"./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
event.waitUntil(
caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
);
self.skipWaiting();
});

self.addEventListener("activate", (event) => {
event.waitUntil(
caches.keys().then(keys =>
Promise.all(keys.map(k => (k !== CACHE_NAME ? caches.delete(k) : null)))
)
);
self.clients.claim();
});

self.addEventListener("fetch", (event) => {
event.respondWith(
caches.match(event.request).then(cached => {
return cached || fetch(event.request).then(resp => {
// optional: cache new gets
const copy = resp.clone();
caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
return resp;
}).catch(() => cached);
})
);
})