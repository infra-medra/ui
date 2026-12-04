import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-shapes',
  'example-color',
  'example-card',
  'example-list',
  'example-data-table',
  'example-grid',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Skeleton docs page', () => {
  // @scenario FBK-020.S1
  test('FBK-020.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/skeleton', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Skeleton', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      const link = tocNav.locator(`a[href$="#${id}"]`);
      await expect(link).toBeVisible();
      await link.click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`h2#${id}`)).toBeInViewport();
    }

    // Intro + one prose block per section; Import + one code block per section.
    await expect(page.locator('app-prose')).toHaveCount(SECTION_IDS.length + 1);
    await expect(page.locator('app-code-block')).toHaveCount(SECTION_IDS.length + 1);
    for (const id of SECTION_IDS) {
      const slug = id.replace('example-', '');
      await expect(page.locator(`app-skeleton-${slug}-demo`)).toHaveCount(1);
    }

    // Basic: a shimmering placeholder.
    const basic = page.locator('app-skeleton-basic-demo med-skeleton').first();
    expect(await basic.evaluate((el) => getComputedStyle(el, '::after').animationName)).not.toBe('none');

    // Shapes: a circle and rectangles.
    const shapes = page.locator('app-skeleton-shapes-demo med-skeleton');
    await expect(shapes).toHaveCount(4);
    const circle = (await page.getByTestId('skeleton-circle').boundingBox())!;
    expect(Math.round(circle.width)).toBe(Math.round(circle.height));
    await expect(page.locator('app-skeleton-shapes-demo med-skeleton.rounded-full')).toHaveCount(1);

    // Color: a custom color.
    const defaultColor = await basic.evaluate((el) => getComputedStyle(el).backgroundColor);
    const custom = page.getByTestId('skeleton-color');
    expect(await custom.evaluate((el) => getComputedStyle(el).backgroundColor)).not.toBe(defaultColor);

    // Card, List, DataTable and Grid layouts.
    expect(await page.locator('app-skeleton-card-demo med-skeleton').count()).toBeGreaterThanOrEqual(5);
    await expect(page.locator('app-skeleton-list-demo li')).toHaveCount(4);
    const table = page.locator('app-skeleton-data-table-demo table');
    await expect(table.locator('thead th')).toHaveCount(3);
    await expect(table.locator('tbody tr')).toHaveCount(4);
    await expect(table.locator('tbody td med-skeleton')).toHaveCount(12);
    await expect(page.locator('app-skeleton-grid-demo med-skeleton')).toHaveCount(6);

    // Accessibility: a busy container with hidden loading text; skeletons hidden.
    const busy = page.getByTestId('skeleton-busy');
    await expect(busy).toHaveAttribute('aria-busy', 'true');
    await expect(busy.locator('.sr-only')).toHaveText('Loading profile');
    for (const sk of await busy.locator('med-skeleton').all()) {
      await expect(sk).toHaveAttribute('aria-hidden', 'true');
    }

    expect(errors).toEqual([]);
  });

  // @scenario FBK-015.S3
  test('FBK-015.S3: hides the shimmer under reduced motion and keeps the placeholder color', async ({ page }) => {
    await page.goto('/docs/components/skeleton', { waitUntil: 'networkidle' });
    const basic = page.locator('app-skeleton-basic-demo med-skeleton').first();
    const color = await basic.evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(await basic.evaluate((el) => getComputedStyle(el, '::after').display)).not.toBe('none');

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect.poll(() => basic.evaluate((el) => getComputedStyle(el, '::after').display)).toBe('none');
    expect(await basic.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(color);
  });
});
