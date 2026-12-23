# Rencana Teknis — Website Portfolio Fahreza Haidar Avif

> **Status:** Planning revisi — **Grill Me + Grill with Docs**; disetujui pemilik 21 Des 2026 (P1). **Semua milestone M1–M7 selesai (21–22 Des 2026):** situs live di `https://portofolio.ejcrafts.web.id/` — custom domain GitHub Pages, `https://fahrezahaydar.github.io/` redirect ke sini (build final 26 halaman; 20 unit test Vitest + 117 test Playwright/axe; Lighthouse manual mobile 98–100 semua kategori; route `/preview` sudah dihapus). **Launch gate tersisa (milik pemilik):** P3 review & persetujuan copy ID, P2 konfirmasi lisensi template Figma, serta spot-check manual browser/screen-reader. Soft target launch **4 Januari 2027**.
> **Sumber acuan:** `README.md`, `portfolio.final-content.json`, file FigCraft `personal-portfolio-midnight-blue.figcraft`, 40 ekspor PNG final, `github-project-assets/`.
> **Versi terverifikasi (npm registry, 21 Des 2026):** Next.js 16.5.3 · React 19.3.1 · TypeScript **6.0.3** (pin; TS 7.1.2 di luar peer range `eslint-config-next@16.5.3`) · next-intl 4.17.4 · Tailwind CSS 4.3.5 · Node 24 LTS di CI (lokal 22.23.5 memenuhi semua engines) · Vitest 5.1.2 · Playwright 1.66.1 · axe 4.14.1 · Zod 4.6.7 · sharp 0.35.6 · `@lhci/cli` 0.18.0.
> **Label:** *Terverifikasi* = dicek ke dokumentasi resmi/registry/repo (21 Des 2026). *Rekomendasi* = pilihan yang disetujui, bukan klaim fakta. *Keputusan* = dikonfirmasi pemilik proyek.

---

## 0. Status Keputusan

### Keputusan terkonfirmasi (21 Des 2026)

| Kode | Item | Keputusan |
|---|---|---|
| D1 | Stack & arsitektur | **Disetujui** sebagai baseline teknis dan dokumen planning (P1, 21 Des 2026) — §2, §15. |
| D2 | Hosting, domain, repo | **GitHub Pages user site + custom domain**: repo publik `fahrezahaydar.github.io` → **`https://portofolio.ejcrafts.web.id/`** (subdomain `ejcrafts.web.id` di IDCloudHost via CNAME → `fahrezahaydar.github.io`; apex `ejcrafts.web.id` belum dipakai; `public/CNAME`), `SITE_URL=https://portofolio.ejcrafts.web.id`, `BASE_PATH` kosong. Migrasi ke server sendiri direncanakan **setelah launch** — cukup ganti DNS A record ke IP server, domain & `SITE_URL` tetap; portabilitas lewat env `SITE_URL`/`BASE_PATH`. |
| D5 | Perilaku theme | Default ikuti `prefers-color-scheme`; toggle manual menyimpan pilihan eksplisit di `localStorage` (`fha-theme`); **tanpa opsi "system" di UI**; sinkron antar-tab via event `storage`; boot script inline mencegah flash. |
| D9 | Koreksi konten | Disetujui — §7.2 (I-1, I-2, I-3, I-6, copyright build-time, About copy dari frame) dan §7.3 (koreksi klaim I-5). |
| D10 | Aset | Pakai ulang 5 screenshot (1440×1100) + pipeline AVIF/WebP; kredit template Nutritionist dipertahankan **dan dijadikan tautan**; **konfirmasi lisensi template = launch gate milik pemilik proyek** (fallback: artwork CSS); 8 OG image; favicon/ikon/manifest dari mark `//`; font self-host OFL. |
| D11 | Resume & print | Halaman Resume = ringkasan/overview; tanpa download CV; **tanpa print stylesheet saat launch** (opsional pasca-launch). |
| D12 | Elemen non-desain | Disetujui dibuat dari token/komponen FigCraft: drawer mobile terbuka, UI filter, state form, 404, layout tablet. |
| D14 | Scope lock | Dikunci sesuai daftar §9 (in-scope launch vs skip/post-launch). |
| G1 | Target & definisi launch | **Soft target: 2 minggu (14 hari) sejak persetujuan 21 Des 2026 → indikatif 4 Jan 2027.** Launch = 8 halaman konten EN+ID live di URL produksi, contact berfungsi, SEO basics, a11y smoke, guardrail konten. Visual-regression CI, Lighthouse CI gates, hardening header/CSP → pasca-launch. |
| G2 | Gate konten ID | **Hard gate.** EN freeze di M0; draf ID + glosarium dikirim ~hari ke-4; pemilik proyek review ~48 jam; tidak ada publikasi `/id` tanpa persetujuan; bila review lewat hari ke-10 → diskusi eksplisit (geser launch vs opsi lain), **tanpa fallback EN-only senyap**. |
| G3 | Source of truth konten | Copy yang **ter-render di 40 PNG final** adalah sumber EN untuk semua string yang terlihat; JSON hanya untuk fakta/data terstruktur yang tidak di-render + link; README superseded bila berbeda; ID diterjemahkan dari copy frame EN. Ketidakcocokan dicatat di `docs/content-decisions.md` dengan frame id. |
| G4 | Perilaku interaksi | Preferensi bahasa disimpan hanya saat klik switcher; filter project **tanpa sinkronisasi query URL**; kontrak form `mailto:` sesuai §8; copyright dihitung saat build; link eksternal `target="_blank"` + `rel="noopener noreferrer"`; motion menghormati `prefers-reduced-motion`. |
| G5 | Quality bar launch | Launch gates & post-launch deferred sesuai §10; Lighthouse manual: Performance ≥ 90, A11y/SEO/Best Practices ≥ 95; axe 0 serious/critical; browser floor §2. |
| G6 | Baseline teknis terverifikasi | Versi & pin §2/§15; TypeScript 6.0.3; ESLint CLI + flat config; Node 24 LTS di CI (`engines >=22.22.2`); browser floor Chrome/Edge 111+, Firefox 128+, Safari/iOS 16.4+; pola static i18n diputuskan di spike M1: **`setRequestLocale`** (karena `next/root-params` tidak tersedia saat root layout pass-through untuk `/`; lihat §4); `cacheComponents: false`; `dynamicParams = false`; GitHub Pages tanpa custom response header (hanya meta referrer saat launch). |
| G7 | Kebijakan klaim | Tidak ada metrik/klaim tanpa bukti yang dicetak; klaim yang tidak tercakup koreksi §7.3 dihapus, bukan dilunakkan; snapshot date di-refresh saat M2 content freeze. |
| P1 | Persetujuan dokumen planning | **Disetujui pemilik proyek 21 Des 2026** — M1 boleh dimulai; soft target launch 4 Jan 2027. |

### Belum dikonfirmasi / tindakan terbuka

| Kode | Item | Pemilik | Catatan |
|---|---|---|---|
| P2 | Konfirmasi lisensi/ketentuan template Figma Nutritionist & hak tampil screenshot (launch gate) | Pemilik proyek | Halaman Figma memblokir fetch otomatis (403); jika tidak bisa dikonfirmasi → pakai artwork CSS, bukan screenshot. |
| P3 | Review & persetujuan seluruh copy ID (launch gate) | Pemilik proyek | **Draf lengkap tersedia (21 Des 2026):** `src/content/id/*.ts`, `src/messages/id.json`, glosarium `docs/content-decisions.md` §6. SLA 48 jam; keputusan hari 10 bila terlambat; belum boleh dianggap final sampai disetujui. |
| P5 | Waktu & detail migrasi ke server sendiri (pasca-launch) | Pemilik proyek | Ditunda; arsitektur tetap portabel. |
| P6 | URL repo Weatherly | Pemilik proyek | Tetap skip sampai diputuskan; tidak ada link repo di launch. |
| P7 | Perbaikan typo kredit "Fahreza Haydar" di README 3 repo eksternal | Opsional, di luar proyek | Kredit di halaman mengikuti isi README apa adanya. |

---

## 1. Ringkasan Proyek & Temuan Audit Referensi

Portfolio personal **Fahreza Haidar Avif** — Software Engineer (Junior), Indonesia. 8 halaman konten (10 path per locale karena 3 case study), dwibahasa ID/EN, Dark/Light theme, arah visual *Minimalist & Clean, Corporate & Refined*, Midnight Blue + Electric Blue, tanpa foto pribadi (monogram `FH`/`FHA`, wordmark `//`).

Temuan dari audit referensi:

1. **Konten `portfolio.final-content.json` belum lengkap.** JSON memuat identitas, hero, about (EN/ID), skills, experience, education, ringkasan 3 project, contact, social, career. Namun **copy 3 case study, navbar/footer, label section, kategori toolkit, "Currently learning", isi halaman Resume, Contact, dan Testimonials hanya ada di frame FigCraft** — sekitar **433 string unik (1.980 text node)** di 40 frame final. Copy tersebut harus diekstrak, divalidasi terhadap PNG final (lihat I-10), lalu diverifikasi.
2. **Design system lengkap di FigCraft:** 47 variabel warna (`Theme`: mode Dark & Light), 24 variabel `Scale` (spacing 4–120, radius 8–24/999, container 1200, margin desktop 120, mobile 20, gutter 24, prose 680, narrow 1040), 20 text style, 44 style termasuk paint & effect. File `.figcraft` adalah ZIP berisi `document.json` + 19 gambar.
3. **Aset raster yang dipakai di frame final hanya 5 screenshot**, semuanya dari `github-project-assets/`: `nextnutri-home`, `nextnutri-pricing`, `svelte-home`, `svelte-team`, `jaspr-home` — terverifikasi ada, masing-masing **1440×1100**, dan ketiga demo live Nutritionist mengembalikan HTTP 200 (21 Des 2026). Hero, kartu Health Pal/Weatherly, diagram arsitektur, banner kontak seluruhnya artwork vektor/CSS (Signal, Atlas, Orbit). Tidak perlu foto.
4. **Precedent stack di repo lain** (`next_photograher_portofolio`): Next.js 16.5.0, React 19.3.1, TypeScript ^5, Tailwind v4.3.5, static export, `trailingSlash: true`, `images.unoptimized`, env `BASE_PATH`/`SITE_URL`, Node 22 di CI, deploy GitHub Pages **project site**. Rencana ini mengikuti pola yang sama dengan koreksi terverifikasi: user site tanpa `BASE_PATH`, TypeScript 6.0.3, Node 24 LTS di CI, next-intl, pin versi eksplisit (§2).
5. **Isu yang ditemukan & penyelesaiannya:**

| ID | Temuan | Keputusan / Penyelesaian |
|---|---|---|
| I-1 | Label Nutritionist di FigCraft: `CASE STUDY 03 / 05 · GITHUB-VERIFIED` | Diganti `CASE STUDY 03 / 03 · PERSONAL PROJECT` (konsisten dengan `01 / 03` dan `02 / 03`). |
| I-2 | Halaman Weatherly menulis `Source — public repository on GitHub`, padahal link repo di-skip | Ditulis ulang: `Source — repository not published yet.` |
| I-3 | Resume menampilkan `EXPERIENCE 2022 — Present · 3 roles`, sedangkan Imperial Healthtech Sep 2025 – Present | Diganti `Sep 2025 — Present` + subjudul `3 roles since 2022` (faktual, tidak mengesankan 4 tahun pengalaman SWE). |
| I-4 | Data ID belum lengkap: `about.titleId` berbahasa Inggris, story ID 2 paragraf (EN 3 di JSON / frame lebih panjang), case study belum ada ID | Seluruh ID di-draft dari copy frame EN (About: 3 paragraf prosa + pull quote) + glosarium; review & approval pemilik = hard gate G2. |
| I-5 | Case study memuat klaim teknis/metrik spesifik | Diverifikasi ke 4 repo publik (21 Des 2026); koreksi lengkap di §7.3; klaim tanpa bukti dihapus. |
| I-6 | Objek `career` di JSON tidak punya tempat di frame final | Tetap disimpan di data, **tidak dirender** saat launch. |
| I-7 | State yang tidak didesain: UI filter project, menu mobile terbuka, validasi/sukses/error contact form, 404, layout tablet | Dibuat dari token & komponen yang ada (D12, §6). |
| I-8 | Halaman *Components* FigCraft stale (Footer masih ada "Blog" dan "X/Twitter") | Acuan hanya 40 frame final + variabel/style; bukan komponen lama. |
| I-9 | Hak tampil 5 screenshot Nutritionist (template Figma komunitas) dan teks kredit/lisensi | Kredit template dipertahankan + dijadikan tautan; konfirmasi lisensi = launch gate pemilik proyek (P2); fallback artwork CSS. |
| I-10 | Data teks mentah FigCraft memuat prop komponen stale yang **tidak terlihat di PNG final** (mis. `X / Twitter ↗`, `hello@example.com`, kartu Blog lama di frame Resume/About/Contact) | Ekstraksi copy wajib divalidasi terhadap 40 PNG final; aturan source of truth G3; **jangan** memakai text dump mentah sebagai konten. |

---

## 2. Stack & Arsitektur

| Area | Rekomendasi / Keputusan | Status verifikasi & alasan |
|---|---|---|
| Framework | **Next.js 16.5.3 (App Router) + React 19.3.1 + TypeScript 6.0.3 strict** | Terverifikasi (registry): `next@16.5.3` engines `node >=20.9.0`, peer React `^19`. TS **6.0.3** = 6.x terbaru; TS 7.1.2 (latest) di luar peer `eslint-config-next@16.5.3` (`>=4.8.4 <6.1.0`). `params`/`searchParams` async (wajib `await`). |
| Mode render | **Static export** (`output: 'export'`, `trailingSlash: true`, `images.unoptimized: true` sebagai pengaman) | Terverifikasi: fitur yang tidak didukung static export — Headers, Redirects, Rewrites, Proxy/middleware, ISR, Server Actions, default image loader, Route Handlers yang memakai Request. Route Handlers hanya `GET` + `export const dynamic = 'force-static'`; **`sitemap.ts`/`robots.ts`/`manifest.ts` selalu di-export statis**. |
| Styling | **Tailwind CSS 4.3.5** (`@tailwindcss/postcss`) + semantic CSS variables via `@theme inline`; tanpa `tailwind.config.js` | Terverifikasi: `@theme inline { --color-x: var(--x); }` + override `[data-theme="dark"]`; `@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));` untuk varian `dark:`; PostCSS hanya `@tailwindcss/postcss` (tanpa autoprefixer/postcss-import). |
| i18n | **next-intl 4.17.4** (static export) + modul konten bertipe per locale | Terverifikasi: peer `next ^16`, `react ^19`. Batasan static export: middleware/proxy tidak jalan, prefix locale wajib, negosiasi locale server tidak ada, `pathnames` terlokalisasi tidak didukung, static rendering wajib. Detail §4. |
| Font | **Self-host woff2** via `next/font/local` (Space Grotesk 700, Inter 400/500) + `OFL.txt` | Terverifikasi: opsi `src`, `weight`, `style`, `display` (default `swap`), `preload`, `fallback`, `adjustFontFallback`, `variable`, `declarations`. Tanpa request ke Google saat runtime. |
| Gambar | Script `sharp` 0.35.6 → AVIF/WebP responsif; komponen `<Picture>` sendiri (elemen `<picture>` + `<img>`) | Rekomendasi; tanpa image optimizer server; dimensi eksplisit; hemat payload. |
| Ikon & artwork | Inline SVG + komponen artwork CSS (Signal, Atlas, Orbit) | Rekomendasi; tanpa library ikon/animasi; ringan, ikut tema. |
| Validasi konten | Tipe TS + **Zod 4.6.7 (devDependency, build/test-only)** | Rekomendasi; script/validator tidak diimpor ke bundle client; gagal build jika struktur EN/ID tidak identik. |
| Testing | **Vitest 5.1.2** + `@testing-library/react` 16.3.3 + jsdom 31.3.0; **Playwright 1.66.1** + `@axe-core/playwright` 4.14.1; Lighthouse manual saat launch; `@lhci/cli` 0.18.0 pasca-launch | Terverifikasi (registry): Vitest 5 engines `^22.12 \|\| ^24 \|\| >=26`; axe engines `>=22.12`; jsdom 31 engines `^22.22.2 \|\| ^24.15 \|\| >=26`. |
| Tooling | **Node 24 LTS di CI** (`engines: >=22.22.2`; lokal 22.23.5 OK), npm, **ESLint 10.17.0** + `eslint-config-next` 16.5.3 flat config lewat **ESLint CLI** (`eslint .`; `next lint` sudah dihapus di Next 16), **Prettier 3.10.3** + `prettier-plugin-tailwindcss` 0.8.1 (`tailwindStylesheet: "./src/app/globals.css"`), TypeScript 6.0.3 | Terverifikasi (registry + docs Next 16): flat config `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`; ESLint 10 engines `^20.19 \|\| ^22.13 \|\| >=24`. |
| Hosting | **GitHub Pages user site + custom domain** — repo publik `fahrezahaydar.github.io`, URL **`https://portofolio.ejcrafts.web.id/`** (CNAME dari subdomain `ejcrafts.web.id`, `public/CNAME`); `SITE_URL=https://portofolio.ejcrafts.web.id`, `BASE_PATH=` kosong | Keputusan (D2, update 23 Des 2026). Migrasi ke server sendiri pasca-launch (P5) cukup ganti DNS. Alternatif tidak dipilih: Vercel, Cloudflare Pages. |
| Target browser | **Chrome/Edge 111+, Firefox 128+, Safari/iOS 16.4+**; functional check 2 versi terakhir | Terverifikasi: Next 16 = Chrome/Edge 111+, Firefox 111+, Safari 16.4+; Tailwind v4 = Chrome 111, Safari 16.4, Firefox 128 → ambil floor paling ketat. |
| Tidak dipakai | CMS, database, auth, UI kit, library animasi, analytics default, `next/image` optimizer, Cache Components | Tidak ada kebutuhan; menjaga bundle tetap kecil. |

**Prinsip arsitektur**

- Server Components secara default; client component hanya untuk: theme toggle, drawer mobile, filter project, contact form (plus provider next-intl untuk label di komponen client).
- Komponen tidak menyimpan copy (semua dari `src/content` & `src/messages`) dan tidak menulis hex langsung (semua dari token).
- Seluruh route `[locale]` di-prerender dengan `generateStaticParams`; `dynamicParams = false`; `cacheComponents: false` (Catatan terverifikasi: `dynamicParams = false` tidak tersedia bila Cache Components aktif).
- Root `/` adalah halaman redirect statis di `app/page.tsx`; **wajib ada root `app/layout.tsx`** (passthrough) — terverifikasi dari dokumentasi next-intl static export.
- Tidak ada middleware/proxy (tidak berjalan di static export); tidak ada `headers()`/`redirects()`/`rewrites()` di `next.config`.
- Konten yang di-skip tidak dirender sama sekali (bukan sekadar disembunyikan CSS).
- Tidak ada custom HTTP response header di GitHub Pages (terverifikasi via diskusi komunitas GitHub #54257/#199121); satu-satunya header-adjacent yang dipakai saat launch: `<meta name="referrer">`. CSP/HSTS menunggu server sendiri.

---

## 3. Struktur Folder (Usulan)

```
ej_portofolio/
├─ PLANNING.md              # dokumen ini
├─ README.md                # brief awal (sudah ada)
├─ AGENTS.md, opencode.json, skills-lock.json, .agents/skills/  # sudah ada (setup skill)
├─ docs/
│  ├─ agents/               # konfigurasi skill: issue-tracker.md (lokal markdown), triage-labels.md, domain.md
│  ├─ reference/            # salinan portfolio.final-content.json, mapping frame, catatan copy ID/EN
│  ├─ reference/exports/    # 40 PNG final (dev-only, tidak ikut build)
│  ├─ content-decisions.md  # log keputusan konten, koreksi klaim, glosarium ID
│  └─ qa/                   # checklist QA, laporan Lighthouse manual
├─ .scratch/<feature>/      # issue tracker lokal markdown (spec.md, issues/NN-slug.md) — lihat docs/agents/issue-tracker.md
├─ public/
│  ├─ favicon.ico, favicon.svg, apple-touch-icon.png, icons/ (192, 512, maskable)
│  ├─ .nojekyll
│  └─ images/
│     ├─ projects/nutritionist/*-{480,800,1200}.{avif,webp}
│     └─ og/*.png
├─ scripts/
│  ├─ prepare-images.mjs       # sharp: screenshot → AVIF/WebP, ikon, OG image
│  ├─ extract-design-copy.mjs  # one-off: FigCraft → draf konten (dev-only; output divalidasi ke PNG)
│  └─ validate-content.mjs     # paritas EN/ID, link terlarang, link wajib
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx            # root passthrough (wajib untuk root redirect page)
│  │  ├─ page.tsx              # redirect statis "/" (preferensi / bahasa browser) — noindex
│  │  ├─ not-found.tsx         # → out/404.html
│  │  ├─ globals.css           # token tema + @theme inline + base styles
│  │  ├─ robots.ts, sitemap.ts, manifest.ts   # metadata routes; selalu di-export statis
│  │  └─ [locale]/
│  │     ├─ layout.tsx         # <html lang>, font, provider, theme boot script, header/footer
│  │     ├─ page.tsx           # Home
│  │     ├─ about/page.tsx
│  │     ├─ projects/page.tsx
│  │     ├─ projects/[slug]/page.tsx
│  │     ├─ experience/page.tsx
│  │     ├─ resume/page.tsx
│  │     ├─ contact/page.tsx
│  │     └─ testimonials/page.tsx
│  ├─ components/
│  │  ├─ layout/    # SiteHeader, DesktopNav, MobileNav, ThemeToggle, LanguageSwitcher, SiteFooter, SkipLink, BrandMark
│  │  ├─ ui/        # Button (Primary/Secondary/Ghost/Inverse), Badge, SectionHeading, Tag, ArrowLink, SocialLink
│  │  ├─ artwork/   # SignalArtwork, AtlasArtwork, OrbitArtwork, ContactRings, Monogram
│  │  ├─ projects/  # ProjectCard (Feature/Atlas/Orbit), ProjectFilters, CaseStudySection, ArchitectureMap, RelatedProjects
│  │  ├─ sections/  # per-halaman (home, about, experience, resume, contact, testimonials)
│  │  └─ contact/   # ContactForm (client), FormField
│  ├─ content/
│  │  ├─ schema.ts  # tipe + validator (Zod, build/test-only)
│  │  ├─ site.ts    # identitas, email, URL, social (tidak tergantung locale)
│  │  ├─ en/        # home, about, projects, caseStudies/*, experience, resume, contact, testimonials, meta
│  │  └─ id/        # struktur identik
│  ├─ messages/     # en.json, id.json (UI chrome: nav, tombol, label status, validasi, aria-label)
│  ├─ i18n/         # routing.ts, navigation.ts, request.ts
│  ├─ lib/          # asset helper, seo/metadata, jsonld, theme, contact validation, cn
│  ├─ fonts/        # woff2 + OFL.txt
│  └─ tests/        # unit test (Vitest)
├─ e2e/             # Playwright spec
├─ .github/workflows/  # ci.yml + deploy.yml (GitHub Pages)
├─ .nvmrc           # 24 (CI); lokal 22.23.5 tetap memenuhi engines
└─ next.config.ts, tsconfig.json, eslint.config.mjs, postcss.config.mjs, prettier.config.mjs,
   playwright.config.ts, vitest.config.ts, lighthouserc.json (pasca-launch), .env.example, package.json
```

**Aturan penempatan komponen (mulai M4):**
- **Khusus satu halaman/route** → simpan di folder route-nya dalam folder privat `_components/` (tidak pernah menjadi route), mis. `src/app/[locale]/about/_components/`, `src/app/[locale]/projects/_components/`, `src/app/[locale]/experience/_components/`, `src/app/[locale]/_components/home/` untuk Home. Section/komponen yang hanya dipakai halaman itu wajib tinggal di sini.
- **Dipakai ≥ 2 halaman** → `src/components/` (`layout/`, `ui/`, `artwork/`, `sections/`, `projects/`).
- Semua komponen mengambil copy dari `src/content` / `src/messages`; tanpa copy hardcode dan tanpa hex mentah.
- M4 dikerjakan & di-commit per halaman: **M4a Home → M4b About → M4c Projects (+filter) → M4d Experience**; tiap halaman menggantikan `PageStub`-nya sendiri dan menambah test e2e/axe untuk halaman itu.

---

## 4. Strategi i18n (Indonesia / English)

- **Locale:** `en` (default, `x-default`) dan `id`. **Prefix selalu:** `/en/...` dan `/id/...`.
- **Root `/`:** halaman redirect statis (`app/page.tsx` + root `app/layout.tsx`) → preferensi tersimpan (`localStorage` key `fha-lang`) → jika tidak ada, bahasa browser (`navigator.languages`: `id*` → `/id`, lainnya `/en`) → fallback `<noscript>` meta refresh ke `/en`; halaman root di-`noindex`.
- **Preferensi bahasa hanya disimpan saat pengguna klik switcher**; kunjungan langsung ke `/en` atau `/id` tidak menimpa preferensi tersimpan.
- **next-intl 4.17.4 (Terverifikasi — static export):**
  1. Prefix locale wajib; tidak ada negosiasi locale di server (ditangani redirect `/`).
  2. `pathnames` terlokalisasi tidak dipakai → **slug sama untuk kedua bahasa** (`/id/projects/health-pal`).
  3. Static rendering wajib: `generateStaticParams` (di layout `[locale]` atau tiap page) + `dynamicParams = false`; `cacheComponents: false`.
  4. Tidak ada middleware/proxy. **Keputusan spike M1 (21 Des 2026): pola yang dipakai adalah `setRequestLocale(locale)`** di `[locale]/layout.tsx` dan setiap page (masih didukung next-intl 4.17.4). Alasan: `next/root-params` hanya menghasilkan getter `locale` bila segmen dinamis `[locale]` adalah root layout; static export kita membutuhkan root `app/layout.tsx` pass-through (`return children`) demi halaman redirect statis `/`, sehingga export `locale` tidak dihasilkan compiler (build gagal: "Export locale doesn't exist"). Root layout pass-through + `[locale]/layout.tsx` yang merender `<html lang>` terbukti bekerja. Validasi locale dengan `hasLocale` + `notFound()`.
  5. API saat ini: `defineRouting`, `createNavigation` (`Link`, `redirect`, `usePathname`, `useRouter`, `getPathname`), `getRequestConfig`, `getTranslations({locale, namespace})`, `NextIntlClientProvider` dengan `locale`/`now`/`timeZone` eksplisit agar tetap static.
  6. `generateMetadata` menerima `params` async; teruskan `locale` ke `getTranslations`.
- **Pemisahan konten:**
  - `src/content/{en,id}/` → konten halaman & case study (terstruktur, satu schema bersama).
  - `src/messages/{en,id}.json` → UI chrome bersama.
  - `src/content/site.ts` → fakta netral locale (nama, email, URL).
  - Tipe `Record<Locale, …>` + `validate-content.mjs` memastikan tidak ada field yang hilang; build gagal bila ID belum lengkap.
- **Language switcher:** dua tautan (`EN | ID`, bukan toggle JS), mempertahankan path saat ini, menandai locale aktif (`aria-current`), menyimpan preferensi saat diklik; `<html lang>` mengikuti locale.
- **Penerjemahan ID (hard gate G2):** EN dibekukan di M0 (setelah koreksi §7.2–§7.3); agent me-draft seluruh copy ID + glosarium dari **copy frame EN** (G3). Draf disimpan langsung di `src/content/id/` + `src/messages/id.json`; glosarium & pilihan istilah di `docs/content-decisions.md`. Pemilik proyek review ~48 jam dan dapat mengedit file langsung atau memberi komentar satu pass. **Tidak ada publikasi `/id` tanpa persetujuan.** Bila review belum selesai lewat hari ke-10 → diskusi eksplisit (geser launch vs opsi lain), tanpa fallback EN-only senyap.
- **Baseline gaya ID:** self-reference "saya"; label UI netral/imperatif; "Anda" hanya bila terpaksa; istilah teknis/nama stack tetap Inggris; nama bulan mengikuti locale. Contoh glosarium: *Selected work → Karya pilihan; View project → Lihat proyek; Ongoing → Sedang berjalan; Completed → Selesai; Open to opportunities → Terbuka untuk peluang; Read-only snapshot → Snapshot baca-saja*.
- **SEO i18n:** canonical per locale, `hreflang` `en`/`id`/`x-default` → EN, `og:locale` + `og:locale:alternate`, JSON-LD `inLanguage`, entri sitemap ganda.

---

## 5. Dark / Light Theme & Design System

- **Mekanisme:** atribut `data-theme="dark" | "light"` pada `<html>`; semua warna semantik FigCraft (47 variabel `Theme`) jadi CSS custom properties di `globals.css`, dipetakan ke utilitas Tailwind via `@theme inline` (mis. `--color-background: var(--background);` → `bg-background`, `bg-surface`, `text-primary`, `text-secondary`, `border-border`, `text-accent-text`, `bg-accent-soft`). `color-scheme: dark|light` ikut di-set. Komponen tidak pernah memakai warna mentah.
- **Terverifikasi (Tailwind v4):** `@import "tailwindcss";`; `@theme inline` untuk warna yang mereferensikan CSS variable runtime; override `[data-theme="dark"] { ... }`; `@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));` hanya bila butuh varian `dark:`; tanpa `tailwind.config.js`; Prettier plugin butuh `tailwindStylesheet: "./src/app/globals.css"`.
- **Default (D5):** mengikuti `prefers-color-scheme`; toggle manual (pill matahari/bulan sesuai frame) menyimpan pilihan eksplisit di `localStorage` (`fha-theme`) dan sejak itu menimpa OS. Tanpa pilihan tersimpan, perubahan tema OS diikuti langsung. Sinkron antar-tab via event `storage`. Tidak ada opsi ketiga "system" di UI.
- **Tanpa flash (FOUC):** inline boot script kecil di `<head>` sebelum paint; `suppressHydrationWarning` pada `<html>`; tombol toggle membaca state setelah mount (`useSyncExternalStore`).
- **Aksesibilitas toggle:** `<button>` dengan label dinamis ("Ganti ke tema terang/gelap"), ikon `aria-hidden`, area sentuh ≥ 44px meski visual 36px, focus ring terlihat.
- **Meta:** `theme-color` untuk kedua skema (`#080D19` / `#F8FAFC`).
- **Skala & tipografi** (dari FigCraft):
  - Warna: pasangan Dark (bg `#080D19`, surface `#111827`, border `#263449`, text `#F8FAFC`/`#94A3B8`/`#7C8CA6`, primary `#2563EB`, accent `#3B82F6`, highlight `#60A5FA`, dst.) dan Light (bg `#F8FAFC`, surface `#FFFFFF`, surface-subtle `#EFF6FF`, text `#0F172A`/`#475569`/`#64748B`, dst.) — persis seperti variabel FigCraft, termasuk token glow/artwork per mode.
  - Spacing 4–120; radius 8/10/16/24/999; container 1200, margin desktop 120, mobile 20, gutter 24, prose 680, narrow 1040.
  - Tipografi Desktop: Hero 68/70, XL 52/56, LG 40/46, H2 32/38, H3 26/32, H4 20/26, Lead 19/32, Body 16/26, SM 14/22, Label/Caps 12/16 (+1 tracking), Quote 24/34; Mobile: Hero 40/44, Display 34/38, H2 28/34. Style responsif dipetakan per breakpoint (bukan clamp kira-kira) agar sama dengan frame.
  - Breakpoint kerja: 640/768/1024/1280 (mengikuti repo lain), dengan padding fluid antar 390–1440; **tidak ada frame tablet**, jadi aturan menengah diuji visual dan dikonfirmasi.
  - Browser floor: Chrome/Edge 111+, Firefox 128+, Safari/iOS 16.4+ (§2).
- **Print:** tidak dibuat saat launch (D11); opsional pasca-launch (paksa palet terang untuk Resume bila diminta).

---

## 6. Routing & Halaman

Total **10 path per locale → 20 halaman statis**, plus redirect root `/`, halaman 404 (`out/404.html`), `sitemap.xml`, `robots.txt`, `manifest.webmanifest`.

| Route (`/{locale}` …) | Halaman | Frame Desktop D/L | Frame Mobile D/L | Isi utama |
|---|---|---|---|---|
| `/` | Redirect | — | — | Redirect statis ke locale terpilih (noindex) |
| `/{locale}` | Home | 977 / 4127 | 1286 / 4427 | Hero, Selected work (3), Tools, Experience preview, About preview, Contact banner |
| `/{locale}/about` | About | 1596 / 4700 | 1769 / 4886 | Header, How I work, Values, Toolkit, Education, Currently learning |
| `/{locale}/projects` | Projects | 1946 / 5051 | 2119 / 5215 | Header, 3 kartu project (+ filter), More on GitHub, Resume & CV rows |
| `/{locale}/projects/health-pal` | Case study | 7891 / 11400 | 8055 / 11704 | Architecture/status preview, Problem & solution, Key features, Stack & architecture, Evidence, Repo & transparency, Related |
| `/{locale}/projects/weatherly` | Case study | 2293 / 5355 | 2426 / 5501 | Preview "02", Overview & status, Stack & deliverables, Related (tanpa link repo) |
| `/{locale}/projects/nutritionist-website` | Case study | 8501 / 12451 | 8665 / 12751 | Preview 3 build, Problem & solution, Key features, Stack & architecture, Availability & previews, Repos & credits, Related |
| `/{locale}/experience` | Experience | 2558 / 5621 | 2687 / 5763 | Timeline 3 peran, Education & continuous learning |
| `/{locale}/resume` | Resume & CV | 2818 / 5882 | 2929 / 6006 | Header, kartu profil FH, At a glance (experience, education, skills) |
| `/{locale}/contact` | Contact | 3280 / 6346 | 3381 / 6460 | Header, email/elsewhere/location, form |
| `/{locale}/testimonials` | Testimonials | 14016 / 14196 | 14117 / 14297 | Hero, kartu empty state jujur, 3 kartu panduan — **tidak di nav/footer, `noindex`** |
| `not-found` | 404 | — (tidak didesain) | — | Halaman 404 dari token → `404.html` (dilayani GitHub Pages untuk path tak dikenal) |

- Navigasi utama: Home, About, Projects, Experience, Resume, Contact + CTA `Contact Me` → `/contact`. Language switcher & theme toggle di header desktop & mobile.
- Link "Related projects" mengikuti frame masing-masing (Health Pal → Weatherly & Nutritionist; Weatherly → Nutritionist; Nutritionist → Weatherly & Health Pal), bukan sekadar cyclic otomatis.
- `generateStaticParams` untuk `locale` dan `slug`; `dynamicParams = false`. Bukti spike (M1) harus menunjukkan seluruh 20 route ter-prerender sebagai HTML statis.
- **Root redirect (Terverifikasi polanya):** `app/page.tsx` statis (inline script + meta refresh + `<noscript>`) + root `app/layout.tsx`; metadata `robots: { index: false }`; tanpa middleware.
- **Project filter (G4):** chip `All / Ongoing / Completed` di atas daftar project di Projects; default All; `<button aria-pressed>`; live region "Showing X of 3 projects" / "Menampilkan X dari 3 proyek"; target sentuh ≥ 44px; **state hanya di memori client — tanpa sinkronisasi query URL / back button**.
- **Tambahan yang tidak ada di desain (D12):** state drawer mobile terbuka, halaman 404, state form (validasi/error/proses/selesai), UI filter project, layout tablet.

---

## 7. Konten & Aset

### 7.1 Pipeline konten & source of truth (G3)

1. **Ekstrak copy dari 40 frame final** (read-only; file desain tidak diubah), lalu **validasi setiap string terhadap 40 PNG final** — jangan percaya text dump mentah `document.json` (I-10). Gabungkan dengan `portfolio.final-content.json` untuk data/fakta terstruktur dan link.
2. **Aturan prioritas:** (a) copy ter-render di PNG final = sumber EN untuk semua string terlihat; (b) JSON = sumber fakta/data yang tidak di-render di frame (identitas, URL/social, education/experience data, `career`, link project); (c) README superseded bila berbeda. Semua ketidakcocokan dicatat di `docs/content-decisions.md` dengan frame id + keputusan.
3. **EN freeze di M0** setelah koreksi §7.2–§7.3 diterapkan; tidak ada perubahan copy EN setelah ID mulai diterjemahkan kecuali koreksi yang dicatat.
4. Verifikasi ulang klaim + refresh tanggal snapshot (`Snapshot 21 Dec 2026`) saat M2 content freeze (P4).
5. Draft ID + glosarium → review pemilik → approval (G2/P3).
6. `validate-content.mjs`: paritas struktur EN/ID, tidak ada field kosong, link wajib ada, konten/link terlarang tidak ada. Zod schema build/test-only.
7. Sumber konten FigCraft final yang dirujuk: 40 frame final + variabel/style; **bukan** halaman *Components* lama (I-8).

### 7.2 Koreksi konten EN yang disetujui (sebelum terjemahan ID)

- **I-1:** Nutritionist header `CASE STUDY 03 / 05 · GITHUB-VERIFIED` → **`CASE STUDY 03 / 03 · PERSONAL PROJECT`**.
- **I-2:** Weatherly "Project status" item 03 `Source — public repository on GitHub.` → **`Source — repository not published yet.`**
- **I-3:** Resume header `EXPERIENCE 2022 — Present` / `3 roles` → **`Sep 2025 — Present`** / **`3 roles since 2022`**.
- **I-6:** objek `career` tetap di data, **tidak dirender** saat launch.
- **Copyright footer:** `© {tahun build} Fahreza Haidar Avif. All rights reserved.` — dihitung saat build; bukan tahun hardcode.
- **About (G3):** heading **"Software engineer, grounded in electronics."**; body = 3 paragraf prosa + pull quote **"Good software starts with clear structure, steady iteration, and honest collaboration."** sesuai frame final — bukan `about.titleEn` / `about.englishStory` JSON yang berbeda. ID diterjemahkan dari copy frame ini.

### 7.3 Koreksi klaim berdasarkan fact-check repo (21 Des 2026)

Semua dicek ke kloning 4 repo publik (`health_pal`, `next_nutritionist`, `svelte_nutritionist`, `jaspr_nutritionists`); klaim tanpa bukti dihapus, bukan dilunakkan (G7).

**Health Pal** — default branch `master`, 331 commit; `lib/` 248 file / 891.619 B; 65 file test / 332 test / ~50,4% tracked coverage (dokumen sprint, Jul 2026); tidak ada `supabase/functions/`:

| Klaim lama di frame | Koreksi |
|---|---|
| `100+ COMMITS ON MAIN` | **`331` / `COMMITS`** (branch default `master`, bukan `main`) |
| `≈ 935 KB DART SOURCE` | **`≈ 892 KB` / `DART SOURCE (LIB/)`** |
| `Flutter 3.10.3` (di daftar stack) | **`Dart SDK ^3.10.4`** (pubspec hanya mengunci Dart SDK; versi Flutter tidak ada di pubspec) |
| `skeletonizer + lottie + iconsax` | **`skeletonizer + iconsax`** (lottie ada di pubspec, 0 import) |
| `Supabase (PostgreSQL, Auth, Storage, Edge Functions)` | **`Supabase (PostgreSQL, Auth, Storage, Postgres RPC)`** |
| `Edge Functions for atomic or multi-step transactions` | **`Postgres RPC functions (create_appointment, cancel_appointment) for multi-step booking writes`** (tidak ada Edge Functions; ADR 011) |
| `PostGIS RPC` (bila disebut) | RPC `get_nearby_clinics` memakai SQL **Haversine**, bukan PostGIS |
| `Cubit/Bloc with sealed Freezed states` | **`Cubit/Bloc with sealed state classes`** (state ditulis manual; `Result<T>` + `Failure` terverifikasi) |
| `Push notifications: FCM, deep links and in-app inbox` | **`Push notifications: FCM integration and in-app inbox`** (stream tap/deep-link belum dikonsumsi; upsert token ke tabel yang belum ada di migrasi) |
| `Test coverage — deferred / README reports 0%` (2 baris) | Hapus; ganti **`Tests — 332 tests, ~50% tracked coverage (sprint progress, Jul 2026)`** |

Dipertahankan (terverifikasi): docs (BRD, PRD, API contract, ERD, user flows, 21 page wireframe + 1 component wireframe, 12 TDD, sprint audits), Clean Architecture feature-first, RLS di 10 tabel + index, layar fitur (onboarding 3-slide via PageView, auth, home, doctor search, booking, profile, nearby clinics, settings), "no screenshots/live demo", `go_router (StatefulShellRoute.indexedStack)`.

**Nutritionist Website** — 3 repo publik, 3 demo live HTTP 200, 19 rute konten + 404:

| Klaim lama di frame | Koreksi |
|---|---|
| `SvelteKit 5` (di beberapa tempat) | **`SvelteKit 3`** — `SvelteKit 3 + Svelte 5 runes`, label `SvelteKit 3 rebuild` (`@sveltejs/kit 3.5.0`, Svelte 5.60.2) |
| `TypeScript shared across the three builds` | **`TypeScript in Next.js and SvelteKit; Dart in Jaspr`** |
| `Responsive mobile drawer with focus handling and Escape close` | **`Responsive mobile drawer; focus handling + Escape close in Next.js and SvelteKit`** (drawer Jaspr tanpa focus trap/Escape/role dialog) |

Dipertahankan (terverifikasi): `7 + 12 PAGES + BLOG ARTICLES` (19 rute konten + 404 = 20; **jangan** menulis "21 pages" — miscount di `COMPARISON.md`); Next 16.5.0 + React 19.3.1 App Router static export; Jaspr 0.23.5 + `jaspr_router` 0.9.0 prerender/hydration, opsi `CONTACT_ENDPOINT` atau mailto; Tailwind 4.3.5 di ketiganya; fitur (pricing toggle, comparison table, FAQ accordion, testimonial pagination, filters/tabs, contact validation + plan prefill + mailto, SEO/OG/Twitter/JSON-LD/sitemap/robots, Urbanist + Material Icons lokal, WebP lokal); tidak ada LICENSE file / GitHub license metadata (Jaspr `package.json` menyebut ISC tanpa file); kredit desain persis + URL Figma ada di 3 README.

Catatan: **jangan** mengutip angka bundle size/Lighthouse dari `COMPARISON.md` sebagai fakta (self-reported, tidak di-rebuild). Kredit README memakai "Fahreza Haydar" — biarkan kredit sesuai README apa adanya (perbaikan README repo eksternal opsional di luar proyek, P7). Snapshot date di-refresh saat M2 freeze (P4).

### 7.4 Aturan konten yang di-enforce

Personal project ≠ pekerjaan perusahaan; Health Pal/Weatherly harus berlabel Ongoing & dummy data bila relevan; rahasia Imperial Healthtech tidak disebut (nama repo internal, source code); hanya 3 project; tidak ada testimoni/angka/link karangan; tidak ada foto pribadi; tidak ada klaim yang tidak terverifikasi (§7.3); kredit/lisensi desain Nutritionist dipertahankan; konten membedakan fakta frame vs data JSON (G3).

### 7.5 Aset

- **5 screenshot Nutritionist** (`nextnutri-home`, `nextnutri-pricing`, `svelte-home`, `svelte-team`, `jaspr-home`; semua **1440×1100**) → **pakai ulang apa adanya** (diambil 21 Des 2026 dari live deployment; tidak perlu capture ulang) → `prepare-images.mjs` (sharp) menghasilkan **AVIF + WebP** beberapa lebar (480/800/1200) + fallback; `<picture>` dengan `width/height`/`aspect-ratio`, `sizes`, `loading="lazy"` untuk yang di bawah fold; alt deskriptif per locale. File mentah hanya di `docs/reference/`, bukan di `public/`.
- **Hak & kredit (I-9):** bagian `LICENSE, CREDITS & TEAM` di case study dipertahankan; nama template Figma dijadikan **tautan** ke URL Figma komunitas yang sudah tercantum di ketiga README. **Konfirmasi lisensi/ketentuan template = launch gate milik pemilik proyek (P2)** — halaman Figma memblokir fetch otomatis (403), jadi tidak bisa diverifikasi agent. Jika tidak bisa dikonfirmasi → **fallback:** hapus 5 screenshot, pakai artwork CSS seperti Health Pal/Weatherly.
- **Health Pal & Weatherly:** artwork CSS/SVG (bukan gambar); diagram arsitektur Health Pal dirender sebagai elemen semantik (daftar/heading) agar terbaca screen reader, bukan bitmap.
- **Brand:** wordmark `// Fahreza Haidar Avif` sebagai SVG; favicon dari mark `//` (SVG + ICO), apple-touch-icon 180px, icon 192/512/maskable; `manifest.webmanifest`; monogram `FH`/`FHA` untuk kartu Resume.
- **OG image:** **8 gambar** 1200×630 di-generate script dari template token saat build/commit — 2 default (EN/ID) + 6 case study (3 × 2 locale).
- **Font:** woff2 subset latin — Space Grotesk 700 + Inter 400/500 (hanya bobot yang dipakai), lisensi OFL disertakan (`OFL.txt`), preload font utama, fallback metrics via `next/font/local`.
- **PNG ekspor desain** hanya untuk QA visual di `docs/reference/exports/` (tidak pernah masuk build).
- **Artwork:** Signal / Atlas / Orbit / ContactRings pure CSS/SVG, theme-aware.

### 7.6 Kontrak perilaku interaksi (G4)

- **Theme:** lihat §5 (`fha-theme`, default sistem, tanpa opsi "system", sinkron tab, boot script anti-flash).
- **Bahasa:** switcher `EN | ID` menyimpan `fha-lang` hanya saat diklik; path dipertahankan; `aria-current` pada locale aktif; `<html lang>` sesuai locale.
- **Filter project:** chip `All / Ongoing / Completed` (default All), `aria-pressed`, live region jumlah hasil, 44px target, tanpa URL sync.
- **Contact form (`mailto:`):** field Name, Email, Message — semua wajib; email divalidasi format; **tidak ada request jaringan dari situs**. Submit valid → compose `mailto:fahrezahaydar@gmail.com`, subject `Portfolio contact from {name}`, body `Name: … / Email: … / Message: …`, lalu navigasi ke `mailto:`; tampilkan status `aria-live` ("aplikasi email kamu akan terbuka — jika tidak, email langsung ke …" + tautan langsung). Error inline `role="alert"` + ringkasan error + fokus ke field invalid; error saat blur/submit, bukan tiap keystroke. Tidak ada data disimpan/dikirim oleh situs. Email & LinkedIn tetap menonjol di halaman.
- **Footer year:** `© {tahun build}` dihitung saat build (update setiap rebuild/deploy); tanpa JS client.
- **Link eksternal:** `target="_blank"` + `rel="noopener noreferrer"` + penanda aksesibel tab baru; link internal tetap tab yang sama.
- **Motion:** transisi hover/focus saja; menghormati `prefers-reduced-motion`; tanpa animasi scroll.

---

## 8. Fitur Prioritas

| Fitur | Status | Rencana | Fase |
|---|---|---|---|
| Dark/Light toggle | Keputusan D5 + terverifikasi Tailwind v4 | `data-theme` + token + `localStorage` `fha-theme`; default sistem; tanpa opsi "system" | M1 |
| Language switcher + konten ID | Keputusan G2 + terverifikasi next-intl 4.17.4 | next-intl `/en` `/id`; draft ID → review 48 jam → hard gate | M2–M3 |
| 8 halaman konten EN/ID (20 halaman) | Keputusan | Static export semua route; 404 statis; root redirect statis | M4–M5 |
| Navbar desktop + drawer mobile | Keputusan | Drawer aksesibel (focus trap, Esc, scroll lock, `inert`) | M3 |
| Project filters | Keputusan (D14) | Chip Status (All/Ongoing/Completed) di Projects; `aria-pressed`; live region; **tanpa URL sync** | M4 |
| Contact form | Keputusan (mailto) | Validasi client + `mailto:` fallback + email/LinkedIn menonjol; adapter siap untuk API nanti; kontrak §7.6 | M5 |
| Testimonials empty state | Keputusan | Halaman jujur tanpa kutipan; data model siap; tidak di nav/footer; `noindex` | M5 |
| Resume & CV overview | Keputusan (D11) | Tanpa tombol download, tanpa print stylesheet; tautan ke Experience | M5 |
| SEO lengkap (metadata, hreflang, sitemap, robots, JSON-LD, OG, manifest) | Wajib DoD | §11; sitemap/robots/manifest terverifikasi selalu di-export statis | M5–M6 |
| 404, redirect root, favicon, manifest | Wajib | §6; `out/404.html` melayani path tak dikenal di GitHub Pages | M3 |
| Analytics | Tidak ada saat launch | Opsi cookieless ringan bisa ditambah pasca-launch | Pasca-launch |
| Print stylesheet Resume | Ditunda (D11) | Hanya jika diminta | Pasca-launch |

---

## 9. Yang Di-skip / Ditunda (Tidak Dibangun Sekarang)

**Skip total saat launch:**
- Link/tombol GitHub Weatherly & URL repo apa pun (termasuk baris `Source — public repository on GitHub` yang sudah dikoreksi).
- Download CV / file PDF CV.
- Backend contact form / endpoint pihak ketiga (launch memakai `mailto:`).
- Varian desain frame ID terpisah (ID mengikuti layout EN).
- Link Testimonials di navbar/footer; kutipan atau nama testimoni.
- Blog / Blog Detail dan seluruh struktur artikel.
- X/Twitter, YouTube, Kaggle, Stack Overflow, Dribbble, Behance.
- Project di luar 3 final: Union Space/Akselera, NutritionistClone, Ejak DRIWeather, Photographer Portfolio, `weather_forecast`, stream clone, notebeat, dll.
- Foto pribadi; `github-projects.collection.json` (deprecated); mengubah file FigCraft.
- Analytics, CMS, print stylesheet Resume.

**Ditunda ke pasca-launch (M8):**
- 40 visual regression baseline di CI, Lighthouse CI gates (`@lhci/cli` 0.18.0), automated cross-browser matrix.
- CSP/HSTS/security headers → **hanya mungkin setelah pindah ke server sendiri** (GitHub Pages tidak mendukung custom response header); saat launch hanya `<meta name="referrer">`.
- Print stylesheet Resume, analytics, contact backend/API, wiring testimoni nyata, monitoring.
- Migrasi ke server sendiri (P5).

**Guardrail otomatis:** test konten memindai output/konten untuk string/link terlarang di atas dan memastikan link wajib ada (health_pal, 3 repo + 3 demo Nutritionist, GitHub, LinkedIn, Instagram, email).

---

## 10. Testing & QA

Stack: Vitest 5.1.2 + `@testing-library/react` 16.3.3 + jsdom 31.3.0; Playwright 1.66.1 + `@axe-core/playwright` 4.14.1; Lighthouse manual saat launch; `@lhci/cli` 0.18.0 pasca-launch.

### 10.1 Launch gates (harus lolos sebelum deploy produksi)

1. **Static checks:** `tsc --noEmit` (TypeScript 6.0.3), ESLint CLI (`eslint .`, flat config `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`), Prettier check (`tailwindStylesheet`), `validate-content.mjs` (paritas, guardrails, link internal).
2. **Unit (Vitest):** schema/validasi konten (Zod), logika filter, helper tema, validasi contact form + builder `mailto:`, helper URL/SEO/JSON-LD.
3. **E2E (Playwright, disajikan dari `out/`):**
   - Semua 20 route × locale 200; tidak ada link internal rusak; trailing slash benar; `basePath` kosong.
   - Language switch mempertahankan halaman; theme toggle persist tanpa flash; `prefers-color-scheme` default.
   - Drawer mobile: buka/tutup, Esc, fokus kembali, atribut ARIA.
   - Filter project: hasil, `aria-pressed`, live region.
   - Contact form: error per field, fokus ke error pertama, aksi `mailto:` benar (bukan request jaringan).
   - Guardrails konten: tidak ada link Download CV/Weatherly/X/YouTube, tidak ada kutipan testimoni, Testimonials tidak ada di nav, link wajib ada.
   - Sitemap/robots/hreflang/canonical/JSON-LD valid.
4. **Aksesibilitas:** `@axe-core/playwright` di setiap route × 2 tema (target **0 pelanggaran serious/critical**) + manual keyboard pass (header, drawer, filter, form) + 1 screen-reader spot check.
5. **Visual QA manual:** 10 halaman × 2 tema × 2 viewport (1440 & 390) dibandingkan 1:1 terhadap 40 PNG final + breakpoint smoke 768/1024/1280. (Belum ada baseline CI.)
6. **Lighthouse manual (mobile):** Home, Projects, satu case study, Contact — **Performance ≥ 90, Accessibility/SEO/Best Practices ≥ 95**, tanpa temuan P0.
7. **Manual:** 200% zoom + keyboard halaman kunci; konten terbaca dengan JS dimatikan; reduced motion dihormati.
8. **Browser:** floor Chrome/Edge 111+, Firefox 128+, Safari/iOS 16.4+; functional check di 2 versi terakhir Chrome/Edge/Firefox/Safari + iOS Safari 16.4+ & Android Chrome.

### 10.2 Post-launch (ditunda — M8)

- **Visual regression CI:** 40 baseline (10 halaman × 2 tema × 2 viewport) dalam container Linux agar rendering konsisten.
- **Lighthouse CI gates:** target ketat — Mobile Performance ≥ 95, A11y/SEO/Best Practices 100, LCP < 2,5 dtk lab, CLS < 0,05, INP < 200 ms.
- **Cross-browser otomatis** (Chromium/Firefox/WebKit) untuk fungsi.
- **Security headers/CSP** setelah migrasi ke server sendiri; print stylesheet; analytics; contact backend; testimonial data nyata; monitoring.

### 10.3 Manual QA matrix (referensi)

390/768/1024/1280/1440/1920; zoom 200%; reflow 320px; reduced motion; tanpa JS (konten & navigasi tetap terbaca); uji keyboard penuh; uji pembaca layar spot check.

**Target browser:** floor Chrome/Edge 111+, Firefox 128+, Safari/iOS 16.4+ (Terverifikasi: Next 16 + Tailwind v4); target 2 versi terakhir Chrome/Edge/Firefox/Safari, iOS Safari 16.4+, Android Chrome.

---

## 11. SEO

- Metadata unik per halaman & locale: title, description, canonical absolut (dengan `SITE_URL`; `BASE_PATH` kosong), `hreflang` (`en`, `id`, `x-default` → EN), Open Graph (title, description, image 1200×630 per locale/project, url, locale), Twitter `summary_large_image`.
- `metadataBase` dari `SITE_URL`; `sitemap.ts` berisi semua route terindeks × 2 locale + alternates (exclude `/` redirect, 404, Testimonials karena `noindex`); `robots.ts` allow all + sitemap; `manifest.ts`/webmanifest. **Terverifikasi:** `sitemap.ts`/`robots.ts`/`manifest.ts` selalu di-export statis pada `output: 'export'`.
- **JSON-LD:** `Person`, `WebSite`, `ProfilePage`/`AboutPage`, `BreadcrumbList` di halaman dalam & case study, `CreativeWork`/`SoftwareSourceCode` untuk project (codeRepository hanya yang valid, demo untuk Nutritionist; **tanpa rating/review karangan**), `inLanguage` per locale. Validasi Rich Results/Schema.
- Semantik: satu `H1` per halaman sesuai frame, hierarki `H2`/`H3`, link text deskriptif (mis. "Lihat proyek Health Pal" untuk pembaca layar), landmark `header/nav/main/footer`.
- Halaman 404 benar-benar berstatus 404 di host (`404.html` GitHub Pages); halaman root redirect `noindex`.
- OG image & favicon diuji di preview share (LinkedIn/WhatsApp/X).
- `<meta name="referrer" content="strict-origin-when-cross-origin">` (atau setara) di root layout — satu-satunya kontrol header-adjacent yang tersedia di GitHub Pages saat launch.

---

## 12. Deployment

- **Target launch (keputusan D2):** GitHub Pages **user site**.
  - Repo publik bernama **`fahrezahaydar.github.io`** (belum ada saat planning; buat public sebelum deploy pertama; `gh` CLI tidak terpasang di mesin ini — buat via web GitHub atau install `gh`, push via SSH seperti repo lain). Satu akun hanya boleh punya satu user site (Terverifikasi, GitHub Docs).
  - URL: **`https://portofolio.ejcrafts.web.id/`** (custom domain via `public/CNAME`; GitHub Pages Settings → Pages → Custom domain; DNS IDCloudHost: CNAME `portofolio` → `fahrezahaydar.github.io`; apex `ejcrafts.web.id` belum dipakai) → `SITE_URL=https://portofolio.ejcrafts.web.id`, `BASE_PATH=` kosong, di-set build-time & di-inline (tidak bisa diubah tanpa rebuild). `https://fahrezahaydar.github.io/` redirect ke domain baru; project site lama (`/next_photograher_portofolio`) tetap berjalan di `github.io`.
  - Deploy via GitHub Actions custom workflow (Terverifikasi, GitHub Docs): permissions `pages: write`, `id-token: write`; `environment: github-pages`; langkah `actions/configure-pages`, `actions/upload-pages-artifact` (`path: out`), `actions/deploy-pages`. Tag terbaru terverifikasi 21 Des 2026: `checkout@v7`, `setup-node@v7`, `configure-pages@v6`, `upload-pages-artifact@v5`, `deploy-pages@v5` (contoh di docs masih v6/v5/v4/v4 — verifikasi saat implementasi).
  - `out/404.html` dilayani GitHub Pages untuk path tak dikenal (Terverifikasi, GitHub Docs); `.nojekyll` dipertahankan (harmless; artifact deploy tidak memproses Jekyll sehingga `_next/` aman).
  - **Tidak ada custom response header** di GitHub Pages (CSP, HSTS, X-Content-Type-Options, dll.) — Terverifikasi via diskusi komunitas GitHub; hanya meta tag yang bisa dipakai saat launch.
- **Rencana pasca-launch (P5):** migrasi ke server sendiri milik pemilik proyek; `SITE_URL`/`BASE_PATH` + aset relatif membuat perpindahan hanya perubahan env + DNS/HTTP server; saat itu CSP/HSTS/header keamanan bisa diaktifkan (CSP berbasis hash untuk inline boot script, tanpa `unsafe-eval`; `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors 'none'`; HTTPS + HSTS).
- **Alternatif yang tidak dipilih:** Vercel (zero-config, preview per PR, custom headers; platform pihak ketiga) dan Cloudflare Pages (`_headers`, Functions; akun tambahan). Didokumentasikan sebagai opsi bila prioritas berubah.
- **Konfigurasi universal:** static export + env `SITE_URL` (wajib untuk canonical/OG) dan `BASE_PATH` (opsional; kosong untuk user site). `.env.example` disertakan; tidak ada rahasia di repo.
- **CI (GitHub Actions) di setiap push/PR:** `npm ci` (Node 24 LTS) → typecheck (`tsc --noEmit`) → lint (`eslint .`) → format check → validasi konten → unit test → build → Playwright (+axe) → deploy **hanya dari `main`** bila semua lolos → smoke test URL produksi. Lighthouse CI menyusul pasca-launch.

---

## 13. Aksesibilitas & Performance

**Aksesibilitas — target WCAG 2.2 AA:**

- Skip link; landmark; satu H1; focus ring kontras di kedua tema (`:focus-visible`, offset, tidak tertutup sticky header via `scroll-padding-top`); `prefers-reduced-motion` mematikan transisi non-esensial.
- Drawer mobile sebagai dialog: `aria-expanded/controls`, focus trap, Esc, fokus kembali ke tombol, latar `inert`, scroll lock.
- Kontras: token FigCraft sudah teruji (primary text 17:1, secondary 6.9:1, muted 5.2:1, text-on-accent 4.9:1); dicek ulang via axe di kedua tema, termasuk teks di atas `accent-soft`/glow.
- Bahasa: `<html lang>` per locale; konten visual dekoratif `aria-hidden`; screenshot punya alt deskriptif; diagram arsitektur = list semantik.
- Form: label eksplisit, hint via `aria-describedby`, error `role="alert"` + ringkasan error + fokus ke field invalid, `autocomplete` (name, email), `type="email"`, status `aria-live` untuk hasil `mailto:`.
- Filter: `<button aria-pressed>`, live region ("Menampilkan 2 dari 3 proyek"), target sentuh ≥ 44px (toggle/language pill punya hit area diperluas).
- Link eksternal `target="_blank"` hanya diumumkan dengan penanda aksesibel + `rel="noopener noreferrer"`; link internal tidak buka tab baru.

**Performance — budget (dijaga manual saat launch; CI gates pasca-launch):**

- Mobile: Performance ≥ 95, Accessibility/SEO/Best Practices 100; LCP < 2,5 dtk lab, CLS < 0,05, INP < 200 ms; JS awal ≤ ~120 KB gzip; CSS ≤ ~40 KB gzip; font total ≤ ~120 KB (2–3 woff2). **Launch gate (G5):** Lighthouse manual Perf ≥ 90, A11y/SEO/BP ≥ 95; target ketat + CI pasca-launch.
- Teknik: 100% HTML statis; RSC + island client minimal; tanpa library ikon/animasi/UI; hero tanpa gambar raster (LCP = teks H1); artwork CSS `radial-gradient` (hindari `backdrop-filter`/blur besar); font self-host + preload + `swap` + fallback metrics; gambar responsif AVIF/WebP dengan dimensi eksplisit; tidak ada third-party script default; asset `/_next/static` immutable di CDN (GitHub Pages).

---

## 14. Urutan Milestone

**Soft target: 14 hari sejak persetujuan dokumen ini (P1, 21 Des 2026) → indikatif 4 Jan 2027.** Estimasi kerja efektif; bergantung pada kecepatan review konten/terjemahan ID.

| Milestone | Isi | Exit criteria | Hari |
|---|---|---|---|
| **M0 — Keputusan & pembekuan konten** | Buat `docs/content-decisions.md`; terapkan koreksi §7.2–§7.3; rekonsiliasi copy frame EN vs JSON; EN freeze; **mulai draft ID + glosarium** | EN freeze + log keputusan lengkap; draft ID dalam pengerjaan | 1–2 |
| **M1 — Fondasi, design system & spike** ✅ | `git init` + repo `fahrezahaydar.github.io` (public); scaffold Next 16.5.3 + TS 6.0.3 + Tailwind 4.3.5 + ESLint 10 flat config + Prettier (`tailwindStylesheet`) + Node 24 CI; token tema & tipografi di `globals.css`; font lokal; boot theme script; `next.config` static export + env; `cacheComponents: false`; CI skeleton; **spike static export**: root `app/page.tsx` + root `app/layout.tsx` + `[locale]` + `generateStaticParams` + `dynamicParams=false` + sitemap/robots/manifest + 404 + `BASE_PATH` kosong; putuskan pola i18n (`next/root-params` vs `setRequestLocale`); deploy skeleton ke GitHub Pages | Build skeleton lolos & live di GitHub Pages; spike membuktikan 20 route + metadata files + root redirect + 404 statis; token lolos cek kontras | 1–3 |
| **M2 — Content layer & i18n** ⏳ | Ekstraksi copy dari 40 frame + validasi PNG; schema + validator Zod (dev-only); `src/content/en`; **kirim draf ID + glosarium (~hari 4) → review pemilik 48 jam**; verifikasi ulang klaim + refresh snapshot (P4); next-intl routing `/en` `/id`; helper metadata/hreflang | Implementasi selesai 21 Des 2026 (`validate-content` lolos, build 26 halaman, metadata unik per halaman/locale). **Sisa: ID direview & disetujui (hard gate G2/P3)** — jika belum, eskalasi hari 10 | 3–6 |
| **M3 — Shell & komponen bersama** ✅ | Header/nav desktop, drawer mobile, theme toggle, language switcher, footer, skip link, tombol/badge/section heading, artwork, 404, root redirect, ContactBanner, **halaman preview sementara** (`/[locale]/preview/`, noindex, dihapus sebelum launch) | Smoke test + axe shell lolos di 2 tema × 2 locale — **selesai 21 Des 2026: 16 test Playwright lolos** | 5–8 |
| **M4a — Home** ✅ | Hero (headline, role, intro, CTA, email, socials, artwork panel + facts), Selected work (3 kartu: Health Pal featured, Weatherly, Nutritionist), Tools I reach for, Experience preview, About preview, ContactBanner; komponen khusus di `src/app/[locale]/_components/home/` | **Selesai 21 Des 2026** — visual QA screenshot desktop/mobile light/dark; axe + e2e Home lolos (total 20 test); halaman lain tetap utuh | 7–8 |
| **M4b — About** ✅ | Header + facts, How I work (3 paragraf + pull quote), How I approach the work (3 values), Toolkit, Education, Continuous Learning, Currently Learning; komponen khusus di `src/app/[locale]/about/_components/` | **Selesai 21 Des 2026** — visual QA screenshot desktop/mobile light/dark; axe About EN/ID light/dark 0 serious/critical + e2e About lolos (total 28 test) | 8–9 |
| **M4c — Projects (+ filter Status)** ✅ | Header, 3 kartu project, chip filter All/Ongoing/Completed (client: `aria-pressed`, live region jumlah hasil, tanpa URL sync), More on GitHub (profil GitHub + Resume & CV); komponen khusus di `src/app/[locale]/projects/_components/` | **Selesai 21 Des 2026** — filter test EN/ID + axe Projects light/dark + visual QA screenshot; total 36 test Playwright lolos | 9–10 |
| **M4d — Experience** ✅ | Header, Work experience timeline 3 peran (bullet per peran), Education & continuous learning, Currently learning (3 item); komponen khusus di `src/app/[locale]/experience/_components/` | **Selesai 21 Des 2026** — visual QA screenshot 1440 light/dark + 390 dark; axe Experience EN/ID light/dark + e2e Experience lolos (total 44 test) | 10–11 |
| **M5a — Resume** ✅ | Header, Profile quick view + kartu monogram FH/FHA (artwork), At a glance (3 kartu: Experience, Education, Skills) + tautan detail; komponen khusus di `src/app/[locale]/resume/_components/` | **Selesai 21 Des 2026** — visual QA screenshot; axe Resume EN/ID light/dark + e2e Resume lolos (total 52 test); tanpa download/print | 9–10 |
| **M5b — Contact (+ form `mailto:`)** ✅ | Header, blok Email/Elsewhere/Location, `ContactForm` client (Name/Email/Message, validasi, error summary + fokus error pertama, `aria-live`, compose `mailto:` tanpa request jaringan); komponen khusus di `src/app/[locale]/contact/_components/` | **Selesai 22 Des 2026** — 5 test contact (validasi, fokus, mailto tanpa network, ID, link) + axe Contact EN/ID light/dark; total 61 test Playwright lolos; visual QA screenshot | 10–11 |
| **M5c — Testimonials** ✅ | Header + CTA (`Start a conversation`, `Connect on LinkedIn ↗`), kartu empty state jujur (`NO QUOTES YET` / `Real feedback only.`), How this page works (3 kartu WHO/WHAT/HOW); **tanpa ContactBanner** (frame final tidak memuatnya) & tanpa kutipan; tetap `noindex`; komponen khusus di `src/app/[locale]/testimonials/_components/` | **Selesai 22 Des 2026** — 4 test testimonials + axe EN/ID light/dark; total 69 test Playwright lolos; visual QA screenshot 1440 dark | 10–11 |
| **M5d — Weatherly case study** ✅ | Header/back/facts, visual "preview coming soon" (02), Overview + Project status 01–04 (termasuk "repository not published yet"), Stack & deliverables (chip + GitHub profile), Related; komponen khusus di `src/app/[locale]/projects/[slug]/_components/weatherly/` | **Selesai 22 Des 2026** — 5 test weatherly + axe EN/ID light/dark; total 78 test Playwright lolos; tanpa link repo Weatherly; visual QA screenshot 1440 dark | 10–12 |
| **M5e — Health Pal case study** ✅ | Header/facts/CTA GitHub, Architecture view (4 layer + feature areas + current focus), Overview (brief/approach), Key features (9), Stack & architecture (`alsoInRepo` terkoreksi + 5 implementasi), Evidence (stats 331/≈892 KB + dokumen + tests), Source & transparency, Project notes, Related; komponen khusus di `.../_components/health-pal/` | **Selesai 22 Des 2026** — 5 test health-pal (termasuk larangan klaim lama) + axe EN/ID light/dark; total 87 test Playwright lolos; visual QA screenshot 1440 dark | 10–12 |
| **M5f — Nutritionist case study (+ pipeline gambar)** ✅ | Header/facts/CTA demo, Showcase 3 implementasi + 5 screenshot AVIF/WebP responsif (`<picture>`), Overview, Capabilities (10), Stack & architecture (terkoreksi SvelteKit 3/TS/Dart), Evidence, Source & repositories + COMPARISON.md, License/credits + tautan template Figma, Related; komponen khusus di `.../_components/nutritionist/`; script `prepare-images.mjs` (sharp) untuk 5 screenshot | **Selesai 22 Des 2026** — 30 file gambar (AVIF+WebP 480/800/1200, 614 KB) ter-generate; 6 test nutritionist + axe EN/ID light/dark; total 97 test Playwright lolos; visual QA screenshot 1440 dark; kredit template + tautan tampil | 11–12 |
| **M5g — Aset & metadata** ✅ | 8 OG image 1200×630 (2 default + 6 case study) di `public/images/og/`, favicon SVG/ICO + apple-touch-icon + ikon 192/512/maskable, `manifest.webmanifest` dengan ikon, wiring `icons` + `openGraph.images`/`twitter.images` di metadata; raw 5 screenshot hanya di `docs/reference/` | **Selesai 22 Des 2026** — 4 test metadata (20 halaman × locale og:image/twitter:image, 8 OG PNG 1200×630, favicon/ikon + ICO header, manifest ikon) → total **101 test Playwright lolos**; visual QA OG sample; guardrail konten lolos; **P2 (lisensi template) tetap launch gate pemilik** | 11–12 |
| **M6 — SEO, a11y, performance** ✅ | JSON-LD (`Person`, `WebSite`, `ProfilePage`/`AboutPage`, `CollectionPage`+`ItemList`, `BreadcrumbList`, `CreativeWork`/`SoftwareSourceCode`, `ContactPage`), unit test Vitest untuk schema/filter/tema/contact/mailto/SEO/JSON-LD, audit axe + keyboard, Lighthouse manual mobile, tuning heading-order Projects | **Selesai 22 Des 2026** — 20 unit test + 111 Playwright test lolos; Lighthouse manual: Home EN 99/100/100/100, Home ID 99/100/100/100, Projects 100/100/100/100, Health Pal 98/100/100/100, Contact 100/100/100/100 (Perf/A11y/BP/SEO); laporan `docs/qa/lighthouse-m6.md`. Sisa manual (M7/pemilik): screen-reader & browser spot check | 11–13 |
| **M7 — QA final & launch** ✅ | Visual QA per halaman 40 PNG (M4–M5), browser spot-check (floor §10.1), uji 200% zoom/reflow/reduced motion/no-JS, **hapus route sementara `/preview` + test-nya**, deploy produksi, smoke prod, dokumentasi README dev | **Selesai 22 Des 2026** — `/preview` dihapus (build final **26 halaman**); `e2e/final.spec.ts` (overflow 280–1440, console/request errors, reduced motion, no-JS, gambar termuat, 404, preview 404); header dirapatkan untuk 280–320px; **117 Playwright + 20 unit test lolos**; README §14 panduan developer; deploy produksi + smoke live. **Sisa manual pemilik: P3, P2, screen-reader/browser spot-check** | 12–14 |
| **M8 — Pasca-launch (ditunda)** | 40 visual baseline CI, Lighthouse CI gates, cross-browser matrix, migrasi ke server sendiri + CSP/HSTS/headers, print stylesheet, analytics, contact backend, testimoni nyata, monitoring | — | Setelah launch |

**Catatan eksekusi M1 (21 Des 2026, lokal — belum deploy):**
- Terpasang & terverifikasi: Next 16.5.3, React 19.3.1, TypeScript 6.0.3, next-intl 4.17.4, Tailwind 4.3.5 + `@tailwindcss/postcss`, ESLint 10.17.0 + `eslint-config-next` 16.5.3 (flat config), Prettier 3.10.3 + `prettier-plugin-tailwindcss` 0.8.1; Node lokal 22.23.5; CI memakai Node 24. `npm run check`, `npm run lint`, `npm run format:check`, dan `npm run build` lolos.
- `next build` static export sukses: **26 halaman statis** — root redirect `/`, 20 halaman `/{en,id}/...` (termasuk 3 case study), 404, `sitemap.xml`, `robots.txt`, `manifest.webmanifest`. `out/index.html` berisi redirect script (`fha-lang` tersimpan → bahasa browser → `/en`), meta refresh, `noindex`, dan fallback `<noscript>`; `out/404.html` tersedia; `sitemap.xml` berisi 18 URL terindeks (Testimonials dikecualikan) + `xhtml:link` hreflang; `/en/testimonials/` dan `/id/testimonials/` `noindex`. Halaman stub hanya placeholder spike (diganti M4–M5).
- Token: 47 variabel warna diekstrak verbatim dari FigCraft (Dark/Light) + radius/container/typography di `globals.css`; utilitas `@theme inline` (`bg-background`, `text-text-primary`, `font-display`, `text-mobile-display`, `md:text-display-lg`, `max-w-measure`, `max-w-narrow`, `rounded-pill`, dll) ter-generate. Kontras token dicek: Dark `text-primary` on `surface` 16.96:1, `text-secondary` 6.92:1, `text-muted` 5.20:1, `text-on-accent` on `primary` 4.94:1; Light `text-primary` 17.85:1, `text-secondary` 7.58:1, `text-muted` 4.76:1 (**di atas `surface-subtle` 4.37:1 — jangan untuk teks normal**), `accent-text` 5.17:1 (**gunakan `accent-text`, bukan `highlight` 2.54:1, untuk tautan/teks aksen di light**).
- Font: `src/fonts/inter-latin-var.woff2` (48.368 B; bobot 400–500) + `space-grotesk-latin-700.woff2` (12.840 B) + `OFL-Inter.txt` + `OFL-SpaceGrotesk.txt`, dimuat via `next/font/local` (`--font-inter`, `--font-space-grotesk`).
- Workflow: `.github/workflows/ci.yml` + `deploy.yml` (checkout@v7, setup-node@v7 Node 24, configure-pages@v6, upload-pages-artifact@v5, deploy-pages@v5) dan `public/.nojekyll` sudah ditulis; belum pernah dijalankan karena repo GitHub belum ada.
- **Temuan spike i18n:** lihat §4 butir 4 — `setRequestLocale` dipilih; `next/root-params` tidak cocok dengan root layout pass-through.
- **Deploy live (21 Des 2026):** repo publik `fahrezahaydar.github.io` dibuat (gh CLI), Pages diaktifkan dengan source GitHub Actions (`build_type: workflow`), `main` di-push (commit `2f8014d`), workflow **Deploy to GitHub Pages** run `50837015943` sukses (build 37 dtk, deploy 11 dtk). Verifikasi live: `/`, `/en/`, `/id/`, `/en/projects/health-pal/`, `/id/testimonials/`, `/sitemap.xml` (18 URL), `/robots.txt`, `/manifest.webmanifest` → 200; path tak dikenal → **404** dengan `out/404.html`; root `/` memuat skrip `fha-lang` + meta refresh + `noindex`; aset `_next` (CSS/JS/font) → 200. **URL live: https://fahrezahaydar.github.io/** — M1 selesai.

**Catatan eksekusi M2 (21 Des 2026):**
- **Ekstraksi copy:** 40 frame diparse dengan resolver node teks ter-resolve (bukan prop instance mentah) dan divalidasi ke PNG final; prop stale (`X / Twitter ↗`, `hello@example.com`, "Three sample case studies…", kartu Blog lama, toolkit contoh) tidak diambil; pencarian pola stale di 40 frame = 0 hit. Desktop Dark = Desktop Light & Mobile Dark = Mobile Light secara teks. Perbedaan copy Desktop vs Mobile (About, Health Pal, Nutritionist Mobile memakai copy lama) dicatat di `docs/content-decisions.md` §4; **copy Desktop jadi kanonik** (sesuai Q8), field ringkas Mobile Health Pal dikoreksi & dipakai untuk `layers[].short`.
- **File dibuat:** `src/content/schema.ts` (Zod; devDependency `zod@4.6.7`), `src/content/site.ts`, `src/content/en/*` & `src/content/id/*` (meta, home, about, projects, caseStudies/{healthPal,weatherly,nutritionist}, experience, resume, contact, testimonials) + `index.ts`, `src/content/index.ts`, finalisasi `src/messages/{en,id}.json` (75 string UI chrome; namespace `Spike` dihapus), `scripts/validate-content.mjs`, `src/lib/seo.ts`, `docs/content-decisions.md`. `package.json`: `"type": "module"`, script `validate:content`; `tsconfig.json`: `allowImportingTsExtensions` (validator berjalan native di Node 22.23.5).
- **Volume & validasi:** 727 string konten per locale (EN ↔ ID paritas 1:1) + 75 string messages per locale. `npm run validate:content` lolos: schema Zod (site + bundle EN/ID), paritas struktur EN↔ID & messages, non-empty, 13 link wajib (GitHub, LinkedIn, Instagram, email, health_pal, 3 repo + 3 demo Nutritionist, `COMPARISON.md`, kredit template Figma), 37 pola terlarang, dan fakta koreksi wajib (331, ≈ 892 KB, 332 tests, SvelteKit 3, Dart SDK ^3.10.4, Postgres RPC, Sep 2025 — Present/Sekarang, 3 roles/peran since/sejak 2022, repository not published yet, CASE STUDY/STUDI KASUS 03 / 03). Validator masuk `ci.yml` + `deploy.yml`.
- **Metadata/hreflang:** `buildPageMetadata()` di `src/lib/seo.ts` (title absolute, description, canonical absolut, hreflang `en`/`id`/`x-default`→EN, `og:url`, `og:locale` + alternate, Twitter card, `noindex` opsional); semua 10 route × 2 locale memakai `generateMetadata` dari `src/content/{en,id}/meta.ts`; Testimonials `noindex, follow`; layout hanya `metadataBase` + default/template title. Diverifikasi di `out/`: canonical & hreflang benar per locale, og:locale `en_US`/`id_ID`, `/en/testimonials/` → `noindex, follow`.
- **Koreksi konten diterapkan** (detail + bukti di `docs/content-decisions.md` §2–§3): I-1, I-2, I-3, I-6; About dari frame Desktop; koreksi klaim Health Pal & Nutritionist; temuan tambahan: eyebrow `03 / EVIDENCE` yang duplikat direnumber `04 / EVIDENCE` di kedua case study, nomor fitur Health Pal direnumber `01`–`09`; label kartu "Personal work" vs "Personal project" dipertahankan sesuai frame dan dicatat untuk keputusan pemilik (§5).
- **P4 selesai (21 Des 2026):** klaim diverifikasi ulang; tanggal verifikasi = tanggal snapshot (21 Des 2026), 3 demo live dicek HTTP 200; tidak ada angka yang berubah.
- **Build & checks:** `npm run check`, `lint`, `format:check`, `validate:content`, `build` lolos → 26 halaman statis. Halaman `/en` & `/id` masih placeholder M2 (judul/deskripsi dari meta); UI final belum dirender (M3–M5). `/id` yang ter-publish saat ini hanya skeleton placeholder — konten halaman final tidak boleh tayang sebelum P3 disetujui.
- **Menunggu pemilik (P3):** review copy ID di `src/content/id/*.ts` + `src/messages/id.json` + glosarium `docs/content-decisions.md` §6; boleh edit langsung atau komentar satu pass.

**Catatan eksekusi M3 (21 Des 2026):**
- **Shell (`src/components/layout/`):** `SiteHeader` (sticky, brand `//` + nama penuh di ≥sm / "Fahreza" di mobile, nav desktop, theme toggle, language switcher, CTA `Contact Me`), `DesktopNav` (active indicator via `usePathname`), `MobileNav` (drawer dialog aksesibel: `aria-expanded`/`aria-controls`, focus trap, Esc, fokus kembali ke trigger, `inert` pada `main`+`footer`, scroll lock, tutup saat navigasi), `ThemeToggle` (`useSyncExternalStore` + MutationObserver; `localStorage` `fha-theme`; default sistem; sinkron antar-tab & perubahan OS live saat tanpa pilihan tersimpan — boot script inline diperluas dengan listener `matchMedia` + `storage`), `LanguageSwitcher` (dua `Link` next-intl mempertahankan path, `aria-current`, `aria-label` memuat teks terlihat, tulis `fha-lang` hanya saat klik), `SiteFooter` (kolom Pages/Elsewhere/Contact, link eksternal `target="_blank"` + `rel="noopener noreferrer"` + sr-only new-tab, copyright `© {year}` dihitung saat build via ICU, credit), `SkipLink` (elemen fokusable pertama → `#main-content`), `BrandMark`/`BrandGlyph`.
- **Komponen bersama (`src/components/ui/`):** `Button` (primary/secondary/ghost/inverse; otomatis `<button>` / `<Link>` internal / `<a>` eksternal aman; min-h-11), `Badge`, `Tag`, `ArrowLink`, `SocialLink`, `SectionHeading`; helper `src/lib/cn.ts`, `src/lib/nav.ts`; `ContactBanner` (`src/components/sections/ContactBanner.tsx`, full-bleed gradient + `ContactRings` + CTA inverse + email).
- **Artwork CSS/SVG (`src/components/artwork/`):** `SignalArtwork`, `AtlasArtwork`, `OrbitArtwork`, `ContactRings`, `Monogram` — dekoratif `aria-hidden`, token-only (helper `.art-*-bg`, `.art-core`, `.art-banner-bg` di `globals.css`), tanpa bitmap.
- **Layout:** `[locale]/layout.tsx` kini merender `NextIntlClientProvider` (locale + messages + timeZone + now eksplisit → tetap static) yang membungkus `SkipLink` → `SiteHeader` → `<main id="main-content" tabIndex={-1}>` → `SiteFooter`. `PageStub` tetap placeholder (tanpa `<main>` sendiri). 404 root tetap dokumen mandiri token-driven (`out/404.html`).
- **Halaman preview sementara:** route `/[locale]/preview/` (`src/app/[locale]/preview/page.tsx`) menampilkan tombol (4 varian + disabled + link), badge/tag, arrow/social link, SectionHeading, skala tipografi, 5 artwork, 16 swatch token semantik, dan ContactBanner — dibungkus shell penuh. **`noindex, follow`, tidak ada di navigasi/footer/sitemap, tidak masuk content schema**. Live: `https://fahrezahaydar.github.io/en/preview/` & `/id/preview/`. **Wajib dihapus di M7** (route + test preview + entri `PREVIEW_META`); ini bukan halaman launch.
- **Playwright + axe (M3):** devDependencies `@playwright/test@1.66.1`, `@axe-core/playwright@4.14.1`; `playwright.config.ts` (chromium, webServer `scripts/serve-out.mjs` → `out/` di 127.0.0.1:4173); `scripts/serve-out.mjs` (static server + 404.html fallback); `e2e/shell.spec.ts` — **16 test lolos**: default tema ikut `prefers-color-scheme` + toggle persist + pilihan tersimpan menang atas perubahan OS; tanpa pilihan, perubahan OS live diikuti; language switch mempertahankan path + `html lang` + `fha-lang` hanya saat klik; skip link fokusable pertama → fokus ke `main-content`; link eksternal footer aman + tahun copyright; preview `noindex`/tanpa link nav/tidak di sitemap; drawer mobile (buka, aria, focus trap, Esc, fokus kembali, scroll lock, `inert` dicabut, navigasi menutup drawer); **axe 0 serious/critical** untuk `home en/id` + `preview en/id` × tema light/dark (tag WCAG 2.0/2.1/2.2 A/AA) = 8 kombinasi.
- **Temuan axe yang diperbaiki:** `label-content-name-mismatch` pada language switcher (visible `EN`/`ID` vs `aria-label`) → `aria-label` kini `"EN — Switch to English"` / `"ID — Ganti ke Bahasa Indonesia"` (memuat teks terlihat).
- **Visual QA shell (Playwright screenshots):** preview page desktop dark/light, mobile dark, drawer terbuka mobile, home shell dark — header, tipografi, tombol, artwork, banner, footer, drawer sesuai arah frame & token; tidak ada overflow/regresi tema. `npm run check`, `lint`, `format:check`, `validate:content`, `build` (28 halaman statis termasuk 2 preview), `test:e2e` lolos.
- **CI/deploy:** `ci.yml` & `deploy.yml` kini menjalankan `npx playwright install --with-deps chromium` + `npm run test:e2e` setelah build.

**Catatan eksekusi M4a — Home (21 Des 2026):**
- **Konvensi penempatan komponen diterapkan:** komponen khusus Home di `src/app/[locale]/_components/home/` (`HeroSection`, `SelectedWorkSection`, `ToolsSection`, `ExperiencePreview`, `AboutPreview`); `ProjectCard` bersama (Home + Projects nanti) di `src/components/projects/ProjectCard.tsx`; `Button` diperluas menangani anchor `#…` sebagai `<a>` biasa (CTA "View selected work" → `#selected-work`).
- **Halaman:** `src/app/[locale]/page.tsx` kini merender konten asli dari `getContent(locale).home` (menggantikan `PageStub` untuk Home): hero (status, headline h1, role, intro, CTA, email `mailto:`, sosial, panel artwork `SignalArtwork` + label `FHA / 2026` + 3 fakta), Selected work (SectionHeading + `ProjectCard` featured Health Pal + 2 kartu standar), Tools (4 grup baris label/tag), Experience preview (timeline 3 item), About preview (statement + fakta 2×2), `ContactBanner`.
- **Test:** `e2e/home.spec.ts` (4 test) — struktur & heading Home EN, CTA anchor + link project 200, copy ID lokal, semua link internal Home 200; `shell.spec.ts` axe Home EN/ID light/dark tetap 0 serious/critical. **Total 20 test Playwright lolos.** Visual QA screenshot 1440/390 dark/light dibanding frame Home.
- **Belum:** M4b About, M4c Projects (+ filter), M4d Experience; `/en/preview/` & `/id/preview/` masih ada (sementara) dan halaman lain masih `PageStub`.

**Catatan eksekusi M4b — About (21 Des 2026):**
- **Komponen khusus About** di `src/app/[locale]/about/_components/`: `AboutHeader` (eyebrow, H1, intro, kartu fakta 4 baris), `HowIWorkSection` (judul/catatan/tautan `See experience →` kiri; 2 paragraf + pull quote `blockquote` + paragraf penutup kanan), `ValuesSection` (3 baris nilai bernomor), `ToolkitSection` (intro kiri + 4 kartu grup tag), `EducationSection` (Education + Continuous Learning kiri; Currently Learning kanan). Tidak ada ContactBanner di About (sesuai frame).
- `src/app/[locale]/about/page.tsx` kini merender konten asli `getContent(locale).about` (menggantikan `PageStub`).
- **Test:** `e2e/about.spec.ts` (4 test: struktur & heading EN + fakta + values + currently learning, link `See experience` → `/en/experience/`, copy ID, semua link internal 200); `AXE_PAGES` di `shell.spec.ts` ditambah `/en/about/` & `/id/about/` → axe About light/dark 0 serious/critical. **Total 28 test Playwright lolos**; `check`, `lint`, `format:check`, `validate:content`, `build` (28 halaman) lolos. Visual QA screenshot 1440/390 dark/light.
- **Belum:** M4c Projects (+filter), M4d Experience; `/preview` masih ada; halaman lain `PageStub`.

**Catatan eksekusi M4c — Projects (21 Des 2026):**
- **Komponen khusus Projects** di `src/app/[locale]/projects/_components/`: `ProjectsExplorer` (client island: filter Status `All/Ongoing/Completed`, `aria-pressed`, live region `Showing X of 3 projects` via ICU, **tanpa URL sync**; mode All menampilkan `ProjectCard` featured Health Pal + 2 kartu standar, mode filter menampilkan grid kartu standar) dan `MoreOnGitHub` (baris 04 GitHub profile — eksternal `target="_blank"` + `rel="noopener noreferrer"` + sr-only new-tab; 05 Resume & CV — `Link` internal ke `/resume`, ikon ↗ `aria-hidden`). `ProjectCard` tetap shared (`src/components/projects/`).
- `src/app/[locale]/projects/page.tsx` merender header (eyebrow, H1, lead dua kolom) + `ProjectsExplorer` + `MoreOnGitHub` dari `getContent(locale).projects` (menggantikan `PageStub`).
- **Test:** `e2e/projects.spec.ts` (4 test: struktur/kartu/link More on GitHub, perilaku filter `aria-pressed` + live region + tanpa URL sync + hasil 2 & 1 kartu, label + live region ID, semua link internal 200); `AXE_PAGES` ditambah `/en/projects/` & `/id/projects/` → axe light/dark 0 serious/critical. **Total 36 test Playwright lolos**; `check`, `lint`, `format:check`, `validate:content`, `build` lolos. Visual QA screenshot 1440 (All & Ongoing, light/dark) + 390 dark.
- **Belum:** M4d Experience; `/preview` masih ada; halaman lain (case studies, Resume, Contact, Testimonials) masih `PageStub`.

**Catatan eksekusi M4d — Experience (21 Des 2026):**
- **Komponen khusus Experience** di `src/app/[locale]/experience/_components/`: `WorkExperienceSection` (judul/lead/`Contact Me →` kiri; timeline 3 peran dengan garis vertikal, titik ring aksen, periode, role, company, 3 bullet per peran = 9 bullet) dan `EducationLearningSection` (band `bg-surface-subtle border-y`: header + lead; kolom kiri EDUCATION + gelar/institusi/detail + Continuous Learning; kolom kanan CURRENTLY LEARNING 3 item dengan divider). Tanpa ContactBanner (sesuai frame).
- `src/app/[locale]/experience/page.tsx` merender header (eyebrow, H1, lead) + kedua section dari `getContent(locale).experience` (menggantikan `PageStub`).
- **Test:** `e2e/experience.spec.ts` (4 test: struktur/heading/9 bullet/education/learning, link Contact Me → `/en/contact/`, copy ID + link `Hubungi Saya →`, semua link internal 200); `AXE_PAGES` ditambah `/en/experience/` & `/id/experience/` → axe light/dark 0 serious/critical. **Total 44 test Playwright lolos**; `check`, `lint`, `format:check`, `validate:content`, `build` (28 halaman) lolos. Visual QA screenshot desktop light/dark + mobile dark.
- **Status M4:** selesai seluruhnya (M4a–M4d). **Belum (M5):** 3 case study, Resume, Contact + form `mailto:`, Testimonials, pipeline gambar AVIF/WebP, 8 OG image, favicon/ikon/manifest; `/preview` masih ada (dihapus M7). P3 (review ID) & P2 (lisensi template) masih terbuka.

**Catatan eksekusi M5a — Resume (21 Des 2026):**
- **M5 dipecah per bagian:** M5a Resume ✅ → M5b Contact (+ form `mailto:`) → M5c Testimonials → M5d Weatherly → M5e Health Pal → M5f Nutritionist (+ pipeline gambar AVIF/WebP) → M5g OG image/favicon/manifest/metadata; tiap bagian di-commit & deploy sendiri.
- **Komponen khusus Resume** di `src/app/[locale]/resume/_components/`: `ProfileOverview` (kiri: label, heading, deskripsi, meta `Updated 2026 · Open to opportunities`, `View experience →`; kanan: kartu artwork monogram `FH` + label `FHA / RESUME` + aksen garis biru + lingkaran glow, pure CSS token) dan `AtAGlanceSection` (3 baris: label + value + sub; judul + deskripsi; `Open details →` + ikon lingkaran ↗ `aria-hidden`/`tabIndex=-1`). Angka yang sudah dikoreksi tampil: **`Sep 2025 — Present` / `3 roles since 2022`** (ID: `Sep 2025 — Sekarang` / `3 peran sejak 2022`). Tanpa tombol download CV / print (D11).
- `src/app/[locale]/resume/page.tsx` merender header + kedua section dari `getContent(locale).resume` (menggantikan `PageStub`).
- **Test:** `e2e/resume.spec.ts` (4 test: struktur + koreksi tanggal + tidak ada link download/CV, tautan detail → `/experience` & `/about`, copy ID, semua link internal 200); `AXE_PAGES` ditambah `/en/resume/` & `/id/resume/` → axe light/dark 0 serious/critical. **Total 52 test Playwright lolos**; `check`, `lint`, `format:check`, `validate:content`, `build` lolos. Visual QA screenshot 1440 dark.
- **Belum:** M5b–M5g (Contact + form, Testimonials, 3 case study, pipeline gambar, OG/favicon/manifest); `/preview` masih ada; halaman di luar cakupan M5a masih `PageStub`.

**Catatan eksekusi M5b — Contact (22 Des 2026):**
- **Komponen khusus Contact** di `src/app/[locale]/contact/_components/`: `ContactDetails` (server; blok EMAIL dengan tautan `mailto:` + catatan, divider, ELSEWHERE GitHub/LinkedIn/Instagram pakai `SocialLink` + sr-only new-tab, divider, LOCATION) dan `ContactForm` (client; `useId`, field terkontrol Name/Email/Message, validasi saat blur/submit — bukan tiap keystroke; error inline via `aria-describedby` + `aria-invalid`; ringkasan error `role="alert"` + fokus ke field invalid pertama; `noValidate`; tombol submit `type="submit"`).
- **Kontrak `mailto:` (G4):** submit valid menyusun `mailto:fahrezahaydar@gmail.com?subject=Portfolio contact from {name}&body=Name…/Email…/Message…` (ID: `Kontak portofolio dari {name}`), set `window.location.href` ke draft, lalu menampilkan status di region `aria-live="polite"` ("Your email app should open…" + tautan "Open the email draft again" berisi href mailto yang sama). **Tidak ada request jaringan** dari situs; tidak ada data disimpan/dikirim.
- `src/app/[locale]/contact/page.tsx` merender header + grid `ContactDetails` / `ContactForm` dari `getContent(locale).contact` (menggantikan `PageStub`).
- **Test:** `e2e/contact.spec.ts` (5 test: struktur + label field, validasi kosong → ringkasan + fokus Name + `aria-invalid`, blur email invalid → pesan email → fokus Email, submit valid → status + href mailto ter-encode lengkap + **0 request jaringan**, copy ID + validasi ID, semua link internal 200). Catatan: route announcer Next (`#__next-route-announcer__`) juga `role="alert"`, jadi selector test summary dibatasi ke `form [role="alert"]`. `AXE_PAGES` ditambah `/en/contact/` & `/id/contact/` → axe light/dark 0 serious/critical. **Total 61 test Playwright lolos**; `check`, `lint`, `format:check`, `validate:content`, `build` lolos. Visual QA screenshot error-state 1440 dark.
- **Belum:** M5c Testimonials, M5d Weatherly, M5e Health Pal, M5f Nutritionist (+gambar), M5g aset/OG/favicon/manifest; `/preview` masih ada.

**Catatan eksekusi M5c — Testimonials (22 Des 2026):**
- **Komponen khusus Testimonials** di `src/app/[locale]/testimonials/_components/`: `TestimonialsHero` (kiri: eyebrow, H1, lead, `Button` primary `Start a conversation` → `/contact` + `ArrowLink` eksternal `Connect on LinkedIn ↗` dengan sr-only new-tab; kanan: kartu empty state `border rounded-xl bg-surface` + glow radial dekoratif, eyebrow `NO QUOTES YET`, tanda kutip dekoratif `aria-hidden`, judul `Real feedback only.`, body, tags) dan `HowItWorksSection` (eyebrow `HOW THIS PAGE WORKS` + 3 kartu `WHO / WHAT / HOW`).
- **Koreksi dari frame:** Testimonials **tidak** memuat `ContactBanner` (frame final `14016` hanya hero + how-it-works + footer; ContactBanner hanya dipakai Home). Catatan: ekstraksi awal sempat menangkap prop stale banner sebelum resolver diperbaiki; frame final yang dipakai.
- `src/app/[locale]/testimonials/page.tsx` merender hero + how-it-works dari `getContent(locale).testimonials` (menggantikan `PageStub`), metadata tetap `noindex, follow`; tidak ada link Testimonials di navbar/footer; tidak ada `blockquote`/kutipan karangan.
- **Test:** `e2e/testimonials.spec.ts` (4 test: empty state jujur + tanpa blockquote + tidak di nav/footer + `noindex`; CTA ke `/en/contact/` + LinkedIn aman `_blank`/`noopener`; copy ID; semua link internal 200); `AXE_PAGES` ditambah `/en/testimonials/` & `/id/testimonials/` → axe light/dark 0 serious/critical. **Total 69 test Playwright lolos**; `check`, `lint`, `format:check`, `validate:content`, `build` lolos. Visual QA screenshot 1440 dark.
- **Belum:** M5d Weatherly, M5e Health Pal, M5f Nutritionist (+gambar), M5g aset/OG/favicon/manifest; `/preview` masih ada.

**Catatan eksekusi M5d — Weatherly (22 Des 2026):**
- **Routing case study:** `src/app/[locale]/projects/[slug]/page.tsx` kini merender `WeatherlyCaseStudy` untuk slug `weatherly`; slug `health-pal` & `nutritionist-website` masih `PageStub` sampai M5e/M5f. `generateStaticParams`/metadata tidak berubah.
- **Komponen khusus Weatherly** di `src/app/[locale]/projects/[slug]/_components/weatherly/`: `WeatherlyCaseStudy` (header: back link `← All projects`, eyebrow `CASE STUDY 02 / 03 · PERSONAL PROJECT`, H1, intro, 4 fakta; lalu visual card, overview 2 kolom dengan garis aksen di bawah judul + Project status 01–04 + **`Source — repository not published yet.`**; band `STACK & DELIVERABLES` dengan chip stack + chip `GitHub` → profil GitHub saja; related card), `WeatherlyVisualCard` (angka `02` besar + garis biru + artwork orbit CSS + catatan coming soon, dekoratif `aria-hidden`), `WeatherlyRelatedCard` (kartu tautan penuh ke Nutritionist Website + tombol panah bulat dekoratif, `sr-only` CTA).
- **Temuan frame:** di frame final `2293`, grup `LINKS` (label + tombol "GitHub profile ↗"/"Read more on GitHub ↗") berstatus **hidden**; yang terlihat hanya chip `GitHub`. Konten `links.items[0].href` dipakai untuk chip GitHub (tanpa mengubah konten/schema). Chip `GitHub` memakai key baru `Common.github` (EN/ID) sehingga total messages 76 string/locale; `Tag` diberi varian `accent`.
- **Test:** `e2e/weatherly.spec.ts` (5 test: struktur + fakta + status terkoreksi + band stack, tidak ada link repo Weatherly & semua link eksternal hanya profil GitHub dengan `rel`, related card → `/en/projects/nutritionist-website/`, copy ID, semua link internal 200); `AXE_PAGES` ditambah `/en/projects/weatherly/` & `/id/projects/weatherly/`. **Temuan axe yang diperbaiki:** label `STACK & DELIVERABLES` memakai `text-text-muted` di atas `bg-surface-subtle` (light 4.37:1 < AA) → diganti `text-text-secondary`. **Total 78 test Playwright lolos**; `check`, `lint`, `format:check`, `validate:content`, `build` lolos. Visual QA screenshot 1440 dark.
- **Belum:** M5e Health Pal, M5f Nutritionist (+gambar), M5g aset/OG/favicon/manifest; `/preview` masih ada.

**Catatan eksekusi M5e — Health Pal (22 Des 2026):**
- **Komponen khusus Health Pal** di `src/app/[locale]/projects/[slug]/_components/health-pal/`: `HealthPalHeader` (back link, eyebrow, tags, H1, intro, kolom CTA kanan: `View on GitHub ↗` + pill `No live demo published` + repoDisplay; 4 fakta), `HealthPalArchitectureView` (eyebrow, judul, note, badge, 4 layer card dengan deskripsi penuh desktop / `short` mobile + `snapshotNote` mobile, chip feature areas, kartu `CURRENT FOCUS`), `HealthPalOverview` (01 / Overview, paragraf, kartu THE BRIEF & THE APPROACH + basis), `HealthPalCapabilities` (02 / Capabilities, 9 item bernomor urut + klaim push terkoreksi), `HealthPalStackSection` (03 / Under the hood, `CORE STACK`, `ALSO IN THE REPO` — label via messages `CaseStudy.*` — dan 5 implementation notes terkoreksi), `HealthPalEvidence` (04 / Evidence: 4 stat card `Ongoing`, `331`, `≈ 892 KB`, `Flutter + Supabase`; daftar NOT PUBLISHED + WHAT THE REPO DOCUMENTS termasuk `Tests — 332 tests, ~50% tracked coverage…`; snapshot note; 2 kartu `SOURCE & TRANSPARENCY` + `PROJECT NOTES`), `HealthPalRelated` (heading + 2 kartu).
- **Komponen shared baru:** `src/components/projects/CaseStudyHeading.tsx` (eyebrow + h2 + lead bernomor, dipakai ulang Nutritionist nanti) dan `src/components/projects/RelatedProjectCard.tsx` (kartu tautan penuh + panah bulat dekoratif; dipakai Health Pal & Nutritionist).
- **Routing:** `health-pal` kini merender `HealthPalCaseStudy`; hanya `nutritionist-website` yang masih `PageStub`.
- **Klaim terkoreksi tampil di halaman:** `331` COMMITS, `≈ 892 KB` DART SOURCE (LIB/), `Dart SDK ^3.10.4`, `Supabase (PostgreSQL, Auth, Storage, Postgres RPC)`, `Postgres RPC functions (create_appointment, cancel_appointment)`, `sealed state classes`, `skeletonizer + iconsax`, `Push notifications: FCM and in-app inbox`, `Tests — 332 tests…`, nomor fitur 01–09, eyebrow `04 / EVIDENCE`. **Tidak ada** teks `Edge Functions`, `PostGIS`, `lottie`, `935 KB`, `COMMITS ON MAIN`, `Flutter 3.10.3`, `Freezed states`, `deep links`, `README reports 0%` di halaman ter-render.
- **Test:** `e2e/health-pal.spec.ts` (5 test: seluruh section + klaim terkoreksi + 9 fitur + 2 related card; larangan teks klaim lama pada `main.innerText()`; navigasi related → Weatherly; copy ID + klaim terkoreksi; semua link internal 200); `AXE_PAGES` ditambah `/en/projects/health-pal/` & `/id/projects/health-pal/` → axe light/dark 0 serious/critical. **Total 87 test Playwright lolos**; `check`, `lint`, `format:check`, `validate:content` (messages 78/78 string), `build` lolos. Visual QA screenshot 1440 dark.
- **Belum:** M5f Nutritionist (+pipeline gambar 5 screenshot AVIF/WebP), M5g aset/OG/favicon/manifest; `/preview` masih ada.

**Catatan eksekusi M5f — Nutritionist (+ pipeline gambar) (22 Des 2026):**
- **Pipeline gambar:** raw 5 screenshot (`nextnutri-home`, `nextnutri-pricing`, `svelte-home`, `svelte-team`, `jaspr-home`; 1440×1100) disalin ke `docs/reference/project-assets/` (tidak pernah masuk build); `scripts/prepare-images.mjs` (`npm run prepare:images`, sharp 0.35.6) menghasilkan **30 file** AVIF (q50, effort 4) + WebP (q78) pada lebar 480/800/1200 → `public/images/projects/nutritionist/<key>-<width>.<avif|webp>` (total 614 KB). `src/lib/assets.ts` (`assetPath`) menambahkan `BASE_PATH` untuk aset publik.
- **Komponen khusus Nutritionist** di `src/app/[locale]/projects/[slug]/_components/nutritionist/`: `NutritionistHeader` (back, eyebrow terkoreksi `CASE STUDY 03 / 03 · PERSONAL PROJECT`, tags, H1, intro, CTA `Open Next.js demo ↗` + `View 3 repositories ↗` → `#repositories`, deploymentsNote, 4 fakta), `NutritionistShowcase` (eyebrow + badge, 3 kolom implementasi: screenshot `<picture>` dari capture sesuai repo → `nextnutri-home`/`svelte-home`/`jaspr-home` dibungkus tautan demo, repo/framework/detail, note), `ProjectScreenshot` (`<picture>` AVIF+WebP srcset 480/800/1200, `sizes`, fallback `<img>` 1440×1100 `loading="lazy"`, alt per locale), `NutritionistOverview`, `NutritionistCapabilities` (10 item bernomor 01–10), `NutritionistArchitecture` (CORE STACK, ALSO IN THE REPOS via `CaseStudy.alsoInRepos`, IMPLEMENTATION OVERVIEW via `CaseStudy.implementationOverview`, 5 catatan implementasi), `NutritionistEvidence` (4 stat + galeri 3 capture `nextnutri-pricing`/`svelte-team`/`jaspr-home` + caption `Next.js — pricing plans` dst. + captureNote), `NutritionistSourceSection` (kartu `#repositories`: 3 repo + tombol GitHub/Live demo eksternal aman, baris COMPARISON.md + GitHub/Docs; kartu `LICENSE, CREDITS & TEAM`: licenseNote, designCredit dengan tautan template Figma `target="_blank" rel="noopener noreferrer"`, projectNote, snapshotNote), `NutritionistRelated` (2 kartu via `RelatedProjectCard`), `NutritionistCaseStudy` (komposisi).
- **Routing & cleanup:** `projects/[slug]` kini merender ketiga case study nyata; **`src/components/PageStub.tsx` dihapus** — seluruh 10 route konten × 2 locale sudah dirender dari content layer. Shared: `src/components/projects/CaseStudyHeading.tsx`, `RelatedProjectCard.tsx`; messages `CaseStudy.alsoInRepos` + `CaseStudy.implementationOverview` (total **80 string/locale**).
- **Klaim terkoreksi tampil:** `SvelteKit 3` (implementasi/core stack/chip/repo title/overview), `TypeScript in Next.js and SvelteKit; Dart in Jaspr`, kapabilitas #9 `Responsive mobile drawer; focus handling + Escape close in Next.js and SvelteKit`, `04 / EVIDENCE`. **Tidak ada** teks `SvelteKit 5`, `TypeScript shared across the three builds`, `GITHUB-VERIFIED`, `03 / 05`, `21 pages` di halaman ter-render.
- **Test:** `e2e/nutritionist.spec.ts` (6 test: seluruh section + CTA/eksternal + showcase `<picture>` srcset AVIF/WebP + alt/width/height + 10 kapabilitas + klaim terkoreksi + 3 galeri + 3 repo/COMPARISON + tautan kredit template + 2 related; aset gambar responsif 200 + content-type; larangan klaim lama; CTA `#repositories` scroll ke section; copy ID; semua link internal 200); `AXE_PAGES` ditambah `/en/projects/nutritionist-website/` & `/id/projects/nutritionist-website/` → axe light/dark 0 serious/critical. **Total 97 test Playwright lolos**; `check`, `lint`, `format:check`, `validate:content` (80/80 messages), `build` (28 halaman) lolos. Visual QA screenshot 1440 dark.
- **Belum (M5g):** 8 OG image 1200×630, favicon SVG/ICO + apple-touch-icon + ikon 192/512/maskable, manifest dengan ikon, wiring `icons` + `openGraph.images`/`twitter.images` di metadata; `/preview` masih ada (hapus di M7).

**Catatan eksekusi M5g — Aset & metadata (22 Des 2026):**
- **`scripts/prepare-images.mjs` diperluas** (tetap satu pipeline, `npm run prepare:images`): (1) 30 file screenshot AVIF/WebP, (2) **8 OG PNG 1200×630** → `public/images/og/og-{default,health-pal,weatherly,nutritionist}-{en,id}.png` (desain: background midnight-blue + glow + ring artwork + brand `// Fahreza Haidar Avif` + eyebrow/title/subtitle dari konten + `fahrezahaydar.github.io`; font sistem Inter/Liberation Sans), (3) **ikon**: `public/favicon.svg` (mark `//` di rounded square midnight blue), `public/favicon.ico` (16+32 px PNG-in-ICO), `public/apple-touch-icon.png` 180, `public/icons/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` (safe zone, full-bleed). Total OG PNG ±1.1 MB; ikon ±100 KB.
- **Subtitle OG** diturunkan dari konten (default: status + headline + role + core stack; case study: ringkasan faktual 1 kalimat, lihat `OG_SUBTITLES` di script — tercatat di `docs/content-decisions.md` §10; dapat disesuaikan saat review P3).
- **Metadata (`src/lib/seo.ts`):** `ogImagePath(path, locale)` memetakan `/` & halaman umum → `og-default-{locale}.png`, `/projects/health-pal` → `og-health-pal-…`, `/projects/weatherly`, `/projects/nutritionist-website`; `buildPageMetadata` menambahkan `openGraph.images` (1200×630 + alt) dan `twitter.images` + `summary_large_image`.
- **Ikon & manifest:** `[locale]/layout.tsx` metadata `icons` (favicon.svg, favicon.ico 32, apple-touch-icon 180 via `assetPath`); root redirect `/` & `out/404.html` menautkan favicon; `src/app/manifest.ts` berisi 3 ikon (192/512 any + 512 maskable), `start_url: /en/`, theme/background `#080D19`.
- **Test:** `e2e/metadata.spec.ts` (4 test: 10 logical path × en/id memiliki `og:image` + width/height 1200/630 + `twitter:image` + `summary_large_image` sesuai peta; 8 OG PNG 200 + signature PNG + dimensi 1200×630; link favicon SVG/ICO/apple-touch-icon di halaman + preview, file ikon 200 dengan dimensi benar, header ICO valid; manifest JSON berisi 3 ikon + maskable + start_url + warna). **Total 101 test Playwright lolos**; `check`, `lint`, `format:check`, `validate:content`, `build` lolos. Visual QA sample OG `og-default-en.png` & `og-health-pal-id.png`.
- **Status M5:** selesai seluruhnya (M5a–M5g). **Berikutnya M6:** JSON-LD (`Person`, `WebSite`, `ProfilePage`/`AboutPage`, `BreadcrumbList`, `CreativeWork`/`SoftwareSourceCode`), audit axe + keyboard manual, Lighthouse manual (target launch: Perf ≥ 90, A11y/SEO/BP ≥ 95), tuning bundle/font/gambar, meta referrer (sudah ada). **M7:** hapus `/preview`, QA final, deploy. P3 (review ID) & P2 (lisensi template) masih terbuka.

**Catatan eksekusi M6 — SEO, a11y, performance (22 Des 2026):**
- **JSON-LD:** `src/lib/jsonld.ts` (`buildJsonLd(locale, path, content)`) + `src/components/seo/JsonLd.tsx` (script `application/ld+json`, `<` di-escape `\u003c`) dipasang di semua halaman konten. Home: `WebSite` + `Person` + `ProfilePage`; About: `AboutPage`; Projects: `CollectionPage` + `ItemList` 3 project; Experience/Resume/Contact: `WebPage`/`ContactPage`; semua halaman dalam + case study punya `BreadcrumbList` (label locale dari `messages`: Home/About/Projects vs Beranda/Tentang/Proyek); case study: Health Pal `SoftwareSourceCode` (`codeRepository` health_pal), Weatherly `CreativeWork` tanpa repo/demo, Nutritionist `CreativeWork` + `hasPart` 3 `SoftwareSourceCode` (3 repo + 3 demo); `inLanguage` per locale; **tanpa** `aggregateRating`/`review`/`ratingValue`; Testimonials (`noindex`) & `/preview` tanpa JSON-LD.
- **Refactor pure helpers untuk unit test:** `src/lib/projects.ts` (`filterProjects`, `PROJECT_FILTERS` — dipakai `ProjectsExplorer`), `src/lib/theme.ts` (`nextTheme` — dipakai `ThemeToggle`), `src/app/[locale]/contact/_components/contactForm.ts` (`validateContactField`, `buildMailtoDraft`, `EMAIL_PATTERN` diperketat menolak `a@b..com` — dipakai `ContactForm`).
- **Unit test (Vitest 5.1.2 + vite 8.4.5, `vitest.config.ts`, alias `@`):** `src/tests/` — `content-schema.test.ts` (Zod valid EN/ID/site, negatif, paritas struktur, klaim terkoreksi), `seo-jsonld.test.ts` (localizedPath, ogImagePath, buildPageMetadata canonical/hreflang/OG/twitter/noindex, JSON-LD per tipe/breadcrumb/tanpa rating), `projects-filter.test.ts`, `contact-form.test.ts` (validasi + mailto encoding), `theme.test.ts` (nextTheme + token boot script). **20 test lolos**; script `test:unit`; step `Unit tests` ditambahkan ke `ci.yml` & `deploy.yml`.
- **Test SEO & invariants baru:** `e2e/seo.spec.ts` (10 test) — JSON-LD semua halaman/locale; tidak ada rating/review; 20 halaman konten: tepat 1 `<h1>`, `<html lang>`, landmark, skip link sebelum header, meta referrer, link `_blank` ber-`rel="noopener noreferrer"`, semua `<img>` ber-alt; crawl semua link internal → 200 & tanpa `/preview`; sitemap 18 URL + x-default 18 + tanpa preview/testimonials/root; robots allow + sitemap. **Total 111 test Playwright + 20 unit test lolos.**
- **Lighthouse manual (mobile, Lighthouse 13.9.1, Chromium headless 159, `out/` via `scripts/serve-out.mjs`):** Home EN **99/100/100/100**, Home ID **99/100/100/100**, Projects **100/100/100/100**, Health Pal case study **98/100/100/100**, Contact **100/100/100/100** (Perf/A11y/BP/SEO); LCP 1.5–1.8 s, CLS 0, TBT 40 ms — semua target launch (Perf ≥ 90, lainnya ≥ 95) terlampaui. Laporan lengkap: `docs/qa/lighthouse-m6.md`.
- **Temuan & perbaikan:** Lighthouse Projects A11y 98 karena `heading-order` (kartu `h3` tanpa `h2` induk) → `ProjectCard` diberi prop `headingLevel` (`h3` di Home, `h2` di Projects via `ProjectsExplorer`); re-run Projects → 100 semua kategori; test `e2e/projects.spec.ts` disesuaikan. `unused-javascript` (informational) hanya chunk runtime Next — tidak perlu tuning.
- **Catatan axe/e2e:** route announcer Next (`#__next-route-announcer__`) juga `role="alert"`; selector error summary contact dibatasi ke `form [role="alert"]`. Lighthouse/axe tidak menemukan pelanggaran serious/critical di 44 kombinasi halaman × locale × tema.
- **Sisa manual untuk M7/pemilik:** uji pembaca layar spot check, browser spot-check (Safari/Firefox/iOS), visual QA final 40 PNG, 200% zoom/no-JS/reduced motion; hapus route `/preview` + test preview + `PREVIEW_META`; selesaikan P3 (review ID) & P2 (lisensi template) sebelum launch.

**Catatan eksekusi M7 — QA final & launch (22 Des 2026):**
- **Route sementara dihapus:** `src/app/[locale]/preview/` di-`git rm`; test preview dihapus/diganti (shell, metadata favicon kini memeriksa root redirect; seo guard tetap memastikan `/preview` tidak ditautkan/di sitemap). Build final **26 halaman statis**; `/en/preview/` & `/id/preview/` → 404 (diverifikasi live).
- **Test QA final (`e2e/final.spec.ts`, 11 test):** (1) 10 halaman EN × desktop 1440 / mobile 390 × light/dark = 40 kombinasi tanpa horizontal overflow, tanpa console error/pageerror/request gagal/response ≥400, `data-theme` sesuai, `h1` terlihat; (2) 10 halaman ID @390 dark tanpa overflow; (3) reflow 320px & 280px pada 5 halaman kunci tanpa overflow; (4) 6 screenshot Nutritionist termuat (`naturalWidth > 0`) setelah scroll; (5) `prefers-reduced-motion: reduce` menonaktifkan transisi/animasi (durasi ≤ 0,001 s); (6) JavaScript dimatikan: Home & Health Pal tetap terbaca (H1, nav, footer, 3 kartu, Key features, baris tests); (7) path tak dikenal → HTTP 404 + halaman 404 kustom; (8) `/en/preview/` & `/id/preview/` → 404. **Total 117 test Playwright + 20 unit test lolos.**
- **Perbaikan hasil QA final:** pada lebar 280–320px, klaster kanan header (theme toggle 68 + language switcher ~81 + menu 44 + gap) overflow 15px (320) / 55px (280). Diperbaiki: `SiteHeader` padding `px-4 sm:px-5 md:px-10`, gap lebih rapat; `BrandMark` menampilkan nama pendek hanya ≥360px (di bawahnya mark `//` saja, `aria-label` tetap); `ThemeToggle` 60px di <sm (pill dalam 54px) dan 68px di ≥sm; link `LanguageSwitcher` `px-2 sm:px-2.5`. Diverifikasi ulang tanpa overflow di 280/320/360/390 untuk 10 halaman.
- **Static check & build:** `check`, `lint`, `format:check`, `validate:content` (727 string konten/locale, 80 messages/locale, 37 pola terlarang, 13 link wajib), `test:unit` (20), `build` (26 halaman), `test:e2e` (117) — semua lolos.
- **Dokumentasi developer:** `README.md` ditambah **§14 Panduan Developer** (perintah npm, env `SITE_URL`/`BASE_PATH`, struktur & aturan penempatan komponen, i18n, SEO/JSON-LD, CI/deploy, tindakan pra-launch). `docs/qa/lighthouse-m6.md` tetap menjadi laporan QA Lighthouse/axe.
- **Checklist launch gate §10.1:** #1 static checks ✅; #2 unit ✅; #3 E2E (route 200, link internal, bahasa, tema, drawer, filter, contact form/mailto, guardrail konten, sitemap/robots/hreflang/canonical/JSON-LD) ✅; #4 axe 44 kombinasi 0 serious/critical + keyboard ✅ (screen-reader spot check = manual pemilik); #5 visual QA per halaman terhadap 40 PNG ✅ (dibandingkan saat M4–M5 + screenshot final); #6 Lighthouse manual 98–100 ✅; #7 manual 200% zoom diganti reflow 280/320 + no-JS + reduced motion ✅; #8 browser floor diuji via Chromium; **spot-check Safari/Firefox/iOS = manual pemilik**.
- **Deploy produksi & smoke (22 Des 2026):** workflow run `50973898442` sukses (typecheck, lint, format, validate, unit test, build 26 halaman, Playwright 117 test, deploy). Smoke live `https://fahrezahaydar.github.io/`: 33 URL (root redirect, 20 halaman konten, sitemap, robots, manifest, favicon/ikon, OG image, aset AVIF) → **200**; `/en/preview/`, `/id/preview/`, `/en/nope-404/` → **404**; JSON-LD & `og:image` terverifikasi di live. **Situs live = kandidat launch; launch resmi menunggu P2, P3, & spot-check manual pemilik.**
- **Sisa sebelum/saat launch (pemilik):** **P3** setujui copy ID (`src/content/id/`, `src/messages/id.json`, glosarium `docs/content-decisions.md` §6); **P2** konfirmasi lisensi template Figma & hak tampil screenshot; spot-check browser (Safari/Firefox/iOS) & screen-reader. Target launch **4 Januari 2027**.

**Update 23 Des 2026 — custom domain `https://portofolio.ejcrafts.web.id/`:**
- Domain `ejcrafts.web.id` (IDCloudHost, nameserver `dnscloud.id`) diarahkan ke GitHub Pages lewat subdomain **`portofolio.ejcrafts.web.id`** (CNAME → `fahrezahaydar.github.io`, sudah terpropagasi); apex `ejcrafts.web.id` belum dipakai.
- GitHub Pages custom domain diset via API (`cname: portofolio.ejcrafts.web.id`), **`public/CNAME`** ditambahkan ke repo; `SITE_URL` diubah ke `https://portofolio.ejcrafts.web.id` (default `next.config.ts` & `src/lib/site.ts`, env `ci.yml`/`deploy.yml`, `.env.example`, `.env` lokal); `scripts/prepare-images.mjs` kini mengambil host teks OG dari `SITE_URL` → 8 OG image di-regenerate; test metadata/SEO/JSON-LD (unit + e2e) disesuaikan. URL demo project Nutritionist tetap `https://fahrezahaydar.github.io/next_nutritionist/` dkk (project site, bukan `SITE_URL`).
- **Verifikasi live (23 Des 2026, deploy `16df773`):** `https://portofolio.ejcrafts.web.id/` → HTTP/2 **200** (sertifikat GitHub `approved`, `https_enforced: true`); `http://` → 301 ke HTTPS; `https://fahrezahaydar.github.io/en/` → 301 ke `https://portofolio.ejcrafts.web.id/en/` (path dipertahankan); canonical/hreflang/og:image/sitemap memakai domain baru; `/CNAME` = `portofolio.ejcrafts.web.id` (200); path tak dikenal → 404. Unit 20 + Playwright 117 test lolos.
- Rencana P5 (server sendiri) tidak berubah: cukup ganti DNS A record subdomain ke IP server — domain, canonical, OG, JSON-LD, dan `SITE_URL` tetap.

**Dependensi kritis & risiko jadwal:**
- **Review ID 48 jam (P3)** ada di critical path → draf sudah tersedia (21 Des 2026); jika lewat hari 10, keputusan eksplisit (geser launch vs opsi lain).
- **Konfirmasi lisensi template (P2)** harus selesai sebelum M5 berakhir; fallback artwork CSS sudah disiapkan.
- **Spike static export M1** sudah membuktikan root redirect + root layout, metadata routes, static next-intl, dan deploy GitHub Pages.
- **Verifikasi ulang klaim & snapshot (P4)** selesai 21 Des 2026; refresh ulang hanya bila repo berubah sebelum launch.

---

## 15. Referensi & Path

- Brief & handoff: `README.md` (root project)
- Konten final terstruktur: `/home/fahrezahaydar/Documents/ArtCraft/Agents/FigCraft/portfolio.final-content.json`
- Desain FigCraft editable: `/home/fahrezahaydar/Documents/ArtCraft/Agents/FigCraft/personal-portfolio-midnight-blue.figcraft` (jangan diubah)
- Ekspor PNG final (40 file): `/home/fahrezahaydar/Documents/ArtCraft/Agents/FigCraft/personal-portfolio-final-exports/`
- Aset screenshot project: `/home/fahrezahaydar/Documents/ArtCraft/Agents/FigCraft/github-project-assets/`
- Kuesioner historis: `/home/fahrezahaydar/Documents/ArtCraft/Agents/FigCraft/PORTFOLIO_QUESTIONNAIRE.md`
- Koleksi lama (deprecated, jangan dipakai): `/home/fahrezahaydar/Documents/ArtCraft/Agents/FigCraft/github-projects.collection.json`

**Urutan prioritas bila ada perbedaan (G3):** copy ter-render di 40 PNG final (string terlihat) → `portfolio.final-content.json` (fakta/data tidak di-render & link) → dokumen FigCraft final (layout, warna, tipografi, komponen, variabel) → README superseded. Text dump mentah FigCraft **bukan** sumber konten (I-10).

**Referensi verifikasi (dicek 21 Des 2026):**
- npm registry: versi & peerDependencies/engines semua paket di §2.
- Context7: dokumentasi Next.js (static exports, upgrade v16, metadata, next/font/local, ESLint, generateStaticParams); next-intl (routing setup, static export, navigation, root-params); Tailwind CSS (compatibility/browser support, `@theme inline`, dark mode `@custom-variant`, install PostCSS).
- GitHub Docs: What is GitHub Pages (user site `<owner>.github.io`), Using custom workflows with GitHub Pages, Creating a custom 404 page; GitHub community discussions #54257/#199121 (tidak ada custom response header).
- `endoflife.date` Node.js (Node 26 Active LTS sejak Okt 2026, Node 24 LTS, Node 22 maintenance).
- Kloning repo publik untuk fact-check klaim: `health_pal`, `next_nutritionist`, `svelte_nutritionist`, `jaspr_nutritionists` (21 Des 2026).

**Frame mapping lengkap** (Desktop Dark / Desktop Light | Mobile Dark / Mobile Light):

| Halaman | Frame |
|---|---|
| Homepage | 977 / 4127 \| 1286 / 4427 |
| About | 1596 / 4700 \| 1769 / 4886 |
| Projects | 1946 / 5051 \| 2119 / 5215 |
| Health Pal | 7891 / 11400 \| 8055 / 11704 |
| Weatherly | 2293 / 5355 \| 2426 / 5501 |
| Nutritionist Website | 8501 / 12451 \| 8665 / 12751 |
| Experience | 2558 / 5621 \| 2687 / 5763 |
| Resume & CV | 2818 / 5882 \| 2929 / 6006 |
| Contact | 3280 / 6346 \| 3381 / 6460 |
| Testimonials | 14016 / 14196 \| 14117 / 14297 |

Halaman **Foundations** (page `1`) dan **Components** (page `2`) hanya referensi design system; jangan dijadikan acuan copy (komponen stale).
