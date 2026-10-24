import { ScrollViewStyleReset } from "expo-router/html";
import type { PropsWithChildren } from "react";

const SITE_URL = "https://calc.lat/";
const TITLE = "CALC | Minimalist Calculator";
const DESCRIPTION = "CALC is a free calculator. Simple, fast and easy to use.";
const GA_ID = "G-E23KVH0J3N";
const ICON = `${SITE_URL}icon-512.png`;

// Inline script must go through dangerouslySetInnerHTML in JSX.
const GTAG_SCRIPT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');
`;

// Root HTML for web only. Runs at build time, so no browser APIs here.
export default function Root({ children }: PropsWithChildren) {
    // Keep these colors in sync with THEMES in colorScripts.tsx (bg values only).
    // To add a theme, add its key and bg here too.
    const THEME_BG = {
        black: "#000000",
        white: "#FFFFFF",
        blue: "#6667AB",
        green: "#90EE90",
        pink: "#FFB6C1",
        purple: "#CBC3E3",
        yellow: "#F5DF4D",
        red: "#BB2649",
    };

    // Runs before first paint. AsyncStorage on web uses localStorage with the same key.
    const THEME_SCRIPT = `
try {
  var bgs = ${JSON.stringify(THEME_BG)};
  var bg = bgs[localStorage.getItem('colorScheme')] || bgs.black;
  document.documentElement.style.backgroundColor = bg;
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', bg);
} catch (e) {}
`;
    return (
        <html lang="en">
            <head>
                <meta charSet="UTF-8" />
                {/* Fixes the iOS zoom problem */}
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"
                />
                <meta name="theme-color" content="#000000" />
                <meta name="apple-mobile-web-app-capable" content="yes" />
                <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

                {/* Google tag (gtag.js) */}
                <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
                <script dangerouslySetInnerHTML={{ __html: GTAG_SCRIPT }} />
                <meta
                    name="google-site-verification"
                    content="JHIhSJXzTWjiLvKi39hmhzdmLGLjc_2NpUtVe3mS7yc"
                />

                <link rel="apple-touch-icon" href="/icon-512.png" />
                <link rel="icon" type="image/png" sizes="512x512" href="/icon-512.png" />
                <link rel="manifest" href="/manifest.json" />
                <link rel="canonical" href={SITE_URL} />

                <meta name="description" content={DESCRIPTION} />
                <meta name="robots" content="index, follow" />

                {/* Open Graph */}
                <meta property="og:type" content="website" />
                <meta property="og:url" content={SITE_URL} />
                <meta property="og:title" content={TITLE} />
                <meta property="og:description" content={DESCRIPTION} />
                <meta property="og:image" content={ICON} />

                {/* Twitter */}
                <meta name="twitter:card" content="summary" />
                <meta name="twitter:url" content={SITE_URL} />
                <meta name="twitter:title" content={TITLE} />
                <meta name="twitter:description" content={DESCRIPTION} />
                <meta name="twitter:image" content={ICON} />

                <title>{TITLE}</title>

                <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />

                {/* Required: gives html, body and #root full height */}
                <ScrollViewStyleReset />
            </head>
            <body>{children}</body>
        </html>
    );
}