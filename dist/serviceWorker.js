// Bump on every deploy: it is the only thing that refreshes cached pages.
const CACHE_NAME = "2026.10.20.4";
const CACHE_FILES = ["./"];

const log = (error) => console.log("Error on cache:", error);

self.addEventListener("install", (event) => {
    event.waitUntil(precache());
});

self.addEventListener("activate", (event) => {
    event.waitUntil(removeOldCaches());
});

self.addEventListener("fetch", (event) => {
    // The Cache API only accepts GET requests: ignore everything else.
    if (event.request.method !== "GET") return;
    event.respondWith(handleFetch(event.request));
});

self.addEventListener("message", (event) => {
    if (event.data?.type === "GET_VERSION") {
        event.ports[0].postMessage({ version: CACHE_NAME });
    }
});

async function precache() {
    try {
        const cache = await caches.open(CACHE_NAME);
        await cache.addAll(CACHE_FILES);
    } catch (error) {
        log(error);
    }
}

async function removeOldCaches() {
    try {
        const keys = await caches.keys();
        await Promise.all(
            keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
        );
    } catch (error) {
        log(error);
    }
}

async function handleFetch(request) {
    const cached = await caches.match(request);
    if (cached) return cached;

    const response = await fetch(request);
    // Fire-and-forget: don't delay the response.
    cacheIfPossible(request, response.clone());
    return response;
}

async function cacheIfPossible(request, response) {
    // Skip errors (404, 500). Opaque responses (cross-origin) have status 0.
    if (!response.ok && response.type !== "opaque") return;

    try {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response);
    } catch (error) {
        log(error);
    }
}