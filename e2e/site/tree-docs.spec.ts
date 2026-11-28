import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-controlled',
  'example-single',
  'example-multiple',
  'example-checkbox',
  'example-template',
  'example-toggle-indicator',
  'example-filter',
  'example-virtual-scroll',
  'example-lazy',
  'example-loading',
  'example-empty',
  'example-dragdrop',
  'example-events',
  'example-context-menu',
  'example-accessibility',
];

test.describe('Tree docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/tree', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Tree', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(17);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(17);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    const basicTree = page.locator('app-tree-basic-demo [role="tree"]');
    await expect(basicTree).toBeVisible();

    const controlledDemo = page.locator('app-tree-controlled-demo');
    await controlledDemo.getByRole('button', { name: 'Collapse all', exact: true }).click();
    await expect(controlledDemo.getByRole('treeitem', { name: 'Figma' })).toBeHidden();
    await controlledDemo.getByRole('button', { name: 'Expand all', exact: true }).click();
    await expect(controlledDemo.getByRole('treeitem', { name: 'Figma' })).toBeVisible();

    const singleDemo = page.locator('app-tree-single-demo');
    await singleDemo.getByRole('treeitem', { name: 'Figma' }).click();
    await expect(singleDemo.getByRole('treeitem', { name: 'Figma' })).toHaveAttribute('aria-selected', 'true');

    const multipleDemo = page.locator('app-tree-multiple-demo');
    await multipleDemo.getByRole('treeitem', { name: 'Figma' }).click();
    await multipleDemo.getByRole('treeitem', { name: 'Sketch' }).click();
    await expect(multipleDemo.getByRole('treeitem', { name: 'Figma' })).toHaveAttribute('aria-selected', 'true');
    await expect(multipleDemo.getByRole('treeitem', { name: 'Sketch' })).toHaveAttribute('aria-selected', 'true');

    const checkboxDemo = page.locator('app-tree-checkbox-demo');
    await checkboxDemo.getByRole('treeitem', { name: 'Figma' }).click();
    await expect(checkboxDemo.getByRole('treeitem', { name: 'Figma' })).toHaveAttribute('aria-checked', 'true');

    await expect(page.locator('app-tree-node-template-demo')).toContainText('app.component.ts');

    const filterDemo = page.locator('app-tree-filter-demo');
    await filterDemo.getByPlaceholder('Search nodes').fill('Sketch');
    await expect(filterDemo.getByRole('treeitem', { name: 'Sketch' })).toBeVisible();
    await expect(filterDemo.getByRole('treeitem', { name: 'Figma' })).toBeHidden();

    await expect(page.locator('app-tree-filter-virtual-scroll-demo cdk-virtual-scroll-viewport')).toBeVisible();

    const lazyDemo = page.locator('app-tree-lazy-demo');
    await lazyDemo.locator('button[aria-label="Expand"]').first().click();
    await expect(lazyDemo.getByRole('treeitem', { name: 'Remote Child 1' })).toBeVisible();

    const dragDemo = page.locator('app-tree-dragdrop-demo');
    await expect(dragDemo.locator('[draggable="true"]').first()).toBeVisible();
    await dragDemo.getByRole('treeitem', { name: 'Figma' }).dispatchEvent('dragstart');
    await dragDemo.getByRole('treeitem', { name: 'Sketch' }).dispatchEvent('dragover');
    await dragDemo.getByRole('treeitem', { name: 'Sketch' }).dispatchEvent('drop');
    await expect(dragDemo).toContainText('Dropped Figma onto Sketch');

    const eventsDemo = page.locator('app-tree-events-demo');
    await eventsDemo.getByRole('treeitem', { name: 'Figma' }).click();
    await expect(eventsDemo).toContainText('Last selected: Figma');

    const a11yItems = page.locator('app-tree-accessibility-demo [role="treeitem"]');
    await a11yItems.first().focus();
    await a11yItems.first().press('ArrowDown');
    await expect(a11yItems.nth(1)).toBeFocused();

    const toggleDemo = page.locator('app-tree-toggle-indicator-demo');
    await expect(toggleDemo.locator('[data-testid="toggle-indicator"]').first()).toBeVisible();
    await expect(toggleDemo.locator('[data-testid="virtual-toggle-indicator"]').first()).toBeVisible();
    await expect(toggleDemo.locator('med-icon[name="chevron-down"]')).toHaveCount(0);
    await toggleDemo.locator('button[aria-label="Collapse"]').first().click();
    await expect(toggleDemo.locator('med-tree').first().getByRole('treeitem', { name: 'Figma' })).toBeHidden();

    const loadingDemo = page.locator('app-tree-loading-demo');
    await expect(loadingDemo.locator('[data-slot="loading-mask"]')).toBeVisible();
    await expect(loadingDemo.locator('[data-slot="loading-mask"]')).toHaveAttribute('role', 'status');
    await expect(loadingDemo.locator('[role="tree"]')).toHaveAttribute('aria-busy', 'true');
    await expect(loadingDemo.locator('[role="tree"]')).toHaveAttribute('inert', 'true');

    await expect(page.locator('app-tree-empty-demo')).toContainText('No tree items found.');

    const ctxDemo = page.locator('app-tree-context-menu-demo');
    await ctxDemo.getByRole('treeitem', { name: 'Figma' }).click({ button: 'right' });
    await expect(ctxDemo).toContainText('Context menu: Figma');

    expect(errors).toEqual([]);
  });
});
