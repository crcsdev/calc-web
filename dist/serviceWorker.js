// public/serviceWorker.js

const CACHE_NAME = '2026.09.20.2';
const CACHE_FILES = [
  '/',
  '/index.html',
  '/manifest.json'
];

self.addEventListener('install', (event) => {
  self.skipWaiting(); // Force new service worker to activate immediately
  event.waitUntil(precache());
});

async function precache() {
  try {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CACHE_FILES);
  } catch (error) {
    console.log('Error during precache:', error);
  }
}

self.addEventListener('activate', (event) => {
  event.waitUntil(
    Promise.all([
      removeOldCaches(),
      self.clients.claim() // Take control of all open pages immediately
    ])
  );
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
    console.log('Error clearing old cache:', error);
  }
}

self.addEventListener('fetch', (event) => {
  // Ignore non-GET requests and external chrome extensions/analytics schemes
  if (event.request.method !== 'GET' || !event.request.url.startsWith('http')) {
    return;
  }

  event.respondWith(handleFetch(event.request));
});

async function handleFetch(request) {
  const cachedResponse = await caches.match(request);
  if (cachedResponse) return cachedResponse;

  try {
    const response = await fetch(request);
    // Don't cache opaque responses (error statuses or cross-origin requests)
    if (response && response.status === 200 && response.type === 'basic') {
      cacheIfPossible(request, response.clone());
    }
    return response;
  } catch (error) {
    // Return cached fallback if fetch fails (offline mode)
    return cachedResponse;
  }
}

async function cacheIfPossible(request, response) {
  try {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, response);
  } catch (error) {
    console.log('Error writing to cache:', error);
  }
}