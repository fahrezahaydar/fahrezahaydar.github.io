import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const rawBase = process.env.BASE_PATH ?? '';
const basePath = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');
const siteUrl = (process.env.SITE_URL ?? 'https://portofolio.ejcrafts.web.id').replace(/\/+$/, '');

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  ...(basePath ? { basePath } : {}),
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
  cacheComponents: false,
};

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

export default withNextIntl(nextConfig);
