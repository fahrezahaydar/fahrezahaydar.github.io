import { expect, test } from '@playwright/test';

test.describe('resume page (M5a)', () => {
  test('renders header, profile quick view and at-a-glance cards with corrected dates', async ({
    page,
  }) => {
    await page.goto('/en/resume/');

    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText('Experience, skills & education.');

    await expect(
      page.getByRole('heading', { name: 'Junior Software Engineer based in Indonesia.' }),
    ).toBeVisible();
    await expect(page.getByText('Updated 2026 · Open to opportunities')).toBeVisible();

    await expect(page.getByRole('heading', { name: 'At a glance', exact: true })).toBeVisible();
    for (const label of ['EXPERIENCE', 'EDUCATION', 'SKILLS']) {
      await expect(page.getByText(label, { exact: true })).toBeVisible();
    }
    for (const heading of [
      'Junior Software Engineer · Imperial Healthtech',
      'Universitas Gadjah Mada',
      'Flutter, Supabase, and web fundamentals',
    ]) {
      await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
    }

    // Corrected Resume header (I-3): current SWE role range + 3 roles since 2022.
    await expect(page.getByText('Sep 2025 — Present', { exact: true })).toBeVisible();
    await expect(page.getByText('3 roles since 2022', { exact: true })).toBeVisible();
    await expect(page.getByText('2022 — Present', { exact: false })).toHaveCount(0);

    // No download CV / print actions (D11).
    await expect(page.getByRole('link', { name: /download|cv|pdf/i })).toHaveCount(0);
  });

  test('detail links go to their target pages', async ({ page }) => {
    await page.goto('/en/resume/');
    await page.locator('main').getByRole('link', { name: 'View experience →' }).click();
    await expect(page).toHaveURL(/\/en\/experience\/$/);

    await page.goto('/en/resume/');
    const detailLinks = page.locator('main a', { hasText: 'Open details →' });
    await expect(detailLinks).toHaveCount(3);
    for (const href of await detailLinks.evaluateAll((links) =>
      links.map((link) => link.getAttribute('href')),
    )) {
      expect(href === '/en/experience/' || href === '/en/about/').toBe(true);
    }
  });

  test('ID resume page uses localized copy', async ({ page }) => {
    await page.goto('/id/resume/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Pengalaman, keahlian & pendidikan.',
    );
    await expect(
      page.getByRole('heading', { name: 'Software Engineer Junior yang berbasis di Indonesia.' }),
    ).toBeVisible();
    await expect(page.getByText('Sep 2025 — Sekarang', { exact: true })).toBeVisible();
    await expect(page.getByText('3 peran sejak 2022', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Lihat pengalaman →' })).toHaveAttribute(
      'href',
      '/id/experience/',
    );
  });

  test('all internal links on resume resolve with 200', async ({ page, request }) => {
    await page.goto('/en/resume/');
    const hrefs = await page
      .locator('a[href^="/en/"]')
      .evaluateAll((elements) =>
        Array.from(new Set(elements.map((element) => element.getAttribute('href') ?? ''))),
      );
    for (const href of hrefs) {
      const response = await request.get(href);
      expect(response.status(), href).toBe(200);
    }
  });
});
