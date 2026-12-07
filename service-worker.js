const CACHE_NAME = "toutdoux-cache-2026-12-07-v55-confirmation-interne";
const ASSETS = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./apple-touch-icon-180.png", "./favicon-64.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n)))
    ).then(() => self.clients.claim())
  );
});

// Réseau d'abord, mais si le réseau met plus de 2,5 s à répondre on sert la copie en cache
// (évite la page blanche quand le téléphone est mal connecté au réveil de l'appli).
// Réseau d'abord, mais si le réseau met plus de 2,5 s à répondre on sert la copie en cache
// (évite la page blanche quand le téléphone est mal connecté au réveil de l'appli).
// Réseau d'abord, mais si le réseau met plus de 2,5 s à répondre on sert la copie en cache
// (évite la page blanche quand le téléphone est mal connecté au réveil de l'appli).
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || !req.url.startsWith("http")) return;
  event.respondWith((async () => {
    const cached = await caches.match(req);
    const net = fetch(req).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => null);
    if (!cached) return (await net) || Response.error();
    const first = await Promise.race([net, new Promise((r) => setTimeout(() => r(null), 2500))]);
    return first || cached;
  })());
});
