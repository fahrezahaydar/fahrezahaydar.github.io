import { expect, test } from '@playwright/test';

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

const urlFor = (locale: 'en' | 'id', path: string) =>
  path === '/' ? `/${locale}/` : `/${locale}${path}/`;

for (const [viewportName, width, height] of [
  ['desktop', 1440, 900],
  ['mobile', 390, 844],
] as const) {
  for (const theme of ['light', 'dark'] as const) {
    test(`EN pages @ ${viewportName} ${theme}: no horizontal overflow, console errors or failed requests`, async ({
      page,
    }) => {
      test.setTimeout(60_000);
      await page.emulateMedia({ colorScheme: theme });
      await page.setViewportSize({ width, height });

      const problems: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error') problems.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`));
      page.on('requestfailed', (request) =>
        problems.push(`requestfailed: ${request.url()} (${request.failure()?.errorText})`),
      );
      page.on('response', (response) => {
        if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
      });

      for (const path of PAGE_PATHS) {
        await page.goto(urlFor('en', path), { waitUntil: 'networkidle' });
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        await expect(page.locator('h1')).toBeVisible();
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `${path} @ ${viewportName} horizontal overflow`).toBeLessThanOrEqual(1);
      }

      expect(problems).toEqual([]);
    });
  }
}

test('ID pages @ mobile dark: no horizontal overflow across all pages', async ({ page }) => {
  test.setTimeout(60_000);
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of PAGE_PATHS) {
    await page.goto(urlFor('id', path), { waitUntil: 'networkidle' });
    await expect(page.locator('html')).toHaveAttribute('lang', 'id');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, `ID ${path} horizontal overflow`).toBeLessThanOrEqual(1);
  }
});

test('280–320px reflow has no horizontal overflow on key pages', async ({ page }) => {
  test.setTimeout(60_000);
  for (const width of [320, 280]) {
    await page.setViewportSize({ width, height: 720 });
    for (const path of [
      '/en/',
      '/en/about/',
      '/en/projects/',
      '/en/projects/health-pal/',
      '/en/contact/',
    ]) {
      await page.goto(path, { waitUntil: 'networkidle' });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `${path} @ ${width}px overflow`).toBeLessThanOrEqual(1);
    }
  }
});

test('all Nutritionist screenshots load (naturalWidth > 0) after scrolling', async ({ page }) => {
  await page.goto('/en/projects/nutritionist-website/', { waitUntil: 'networkidle' });
  const images = page.locator('main img');
  await expect(images).toHaveCount(6);
  for (let index = 0; index < 6; index += 1) {
    const image = images.nth(index);
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(async () => image.evaluate((element) => (element as HTMLImageElement).naturalWidth), {
        message: `image ${index}`,
      })
      .toBeGreaterThan(0);
  }
});

test.describe('prefers-reduced-motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('disables non-essential transitions and animations', async ({ page }) => {
    await page.goto('/en/');
    const durations = await page.evaluate(() => {
      const targets = [
        document.querySelector('header a[href="/en/contact/"]'),
        document.querySelector('header button'),
        document.querySelector('main a'),
      ].filter(Boolean) as Element[];
      return targets.map((element) => {
        const style = getComputedStyle(element);
        return {
          transition: parseFloat(style.transitionDuration) || 0,
          animation: parseFloat(style.animationDuration) || 0,
        };
      });
    });
    expect(durations.length).toBeGreaterThan(0);
    for (const duration of durations) {
      expect(duration.transition).toBeLessThanOrEqual(0.001);
      expect(duration.animation).toBeLessThanOrEqual(0.001);
    }
  });
});

test.describe('JavaScript disabled', () => {
  test.use({ javaScriptEnabled: false });

  test('home and a case study remain readable with navigation and footer', async ({ page }) => {
    await page.goto('/en/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'I build mobile & web products.',
    );
    await expect(page.locator('header nav').getByRole('link', { name: 'Projects' })).toBeAttached();
    await expect(page.locator('footer')).toContainText('fahrezahaydar@gmail.com');
    await expect(page.locator('#selected-work article')).toHaveCount(3);

    await page.goto('/en/projects/health-pal/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Health Pal');
    await expect(page.getByRole('heading', { name: 'Key features', exact: true })).toBeVisible();
    await expect(page.locator('main')).toContainText('Tests — 332 tests, ~50% tracked coverage');
  });
});

test('unknown path returns HTTP 404 with the custom 404 page', async ({ request }) => {
  const response = await request.get('/en/this-page-does-not-exist/');
  expect(response.status()).toBe(404);
  const html = await response.text();
  expect(html).toContain('Page not found');
  expect(html).toContain('href="/en/"');
});

test('temporary /preview route is gone from the final build', async ({ request }) => {
  const response = await request.get('/en/preview/');
  expect(response.status()).toBe(404);
  const idResponse = await request.get('/id/preview/');
  expect(idResponse.status()).toBe(404);
});
