import { describe, expect, it } from 'vitest';
import { en } from '@/content/en';
import { id } from '@/content/id';
import { buildJsonLd } from '@/lib/jsonld';
import { buildPageMetadata, localizedPath, ogImagePath } from '@/lib/seo';

const SITE_URL = 'https://portofolio.ejcrafts.web.id';

type Graph = { '@type': string; [key: string]: unknown };

function nodes(locale: 'en' | 'id', path: string): Graph[] {
  const data = buildJsonLd(locale, path, locale === 'en' ? en : id);
  expect(data).not.toBeNull();
  return data!['@graph'] as Graph[];
}

function nodeOfType(list: Graph[], type: string): Graph {
  const found = list.find((node) => node['@type'] === type);
  expect(found, `missing @type ${type}`).toBeTruthy();
  return found!;
}

describe('URL, metadata & OG helpers', () => {
  it('localizedPath always prefixes locale and trailing slash', () => {
    expect(localizedPath('en', '/')).toBe('/en/');
    expect(localizedPath('id', '/about')).toBe('/id/about/');
    expect(localizedPath('en', '/projects/health-pal')).toBe('/en/projects/health-pal/');
  });

  it('ogImagePath maps pages to the right localized OG image', () => {
    expect(ogImagePath('/', 'en')).toBe('/images/og/og-default-en.png');
    expect(ogImagePath('/about', 'id')).toBe('/images/og/og-default-id.png');
    expect(ogImagePath('/projects/health-pal', 'en')).toBe('/images/og/og-health-pal-en.png');
    expect(ogImagePath('/projects/weatherly', 'id')).toBe('/images/og/og-weatherly-id.png');
    expect(ogImagePath('/projects/nutritionist-website', 'en')).toBe(
      '/images/og/og-nutritionist-en.png',
    );
  });

  it('buildPageMetadata produces canonical, hreflang, OG image and twitter fields', () => {
    const meta = buildPageMetadata({ locale: 'id', path: '/about', meta: id.meta.about });
    expect(meta.title).toEqual({ absolute: id.meta.about.title });
    expect(meta.alternates?.canonical).toBe(`${SITE_URL}/id/about/`);
    expect(meta.alternates?.languages).toEqual({
      en: `${SITE_URL}/en/about/`,
      id: `${SITE_URL}/id/about/`,
      'x-default': `${SITE_URL}/en/about/`,
    });
    expect(meta.openGraph?.images).toEqual([
      {
        url: `${SITE_URL}/images/og/og-default-id.png`,
        width: 1200,
        height: 630,
        alt: id.meta.about.title,
      },
    ]);
    expect(meta.twitter?.images).toEqual([`${SITE_URL}/images/og/og-default-id.png`]);
    expect(meta.robots).toBeUndefined();
  });

  it('noindex pages get robots noindex/follow', () => {
    const meta = buildPageMetadata({
      locale: 'en',
      path: '/testimonials',
      meta: en.meta.testimonials,
      noindex: true,
    });
    expect(meta.robots).toEqual({ index: false, follow: true });
    expect(meta.openGraph?.images).toEqual([
      {
        url: `${SITE_URL}/images/og/og-default-en.png`,
        width: 1200,
        height: 630,
        alt: en.meta.testimonials.title,
      },
    ]);
  });
});

describe('JSON-LD builder', () => {
  it('home has WebSite + Person + ProfilePage with locale', () => {
    const list = nodes('en', '/');
    const website = nodeOfType(list, 'WebSite');
    const person = nodeOfType(list, 'Person');
    const profile = nodeOfType(list, 'ProfilePage');
    expect(website.inLanguage).toBe('en');
    expect(person.email).toBe('mailto:fahrezahaydar@gmail.com');
    expect(person.sameAs).toHaveLength(3);
    expect(profile.mainEntity).toEqual({ '@id': `${SITE_URL}/#person` });
    expect(nodeOfType(nodes('id', '/'), 'ProfilePage').inLanguage).toBe('id');
  });

  it('inner pages include a page node + localized BreadcrumbList', () => {
    const enAbout = nodes('en', '/about');
    expect(nodeOfType(enAbout, 'AboutPage').inLanguage).toBe('en');
    expect(
      (nodeOfType(enAbout, 'BreadcrumbList').itemListElement as Graph[]).map((i) => i.name),
    ).toEqual(['Home', 'About']);

    const idAbout = nodes('id', '/about');
    expect(
      (nodeOfType(idAbout, 'BreadcrumbList').itemListElement as Graph[]).map((i) => i.name),
    ).toEqual(['Beranda', 'Tentang']);

    const projects = nodes('en', '/projects');
    const list = nodeOfType(projects, 'CollectionPage').mainEntity as Graph;
    expect(list['@type']).toBe('ItemList');
    expect(list.numberOfItems).toBe(3);
    expect(nodeOfType(nodes('en', '/contact'), 'ContactPage')).toBeTruthy();
    expect(nodeOfType(nodes('id', '/experience'), 'WebPage')).toBeTruthy();
  });

  it('case studies emit CreativeWork/SoftwareSourceCode with valid links only', () => {
    const health = nodeOfType(nodes('en', '/projects/health-pal'), 'SoftwareSourceCode');
    expect(health.codeRepository).toBe('https://github.com/fahrezahaydar/health_pal');

    const weatherly = nodeOfType(nodes('en', '/projects/weatherly'), 'CreativeWork');
    expect(weatherly.codeRepository).toBeUndefined();

    const nutritionist = nodeOfType(nodes('en', '/projects/nutritionist-website'), 'CreativeWork');
    const parts = nutritionist.hasPart as Graph[];
    expect(parts).toHaveLength(3);
    expect(parts.map((part) => part.codeRepository)).toEqual([
      'https://github.com/fahrezahaydar/next_nutritionist',
      'https://github.com/fahrezahaydar/svelte_nutritionist',
      'https://github.com/fahrezahaydar/jaspr_nutritionists',
    ]);
  });

  it('never adds ratings or reviews and skips noindex/testimonials & preview', () => {
    for (const locale of ['en', 'id'] as const) {
      for (const path of [
        '/',
        '/about',
        '/projects',
        '/projects/health-pal',
        '/projects/weatherly',
        '/projects/nutritionist-website',
        '/experience',
        '/resume',
        '/contact',
      ]) {
        const serialized = JSON.stringify(buildJsonLd(locale, path, locale === 'en' ? en : id));
        expect(serialized).not.toContain('aggregateRating');
        expect(serialized).not.toContain('ratingValue');
        expect(serialized).not.toContain('"review"');
      }
      expect(buildJsonLd(locale, '/testimonials', locale === 'en' ? en : id)).toBeNull();
      expect(buildJsonLd(locale, '/preview', locale === 'en' ? en : id)).toBeNull();
    }
  });
});
