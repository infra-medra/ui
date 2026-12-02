import { expect, test, type Locator } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 800 } });

function box(locator: Locator) {
  return locator.evaluate((el) => {
    const rect = el.getBoundingClientRect();
    return { width: rect.width, height: rect.height, display: getComputedStyle(el).display };
  });
}

test.describe('Divider review cases', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/docs/components/divider', { waitUntil: 'networkidle' });
  });

  test('a dashed or dotted divider without content is one unbroken segment', async ({ page }) => {
    const dividers = page.locator('app-divider-type-demo').getByRole('separator');
    for (const index of [1, 2]) {
      const divider = dividers.nth(index);
      const host = await box(divider);
      const leading = await box(divider.locator('[data-segment="leading"]'));
      const trailing = await box(divider.locator('[data-segment="trailing"]'));
      expect(trailing.display).toBe('none');
      expect(Math.abs(leading.width - host.width)).toBeLessThanOrEqual(1);
    }
  });

  test('every Content segment is a visible line', async ({ page }) => {
    const segments = page.locator('app-divider-content-demo [data-segment]');
    await expect(segments).toHaveCount(6);
    for (const segment of await segments.all()) {
      expect((await box(segment)).width).toBeGreaterThanOrEqual(8);
    }
  });

  test('each Accessibility divider is drawn in its own orientation', async ({ page }) => {
    const dividers = page.locator('app-divider-accessibility-demo').getByRole('separator');
    const horizontal = dividers.and(page.locator('[aria-orientation="horizontal"]'));
    const vertical = dividers.and(page.locator('[aria-orientation="vertical"]'));
    await expect(horizontal).toHaveCount(1);
    await expect(vertical).toHaveCount(1);
    const h = await box(horizontal);
    const v = await box(vertical);
    expect(h.width).toBeGreaterThan(h.height);
    expect(v.height).toBeGreaterThan(v.width);
  });
});
