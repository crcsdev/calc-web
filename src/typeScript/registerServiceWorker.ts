import { Platform } from "react-native";

// Registers the service worker on web only.
export const registerServiceWorker = () => {
    if (Platform.OS !== "web" || typeof navigator === "undefined") return;
    if (!("serviceWorker" in navigator)) return;

    navigator.serviceWorker.register("/sw.js").catch(console.error);
};