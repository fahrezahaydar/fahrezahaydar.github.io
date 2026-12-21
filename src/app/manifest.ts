import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Fahreza Haidar Avif — Software Engineer',
    short_name: 'Fahreza',
    description:
      'Personal portfolio of Fahreza Haidar Avif — Junior Software Engineer focused on mobile and web applications.',
    start_url: '/en/',
    display: 'standalone',
    background_color: '#080D19',
    theme_color: '#080D19',
  };
}
