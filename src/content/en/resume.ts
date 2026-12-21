import type { ResumeContent } from '../schema.ts';

export const resume: ResumeContent = {
  header: {
    eyebrow: 'RESUME · CURRICULUM VITAE',
    title: 'Experience, skills & education.',
    lead: 'A concise overview of my experience, education, and technical skills — explore the detail pages for more context.',
  },
  profile: {
    label: 'PROFILE · QUICK VIEW',
    title: 'Junior Software Engineer based in Indonesia.',
    description: 'Software Engineer focused on Flutter, Supabase, and modern web development.',
    meta: 'Updated 2026 · Open to opportunities',
    action: { label: 'View experience →', href: '/experience' },
    cardTag: 'FHA / RESUME',
    monogram: 'FH',
  },
  atAGlance: {
    title: 'At a glance',
    cards: [
      {
        id: 'experience',
        label: 'EXPERIENCE',
        value: 'Sep 2025 — Present',
        sub: '3 roles since 2022',
        title: 'Junior Software Engineer · Imperial Healthtech',
        description:
          'Flutter development for SIMRS and POS applications, REST API and Firebase integration, architecture, refactoring, and collaboration with backend, UI/UX, and QA teams.',
        action: { label: 'Open details →', href: '/experience' },
      },
      {
        id: 'education',
        label: 'EDUCATION',
        value: '2019 — 2024',
        sub: 'Cum laude',
        title: 'Universitas Gadjah Mada',
        description:
          "Bachelor's Degree in Electronics and Instrumentation · GPA 3.61 / 4.00. Coursework and projects in electronics, instrumentation, microcontrollers, and programming.",
        action: { label: 'Open details →', href: '/experience' },
      },
      {
        id: 'skills',
        label: 'SKILLS',
        value: '10 core skills',
        sub: 'Mobile & web',
        title: 'Flutter, Supabase, and web fundamentals',
        description:
          'Advanced: Flutter & Dart, BLoC / Cubit, GetIt & Clean Architecture, Backend & API Integration, Git & GitHub. Intermediate: JavaScript & TypeScript, Next.js & SvelteKit, Supabase. Basic: PostgreSQL, Testing & QA.',
        action: { label: 'Open details →', href: '/about' },
      },
    ],
  },
};
