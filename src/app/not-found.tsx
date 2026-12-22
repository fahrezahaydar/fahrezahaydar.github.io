import type { Metadata } from 'next';
import Link from 'next/link';
import { assetPath } from '@/lib/assets';
import { inter, spaceGrotesk } from '@/lib/fonts';

export const metadata: Metadata = {
  title: '404 — Fahreza Haidar Avif',
  robots: { index: false, follow: false },
};

/**
 * Global 404 document, exported as `out/404.html` (served by GitHub Pages for
 * unknown paths). Kept self-contained and token-driven (M1 stub; polished in M3).
 */
export default function NotFound() {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link rel="icon" href={assetPath('/favicon.svg')} type="image/svg+xml" />
        <link rel="icon" href={assetPath('/favicon.ico')} sizes="32x32" />
        <meta name="theme-color" content="#080D19" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#F8FAFC" media="(prefers-color-scheme: light)" />
      </head>
      <body>
        <main className="mx-auto flex min-h-dvh w-full max-w-measure flex-col justify-center gap-4 px-5 py-12">
          <p className="text-label-caps text-accent-text uppercase">404</p>
          <h1 className="font-display text-mobile-display text-text-primary md:text-display-lg">
            Page not found
          </h1>
          <p className="text-lead text-text-secondary">
            The page you are looking for does not exist or has moved.
          </p>
          <p className="flex flex-wrap gap-4 pt-2 text-body-strong">
            <Link className="text-accent-text underline underline-offset-4" href="/en/">
              English homepage
            </Link>
            <Link className="text-accent-text underline underline-offset-4" href="/id/">
              Beranda Bahasa Indonesia
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
