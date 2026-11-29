import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-sizes',
  'example-float-label',
  'example-accessibility',
];

test.describe('IconField docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/icon-field', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'IconField', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(5);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(5);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    const emailInput = page.locator('app-icon-field-basic-demo input').first();
    await expect(page.locator('app-icon-field-basic-demo med-icon-field')).toHaveCount(2);
    await emailInput.focus();
    await expect(emailInput).toBeFocused();
    await emailInput.fill('user@medra.dev');
    await expect(emailInput).toHaveValue('user@medra.dev');

    await expect(page.locator('app-icon-field-sizes-demo med-icon-field')).toHaveCount(3);
    await expect(page.locator('app-icon-field-float-label-demo med-float-label')).toBeVisible();
    await expect(page.locator('app-icon-field-accessibility-demo label[for="if-a11y"]')).toBeVisible();
    await expect(page.locator('app-icon-field-accessibility-demo input#if-a11y')).toBeVisible();

    expect(errors).toEqual([]);
  });
});
