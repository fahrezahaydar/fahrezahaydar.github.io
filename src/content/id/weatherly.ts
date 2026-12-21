import { site } from '../site.ts';
import type { WeatherlyContent } from '../schema.ts';

export const weatherly: WeatherlyContent = {
  header: {
    back: { label: '← Semua proyek', href: '/projects' },
    eyebrow: 'STUDI KASUS 02 / 03 · PROYEK PRIBADI',
    title: 'Weatherly',
    intro:
      'Proyek pribadi Flutter yang berfokus membangun pengalaman aplikasi cuaca yang bersih. Sedang dikerjakan — fitur dan detail akan ditambahkan seiring perkembangan proyek.',
  },
  facts: [
    { label: 'PERAN', value: 'Proyek pribadi' },
    { label: 'TIMELINE', value: 'Sedang berjalan' },
    { label: 'STACK', value: 'Flutter · Dart' },
    { label: 'STATUS', value: 'Sedang berjalan' },
  ],
  visual: {
    number: '02',
    label: 'VISUAL PROYEK · PRATINJAU SEGERA HADIR',
    note: 'Weatherly masih dikerjakan — belum ada screenshot yang dipublikasikan.',
  },
  overview: {
    title: 'Ringkasan',
    paragraphs: [
      'Weatherly adalah proyek pribadi yang sedang berjalan, dibangun dengan Flutter. Proyek ini mengeksplorasi pengalaman aplikasi cuaca yang bersih, dengan antarmuka dan struktur inti yang masih aktif dikembangkan.',
      'Karena proyek masih berjalan, studi kasus ini sengaja dibuat singkat: tidak ada klaim performa, screenshot, atau daftar fitur yang ditampilkan sampai semuanya nyata dan siap.',
    ],
    statusTitle: 'Status proyek',
    statusItems: [
      { number: '01', text: 'Status — Proyek pribadi yang sedang berjalan.' },
      { number: '02', text: 'Teknologi — Flutter untuk aplikasi mobile.' },
      { number: '03', text: 'Sumber — repositori belum dipublikasikan.' },
      {
        number: '04',
        text: 'Langkah berikutnya — fitur, screenshot, dan catatan akan ditambahkan seiring perkembangan aplikasi.',
      },
    ],
  },
  stack: {
    title: 'STACK & DELIVERABLES',
    items: ['Flutter', 'Dart', 'Sedang berjalan', 'Proyek pribadi', 'Mobile UI'],
  },
  links: {
    title: 'TAUTAN',
    items: [
      { label: 'Profil GitHub ↗', href: site.githubUrl },
      { label: 'Baca selengkapnya di GitHub ↗', href: site.githubUrl },
    ],
  },
  related: {
    title: 'PROYEK TERKAIT',
    project: {
      meta: '03 · WEB · SELESAI',
      name: 'Nutritionist Website',
      description: 'Satu desain Figma diimplementasikan dengan Next.js, SvelteKit, dan Jaspr.',
      cta: { label: 'Lihat Proyek →', href: '/projects/nutritionist-website' },
    },
  },
};
