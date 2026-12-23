/* LEXIQUE PWA service worker.
   Cache only the static app shell and same-origin static assets.
   Never intercept or cache Supabase/auth/API requests or user records. */
const CACHE_NAME = "lexique-pwa-shell-v4";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/pwa-icon.svg",
  "./css/style.css",
  "./css/theme.css",
  "./css/mobile-app-shell.css",
  "./js/mobile-app-shell.js"
];
const STATIC_FILE = /\.(?:css|js|mjs|svg|png|webp|jpg|jpeg|woff2?)$/i;

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith("lexique-pwa-") && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (/\/(?:rest\/v1|auth\/v1|functions\/v1|storage\/v1)\//i.test(url.pathname)) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok && response.type === "basic") {
          const cache = await caches.open(CACHE_NAME);
          cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        const cached = await caches.match(request);
        if (cached) return cached;
        const home = await caches.match("./index.html");
        if (home) return home;
        return new Response("LEXIQUE 当前离线。请连接网络后重试。", {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
      }
    })());
    return;
  }

  if (STATIC_FILE.test(url.pathname)) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) {
        fetch(request).then(response => {
          if (response && response.ok && response.type === "basic") {
            caches.open(CACHE_NAME).then(cache => cache.put(request, response));
          }
        }).catch(() => {});
        return cached;
      }
      try {
        const response = await fetch(request);
        if (response && response.ok && response.type === "basic") {
          const cache = await caches.open(CACHE_NAME);
          cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        return new Response("", { status: 504, statusText: "Offline" });
      }
    })());
  }
});