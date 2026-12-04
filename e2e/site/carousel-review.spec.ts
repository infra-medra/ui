import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Carousel review fixes', () => {
  // @scenario CNT-014.S11
  test('CNT-014.S11: a vertical carousel keeps its visible slides inside the viewport', async ({
    page,
  }) => {
    await page.goto('/docs/components/carousel', { waitUntil: 'networkidle' });
    const vertical = page.locator('app-carousel-vertical-demo');
    await vertical.scrollIntoViewIfNeeded();
    const slides = vertical.locator('[aria-roledescription="slide"]');
    const viewport = slides.first().locator('xpath=../..');

    const layout = () =>
      viewport.evaluate((view) => {
        const box = view.getBoundingClientRect();
        return Array.from(view.querySelectorAll<HTMLElement>('[aria-roledescription="slide"]')).map(
          (slide) => {
            const r = slide.getBoundingClientRect();
            const inside = r.top >= box.top - 1 && r.bottom <= box.bottom + 1;
            const outside = r.bottom <= box.top + 1 || r.top >= box.bottom - 1;
            return slide.hasAttribute('inert') ? outside : inside;
          },
        );
      });

    await expect.poll(layout).toEqual([true, true, true, true, true, true]);
    await vertical.getByRole('button', { name: 'Next slide' }).click();
    await expect(
      vertical.locator('[aria-roledescription="slide"]:not([inert])').first(),
    ).toHaveAttribute('aria-label', '3 of 6');
    await expect.poll(layout).toEqual([true, true, true, true, true, true]);
  });
});
