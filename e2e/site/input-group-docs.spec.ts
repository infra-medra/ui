import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-multiple',
  'example-button',
  'example-checkbox',
  'example-float-label',
  'example-sizes',
  'example-accessibility',
];

test.describe('InputGroup docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/input-group', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'InputGroup', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(8);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(8);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    await expect(page.locator('app-input-group-basic-demo med-input-group')).toBeVisible();
    await expect(page.locator('app-input-group-multiple-demo [medInputGroupAddon]')).toHaveCount(3);

    const btnDemo = page.locator('app-input-group-button-demo');
    await btnDemo.locator('input').fill('medra');
    await btnDemo.getByRole('button', { name: 'Search' }).click();
    await expect(btnDemo).toContainText('medra');

    await expect(page.locator('app-input-group-checkbox-demo med-checkbox')).toBeVisible();
    await expect(page.locator('app-input-group-float-label-demo med-float-label')).toBeVisible();
    await expect(page.locator('app-input-group-sizes-demo med-input-group')).toHaveCount(3);
    await expect(page.locator('app-input-group-accessibility-demo input')).toHaveAttribute('aria-label', 'Website domain');

    expect(errors).toEqual([]);
  });
});
