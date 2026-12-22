import { assetPath } from '@/lib/assets';
import { LOCALE_STORAGE_KEY } from '@/lib/site';

/**
 * Static `/` redirect (no middleware in static export): stored preference
 * (`fha-lang`, written only when the visitor clicks the language switcher) →
 * browser language (`id*` → /id) → /en. Noindex; <noscript> falls back to /en.
 */
const redirectScript = `(function(){var b='${''}';try{b=${JSON.stringify(process.env.NEXT_PUBLIC_BASE_PATH ?? '')};}catch(e){}var l='en';try{var s=localStorage.getItem('${LOCALE_STORAGE_KEY}');if(s==='en'||s==='id'){l=s;}else{var n=((navigator.languages&&navigator.languages[0])||navigator.language||'en').toLowerCase();if(n.indexOf('id')===0){l='id';}}}catch(e){}location.replace(b+'/'+l+'/');})();`;

export default function RootRedirectPage() {
  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '');
  const fallbackHref = `${basePath}/en/`;

  return (
    <html lang="en">
      <head>
        <meta name="robots" content="noindex" />
        <meta httpEquiv="refresh" content={`0; url=${fallbackHref}`} />
        <title>Fahreza Haidar Avif</title>
        <link rel="icon" href={assetPath('/favicon.svg')} type="image/svg+xml" />
        <link rel="icon" href={assetPath('/favicon.ico')} sizes="32x32" />
        <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      </head>
      <body>
        <p>
          Redirecting… <a href={fallbackHref}>Continue to English</a>
        </p>
      </body>
    </html>
  );
}
