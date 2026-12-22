import { expect, test } from '@playwright/test';

test.describe('weatherly case study (M5d)', () => {
  test('renders header, facts, coming-soon visual, overview with corrected status and stack band', async ({
    page,
  }) => {
    await page.goto('/en/projects/weatherly/');

    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText('Weatherly');

    await expect(page.getByText('CASE STUDY 02 / 03 · PERSONAL PROJECT')).toBeVisible();
    for (const label of ['ROLE', 'TIMELINE', 'STACK', 'STATUS']) {
      await expect(page.getByText(label, { exact: true }).first()).toBeVisible();
    }

    await expect(page.getByText('PROJECT VISUAL · PREVIEW COMING SOON')).toBeVisible();
    await expect(
      page.getByText('Weatherly is still in progress — no screenshot is published yet.'),
    ).toBeVisible();

    await expect(page.getByRole('heading', { name: 'Overview', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Project status', exact: true })).toBeVisible();
    await expect(page.getByText('Status — Ongoing personal project.')).toBeVisible();
    await expect(page.getByText('Technology — Flutter for the mobile application.')).toBeVisible();
    await expect(page.getByText('Source — repository not published yet.')).toBeVisible();
    await expect(page.getByText('Source — public repository on GitHub.')).toHaveCount(0);

    await expect(
      page.getByRole('heading', { name: 'STACK & DELIVERABLES', exact: true }),
    ).toBeVisible();
    for (const chip of ['Flutter', 'Dart', 'Ongoing', 'Personal project', 'Mobile UI']) {
      await expect(
        page.locator('section[aria-labelledby="stack-title"] li', { hasText: chip }).first(),
      ).toBeVisible();
    }
  });

  test('has no Weatherly repository link and only safe external GitHub profile links', async ({
    page,
  }) => {
    await page.goto('/en/projects/weatherly/');
    const hrefs = await page
      .locator('main a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));

    expect(hrefs.some((href) => /github\.com\/fahrezahaydar\/weatherly/i.test(href))).toBe(false);

    const external = page.locator('main a[target="_blank"]');
    await expect(external.first()).toBeVisible();
    for (const link of await external.all()) {
      expect(await link.getAttribute('rel')).toContain('noopener');
      expect(await link.getAttribute('href')).toBe('https://github.com/fahrezahaydar');
    }
  });

  test('related project card links to Nutritionist Website', async ({ page }) => {
    await page.goto('/en/projects/weatherly/');
    const related = page.getByRole('link', { name: /RELATED PROJECT/ });
    await expect(related).toHaveAttribute('href', '/en/projects/nutritionist-website/');
    await expect(related).toContainText('Nutritionist Website');
    await expect(related).toContainText(
      'One Figma design implemented with Next.js, SvelteKit, and Jaspr.',
    );
    await related.click();
    await expect(page).toHaveURL(/\/en\/projects\/nutritionist-website\/$/);
  });

  test('ID weatherly page uses localized copy and corrected status', async ({ page }) => {
    await page.goto('/id/projects/weatherly/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Weatherly');
    await expect(page.getByText('STUDI KASUS 02 / 03 · PROYEK PRIBADI')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Ringkasan', exact: true })).toBeVisible();
    await expect(page.getByText('Sumber — repositori belum dipublikasikan.')).toBeVisible();
    await expect(page.getByRole('link', { name: /PROYEK TERKAIT/ })).toContainText(
      'Nutritionist Website',
    );
  });

  test('all internal links on weatherly resolve with 200', async ({ page, request }) => {
    await page.goto('/en/projects/weatherly/');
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
