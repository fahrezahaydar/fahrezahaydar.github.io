import { expect, test } from '@playwright/test';

test.describe('about page (M4b)', () => {
  test('renders header facts, story, values, toolkit, education and learning sections', async ({
    page,
  }) => {
    await page.goto('/en/about/');

    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText('Software engineer, grounded in electronics.');

    for (const heading of [
      'How I work',
      'How I approach the work',
      'Toolkit',
      'Education',
      'Currently Learning',
    ]) {
      await expect(page.getByRole('heading', { name: heading, exact: true }).first()).toBeVisible();
    }

    await expect(page.locator('blockquote')).toContainText(
      'Good software starts with clear structure, steady iteration, and honest collaboration.',
    );

    // Facts card
    const facts = page.locator('dl').first();
    await expect(facts).toContainText('ROLE');
    await expect(facts).toContainText('LOCATION');
    await expect(facts).toContainText('LANGUAGES');
    await expect(facts).toContainText('STATUS');

    // Values, toolkit groups, currently learning
    await expect(page.locator('#values-title')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Clarity first', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Ownership', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Keep learning', exact: true })).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Mobile architecture & state management' }),
    ).toBeVisible();
  });

  test('See experience link goes to the experience page', async ({ page }) => {
    await page.goto('/en/about/');
    await page.getByRole('link', { name: 'See experience →' }).click();
    await expect(page).toHaveURL(/\/en\/experience\/$/);
  });

  test('ID about page uses localized copy', async ({ page }) => {
    await page.goto('/id/about/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Software engineer yang berpijak pada elektronika.',
    );
    await expect(
      page.getByRole('heading', { name: 'Cara saya bekerja', exact: true }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: 'Lihat pengalaman →' })).toHaveAttribute(
      'href',
      '/id/experience/',
    );
  });

  test('all internal links on about resolve with 200', async ({ page, request }) => {
    await page.goto('/en/about/');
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
