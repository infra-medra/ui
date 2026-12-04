import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true });

test.describe('Image compare touch', () => {
  // @scenario CNT-021.S11
  test('CNT-021.S11: a tap moves the divider and leaves the handle focused', async ({ page }) => {
    await page.goto('/docs/components/image-compare', { waitUntil: 'networkidle' });
    const basic = page.locator('app-image-compare-basic-demo');
    const root = basic.locator('med-image-compare');
    await root.scrollIntoViewIfNeeded();
    const handle = basic.getByRole('slider');
    await expect(handle).toHaveAttribute('aria-valuenow', '50');

    // Count the mousedown the browser emulates after a tap, so focus is checked only after it.
    await page.evaluate(() => {
      const w = window as unknown as { emulatedMousedowns: number };
      w.emulatedMousedowns = 0;
      document.addEventListener('mousedown', () => w.emulatedMousedowns++, true);
    });
    const box = (await root.boundingBox())!;
    await page.touchscreen.tap(box.x + box.width * 0.2, box.y + box.height / 2);

    await expect
      .poll(async () => Number(await handle.getAttribute('aria-valuenow')))
      .toBeLessThan(30);
    expect(Number(await handle.getAttribute('aria-valuenow'))).toBeGreaterThan(10);
    await expect
      .poll(() =>
        page.evaluate(
          () => (window as unknown as { emulatedMousedowns: number }).emulatedMousedowns,
        ),
      )
      .toBeGreaterThan(0);
    await expect(handle).toBeFocused();
  });
});
