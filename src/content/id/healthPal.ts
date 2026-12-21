import { site } from '../site.ts';
import type { HealthPalContent } from '../schema.ts';

export const healthPal: HealthPalContent = {
  header: {
    back: { label: '← Karya Pilihan', href: '/projects' },
    eyebrow: 'STUDI KASUS 01 / 03 · PROYEK PRIBADI',
    tags: 'PROYEK PRIBADI · MOBILE · SEDANG BERJALAN',
    title: 'Health Pal',
    intro:
      'Proyek pribadi Flutter yang mengimplementasikan antarmuka aplikasi dari desain Figma dengan Supabase dan Firebase. Beberapa fitur dan bagian masih memakai data dummy.',
    primaryCta: { label: 'Lihat di GitHub ↗', href: site.healthPalRepoUrl },
    noDemoLabel: 'Belum ada demo live',
    repoDisplay: 'github.com/fahrezahaydar/health_pal',
  },
  facts: [
    { label: 'KATEGORI', value: 'Aplikasi mobile' },
    { label: 'REPOSITORI', value: '1 repo publik' },
    { label: 'FOKUS', value: 'Implementasi UI' },
    { label: 'STATUS', value: 'Sedang berjalan' },
  ],
  architectureView: {
    eyebrow: 'TAMPILAN ARSITEKTUR · PRATINJAU BELUM DIPUBLIKASIKAN',
    badge: 'PRATINJAU BELUM DIPUBLIKASIKAN',
    title: 'Cara aplikasi ini disusun',
    note: 'Belum ada screenshot atau demo live yang dipublikasikan, jadi panel ini memetakan struktur proyek alih-alih membuat mock UI.',
    snapshotNote: 'Snapshot dibaca 21 Des 2026. Hanya tampilan arsitektur — bukan screenshot UI.',
    layers: [
      {
        number: '01',
        label: 'KLIEN',
        title: 'Flutter client',
        description:
          'State Cubit / Bloc, GoRouter dengan shell bottom-nav yang stateful, dan widget kit yang dapat dipakai ulang.',
        short: 'Cubit / Bloc · GoRouter · widget kit reusable',
      },
      {
        number: '02',
        label: 'DOMAIN',
        title: 'Lapisan domain',
        description:
          'Entity, kontrak repositori, dan use case berfokus tunggal dengan Result<T> + Failure.',
        short: 'Entity, use case, Result<T> + Failure',
      },
      {
        number: '03',
        label: 'BACKEND',
        title: 'Supabase',
        description:
          'PostgreSQL dengan RLS, Auth, Storage, dan fungsi Postgres RPC untuk penulisan booking multi-langkah.',
        short: 'Postgres · RLS · Auth · Storage · Postgres RPC',
      },
      {
        number: '04',
        label: 'LAYANAN',
        title: 'Layanan realtime',
        description:
          'Notifikasi FCM dan inbox dalam aplikasi, geolokasi, serta RPC PostgREST untuk klinik terdekat.',
        short: 'FCM + inbox · geolokasi · PostgREST RPC',
      },
    ],
    featureAreasTitle: 'AREA FITUR & STRUKTUR APLIKASI · SEDANG BERJALAN',
    featureAreas: [
      'Onboarding',
      'Auth',
      'Beranda',
      'Pencarian dokter',
      'Booking',
      'Profil',
      'Klinik terdekat',
      'Pengaturan',
      'Notifikasi FCM',
    ],
    currentFocus: {
      label: 'FOKUS SAAT INI',
      title: 'Pengembangan berkelanjutan',
      note: 'Beberapa fitur dan bagian masih memakai data dummy.',
    },
  },
  overview: {
    eyebrow: '01 / RINGKASAN',
    title: 'Masalah & solusi',
    paragraph:
      'Health Pal adalah proyek pribadi Flutter yang berfokus pada implementasi antarmuka aplikasi dari desain Figma dengan Supabase dan Firebase. Proyek ini masih berjalan: beberapa fitur dan bagian saat ini memakai data dummy sementara struktur aplikasi dan UI terus dikembangkan.',
    brief: {
      title: 'BRIEF',
      text: 'Mengubah desain antarmuka Figma menjadi aplikasi Flutter yang berfungsi, dengan struktur jelas yang bisa bertumbuh seiring penambahan fitur.',
      basis: 'Dasar: ringkasan proyek pribadi.',
    },
    approach: {
      title: 'PENDEKATAN',
      text: 'Membangun layar mobile dengan Flutter serta Supabase dan Firebase di belakang antarmuka. Fitur diimplementasikan bertahap, data dummy dipertahankan saat backend belum siap, dan struktur disempurnakan seiring pertumbuhan aplikasi.',
      basis: 'Dasar: catatan proyek + struktur repositori.',
    },
  },
  capabilities: {
    eyebrow: '02 / KAPABILITAS',
    title: 'Fitur utama',
    lead: 'Area yang sedang dikerjakan di seluruh aplikasi; beberapa layar masih memakai data dummy.',
    items: [
      { number: '01', text: 'Onboarding carousel 3 slide' },
      {
        number: '02',
        text: 'Autentikasi: sign in, sign up, lupa password, dan membuat profil',
      },
      {
        number: '03',
        text: 'Beranda dengan sapaan, banner, kategori cepat, dan kartu janji temu mendatang',
      },
      { number: '04', text: 'Pencarian dokter, filter, dan detail dokter' },
      { number: '05', text: 'Booking: buat, riwayat, detail, dan batal' },
      { number: '06', text: 'Profil: lihat, edit, dan favorit' },
      { number: '07', text: 'Klinik terdekat memakai lokasi perangkat dan RPC PostgREST' },
      {
        number: '08',
        text: 'Pengaturan: menu, bantuan, ketentuan, dan state offline/tanpa internet',
      },
      { number: '09', text: 'Notifikasi push: FCM dan inbox dalam aplikasi' },
    ],
  },
  architecture: {
    eyebrow: '03 / DI BALIK LAYAR',
    title: 'Stack & arsitektur',
    lead: 'Dari pubspec.yaml, README, dan tata letak source lib/.',
    coreStack: ['Flutter', 'Dart', 'Supabase', 'Firebase'],
    alsoInRepo: [
      'Dart SDK ^3.10.4',
      'flutter_bloc + Cubit',
      'go_router (StatefulShellRoute)',
      'Supabase (PostgreSQL, Auth, Storage, Postgres RPC)',
      'Firebase Cloud Messaging',
      'injectable + get_it',
      'freezed + json_serializable',
      'geolocator + PostgREST RPC',
      'shared_preferences',
      'skeletonizer + iconsax',
      'image_picker + url_launcher',
    ],
    implementationTitle: 'RINGKASAN IMPLEMENTASI',
    implementation: [
      {
        number: '01',
        title: 'Feature-first Clean Architecture',
        description:
          'Setiap fitur memiliki lapisan data (datasource, model, repository), domain (entity, kontrak repositori, use case), dan presentation (bloc/cubit, halaman, widget). Dependensi mengarah ke dalam menuju domain.',
      },
      {
        number: '02',
        title: 'State & error',
        description:
          'Cubit/Bloc dengan sealed state class, pengembalian Result<T>, dan konversi Failure di batas repositori.',
      },
      {
        number: '03',
        title: 'Batas backend',
        description:
          'Supabase adalah satu-satunya backend: PostgREST untuk CRUD sederhana, fungsi Postgres RPC (create_appointment, cancel_appointment) untuk transaksi atomik atau multi-langkah; skema PostgreSQL mencakup RLS dan index.',
      },
      {
        number: '04',
        title: 'Layanan platform',
        description:
          'GoRouter StatefulShellRoute untuk navigasi bawah yang persisten; notifikasi FCM dan inbox dalam aplikasi; geolokasi + RPC PostgREST untuk klinik terdekat; wiring injectable/get_it.',
      },
      {
        number: '05',
        title: 'Dokumentasi',
        description:
          'docs/ mencakup BRD, PRD, kontrak API, ERD, user flow, 21 wireframe per halaman, 12 dokumen TDD, dan audit sprint (menurut README).',
      },
    ],
  },
  evidence: {
    eyebrow: '04 / BUKTI',
    title: 'Ketersediaan & bukti',
    lead: 'Apa yang dipublikasikan repositori — dan apa yang tidak.',
    stats: [
      { value: 'Sedang berjalan', label: 'STATUS SAAT INI' },
      { value: '331', label: 'KOMIT' },
      { value: '≈ 892 KB', label: 'DART SOURCE (LIB/)' },
      { value: 'Flutter + Supabase', label: 'CORE STACK' },
    ],
    notPublishedTitle: 'TIDAK DIPUBLIKASIKAN DI REPO',
    notPublished: [
      'Screenshot — belum dipublikasikan',
      'Demo live — belum ada yang dipublikasikan',
      'Cakupan — sedang berjalan; fitur terus berkembang',
    ],
    documentsTitle: 'YANG DIDOKUMENTASIKAN REPO',
    documents: [
      'Kebutuhan bisnis & produk (BRD, PRD)',
      'Kontrak API, ERD dengan RLS dan index',
      'User flow dan 21 wireframe per halaman',
      '12 dokumen technical design',
      'Audit sprint dan progress tracker',
      'Test — 332 test, ~50% tracked coverage (dokumen sprint, Jul 2026)',
    ],
    snapshotNote:
      'Snapshot 21 Des 2026. Belum ada screenshot UI yang dipublikasikan; halaman ini mendokumentasikan proyek secara jujur.',
    source: {
      title: 'SUMBER & TRANSPARANSI',
      lead: 'Satu repositori publik. Tanpa demo live.',
      repo: { label: 'GitHub · health_pal ↗', href: site.healthPalRepoUrl },
      demoNote: 'Belum ada demo live',
      repoNote: 'github.com/fahrezahaydar/health_pal · dibaca 21 Des 2026',
    },
    projectNotes: {
      title: 'CATATAN PROYEK',
      items: [
        { label: 'Jenis', value: 'Proyek pribadi · Sedang berjalan' },
        {
          label: 'Status',
          value:
            'mengimplementasikan desain Figma di Flutter; beberapa fitur dan bagian masih memakai data dummy.',
        },
      ],
    },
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
        meta: '03 · WEB · SELESAI',
        name: 'Nutritionist Website',
        description: 'Satu desain Figma diimplementasikan dengan Next.js, SvelteKit, dan Jaspr.',
        cta: { label: 'Lihat Proyek →', href: '/projects/nutritionist-website' },
      },
    ],
  },
};
