/* eslint-disable @typescript-eslint/no-explicit-any */
import { expect, test, type APIRequestContext } from '@playwright/test';

const SITE_URL = 'https://portofolio.ejcrafts.web.id';
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const PAGE_PATHS = [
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
] as const;

type Node = Record<string, any>;

async function jsonLdNodes(request: APIRequestContext, url: string): Promise<Node[]> {
  const html = await (await request.get(url)).text();
  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const nodes: Node[] = [];
  for (const [, raw] of scripts) {
    // `<` must be escaped inside the inline JSON script.
    expect(raw).not.toContain('<');
    const data = JSON.parse(raw);
    expect(data['@context']).toBe('https://schema.org');
    expect(Array.isArray(data['@graph'])).toBe(true);
    nodes.push(...data['@graph']);
  }
  return nodes;
}

function byType(nodes: Node[], type: string): Node {
  const found = nodes.find((node) => node['@type'] === type);
  expect(found, `node @type=${type}`).toBeTruthy();
  return found as Node;
}

test.describe('structured data — JSON-LD (M6)', () => {
  test('home has WebSite + Person + ProfilePage in the right language', async ({ request }) => {
    for (const locale of ['en', 'id'] as const) {
      const nodes = await jsonLdNodes(request, `/${locale}/`);
      const website = byType(nodes, 'WebSite');
      const person = byType(nodes, 'Person');
      const profile = byType(nodes, 'ProfilePage');

      expect(website.inLanguage).toBe(locale);
      expect(website.publisher).toEqual({ '@id': PERSON_ID });
      expect(person['@id']).toBe(PERSON_ID);
      expect(person.email).toBe('mailto:fahrezahaydar@gmail.com');
      expect(person.jobTitle).toContain(
        locale === 'en' ? 'Junior Software Engineer' : 'Software Engineer Junior',
      );
      expect(person.sameAs).toEqual([
        'https://github.com/fahrezahaydar',
        'https://www.linkedin.com/in/fahrezahaydar/',
        'https://www.instagram.com/fahrezahaydar/',
      ]);
      expect(profile.inLanguage).toBe(locale);
      expect(profile.about).toEqual({ '@id': PERSON_ID });
      expect(profile.mainEntity).toEqual({ '@id': PERSON_ID });
      expect(profile.isPartOf).toEqual({ '@id': WEBSITE_ID });
      expect(profile.url).toBe(`${SITE_URL}/${locale}/`);
    }
  });

  test('about has AboutPage + BreadcrumbList with localised names', async ({ request }) => {
    const en = await jsonLdNodes(request, '/en/about/');
    expect(byType(en, 'AboutPage').inLanguage).toBe('en');
    expect(byType(en, 'BreadcrumbList').itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/en/` },
      { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/en/about/` },
    ]);

    const id = await jsonLdNodes(request, '/id/about/');
    expect(byType(id, 'AboutPage').inLanguage).toBe('id');
    expect(byType(id, 'BreadcrumbList').itemListElement.map((item: Node) => item.name)).toEqual([
      'Beranda',
      'Tentang',
    ]);
    expect(byType(id, 'BreadcrumbList').itemListElement[1].item).toBe(`${SITE_URL}/id/about/`);
  });

  test('projects has CollectionPage + ItemList of the 3 case studies', async ({ request }) => {
    const nodes = await jsonLdNodes(request, '/en/projects/');
    const page = byType(nodes, 'CollectionPage');
    expect(page.mainEntity['@type']).toBe('ItemList');
    expect(page.mainEntity.numberOfItems).toBe(3);
    expect(page.mainEntity.itemListElement.map((item: Node) => item.url)).toEqual([
      'https://portofolio.ejcrafts.web.id/en/projects/health-pal/',
      'https://portofolio.ejcrafts.web.id/en/projects/weatherly/',
      'https://portofolio.ejcrafts.web.id/en/projects/nutritionist-website/',
    ]);
    expect(byType(nodes, 'BreadcrumbList').itemListElement.map((i: Node) => i.name)).toEqual([
      'Home',
      'Projects',
    ]);
  });

  test('health-pal has SoftwareSourceCode with repo + 3-level breadcrumb', async ({ request }) => {
    const nodes = await jsonLdNodes(request, '/en/projects/health-pal/');
    const project = byType(nodes, 'SoftwareSourceCode');
    expect(project.codeRepository).toBe('https://github.com/fahrezahaydar/health_pal');
    expect(project.creator).toEqual({ '@id': PERSON_ID });
    expect(project.inLanguage).toBe('en');
    expect(project.programmingLanguage).toEqual(['Dart']);
    expect(byType(nodes, 'BreadcrumbList').itemListElement.map((i: Node) => i.name)).toEqual([
      'Home',
      'Projects',
      'Health Pal',
    ]);

    const id = await jsonLdNodes(request, '/id/projects/health-pal/');
    expect(byType(id, 'SoftwareSourceCode').inLanguage).toBe('id');
    expect(byType(id, 'BreadcrumbList').itemListElement.map((i: Node) => i.name)).toEqual([
      'Beranda',
      'Proyek',
      'Health Pal',
    ]);
  });

  test('weatherly has CreativeWork without repository link or ratings', async ({ request }) => {
    const nodes = await jsonLdNodes(request, '/en/projects/weatherly/');
    const project = byType(nodes, 'CreativeWork');
    expect(project.codeRepository).toBeUndefined();
    // (URLs contain /projects/weatherly/; assert no repository URL specifically)
    const serialized = JSON.stringify(nodes);
    expect(serialized).not.toMatch(/github\.com\/fahrezahaydar\/weatherly/i);
    expect(serialized).not.toContain('aggregateRating');
    expect(serialized).not.toContain('"review"');
    expect(byType(nodes, 'BreadcrumbList').itemListElement).toHaveLength(3);
  });

  test('nutritionist has CreativeWork with 3 SoftwareSourceCode parts and no ratings', async ({
    request,
  }) => {
    const nodes = await jsonLdNodes(request, '/en/projects/nutritionist-website/');
    const project = byType(nodes, 'CreativeWork');
    expect(project.hasPart).toHaveLength(3);
    const parts = project.hasPart as Node[];
    expect(parts.map((part) => part['@type'])).toEqual([
      'SoftwareSourceCode',
      'SoftwareSourceCode',
      'SoftwareSourceCode',
    ]);
    expect(parts.map((part) => part.codeRepository)).toEqual([
      'https://github.com/fahrezahaydar/next_nutritionist',
      'https://github.com/fahrezahaydar/svelte_nutritionist',
      'https://github.com/fahrezahaydar/jaspr_nutritionists',
    ]);
    // Demo sites stay on GitHub Pages project-site URLs (not the portfolio domain).
    expect(parts.map((part) => part.url)).toEqual([
      'https://fahrezahaydar.github.io/next_nutritionist/',
      'https://fahrezahaydar.github.io/svelte_nutritionist/',
      'https://fahrezahaydar.github.io/jaspr_nutritionists/',
    ]);
    const serialized = JSON.stringify(nodes);
    expect(serialized).not.toContain('aggregateRating');
    expect(serialized).not.toContain('"review"');
  });

  test('experience, resume and contact have page node + BreadcrumbList; testimonials has none', async ({
    request,
  }) => {
    for (const [path, type, crumb] of [
      ['/experience', 'WebPage', 'Experience'],
      ['/resume', 'WebPage', 'Resume'],
      ['/contact', 'ContactPage', 'Contact'],
    ] as const) {
      const nodes = await jsonLdNodes(request, `/en${path}/`);
      const page = byType(nodes, type);
      expect(page.inLanguage).toBe('en');
      expect(byType(nodes, 'BreadcrumbList').itemListElement.map((i: Node) => i.name)).toEqual([
        'Home',
        crumb,
      ]);
    }

    const html = await (await request.get('/en/testimonials/')).text();
    expect(html).not.toContain('application/ld+json');
  });

  test('no JSON-LD node anywhere contains fabricated ratings or reviews', async ({ request }) => {
    for (const locale of ['en', 'id'] as const) {
      for (const path of PAGE_PATHS) {
        const url = path === '/' ? `/${locale}/` : `/${locale}${path}/`;
        const nodes = await jsonLdNodes(request, url);
        const serialized = JSON.stringify(nodes);
        expect(serialized, url).not.toContain('aggregateRating');
        expect(serialized, url).not.toContain('"review"');
        expect(serialized, url).not.toContain('ratingValue');
      }
    }
  });
});

test.describe('site-wide SEO & a11y invariants (M6)', () => {
  test('every page has one h1, matching lang, landmarks, skip link, meta referrer and safe external links', async ({
    request,
  }) => {
    const internalLinks = new Set<string>();

    for (const locale of ['en', 'id'] as const) {
      for (const path of PAGE_PATHS) {
        const url = path === '/' ? `/${locale}/` : `/${locale}${path}/`;
        const html = await (await request.get(url)).text();

        expect((html.match(/<h1\b/g) ?? []).length, `${url} single h1`).toBe(1);
        expect(html, `${url} html lang`).toContain(`<html lang="${locale}"`);
        expect(html, `${url} main`).toContain('<main');
        expect(html, `${url} header`).toContain('<header');
        expect(html, `${url} footer`).toContain('<footer');
        expect(html, `${url} referrer`).toContain(
          '<meta name="referrer" content="strict-origin-when-cross-origin"/>',
        );

        const skipIndex = html.indexOf('href="#main-content"');
        const headerIndex = html.indexOf('<header');
        expect(skipIndex, `${url} skip link before header`).toBeGreaterThan(-1);
        expect(skipIndex).toBeLessThan(headerIndex);

        // External links opening a new tab must be safe.
        for (const tag of html.match(/<a\b[^>]*target="_blank"[^>]*>/g) ?? []) {
          expect(tag, `${url} unsafe external link`).toContain('rel="noopener noreferrer"');
        }

        // Every <img> has a non-empty alt attribute.
        for (const tag of html.match(/<img\b[^>]*>/g) ?? []) {
          expect(tag, `${url} img alt`).toMatch(/alt="[^"]+"/);
        }

        // Collect internal links for the crawl test.
        for (const match of html.matchAll(/href="(\/(?:en|id)\/[^"#]*)"/g)) {
          internalLinks.add(match[1]);
        }
      }
    }

    expect(internalLinks.size).toBeGreaterThan(10);
    for (const href of internalLinks) {
      expect(href).not.toContain('/preview');
      const response = await request.get(href);
      expect(response.status(), href).toBe(200);
    }
  });

  test('sitemap and robots follow the launch rules', async ({ request }) => {
    const sitemap = await (await request.get('/sitemap.xml')).text();
    expect((sitemap.match(/<loc>/g) ?? []).length).toBe(18);
    expect(sitemap).not.toContain('/preview/');
    expect(sitemap).not.toContain('/testimonials/');
    expect(sitemap).not.toContain(`<loc>${SITE_URL}/</loc>`);
    for (const locale of ['en', 'id']) {
      for (const slug of ['health-pal', 'weatherly', 'nutritionist-website']) {
        expect(sitemap).toContain(`${SITE_URL}/${locale}/projects/${slug}/`);
      }
    }
    // hreflang alternates present for every URL entry.
    expect((sitemap.match(/hreflang="x-default"/g) ?? []).length).toBe(18);

    const robots = await (await request.get('/robots.txt')).text();
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
    expect(robots).toContain('Allow: /');
  });
});
