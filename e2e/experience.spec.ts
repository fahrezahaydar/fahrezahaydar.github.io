import { expect, test } from '@playwright/test';

test.describe('experience page (M4d)', () => {
  test('renders header, work timeline with bullets and education/learning sections', async ({
    page,
  }) => {
    await page.goto('/en/experience/');

    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText('Experience & background');

    await expect(page.getByRole('heading', { name: 'Work experience', exact: true })).toBeVisible();
    for (const role of [
      'Junior Software Engineer',
      'Laboratory Teaching Assistant',
      'Data Analyst',
    ]) {
      await expect(page.getByRole('heading', { name: role, exact: true })).toBeVisible();
    }
    await expect(page.locator('main ol').first().locator('li ul li')).toHaveCount(9);

    await expect(
      page.getByRole('heading', { name: 'Education & continuous learning', exact: true }),
    ).toBeVisible();
    await expect(page.getByText('EDUCATION', { exact: true })).toBeVisible();
    await expect(page.getByText('CURRENTLY LEARNING', { exact: true })).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Testing & QA fundamentals', exact: true }),
    ).toBeVisible();
  });

  test('Contact Me link goes to the contact page', async ({ page }) => {
    await page.goto('/en/experience/');
    await page.locator('main').getByRole('link', { name: 'Contact Me →' }).click();
    await expect(page).toHaveURL(/\/en\/contact\/$/);
  });

  test('ID experience page uses localized copy', async ({ page }) => {
    await page.goto('/id/experience/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pengalaman & latar belakang');
    await expect(
      page.getByRole('heading', { name: 'Pengalaman kerja', exact: true }),
    ).toBeVisible();
    await expect(
      page
        .getByRole('heading', { name: 'Pendidikan & pembelajaran berkelanjutan', exact: true })
        .first(),
    ).toBeVisible();
    await expect(
      page.locator('main').getByRole('link', { name: 'Hubungi Saya →' }),
    ).toHaveAttribute('href', '/id/contact/');
  });

  test('all internal links on experience resolve with 200', async ({ page, request }) => {
    await page.goto('/en/experience/');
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
