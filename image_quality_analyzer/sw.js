const CACHE_PREFIX = "image-quality-analyzer-";
const CACHE_NAME = `${CACHE_PREFIX}v5`;

const CORE_ASSETS = [
    "./",
    "./index.html",
    "./style/styles.css",
    "./script/app.js",
    "./script/analyzer-worker.js",
    "./script/registerSW.js",
    "./manifest.webmanifest",
    "./logo.svg",
    "./logo-maskable.svg",
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches
            .open(CACHE_NAME)
            .then((cache) => cache.addAll(CORE_ASSETS))
            .then(() => self.skipWaiting()),
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(
                    keys
                        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
                        .map((key) => caches.delete(key)),
                ),
            )
            .then(() => self.clients.claim()),
    );
});

/**
 * Stale-While-Revalidate：有快取先回傳，同時在背景更新快取；網路失敗時靜默略過。
 * @param {Request} request
 * @returns {Promise<Response>}
 */
async function staleWhileRevalidate(request) {
    const cache = await caches.open(CACHE_NAME);
    const cachedResponse = await cache.match(request);

    const networkFetch = fetch(request)
        .then((networkResponse) => {
            if (networkResponse && networkResponse.ok) {
                cache.put(request, networkResponse.clone());
            }
            return networkResponse;
        })
        .catch(() => null);

    if (cachedResponse) {
        return cachedResponse;
    }

    const networkResponse = await networkFetch;
    return networkResponse || Response.error();
}

self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET") {
        return;
    }

    const url = new URL(event.request.url);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
        return;
    }

    if (event.request.mode === "navigate") {
        event.respondWith(
            fetch(event.request)
                .then(async (networkResponse) => {
                    if (networkResponse && networkResponse.ok) {
                        const cache = await caches.open(CACHE_NAME);
                        await cache.put("./index.html", networkResponse.clone());
                    }
                    return networkResponse;
                })
                .catch(async () => {
                    const cachedPage = await caches.match("./index.html");
                    return cachedPage || Response.error();
                }),
        );
        return;
    }

    const isSameOriginInScope = url.origin === self.location.origin && url.href.startsWith(self.registration.scope);
    const isGoogleFonts = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";

    if (isSameOriginInScope || isGoogleFonts) {
        event.respondWith(staleWhileRevalidate(event.request));
    }
});
