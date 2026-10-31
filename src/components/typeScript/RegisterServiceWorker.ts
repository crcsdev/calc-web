import { Platform } from "react-native";

// MAINTENANCE: the file must exist at public/serviceWorker.js,
// because Expo serves everything in public/ from the site root.
const SERVICE_WORKER_URL = "/serviceWorker.js";

// Web only. Production registers the worker; development removes any leftover one.
export const registerServiceWorker = async () => {
    if (Platform.OS !== "web" || typeof navigator === "undefined") return;
    if (!("serviceWorker" in navigator)) return;

    try {
        if (process.env.NODE_ENV === "production") {
            await navigator.serviceWorker.register(SERVICE_WORKER_URL);
            return;
        }

        // Development: a worker left from an old build serves stale HTML,
        // so unregister every one and clear its caches.
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((registration) => registration.unregister()));

        if ("caches" in window) {
            const cacheNames = await caches.keys();
            await Promise.all(cacheNames.map((name) => caches.delete(name)));
        }
    } catch (error) {
        console.error("Service worker setup failed:", error);
    }
};