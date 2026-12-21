import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { INDEXED_PATHS } from '@/lib/routes';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

function localizedUrl(locale: string, path: string) {
  return `${SITE_URL}/${locale}${path === '/' ? '/' : `${path}/`}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return INDEXED_PATHS.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(locale, path),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : 0.7,
      alternates: {
        languages: {
          en: localizedUrl('en', path),
          id: localizedUrl('id', path),
          'x-default': localizedUrl(routing.defaultLocale, path),
        },
      },
    })),
  );
}
