const CACHE_NAME = '2026.08.27.1';
const CACHE_FILES = [
    './index.html',
    './assets/cascadingStyleSheets.css',
    './assets/javaScript.js',
    './.well-known/assetlinks.js'
];

self.addEventListener('install', (event) => {
    event.waitUntil(precache());
});

async function precache() {
    try {
        const cache = await caches.open(CACHE_NAME);
        await cache.addAll(CACHE_FILES);
    } catch (error) {
        console.log('Error on cache:', error);
    }
}

self.addEventListener('activate', (event) => {
    event.waitUntil(removeOldCaches());
});

async function removeOldCaches() {
    try {
        const cacheKeys = await caches.keys();
        await Promise.all(
            cacheKeys
                .filter((key) => key !== CACHE_NAME)
                .map((key) => caches.delete(key))
        );
    } catch (error) {
        console.log('Error on cache:', error);
    }
}

self.addEventListener('fetch', (event) => {
    event.respondWith(handleFetch(event.request));
});

async function handleFetch(request) {
    const cachedResponse = await caches.match(request);
    if (cachedResponse) return cachedResponse;

    const response = await fetch(request);
    cacheIfPossible(request, response.clone()); // fire-and-forget: don't delay the response
    return response;
}

async function cacheIfPossible(request, response) {
    // The Cache API only accepts GET requests -- caching anything else throws.
    if (request.method !== 'GET') return;

    try {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response);
    } catch (error) {
        console.log('Error on cache:', error);
    }
}

self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'GET_VERSION') {
        event.ports[0].postMessage({ version: CACHE_NAME });
    }
});