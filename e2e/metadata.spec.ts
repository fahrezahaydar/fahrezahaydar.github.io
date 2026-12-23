import { expect, test } from '@playwright/test';

const SITE_URL = 'https://portofolio.ejcrafts.web.id';

const EXPECTED_OG: Record<string, Record<string, string>> = {
  '/': { en: 'og-default-en.png', id: 'og-default-id.png' },
  '/about': { en: 'og-default-en.png', id: 'og-default-id.png' },
  '/projects': { en: 'og-default-en.png', id: 'og-default-id.png' },
  '/projects/health-pal': { en: 'og-health-pal-en.png', id: 'og-health-pal-id.png' },
  '/projects/weatherly': { en: 'og-weatherly-en.png', id: 'og-weatherly-id.png' },
  '/projects/nutritionist-website': {
    en: 'og-nutritionist-en.png',
    id: 'og-nutritionist-id.png',
  },
  '/experience': { en: 'og-default-en.png', id: 'og-default-id.png' },
  '/resume': { en: 'og-default-en.png', id: 'og-default-id.png' },
  '/contact': { en: 'og-default-en.png', id: 'og-default-id.png' },
  '/testimonials': { en: 'og-default-en.png', id: 'og-default-id.png' },
};

test.describe('metadata, OG images & icons (M5g)', () => {
  test('every page has the right localized og:image and twitter:image', async ({ request }) => {
    for (const [logicalPath, images] of Object.entries(EXPECTED_OG)) {
      for (const locale of ['en', 'id'] as const) {
        const url = logicalPath === '/' ? `/${locale}/` : `/${locale}${logicalPath}/`;
        const html = await (await request.get(url)).text();
        const expected = `${SITE_URL}/images/og/${images[locale]}`;
        expect(html, `${url} og:image`).toContain(
          `<meta property="og:image" content="${expected}"/>`,
        );
        expect(html, `${url} og:image:width`).toContain(
          '<meta property="og:image:width" content="1200"/>',
        );
        expect(html, `${url} og:image:height`).toContain(
          '<meta property="og:image:height" content="630"/>',
        );
        expect(html, `${url} twitter:image`).toContain(
          `<meta name="twitter:image" content="${expected}"/>`,
        );
        expect(html, `${url} twitter:card`).toContain(
          '<meta name="twitter:card" content="summary_large_image"/>',
        );
      }
    }
  });

  test('all 8 OG images are reachable 1200×630 PNGs', async ({ request }) => {
    const files = [
      'og-default-en.png',
      'og-default-id.png',
      'og-health-pal-en.png',
      'og-health-pal-id.png',
      'og-weatherly-en.png',
      'og-weatherly-id.png',
      'og-nutritionist-en.png',
      'og-nutritionist-id.png',
    ];
    for (const file of files) {
      const response = await request.get(`/images/og/${file}`);
      expect(response.status(), file).toBe(200);
      expect(response.headers()['content-type'], file).toContain('image/png');
      const buffer = await response.body();
      expect(buffer.subarray(0, 8).toString('hex'), file).toBe('89504e470d0a1a0a');
      expect(buffer.readUInt32BE(16), `${file} width`).toBe(1200);
      expect(buffer.readUInt32BE(20), `${file} height`).toBe(630);
    }
  });

  test('pages link favicon SVG/ICO and apple-touch-icon; the root redirect also carries the favicon', async ({
    page,
    request,
  }) => {
    await page.goto('/en/');
    await expect(page.locator('link[rel="icon"][href="/favicon.svg"]')).toHaveCount(1);
    await expect(page.locator('link[rel="icon"][href="/favicon.ico"][sizes="32x32"]')).toHaveCount(
      1,
    );
    await expect(
      page.locator('link[rel="apple-touch-icon"][href="/apple-touch-icon.png"]'),
    ).toHaveCount(1);

    const rootHtml = await (await request.get('/')).text();
    expect(rootHtml).toContain('<link rel="icon" href="/favicon.svg" type="image/svg+xml"/>');

    const faviconSvg = await request.get('/favicon.svg');
    expect(faviconSvg.status()).toBe(200);
    expect(faviconSvg.headers()['content-type']).toContain('image/svg+xml');
    expect(await faviconSvg.text()).toContain('<svg');

    const ico = await request.get('/favicon.ico');
    expect(ico.status()).toBe(200);
    const icoBuffer = await ico.body();
    expect(icoBuffer.readUInt16LE(0)).toBe(0);
    expect(icoBuffer.readUInt16LE(2)).toBe(1);
    expect(icoBuffer.readUInt16LE(4)).toBeGreaterThanOrEqual(1);

    for (const [file, size] of [
      ['/apple-touch-icon.png', 180],
      ['/icons/icon-192.png', 192],
      ['/icons/icon-512.png', 512],
      ['/icons/icon-maskable-512.png', 512],
    ] as const) {
      const response = await request.get(file);
      expect(response.status(), file).toBe(200);
      const buffer = await response.body();
      expect(buffer.readUInt32BE(16), `${file} width`).toBe(size);
      expect(buffer.readUInt32BE(20), `${file} height`).toBe(size);
    }
  });

  test('web app manifest lists the 192/512/maskable icons', async ({ request }) => {
    const response = await request.get('/manifest.webmanifest');
    expect(response.status()).toBe(200);
    const manifest = (await response.json()) as {
      start_url: string;
      theme_color: string;
      background_color: string;
      icons: Array<{ src: string; sizes: string; type: string; purpose?: string }>;
    };
    expect(manifest.start_url).toBe('/en/');
    expect(manifest.theme_color).toBe('#080D19');
    expect(manifest.background_color).toBe('#080D19');
    expect(manifest.icons.map((icon) => icon.src)).toEqual([
      '/icons/icon-192.png',
      '/icons/icon-512.png',
      '/icons/icon-maskable-512.png',
    ]);
    expect(manifest.icons.some((icon) => icon.purpose === 'maskable')).toBe(true);
    expect(manifest.icons.every((icon) => icon.type === 'image/png')).toBe(true);
  });
});
