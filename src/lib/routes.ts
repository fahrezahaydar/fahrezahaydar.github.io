export const PROJECT_SLUGS = ['health-pal', 'weatherly', 'nutritionist-website'] as const;

export type ProjectSlug = (typeof PROJECT_SLUGS)[number];

/** Localised page paths (without locale prefix). Testimonials is intentionally excluded (noindex at launch). */
export const INDEXED_PATHS = [
  '/',
  '/about',
  '/projects',
  '/projects/health-pal',
  '/projects/weatherly',
  '/projects/nutritionist-website',
  '/experience',
  '/resume',
  '/contact',
] as const;

export const ALL_PATHS = [...INDEXED_PATHS, '/testimonials'] as const;
