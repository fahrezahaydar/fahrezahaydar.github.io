import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from './routing';

/**
 * M1 spike finding: `next/root-params` only generates getters when the dynamic
 * `[locale]` segment IS the root layout. Static export needs a top-level
 * `app/layout.tsx` pass-through for the `/` redirect page, so the supported
 * pattern here is `setRequestLocale` (called in `[locale]/layout.tsx` + pages).
 */
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
    timeZone: 'Asia/Jakarta',
  };
});
