import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Skeleton docs page layouts', () => {
  // @scenario FBK-020.S1
  test('FBK-020.S1: the Grid and Card demos keep their layout, and no shimmer shows under reduced motion', async ({ page }) => {
    await page.goto('/docs/components/skeleton', { waitUntil: 'networkidle' });

    // Grid: a CSS grid with tiles in three distinct columns.
    const grid = page.locator('app-skeleton-grid-demo > div');
    await expect(grid).toHaveCSS('display', 'grid');
    const xs = await page
      .locator('app-skeleton-grid-demo med-skeleton')
      .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().x)));
    expect(new Set(xs).size).toBe(3);

    // Card: a bordered frame around the placeholders.
    const card = page.locator('app-skeleton-card-demo > div');
    await expect(card).not.toHaveCSS('border-top-width', '0px');
    await expect(card).not.toHaveCSS('border-top-style', 'none');
    expect(await card.locator('med-skeleton').count()).toBeGreaterThanOrEqual(5);

    // Reduced motion: no skeleton on the page shows its shimmer.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const displays = await page
      .locator('med-skeleton')
      .evaluateAll((els) => els.map((el) => getComputedStyle(el, '::after').display));
    expect(displays.length).toBeGreaterThan(0);
    expect(displays.every((d) => d === 'none')).toBe(true);
  });
});
