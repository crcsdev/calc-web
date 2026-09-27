// IMPORTS
import * as mathOperations from './mathOperations.js';
import * as popupsLogic from './popupsLogic.js';

// WINDOW
window.setColors = setColors;
window.openPopup = popupsLogic.openPopup;

// SERVICE WORKER
async function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;

    try {
        const registration = await navigator.serviceWorker.register('serviceWorker.js');
        console.log('Service Worker registered:', registration);
    } catch (error) {
        console.error('Service Worker registration failed:', error);
        return;
    }

    const readyRegistration = await navigator.serviceWorker.ready;
    if (!readyRegistration.active) return;

    // Ask the active service worker for its cache version and show it on screen, if present.
    const channel = new MessageChannel();
    channel.port1.onmessage = (event) => {
        const version = event.data.version;
        const element = document.getElementById('versionDisplay');
        if (element) element.innerText = version;
    };
    readyRegistration.active.postMessage({ type: 'GET_VERSION' }, [channel.port2]);
}

registerServiceWorker();

// SCHEME OF COLORS
function setColors(colorScheme) {
    document.documentElement.setAttribute("data-theme", colorScheme);
    const rootStyle = getComputedStyle(document.documentElement);
    const actualBgColor = rootStyle.getPropertyValue('--bg');
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor && actualBgColor) {
        metaThemeColor.setAttribute('content', actualBgColor);
    }
    localStorage.setItem('colorScheme', colorScheme);
}