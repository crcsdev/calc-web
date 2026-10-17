import type { PropsWithChildren } from "react";

const SITE_URL = "https://calc.lat/";
const TITLE = "CALC | Minimalist Calculator";
const DESCRIPTION = "CALC is a free calculator. Simple, fast and easy to use.";
const GA_ID = "G-E23KVH0J3N";

// Inline script must go through dangerouslySetInnerHTML in JSX.
const GTAG_SCRIPT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');
`;

// Root HTML for web only. Runs at build time, so no browser APIs here.
export default function Root({ children }: PropsWithChildren) {
    return (
        <html lang="en">
            <head>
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
                <meta property="og:image" content={`${SITE_URL}icon-512.png`} />

                {/* Twitter */}
                <meta name="twitter:card" content="summary" />
                <meta name="twitter:url" content={SITE_URL} />
                <meta name="twitter:title" content={TITLE} />
                <meta name="twitter:description" content={DESCRIPTION} />
                <meta name="twitter:image" content={`${SITE_URL}icon-512.png`} />

                <title>{TITLE}</title>
            </head>
            <body>{children}</body>
        </html>
    );
}