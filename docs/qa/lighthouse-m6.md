# QA Report — M6 (SEO, Accessibility, Performance)

> Tanggal: 22 Des 2026 · Build: static export `out/` (Next.js 16.5.3) · Lokal: `scripts/serve-out.mjs` di `http://127.0.0.1:4173`
> Lighthouse: **13.9.1** (mobile default preset, throttling default) · Chromium headless 159

## 1. Lighthouse manual (mobile)

Target launch (PLANNING §10.1): **Performance ≥ 90**, **Accessibility / Best Practices / SEO ≥ 95**.

| Halaman                                             | Performance | Accessibility | Best Practices | SEO | FCP   | LCP   | TBT   | CLS | Speed Index |
| --------------------------------------------------- | ----------- | ------------- | -------------- | --- | ----- | ----- | ----- | --- | ----------- |
| Home EN `/en/`                                      | **99**      | 100           | 100            | 100 | 1.7 s | 1.7 s | 40 ms | 0   | 1.7 s       |
| Home ID `/id/`                                      | **99**      | 100           | 100            | 100 | 1.7 s | 1.7 s | 40 ms | 0   | 1.7 s       |
| Projects EN `/en/projects/`                         | **100**     | 100           | 100            | 100 | 1.5 s | 1.5 s | 40 ms | 0   | 1.5 s       |
| Case study Health Pal EN `/en/projects/health-pal/` | **98**      | 100           | 100            | 100 | 1.8 s | 1.8 s | 40 ms | 0   | 1.8 s       |
| Contact EN `/en/contact/`                           | **100**     | 100           | 100            | 100 | 1.5 s | 1.5 s | 40 ms | 0   | 1.5 s       |

All targets met (tertinggi: Performance 98–100, kategori lain 100).

### Findings & perbaikan

- **Projects Accessibility 98 → 100:** Lighthouse `heading-order` (kartu project memakai `<h3>` tanpa `<h2>` induk di halaman Projects). Diperbaiki: `ProjectCard` menerima `headingLevel` (`h3` di Home di bawah SectionHeading `h2`; `h2` di Projects). Re-run Lighthouse Projects → 100/100/100/100. Test `e2e/projects.spec.ts` disesuaikan (level heading 2).
- **Unused JavaScript (informational, 0.5):** chunk runtime Next.js/React — tidak menurunkan skor Performance (98–100); tidak ada tuning tambahan yang diperlukan saat ini.
- **LCP 1.5–1.8 s, CLS 0, TBT 40 ms** — berada di bawah budget (LCP < 2,5 s, CLS < 0,05, INP/TBT < 200 ms).
- Font: 2 woff2 (Inter variable 48 KB + Space Grotesk 700 13 KB) ≈ 61 KB < budget 120 KB. CSS total ±37 KB raw (≈ beberapa KB gzip). Tidak ada third-party script.

## 2. Aksesibilitas

- **Otomatis (axe-core via Playwright):** 11 halaman × 2 locale × 2 tema (light/dark) = 44 kombinasi — **0 pelanggaran serious/critical** (tag WCAG 2.0/2.1/2.2 A/AA). Halaman: home, about, projects, experience, resume, contact, testimonials, weatherly, health-pal, nutritionist, preview.
- **Keyboard (Playwright E2E):** skip link fokusable pertama → `#main-content`; drawer mobile (focus trap, Esc, fokus kembali ke trigger, `inert`, scroll lock); filter project (`aria-pressed`, live region, dapat dioperasikan keyboard); contact form (error summary `role="alert"`, fokus ke field invalid pertama, error inline `aria-describedby`, status `aria-live`); theme & language switcher (tombol/link asli).
- **Invariants site-wide (20 halaman konten):** tepat satu `<h1>`, `<html lang>` sesuai locale, landmark `header/main/footer`, skip link sebelum header, meta referrer, semua link `target="_blank"` punya `rel="noopener noreferrer"`, semua `<img>` punya `alt` non-kosong.
- **Belum (manual, pemilik/M7):** uji pembaca layar spot check (VoiceOver/TalkBack/NVDA) dan spot-check browser (Safari/Firefox/iOS) — tidak dapat dijalankan otomatis di lingkungan ini.

## 3. SEO

- Metadata unik per halaman × locale: title absolut, description, canonical, hreflang `en`/`id`/`x-default`, OG title/description/url/locale/alternate, **OG image 1200×630 per halaman/locale** + `twitter:image` + `summary_large_image` (lihat `e2e/metadata.spec.ts`).
- **JSON-LD (`src/lib/jsonld.ts` + `e2e/seo.spec.ts`):**
  - Home: `WebSite` + `Person` + `ProfilePage` (`inLanguage`, `sameAs` GitHub/LinkedIn/Instagram, email).
  - About: `AboutPage` + `BreadcrumbList`; Projects: `CollectionPage` + `ItemList` 3 project + `BreadcrumbList`; Experience/Resume/Contact: `WebPage`/`ContactPage` + `BreadcrumbList` (nama breadcrumb mengikuti locale: Home/About vs Beranda/Tentang).
  - Case study: `WebPage` + project node + `BreadcrumbList` 3 level — Health Pal `SoftwareSourceCode` dengan `codeRepository` health_pal; Weatherly `CreativeWork` tanpa repository/demo; Nutritionist `CreativeWork` dengan `hasPart` 3 `SoftwareSourceCode` (3 repo + 3 demo).
  - Tidak ada `aggregateRating` / `review` / `ratingValue` di node mana pun; Testimonials (`noindex`) & `/preview` tanpa JSON-LD.
  - Script JSON-LD di-escape (`<` → `\u003c`).
- `sitemap.xml`: 18 URL terindeks (10 path × 2 locale minus root/404/Testimonials) + `xhtml:link` hreflang; `robots.txt`: allow all + sitemap; `manifest.webmanifest`: 3 ikon (192/512 any + 512 maskable), `start_url /en/`.
- Live crawl test: semua link internal di 20 halaman → 200; tidak ada link ke `/preview`.

## 4. Static checks & unit tests (launch gate #1–#2)

- `npm run check` (tsc --noEmit), `npm run lint` (ESLint 10 flat config), `npm run format:check` (Prettier + Tailwind plugin), `npm run validate:content` (727 string konten/locale + 80 string messages/locale, 37 pola terlarang, 13 link wajib) — semua lolos.
- `npm run test:unit` (Vitest 5.1.2, **20 test / 5 file**): schema Zod konten (valid EN/ID, negatif, paritas struktur, klaim terkoreksi), helper URL/metadata/OG, JSON-LD (tipe node, locale, breadcrumb, tanpa rating), logika filter project, validasi contact form + builder `mailto:`, helper tema + boot script.
- `npm run test:e2e` (Playwright 1.66.1, chromium): **111 test lolos** (shell/tema/bahasa/drawer, M4a–M4d halaman, M5a–M5f halaman & aset, metadata/OG/ikon, JSON-LD & invariants situs, axe 44 kombinasi).
