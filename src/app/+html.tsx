// app/+html.tsx
import { ScrollViewStyleReset, useServerDocumentContext } from 'expo-router/html';

export default function Root({ children }: { children: React.ReactNode }) {
  const { bodyAttributes, bodyNodes, htmlAttributes, headNodes } = useServerDocumentContext();

  return (
    <html lang="en" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover" />

        <ScrollViewStyleReset />

        {headNodes}

        {/* Google Tag Manager */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-E23KVH0J3N" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-E23KVH0J3N');
            `,
          }}
        />

        {/* Register Service Worker */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/serviceWorker.js')
                    .then(function(reg) { console.log('ServiceWorker registered:', reg.scope); })
                    .catch(function(err) { console.log('ServiceWorker registration failed:', err); });
                });
              }
            `,
          }}
        />

        <meta name="google-site-verification" content="JHIhSJXzTWjiLvKi39hmhzdmLGLjc_2NpUtVe3mS7yc" />
        <meta name="description" content="CALC is a free calculator. Simple, fast and easy to use." />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://calc.lat/" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://calc.lat/" />
        <meta property="og:title" content="CALC | Minimalist Calculator" />
        <meta property="og:description" content="CALC is a free calculator. Simple, fast and easy to use." />
        <meta property="og:image" content="https://calc.lat/images/512x512(2).png" />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:url" content="https://calc.lat/" />
        <meta name="twitter:title" content="CALC | Minimalist Calculator" />
        <meta name="twitter:description" content="CALC is a free calculator. Simple, fast and easy to use." />
        <meta name="twitter:image" content="https://calc.lat/images/512x512(2).png" />

        {/* Fix iOS Safari orientation layout shifts */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              html, body, #root {
                height: 100%;
                height: 100dvh; /* Dynamic Viewport Height */
                width: 100%;
                overflow: hidden;
                margin: 0;
                padding: 0;
                -webkit-text-size-adjust: 100%; /* Prevents text scaling layout reflows */
              }
            `,
          }}
        />

        <link rel="manifest" href="/manifest.json" />
        <title>CALC | Minimalist Calculator</title>
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}