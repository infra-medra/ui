import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Steps review', () => {
  test('a step shows the focus ring only once it has keyboard focus', async ({ page }) => {
    await page.goto('/docs/components/steps', { waitUntil: 'networkidle' });
    const toolbar = page
      .locator('app-steps-accessibility-demo')
      .getByRole('toolbar', { name: 'Checkout progress' });
    const shipping = toolbar.getByRole('button', { name: /Shipping/ });
    const boxShadow = () => shipping.evaluate((el) => getComputedStyle(el).boxShadow);

    expect(await boxShadow()).toBe('none');
    await toolbar.getByRole('button', { name: /Cart/ }).focus();
    await page.keyboard.press('ArrowRight');
    await expect(shipping).toBeFocused();
    expect(await boxShadow()).not.toBe('none');
  });
});
