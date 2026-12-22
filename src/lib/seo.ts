import type { Metadata } from 'next';
import type { MetaEntry } from '@/content/schema';
import type { Locale } from '@/i18n/routing';
import { assetPath } from './assets';
import { SITE_NAME, SITE_URL } from './site';

/** Localised pathname with the always-present locale prefix and trailing slash. */
export function localizedPath(locale: Locale, path: string): string {
  const suffix = path === '/' ? '/' : `${path.startsWith('/') ? path : `/${path}`}/`;
  return `/${locale}${suffix}`;
}

const OG_IMAGE_SLUGS: Record<string, 'default' | 'health-pal' | 'weatherly' | 'nutritionist'> = {
  '/': 'default',
  '/projects/health-pal': 'health-pal',
  '/projects/weatherly': 'weatherly',
  '/projects/nutritionist-website': 'nutritionist',
};

/** Public path (with BASE_PATH) of the 1200×630 OG image for a logical page path + locale. */
export function ogImagePath(path: string, locale: Locale): string {
  const slug = OG_IMAGE_SLUGS[path] ?? 'default';
  return assetPath(`/images/og/og-${slug}-${locale}.png`);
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
 * (`en`, `id`, `x-default` → EN), Open Graph (incl. 1200×630 image) and Twitter cards.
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
  const ogImage = `${SITE_URL}${ogImagePath(path, locale)}`;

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
      images: [{ url: ogImage, width: 1200, height: 630, alt: meta.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: [ogImage],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
