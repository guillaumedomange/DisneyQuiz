// Remplace l'ancien service worker : il se retire, puis envoie les pages ouvertes vers la nouvelle adresse.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  await self.clients.claim();
  const pages = await self.clients.matchAll({ type: "window" });
  await self.registration.unregister();
  pages.forEach(p => p.navigate("https://guillaumedomange.github.io/MinuitPile/" + new URL(p.url).search).catch(() => {}));
})()));
