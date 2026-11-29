import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-customized',
  'example-sizes',
  'example-invalid',
  'example-disabled',
  'example-readonly',
  'example-signal-forms',
  'example-template-driven',
  'example-reactive-forms',
  'example-accessibility',
];

test.describe('ToggleButton docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/toggle-button', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'ToggleButton', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(11);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(11);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    const basicBtn = page.locator('app-toggle-button-basic-demo button');
    await expect(basicBtn).toHaveAttribute('aria-pressed', 'false');
    await basicBtn.click();
    await expect(basicBtn).toHaveAttribute('aria-pressed', 'true');

    await expect(page.locator('app-toggle-button-sizes-demo med-toggle-button')).toHaveCount(3);
    await expect(page.locator('app-toggle-button-invalid-demo button')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('app-toggle-button-disabled-demo button')).toBeDisabled();
    await expect(page.locator('app-toggle-button-readonly-demo button')).toHaveAttribute('aria-readonly', 'true');

    const sfDemo = page.locator('app-toggle-button-signal-forms-demo');
    await sfDemo.locator('button').click();
    await expect(sfDemo).toContainText('true');

    await expect(page.locator('app-toggle-button-accessibility-demo label[for="tb-a11y"]')).toBeVisible();
    await expect(page.locator('app-toggle-button-accessibility-demo button#tb-a11y')).toBeVisible();

    expect(errors).toEqual([]);
  });
});
