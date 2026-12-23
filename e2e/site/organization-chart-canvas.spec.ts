import { expect, test, type Locator, type Page } from '@playwright/test';

const PAGE = '/docs/components/organization-chart';

async function openPage(page: Page): Promise<string[]> {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(message.text());
    }
  });
  page.on('pageerror', (error) => errors.push(error.message));
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(PAGE);
  await expect(page.getByRole('heading', { level: 1, name: 'OrganizationChart' })).toBeVisible();
  return errors;
}

const boxes = (demo: Locator) => demo.locator('[data-org-chart-box]');
const treeitem = (demo: Locator, label: string) => demo.locator('[data-org-chart-box]', { hasText: label }).first().getByRole('treeitem');

async function insideViewport(demo: Locator, box: Locator): Promise<boolean> {
  const viewport = await demo.locator('[data-canvas-viewport]').boundingBox();
  const target = await box.boundingBox();
  if (!viewport || !target) {
    return false;
  }
  return target.x >= viewport.x - 1 && target.y >= viewport.y - 1 && target.x + target.width <= viewport.x + viewport.width + 1 && target.y + target.height <= viewport.y + viewport.height + 1;
}

test.describe('Organization chart canvas mode (ORG-C01..ORG-T01)', () => {
  test('renders the chart fitted in the canvas with no console errors', async ({ page }) => {
    const errors = await openPage(page);
    const demo = page.getByTestId('org-chart-demo-canvas');
    await demo.scrollIntoViewIfNeeded();
    await expect(boxes(demo).first()).toBeVisible();

    expect(await boxes(demo).count()).toBeGreaterThan(5);
    await expect.poll(async () => insideViewport(demo, boxes(demo).first())).toBe(true);
    for (const box of await boxes(demo).all()) {
      expect(await insideViewport(demo, box)).toBe(true);
    }
    expect(errors).toEqual([]);
  });

  test('search marks the matches and Enter brings the first one into view', async ({ page }) => {
    await openPage(page);
    const demo = page.getByTestId('org-chart-demo-canvas');
    await demo.scrollIntoViewIfNeeded();
    await demo.getByRole('searchbox', { name: 'Search' }).fill('engineer');

    await expect(demo.locator('[data-org-chart-search-status]')).toHaveText(/\d+ matches/);
    await expect(demo.locator('[role="treeitem"][data-search="match"]').first()).toBeVisible();
    await demo.getByRole('searchbox', { name: 'Search' }).press('Enter');

    const active = demo.locator('[role="treeitem"][data-search="active"]');
    await expect(active).toHaveCount(1);
    await expect.poll(async () => insideViewport(demo, active)).toBe(true);
  });

  test('clicking a box selects it and highlights the path from the root', async ({ page }) => {
    await openPage(page);
    const demo = page.getByTestId('org-chart-demo-canvas');
    await demo.scrollIntoViewIfNeeded();
    await expect(demo.locator('path[data-org-chart-edge][data-active="true"]')).toHaveCount(0);

    await treeitem(demo, 'Omar').click();

    await expect(treeitem(demo, 'Omar')).toHaveAttribute('aria-selected', 'true');
    await expect(demo.locator('path[data-org-chart-edge][data-active="true"]')).toHaveCount(2);
  });

  test('the orientation button turns the levels sideways', async ({ page }) => {
    await openPage(page);
    const demo = page.getByTestId('org-chart-demo-canvas');
    await demo.scrollIntoViewIfNeeded();
    const rootBefore = await treeitem(demo, 'Priya').boundingBox();
    const childBefore = await treeitem(demo, 'Marcus').boundingBox();
    expect(childBefore!.y).toBeGreaterThan(rootBefore!.y);

    await demo.getByRole('button', { name: 'Toggle orientation' }).click();
    await expect.poll(async () => (await treeitem(demo, 'Marcus').boundingBox())!.x).toBeGreaterThan((await treeitem(demo, 'Priya').boundingBox())!.x + 50);
  });

  test('arrow keys move focus along the layout', async ({ page }) => {
    await openPage(page);
    const demo = page.getByTestId('org-chart-demo-canvas');
    await demo.scrollIntoViewIfNeeded();
    await treeitem(demo, 'Priya').focus();
    await page.keyboard.press('ArrowDown');
    await expect(treeitem(demo, 'Marcus')).toBeFocused();

    await page.keyboard.press('ArrowRight');
    await expect(treeitem(demo, 'Grace')).toBeFocused();

    await page.keyboard.press('ArrowUp');
    await expect(treeitem(demo, 'Priya')).toBeFocused();
  });

  test('right-to-left mirrors the chart', async ({ page }) => {
    await openPage(page);
    const demo = page.getByTestId('org-chart-demo-canvas');
    await demo.scrollIntoViewIfNeeded();
    const marcusBefore = (await treeitem(demo, 'Marcus').boundingBox())!.x;
    const graceBefore = (await treeitem(demo, 'Grace').boundingBox())!.x;
    expect(marcusBefore).toBeLessThan(graceBefore);

    await page.getByTestId('org-chart-demo-canvas-direction').click();
    await expect.poll(async () => (await treeitem(demo, 'Marcus').boundingBox())!.x > (await treeitem(demo, 'Grace').boundingBox())!.x).toBe(true);
  });

  test('a chart of thousands of nodes only keeps the visible ones in the DOM and finds a far node', async ({ page }) => {
    const errors = await openPage(page);
    const demo = page.getByTestId('org-chart-demo-canvas-large');
    await demo.scrollIntoViewIfNeeded();
    await expect(boxes(demo).first()).toBeVisible();

    expect(await boxes(demo).count()).toBeLessThan(400);

    await demo.getByRole('searchbox', { name: 'Search' }).fill('Node 5.5.5.5.5');
    await demo.getByRole('searchbox', { name: 'Search' }).press('Enter');
    const active = demo.locator('[role="treeitem"][data-search="active"]');
    await expect(active).toHaveCount(1);
    await expect.poll(async () => insideViewport(demo, active)).toBe(true);
    expect(await boxes(demo).count()).toBeLessThan(400);
    expect(errors).toEqual([]);
  });
});
