/* DMAM English — service worker : fonctionnement hors-ligne */
const CACHE = "dmam-english-v1";
const FILES = [
  "./", "index.html", "manifest.webmanifest", "css/style.css",
  "js/data/level1.js", "js/data/level2.js", "js/data/level3.js", "js/data/domains.js", "js/data/core.js",
  "js/store.js", "js/speech.js", "js/exercises.js", "js/components.js", "js/views-main.js", "js/views-more.js", "js/app.js",
  "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png"
];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
/* réseau d'abord (pour recevoir les mises à jour), cache en secours */
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
});
