import type { MetadataRoute } from 'next';
import { assetPath } from '@/lib/assets';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Fahreza Haidar Avif — Software Engineer',
    short_name: 'Fahreza',
    description:
      'Personal portfolio of Fahreza Haidar Avif — Junior Software Engineer focused on mobile and web applications.',
    start_url: assetPath('/en/'),
    display: 'standalone',
    background_color: '#080D19',
    theme_color: '#080D19',
    icons: [
      {
        src: assetPath('/icons/icon-192.png'),
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: assetPath('/icons/icon-512.png'),
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: assetPath('/icons/icon-maskable-512.png'),
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
