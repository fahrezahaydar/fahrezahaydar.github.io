import { expect, test } from '@playwright/test';

test.describe('home page (M4a)', () => {
  test('renders hero, selected work, tools, experience preview, about preview and contact banner', async ({
    page,
  }) => {
    await page.goto('/en/');

    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText('I build mobile & web products.');

    await expect(page.locator('#selected-work')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Selected work', exact: true })).toBeVisible();
    await expect(page.locator('#selected-work article')).toHaveCount(3);
    for (const slug of ['health-pal', 'weatherly', 'nutritionist-website']) {
      await expect(
        page.locator(`#selected-work article a[href="/en/projects/${slug}/"]`).first(),
      ).toBeVisible();
    }

    await expect(
      page.getByRole('heading', { name: 'Tools I reach for', exact: true }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Experience', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Experience', exact: true })).toHaveCount(1);
    await expect(
      page.getByRole('heading', {
        name: 'Good products start with clear structure and steady iteration.',
      }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: "Have a project in mind? Let's build it well." }),
    ).toBeVisible();

    await expect(
      page.locator('main a[href="mailto:fahrezahaydar@gmail.com"]').first(),
    ).toBeVisible();
  });

  test('hero CTA jumps to selected work and project links resolve', async ({ page, request }) => {
    await page.goto('/en/');
    await page.getByRole('link', { name: 'View selected work' }).click();
    await expect(page).toHaveURL(/#selected-work$/);

    for (const slug of ['health-pal', 'weatherly', 'nutritionist-website']) {
      const response = await request.get(`/en/projects/${slug}/`);
      expect(response.status(), slug).toBe(200);
    }
  });

  test('ID home uses localized copy and localized links', async ({ page }) => {
    await page.goto('/id/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Saya membangun produk mobile & web.',
    );
    await expect(page.locator('#selected-work article')).toHaveCount(3);
    await expect(
      page.getByRole('heading', { name: 'Tools yang saya gunakan', exact: true }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: 'Semua proyek →' })).toHaveAttribute(
      'href',
      '/id/projects/',
    );
  });

  test('all internal links on home resolve with 200', async ({ page, request }) => {
    await page.goto('/en/');
    const hrefs = await page
      .locator('a[href^="/en/"]')
      .evaluateAll((elements) =>
        Array.from(new Set(elements.map((element) => element.getAttribute('href') ?? ''))),
      );
    expect(hrefs.length).toBeGreaterThan(5);
    for (const href of hrefs) {
      const response = await request.get(href);
      expect(response.status(), href).toBe(200);
    }
  });
});
