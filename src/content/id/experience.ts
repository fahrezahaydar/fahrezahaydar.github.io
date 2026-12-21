import type { ExperienceContent } from '../schema.ts';

export const experience: ExperienceContent = {
  header: {
    eyebrow: 'PENGALAMAN & LATAR BELAKANG',
    title: 'Pengalaman & latar belakang',
    lead: 'Pengalaman kerja, pendidikan, dan fondasi di balik cara saya membangun software.',
  },
  work: {
    title: 'Pengalaman kerja',
    lead: 'Tiga peran di software layanan kesehatan, pengajaran laboratorium, dan analisis data.',
    action: { label: 'Hubungi Saya →', href: '/contact' },
    items: [
      {
        period: 'Sep 2025 — Sekarang',
        role: 'Junior Software Engineer',
        company: 'Imperial Healthtech',
        bullets: [
          'Mengembangkan aplikasi SIMRS dan POS dengan Flutter, mengintegrasikan REST API dan Firebase.',
          'Merancang struktur aplikasi, melakukan debugging, refactoring, dan berkolaborasi dengan backend, UI/UX, dan QA.',
          'Membangun fitur Alih Rawat, memisahkan state form ke Cubit tersendiri, dan memprakarsai monorepo Melos.',
        ],
      },
      {
        period: '2024',
        role: 'Laboratory Teaching Assistant',
        company: 'Universitas Gadjah Mada',
        bullets: [
          'Membimbing praktikum Elektronika Dasar, Sistem Sensor, dan Pemrosesan Digital.',
          'Menyiapkan modul praktikum, menjelaskan prosedur, dan mendampingi pelaksanaan percobaan.',
          'Mengelola inventaris laboratorium, menjaga akurasi data peralatan dan memastikan perangkat berfungsi.',
        ],
      },
      {
        period: 'Agu — Nov 2022',
        role: 'Data Analyst',
        company: 'PT Global Data Inspirasi (DataIns)',
        bullets: [
          'Mengolah dan memvisualisasikan data dengan Tableau serta melakukan web scraping dari berbagai sumber.',
          'Menyusun laporan analisis dari dataset yang dikumpulkan dan diolah.',
          'Bekerja lintas pengumpulan data, visualisasi, dan pelaporan.',
        ],
      },
    ],
  },
  education: {
    title: 'Pendidikan & pembelajaran berkelanjutan',
    lead: 'Pendidikan formal dan bidang yang terus saya pelajari.',
    education: {
      label: 'PENDIDIKAN',
      degree: "Bachelor's Degree in Electronics and Instrumentation",
      institution: 'Universitas Gadjah Mada',
      period: '2019 — 2024',
      detail:
        'GPA 3.61 / 4.00 · Cum Laude. Elektronika, instrumentasi, mikrokontroler, dan programming.',
    },
    continuousLearning: {
      title: 'Pembelajaran Berkelanjutan',
      subtitle: 'Software engineering otodidak · Sedang berjalan',
      description:
        'Pengembangan mobile dan web, arsitektur Flutter, testing, dan framework frontend modern.',
    },
    currentlyLearning: {
      title: 'SEDANG DIPELAJARI',
      items: [
        {
          title: 'Arsitektur mobile & state management',
          meta: 'Sedang berjalan · Flutter, BLoC / Cubit, Clean Architecture',
        },
        {
          title: 'Pengembangan web dengan framework modern',
          meta: 'Sedang berjalan · Next.js, SvelteKit, TypeScript',
        },
        {
          title: 'Dasar-dasar Testing & QA',
          meta: 'Sedang berjalan · practical testing dan kualitas kode',
        },
      ],
    },
  },
};
