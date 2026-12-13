/* Service worker JORCAF
   Sincronização: HTML e products.json vão SEMPRE à rede primeiro.
   Só usam a cópia guardada se não houver internet. */
const V = "jorcaf-v1";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return; // GitHub API, WhatsApp, fontes: não mexer
  if (u.pathname.endsWith("/admin.html")) return;                 // administração nunca fica em cache

  const isFoto = /\/img\/.+\.(jpe?g|png|webp)$/i.test(u.pathname);
  if (isFoto) {
    // fotos: cache primeiro, atualiza em segundo plano
    e.respondWith(
      caches.open(V).then(async c => {
        const hit = await c.match(r);
        const net = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; }).catch(() => hit);
        return hit || net;
      })
    );
    return;
  }
  // HTML, products.json, manifest...: rede primeiro, cache só offline
  e.respondWith(
    fetch(r, { cache: "no-store" })
      .then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })
      .catch(() => caches.match(r).then(h => h || caches.match("./index.html")))
  );
});
