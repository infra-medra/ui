import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-dynamic-columns',
  'example-template',
  'example-controlled',
  'example-paginator',
  'example-sort',
  'example-selection',
  'example-column-resize',
  'example-virtual-scroll',
  'example-cell-edit',
  'example-frozen-columns',
  'example-empty-state',
  'example-accessibility',
];

test.describe('TreeTable docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/tree-table', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'TreeTable', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(14);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(14);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    await expect(page.locator('app-tree-table-basic-demo table')).toBeVisible();
    await expect(page.locator('app-tree-table-dynamic-columns-demo th')).toHaveCount(3);
    await expect(page.locator('app-tree-table-template-demo')).toContainText('items');

    const controlledDemo = page.locator('app-tree-table-controlled-demo');
    await controlledDemo.getByRole('button', { name: 'Collapse all', exact: true }).click();
    await expect(controlledDemo.getByText('Room 101')).toBeHidden();
    await controlledDemo.getByRole('button', { name: 'Expand all', exact: true }).click();
    await expect(controlledDemo.getByText('Room 101')).toBeVisible();

    await expect(page.locator('app-tree-table-paginator-demo med-paginator')).toBeVisible();

    const sortDemo = page.locator('app-tree-table-sort-demo');
    await sortDemo.getByRole('columnheader', { name: /Location/ }).click();
    await expect(sortDemo.getByRole('columnheader', { name: /Location/ })).toHaveAttribute('aria-sort', 'ascending');

    const selDemo = page.locator('app-tree-table-selection-demo');
    const firstRow = selDemo.locator('tbody tr').first();
    await firstRow.click();
    await expect(firstRow).toHaveAttribute('aria-selected', 'true');
    await expect(selDemo).toContainText('Selected: Building A');

    await expect(page.locator('app-tree-table-column-resize-demo th .cursor-col-resize').first()).toBeVisible();
    await expect(page.locator('app-tree-table-resizable-virtual-scroll-demo cdk-virtual-scroll-viewport')).toBeVisible();

    const editDemo = page.locator('app-tree-table-edit-frozen-demo');
    await editDemo.locator('tbody tr').first().locator('td').nth(1).dblclick();
    await expect(editDemo.locator('input[type="number"]')).toBeVisible();
    await editDemo.locator('input[type="number"]').press('Escape');

    await expect(page.locator('app-tree-table-frozen-columns-demo th').first()).toHaveCSS('position', 'sticky');
    await expect(page.locator('app-tree-table-empty-state-demo')).toContainText('No locations available.');

    const a11yRow = page.locator('app-tree-table-accessibility-demo tbody tr').first();
    await a11yRow.focus();
    await a11yRow.press('ArrowDown');
    await expect(page.locator('app-tree-table-accessibility-demo tbody tr').nth(1)).toBeFocused();

    expect(errors).toEqual([]);
  });
});
