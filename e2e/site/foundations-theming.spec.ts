import { expect, test } from '@playwright/test';

test.describe('Foundations Theming & dark mode page', () => {
  // FND-003.S1
  test('FND-003.S1: selecting a preset or custom hex updates the CSS output and live preview', async ({ page }) => {
    await page.goto('/docs/foundations/theming');
    const main = page.locator('main');

    await main.getByRole('button', { name: 'Indigo' }).click();
    const cssOutput = main.getByTestId('theming-css-output');
    await expect(cssOutput).toContainText('--color-brand-50: var(--color-indigo-50);');
    await expect(cssOutput).toContainText('--color-brand-950: var(--color-indigo-950);');

    const hexInput = main.getByLabel('Custom brand hex color');
    await hexInput.fill('#e11d48');
    await expect(cssOutput).toContainText('--color-brand-500: #e11d48;');
    await expect(cssOutput).toContainText('--color-brand-50:');
    await expect(cssOutput).toContainText('--color-brand-950:');
  });
});
