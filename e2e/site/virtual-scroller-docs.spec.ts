import { expect, test, type Locator } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-horizontal',
  'example-grid',
  'example-delay',
  'example-loading',
  'example-lazy',
  'example-infinite-scroll',
  'example-programmatic',
  'example-template',
  'example-accessibility',
];

async function scrollViewport(demo: Locator, options: { top?: number; left?: number }): Promise<void> {
  await demo.locator('cdk-virtual-scroll-viewport').evaluate((el, { top, left }) => {
    if (top !== undefined) el.scrollTop = top;
    if (left !== undefined) el.scrollLeft = left;
    el.dispatchEvent(new Event('scroll'));
  }, options);
}

test.describe('VirtualScroller docs page', () => {
  test('DAT-090.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/virtual-scroller', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'VirtualScroller', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-virtual-scroller-${slug}-demo med-virtual-scroller`).first()).toBeVisible();
    }

    // Basic: only a window of rows exists, and scrolling brings later rows in.
    const basic = page.locator('app-virtual-scroller-basic-demo');
    await basic.scrollIntoViewIfNeeded();
    await expect(basic.locator('[role="listitem"]').first()).toHaveAttribute('aria-posinset', '1');
    expect(await basic.locator('[role="listitem"]').count()).toBeLessThan(100);
    await scrollViewport(basic, { top: 32 * 4000 });
    await expect(basic.locator('[role="listitem"][aria-posinset="4001"]')).toBeVisible();
    await expect(basic.locator('[role="listitem"][aria-posinset="1"]')).toHaveCount(0);

    // Horizontal: the list scrolls sideways.
    const horizontal = page.locator('app-virtual-scroller-horizontal-demo');
    await horizontal.scrollIntoViewIfNeeded();
    await expect(horizontal.locator('cdk-virtual-scroll-viewport')).toHaveAttribute('data-orientation', 'horizontal');
    await scrollViewport(horizontal, { left: 96 * 300 });
    const swatch = horizontal.locator('[role="listitem"][aria-posinset="301"]');
    await expect(swatch).toBeVisible();
    const first = horizontal.locator('[role="listitem"]').first();
    expect((await swatch.boundingBox())!.y).toBeCloseTo((await first.boundingBox())!.y, 0);

    // Grid: rows scroll down and wide rows scroll sideways.
    const grid = page.locator('app-virtual-scroller-grid-demo');
    await grid.scrollIntoViewIfNeeded();
    await scrollViewport(grid, { top: 40 * 500, left: 80 * 30 });
    const cell = grid.locator('[role="listitem"][aria-posinset="501"]').getByText('501-31', { exact: true });
    await expect(cell).toBeInViewport();
    await expect(grid.locator('[role="listitem"][aria-posinset="1"]')).toHaveCount(0);

    // Delay: loader rows show while scrolling settles, then the data arrives.
    const delay = page.locator('app-virtual-scroller-delay-demo');
    await delay.scrollIntoViewIfNeeded();
    await scrollViewport(delay, { top: 40 * 300 });
    await expect(delay.getByTestId('virtual-scroller-delay-loader').first()).toBeVisible();
    await expect(delay.locator('[role="listitem"][aria-posinset="301"]')).toContainText('Reading 0301');
    await expect(delay.getByTestId('virtual-scroller-delay-loader')).toHaveCount(0);

    // Loading: reloading shows the overlay on one list and skeleton rows on the other.
    const loading = page.locator('app-virtual-scroller-loading-demo');
    await loading.scrollIntoViewIfNeeded();
    await loading.getByRole('button', { name: 'Reload' }).click();
    await expect(loading.locator('[data-virtual-scroller-loader]')).toBeVisible();
    const overlayBox = await loading.locator('[data-virtual-scroller-loader]').boundingBox();
    const viewportBox = await loading.locator('cdk-virtual-scroll-viewport').first().boundingBox();
    expect(overlayBox).not.toBeNull();
    expect(viewportBox).not.toBeNull();
    for (const key of ['x', 'y', 'width', 'height'] as const) {
      expect(Math.abs(overlayBox![key] - viewportBox![key])).toBeLessThanOrEqual(1);
    }
    await expect(loading.locator('cdk-virtual-scroll-viewport').first()).toHaveAttribute('aria-busy', 'true');
    await expect(loading.getByTestId('virtual-scroller-loading-skeleton').first()).toBeVisible();
    await expect(loading.locator('[data-virtual-scroller-loader]')).toHaveCount(0);
    await expect(loading.getByTestId('virtual-scroller-loading-skeleton')).toHaveCount(0);

    // Lazy: placeholders show for rows not fetched yet, then fill in.
    const lazy = page.locator('app-virtual-scroller-lazy-demo');
    await lazy.scrollIntoViewIfNeeded();
    await expect(lazy.getByText('Product 0001', { exact: false })).toBeVisible();
    await scrollViewport(lazy, { top: 48 * 600 });
    await expect(lazy.locator('[role="listitem"][aria-posinset="601"] [data-testid="virtual-scroller-lazy-placeholder"]')).toBeVisible();
    await expect(lazy.locator('[role="listitem"][aria-posinset="601"]')).toContainText('Product 0601');
    await expect(lazy.getByTestId('virtual-scroller-lazy-log')).toContainText('Requested rows 600');

    // Infinite scroll: reaching the end appends the next page.
    const infinite = page.locator('app-virtual-scroller-infinite-scroll-demo');
    await infinite.scrollIntoViewIfNeeded();
    await expect(infinite.getByTestId('virtual-scroller-infinite-count')).toHaveText('50 of 500 loaded — scroll to fetch more.');
    await scrollViewport(infinite, { top: 32 * 50 });
    await expect(infinite.getByTestId('virtual-scroller-infinite-count')).not.toHaveText('50 of 500 loaded — scroll to fetch more.');

    // Programmatic: a button jumps straight to a row.
    const programmatic = page.locator('app-virtual-scroller-programmatic-demo');
    await programmatic.scrollIntoViewIfNeeded();
    await programmatic.getByRole('button', { name: 'Jump to #500' }).click();
    await expect(programmatic.locator('[role="listitem"]').filter({ hasText: 'job-0500' })).toBeInViewport();

    // Template: the context drives numbering and first/last markers.
    const template = page.locator('app-virtual-scroller-template-demo');
    await template.scrollIntoViewIfNeeded();
    await expect(template.getByTestId('virtual-scroller-template-row').first()).toContainText('1 of 200');
    await expect(template.getByTestId('virtual-scroller-template-row').first()).toContainText('First');
    await scrollViewport(template, { top: 40 * 200 });
    await expect(template.getByTestId('virtual-scroller-template-row').last()).toContainText('200 of 200');
    await expect(template.getByTestId('virtual-scroller-template-row').last()).toContainText('Last');

    // Accessibility: the list is named by its heading, focusable, and rows know their position.
    const a11y = page.locator('app-virtual-scroller-accessibility-demo');
    await a11y.scrollIntoViewIfNeeded();
    const list = a11y.getByRole('list', { name: 'Release notes' });
    await expect(list).toBeVisible();
    await expect(list).toHaveAttribute('tabindex', '0');
    await expect(list.getByRole('listitem').first()).toHaveAttribute('aria-setsize', '2000');
    await expect(list.getByRole('listitem').first()).toHaveAttribute('aria-posinset', '1');
    await list.focus();
    await page.keyboard.press('End');
    await expect(list.locator('[role="listitem"][aria-posinset="2000"]')).toBeVisible();

    expect(errors).toEqual([]);
  });
});
