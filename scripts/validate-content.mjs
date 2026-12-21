#!/usr/bin/env node
/**
 * Content validator (M2) — run with `npm run validate:content` (Node >= 22.22 native TS).
 *
 * Checks:
 *  1. Zod schema validity for site data, EN bundle, ID bundle.
 *  2. Strict structural parity between EN and ID (same keys, array lengths, primitive types).
 *  3. Non-empty strings everywhere (content + UI messages).
 *  4. Internal/external link integrity + required links, forbidden links/strings.
 *  5. Approved claim corrections are present (spot checks).
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { site } from '../src/content/site.ts';
import { en } from '../src/content/en/index.ts';
import { id } from '../src/content/id/index.ts';
import { siteSchema, contentBundleSchema } from '../src/content/schema.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];

/* ------------------------------ 1. Zod parsing ----------------------------- */

function zodIssues(label, result) {
  if (result.success) return;
  for (const issue of result.error.issues) {
    errors.push(`[schema:${label}] ${issue.path.join('.') || '(root)'} — ${issue.message}`);
  }
}

zodIssues('site', siteSchema.safeParse(site));
zodIssues('en', contentBundleSchema.safeParse(en));
zodIssues('id', contentBundleSchema.safeParse(id));

const messagesEn = JSON.parse(readFileSync(path.join(root, 'src/messages/en.json'), 'utf8'));
const messagesId = JSON.parse(readFileSync(path.join(root, 'src/messages/id.json'), 'utf8'));
/* --------------------------- 2. Structural parity -------------------------- */

function compareShape(a, b, at) {
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b)) {
      errors.push(`[parity] ${at}: array vs non-array`);
      return;
    }
    if (a.length !== b.length) {
      errors.push(`[parity] ${at}: array length ${a.length} (en) vs ${b.length} (id)`);
      return;
    }
    a.forEach((item, index) => compareShape(item, b[index], `${at}[${index}]`));
    return;
  }
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    const keysA = Object.keys(a).sort();
    const keysB = Object.keys(b).sort();
    if (keysA.join('|') !== keysB.join('|')) {
      const missing = keysA.filter((k) => !keysB.includes(k));
      const extra = keysB.filter((k) => !keysA.includes(k));
      errors.push(
        `[parity] ${at}: keys differ (missing in id: ${missing.join(', ') || '-'}; extra in id: ${extra.join(', ') || '-'})`,
      );
      return;
    }
    for (const key of keysA) compareShape(a[key], b[key], `${at}.${key}`);
    return;
  }
  if (typeof a !== typeof b) {
    errors.push(`[parity] ${at}: type ${typeof a} (en) vs ${typeof b} (id)`);
  }
  if ((a === null) !== (b === null)) {
    errors.push(`[parity] ${at}: null mismatch`);
  }
}

compareShape(en, id, 'content');
compareShape(messagesEn, messagesId, 'messages');

/* ------------------------------ 3. Non-empty ------------------------------- */

function collectStrings(value, at, out) {
  if (typeof value === 'string') {
    if (value.trim().length === 0) errors.push(`[empty] ${at}`);
    out.push(value);
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => collectStrings(item, `${at}[${index}]`, out));
  } else if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) collectStrings(item, `${at}.${key}`, out);
  }
}

const enStrings = [];
const idStrings = [];
const msgEnStrings = [];
const msgIdStrings = [];
collectStrings(en, 'en', enStrings);
collectStrings(id, 'id', idStrings);
collectStrings(messagesEn, 'messages.en', msgEnStrings);
collectStrings(messagesId, 'messages.id', msgIdStrings);

/* --------------------------------- 4. Links -------------------------------- */

const ALLOWED_INTERNAL = new Set([
  '/',
  '/about',
  '/projects',
  '/projects/health-pal',
  '/projects/weatherly',
  '/projects/nutritionist-website',
  '/experience',
  '/resume',
  '/contact',
  '/testimonials',
  '#selected-work',
  '#repositories',
]);

function collectHrefs(value, at, out) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => collectHrefs(item, `${at}[${index}]`, out));
  } else if (value && typeof value === 'object') {
    if (typeof value.href === 'string') out.push({ at: `${at}.href`, href: value.href });
    for (const [key, item] of Object.entries(value)) collectHrefs(item, `${at}.${key}`, out);
  }
}

for (const [label, bundle] of [
  ['en', en],
  ['id', id],
]) {
  const hrefs = [];
  collectHrefs(bundle, label, hrefs);
  for (const { at, href } of hrefs) {
    if (href.startsWith('#')) {
      if (!ALLOWED_INTERNAL.has(href)) errors.push(`[link] ${at}: unknown anchor "${href}"`);
    } else if (href.startsWith('/')) {
      if (!ALLOWED_INTERNAL.has(href)) errors.push(`[link] ${at}: unknown internal path "${href}"`);
    } else if (href.startsWith('https://')) {
      if (href.includes('github.com/fahrezahaydar/weatherly') || href.includes('/weatherly.git')) {
        errors.push(`[link] ${at}: forbidden Weatherly repository link`);
      }
    } else {
      errors.push(`[link] ${at}: href must be internal path, anchor, or https URL — got "${href}"`);
    }
  }
}

// Required links/records exist in the site data and surface in content.
const nutritionist = site.nutritionist;
const REQUIRED_URLS = [
  site.githubUrl,
  site.linkedinUrl,
  site.instagramUrl,
  site.healthPalRepoUrl,
  nutritionist.nextRepoUrl,
  nutritionist.svelteRepoUrl,
  nutritionist.jasprRepoUrl,
  nutritionist.nextDemoUrl,
  nutritionist.svelteDemoUrl,
  nutritionist.jasprDemoUrl,
  nutritionist.svelteComparisonUrl,
  nutritionist.templateCreditUrl,
];

const haystacks = {
  en: JSON.stringify({ site, en, messagesEn }),
  id: JSON.stringify({ site, id, messagesId }),
};
for (const [label, haystack] of Object.entries(haystacks)) {
  for (const url of REQUIRED_URLS) {
    if (!haystack.includes(url)) errors.push(`[required-link] ${label}: missing ${url}`);
  }
  if (!haystack.includes(site.email))
    errors.push(`[required-link] ${label}: missing email ${site.email}`);
}

// The 3 Nutritionist repos + 3 demos must all be rendered from content.
for (const [label, bundle] of [
  ['en', en],
  ['id', id],
]) {
  const serialized = JSON.stringify(bundle);
  for (const url of [
    nutritionist.nextRepoUrl,
    nutritionist.svelteRepoUrl,
    nutritionist.jasprRepoUrl,
    nutritionist.nextDemoUrl,
    nutritionist.svelteDemoUrl,
    nutritionist.jasprDemoUrl,
  ]) {
    if (!serialized.includes(url))
      errors.push(`[required-link] ${label}: content bundle missing ${url}`);
  }
  if (!serialized.includes(site.healthPalRepoUrl)) {
    errors.push(`[required-link] ${label}: content bundle missing ${site.healthPalRepoUrl}`);
  }
  if (!serialized.includes(nutritionist.templateCreditUrl)) {
    errors.push(`[required-link] ${label}: content bundle missing template credit URL`);
  }
}

/* --------------------------- Forbidden strings/links ----------------------- */

const FORBIDDEN = [
  // skipped features / links
  'weatherly.git',
  'github.com/fahrezahaydar/weatherly',
  'x.com/',
  'twitter.com',
  'youtube.com',
  'kaggle.com',
  'stackoverflow.com',
  'dribbble.com',
  'behance.net',
  'download cv',
  'download resume',
  'unduh cv',
  // stale FigCraft props / placeholder copy (I-10)
  'hello@example.com',
  'x / twitter',
  'three sample case studies',
  'replace them with your own',
  'sample section',
  'sample excerpt',
  'sample date',
  'lorem ipsum',
  // rejected / outdated claims (I-1, I-2, I-3, I-5)
  'github-verified',
  'github verified',
  '03 / 05',
  'public repository on github',
  '2022 — present',
  'edge functions',
  'postgis',
  'flutter 3.10.3',
  'sveltekit 5',
  'typescript shared across the three builds',
  '935 kb',
  '100+',
  'commits on main',
  'readme reports 0%',
  'test coverage — deferred',
  'lottie',
  'deep link',
];

for (const [label, strings] of [
  ['en', enStrings],
  ['id', idStrings],
  ['messages.en', msgEnStrings],
  ['messages.id', msgIdStrings],
]) {
  const joined = strings.join('\n').toLowerCase();
  for (const needle of FORBIDDEN) {
    if (joined.includes(needle)) errors.push(`[forbidden] ${label}: found "${needle}"`);
  }
}

/* --------------------- Approved corrections are present -------------------- */

const REQUIRED_FACTS = {
  en: [
    '331',
    '≈ 892 KB',
    '332 tests',
    'SvelteKit 3',
    'Dart SDK ^3.10.4',
    'Postgres RPC',
    'Sep 2025 — Present',
    '3 roles since 2022',
    'repository not published yet',
    'CASE STUDY 03 / 03 · PERSONAL PROJECT',
  ],
  id: [
    '331',
    '≈ 892 KB',
    '332 test',
    'SvelteKit 3',
    'Dart SDK ^3.10.4',
    'Postgres RPC',
    'Sep 2025 — Sekarang',
    '3 peran sejak 2022',
    'repositori belum dipublikasikan',
    'STUDI KASUS 03 / 03 · PROYEK PRIBADI',
  ],
};

for (const [label, needles] of Object.entries(REQUIRED_FACTS)) {
  const joined = (label === 'en' ? enStrings : idStrings).join('\n');
  for (const needle of needles) {
    if (!joined.includes(needle)) errors.push(`[fact] ${label}: expected "${needle}"`);
  }
}

// Total: 20 content pages worth of section copy; sanity check array lengths enforced by schema already.

/* --------------------------------- Report --------------------------------- */

if (errors.length > 0) {
  console.error(
    `✗ Content validation failed (${errors.length} issue${errors.length === 1 ? '' : 's'}):`,
  );
  for (const line of errors) console.error(`  - ${line}`);
  process.exit(1);
}

console.log('✓ Content validation passed');
console.log(
  `  EN: ${enStrings.length} strings · ID: ${idStrings.length} strings · messages EN/ID: ${msgEnStrings.length}/${msgIdStrings.length} strings`,
);
console.log(
  `  Required links: ${REQUIRED_URLS.length + 1} · Forbidden patterns checked: ${FORBIDDEN.length}`,
);
