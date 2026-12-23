# Personal Portfolio Website — Fahreza Haidar Avif

> **Status:** Desain final selesai di FigCraft. Website belum diimplementasikan.
> **File ini:** Brief awal & handoff untuk memulai **Planning** di session/project baru.
> **Tujuan:** Menjadi sumber konteks utama sebelum membuat rencana teknis, struktur project, dan implementasi.

---

## 1. Ringkasan Proyek

Membangun website **personal software engineer portfolio** untuk:

| Item | Nilai |
|---|---|
| Nama lengkap | **Fahreza Haidar Avif** |
| Nama tampilan singkat | Fahreza |
| Positioning | **Software Engineer** (Junior) |
| Lokasi | Indonesia |
| Bahasa | Bahasa Indonesia & English |
| Email | fahrezahaydar@gmail.com |
| GitHub | https://github.com/fahrezahaydar |
| LinkedIn | https://www.linkedin.com/in/fahrezahaydar/ |
| Instagram | @fahrezahaydar |
| Monogram | **FH / FHA** |
| Foto pribadi | **Tidak digunakan** — gunakan monogram/logo |

**Arah visual:** Minimalist & Clean, Corporate & Refined, Midnight Blue + Electric Blue, Dark/Light theme, responsif desktop & mobile.

**Arah komunikasi:** Casual but Professional; Technical and Straight to the Point. Akurat, ringkas, tidak melebih-lebihkan pencapaian, pengalaman, skill, atau kelengkapan project.

---

## 2. Status Saat Ini

- [x] Kuesioner & final brief diterima.
- [x] Desain FigCraft final selesai untuk 8 halaman konten (Dark/Light × Desktop/Mobile).
- [x] Ekspor PNG final tersedia.
- [x] Konten terstruktur final tersedia dalam JSON.
- [ ] **Planning teknis dan implementasi website — belum dimulai.**
- [ ] Project website baru belum dibuat.

> **Catatan:** README ini untuk diletakkan di root folder project website baru. Dokumen referensi desain tetap berada di folder ArtCraft (path absolut di bawah) atau bisa disalin ke `docs/reference/` saat project dibuat.

---

## 3. Sumber Kebenaran & Referensi

Semua path di bawah mengacu ke lokasi saat handoff dibuat.

| Peran | Path |
|---|---|
| **Desain FigCraft final (editable)** | `/home/fahrezahaydar/Documents/ArtCraft/Agents/FigCraft/personal-portfolio-midnight-blue.figcraft` |
| **Konten final terstruktur (JSON)** | `/home/fahrezahaydar/Documents/ArtCraft/Agents/FigCraft/portfolio.final-content.json` |
| **Ekspor PNG final (40 file)** | `/home/fahrezahaydar/Documents/ArtCraft/Agents/FigCraft/personal-portfolio-final-exports/` |
| Aset screenshot & gambar project | `/home/fahrezahaydar/Documents/ArtCraft/Agents/FigCraft/github-project-assets/` |
| Kuesioner awal (referensi historis) | `/home/fahrezahaydar/Documents/ArtCraft/Agents/FigCraft/PORTFOLIO_QUESTIONNAIRE.md` |
| Koleksi project GitHub lama (**deprecated**) | `/home/fahrezahaydar/Documents/ArtCraft/Agents/FigCraft/github-projects.collection.json` |

**Urutan prioritas jika ada perbedaan:**

1. `portfolio.final-content.json` — kebenaran konten.
2. Dokumen FigCraft final — kebenaran layout, warna, tipografi, komponen, label, dan prototype.
3. Ekspor PNG — referensi visual cepat (bukan sumber editabel).
4. `github-projects.collection.json` — **jangan dipakai**; sudah digantikan brief final (5 project lama → 3 project final).

**Nama dokumen desain:** `Personal Portfolio — Midnight Blue` (FigCraft).

---

## 4. Halaman Final & Mapping Frame

Desain memiliki **8 halaman konten**, masing-masing 4 frame: **Desktop Dark, Desktop Light, Mobile Dark, Mobile Light**.

| Halaman | Isi utama | ID Page FigCraft | Frame Desktop Dark / Light | Frame Mobile Dark / Light |
|---|---|---|---|---|
| **Homepage** | Hero copy, selected work (3 project), tools, experience, about teaser, CTA | `3` | `977` / `4127` | `1286` / `4427` |
| **About** | Personal story, values, toolkit, education, currently learning | `4` | `1596` / `4700` | `1769` / `4886` |
| **Projects** | 3 project cards + archive/quick links ke GitHub & Resume | `5` | `1946` / `5051` | `2119` / `5215` |
| **Project Detail** | 3 case study: Health Pal, Weatherly, Nutritionist Website | `6` | lihat bawah | lihat bawah |
| **Experience** | 3 pengalaman kerja + education + currently learning | `7` | `2558` / `5621` | `2687` / `5763` |
| **Resume & CV** | Ringkasan pengalaman, education, skills (ganti halaman Blog) | `8` | `2818` / `5882` | `2929` / `6006` |
| **Contact** | Email, LinkedIn, Instagram, lokasi, form kontak | `10` | `3280` / `6346` | `3381` / `6460` |
| **Testimonials** | Empty state jujur — belum ada testimoni | `14015` | `14016` / `14196` | `14117` / `14297` |

### Frame Project Detail

| Case Study | Desktop Dark | Desktop Light | Mobile Dark | Mobile Light |
|---|---|---|---|---|
| Health Pal | `7891` | `11400` | `8055` | `11704` |
| Weatherly | `2293` | `5355` | `2426` | `5501` |
| Nutritionist Website | `8501` | `12451` | `8665` | `12751` |

Halaman **Foundations** (page `1`) dan **Components** (page `2`) tetap ada di file FigCraft sebagai referensi design system dan komponen.

### Catatan struktur final

- Halaman **Blog** dan **Blog Detail** sudah dihapus — belum ada artikel/tulisan yang ditampilkan.
- Halaman **Blog** lama diubah menjadi **Resume & CV**.
- **Testimonials** adalah halaman tambahan, belum ditautkan dari navigasi utama.
- Project final hanya **3**: Health Pal, Weatherly, Nutritionist Website.
- Tema **Dark** dan **Light** memakai variabel semantik yang sama (`Theme` collection: mode `Dark` dan `Light`).
- Prototype FigCraft:
  - Kartu project di Homepage & Projects mengarah ke case study masing-masing.
  - Theme toggle Dark ↔ Light berfungsi di frame utama.
  - Back link, related project, link GitHub/live demo, dan footer link sudah terhubung.

---

## 5. Konten Final

### 5.1 Identitas & Hero

- **Status:** Open to opportunities.
- **Headline:** `I build mobile & web products.`
- **Role line:** `Junior Software Engineer · Mobile & Web`
- **Intro:** `Junior Software Engineer in Indonesia — building mobile and web apps with Flutter and modern web tools.`
- **Core stack:** Flutter · Supabase · Next.js
- **Based in:** Indonesia · Remote / Working remotely
- **CTA utama:** `Contact Me` → halaman Contact.
- **Selected work intro:** `Personal projects: two Flutter apps and one Figma design in three frameworks.`
- **Footer tagline:** `Software Engineer in Indonesia — building mobile and web applications with care.`

### 5.2 About / Personal Story

**English (dipakai di frame desain):**

> My interest in technology started at an early age, driven by curiosity about how electronic devices work and a habit of disassembling radios. During university, this interest developed further through microcontroller projects in Electronics and Instrumentation, introducing me to programming.
>
> Over time, I became increasingly interested in software development, particularly mobile and web application development, as I saw the broad opportunities to build various digital solutions.

**Bahasa Indonesia (versi final dari brief; tersedia di JSON):**

> Saya memiliki ketertarikan terhadap teknologi sejak kecil, berawal dari rasa penasaran terhadap cara kerja perangkat elektronik hingga gemar membongkar radio. Ketertarikan tersebut berkembang saat kuliah di bidang Elektronika dan Instrumentasi melalui proyek mikrokontroler yang memperkenalkan saya pada dunia programming.
>
> Seiring waktu, saya mulai tertarik pada software development, khususnya pengembangan aplikasi mobile dan web, karena melihat kesempatan yang luas untuk membangun berbagai solusi digital.

**Values di desain:** Clarity first, Ownership, Keep learning.

### 5.3 Technical Skills

| Skill | Proficiency |
|---|---|
| Flutter & Dart | Advanced |
| BLoC / Cubit | Advanced |
| GetIt & Clean Architecture | Advanced |
| Backend & API Integration | Advanced |
| Git & GitHub | Advanced |
| JavaScript & TypeScript | Intermediate |
| Next.js & SvelteKit | Intermediate |
| Supabase Database | Intermediate |
| PostgreSQL | Basic |
| Testing & QA | Basic |

### 5.4 Work Experience

1. **Junior Software Engineer — Imperial Healthtech** · September 2025 – Present
   - Develop SIMRS and POS applications using Flutter.
   - Implement application features, integrate REST APIs and Firebase.
   - Perform debugging, bug fixing, maintenance, and refactoring.
   - Design application structure and architecture.
   - Developed the **Alih Rawat** feature in SIMRS.
   - Refactored form state management by separating shared state into individual Cubits per form.
   - Initiated and implemented transition toward a **monorepo architecture using Melos**.
   - Collaborate with backend, UI/UX, and QA teams.
   - **Confidentiality:** tampilkan secara umum; jangan sebut nama repository, source code, atau detail internal perusahaan.

2. **Laboratory Teaching Assistant — Universitas Gadjah Mada** · 2024
   - Guided students in Electronics Fundamentals, Sensor Systems, and Digital Processing labs.
   - Explained concepts, procedures, and equipment usage; prepared modules.
   - Supported experiment execution and managed laboratory inventory.

3. **Data Analyst — PT Global Data Inspirasi (DataIns)** · August – November 2022
   - Processed and visualized data using Tableau.
   - Performed web scraping and prepared analysis reports.

### 5.5 Education

- **Universitas Gadjah Mada**
- **Bachelor's Degree in Electronics and Instrumentation**
- 2019 – 2024
- GPA **3.61 / 4.00**
- **Cum Laude**

### 5.6 Selected Projects (Final)

| Project | Teknologi | Status | Ringkasan |
|---|---|---|---|
| **Health Pal** | Flutter, Supabase, Firebase | Ongoing · Personal project | Implementasi antarmuka aplikasi dari desain Figma; beberapa fitur/section masih memakai dummy data. |
| **Weatherly** | Flutter | Ongoing · Personal project | Project Flutter pribadi; detail fitur belum dipublikasikan. Case study memakai preview “coming soon” yang jujur. |
| **Nutritionist Website** | Next.js, SvelteKit, Jaspr | Completed · Personal project | Satu desain Figma diimplementasikan menjadi tiga versi website dengan framework berbeda; mengeksplorasi pendekatan, struktur komponen, dan developer experience. |

**Aturan project:**

- Semua project di atas adalah **personal project** — bedakan jelas dari pekerjaan perusahaan.
- **Nutritionist Website = satu project**, bukan tiga project terpisah meskipun memiliki tiga implementasi framework.
- Jangan tampilkan **NutritionistClone** dan **Union Space**.
- Project lain (Photographer Portfolio, Ejak DRIWeather) tidak termasuk kurasi final.
- Project yang masih ongoing/dummy data wajib diberi label yang jelas.

**Referensi repository & demo yang sudah diketahui:**

- Health Pal: https://github.com/fahrezahaydar/health_pal
- Nutritionist Website:
  - https://github.com/fahrezahaydar/next_nutritionist
  - https://github.com/fahrezahaydar/svelte_nutritionist
  - https://github.com/fahrezahaydar/jaspr_nutritionists
  - Demo: https://fahrezahaydar.github.io/next_nutritionist/ · https://fahrezahaydar.github.io/svelte_nutritionist/ · https://fahrezahaydar.github.io/jaspr_nutritionists/
- **Weatherly:** URL repository belum diputuskan — jangan mengarang link.

### 5.7 Career Goals

- **Availability:** Open to opportunities.
- **Preferred roles:** Frontend Developer, Backend Developer, Full-stack Developer, Mobile Developer, Product Engineer, UI Engineer / Design Engineer.
- **Employment:** Full-time dan Freelance / Project-based.
- **Work model:** Remote.
- **Relocation:** Open to relocation; prioritas Pulau Jawa, tanpa preferensi kota/negara spesifik.
- **Start date:** Negotiable.
- **Core values:** Continuous Learning, Collaboration, Ownership, Problem Solving, Quality & Maintainability, Adaptability.
- **Closing statement:**

> I'm always open to new opportunities, meaningful collaborations, and challenges that allow me to grow as a Software Engineer. I look forward to contributing my skills, learning from others, and building impactful digital solutions together.

Tujuan karier jangka pendek & panjang lengkap tersedia di `portfolio.final-content.json`.

### 5.8 Social & Contact

- Tampilkan: **GitHub, LinkedIn, Instagram, Email**.
- Jangan tampilkan: X/Twitter, YouTube, Kaggle, Stack Overflow, Dribbble/Behance (ditunda).
- **Primary contact channel:** LinkedIn.
- **Contact CTA:** `Contact Me`.
- **Lokasi yang ditampilkan:** Indonesia.
- Form kontak: fitur yang direncanakan; backend/endpoint belum diputuskan.

### 5.9 Resume & Testimonials

- **Resume & CV:** halaman ringkasan pengalaman, pendidikan, dan skills. Tombol download CV dihapus karena file CV belum ada.
- **Testimonials:** halaman kosong yang jujur — belum ada testimoni. **Jangan membuat kutipan atau nama palsu.** Siapkan halaman/komponen agar mudah diisi saat testimoni nyata tersedia.

---

## 6. Design System

### 6.1 Tipografi

- **Display / Headings:** Space Grotesk Bold.
- **Body / UI:** Inter Regular & Medium.
- Skala, ukuran, line-height, dan style lengkap ada di halaman **Foundations** pada file FigCraft.

### 6.2 Palet Warna

**Dark — Midnight Blue**

| Token | Nilai |
|---|---|
| Background | `#080D19` |
| Surface | `#111827` |
| Raised / subtle | `#0C1424` |
| Surface secondary | `#172033` |
| Border | `#263449` / `#33445C` / control `#52678B` |
| Text primary | `#F8FAFC` |
| Text secondary | `#94A3B8` |
| Text muted | `#7C8CA6` |
| Primary | `#2563EB` |
| Accent | `#3B82F6` |
| Highlight | `#60A5FA` |
| Success | `#34D399` |
| Warning | `#FBBF24` |
| Error | `#F87171` |

**Light — Clean Blue**

| Token | Nilai |
|---|---|
| Background | `#F8FAFC` |
| Surface | `#FFFFFF` |
| Surface subtle | `#EFF6FF` |
| Surface secondary | `#F1F5F9` |
| Border | `#E2E8F0` / `#CBD5E1` / control `#64748B` |
| Text primary | `#0F172A` |
| Text secondary | `#475569` |
| Text muted | `#64748B` |
| Accent text | `#2563EB` |
| Primary | `#2563EB` |
| Accent | `#3B82F6` |
| Highlight | `#60A5FA` |
| Success | `#047857` |
| Warning | `#B45309` |
| Error | `#DC2626` |

> **Default theme:** ikuti preferensi sistem pengunjung (`prefers-color-scheme`), dengan pilihan manual Dark ↔ Light. Palet Midnight Blue + Electric Blue dipertahankan.

### 6.3 Komponen & Pola yang Sudah Ada di Desain

- Navbar desktop/mobile + Language Switcher + Theme Toggle + CTA `Contact Me`.
- Button (Primary, Secondary, Ghost, Inverse) dan Badge (Accent/Neutral).
- Section Heading, Experience Item / timeline, Project Card, Article/row list, Form Field, Contact Banner, Footer.
- Project preview: screenshot asli, mockup/asset repo dengan label jelas, atau architecture/status view bila screenshot belum ada.
- Visual utama: abstract orbital/blue-glow artwork dan monogram — **tanpa foto pribadi**.
- Semua frame final sudah dicek visual untuk desktop & mobile; hindari mengubah layout menjadi template generik.

### 6.4 Aksesibilitas yang Harus Dipertahankan

- Kontras teks memenuhi WCAG AA; hati-hati memakai text muted di atas surface subtle.
- Fokus keyboard terlihat, struktur heading benar, landmark semantik, skip link.
- Alt text deskriptif untuk screenshot/visual; dekorasi `alt=""`.
- `prefers-reduced-motion` untuk animasi.
- Form field punya label, error, dan status yang diumumkan.

---

## 7. Fitur Prioritas & Status Keputusan

| Fitur | Status keputusan | Catatan untuk Planning |
|---|---|---|
| Dark / Light theme toggle | **Diputuskan** | Default ikuti sistem; bisa dioverride manual; simpan preferensi pengguna. |
| Indonesian / English language switcher | **Diputuskan (fitur), konten ID belum lengkap** | Desain utama masih EN. Terjemahan ID lengkap harus dibuat/dikonfirmasi sebelum implementasi. |
| Project category filters | **Diputuskan** | 3 project: Health Pal, Weatherly, Nutritionist Website. Filter bisa sederhana/disesuaikan; jangan menambah project di luar daftar final. |
| Contact form | **UI sudah ada; backend belum diputuskan** | Rencanakan opsi: email service / server handler / `mailto:` fallback / form provider. Jangan mengarang endpoint. |
| CV Download | **Di-skip** | File/link CV belum ada; tombol download sudah dihapus dari desain. |
| Testimonials | **Diputuskan sebagai empty state** | Halaman tersedia; belum ada testimoni nyata; jangan fabrikasi. Belum ditautkan dari nav utama. |
| Blog / Technical Writing | **Tidak ditampilkan** | Tidak ada artikel; halaman blog dihapus. |
| Weatherly repo link | **Di-skip** | URL repo belum diputuskan; link GitHub dihapus dari case study Weatherly. |
| Contact form backend | **Belum diputuskan** | Lihat di atas. |
| Analytics / CMS | **Belum diputuskan** | Tidak ada di desain; bahas di Planning jika perlu. |

---

## 8. Yang Di-skip / Ditunda (Jangan Diimplementasikan Dulu)

- **Weatherly repository URL / GitHub buttons** — jangan tampilkan link repo sampai ada keputusan.
- **Download CV / file PDF CV** — tombol dan teks download CV sudah dihapus.
- **Contact form backend/email service** — UI form ada, backend belum dipilih; jangan hardcode layanan pihak ketiga tanpa keputusan.
- **Varian frame Bahasa Indonesia** — belum dibuat di FigCraft; konten EN yang dipakai di frame. Siapkan arsitektur i18n di Planning, konten ID perlu dilengkapi/dikonfirmasi.
- **Link Testimonials di navigasi utama** — halaman ada, tetapi belum ditautkan di navbar.
- **Blog / Blog Detail** — dihapus; jangan dibuat kembali.
- **X/Twitter, YouTube, Kaggle, Stack Overflow, Dribbble/Behance** — tidak ditampilkan.

---

## 9. Yang Perlu Diputuskan di Session Planning

Session baru sebaiknya **hanya membuat rencana dulu**, belum menulis kode, dan menjawab:

1. **Stack & arsitektur:** Next.js (footer desain menyebut Next.js), TypeScript, Tailwind? App Router? Static export atau server? Hosting (Vercel/GitHub Pages/ lainnya)?
2. **i18n:** pendekatan ID/EN (routing `/id` `/en`, dictionary, CMS?), siapa menyiapkan terjemahan ID lengkap? Default bahasa?
3. **Theme:** implementasi CSS variables / `class` / `data-theme`; default system preference; persist `localStorage`.
4. **Contact form:** `mailto:` fallback, API route + email provider, atau form service? Validasi, rate limit, spam protection, privasi.
5. **Testimonials:** apakah halaman tetap ada tetapi tidak di nav? Kapan ditautkan? Format data testimoni nyata nanti.
6. **Aset & screenshot:** apakah screenshot live project diambil ulang saat implementasi? Apakah perlu WebP/AVIF? Apakah screenshot project disimpan di repo?
7. **Halaman Resume & CV:** tanpa download; apakah butuh print stylesheet atau link ke LinkedIn? Konten sudah ada.
8. **Weatherly:** tunggu URL repo final; case study tetap memakai preview coming soon.
9. **Project filter:** filter kategori seperti apa yang masuk akal untuk 3 project (misal: All, Ongoing, Completed, atau berdasarkan platform)?
10. **Deployment, domain, analytics, SEO, sitemap/robots, OG image, favicon/monogram**.
11. **Testing & QA:** unit/component test, Playwright, accessibility audit, Lighthouse; target browser.
12. **Struktur konten:** apakah `portfolio.final-content.json` dijadikan sumber konten awal (`src/content`)? Jangan copy file desain FigCraft ke bundle client.

**Rekomendasi awal untuk didiskusikan, bukan keputusan final:** Next.js App Router + TypeScript + Tailwind CSS v4, static/SSG-friendly, semantic CSS variables untuk theme, dictionary i18n, `next/font` untuk Space Grotesk & Inter, Playwright + axe/Lighthouse untuk QA.

---

## 10. Batasan Konten & Etika

- Jangan mengarang pengalaman, pencapaian, fitur project, screenshot, testimoni, atau tautan.
- Project yang masih **ongoing** atau memakai **dummy data** harus berlabel jelas.
- Bedakan **personal project** dan **pekerjaan perusahaan**.
- Jangan membocorkan nama repository internal, source code, atau detail confidential Imperial Healthtech.
- Jangan menampilkan foto pribadi; gunakan monogram/logo.
- Jangan menambah project di luar 3 project final tanpa persetujuan.
- Testimonials hanya boleh menampilkan kutipan nyata dengan izin orang yang dikutip.
- CV download tidak tersedia sampai file resmi disiapkan.
- Jangan mengubah dokumen desain FigCraft dari project website tanpa izin.

---

## 11. Definition of Done (untuk Fase Implementasi Nanti)

- [ ] 8 halaman konten final tersedia: Home, About, Projects, Project Detail (3 project), Experience, Resume & CV, Contact, Testimonials.
- [ ] Responsive di desktop & mobile sesuai desain final.
- [ ] Dark & Light theme berfungsi, default mengikuti preferensi sistem, dan persist.
- [ ] Language switcher + konten ID/EN lengkap (setelah keputusan i18n).
- [ ] Project filters berfungsi sesuai keputusan Planning.
- [ ] Contact form tervalidasi dan terhubung ke mekanisme yang diputuskan (atau fallback yang jelas).
- [ ] Testimonials hanya menampilkan empty state (atau data nyata bila nanti tersedia).
- [ ] Tidak ada link/aksi untuk fitur yang di-skip.
- [ ] Aksesibilitas dasar lolos: keyboard, fokus, heading, kontras, alt text, reduced motion.
- [ ] SEO: metadata per halaman, Open Graph, canonical, sitemap, robots, structured data yang relevan.
- [ ] Performance: gambar teroptimasi, font lokal/next/font, tidak ada layout shift besar.
- [ ] Konten sesuai `portfolio.final-content.json` dan tidak ada klaim fiktif.
- [ ] Tidak ada data sensitif, kredensial, atau informasi perusahaan yang bocor.
- [ ] Build & deploy berhasil di target hosting yang diputuskan.

---

## 12. Prompt Siap Pakai untuk Session Planning

Salin prompt berikut di session baru bersama README ini:

> Saya ingin membuat website personal portfolio untuk **Fahreza Haidar Avif**. Baca `README.md` ini, lalu baca dokumen referensi di `/home/fahrezahaydar/Documents/ArtCraft/Agents/FigCraft/personal-portfolio-midnight-blue.figcraft`, `portfolio.final-content.json`, dan ekspor PNG di `personal-portfolio-final-exports/`.
>
> **Tugasmu sekarang hanya membuat Planning teknis implementasi website — jangan mulai menulis kode dulu.** Buat rencana yang mencakup: stack & arsitektur, struktur folder, strategi i18n ID/EN, theme Dark/Light, konten & aset, routing/halaman, fitur prioritas, hal-hal yang di-skip, testing/QA, SEO/aksesibilitas/performance, deployment, urutan milestone, dan daftar keputusan yang perlu saya konfirmasi. Jangan mengarang URL Weatherly, file CV, testimoni, atau backend contact form. Setelah saya setujui planning-nya, baru kita mulai implementasi.

---

## 13. Catatan Aset & Referensi

- **Screenshot & visual project:** tersedia di `github-project-assets/` dan sudah dipakai pada desain/ekspor final. Periksa ulang hak/izin tampilan sebelum publikasi produksi.
- **Weatherly:** belum ada screenshot; desain memakai visual abstrak + label “preview coming soon”.
- **Health Pal:** tidak ada screenshot UI di repo; desain memakai architecture/status view dengan label jujur.
- **Nutritionist Website:** screenshot diambil dari live deployment GitHub Pages dan disimpan sebagai aset desain.
- **Monogram:** huruf `//` + wordmark Fahreza Haidar Avif di desain; logo/ikon final dapat memakai monogram FH/FHA.
- **Font:** Space Grotesk (Google Fonts) & Inter (Google Fonts) — cek lisensi sebelum bundling.
- **Sumber konten final:** `portfolio.final-content.json` dan dokumen FigCraft final. File lama (`github-projects.collection.json`) sudah ditandai deprecated dan tidak boleh dipakai sebagai sumber konten.

---

## 14. Panduan Developer (implementasi selesai — 22 Des 2026)

> **Live:** https://portofolio.ejcrafts.web.id/ (custom domain GitHub Pages; `https://fahrezahaydar.github.io/` redirect ke sini) · **Repo:** `fahrezahaydar.github.io` (branch `main`) · **Stack:** Next.js 16.5.3 (static export) + React 19.3.1 + TypeScript 6.0.3 + Tailwind CSS 4.3.5 + next-intl 4.17.4.
> **Catatan:** dokumen ini adalah brief awal; rencana teknis & keputusan lengkap ada di `PLANNING.md`, log konten di `docs/content-decisions.md`, laporan QA di `docs/qa/lighthouse-m6.md`.

### Perintah
| Perintah | Fungsi |
|---|---|
| `npm install` | Install dependencies (Node `>=22.22.2`; CI memakai Node 24) |
| `npm run dev` | Dev server lokal |
| `npm run build` | Static export ke `out/` (26 halaman statis) |
| `npm run check` | `tsc --noEmit` |
| `npm run lint` | ESLint CLI (flat config `eslint-config-next`) |
| `npm run format` / `format:check` | Prettier + plugin Tailwind |
| `npm run validate:content` | Validator konten EN/ID (Zod, paritas, link wajib/terlarang, fakta terkoreksi) |
| `npm run test:unit` | Vitest (20 unit test: schema, filter, contact/mailto, tema, SEO/JSON-LD) |
| `npm run test:e2e` | Playwright + axe terhadap `out/` (117 test) — jalankan `npm run build` dulu & `npx playwright install chromium` |
| `npm run prepare:images` | Regenerate 30 screenshot AVIF/WebP (480/800/1200), 8 OG image 1200×630, favicon/ikon — sumber raw di `docs/reference/project-assets/` |

### Environment
- `SITE_URL` — origin absolut untuk canonical/hreflang/OG/sitemap/JSON-LD (default `https://portofolio.ejcrafts.web.id`).
- `BASE_PATH` — kosong untuk GitHub Pages user site; diisi hanya bila di-host di subpath.
- Contoh di `.env.example`; tidak ada rahasia di repo. Konfigurasi ada di `next.config.ts`.

### Struktur & konvensi
- **Konten:** `src/content/{en,id}/` (per halaman + `caseStudies/`), `src/content/site.ts` (fakta netral locale), `src/messages/{en,id}.json` (UI chrome). Komponen tidak menyimpan copy & tidak memakai hex mentah — semua lewat token di `src/app/globals.css`.
- **Komponen:** shared di `src/components/{layout,ui,artwork,sections,projects,seo}/`; komponen khusus satu route di folder privat `_components/` route tersebut, mis. `src/app/[locale]/_components/home/`, `about/_components/`, `projects/_components/`, `projects/[slug]/_components/{weatherly,health-pal,nutritionist}/`, `contact/_components/`, `resume/_components/`, `experience/_components/`, `testimonials/_components/`.
- **i18n:** next-intl static export dengan `setRequestLocale` di `[locale]/layout.tsx` + tiap page; prefix selalu `/en/` `/id/`; redirect statis di `src/app/page.tsx` (stored `fha-lang` → browser → EN).
- **SEO:** `src/lib/seo.ts` (`buildPageMetadata`, `ogImagePath`), `src/lib/jsonld.ts` (`buildJsonLd`), metadata routes `src/app/{sitemap,robots,manifest}.ts`.
- **Tema:** token Dark/Light di `globals.css`, boot script inline di `src/lib/theme.ts`, toggle `ThemeToggle` (`fha-theme`).
- **Testing:** `src/tests/*.test.ts` (Vitest), `e2e/*.spec.ts` (Playwright + axe + invariant SEO/a11y/responsif), `scripts/serve-out.mjs` (server statis untuk E2E/smoke).
- **Aset:** raw screenshot hanya di `docs/reference/project-assets/`; hasil olahan di `public/images/`; ikon di `public/icons/` + `public/favicon.*`.

### CI / Deploy
- `.github/workflows/ci.yml` — untuk push non-`main` & PR: typecheck → lint → format → validate content → unit test → build → install Playwright Chromium → E2E + axe.
- `.github/workflows/deploy.yml` — push ke `main`: langkah yang sama lalu upload artifact `out/` dan deploy ke GitHub Pages (source: GitHub Actions). URL live: https://portofolio.ejcrafts.web.id/ (custom domain; `public/CNAME`).

### Sebelum launch (tindakan pemilik)
- **P3** — review & setujui seluruh copy Bahasa Indonesia (`src/content/id/`, `src/messages/id.json`, glosarium `docs/content-decisions.md` §6).
- **P2** — konfirmasi lisensi/ketentuan template Figma Nutritionist & hak tampil screenshot (fallback: artwork CSS).
- Spot-check manual browser (Safari/Firefox/iOS) & pembaca layar; target launch 4 Januari 2027.
