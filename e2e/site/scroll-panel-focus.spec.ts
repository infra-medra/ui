import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('ScrollPanel focus ring', () => {
  test('a panel focused with Tab shows the focus ring', async ({ page }) => {
    await page.goto('/docs/components/scroll-panel', { waitUntil: 'networkidle' });
    const panel = page
      .locator('app-scroll-panel-basic-demo')
      .getByRole('region', { name: 'Changelog' });
    const before = await panel.evaluate((el) => getComputedStyle(el).boxShadow);
    expect(before).toBe('none');

    // Focus the element just before the panel, then Tab into it so :focus-visible applies.
    await panel.evaluate((el) => {
      const anchor = document.createElement('button');
      anchor.textContent = 'anchor';
      el.before(anchor);
      anchor.focus();
    });
    await page.keyboard.press('Tab');
    await expect(panel).toBeFocused();

    await expect
      .poll(() => panel.evaluate((el) => getComputedStyle(el).boxShadow))
      .not.toBe('none');
  });
});
