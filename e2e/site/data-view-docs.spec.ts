import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-pagination',
  'example-sorting',
  'example-layout',
  'example-loading',
  'example-templates',
  'example-filter',
  'example-lazy',
  'example-accessibility',
];

test.describe('DataView docs page', () => {
  test('DAT-073.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/data-view', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'DataView', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-data-view-${slug}-demo med-data-view`).first()).toBeVisible();
    }

    // Basic: one row per recipe, in the given order.
    const basic = page.locator('app-data-view-basic-demo');
    await expect(basic.getByTestId('data-view-basic-item')).toHaveCount(6);
    await expect(basic.getByTestId('data-view-basic-item').first()).toContainText('Lentil soup');

    // Pagination: four per page, Next shows the second page.
    const pagination = page.locator('app-data-view-pagination-demo');
    await expect(pagination.getByTestId('data-view-pagination-item')).toHaveCount(4);
    await expect(pagination).toContainText('Showing 1-4 of 12');
    await pagination.getByRole('button', { name: 'Next page' }).click();
    await expect(pagination).toContainText('Showing 5-8 of 12');

    // Sorting: the sort switch reorders by cooking time.
    const sorting = page.locator('app-data-view-sorting-demo');
    const sortingTitles = sorting.getByTestId('data-view-sorting-title');
    await sorting.getByRole('radio', { name: 'Quickest first' }).click();
    await expect(sortingTitles.first()).toHaveText('Avocado toast');
    await sorting.getByRole('radio', { name: 'Longest first' }).click();
    await expect(sortingTitles.first()).toHaveText('Beef ragù');

    // Layout: a labelled select button in the header switches list and grid.
    const layout = page.locator('app-data-view-layout-demo');
    const switcher = layout.getByRole('radiogroup', { name: 'Layout' });
    await expect(switcher).toBeVisible();
    await expect(layout.getByTestId('data-view-layout-list')).toBeVisible();
    await switcher.getByRole('radio', { name: 'Grid view' }).click();
    await expect(layout.getByTestId('data-view-layout-grid')).toBeVisible();
    await expect(layout.getByTestId('data-view-layout-list')).toHaveCount(0);
    await switcher.getByRole('radio', { name: 'List view' }).click();
    await expect(layout.getByTestId('data-view-layout-list')).toBeVisible();

    // Loading: skeletons while loading, recipes once loaded.
    const loading = page.locator('app-data-view-loading-demo');
    await loading.getByRole('button', { name: 'Reload recipes' }).click();
    await expect(loading.locator('med-skeleton').first()).toBeVisible();
    await expect(loading.getByTestId('data-view-loading-item').first()).toBeVisible({ timeout: 5000 });
    await expect(loading.locator('med-skeleton')).toHaveCount(0);

    // Templates: header, footer and the empty template.
    const templates = page.locator('app-data-view-templates-demo');
    await expect(templates.getByTestId('data-view-templates-header')).toHaveText('Weeknight recipes');
    await expect(templates.getByTestId('data-view-templates-footer')).toContainText('6 recipes');
    await templates.getByRole('button', { name: 'Clear the list' }).click();
    await expect(templates.getByTestId('data-view-templates-empty')).toBeVisible();

    // Filter: the search box narrows by title or cuisine.
    const filter = page.locator('app-data-view-filter-demo');
    const search = filter.getByRole('searchbox', { name: 'Search recipes' });
    await search.fill('italian');
    await expect(filter.getByTestId('data-view-filter-item')).toHaveCount(2);
    await search.fill('');
    await expect(filter.getByTestId('data-view-filter-item')).toHaveCount(6);

    // Lazy: the server page changes and the request is reported.
    const lazy = page.locator('app-data-view-lazy-demo');
    await expect(lazy.getByTestId('data-view-lazy-request')).toContainText('first 0');
    await lazy.getByRole('button', { name: 'Next page' }).click();
    await expect(lazy.getByTestId('data-view-lazy-request')).toContainText('first 5');
    await expect(lazy.getByTestId('data-view-lazy-item').first()).toBeVisible();

    // Accessibility: labelled navigation landmarks for the top and bottom paginators.
    const a11y = page.locator('app-data-view-accessibility-demo');
    await expect(a11y.getByRole('navigation', { name: 'Recipes, top' })).toBeVisible();
    await expect(a11y.getByRole('navigation', { name: 'Recipes, bottom' })).toBeVisible();

    expect(errors).toEqual([]);
  });
});
