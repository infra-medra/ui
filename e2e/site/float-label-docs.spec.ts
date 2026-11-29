import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-variants',
  'example-invalid',
  'example-accessibility',
];

test.describe('FloatLabel docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/float-label', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'FloatLabel', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(5);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(5);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    const basicInput = page.locator('app-float-label-basic-demo input');
    await expect(page.locator('app-float-label-basic-demo med-float-label')).toBeVisible();
    await basicInput.focus();
    await expect(basicInput).toBeFocused();
    await basicInput.fill('user@medra.dev');
    await expect(basicInput).toHaveValue('user@medra.dev');
    await expect(page.locator('app-float-label-variants-demo med-float-label')).toHaveCount(3);
    await expect(page.locator('app-float-label-invalid-demo input')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('app-float-label-accessibility-demo label[for="fl-a11y"]')).toBeVisible();
    await expect(page.locator('app-float-label-accessibility-demo input#fl-a11y')).toBeVisible();

    expect(errors).toEqual([]);
  });
});
