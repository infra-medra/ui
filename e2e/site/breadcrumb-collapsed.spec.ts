import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Breadcrumb collapsed demo', () => {
  test('expanding the hidden levels with the keyboard moves focus to the first revealed level', async ({ page }) => {
    await page.goto('/docs/components/breadcrumb', { waitUntil: 'networkidle' });
    const collapsed = page.locator('app-breadcrumb-collapsed-demo');
    await collapsed.getByRole('link', { name: 'Show hidden levels' }).focus();
    await page.keyboard.press('Enter');
    await expect(collapsed.getByRole('link', { name: 'Engineering' })).toBeFocused();
    await expect(page).toHaveURL(/\/docs\/components\/breadcrumb/);
  });
});
