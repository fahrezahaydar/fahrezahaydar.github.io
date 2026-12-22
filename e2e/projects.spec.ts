import { expect, test } from '@playwright/test';

test.describe('projects page (M4c)', () => {
  test('renders header, 3 project cards and more-on-GitHub links', async ({ page }) => {
    await page.goto('/en/projects/');

    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText('Projects & case studies');

    const cards = page.locator('main article');
    await expect(cards).toHaveCount(3);
    for (const name of ['Health Pal', 'Weatherly', 'Nutritionist Website']) {
      await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
    }

    const github = page.locator('main a', { hasText: 'GitHub profile' });
    await expect(github).toHaveAttribute('target', '_blank');
    expect((await github.getAttribute('rel')) ?? '').toContain('noopener');

    const resume = page.locator('main a', { hasText: 'Resume & CV' });
    await expect(resume).toHaveAttribute('href', '/en/resume/');
  });

  test('status filter uses aria-pressed + live region and does not sync to the URL', async ({
    page,
  }) => {
    await page.goto('/en/projects/');
    const all = page.getByRole('button', { name: 'All', exact: true });
    const ongoing = page.getByRole('button', { name: 'Ongoing', exact: true });
    const completed = page.getByRole('button', { name: 'Completed', exact: true });

    await expect(all).toHaveAttribute('aria-pressed', 'true');
    await expect(ongoing).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('main article')).toHaveCount(3);
    await expect(page.getByText('Showing 3 of 3 projects')).toBeVisible();

    await ongoing.click();
    await expect(ongoing).toHaveAttribute('aria-pressed', 'true');
    await expect(all).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('main article')).toHaveCount(2);
    await expect(page.locator('main article').getByRole('heading', { level: 2 })).toHaveText([
      'Health Pal',
      'Weatherly',
    ]);
    await expect(page.getByText('Showing 2 of 3 projects')).toBeVisible();
    await expect(page).toHaveURL(/\/en\/projects\/$/);

    await completed.click();
    await expect(completed).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('main article')).toHaveCount(1);
    await expect(page.locator('main article').getByRole('heading', { level: 2 })).toHaveText(
      'Nutritionist Website',
    );
    await expect(page.getByText('Showing 1 of 3 projects')).toBeVisible();

    await all.click();
    await expect(page.locator('main article')).toHaveCount(3);
    await expect(page.getByText('Showing 3 of 3 projects')).toBeVisible();
  });

  test('ID projects page localizes filter labels and live region', async ({ page }) => {
    await page.goto('/id/projects/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Proyek & studi kasus');

    await page.getByRole('button', { name: 'Semua', exact: true }).waitFor();
    await page.getByRole('button', { name: 'Sedang berjalan', exact: true }).click();
    await expect(page.locator('main article')).toHaveCount(2);
    await expect(page.getByText('Menampilkan 2 dari 3 proyek')).toBeVisible();
  });

  test('all internal links on projects resolve with 200', async ({ page, request }) => {
    await page.goto('/en/projects/');
    const hrefs = await page
      .locator('a[href^="/en/"]')
      .evaluateAll((elements) =>
        Array.from(new Set(elements.map((element) => element.getAttribute('href') ?? ''))),
      );
    expect(hrefs.length).toBeGreaterThan(3);
    for (const href of hrefs) {
      const response = await request.get(href);
      expect(response.status(), href).toBe(200);
    }
  });
});
