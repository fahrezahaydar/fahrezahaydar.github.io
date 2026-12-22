import { expect, test } from '@playwright/test';

test.describe('contact page (M5b)', () => {
  test('renders header, contact details and the contact form', async ({ page }) => {
    await page.goto('/en/contact/');

    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText("Tell me what you're building.");

    await expect(
      page.locator('main a[href="mailto:fahrezahaydar@gmail.com"]').first(),
    ).toBeVisible();
    await expect(
      page.getByText('Reach me at this address for roles, projects, or collaborations.'),
    ).toBeVisible();
    await expect(page.getByText('Indonesia · Working remotely')).toBeVisible();

    for (const label of ['Name', 'Email address', 'Message']) {
      await expect(page.getByLabel(label, { exact: true })).toBeVisible();
    }
    await expect(page.getByRole('button', { name: 'Send message' })).toBeVisible();
  });

  test('validates fields, focuses the first invalid field and shows an error summary', async ({
    page,
  }) => {
    await page.goto('/en/contact/');
    const submit = page.getByRole('button', { name: 'Send message' });
    const name = page.getByLabel('Name', { exact: true });
    const email = page.getByLabel('Email address', { exact: true });
    const message = page.getByLabel('Message', { exact: true });

    await submit.click();
    await expect(page.locator('form [role="alert"]')).toContainText('Please check the following:');
    await expect(page.locator('form p', { hasText: 'Please enter your name.' })).toBeVisible();
    await expect(name).toBeFocused();
    await expect(name).toHaveAttribute('aria-invalid', 'true');

    // Blur validation: invalid email shows the email-specific message.
    await name.fill('Test Person');
    await email.fill('not-an-email');
    await message.click();
    await expect(
      page.locator('form p', { hasText: 'Please enter a valid email address.' }),
    ).toBeVisible();
    await submit.click();
    await expect(email).toBeFocused();

    await email.fill('test@example.com');
    await message.fill('Hello, I would like to work together.');
    await expect(page.locator('form [role="alert"]')).toHaveCount(0);
    await expect(name).not.toHaveAttribute('aria-invalid', 'true');
  });

  test('valid submit composes a mailto draft without any network request', async ({ page }) => {
    await page.goto('/en/contact/');
    await page.getByLabel('Name', { exact: true }).fill('Test Person');
    await page.getByLabel('Email address', { exact: true }).fill('test@example.com');
    await page.getByLabel('Message', { exact: true }).fill('Hello, I would like to work together.');

    const requests: string[] = [];
    page.on('request', (request) => {
      if (request.url().startsWith('http')) requests.push(request.url());
    });

    await page.getByRole('button', { name: 'Send message' }).click();

    const status = page.locator('[aria-live="polite"]');
    await expect(status).toContainText(
      'Your email app should open with the message ready to send.',
    );
    const draft = status.getByRole('link', { name: 'Open the email draft again' });
    const href = await draft.getAttribute('href');
    expect(href).toContain('mailto:fahrezahaydar@gmail.com?subject=');
    expect(decodeURIComponent(href ?? '')).toContain('Portfolio contact from Test Person');
    expect(decodeURIComponent(href ?? '')).toContain('Name: Test Person');
    expect(decodeURIComponent(href ?? '')).toContain('Email: test@example.com');
    expect(decodeURIComponent(href ?? '')).toContain('Hello, I would like to work together.');
    expect(requests).toEqual([]);
  });

  test('ID contact page localizes the form and validation', async ({ page }) => {
    await page.goto('/id/contact/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Ceritakan apa yang sedang Anda bangun.',
    );
    await expect(page.getByLabel('Nama', { exact: true })).toBeVisible();
    await expect(page.getByLabel('Alamat email', { exact: true })).toBeVisible();
    await expect(page.getByLabel('Pesan', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Kirim pesan' }).click();
    await expect(page.locator('form [role="alert"]')).toContainText('Mohon periksa hal berikut:');
    await expect(page.locator('form p', { hasText: 'Mohon isi nama Anda.' })).toBeVisible();
  });

  test('all internal links on contact resolve with 200', async ({ page, request }) => {
    await page.goto('/en/contact/');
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
