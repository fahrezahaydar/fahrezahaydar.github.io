import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('shell — theme & language', () => {
  test('default theme follows prefers-color-scheme and manual toggle persists', async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/en/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    const toggle = page.getByTestId('theme-toggle');
    await toggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    expect(await page.evaluate(() => localStorage.getItem('fha-theme'))).toBe('light');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    // An explicit stored choice must win over later OS changes.
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  });

  test('without a stored choice, live OS theme changes are followed', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/en/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    expect(await page.evaluate(() => localStorage.getItem('fha-theme'))).toBeNull();
  });

  test('language switcher preserves the path, sets lang and stores preference on click', async ({
    page,
  }) => {
    await page.goto('/en/about/');
    const switcher = page.getByTestId('lang-switcher');
    await expect(switcher.locator('a[aria-current="true"]')).toHaveText('EN');
    expect(await page.evaluate(() => localStorage.getItem('fha-lang'))).toBeNull();

    await switcher.getByRole('link', { name: /Switch to Bahasa Indonesia/ }).click();
    await expect(page).toHaveURL(/\/id\/about\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'id');
    await expect(page.getByTestId('lang-switcher').locator('a[aria-current="true"]')).toHaveText(
      'ID',
    );
    expect(await page.evaluate(() => localStorage.getItem('fha-lang'))).toBe('id');
  });

  test('skip link is the first focusable element and moves focus to main content', async ({
    page,
  }) => {
    await page.goto('/en/');
    await page.keyboard.press('Tab');
    await expect(page.locator(':focus')).toHaveText('Skip to content');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/en\/#main-content$/);
    const activeId = await page.evaluate(() => document.activeElement?.id);
    expect(activeId).toBe('main-content');
  });

  test('footer external links are safe and copyright year is build-time dynamic', async ({
    page,
  }) => {
    await page.goto('/en/');
    const footer = page.locator('footer');
    for (const name of ['GitHub', 'LinkedIn', 'Instagram']) {
      const link = footer.getByRole('link', { name: new RegExp(name) }).first();
      await expect(link).toHaveAttribute('target', '_blank');
      const rel = (await link.getAttribute('rel')) ?? '';
      expect(rel).toContain('noopener');
      expect(rel).toContain('noreferrer');
    }
    await expect(footer).toContainText(
      `© ${new Date().getFullYear()} Fahreza Haidar Avif. All rights reserved.`,
    );
  });

  test('preview page is noindex, unlinked from nav and excluded from sitemap', async ({
    page,
    request,
  }) => {
    await page.goto('/en/preview/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(
      page.locator('header nav a[href*="/preview"], footer a[href*="/preview"]'),
    ).toHaveCount(0);
    const sitemap = await (await request.get('/sitemap.xml')).text();
    expect(sitemap).not.toContain('/preview/');
  });
});

test.describe('mobile drawer', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('opens accessibly, traps focus, closes on Escape, returns focus and locks scroll', async ({
    page,
  }) => {
    await page.goto('/en/');
    const trigger = page.getByTestId('menu-trigger');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await trigger.click();
    const dialog = page.getByTestId('mobile-nav');
    await expect(dialog).toBeVisible();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(dialog).toHaveAttribute('role', 'dialog');
    await expect(dialog).toHaveAttribute('aria-modal', 'true');

    expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden');
    expect(await page.evaluate(() => document.querySelector('main')?.hasAttribute('inert'))).toBe(
      true,
    );
    expect(
      await page.evaluate(
        () => document.activeElement?.closest('[data-testid="mobile-nav"]') !== null,
      ),
    ).toBe(true);

    await page.keyboard.press('Tab');
    expect(
      await page.evaluate(
        () => document.activeElement?.closest('[data-testid="mobile-nav"]') !== null,
      ),
    ).toBe(true);

    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger).toBeFocused();
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
    expect(await page.evaluate(() => document.querySelector('main')?.hasAttribute('inert'))).toBe(
      false,
    );
  });

  test('navigates from the drawer and closes it', async ({ page }) => {
    await page.goto('/en/');
    await page.getByTestId('menu-trigger').click();
    await page.getByTestId('mobile-nav').getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL(/\/en\/about\/$/);
    await expect(page.getByTestId('mobile-nav')).toHaveCount(0);
  });
});

const AXE_PAGES = [
  { path: '/en/', label: 'home en' },
  { path: '/id/', label: 'home id' },
  { path: '/en/about/', label: 'about en' },
  { path: '/id/about/', label: 'about id' },
  { path: '/en/projects/', label: 'projects en' },
  { path: '/id/projects/', label: 'projects id' },
  { path: '/en/experience/', label: 'experience en' },
  { path: '/id/experience/', label: 'experience id' },
  { path: '/en/resume/', label: 'resume en' },
  { path: '/id/resume/', label: 'resume id' },
  { path: '/en/contact/', label: 'contact en' },
  { path: '/id/contact/', label: 'contact id' },
  { path: '/en/testimonials/', label: 'testimonials en' },
  { path: '/id/testimonials/', label: 'testimonials id' },
  { path: '/en/projects/weatherly/', label: 'weatherly en' },
  { path: '/id/projects/weatherly/', label: 'weatherly id' },
  { path: '/en/projects/health-pal/', label: 'health-pal en' },
  { path: '/id/projects/health-pal/', label: 'health-pal id' },
  { path: '/en/projects/nutritionist-website/', label: 'nutritionist en' },
  { path: '/id/projects/nutritionist-website/', label: 'nutritionist id' },
  { path: '/en/preview/', label: 'preview en' },
  { path: '/id/preview/', label: 'preview id' },
] as const;

for (const theme of ['light', 'dark'] as const) {
  for (const { path, label } of AXE_PAGES) {
    test(`axe: ${label} (${theme}) has no serious/critical violations`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const serious = results.violations.filter((violation) =>
        ['serious', 'critical'].includes(violation.impact ?? ''),
      );
      expect(
        serious.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          nodes: violation.nodes.slice(0, 4).map((node) => node.target),
        })),
      ).toEqual([]);
    });
  }
}
