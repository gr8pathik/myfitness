// ============================================================
// FitTrack — Service Worker (Cache-First for App Shell)
// ============================================================

const CACHE_NAME = "fittrack-v3";
const APP_SHELL = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/data.js",
  "./js/store.js",
  "./js/timer.js",
  "./js/charts.js",
  "./js/ui.js",
  "./js/app.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png"
];

// Also cache CDN resources for offline use
const CDN_URLS = [
  "https://cdn.tailwindcss.com",
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
];

// Install — pre-cache app shell
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      // Cache app shell first (critical)
      return cache.addAll(APP_SHELL).then(() => {
        // Try to cache CDN (non-critical, may fail)
        return Promise.allSettled(
          CDN_URLS.map(url => cache.add(url).catch(() => {}))
        );
      });
    }).then(() => self.skipWaiting())
  );
});

// Activate — clean old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// Fetch — cache-first for same-origin and cached CDN, network-first for everything else
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  // Same-origin: cache-first
  if (url.origin === location.origin) {
    event.respondWith(
      caches.match(event.request).then(cached => {
        return cached || fetch(event.request).then(response => {
          // Cache new same-origin resources
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          }
          return response;
        });
      }).catch(() => {
        // Offline fallback — serve index.html for navigation requests
        if (event.request.mode === "navigate") {
          return caches.match("./index.html");
        }
      })
    );
    return;
  }

  // CDN resources (Tailwind, Google Fonts): cache-first
  if (url.href.startsWith("https://cdn.tailwindcss.com") ||
      url.href.startsWith("https://fonts.googleapis.com") ||
      url.href.startsWith("https://fonts.gstatic.com")) {
    event.respondWith(
      caches.match(event.request).then(cached => {
        return cached || fetch(event.request).then(response => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          }
          return response;
        });
      })
    );
    return;
  }

  // External URLs (video links, etc.) — network only, no caching
});
