import { expect, test } from '@playwright/test';

test.describe('nutritionist case study (M5f)', () => {
  test('renders header, showcase captures, overview, capabilities, stack, evidence, source and licenses', async ({
    page,
  }) => {
    await page.goto('/en/projects/nutritionist-website/');

    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText('Nutritionist Website — One design, three frameworks');

    await expect(page.getByText('CASE STUDY 03 / 03 · PERSONAL PROJECT')).toBeVisible();
    await expect(page.getByText('MULTI-STACK REBUILD · WEB · FIGMA TO CODE')).toBeVisible();

    // Header CTAs
    const demoCta = page
      .locator('main a[href="https://fahrezahaydar.github.io/next_nutritionist/"]')
      .first();
    await expect(demoCta).toHaveAttribute('target', '_blank');
    expect((await demoCta.getAttribute('rel')) ?? '').toContain('noopener');
    await expect(page.getByRole('link', { name: 'View 3 repositories ↗' })).toHaveAttribute(
      'href',
      '#repositories',
    );

    for (const label of ['CATEGORY', 'REPOSITORIES', 'UPDATED', 'STATUS']) {
      await expect(page.getByText(label, { exact: true }).first()).toBeVisible();
    }

    // Showcase: 3 implementations with <picture> screenshot sources
    await expect(page.getByText('3 IMPLEMENTATIONS · 3 LIVE DEMOS')).toBeVisible();
    for (const framework of ['Next.js 16', 'SvelteKit 3', 'Jaspr 0.23']) {
      await expect(page.getByRole('heading', { name: framework, exact: true })).toBeVisible();
    }
    const showcase = page.locator('section[aria-labelledby="showcase-title"]');
    await expect(showcase.locator('picture')).toHaveCount(3);
    await expect(showcase.locator('source[type="image/avif"]').first()).toHaveAttribute(
      'srcset',
      /nextnutri-home-480\.avif 480w.*nextnutri-home-800\.avif 800w.*nextnutri-home-1200\.avif 1200w/,
    );
    await expect(showcase.locator('source[type="image/webp"]').first()).toHaveAttribute(
      'srcset',
      /nextnutri-home-480\.webp 480w.*nextnutri-home-1200\.webp 1200w/,
    );
    const firstImg = showcase.locator('img').first();
    await expect(firstImg).toHaveAttribute(
      'alt',
      'Home page of the Next.js version of the Nutritionist Website.',
    );
    await expect(firstImg).toHaveAttribute('width', '1440');
    await expect(firstImg).toHaveAttribute('height', '1100');

    // Overview, capabilities (10), corrected claims
    await expect(
      page.getByRole('heading', { name: 'Problem & solution', exact: true }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Key features', exact: true })).toBeVisible();
    const capabilityItems = page.locator('section[aria-labelledby="capabilities-title"] ol > li');
    await expect(capabilityItems).toHaveCount(10);
    await expect(
      page.getByText(
        'Responsive mobile drawer; focus handling + Escape close in Next.js and SvelteKit',
      ),
    ).toBeVisible();

    // Stack & architecture
    await expect(
      page.getByRole('heading', { name: 'Stack & architecture', exact: true }),
    ).toBeVisible();
    const stack = page.locator('section[aria-labelledby="stack-architecture-title"]');
    await expect(stack).toContainText('SvelteKit 3 + Svelte 5 runes + TypeScript');
    await expect(stack).toContainText('TypeScript in Next.js and SvelteKit; Dart in Jaspr');
    await expect(
      page.getByRole('heading', { name: 'SvelteKit 3 implementation', exact: true }),
    ).toBeVisible();

    // Evidence: stats + 3 gallery captures with captions
    await expect(
      page.getByRole('heading', { name: 'Availability & previews', exact: true }),
    ).toBeVisible();
    const evidence = page.locator('section[aria-labelledby="evidence-title"]');
    await expect(evidence).toContainText('7 + 12');
    await expect(evidence).toContainText('Next.js — pricing plans');
    await expect(evidence).toContainText('SvelteKit — team directory');
    await expect(evidence).toContainText('Jaspr — home hero');
    await expect(evidence.locator('picture')).toHaveCount(3);

    // Source & repositories + license/credits with linked template credit
    const source = page.locator('#repositories');
    await expect(source).toContainText('Three repositories. Three live deployments.');
    await expect(
      source.locator('a[href*="github.com/fahrezahaydar/next_nutritionist"]'),
    ).not.toHaveCount(0);
    await expect(
      source.locator('a[href*="github.com/fahrezahaydar/svelte_nutritionist"]'),
    ).not.toHaveCount(0);
    await expect(
      source.locator('a[href*="github.com/fahrezahaydar/jaspr_nutritionists"]'),
    ).not.toHaveCount(0);
    await expect(source).toContainText('COMPARISON.md');
    const license = page.locator('section[aria-labelledby="license-title"]');
    await expect(license).toContainText('LICENSE, CREDITS & TEAM');
    const credit = license.getByRole('link', {
      name: /Nutritionist — Light Theme Healthy Diet Planning Website UI Design Template/,
    });
    await expect(credit).toHaveAttribute(
      'href',
      'https://www.figma.com/community/file/1295130769939712364/nutritionist-light-theme-healthy-diet-planning-website-ui-design-template-free-editable',
    );
    await expect(credit).toHaveAttribute('target', '_blank');

    // Related projects
    const related = page.locator('section[aria-labelledby="related-projects-title"] .grid a');
    await expect(related).toHaveCount(2);
    await expect(page.getByRole('heading', { name: 'Weatherly', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Health Pal', exact: true })).toBeVisible();
  });

  test('generated responsive screenshot assets are served', async ({ request }) => {
    for (const [file, type] of [
      ['nextnutri-home-480.avif', 'image/avif'],
      ['nextnutri-pricing-800.webp', 'image/webp'],
      ['svelte-team-1200.avif', 'image/avif'],
      ['jaspr-home-1200.webp', 'image/webp'],
    ] as const) {
      const response = await request.get(`/images/projects/nutritionist/${file}`);
      expect(response.status(), file).toBe(200);
      expect(response.headers()['content-type'], file).toContain(type);
    }
  });

  test('rendered text contains no outdated claims', async ({ page }) => {
    await page.goto('/en/projects/nutritionist-website/');
    const text = await page.locator('main').innerText();
    for (const forbidden of [
      'SvelteKit 5',
      'TypeScript shared across the three builds',
      'GITHUB-VERIFIED',
      '03 / 05',
      '21 pages',
      'with focus handling and Escape close',
    ]) {
      expect(text, forbidden).not.toContain(forbidden);
    }
  });

  test('repositories CTA scrolls to the source section', async ({ page }) => {
    await page.goto('/en/projects/nutritionist-website/');
    await page.getByRole('link', { name: 'View 3 repositories ↗' }).click();
    await expect(page).toHaveURL(/#repositories$/);
    await expect(page.locator('#repositories')).toBeInViewport();
  });

  test('ID nutritionist page uses localized copy and corrected claims', async ({ page }) => {
    await page.goto('/id/projects/nutritionist-website/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Nutritionist Website — Satu desain, tiga framework',
    );
    await expect(page.getByText('STUDI KASUS 03 / 03 · PROYEK PRIBADI')).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Masalah & solusi', exact: true }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Fitur utama', exact: true })).toBeVisible();
    await expect(
      page.getByText(
        'Drawer mobile responsif; focus handling + tutup dengan Escape di Next.js dan SvelteKit',
      ),
    ).toBeVisible();
    const text = await page.locator('main').innerText();
    expect(text).not.toContain('SvelteKit 5');
    expect(text).not.toContain('TypeScript shared across the three builds');
  });

  test('all internal links on nutritionist resolve with 200', async ({ page, request }) => {
    await page.goto('/en/projects/nutritionist-website/');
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
