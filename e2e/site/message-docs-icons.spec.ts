import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Message docs page icons', () => {
  // @scenario FBK-016.S1
  test('FBK-016.S1: every icon in the demos is registered, with no missing-icon placeholder', async ({ page }) => {
    const iconWarnings: string[] = [];
    page.on('console', (msg) => {
      if (msg.text().includes('[med-icon]')) {
        iconWarnings.push(msg.text());
      }
    });

    await page.goto('/docs/components/message', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Message', level: 1 })).toBeVisible();

    await expect(page.locator('med-message').first()).toBeVisible();

    const icons = page.locator('med-message med-icon i');
    expect(await icons.count()).toBeGreaterThan(0);
    await expect(page.locator('med-message svg rect[stroke-dasharray]')).toHaveCount(0);
    expect(iconWarnings).toEqual([]);
  });
});
