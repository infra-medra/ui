import { expect, test } from '@playwright/test';

test.describe('Foundations Color page', () => {
  // FND-002.S1
  test('FND-002.S1: switching format and clicking the 500 brand swatch shows copied feedback', async ({ page }) => {
    await page.goto('/docs/foundations/color');

    const main = page.locator('main');
    await main.getByRole('button', { name: 'CSS variable', exact: true }).click();
    await main.getByRole('button', { name: /500/ }).first().click();

    await expect(main.getByText('Copied --color-brand-500')).toBeVisible();
  });
});
