import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-filter-clear',
  'example-loading',
  'example-sizes',
  'example-filled',
  'example-fluid',
  'example-disabled',
  'example-invalid',
  'example-multiple',
  'example-checkbox',
  'example-template',
  'example-virtual-scroll',
  'example-lazy',
  'example-float-label',
  'example-ifta-label',
  'example-template-driven',
  'example-reactive-forms',
  'example-signal-forms',
  'example-accessibility',
];

test.describe('TreeSelect docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/tree-select', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'TreeSelect', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(20);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(20);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    const basicTrigger = page.locator('app-tree-select-basic-demo [role="combobox"]');
    await basicTrigger.click();
    await expect(basicTrigger).toHaveAttribute('aria-expanded', 'true');
    await page.getByRole('treeitem', { name: /Warehouse A/ }).click();
    await expect(basicTrigger).toContainText('Warehouse A');

    const filterDemo = page.locator('app-tree-select-filterable-demo');
    const filterTrigger = filterDemo.locator('[role="combobox"]');
    await filterTrigger.click();
    await page.getByPlaceholder('Search').fill('Bin 12');
    await page.getByRole('treeitem', { name: /Bin 12/ }).click();
    await expect(filterTrigger).toContainText('Bin 12');
    await filterDemo.getByRole('button', { name: 'Clear', exact: true }).click();
    await expect(filterTrigger).toContainText('Choose a storage bin');

    const loadingDemo = page.locator('app-tree-select-loading-demo');
    const loadingTrigger = loadingDemo.locator('[role="combobox"]');
    await loadingDemo.getByRole('button', { name: 'Fetch bins', exact: true }).click();
    await loadingTrigger.click();
    await expect(loadingTrigger).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByText('Loading...', { exact: true })).toBeVisible();
    await loadingTrigger.press('Escape');
    await expect(loadingTrigger).toHaveAttribute('aria-expanded', 'false');

    const sizeTriggers = page.locator('app-tree-select-sizes-demo [role="combobox"]');
    await expect(sizeTriggers).toHaveCount(3);
    const smBox = await sizeTriggers.nth(0).boundingBox();
    const mdBox = await sizeTriggers.nth(1).boundingBox();
    const lgBox = await sizeTriggers.nth(2).boundingBox();
    expect(smBox && mdBox && lgBox && smBox.height < mdBox.height && mdBox.height < lgBox.height).toBeTruthy();

    await expect(page.locator('app-tree-select-disabled-demo [role="combobox"]')).toHaveAttribute('aria-disabled', 'true');
    await expect(page.locator('app-tree-select-invalid-demo [role="combobox"]')).toHaveAttribute('aria-invalid', 'true');

    await expect(page.locator('app-tree-select-float-label-demo')).toContainText('Location');
    await expect(page.locator('app-tree-select-ifta-label-demo')).toContainText('Location');

    const tdForm = page.locator('app-tree-select-template-driven-demo');
    const tdTrigger = tdForm.locator('[role="combobox"]');
    await tdForm.getByRole('button', { name: 'Submit', exact: true }).click();
    await expect(tdForm.getByText('Please select a location.')).toBeVisible();
    await expect(tdTrigger).toHaveAttribute('aria-invalid', 'true');
    await tdTrigger.click();
    await page.getByRole('treeitem', { name: /Warehouse A/ }).click();
    await expect(tdForm.getByText('Please select a location.')).toBeHidden();
    await expect(tdTrigger).not.toHaveAttribute('aria-invalid', 'true');

    const rfForm = page.locator('app-tree-select-reactive-forms-demo');
    const rfTrigger = rfForm.locator('[role="combobox"]');
    await rfForm.getByRole('button', { name: 'Submit', exact: true }).click();
    await expect(rfForm.getByText('Location is required.')).toBeVisible();
    await expect(rfTrigger).toHaveAttribute('aria-invalid', 'true');
    await rfTrigger.click();
    await page.getByRole('treeitem', { name: /Warehouse A/ }).click();
    await expect(rfForm.getByText('Location is required.')).toBeHidden();
    await expect(rfTrigger).not.toHaveAttribute('aria-invalid', 'true');

    const sfForm = page.locator('app-tree-select-signal-forms-demo');
    const sfTrigger = sfForm.locator('[role="combobox"]');
    await sfForm.getByRole('button', { name: 'Submit', exact: true }).click();
    await expect(sfForm.getByText('Location is required.')).toBeVisible();
    await expect(sfTrigger).toHaveAttribute('aria-invalid', 'true');
    await sfTrigger.click();
    await page.getByRole('treeitem', { name: /Warehouse A/ }).click();
    await expect(sfForm.getByText('Location is required.')).toBeHidden();
    await expect(sfTrigger).not.toHaveAttribute('aria-invalid', 'true');

    const a11yTrigger = page.locator('app-tree-select-accessibility-demo [role="combobox"]');
    await expect(a11yTrigger).toHaveAttribute('aria-haspopup', 'tree');
    await expect(a11yTrigger).toHaveAttribute('aria-expanded', 'false');
    await a11yTrigger.focus();
    await a11yTrigger.press('ArrowDown');
    await expect(a11yTrigger).toHaveAttribute('aria-expanded', 'true');
    await a11yTrigger.press('Escape');
    await expect(a11yTrigger).toHaveAttribute('aria-expanded', 'false');

    await expect(page.locator('app-tree-select-filled-demo [role="combobox"]')).toHaveClass(/bg-surface-100/);
    await expect(page.locator('app-tree-select-fluid-demo med-tree-select')).toHaveClass(/med-tree-select-fluid/);

    const multipleTrigger = page.locator('app-tree-select-multiple-demo [role="combobox"]');
    await multipleTrigger.click();
    await page.getByRole('treeitem', { name: /Bin 12/ }).click();
    await page.getByRole('treeitem', { name: /Bin 13/ }).click();
    await expect(multipleTrigger).toContainText('Bin 12');
    await expect(multipleTrigger).toContainText('Bin 13');
    await multipleTrigger.press('Escape');

    const checkboxTrigger = page.locator('app-tree-select-checkbox-demo [role="combobox"]');
    await checkboxTrigger.click();
    await page.getByRole('treeitem', { name: /Bin 12/ }).click();
    await expect(checkboxTrigger.locator('[data-slot="chip"]')).toHaveCount(1);
    await checkboxTrigger.press('Escape');

    const templateTrigger = page.locator('app-tree-select-template-demo [role="combobox"]');
    await templateTrigger.click();
    await expect(page.getByText('Select a storage bin', { exact: true })).toBeVisible();
    await page.getByRole('treeitem', { name: /Bin 12/ }).click();
    await expect(templateTrigger).toContainText('Selected: Bin 12');

    const virtualTrigger = page.locator('app-tree-select-virtual-scroll-demo [role="combobox"]');
    await virtualTrigger.click();
    await expect(page.locator('cdk-virtual-scroll-viewport')).toBeVisible();
    await virtualTrigger.press('Escape');

    const lazyTrigger = page.locator('app-tree-select-lazy-demo [role="combobox"]');
    await lazyTrigger.click();
    await page.locator('med-tree-node button[aria-label="Expand"]').first().click();
    await expect(page.getByRole('treeitem', { name: /Lazy Bin 1/ })).toBeVisible();
    await lazyTrigger.press('Escape');

    expect(errors).toEqual([]);
  });
});
