import type { Metadata } from 'next';
import type { MetaEntry } from '@/content/schema';
import type { Locale } from '@/i18n/routing';
import { SITE_NAME, SITE_URL } from './site';

/** Localised pathname with the always-present locale prefix and trailing slash. */
export function localizedPath(locale: Locale, path: string): string {
  const suffix = path === '/' ? '/' : `${path.startsWith('/') ? path : `/${path}`}/`;
  return `/${locale}${suffix}`;
}

type PageMetadataInput = {
  locale: Locale;
  /** Logical path without locale prefix, e.g. `/about` or `/projects/health-pal`. */
  path: string;
  meta: MetaEntry;
  noindex?: boolean;
};

/**
 * Per-page metadata helper: absolute title, description, canonical, hreflang
 * (`en`, `id`, `x-default` → EN), Open Graph and Twitter cards.
 * OG images are attached in M5 when the 8 generated images exist.
 */
export function buildPageMetadata({
  locale,
  path,
  meta,
  noindex = false,
}: PageMetadataInput): Metadata {
  const canonical = `${SITE_URL}${localizedPath(locale, path)}`;
  const enUrl = `${SITE_URL}${localizedPath('en', path)}`;
  const idUrl = `${SITE_URL}${localizedPath('id', path)}`;
  const ogLocale = locale === 'en' ? 'en_US' : 'id_ID';
  const alternateLocale = locale === 'en' ? 'id_ID' : 'en_US';

  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: {
      canonical,
      languages: {
        en: enUrl,
        id: idUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      type: 'website',
      url: canonical,
      siteName: SITE_NAME,
      title: meta.title,
      description: meta.description,
      locale: ogLocale,
      alternateLocale: [alternateLocale],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
