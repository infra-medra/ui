import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-inline',
  'example-format',
  'example-sizes',
  'example-invalid',
  'example-disabled',
  'example-signal-forms',
  'example-template-driven',
  'example-reactive-forms',
  'example-accessibility',
];

test.describe('ColorPicker docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/color-picker', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'ColorPicker', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(11);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(11);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    const basicTrigger = page.locator('app-color-picker-basic-demo button');
    await basicTrigger.click();
    await expect(page.locator('.cdk-overlay-container med-color-picker-panel')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.cdk-overlay-container med-color-picker-panel')).toHaveCount(0);

    await expect(page.locator('app-color-picker-inline-demo med-color-picker-panel')).toBeVisible();
    await expect(page.locator('app-color-picker-format-demo med-color-picker')).toHaveCount(3);
    await expect(page.locator('app-color-picker-sizes-demo med-color-picker')).toHaveCount(3);
    await expect(page.locator('app-color-picker-invalid-demo button')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('app-color-picker-disabled-demo button')).toBeDisabled();

    await expect(page.locator('app-color-picker-signal-forms-demo')).toContainText('#3b82f6');
    await expect(page.locator('app-color-picker-template-driven-demo')).toContainText('#10b981');
    await expect(page.locator('app-color-picker-reactive-forms-demo')).toContainText('#f59e0b');
    await expect(page.locator('app-color-picker-accessibility-demo button')).toHaveAttribute('aria-label', /Theme accent/);

    expect(errors).toEqual([]);
  });
});
