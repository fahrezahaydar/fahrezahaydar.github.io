import type { ResumeContent } from '../schema.ts';

export const resume: ResumeContent = {
  header: {
    eyebrow: 'RESUME · CURRICULUM VITAE',
    title: 'Pengalaman, keahlian & pendidikan.',
    lead: 'Ringkasan pengalaman, pendidikan, dan keahlian teknis saya — jelajahi halaman detail untuk konteks lebih lanjut.',
  },
  profile: {
    label: 'PROFIL · SEKILAS',
    title: 'Software Engineer Junior yang berbasis di Indonesia.',
    description:
      'Software Engineer yang berfokus pada Flutter, Supabase, dan pengembangan web modern.',
    meta: 'Diperbarui 2026 · Terbuka untuk peluang',
    action: { label: 'Lihat pengalaman →', href: '/experience' },
    cardTag: 'FHA / RESUME',
    monogram: 'FH',
  },
  atAGlance: {
    title: 'Sekilas',
    cards: [
      {
        id: 'experience',
        label: 'PENGALAMAN',
        value: 'Sep 2025 — Sekarang',
        sub: '3 peran sejak 2022',
        title: 'Junior Software Engineer · Imperial Healthtech',
        description:
          'Pengembangan Flutter untuk aplikasi SIMRS dan POS, integrasi REST API dan Firebase, arsitektur, refactoring, serta kolaborasi dengan backend, UI/UX, dan QA.',
        action: { label: 'Buka detail →', href: '/experience' },
      },
      {
        id: 'education',
        label: 'PENDIDIKAN',
        value: '2019 — 2024',
        sub: 'Cum laude',
        title: 'Universitas Gadjah Mada',
        description:
          "Bachelor's Degree in Electronics and Instrumentation · GPA 3.61 / 4.00. Perkuliahan dan proyek di bidang elektronika, instrumentasi, mikrokontroler, dan programming.",
        action: { label: 'Buka detail →', href: '/experience' },
      },
      {
        id: 'skills',
        label: 'KEAHLIAN',
        value: '10 keahlian inti',
        sub: 'Mobile & web',
        title: 'Flutter, Supabase, dan dasar-dasar web',
        description:
          'Advanced: Flutter & Dart, BLoC / Cubit, GetIt & Clean Architecture, Backend & API Integration, Git & GitHub. Intermediate: JavaScript & TypeScript, Next.js & SvelteKit, Supabase. Basic: PostgreSQL, Testing & QA.',
        action: { label: 'Buka detail →', href: '/about' },
      },
    ],
  },
};
