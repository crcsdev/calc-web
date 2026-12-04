/* ======================================================================================
2026-11-27 - Essa versão do Service Worker foi tirada do MDN:
https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers
====================================================================================== */

/* ========================================
const registerServiceWorker = async () => {
    if ("serviceWorker" in navigator) {
        try {
            const registration = await navigator.serviceWorker.register("/sw.js", {
                scope: "/",
            });
            if (registration.installing) {
                console.log("Service worker installing");
            } else if (registration.waiting) {
                console.log("Service worker installled");
            } else if (registration.active) {
                console.log("Service worker active");
            }
        } catch (error) {
            console.log(`Registration failed with ${error}`);
        }
    }
}

registerServiceWorker();
======================================== */

const cacheVersion = "2026.12.04.1"; // Isso é meu KKKJ

const addResourcesToCache = async (resources) => {
    const cache = await caches.open(cacheVersion);

    // === Para mostrar arquivos cacheados
    resources.forEach((resource) => {
        console.log(`Caching ${resource}`);
    });
    // ===================================

    await cache.addAll(resources);
};

const putInCache = async (request, response) => {
    const cache = await caches.open(cacheVersion);

    // === Para mostrar arquivos cacheados
    const url = typeof request === "string" ? request : request.url;
    console.log(`Caching ${url}`);
    // ===================================

    await cache.put(request, response);
}

const cacheFirst = async ({
    request,
    preloadResponsePromise,
    fallbackUrl,
    event,
}) => {
    const responseFromCache = await caches.match(request);
    if (responseFromCache) {
        event.waitUntil(preloadResponsePromise.catch(() => undefined));
        return responseFromCache;
    }
    const preloadResponse = await preloadResponsePromise;
    if (preloadResponse) {
        console.info("using preload response", preloadResponse);
        event.waitUntil(putInCache(request, preloadResponse.clone()));
        return preloadResponse;
    }
    try {
        const responseFromNetwork = await fetch(request);
        event.waitUntil(putInCache(request, responseFromNetwork.clone()));
        return responseFromNetwork;
    } catch (error) {
        const fallbackResponse = await caches.match(fallbackUrl);
        if (fallbackResponse) {
            return fallbackResponse;
        }
        return new Response("Network error happened", {
            status: 408,
            headers: { "Content-Type": "text/plain" },
        });
    }
};

const enableNavigationPreload = async () => {
    if (self.registration.navigationPreload) {
        await self.registration.navigationPreload.enable();
    }
}

const deleteCache = async (key) => {
    await caches.delete(key);
};

const deleteOldCaches = async () => {
    const cacheKeepList = [cacheVersion];
    const keyList = await caches.keys();
    const cachesToDelete = keyList.filter((key) => !cacheKeepList.includes(key));
    await Promise.all(cachesToDelete.map(deleteCache));
};

self.addEventListener("install", (event) => {
    event.waitUntil(
        addResourcesToCache([
            "./",
            "./index.html",
            "./src/images/myLittleVader.jpg",
        ]),
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(Promise.all([deleteOldCaches(), enableNavigationPreload()]));
});

self.addEventListener("fetch", (event) => {
    event.respondWith(
        cacheFirst({
            request: event.request,
            preloadResponsePromise: event.preloadResponse,
            fallbackUrl: "./src/images/myLittleVader.jpg",
            event
        }),
    );
});
