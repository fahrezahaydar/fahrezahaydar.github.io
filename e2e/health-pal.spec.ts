import { expect, test } from '@playwright/test';

test.describe('health pal case study (M5e)', () => {
  test('renders header, architecture view, overview, capabilities, stack, evidence and related', async ({
    page,
  }) => {
    await page.goto('/en/projects/health-pal/');

    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText('Health Pal');

    await expect(page.getByText('CASE STUDY 01 / 03 · PERSONAL PROJECT')).toBeVisible();
    await expect(page.getByText('PERSONAL PROJECT · MOBILE · ONGOING')).toBeVisible();

    // Header CTA → health_pal repo (external, safe) + no demo note
    const repoLink = page
      .locator('main a[href="https://github.com/fahrezahaydar/health_pal"]')
      .first();
    await expect(repoLink).toHaveAttribute('target', '_blank');
    expect((await repoLink.getAttribute('rel')) ?? '').toContain('noopener');
    await expect(page.getByText('No live demo published').first()).toBeVisible();
    await expect(page.getByText('github.com/fahrezahaydar/health_pal').first()).toBeVisible();

    for (const label of ['CATEGORY', 'REPOSITORIES', 'FOCUS', 'STATUS']) {
      await expect(page.getByText(label, { exact: true }).first()).toBeVisible();
    }

    // Architecture view
    await expect(
      page.getByRole('heading', { name: 'How the app is put together', exact: true }),
    ).toBeVisible();
    for (const layer of ['Flutter client', 'Domain layer', 'Supabase', 'Realtime services']) {
      await expect(page.getByRole('heading', { name: layer, exact: true })).toBeVisible();
    }
    await expect(page.getByText('CURRENT FOCUS', { exact: true })).toBeVisible();

    // Overview
    await expect(
      page.getByRole('heading', { name: 'Problem & solution', exact: true }),
    ).toBeVisible();
    await expect(page.getByText('THE BRIEF', { exact: true })).toBeVisible();
    await expect(page.getByText('THE APPROACH', { exact: true })).toBeVisible();

    // Capabilities (9 items, renumbered + corrected push claim)
    await expect(page.getByRole('heading', { name: 'Key features', exact: true })).toBeVisible();
    const capabilityItems = page.locator('section[aria-labelledby="capabilities-title"] ol > li');
    await expect(capabilityItems).toHaveCount(9);
    await expect(page.getByText('Doctor search, filters and doctor detail')).toBeVisible();
    await expect(page.getByText('Push notifications: FCM and in-app inbox')).toBeVisible();

    // Stack & architecture
    await expect(
      page.getByRole('heading', { name: 'Stack & architecture', exact: true }),
    ).toBeVisible();
    await expect(page.locator('section[aria-labelledby="stack-architecture-title"]')).toContainText(
      'Dart SDK ^3.10.4',
    );
    await expect(page.locator('section[aria-labelledby="stack-architecture-title"]')).toContainText(
      'Postgres RPC',
    );
    await expect(page.getByText('sealed state classes', { exact: false })).toBeVisible();
    await expect(
      page.getByText('Postgres RPC functions (create_appointment, cancel_appointment)', {
        exact: false,
      }),
    ).toBeVisible();

    // Evidence (corrected numbers, tests line, no 0% claim)
    await expect(
      page.getByRole('heading', { name: 'Availability & evidence', exact: true }),
    ).toBeVisible();
    const evidence = page.locator('section[aria-labelledby="evidence-title"]');
    await expect(evidence).toContainText('331');
    await expect(evidence).toContainText('≈ 892 KB');
    await expect(evidence).toContainText('332 tests, ~50% tracked coverage');
    await expect(evidence).toContainText('SOURCE & TRANSPARENCY');
    await expect(evidence).toContainText('PROJECT NOTES');

    // Related projects (2 cards)
    const related = page.locator('section[aria-labelledby="related-projects-title"] .grid a');
    await expect(related).toHaveCount(2);
    await expect(page.getByRole('heading', { name: 'Weatherly', exact: true })).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Nutritionist Website', exact: true }),
    ).toBeVisible();
  });

  test('rendered text contains no rejected/outdated claims', async ({ page }) => {
    await page.goto('/en/projects/health-pal/');
    const text = await page.locator('main').innerText();
    for (const forbidden of [
      'Edge Functions',
      'PostGIS',
      'lottie',
      '935 KB',
      'COMMITS ON MAIN',
      'Flutter 3.10.3',
      'Freezed states',
      'deep links',
      'README reports 0%',
      'Test coverage — deferred',
    ]) {
      expect(text, forbidden).not.toContain(forbidden);
    }
  });

  test('related project cards navigate to other case studies', async ({ page }) => {
    await page.goto('/en/projects/health-pal/');
    const weatherly = page.getByRole('link', { name: /02 · MOBILE · ONGOING/ });
    await expect(weatherly).toHaveAttribute('href', '/en/projects/weatherly/');
    await weatherly.click();
    await expect(page).toHaveURL(/\/en\/projects\/weatherly\/$/);
  });

  test('ID health pal page uses localized copy and corrected claims', async ({ page }) => {
    await page.goto('/id/projects/health-pal/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Health Pal');
    await expect(page.getByText('STUDI KASUS 01 / 03 · PROYEK PRIBADI')).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Masalah & solusi', exact: true }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Fitur utama', exact: true })).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Ketersediaan & bukti', exact: true }),
    ).toBeVisible();

    const text = await page.locator('main').innerText();
    expect(text).toContain('331');
    expect(text).toContain('≈ 892 KB');
    expect(text).toContain('332 test');
    expect(text).not.toContain('Edge Functions');
    expect(text).not.toContain('lottie');
  });

  test('all internal links on health pal resolve with 200', async ({ page, request }) => {
    await page.goto('/en/projects/health-pal/');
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
