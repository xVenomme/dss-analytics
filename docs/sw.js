/* Uso senza rete: prima la rete (così il sito è sempre aggiornato), poi la copia salvata. */
const CACHE = "dssa-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || !r.url.startsWith("http")) return;
  e.respondWith(
    fetch(r).then((res) => {
      if (res.ok || res.type === "opaque") { const c = res.clone(); e.waitUntil(caches.open(CACHE).then((k) => k.put(r, c))); }
      return res;
    }).catch(() => caches.match(r, { ignoreSearch: true }).then((m) => m || Response.error()))
  );
});
