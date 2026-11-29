import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-advanced',
  'example-auto',
  'example-custom-upload',
  'example-validation',
  'example-invalid',
  'example-disabled',
  'example-signal-forms',
  'example-template-driven',
  'example-reactive-forms',
  'example-accessibility',
];

test.describe('FileUpload docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/file-upload', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'FileUpload', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(12);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(12);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    const basicDemo = page.locator('app-file-upload-basic-demo');
    await basicDemo.locator('input[type="file"]').setInputFiles({
      name: 'report.png',
      mimeType: 'image/png',
      buffer: Buffer.from('hello world'),
    });
    await expect(basicDemo).toContainText('report.png');

    const validationDemo = page.locator('app-file-upload-validation-demo');
    await validationDemo.locator('input[type="file"]').setInputFiles({
      name: 'bad.exe',
      mimeType: 'application/octet-stream',
      buffer: Buffer.from('nope'),
    });
    await expect(validationDemo).toContainText('bad.exe');

    await expect(page.locator('app-file-upload-invalid-demo [role="button"]')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('app-file-upload-disabled-demo [role="button"]')).toHaveAttribute('aria-disabled', 'true');
    await expect(page.locator('app-file-upload-accessibility-demo [role="status"]')).toHaveAttribute('aria-live', 'polite');

    expect(errors).toEqual([]);
  });
});
