import { site } from '../site.ts';
import type { NutritionistContent } from '../schema.ts';

export const nutritionist: NutritionistContent = {
  header: {
    back: { label: '← Karya Pilihan', href: '/projects' },
    eyebrow: 'STUDI KASUS 03 / 03 · PROYEK PRIBADI',
    tags: 'REBUILD MULTI-STACK · WEB · FIGMA KE CODE',
    title: 'Nutritionist Website — Satu desain, tiga framework',
    intro:
      'Desain Figma yang sama diimplementasikan menjadi tiga versi website — Next.js, SvelteKit, dan Jaspr — untuk mengeksplorasi pendekatan pengembangan, struktur komponen, dan pengalaman developer yang berbeda di tiap framework.',
    primaryCta: { label: 'Buka demo Next.js ↗', href: site.nutritionist.nextDemoUrl },
    secondaryCta: { label: 'Lihat 3 repositori ↗', href: '#repositories' },
    deploymentsNote: '3 deployment GitHub Pages live · Next.js · SvelteKit · Jaspr',
  },
  facts: [
    { label: 'KATEGORI', value: 'Web · tiga framework' },
    { label: 'REPOSITORI', value: '3 repo publik' },
    { label: 'DIPERBARUI', value: 'Des 2026' },
    { label: 'STATUS', value: '3 demo live' },
  ],
  showcase: {
    eyebrow: 'TIGA DEPLOYMENT LIVE · GITHUB PAGES CAPTURES · 21 DES 2026',
    title: '3 IMPLEMENTASI · 3 DEMO LIVE',
    implementations: [
      {
        repo: 'next_nutritionist',
        framework: 'Next.js 16',
        detail: 'React 19 · App Router · Static export',
        repoUrl: site.nutritionist.nextRepoUrl,
        demoUrl: site.nutritionist.nextDemoUrl,
      },
      {
        repo: 'svelte_nutritionist',
        framework: 'SvelteKit 3',
        detail: 'Svelte 5 runes · adapter-static',
        repoUrl: site.nutritionist.svelteRepoUrl,
        demoUrl: site.nutritionist.svelteDemoUrl,
      },
      {
        repo: 'jaspr_nutritionists',
        framework: 'Jaspr 0.23',
        detail: 'Dart · pre-rendered HTML',
        repoUrl: site.nutritionist.jasprRepoUrl,
        demoUrl: site.nutritionist.jasprDemoUrl,
      },
    ],
    note: 'Halaman, konten, aset, dan interaksi yang sama di tiga framework — satu desain Figma, tiga implementasi statis.',
    captures: [
      {
        key: 'nextnutri-home',
        alt: 'Halaman utama versi Next.js dari Nutritionist Website.',
      },
      {
        key: 'nextnutri-pricing',
        alt: 'Halaman harga versi Next.js dari Nutritionist Website.',
      },
      {
        key: 'svelte-home',
        alt: 'Halaman utama versi SvelteKit dari Nutritionist Website.',
      },
      {
        key: 'svelte-team',
        alt: 'Halaman tim versi SvelteKit dari Nutritionist Website.',
      },
      {
        key: 'jaspr-home',
        alt: 'Halaman utama versi Jaspr dari Nutritionist Website.',
      },
    ],
  },
  overview: {
    eyebrow: '01 / RINGKASAN',
    title: 'Masalah & solusi',
    paragraph:
      'Nutritionist Website adalah satu desain Figma yang diimplementasikan sebagai tiga versi website dengan Next.js, SvelteKit, dan Jaspr. Proyek ini mengeksplorasi pendekatan pengembangan, struktur komponen, dan pengalaman developer yang berbeda di tiap framework, sambil mempertahankan halaman, konten, aset, dan bahasa visual yang sama.',
    brief: {
      title: 'BRIEF',
      text: 'Mempertahankan website nutrisi multi-halaman dan desain visual yang sama sambil membangunnya ulang di tiga framework web — membandingkan pendekatan, struktur komponen, dan pengalaman developer.',
      basis: 'Dasar: ringkasan proyek pribadi dan file README.',
    },
    approach: {
      title: 'PENDEKATAN',
      text: 'Tiga build statis yang berbagi model konten dan aset lokal yang sama: Next.js 16 App Router dengan client island kecil, SvelteKit 3 dengan Svelte 5 runes dan adapter-static, serta Jaspr 0.23 dengan Dart hydration — masing-masing di-prerender dan di-deploy ke GitHub Pages.',
      basis: 'Dasar: file README dan tata letak source.',
    },
  },
  capabilities: {
    eyebrow: '02 / KAPABILITAS',
    title: 'Fitur utama',
    lead: 'Terdokumentasi di ketiga repositori publik.',
    items: [
      'Home, About, Team, Process, Pricing, Blog, 12 halaman detail blog, dan Contact',
      'Deployment HTML statis yang sepenuhnya di-prerender',
      'Toggle harga bulanan / tahunan dan tabel perbandingan paket',
      'Accordion FAQ dan paginasi testimoni yang aksesibel',
      'Filter kategori tim dan blog / tab yang aksesibel',
      'Validasi formulir kontak dengan prefill paket dan handoff mailto',
      'Metadata SEO, Open Graph, Twitter cards, JSON-LD, sitemap.xml, dan robots.txt',
      'Urbanist + Material Icons self-hosted, gambar WebP lokal',
      'Drawer mobile responsif; focus handling + tutup dengan Escape di Next.js dan SvelteKit',
      'Catatan perbandingan trade-off Jaspr vs SvelteKit (ukuran bundle dan source)',
    ],
  },
  architecture: {
    eyebrow: '03 / DI BALIK LAYAR',
    title: 'Stack & arsitektur',
    lead: 'Dari tiga README, manifest, dan tata letak source.',
    coreStack: ['SvelteKit 3', 'Next.js 16', 'Jaspr 0.23', 'TypeScript'],
    alsoInRepos: [
      'Next.js 16 App Router + React 19 + TypeScript',
      'SvelteKit 3 + Svelte 5 runes + TypeScript',
      'Jaspr 0.23 + Dart',
      'TypeScript di Next.js dan SvelteKit; Dart di Jaspr',
      'Tailwind CSS v4',
      'Static export / adapter-static / jaspr_router',
      'GitHub Pages + GitHub Actions',
    ],
    implementation: [
      {
        number: '01',
        title: 'Konten & aset bersama',
        description:
          'Data Dart mentah Jaspr serta gambar/font web diporting ke modul TypeScript bertipe; halaman, 12 artikel blog, dan bahasa visual yang sama dipertahankan di semua build.',
      },
      {
        number: '02',
        title: 'Implementasi Next.js 16',
        description:
          'Server Component merender konten; batas client terbatas pada Header, pricing, FAQ, testimonial grid, filter/tab, formulir kontak, dan GoToTop. Static export dengan trailingSlash dan asset helper yang sadar base-path.',
      },
      {
        number: '03',
        title: 'Implementasi SvelteKit 3',
        description:
          'Svelte 5 runes, rute yang di-prerender via @sveltejs/adapter-static, scripts/postbuild.mjs menghasilkan 404.html, .nojekyll, sitemap, dan robots; COMPARISON.md mendokumentasikan trade-off bundle/source Jaspr vs SvelteKit.',
      },
      {
        number: '04',
        title: 'Implementasi Jaspr',
        description:
          'HTML yang di-prerender dengan bundle client Dart kecil, jaspr_router, API browser universal_web, font/gambar lokal, serta endpoint Formspree/API opsional atau fallback kontak mailto.',
      },
      {
        number: '05',
        title: 'Catatan perbandingan',
        description:
          'Repositori SvelteKit menyertakan COMPARISON.md yang membahas ukuran bundle, ukuran source, tooling, dan trade-off antara Jaspr dan SvelteKit.',
      },
    ],
  },
  evidence: {
    eyebrow: '04 / BUKTI',
    title: 'Ketersediaan & pratinjau',
    lead: 'Capture live dan batasan yang terdokumentasi.',
    stats: [
      { value: '3', label: 'IMPLEMENTASI' },
      { value: '3', label: 'DEMO LIVE' },
      { value: '7 + 12', label: 'HALAMAN + ARTIKEL BLOG' },
      { value: 'Tidak ada', label: 'BACKEND / CMS' },
    ],
    captureNotes: [
      { label: 'Next.js', value: 'paket harga' },
      { label: 'SvelteKit', value: 'direktori tim' },
      { label: 'Jaspr', value: 'hero beranda' },
    ],
    captureNote: 'Capture live 21 Des 2026 dari tiga deployment GitHub Pages.',
  },
  source: {
    title: 'SUMBER & REPOSITORI',
    lead: 'Tiga repositori. Tiga deployment live.',
    repos: [
      {
        name: 'next_nutritionist',
        title: 'Rebuild Next.js 16',
        repoUrl: site.nutritionist.nextRepoUrl,
        demoUrl: site.nutritionist.nextDemoUrl,
        repoLabel: 'GitHub ↗',
        demoLabel: 'Demo live ↗',
      },
      {
        name: 'svelte_nutritionist',
        title: 'Rebuild SvelteKit 3',
        repoUrl: site.nutritionist.svelteRepoUrl,
        demoUrl: site.nutritionist.svelteDemoUrl,
        repoLabel: 'GitHub ↗',
        demoLabel: 'Demo live ↗',
      },
      {
        name: 'jaspr_nutritionists',
        title: 'Implementasi Jaspr 0.23 / Dart',
        repoUrl: site.nutritionist.jasprRepoUrl,
        demoUrl: site.nutritionist.jasprDemoUrl,
        repoLabel: 'GitHub ↗',
        demoLabel: 'Demo live ↗',
      },
    ],
    comparison: {
      name: 'COMPARISON.md',
      note: 'Catatan Jaspr vs SvelteKit · di svelte_nutritionist',
      links: [
        { label: 'GitHub ↗', href: site.nutritionist.svelteComparisonUrl },
        { label: 'Docs ↗', href: site.nutritionist.svelteComparisonUrl },
      ],
    },
  },
  licenses: {
    title: 'LISENSI, KREDIT & TIM',
    licenseNote:
      'Lisensi — tidak ada file lisensi atau metadata lisensi GitHub yang dilaporkan di ketiga repositori.',
    designCredit: {
      prefix: 'Kredit desain — README mencantumkan template komunitas Figma “',
      linkLabel: 'Nutritionist — Light Theme Healthy Diet Planning Website UI Design Template',
      href: site.nutritionist.templateCreditUrl,
      suffix: '”.',
    },
    projectNote:
      'Proyek — proyek pribadi. Rebuild dicantumkan di README atas nama Fahreza Haydar; desain berdasarkan template komunitas Figma.',
    snapshotNote: 'Snapshot GitHub baca-saja · 21 Des 2026',
  },
  related: {
    title: 'PROYEK TERKAIT',
    lead: 'Lainnya dari koleksi',
    action: { label: 'Lihat semua proyek →', href: '/projects' },
    projects: [
      {
        meta: '02 · MOBILE · SEDANG BERJALAN',
        name: 'Weatherly',
        description: 'Proyek pribadi aplikasi cuaca Flutter — sedang dikerjakan.',
        cta: { label: 'Lihat Proyek →', href: '/projects/weatherly' },
      },
      {
        meta: '01 · MOBILE · 2026',
        name: 'Health Pal',
        description:
          'Proyek pribadi Flutter yang mengimplementasikan desain Figma dengan Supabase dan Firebase. Sedang berjalan.',
        cta: { label: 'Lihat Proyek →', href: '/projects/health-pal' },
      },
    ],
  },
};
