import { expect, test, type Page } from '@playwright/test';

const AUTOCOMPLETE_URL = '/docs/components/autocomplete';
/** The examples the AutoComplete page lists in "On this page", in page order, with their anchor ids. */
const EXAMPLES: readonly { label: string; id: string }[] = [
  { label: 'Basic', id: 'example-basic' },
  { label: 'Multiple', id: 'example-multiple' },
  { label: 'Grouped with dropdown', id: 'example-grouped-dropdown' },
  { label: 'Force selection', id: 'example-force-selection' },
  { label: 'Complete on focus', id: 'example-complete-on-focus' },
  { label: 'Events', id: 'example-events' },
  { label: 'Auto highlight', id: 'example-auto-highlight' },
  { label: 'Unique', id: 'example-unique' },
  { label: 'Read-only', id: 'example-readonly' },
  { label: 'Item template', id: 'example-item-template' },
  { label: 'Group template', id: 'example-group-template' },
  { label: 'Empty template', id: 'example-empty-template' },
  { label: 'Loader template', id: 'example-loader-template' },
  { label: 'States', id: 'example-states' },
  { label: 'Sizes', id: 'example-sizes' },
  { label: 'Scroll height', id: 'example-scroll-height' },
  { label: 'Virtual scroll', id: 'example-virtual-scroll' },
];

async function openPage(page: Page, url: string) {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(url);
  const toc = page.getByRole('navigation', { name: 'On this page' });
  await expect(toc).toBeVisible();
  return toc;
}

test.describe('Component page — "On this page" index', () => {
  // SITE-021.S1
  test('SITE-021.S1: clicking an index item scrolls to its section without leaving the page', async ({ page }) => {
    const toc = await openPage(page, AUTOCOMPLETE_URL);

    await toc.getByRole('link', { name: 'API reference' }).click();

    await expect(page).toHaveURL(new RegExp(`${AUTOCOMPLETE_URL}#api-reference$`));
    await expect(page.getByRole('heading', { level: 2, name: 'API reference' })).toBeInViewport({ timeout: 5_000 });
  });

  // SITE-021.S2
  test('SITE-021.S2: lists every example nested under Examples and each item leads to its example', async ({ page }) => {
    const toc = await openPage(page, AUTOCOMPLETE_URL);

    const parent = await toc.getByRole('link', { name: 'Examples', exact: true }).boundingBox();
    expect(parent, 'the Examples item is missing').not.toBeNull();
    for (const example of EXAMPLES) {
      const link = toc.getByRole('link', { name: example.label, exact: true });
      await expect(link, `"${example.label}" is missing from the index`).toHaveCount(1);
      const box = await link.boundingBox();
      expect(box!.x > parent!.x, `"${example.label}" is not indented below Examples`).toBe(true);
    }

    await toc.getByRole('link', { name: 'Events', exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${AUTOCOMPLETE_URL}#example-events$`));
    await expect(page.locator('#example-events')).toBeInViewport({ timeout: 5_000 });
  });

  // SITE-021.S3
  test('SITE-021.S3: marks the example being read as current', async ({ page }) => {
    const toc = await openPage(page, AUTOCOMPLETE_URL);

    await page.locator('#example-readonly').scrollIntoViewIfNeeded();

    await expect(toc.getByRole('link', { name: 'Read-only', exact: true })).toHaveAttribute('aria-current', 'true');
    await expect(toc.getByRole('link', { name: 'Basic', exact: true })).not.toHaveAttribute('aria-current', 'true');
  });

  test('right TOC scrolls internally within viewport on long pages and provides Back to top', async ({ page }) => {
    const toc = await openPage(page, '/docs/components/data-table');
    const tocBox = await toc.boundingBox();
    expect(tocBox).not.toBeNull();
    expect(tocBox!.y + tocBox!.height <= 900, `TOC bottom (${Math.round(tocBox!.y + tocBox!.height)}px) exceeds 900px viewport`).toBe(true);

    const list = toc.locator('ul').first();
    const metrics = await list.evaluate((el) => ({ scrollHeight: el.scrollHeight, clientHeight: el.clientHeight }));
    expect(metrics.scrollHeight > metrics.clientHeight, 'TOC list has internal scroll on DataTable').toBe(true);

    await list.evaluate((el) => el.scrollTo(0, el.scrollHeight));
    expect(await list.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);

    await page.evaluate(() => window.scrollTo(0, 600));
    await toc.getByRole('button', { name: /back to top/i }).click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  });

  test('component doc header renders breadcrumb and section quick-jump tabs', async ({ page }) => {
    await openPage(page, '/docs/components/data-table');

    const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' });
    await expect(breadcrumb).toBeVisible();
    await expect(breadcrumb).toContainText('Components');
    await expect(breadcrumb).toContainText('DataTable');

    const tabs = page.getByRole('navigation', { name: 'Section navigation' });
    await expect(tabs).toBeVisible();
    for (const label of ['Examples', 'API reference', 'Accessibility', 'Theming']) {
      await expect(tabs.getByRole('link', { name: label, exact: true })).toBeVisible();
    }
  });

  test('quick-jump tabs scroll each section below the sticky header and mark the clicked tab current', async ({ page }) => {
    await openPage(page, '/docs/components/button');

    const header = page.locator('header').first();
    const tabs = page.getByRole('navigation', { name: 'Section navigation' });
    const headerBottom = async () => {
      const box = await header.boundingBox();
      return box!.y + box!.height;
    };

    await tabs.getByRole('link', { name: 'API reference', exact: true }).click();
    await expect(page).toHaveURL(/\/docs\/components\/button#api-reference$/);
    await expect(tabs.getByRole('link', { name: 'API reference', exact: true })).toHaveAttribute('aria-current', 'true');
    await expect
      .poll(
        async () => {
          const top = await page.locator('#api-reference').evaluate((el) => el.getBoundingClientRect().top);
          return top >= (await headerBottom()) && top < 160;
        },
        { timeout: 5_000 },
      )
      .toBe(true);

    await tabs.getByRole('link', { name: 'Accessibility', exact: true }).click();
    await expect(page).toHaveURL(/\/docs\/components\/button#accessibility$/);
    await expect(tabs.getByRole('link', { name: 'Accessibility', exact: true })).toHaveAttribute('aria-current', 'true');
    await expect
      .poll(
        async () => {
          const top = await page.locator('#accessibility').evaluate((el) => el.getBoundingClientRect().top);
          return top >= (await headerBottom()) && top < 900;
        },
        { timeout: 5_000 },
      )
      .toBe(true);
    await page.waitForTimeout(250);
    await expect(tabs.getByRole('link', { name: 'Accessibility', exact: true })).toHaveAttribute('aria-current', 'true');

    await tabs.getByRole('link', { name: 'Theming', exact: true }).click();
    await expect(page).toHaveURL(/\/docs\/components\/button#theming$/);
    await expect(tabs.getByRole('link', { name: 'Theming', exact: true })).toHaveAttribute('aria-current', 'true');
    await expect
      .poll(
        async () => {
          const top = await page.locator('#theming').evaluate((el) => el.getBoundingClientRect().top);
          return top >= (await headerBottom()) && top < 900;
        },
        { timeout: 5_000 },
      )
      .toBe(true);
    await page.waitForTimeout(250);
    await expect(tabs.getByRole('link', { name: 'Theming', exact: true })).toHaveAttribute('aria-current', 'true');
  });

  test('TOC example links clear the sticky header and scrolling to bottom activates Theming', async ({ page }) => {
    const toc = await openPage(page, '/docs/components/avatar');
    const header = page.locator('header').first();
    const headerBox = await header.boundingBox();
    const minTop = headerBox!.y + headerBox!.height;

    await toc.getByRole('link', { name: 'Badge', exact: true }).click();
    await expect(page).toHaveURL(/\/docs\/components\/avatar#example-badge$/);
    await expect(toc.getByRole('link', { name: 'Badge', exact: true })).toHaveAttribute('aria-current', 'true');
    await expect
      .poll(async () => page.locator('#example-badge').evaluate((el) => el.getBoundingClientRect().top), {
        timeout: 5_000,
      })
      .toBeGreaterThanOrEqual(minTop);
    await page.waitForTimeout(250);
    await expect(toc.getByRole('link', { name: 'Badge', exact: true })).toHaveAttribute('aria-current', 'true');

    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const tabs = page.getByRole('navigation', { name: 'Section navigation' });
    await expect(tabs.getByRole('link', { name: 'Theming', exact: true })).toHaveAttribute('aria-current', 'true');
    await expect(toc.getByRole('link', { name: 'Theming', exact: true })).toHaveAttribute('aria-current', 'true');
  });
});
