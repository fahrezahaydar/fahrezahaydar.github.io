#!/usr/bin/env node
/**
 * Asset pipeline — run with `npm run prepare:images` (Node >= 22.22 native TS + sharp).
 *
 * 1. Screenshots (M5f): docs/reference/project-assets/<key>.png (1440×1100)
 *    → public/images/projects/nutritionist/<key>-<width>.<avif|webp> (480/800/1200)
 * 2. OG images (M5g): 8 PNGs 1200×630 → public/images/og/og-<page>-<locale>.png
 * 3. Icons (M5g): favicon.svg, favicon.ico, apple-touch-icon.png,
 *    icons/icon-192.png, icons/icon-512.png, icons/icon-maskable-512.png
 *
 * Generated files are committed; raw screenshots stay in docs/reference only.
 */
import { mkdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

import { site } from '../src/content/site.ts';
import { en } from '../src/content/en/index.ts';
import { id } from '../src/content/id/index.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const siteUrl = (process.env.SITE_URL ?? 'https://portofolio.ejcrafts.web.id').replace(/\/+$/, '');
const siteHost = new URL(siteUrl).host;
const sourceDir = path.join(root, 'docs/reference/project-assets');
const screenshotsDir = path.join(root, 'public/images/projects/nutritionist');
const ogDir = path.join(root, 'public/images/og');
const iconsDir = path.join(root, 'public/icons');

/* -------------------------------------------------------------------------- */
/* 1. Responsive project screenshots                                          */
/* -------------------------------------------------------------------------- */

const SHOT_KEYS = [
  'nextnutri-home',
  'nextnutri-pricing',
  'svelte-home',
  'svelte-team',
  'jaspr-home',
];
const SHOT_WIDTHS = [480, 800, 1200];

async function generateScreenshots() {
  await mkdir(screenshotsDir, { recursive: true });
  let generated = 0;
  let totalBytes = 0;

  for (const key of SHOT_KEYS) {
    const source = path.join(sourceDir, `${key}.png`);
    const info = await stat(source).catch(() => null);
    if (!info?.isFile()) {
      console.error(`✗ Missing source screenshot: ${source}`);
      process.exit(1);
    }

    for (const width of SHOT_WIDTHS) {
      const base = sharp(source).resize({ width, withoutEnlargement: true });
      for (const format of ['avif', 'webp']) {
        const fileName = `${key}-${width}.${format}`;
        const target = path.join(screenshotsDir, fileName);
        const pipeline =
          format === 'avif'
            ? base.clone().avif({ quality: 50, effort: 4 })
            : base.clone().webp({ quality: 78 });
        const result = await pipeline.toFile(target);
        generated += 1;
        totalBytes += result.size;
      }
    }
  }

  console.log(
    `✓ Screenshots: ${generated} files (${(totalBytes / 1024).toFixed(0)} KB) → public/images/projects/nutritionist/`,
  );
}

/* -------------------------------------------------------------------------- */
/* 2. OG images (1200×630)                                                    */
/* -------------------------------------------------------------------------- */

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function wrapLines(text, maxChars, maxLines) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, maxLines);
  kept[maxLines - 1] = `${kept[maxLines - 1].replace(/[\s.,;:]+$/, '')}…`;
  return kept;
}

const OG_SUBTITLES = {
  'health-pal': {
    en: 'Personal Flutter project implementing Figma interfaces with Supabase and Firebase.',
    id: 'Proyek pribadi Flutter yang mengimplementasikan antarmuka Figma dengan Supabase dan Firebase.',
  },
  weatherly: {
    en: 'An ongoing personal Flutter project exploring a clean weather app experience.',
    id: 'Proyek pribadi Flutter yang sedang berjalan untuk pengalaman aplikasi cuaca yang bersih.',
  },
  'nutritionist-website': {
    en: 'One Figma design implemented as three static websites: Next.js, SvelteKit, and Jaspr.',
    id: 'Satu desain Figma diimplementasikan sebagai tiga situs statis: Next.js, SvelteKit, dan Jaspr.',
  },
};

function ogSpecs(locale, content) {
  const home = content.home.hero;
  return [
    {
      slug: 'default',
      eyebrow: home.status,
      title: home.headline,
      subtitle: `${home.role} — ${home.facts[1].value}`,
    },
    {
      slug: 'health-pal',
      eyebrow: content.caseStudies.healthPal.header.eyebrow,
      title: content.caseStudies.healthPal.header.title,
      subtitle: OG_SUBTITLES['health-pal'][locale],
    },
    {
      slug: 'weatherly',
      eyebrow: content.caseStudies.weatherly.header.eyebrow,
      title: content.caseStudies.weatherly.header.title,
      subtitle: OG_SUBTITLES.weatherly[locale],
    },
    {
      slug: 'nutritionist',
      eyebrow: content.caseStudies.nutritionist.header.eyebrow,
      title: content.caseStudies.nutritionist.header.title.split(' — ')[0],
      subtitle: OG_SUBTITLES['nutritionist-website'][locale],
    },
  ];
}

function buildOgSvg({ eyebrow, title, subtitle }) {
  const titleLines = wrapLines(title, 22, 2);
  const subtitleLines = wrapLines(subtitle, 54, 2);
  const eyebrowText = eyebrow.length > 64 ? `${eyebrow.slice(0, 63)}…` : eyebrow;

  const titleStart = 322;
  const titleLineHeight = 72;
  const subtitleStart = titleStart + (titleLines.length - 1) * titleLineHeight + 64;

  const titleTspans = titleLines
    .map(
      (line, index) =>
        `<text x="76" y="${titleStart + index * titleLineHeight}" font-family="Inter, 'Liberation Sans', sans-serif" font-size="64" font-weight="700" letter-spacing="-1.5" fill="#F8FAFC">${escapeXml(line)}</text>`,
    )
    .join('\n    ');

  const subtitleTspans = subtitleLines
    .map(
      (line, index) =>
        `<text x="76" y="${subtitleStart + index * 38}" font-family="Inter, 'Liberation Sans', sans-serif" font-size="27" font-weight="400" fill="#94A3B8">${escapeXml(line)}</text>`,
    )
    .join('\n    ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0C1424"/>
      <stop offset="0.55" stop-color="#080D19"/>
      <stop offset="1" stop-color="#0B1730"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.84" cy="0.36" r="0.55">
      <stop offset="0" stop-color="#2563EB" stop-opacity="0.5"/>
      <stop offset="1" stop-color="#2563EB" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#60A5FA"/>
      <stop offset="1" stop-color="#2563EB"/>
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>

  <g opacity="0.9">
    <circle cx="1010" cy="300" r="206" fill="none" stroke="#263449" stroke-width="1.5"/>
    <circle cx="1010" cy="300" r="150" fill="none" stroke="#3B82F6" stroke-opacity="0.35" stroke-width="1.5"/>
    <circle cx="1010" cy="300" r="100" fill="none" stroke="#60A5FA" stroke-opacity="0.5" stroke-width="1.5"/>
    <circle cx="1010" cy="300" r="54" fill="url(#bar)"/>
    <circle cx="992" cy="282" r="11" fill="#BFDBFE" fill-opacity="0.85"/>
    <circle cx="1104" cy="190" r="4" fill="#60A5FA"/>
    <circle cx="884" cy="422" r="3" fill="#60A5FA"/>
  </g>

  <g transform="translate(76 60) scale(1.4)" fill="url(#bar)">
    <path d="M10.4 1 2.2 21h5.1L15.5 1h-5.1Z"/>
    <path d="M22.3 1l-8.2 20h5.1L27.4 1h-5.1Z"/>
  </g>
  <text x="130" y="88" font-family="Inter, 'Liberation Sans', sans-serif" font-size="26" font-weight="700" letter-spacing="-0.2" fill="#F8FAFC">${escapeXml(site.fullName)}</text>

  <text x="76" y="226" font-family="Inter, 'Liberation Sans', sans-serif" font-size="21" font-weight="600" letter-spacing="1.4" fill="#60A5FA">${escapeXml(eyebrowText.toUpperCase())}</text>

  <g>
    ${titleTspans}
  </g>
  <g>
    ${subtitleTspans}
  </g>

  <rect x="76" y="546" width="64" height="5" rx="2.5" fill="#2563EB"/>
  <text x="76" y="592" font-family="Inter, 'Liberation Sans', sans-serif" font-size="22" font-weight="500" fill="#94A3B8">${escapeXml(siteHost)}</text>
</svg>`;
}

async function generateOgImages() {
  await mkdir(ogDir, { recursive: true });
  let count = 0;

  for (const [locale, content] of [
    ['en', en],
    ['id', id],
  ]) {
    for (const spec of ogSpecs(locale, content)) {
      const svg = buildOgSvg(spec);
      const target = path.join(ogDir, `og-${spec.slug}-${locale}.png`);
      await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(target);
      count += 1;
    }
  }

  console.log(`✓ OG images: ${count} PNGs (1200×630) → public/images/og/`);
}

/* -------------------------------------------------------------------------- */
/* 3. Favicon / PWA icons                                                     */
/* -------------------------------------------------------------------------- */

function buildIconSvg({ rounded = true, markScale = 8.4 } = {}) {
  const markWidth = 28 * markScale;
  const markHeight = 22 * markScale;
  const tx = (512 - markWidth) / 2;
  const ty = (512 - markHeight) / 2;
  const rx = rounded ? 116 : 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0C1424"/>
      <stop offset="1" stop-color="#080D19"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.82" cy="0.22" r="0.62">
      <stop offset="0" stop-color="#2563EB" stop-opacity="0.4"/>
      <stop offset="1" stop-color="#2563EB" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#60A5FA"/>
      <stop offset="1" stop-color="#2563EB"/>
    </linearGradient>
    <clipPath id="clip"><rect width="512" height="512" rx="${rx}"/></clipPath>
  </defs>
  <g clip-path="url(#clip)">
    <rect width="512" height="512" fill="url(#bg)"/>
    <rect width="512" height="512" fill="url(#glow)"/>
  </g>
  <g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${markScale})" fill="url(#bar)">
    <path d="M10.4 1 2.2 21h5.1L15.5 1h-5.1Z"/>
    <path d="M22.3 1l-8.2 20h5.1L27.4 1h-5.1Z"/>
  </g>
</svg>`;
}

function buildIco(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);

  const directory = Buffer.alloc(16 * entries.length);
  let offset = 6 + directory.length;
  const images = [];

  entries.forEach(({ size, png }, index) => {
    const base = index * 16;
    directory.writeUInt8(size >= 256 ? 0 : size, base);
    directory.writeUInt8(size >= 256 ? 0 : size, base + 1);
    directory.writeUInt8(0, base + 2);
    directory.writeUInt8(0, base + 3);
    directory.writeUInt16LE(1, base + 4);
    directory.writeUInt16LE(32, base + 6);
    directory.writeUInt32LE(png.length, base + 8);
    directory.writeUInt32LE(offset, base + 12);
    offset += png.length;
    images.push(png);
  });

  return Buffer.concat([header, directory, ...images]);
}

async function generateIcons() {
  await mkdir(iconsDir, { recursive: true });

  const roundedSvg = buildIconSvg({ rounded: true, markScale: 8.4 });
  const squareSvg = buildIconSvg({ rounded: false, markScale: 8.4 });
  const maskableSvg = buildIconSvg({ rounded: false, markScale: 6.4 });

  await writeFile(path.join(root, 'public/favicon.svg'), roundedSvg, 'utf8');
  await sharp(Buffer.from(squareSvg))
    .resize(180, 180)
    .png()
    .toFile(path.join(root, 'public/apple-touch-icon.png'));
  await sharp(Buffer.from(roundedSvg))
    .resize(192, 192)
    .png()
    .toFile(path.join(iconsDir, 'icon-192.png'));
  await sharp(Buffer.from(roundedSvg))
    .resize(512, 512)
    .png()
    .toFile(path.join(iconsDir, 'icon-512.png'));
  await sharp(Buffer.from(maskableSvg))
    .resize(512, 512)
    .png()
    .toFile(path.join(iconsDir, 'icon-maskable-512.png'));

  const icoEntries = [];
  for (const size of [16, 32]) {
    const png = await sharp(Buffer.from(roundedSvg)).resize(size, size).png().toBuffer();
    icoEntries.push({ size, png });
  }
  await writeFile(path.join(root, 'public/favicon.ico'), buildIco(icoEntries));

  console.log(
    '✓ Icons: favicon.svg, favicon.ico, apple-touch-icon.png, icons/icon-{192,512,maskable-512}.png',
  );
}

await generateScreenshots();
await generateOgImages();
await generateIcons();
console.log('✓ Asset pipeline complete');
