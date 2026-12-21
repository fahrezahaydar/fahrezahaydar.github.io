import type { HomeContent } from '../schema.ts';

export const home: HomeContent = {
  hero: {
    status: 'Open to opportunities',
    headline: 'I build mobile & web products.',
    role: 'Junior Software Engineer · Mobile & Web',
    intro:
      'Junior Software Engineer in Indonesia — building mobile and web apps with Flutter and modern web tools.',
    artworkLabel: 'FHA / 2026',
    facts: [
      { label: 'ROLE', value: 'Software Engineer' },
      { label: 'CORE STACK', value: 'Flutter · Supabase · Next.js' },
      { label: 'BASED IN', value: 'Indonesia · Remote' },
    ],
    primaryCta: { label: 'View selected work', href: '#selected-work' },
    emailCtaPrefix: 'or email',
  },
  selectedWork: {
    index: '01 / Selected work',
    title: 'Selected work',
    lead: 'Personal projects: two Flutter apps and one Figma design in three frameworks.',
    action: { label: 'All projects →', href: '/projects' },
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
        index: '02 — Personal project · Ongoing',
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
        index: '03 — Personal project · Completed',
        name: 'Nutritionist Website',
        description:
          'One Figma design implemented in three frameworks: Next.js, SvelteKit, and Jaspr.',
        tags: ['Next.js', 'SvelteKit', 'Jaspr'],
        cta: { label: 'View project →', href: '/projects/nutritionist-website' },
        status: 'completed',
      },
    ],
  },
  tools: {
    title: 'Tools I reach for',
    lead: 'A practical toolkit for mobile and web work — grouped by how I use it every day.',
    groups: [
      {
        label: 'Mobile',
        items: ['Flutter', 'Dart', 'BLoC / Cubit', 'GetIt', 'Clean Architecture'],
      },
      { label: 'Web', items: ['TypeScript', 'JavaScript', 'Next.js', 'SvelteKit', 'Tailwind CSS'] },
      {
        label: 'Backend & data',
        items: [
          'Supabase',
          'PostgreSQL',
          'REST APIs',
          'Firebase',
          'API Integration',
          'Git & GitHub',
        ],
      },
      {
        label: 'Product & craft',
        items: ['Testing & QA', 'Problem Solving', 'Collaboration', 'Adaptability'],
      },
    ],
  },
  experiencePreview: {
    title: 'Experience',
    lead: 'Three roles across healthcare software, laboratory teaching, and data analysis.',
    action: { label: 'View full experience →', href: '/experience' },
    items: [
      {
        period: 'Sep 2025 — Present',
        role: 'Junior Software Engineer',
        company: 'Imperial Healthtech',
        summary: 'Building SIMRS and POS apps with Flutter, REST APIs, and Firebase.',
      },
      {
        period: '2024',
        role: 'Laboratory Teaching Assistant',
        company: 'Universitas Gadjah Mada',
        summary: 'Guided Electronics, Sensor Systems, and Digital Processing labs.',
      },
      {
        period: 'Aug — Nov 2022',
        role: 'Data Analyst',
        company: 'PT Global Data Inspirasi (DataIns)',
        summary: 'Tableau dashboards, web scraping, and analysis reports.',
      },
    ],
  },
  aboutPreview: {
    title: 'Good products start with clear structure and steady iteration.',
    body: 'Curiosity about electronics started it all — taking radios apart, then university microcontroller projects introduced me to programming and web development.',
    action: { label: 'More about me →', href: '/about' },
    facts: [
      { label: 'BASED IN', value: 'Indonesia · Working remotely' },
      { label: 'FOCUS', value: 'Mobile & web application development' },
      { label: 'EXPERIENCE', value: 'Junior Software Engineer · 3 roles' },
      { label: 'CURRENTLY', value: 'Open to opportunities · continuous learning' },
    ],
  },
};
