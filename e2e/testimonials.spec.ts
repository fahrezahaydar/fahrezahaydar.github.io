import { expect, test } from '@playwright/test';

test.describe('testimonials page (M5c)', () => {
  test('renders honest empty state and how-this-page-works cards without fabricated quotes', async ({
    page,
  }) => {
    await page.goto('/en/testimonials/');

    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);

    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText('What collaborators say.');

    await expect(page.getByText('NO QUOTES YET')).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Real feedback only.', exact: true }),
    ).toBeVisible();
    await expect(
      page.getByText('This space is reserved for future testimonials.', { exact: false }),
    ).toBeVisible();
    await expect(page.getByText('Collaboration · Mentoring · Product work')).toBeVisible();

    // No fabricated quotes / testimonial entries.
    await expect(page.locator('main blockquote')).toHaveCount(0);

    await expect(
      page.getByRole('heading', { name: 'HOW THIS PAGE WORKS', exact: true }),
    ).toBeVisible();
    for (const label of ['WHO', 'WHAT', 'HOW']) {
      await expect(page.getByText(label, { exact: true })).toBeVisible();
    }
    for (const title of [
      'Teammates & collaborators',
      'Attributed and permissioned',
      'Share your experience',
    ]) {
      await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
    }

    // Not linked from primary nav or footer.
    await expect(
      page.locator('header nav a[href*="/testimonials"], footer a[href*="/testimonials"]'),
    ).toHaveCount(0);
  });

  test('CTAs go to contact and LinkedIn safely', async ({ page }) => {
    await page.goto('/en/testimonials/');
    const main = page.locator('main');

    await expect(main.getByRole('link', { name: 'Start a conversation' })).toHaveAttribute(
      'href',
      '/en/contact/',
    );
    const linkedin = main.getByRole('link', { name: /Connect on LinkedIn/ });
    await expect(linkedin).toHaveAttribute('target', '_blank');
    expect((await linkedin.getAttribute('rel')) ?? '').toContain('noopener');
    await expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/fahrezahaydar/');

    await main.getByRole('link', { name: 'Start a conversation' }).click();
    await expect(page).toHaveURL(/\/en\/contact\/$/);
  });

  test('ID testimonials page uses localized copy', async ({ page }) => {
    await page.goto('/id/testimonials/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Apa kata kolaborator.');
    await expect(page.getByText('BELUM ADA KUTIPAN')).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Hanya masukan nyata.', exact: true }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'CARA HALAMAN INI BEKERJA' })).toBeVisible();
    await expect(
      page.locator('main').getByRole('link', { name: 'Mulai percakapan' }),
    ).toHaveAttribute('href', '/id/contact/');
  });

  test('all internal links on testimonials resolve with 200', async ({ page, request }) => {
    await page.goto('/en/testimonials/');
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
