import { site } from '../site.ts';
import type { ProjectsContent } from '../schema.ts';

export const projects: ProjectsContent = {
  header: {
    eyebrow: 'PROYEK · KARYA PILIHAN',
    title: 'Proyek & studi kasus',
    lead: 'Tiga proyek pribadi: aplikasi booking Flutter yang sedang dikerjakan, aplikasi cuaca Flutter, dan satu desain Figma yang dibangun ulang di tiga framework web.',
  },
  cards: [
    {
      id: 'health-pal',
      visualTag: 'SIGNAL — UNGGULAN',
      number: null,
      index: '01 — Karya pribadi · Sedang berjalan',
      name: 'Health Pal',
      description:
        'Aplikasi Flutter yang mengimplementasikan desain Figma dengan Supabase dan Firebase. Beberapa fitur masih memakai data dummy.',
      tags: ['Flutter', 'Supabase', 'Firebase'],
      cta: { label: 'Lihat proyek →', href: '/projects/health-pal' },
      status: 'ongoing',
    },
    {
      id: 'weatherly',
      visualTag: 'ATLAS — 02',
      number: '02',
      index: '02 — Karya pribadi · Sedang berjalan',
      name: 'Weatherly',
      description:
        'Proyek pribadi Flutter untuk membangun pengalaman aplikasi cuaca yang bersih. Sedang dikerjakan.',
      tags: ['Flutter'],
      cta: { label: 'Lihat proyek →', href: '/projects/weatherly' },
      status: 'ongoing',
    },
    {
      id: 'nutritionist-website',
      visualTag: 'ORBIT — 03',
      number: '03',
      index: '03 — Karya pribadi · Selesai',
      name: 'Nutritionist Website',
      description:
        'Satu desain Figma diimplementasikan dalam tiga framework: Next.js, SvelteKit, dan Jaspr.',
      tags: ['Next.js', 'SvelteKit', 'Jaspr'],
      cta: { label: 'Lihat proyek →', href: '/projects/nutritionist-website' },
      status: 'completed',
    },
  ],
  more: {
    title: 'Lainnya di GitHub',
    lead: 'Repositori pribadi dan eksperimen yang sedang berjalan',
    links: [
      {
        number: '04',
        title: 'Profil GitHub',
        description: 'Repositori & eksperimen lainnya',
        href: site.githubUrl,
        external: true,
      },
      {
        number: '05',
        title: 'Resume & CV',
        description: 'Pengalaman, keahlian & pendidikan',
        href: '/resume',
        external: false,
      },
    ],
  },
};
