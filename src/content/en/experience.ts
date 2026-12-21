import type { ExperienceContent } from '../schema.ts';

export const experience: ExperienceContent = {
  header: {
    eyebrow: 'EXPERIENCE & BACKGROUND',
    title: 'Experience & background',
    lead: 'Work experience, education, and the foundations behind how I build software.',
  },
  work: {
    title: 'Work experience',
    lead: 'Three roles across healthcare software, laboratory teaching, and data analysis.',
    action: { label: 'Contact Me →', href: '/contact' },
    items: [
      {
        period: 'Sep 2025 — Present',
        role: 'Junior Software Engineer',
        company: 'Imperial Healthtech',
        bullets: [
          'Develop SIMRS and POS apps with Flutter, integrating REST APIs and Firebase.',
          'Design app structure, debug, refactor, and collaborate with backend, UI/UX, and QA.',
          'Built Alih Rawat, split form state into Cubits, and initiated a Melos monorepo.',
        ],
      },
      {
        period: '2024',
        role: 'Laboratory Teaching Assistant',
        company: 'Universitas Gadjah Mada',
        bullets: [
          'Guided Electronics Fundamentals, Sensor Systems, and Digital Processing labs.',
          'Prepared lab modules, explained procedures, and supported experiment execution.',
          'Managed lab inventory, keeping equipment counts accurate and devices working.',
        ],
      },
      {
        period: 'Aug — Nov 2022',
        role: 'Data Analyst',
        company: 'PT Global Data Inspirasi (DataIns)',
        bullets: [
          'Processed and visualized data with Tableau and scraped data from multiple sources.',
          'Prepared analysis reports from collected and processed datasets.',
          'Worked across data collection, visualization, and reporting.',
        ],
      },
    ],
  },
  education: {
    title: 'Education & continuous learning',
    lead: 'Formal education and the areas I keep learning.',
    education: {
      label: 'EDUCATION',
      degree: "Bachelor's Degree in Electronics and Instrumentation",
      institution: 'Universitas Gadjah Mada',
      period: '2019 — 2024',
      detail:
        'GPA 3.61 / 4.00 · Cum Laude. Electronics, instrumentation, microcontrollers, and programming.',
    },
    continuousLearning: {
      title: 'Continuous Learning',
      subtitle: 'Self-directed software engineering · Ongoing',
      description:
        'Mobile and web development, Flutter architecture, testing, and modern frontend frameworks.',
    },
    currentlyLearning: {
      title: 'CURRENTLY LEARNING',
      items: [
        {
          title: 'Mobile architecture & state management',
          meta: 'Ongoing · Flutter, BLoC / Cubit, Clean Architecture',
        },
        {
          title: 'Web development with modern frameworks',
          meta: 'Ongoing · Next.js, SvelteKit, TypeScript',
        },
        {
          title: 'Testing & QA fundamentals',
          meta: 'Ongoing · practical testing and code quality',
        },
      ],
    },
  },
};
