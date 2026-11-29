import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-separator',
  'example-max',
  'example-allow-duplicates',
  'example-add-on-tab',
  'example-sizes',
  'example-invalid',
  'example-disabled',
  'example-signal-forms',
  'example-template-driven',
  'example-reactive-forms',
  'example-accessibility',
];

test.describe('InputChips docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/input-chips', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'InputChips', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(13);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(13);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    const basicDemo = page.locator('app-input-chips-basic-demo');
    await basicDemo.locator('input').fill('typescript');
    await basicDemo.locator('input').press('Enter');
    await expect(basicDemo.locator('med-chip')).toContainText(['typescript']);

    const sepDemo = page.locator('app-input-chips-separator-demo');
    await sepDemo.locator('input').fill('one,two');
    await expect(sepDemo.locator('med-chip')).toHaveCount(2);

    await expect(page.locator('app-input-chips-sizes-demo med-input-chips')).toHaveCount(3);
    await expect(page.locator('app-input-chips-invalid-demo input')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('app-input-chips-disabled-demo input')).toBeDisabled();

    const sfDemo = page.locator('app-input-chips-signal-forms-demo');
    await sfDemo.locator('input').fill('signals');
    await sfDemo.locator('input').press('Enter');
    await expect(sfDemo).toContainText('signals');

    await expect(page.locator('app-input-chips-accessibility-demo [aria-live="polite"]')).toBeAttached();

    expect(errors).toEqual([]);
  });
});
