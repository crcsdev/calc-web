import { Platform } from "react-native";

// Registers the service worker on web, in production builds only.
export const registerServiceWorker = () => {
    if (Platform.OS !== "web" || typeof navigator === "undefined") return;
    if (!("serviceWorker" in navigator)) return;
    // The dev server has no real build, so caching there causes stale pages.
    if (process.env.NODE_ENV !== "production") return;

    navigator.serviceWorker.register("/serviceWorker.js").catch(console.error);
};