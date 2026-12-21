import type { AboutContent } from '../schema.ts';

export const about: AboutContent = {
  header: {
    eyebrow: 'ABOUT · SOFTWARE ENGINEER',
    title: 'Software engineer, grounded in electronics.',
    intro:
      "I'm Fahreza Haidar Avif, a Junior Software Engineer in Indonesia with a background in Electronics and Instrumentation. I turn designs into mobile and web applications and care about clean, maintainable work.",
    facts: [
      { label: 'ROLE', value: 'Software Engineer' },
      { label: 'LOCATION', value: 'Indonesia · Working remotely' },
      { label: 'LANGUAGES', value: 'Bahasa Indonesia · English' },
      { label: 'STATUS', value: 'Open to opportunities' },
    ],
  },
  howIWork: {
    title: 'How I work',
    note: 'About Fahreza · in three short paragraphs',
    action: { label: 'See experience →', href: '/experience' },
    paragraphs: [
      'My interest in technology started at an early age — curiosity about how electronic devices work and a habit of taking radios apart. During university, Electronics and Instrumentation projects with microcontrollers introduced me to programming.',
      'Over time I became increasingly interested in software development, especially mobile and web applications. Today I work as a Junior Software Engineer, developing Flutter apps for healthcare, collaborating with Web, UI/UX, and QA teams, and improving how I structure and maintain code.',
    ],
    quote: 'Good software starts with clear structure, steady iteration, and honest collaboration.',
    closing:
      "I care about continuous learning, ownership, and quality that lasts. I'm open to opportunities where I can deepen my architecture and product skills, contribute to real products, and grow with a team.",
  },
  values: {
    title: 'How I approach the work',
    lead: 'Values that shape how I learn, build, and collaborate.',
    items: [
      {
        number: '01',
        title: 'Clarity first',
        description:
          'Understand the problem and structure before writing code. Clear boundaries make features easier to build, test, and maintain.',
      },
      {
        number: '02',
        title: 'Ownership',
        description:
          'Take responsibility for the whole feature — from reading the design and shaping state to debugging, refactoring, and shipping.',
      },
      {
        number: '03',
        title: 'Keep learning',
        description:
          'Stay curious about tools, architecture, and process. Share what I learn, welcome feedback, and improve the way I work.',
      },
    ],
  },
  toolkit: {
    title: 'Toolkit',
    lead: 'Technologies I use for mobile and web development, grouped by how they fit into product work.',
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
          'Firebase',
          'REST APIs',
          'PostgreSQL',
          'Testing & QA',
          'API Integration',
        ],
      },
      {
        label: 'Tools & practice',
        items: ['Git & GitHub', 'Problem Solving', 'Collaboration', 'Adaptability', 'Ownership'],
      },
    ],
  },
  education: {
    title: 'Education',
    degree: "Bachelor's Degree in Electronics and Instrumentation",
    institution: 'Universitas Gadjah Mada',
    period: '2019 — 2024',
    detail:
      'GPA 3.61 / 4.00 · Cum Laude. Coursework and projects focused on electronics, instrumentation, microcontrollers, and programming.',
  },
  continuousLearning: {
    title: 'Continuous Learning',
    subtitle: 'Self-directed software engineering · Ongoing',
    description:
      'Mobile and web development, Flutter architecture, testing, and modern frontend frameworks.',
  },
  currentlyLearning: {
    title: 'Currently Learning',
    items: [
      {
        title: 'Mobile architecture & state management',
        meta: 'Ongoing · Flutter, BLoC / Cubit, Clean Architecture',
      },
      {
        title: 'Web development with modern frameworks',
        meta: 'Ongoing · Next.js, SvelteKit, TypeScript',
      },
    ],
  },
};
