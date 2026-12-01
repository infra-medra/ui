import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('BlockUI full-screen focus', () => {
  test('Tab and Shift+Tab keep focus inside the full-screen mask', async ({ page }) => {
    await page.goto('/docs/components/block-ui', { waitUntil: 'networkidle' });
    const demo = page.locator('app-block-ui-full-screen-demo');
    await demo.getByRole('button', { name: 'Block the page for 2 seconds' }).click();

    const mask = page.locator('.cdk-overlay-pane [role="status"][aria-label="Signing you in"]');
    await expect(mask).toBeVisible();
    const focusInMask = () => mask.evaluate((el) => el.contains(document.activeElement));
    await expect.poll(focusInMask).toBe(true);

    for (const key of ['Tab', 'Tab', 'Shift+Tab', 'Shift+Tab']) {
      await page.keyboard.press(key);
      expect(await focusInMask()).toBe(true);
    }

    await expect(mask).toBeHidden({ timeout: 5000 });
  });
});
