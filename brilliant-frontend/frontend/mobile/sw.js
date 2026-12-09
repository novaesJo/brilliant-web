/* Service Worker básico para cache do App Shell (PWA Brilliant Mobile) */
const CACHE_NAME = 'brilliant-mobile-v2';
const APP_SHELL = [
    './',
    './index.html',
    './css/tokens.min.css',
    './css/mobile.min.css',
    './js/mock-data.js',
    './js/api-bridge.js',
    './js/app.min.js',
    './assets/favicon.webp',
    './assets/logo-white.webp',
    './assets/logo-dark-blue.webp'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
        )
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;
    const url = new URL(event.request.url);
    if (url.origin !== self.location.origin) return;

    event.respondWith(
        caches.match(event.request).then((cached) => {
            const networkFetch = fetch(event.request)
                .then((res) => {
                    if (res && res.status === 200) {
                        const copy = res.clone();
                        caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
                    }
                    return res;
                })
                .catch(() => cached);
            return cached || networkFetch;
        })
    );
});
