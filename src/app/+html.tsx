import { ScrollViewStyleReset, useServerDocumentContext } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

// This file is web-only and used to configure the root HTML for every
// web page during static rendering.
// The contents of this function only run in Node.js environments and
// do not have access to the DOM or browser APIs.
export default function Root({ children }: PropsWithChildren) {
    const { headNodes, bodyNodes, htmlAttributes, bodyAttributes } = useServerDocumentContext();

    return (
        <html lang="en" {...htmlAttributes}>
            <head>
                <meta charSet="utf-8" />
                <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
                <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />

                {/* Link the PWA manifest file. */}
                <link rel="manifest" href="/manifest.json" />

                {/* Bootstrap the service worker. */}
                <script dangerouslySetInnerHTML={{ __html: sw }} />

                <meta name="description" content="Minimalist calculator." />
                <meta name="keywords" content="calculator, PWA" />
                <meta name="author" content="crcs.dev" />
                <meta name="robots" content="index, follow" />
                <link rel="canonical" href="https://calc.lat/" />

                <link rel="apple-touch-icon" href="/apple-icon.png" />

                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="CALC" />
                <meta property="og:title" content="CALC" />
                <meta property="og:description" content="Minimalist calculator." />
                <meta property="og:url" content="https://calc.lat/" />
                <meta property="og:image" content="https://calc.lat/og-image.png" />
                <meta property="og:locale" content="en-US" />

                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="CALC" />
                <meta name="twitter:description" content="Minimalist calculator." />
                <meta name="twitter:image" content="https://calc.lat/og-image.png" />

                {/*
                    Disable body scrolling on web. This makes ScrollView components work closer to how they do on native.
                    However, body scrolling is often nice to have for mobile web. If you want to enable it, remove this line.
                */}
                <ScrollViewStyleReset />

                {/* Add any additional <head> elements that you want globally available on web... */}
                {headNodes}
            </head>
            <body {...bodyAttributes}>
                {children}
                {bodyNodes}
            </body>
        </html>
    );
}

const sw = `
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(registration => {
            console.log('Service Worker registered with scope:', registration.scope);
        }).catch(error => {
            console.error('Service Worker registration failed:', error);
        });
    });
}
`;
