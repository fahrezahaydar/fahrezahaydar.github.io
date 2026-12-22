# Content Decisions & Glossary — Portfolio Fahreza Haidar Avif

> **Status:** Draf M2 selesai (21 Des 2026). **Copy ID belum disetujui** — menunggu review pemilik proyek (P3, hard gate G2).
> **Sumber:** `PLANNING.md` §7, hasil Grill Me + Grill with Docs, ekstraksi 40 frame FigCraft yang divalidasi ke 40 PNG final, dan fact-check 4 repo publik (21 Des 2026).

---

## 1. Source of truth (G3)

1. **Copy yang ter-render di 40 PNG final** = sumber EN untuk semua string yang terlihat.
2. **JSON (`portfolio.final-content.json`)** = sumber fakta/data yang tidak di-render di frame (identitas, URL/social, data pendidikan/pengalaman, `career`, link project).
3. **README** superseded bila berbeda dengan frame.
4. **Text dump mentah FigCraft bukan sumber konten (I-10):** prop instance di `document.json` bisa stale. Ekstraksi M2 hanya mengambil karakter node teks yang ter-resolve dan memverifikasinya ke PNG. Contoh prop stale yang **tidak** ikut: `X / Twitter ↗`, `hello@example.com →`, "Three sample case studies…", kartu Blog lama di frame Resume/About, `TypeScript/React/Node.js/tRPC/Prisma/Redis` di toolkit Home.
5. Semua perbedaan yang ditemukan dicatat di dokumen ini dengan frame id.

## 2. Koreksi konten EN yang diterapkan (disetujui di Grill Me)

| ID  | Item                        | Sebelum (frame)                           | Sesudah (konten)                                                                                                                   |
| --- | --------------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| I-1 | Header Nutritionist         | `CASE STUDY 03 / 05 · GITHUB-VERIFIED`    | `CASE STUDY 03 / 03 · PERSONAL PROJECT`                                                                                            |
| I-2 | Weatherly project status 03 | `Source — public repository on GitHub.`   | `Source — repository not published yet.`                                                                                           |
| I-3 | Resume experience header    | `2022 — Present` / `3 roles`              | `Sep 2025 — Present` / `3 roles since 2022`                                                                                        |
| I-6 | Objek `career`              | tanpa slot di frame                       | tetap di JSON, tidak dirender                                                                                                      |
| —   | Copyright footer            | `© 2026 …` hardcode (di frame)            | dihitung saat build di komponen footer (`© {year} …`)                                                                              |
| —   | About (G3)                  | JSON `titleEn`/`englishStory` berbeda     | heading + 3 paragraf prosa + pull quote dari frame Desktop (`1596`)                                                                |
| —   | Weatherly related card      | frame hanya menampilkan judul + deskripsi | ditambah `meta: 03 · WEB · COMPLETED` dan CTA `View Project →` agar konsisten dengan kartu terkait lain (disetujui saat review M2) |

## 3. Koreksi klaim dari fact-check repo (21 Des 2026)

### Health Pal (`health_pal`, default branch `master`, 331 commit, `lib/` 248 file / 891.619 B, 65 file test / 332 test / ~50,4% tracked coverage)

| Klaim lama (frame Desktop `7891`)                               | Konten sekarang                                                                                                |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `100+ COMMITS ON MAIN`                                          | `331` / `COMMITS`                                                                                              |
| `≈ 935 KB DART SOURCE`                                          | `≈ 892 KB` / `DART SOURCE (LIB/)`                                                                              |
| `Flutter 3.10.3`                                                | `Dart SDK ^3.10.4`                                                                                             |
| `skeletonizer + lottie + iconsax`                               | `skeletonizer + iconsax`                                                                                       |
| `Supabase (PostgreSQL, Auth, Storage, Edge Functions)`          | `Supabase (PostgreSQL, Auth, Storage, Postgres RPC)`                                                           |
| `Edge Functions for atomic or multi-step transactions`          | `Postgres RPC functions (create_appointment, cancel_appointment) for atomic or multi-step transactions`        |
| `PostGIS RPC` (klaim di audit)                                  | RPC `get_nearby_clinics` memakai SQL Haversine (tidak disebut PostGIS)                                         |
| `Cubit/Bloc with sealed Freezed states`                         | `Cubit/Bloc with sealed state classes`                                                                         |
| `Push notifications: FCM, deep links and in-app inbox`          | `Push notifications: FCM and in-app inbox`                                                                     |
| Architecture layer SERVICES                                     | `FCM notifications and in-app inbox, geolocation and a PostgREST RPC for nearby clinics.` (deep links dihapus) |
| Mobile layer summaries                                          | disesuaikan: `Postgres · RLS · Auth · Storage · Postgres RPC`; `FCM + inbox · geolokasi · PostgREST RPC`       |
| `Test coverage — deferred … 0%` (2 baris) + baris "still basic" | dihapus; ditambah `Tests — 332 tests, ~50% tracked coverage (sprint progress, Jul 2026)` di daftar dokumen     |
| Nomor fitur duplikat (`03` dua kali)                            | direnumber `01`–`09`                                                                                           |
| Eyebrow `03 / EVIDENCE` (duplikat dengan `03 / UNDER THE HOOD`) | direnumber `04 / EVIDENCE`                                                                                     |

Dipertahankan (terverifikasi): 21 page wireframe + 1 component wireframe, 12 TDD docs, sprint audits, feature-first Clean Architecture, RLS 10 tabel + index, layar fitur (onboarding 3-slide via PageView, auth, home, doctor search, booking, profile, nearby clinics, settings), tanpa screenshot/live demo, `go_router (StatefulShellRoute)`.

### Nutritionist Website (3 repo publik, 3 demo live HTTP 200, 19 rute konten + 404)

| Klaim lama (frame Desktop `8501`)                                                                     | Konten sekarang                                                                    |
| ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `SvelteKit 5` (implementasi, core stack, detail, judul repo `SvelteKit 5 rebuild`, overview approach) | `SvelteKit 3` (`@sveltejs/kit 3.5.0` + Svelte 5.60.2)                              |
| `TypeScript shared across the three builds`                                                           | `TypeScript in Next.js and SvelteKit; Dart in Jaspr`                               |
| `Responsive mobile drawer with focus handling and Escape close`                                       | `Responsive mobile drawer; focus handling + Escape close in Next.js and SvelteKit` |
| Eyebrow `03 / EVIDENCE` (duplikat)                                                                    | `04 / EVIDENCE`                                                                    |
| Kredit desain hanya teks                                                                              | teks + **tautan** ke halaman template Figma komunitas                              |

Dipertahankan: `7 + 12 PAGES + BLOG ARTICLES` (19 rute konten + 404; jangan tulis "21 pages"), Next 16.5.0/React 19.3.1, Jaspr 0.23.5, Tailwind 4.3.5, 3 demo live, daftar fitur, license note "tidak ada LICENSE file / GitHub metadata", kredit "Fahreza Haydar" sesuai README. Angka bundle/Lighthouse dari `COMPARISON.md` **tidak** dikutip (self-reported).

### Snapshot & verifikasi ulang (P4)

- Snapshot date dipertahankan **21 Dec 2026 / 21 Des 2026** — verifikasi repo dilakukan hari ini (21 Des 2026), jadi belum ada perubahan tanggal.
- Semua 3 demo live dicek HTTP 200 pada 21 Des 2026.

## 4. Perbedaan Desktop vs Mobile frames (temuan ekstraksi)

Frame Desktop Dark = Desktop Light (identik), Mobile Dark = Mobile Light (identik), tetapi beberapa halaman punya copy Mobile yang lebih lama/different dari Desktop:

| Halaman                                                | Perbedaan                                                                                                                               | Keputusan                                                                                                                                                            |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| About (`1596` vs `1769`)                               | Mobile memakai copy lama: judul "Software engineer & builder.", intro & 3 paragraf berbeda, tanpa pull quote                            | **Copy Desktop dipakai untuk kedua breakpoint** (sesuai keputusan Q8/Q3); Mobile hanya beda layout                                                                   |
| Health Pal (`7891` vs `8055`)                          | Mobile punya label/panel arsitektur lebih singkat + teks lama (`Edge Functions`, `deep links`, `go_router` dll.); Desktop lebih lengkap | Copy Desktop + field `architectureView.layers[].short` (dari Mobile, **sudah dikoreksi** klaimnya) untuk layout ringkas; `architectureView.snapshotNote` dari Mobile |
| Nutritionist (`8501` vs `8665`)                        | Mobile punya copy lama (`SvelteKit 5`, `TypeScript (2023)`, kalimat tentang photographer portfolio, dll.)                               | **Copy Desktop dipakai**; string Mobile lama tidak dipakai (dan akan ditolak validator bila muncul)                                                                  |
| Contact (`3280` vs `3381`)                             | Sama; urutan ekstraksi node sedikit berbeda                                                                                             | Copy Desktop + nilai field dari props instance (`Your name`, `Email address`, dll.) yang cocok dengan PNG                                                            |
| Home/Projects/Experience/Resume/Weatherly/Testimonials | Identik secara isi (hanya layout/varian label kecil)                                                                                    | Copy Desktop                                                                                                                                                         |

Catatan: frame Mobile lama di FigCraft **tidak diubah** (file desain read-only); perbedaan ini murni log keputusan konten.

## 5. Ketidakkonsistenan kecil yang dipertahankan (perlu keputusan pemilik nanti)

1. **Label kartu project** — Home: Health Pal `01 — Personal work · Ongoing`, Weatherly/Nutritionist `… Personal project …`; Projects: ketiganya `Personal work`. Dipertahankan persis sesuai frame; disarankan diseragamkan menjadi "Personal project" saat review ID/EN.
2. **Urutan/jumlah "Currently Learning"** — About: 2 item; Experience: 3 item (menambah "Testing & QA fundamentals"). Dipertahankan per halaman.
3. **Toolkit Home vs About** — kategori & isi sedikit berbeda (Home: `Product & craft`; About: `Tools & practice` + `Ownership`; urutan backend berbeda). Dipertahankan per halaman.
4. **Link kartu "At a glance" Resume** — Experience & Education → `/experience`; Skills → `/about` (frame tidak mengekspos URL; divalidasi di M4–M5).
5. **CTA anchor** — Home "View selected work" → `#selected-work`; Nutritionist "View 3 repositories" → `#repositories`.
6. **Kredit "Fahreza Haydar"** — mengikuti isi README 3 repo apa adanya (P7: perbaikan README repo eksternal opsional, di luar proyek).

## 6. Glosarium ID (dipakai konsisten di `src/content/id` + `src/messages/id.json`)

| English                     | Bahasa Indonesia              |
| --------------------------- | ----------------------------- |
| Selected work               | Karya pilihan                 |
| View project / View Project | Lihat proyek / Lihat Proyek   |
| View all projects           | Lihat semua proyek            |
| Ongoing                     | Sedang berjalan               |
| Completed                   | Selesai                       |
| Open to opportunities       | Terbuka untuk peluang         |
| Read-only snapshot          | Snapshot baca-saja            |
| Problem & solution          | Masalah & solusi              |
| Key features                | Fitur utama                   |
| Stack & architecture        | Stack & arsitektur            |
| Availability & evidence     | Ketersediaan & bukti          |
| Source & transparency       | Sumber & transparansi         |
| Source & repositories       | Sumber & repositori           |
| License, credits & team     | Lisensi, kredit & tim         |
| Related projects            | Proyek terkait                |
| Preview coming soon         | Pratinjau segera hadir        |
| How I work                  | Cara saya bekerja             |
| How I approach the work     | Cara saya menyikapi pekerjaan |
| Continuous Learning         | Pembelajaran Berkelanjutan    |
| Currently Learning          | Sedang Dipelajari             |
| At a glance                 | Sekilas                       |
| Contact Me                  | Hubungi Saya                  |

**Baseline gaya (G2):** self-reference "saya"; label UI netral/imperatif; "Anda" hanya bila perlu; nama stack, istilah teknis, nama perusahaan/sekolah, dan nama peran resmi (Junior Software Engineer, Laboratory Teaching Assistant, Data Analyst) tetap Inggris; nama bulan mengikuti locale (`Sekarang`, `Agu`, `Des`).

## 7. Status hard gate ID (G2/P3)

- **Draf ID lengkap** tersedia di `src/content/id/*.ts` dan `src/messages/id.json` (727 string konten + 75 string UI, paritas struktur dengan EN divalidasi `scripts/validate-content.mjs`).
- **Belum disetujui.** Pemilik proyek review ±48 jam; boleh edit file langsung atau memberi komentar satu pass. Sampai disetujui, konten `/id` **tidak boleh dianggap final/di-publish sebagai halaman final**.
- Jika ada perubahan EN setelah review dimulai, catat di sini dan sinkronkan ID.

## 8. Validasi otomatis (M2)

`npm run validate:content` (`scripts/validate-content.mjs`) memeriksa:

- Validitas Zod `site`, bundle EN, bundle ID (schema di `src/content/schema.ts`, zod devDependency).
- Paritas struktur EN ↔ ID dan messages EN ↔ ID (key, panjang array, tipe).
- Tidak ada string kosong.
- Semua href internal ada di daftar route/anchor sah; href eksternal wajib `https://`; tidak ada link repo Weatherly.
- Link wajib ada: GitHub, LinkedIn, Instagram, email, `health_pal`, 3 repo + 3 demo Nutritionist, `COMPARISON.md`, template credit Figma.
- 37 pola terlarang (fitur yang di-skip, prop stale FigCraft, klaim lama yang ditolak).
- Fakta hasil koreksi wajib muncul (331, ≈ 892 KB, 332 tests, SvelteKit 3, Dart SDK ^3.10.4, Postgres RPC, Sep 2025 — Present/Sekarang, 3 roles/peran since/sejak 2022, repository not published yet, CASE STUDY/STUDI KASUS 03 / 03).

## 9. Aset & OG (M5g)

- Ikon/favicon dibuat dari mark `//` (midnight blue + gradient biru) oleh `scripts/prepare-images.mjs`; 8 OG image 1200×630 di-generate script yang sama ke `public/images/og/`.
- Teks OG: eyebrow/title diambil dari konten (`home.hero`, `caseStudies.*.header`); subtitle default = `role — core stack`, subtitle case study = ringkasan faktual 1 kalimat di `OG_SUBTITLES` dalam script (Belum di-review pemilik sebagai copy final — dapat disesuaikan saat review P3).
- Raw 5 screenshot tetap hanya di `docs/reference/project-assets/`; hasil olahan AVIF/WebP ada di `public/images/projects/nutritionist/`.

## 10. Tindakan terbuka

- **P3** — review & setujui copy ID (pemilik proyek).
- **P2** — konfirmasi lisensi template Figma (launch gate; fallback artwork CSS).
- **P4** — refresh snapshot date bila repo berubah sebelum launch (saat ini 21 Des 2026 = tanggal verifikasi).
- **Keputusan kecil §5** — label kartu "Personal work" vs "Personal project" dan target link kartu Resume (bisa diselesaikan saat review ID atau M4–M5).
