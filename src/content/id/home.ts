import type { HomeContent } from '../schema.ts';

export const home: HomeContent = {
  hero: {
    status: 'Terbuka untuk peluang',
    headline: 'Saya membangun produk mobile & web.',
    role: 'Software Engineer Junior · Mobile & Web',
    intro:
      'Software Engineer Junior di Indonesia — membangun aplikasi mobile dan web dengan Flutter dan tools web modern.',
    artworkLabel: 'FHA / 2026',
    facts: [
      { label: 'PERAN', value: 'Software Engineer' },
      { label: 'STACK UTAMA', value: 'Flutter · Supabase · Next.js' },
      { label: 'DOMISILI', value: 'Indonesia · Remote' },
    ],
    primaryCta: { label: 'Lihat karya pilihan', href: '#selected-work' },
    emailCtaPrefix: 'atau email',
  },
  selectedWork: {
    index: '01 / Karya pilihan',
    title: 'Karya pilihan',
    lead: 'Proyek pribadi: dua aplikasi Flutter dan satu desain Figma dalam tiga framework.',
    action: { label: 'Semua proyek →', href: '/projects' },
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
        index: '02 — Proyek pribadi · Sedang berjalan',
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
        index: '03 — Proyek pribadi · Selesai',
        name: 'Nutritionist Website',
        description:
          'Satu desain Figma diimplementasikan dalam tiga framework: Next.js, SvelteKit, dan Jaspr.',
        tags: ['Next.js', 'SvelteKit', 'Jaspr'],
        cta: { label: 'Lihat proyek →', href: '/projects/nutritionist-website' },
        status: 'completed',
      },
    ],
  },
  tools: {
    title: 'Tools yang saya gunakan',
    lead: 'Toolkit praktis untuk pekerjaan mobile dan web — dikelompokkan berdasarkan cara saya memakainya setiap hari.',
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
        label: 'Produk & craft',
        items: ['Testing & QA', 'Problem Solving', 'Collaboration', 'Adaptability'],
      },
    ],
  },
  experiencePreview: {
    title: 'Pengalaman',
    lead: 'Tiga peran di software kesehatan, pengajaran laboratorium, dan analisis data.',
    action: { label: 'Lihat pengalaman lengkap →', href: '/experience' },
    items: [
      {
        period: 'Sep 2025 — Sekarang',
        role: 'Junior Software Engineer',
        company: 'Imperial Healthtech',
        summary: 'Membangun aplikasi SIMRS dan POS dengan Flutter, REST API, dan Firebase.',
      },
      {
        period: '2024',
        role: 'Laboratory Teaching Assistant',
        company: 'Universitas Gadjah Mada',
        summary: 'Membimbing praktikum Elektronika, Sistem Sensor, dan Pemrosesan Digital.',
      },
      {
        period: 'Agu — Nov 2022',
        role: 'Data Analyst',
        company: 'PT Global Data Inspirasi (DataIns)',
        summary: 'Dashboard Tableau, web scraping, dan laporan analisis.',
      },
    ],
  },
  aboutPreview: {
    title: 'Produk yang baik dimulai dari struktur yang jelas dan iterasi yang konsisten.',
    body: 'Rasa penasaran pada elektronika yang memulainya — membongkar radio, lalu proyek mikrokontroler di kuliah yang memperkenalkan saya pada programming dan pengembangan web.',
    action: { label: 'Lebih tentang saya →', href: '/about' },
    facts: [
      { label: 'DOMISILI', value: 'Indonesia · Bekerja remote' },
      { label: 'FOKUS', value: 'Pengembangan aplikasi mobile & web' },
      { label: 'PENGALAMAN', value: 'Junior Software Engineer · 3 peran' },
      { label: 'SAAT INI', value: 'Terbuka untuk peluang · belajar berkelanjutan' },
    ],
  },
};
