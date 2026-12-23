/*
 * Service worker do PADRAO-OD: o app abre e funciona sem sinal depois da
 * primeira visita com internet. Os dados do formulário nunca saem do
 * aparelho; aqui só ficam em cache a página e os arquivos do app.
 */
const CACHE = "padrao-od-v6";
const ESSENCIAIS = ["/", "/favicon.svg", "/manifest.webmanifest"];

self.addEventListener("install", (ev) => {
  ev.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(ESSENCIAIS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (ev) => {
  ev.waitUntil(
    caches
      .keys()
      .then((chaves) =>
        Promise.all(chaves.filter((c) => c !== CACHE).map((c) => caches.delete(c)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (ev) => {
  const req = ev.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Navegação: rede primeiro (versão nova quando há sinal), cache como
  // reserva offline.
  if (req.mode === "navigate") {
    ev.respondWith(
      fetch(req)
        .then((resp) => {
          const copia = resp.clone();
          caches.open(CACHE).then((cache) => cache.put("/", copia));
          return resp;
        })
        .catch(() => caches.match("/"))
    );
    return;
  }

  // Arquivos do app (JS/CSS com hash, ícones): cache primeiro e atualiza
  // em segundo plano.
  ev.respondWith(
    caches.match(req).then((emCache) => {
      const rede = fetch(req)
        .then((resp) => {
          if (resp.ok) {
            const copia = resp.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copia));
          }
          return resp;
        })
        .catch(() => emCache);
      return emCache || rede;
    })
  );
});
