import { site } from '../site.ts';
import type { TestimonialsContent } from '../schema.ts';

export const testimonials: TestimonialsContent = {
  header: {
    eyebrow: 'TESTIMONI · SEGERA HADIR',
    title: 'Apa kata kolaborator.',
    lead: 'Saya sedang menyiapkan halaman ini untuk masukan dari rekan tim, mentor, klien, dan kolaborator. Belum ada testimoni yang dipublikasikan — saat kutipan nyata tersedia, akan tampil di sini dengan atribusi dan izin yang jelas.',
    primaryCta: { label: 'Mulai percakapan', href: '/contact' },
    secondaryCta: { label: 'Terhubung di LinkedIn ↗', href: site.linkedinUrl },
  },
  emptyState: {
    eyebrow: 'BELUM ADA KUTIPAN',
    quoteMark: '“',
    title: 'Hanya masukan nyata.',
    body: 'Ruang ini disiapkan untuk testimoni di masa depan. Tidak ada yang dikarang, dan tidak ada kutipan yang ditampilkan tanpa izin penulisnya.',
    tags: 'Kolaborasi · Mentoring · Pekerjaan produk',
  },
  howItWorks: {
    title: 'CARA HALAMAN INI BEKERJA',
    items: [
      {
        label: 'SIAPA',
        title: 'Rekan tim & kolaborator',
        description:
          'Orang-orang yang pernah bekerja bersama saya di tim, proyek, mentoring, atau pekerjaan klien.',
      },
      {
        label: 'APA',
        title: 'Dengan atribusi dan izin',
        description:
          'Nama, peran, hubungan, dan kutipan — ditampilkan hanya setelah penulisnya setuju.',
      },
      {
        label: 'BAGAIMANA',
        title: 'Bagikan pengalaman Anda',
        description:
          'Jika kita pernah bekerja bersama, hubungi lewat email atau LinkedIn. Terima kasih.',
      },
    ],
  },
};
