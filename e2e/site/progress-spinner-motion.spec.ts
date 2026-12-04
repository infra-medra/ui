import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('ProgressSpinner motion', () => {
  // @scenario FBK-012.S8
  test('FBK-012.S8: turns three times slower under reduced motion', async ({ page }) => {
    await page.goto('/docs/components/progress-spinner', { waitUntil: 'networkidle' });
    const basic = page.locator('app-progress-spinner-basic-demo svg');
    const custom = page.locator('app-progress-spinner-custom-demo svg');

    await expect(basic).toHaveCSS('animation-duration', '1s');
    await expect(custom).toHaveCSS('animation-duration', '0.5s');

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(basic).toHaveCSS('animation-duration', '3s');
    await expect(custom).toHaveCSS('animation-duration', '1.5s');
    await expect(basic).not.toHaveCSS('animation-name', 'none');
  });
});
