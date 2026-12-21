import { site } from '../site.ts';
import type { ProjectsContent } from '../schema.ts';

export const projects: ProjectsContent = {
  header: {
    eyebrow: 'PROJECTS · SELECTED WORK',
    title: 'Projects & case studies',
    lead: 'Three personal projects: a Flutter booking app in progress, a Flutter weather app, and one Figma design rebuilt across three web frameworks.',
  },
  cards: [
    {
      id: 'health-pal',
      visualTag: 'SIGNAL — FEATURED',
      number: null,
      index: '01 — Personal work · Ongoing',
      name: 'Health Pal',
      description:
        'Flutter app implementing Figma designs with Supabase and Firebase. Some features still use dummy data.',
      tags: ['Flutter', 'Supabase', 'Firebase'],
      cta: { label: 'View project →', href: '/projects/health-pal' },
      status: 'ongoing',
    },
    {
      id: 'weatherly',
      visualTag: 'ATLAS — 02',
      number: '02',
      index: '02 — Personal work · Ongoing',
      name: 'Weatherly',
      description:
        'Personal Flutter project focused on building a clean weather app experience. Currently in progress.',
      tags: ['Flutter'],
      cta: { label: 'View project →', href: '/projects/weatherly' },
      status: 'ongoing',
    },
    {
      id: 'nutritionist-website',
      visualTag: 'ORBIT — 03',
      number: '03',
      index: '03 — Personal work · Completed',
      name: 'Nutritionist Website',
      description:
        'One Figma design implemented in three frameworks: Next.js, SvelteKit, and Jaspr.',
      tags: ['Next.js', 'SvelteKit', 'Jaspr'],
      cta: { label: 'View project →', href: '/projects/nutritionist-website' },
      status: 'completed',
    },
  ],
  more: {
    title: 'More on GitHub',
    lead: 'Personal repositories and ongoing experiments',
    links: [
      {
        number: '04',
        title: 'GitHub profile',
        description: 'More repositories & experiments',
        href: site.githubUrl,
        external: true,
      },
      {
        number: '05',
        title: 'Resume & CV',
        description: 'Experience, skills & education',
        href: '/resume',
        external: false,
      },
    ],
  },
};
