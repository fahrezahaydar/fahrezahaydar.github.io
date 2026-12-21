import type { AboutContent } from '../schema.ts';

export const about: AboutContent = {
  header: {
    eyebrow: 'TENTANG · SOFTWARE ENGINEER',
    title: 'Software engineer yang berpijak pada elektronika.',
    intro:
      'Saya Fahreza Haidar Avif, Software Engineer Junior di Indonesia dengan latar belakang Elektronika dan Instrumentasi. Saya mengubah desain menjadi aplikasi mobile dan web serta peduli pada pekerjaan yang rapi dan mudah dirawat.',
    facts: [
      { label: 'PERAN', value: 'Software Engineer' },
      { label: 'LOKASI', value: 'Indonesia · Bekerja remote' },
      { label: 'BAHASA', value: 'Bahasa Indonesia · English' },
      { label: 'STATUS', value: 'Terbuka untuk peluang' },
    ],
  },
  howIWork: {
    title: 'Cara saya bekerja',
    note: 'Tentang Fahreza · dalam tiga paragraf singkat',
    action: { label: 'Lihat pengalaman →', href: '/experience' },
    paragraphs: [
      'Ketertarikan saya pada teknologi dimulai sejak dini — rasa penasaran tentang cara kerja perangkat elektronik dan kebiasaan membongkar radio. Saat kuliah, proyek Elektronika dan Instrumentasi dengan mikrokontroler memperkenalkan saya pada programming.',
      'Seiring waktu saya makin tertarik pada pengembangan software, khususnya aplikasi mobile dan web. Saat ini saya bekerja sebagai Junior Software Engineer, mengembangkan aplikasi Flutter untuk layanan kesehatan, berkolaborasi dengan tim Web, UI/UX, dan QA, serta terus memperbaiki cara saya menyusun dan merawat kode.',
    ],
    quote:
      'Software yang baik dimulai dari struktur yang jelas, iterasi yang konsisten, dan kolaborasi yang jujur.',
    closing:
      'Saya peduli pada pembelajaran berkelanjutan, rasa memiliki, dan kualitas yang bertahan lama. Saya terbuka pada peluang untuk memperdalam kemampuan arsitektur dan produk, berkontribusi pada produk nyata, dan bertumbuh bersama tim.',
  },
  values: {
    title: 'Cara saya menyikapi pekerjaan',
    lead: 'Nilai yang membentuk cara saya belajar, membangun, dan berkolaborasi.',
    items: [
      {
        number: '01',
        title: 'Kejelasan dulu',
        description:
          'Pahami masalah dan strukturnya sebelum menulis kode. Batasan yang jelas membuat fitur lebih mudah dibangun, diuji, dan dirawat.',
      },
      {
        number: '02',
        title: 'Rasa memiliki',
        description:
          'Bertanggung jawab atas keseluruhan fitur — dari membaca desain dan menyusun state hingga debugging, refactoring, dan rilis.',
      },
      {
        number: '03',
        title: 'Terus belajar',
        description:
          'Tetap penasaran pada tools, arsitektur, dan proses. Bagikan yang saya pelajari, terima masukan, dan perbaiki cara saya bekerja.',
      },
    ],
  },
  toolkit: {
    title: 'Toolkit',
    lead: 'Teknologi yang saya gunakan untuk pengembangan mobile dan web, dikelompokkan berdasarkan perannya dalam pekerjaan produk.',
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
        label: 'Tools & praktik',
        items: ['Git & GitHub', 'Problem Solving', 'Collaboration', 'Adaptability', 'Ownership'],
      },
    ],
  },
  education: {
    title: 'Pendidikan',
    degree: "Bachelor's Degree in Electronics and Instrumentation",
    institution: 'Universitas Gadjah Mada',
    period: '2019 — 2024',
    detail:
      'GPA 3.61 / 4.00 · Cum Laude. Perkuliahan dan proyek berfokus pada elektronika, instrumentasi, mikrokontroler, dan programming.',
  },
  continuousLearning: {
    title: 'Pembelajaran Berkelanjutan',
    subtitle: 'Software engineering otodidak · Sedang berjalan',
    description:
      'Pengembangan mobile dan web, arsitektur Flutter, testing, dan framework frontend modern.',
  },
  currentlyLearning: {
    title: 'Sedang Dipelajari',
    items: [
      {
        title: 'Arsitektur mobile & state management',
        meta: 'Sedang berjalan · Flutter, BLoC / Cubit, Clean Architecture',
      },
      {
        title: 'Pengembangan web dengan framework modern',
        meta: 'Sedang berjalan · Next.js, SvelteKit, TypeScript',
      },
    ],
  },
};
