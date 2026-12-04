import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-collapsible',
  'example-controlled',
  'example-content',
  'example-single-selection',
  'example-multiple-selection',
  'example-checkbox-selection',
  'example-accessibility',
];

test.describe('OrganizationChart docs page', () => {
  test('DAT-079.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/organization-chart', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'OrganizationChart', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-organization-chart-${slug}-demo med-organization-chart`)).toBeVisible();
    }

    // Basic: the whole hierarchy renders as a tree.
    const basic = page.locator('app-organization-chart-basic-demo');
    await expect(basic.getByRole('tree')).toBeVisible();
    await expect(basic.getByRole('treeitem', { name: /Priya Nandakumar/ })).toHaveAttribute('aria-level', '1');
    await expect(basic.getByRole('treeitem', { name: /Devon Park/ })).toHaveAttribute('aria-level', '4');

    // Collapsible: a branch that starts collapsed opens with its toggle, and an open branch closes and logs it.
    const collapsible = page.locator('app-organization-chart-collapsible-demo');
    await expect(collapsible.getByRole('treeitem', { name: /Escalations Engineer/ })).toHaveCount(0);
    await collapsible.getByRole('treeitem', { name: /Tier 2 Support/ }).getByRole('button', { name: 'Expand' }).click();
    await expect(collapsible.getByRole('treeitem', { name: /Escalations Engineer/ })).toBeVisible();
    await collapsible.getByRole('treeitem', { name: /Tier 1 Support/ }).getByRole('button', { name: 'Collapse' }).click();
    await expect(collapsible.getByRole('treeitem', { name: /Chat Agent/ })).toHaveCount(0);
    await expect(collapsible.getByTestId('organization-chart-collapsible-log')).toHaveText('Collapsed: Tier 1 Support');
    // The toggle also works from the keyboard: Space and Enter each toggle exactly once.
    const tier1Toggle = collapsible.getByRole('treeitem', { name: /Tier 1 Support/ }).getByRole('button');
    await tier1Toggle.focus();
    await page.keyboard.press('Space');
    await expect(collapsible.getByRole('treeitem', { name: /Chat Agent/ })).toBeVisible();
    await expect(collapsible.getByTestId('organization-chart-collapsible-log')).toHaveText('Expanded: Tier 1 Support');
    await page.keyboard.press('Enter');
    await expect(collapsible.getByRole('treeitem', { name: /Chat Agent/ })).toHaveCount(0);
    await expect(collapsible.getByTestId('organization-chart-collapsible-log')).toHaveText('Collapsed: Tier 1 Support');

    // Controlled: the collapse-all and expand-all buttons drive collapsedKeys.
    const controlled = page.locator('app-organization-chart-controlled-demo');
    const controlledItems = controlled.getByRole('treeitem');
    const fullCount = await controlledItems.count();
    expect(fullCount).toBeGreaterThan(3);
    await controlled.getByRole('button', { name: 'Collapse all' }).click();
    await expect(controlledItems).toHaveCount(1);
    await expect(controlled.getByTestId('organization-chart-controlled-keys')).toContainText('true');
    await controlled.getByRole('button', { name: 'Expand all' }).click();
    await expect(controlledItems).toHaveCount(fullCount);

    // Content: node and toggle templates render custom content, and the treeitem is named by it.
    const content = page.locator('app-organization-chart-content-demo');
    await expect(content.getByTestId('organization-chart-content-node')).toHaveCount(5);
    const amara = content.getByRole('treeitem', { name: /Amara Osei.*Head of Design/ });
    await expect(amara).toHaveAttribute('aria-level', '1');
    await expect(amara.getByTestId('organization-chart-content-toggler')).toHaveText('−');
    await expect(content.getByRole('treeitem', { name: /Kenji Mori/ })).toBeVisible();
    await amara.getByRole('button', { name: 'Collapse' }).click();
    await expect(amara.getByTestId('organization-chart-content-toggler')).toHaveText('+');
    await expect(content.getByRole('treeitem', { name: /Kenji Mori/ })).toHaveCount(0);
    await expect(content.getByTestId('organization-chart-content-node')).toHaveCount(1);

    // Single selection: one node at a time, reported by nodeSelect.
    const single = page.locator('app-organization-chart-single-selection-demo');
    await single.getByRole('treeitem', { name: /Grace Kim/ }).click();
    await expect(single.getByRole('treeitem', { name: /Grace Kim/ })).toHaveAttribute('aria-selected', 'true');
    await single.getByRole('treeitem', { name: /Marcus Webb/ }).click();
    await expect(single.getByRole('treeitem', { name: /Grace Kim/ })).toHaveAttribute('aria-selected', 'false');
    await expect(single.getByTestId('organization-chart-single-log')).toHaveText('Selected: Marcus Webb — VP Engineering');

    // Multiple selection: nodes toggle in and out, reported by nodeSelect and nodeUnselect.
    const multiple = page.locator('app-organization-chart-multiple-selection-demo');
    await expect(multiple.getByRole('tree')).toHaveAttribute('aria-multiselectable', 'true');
    await multiple.getByRole('treeitem', { name: /Grace Kim/ }).click();
    await multiple.getByRole('treeitem', { name: /Marcus Webb/ }).click();
    await expect(multiple.getByRole('treeitem', { name: /Grace Kim/ })).toHaveAttribute('aria-selected', 'true');
    await expect(multiple.getByRole('treeitem', { name: /Marcus Webb/ })).toHaveAttribute('aria-selected', 'true');
    await multiple.getByRole('treeitem', { name: /Grace Kim/ }).click();
    await expect(multiple.getByRole('treeitem', { name: /Grace Kim/ })).toHaveAttribute('aria-selected', 'false');
    await expect(multiple.getByTestId('organization-chart-multiple-log')).toHaveText('Unselected: Grace Kim — VP Sales');

    // Checkbox selection: checking a lead cascades down to the team.
    const checkbox = page.locator('app-organization-chart-checkbox-selection-demo');
    await checkbox.getByRole('treeitem', { name: /Sofia Reyes/ }).click();
    await expect(checkbox.getByRole('treeitem', { name: /Devon Park/ })).toHaveAttribute('aria-checked', 'true');
    await expect(checkbox.getByRole('treeitem', { name: /Aisha Toure/ })).toHaveAttribute('aria-checked', 'true');
    await expect(checkbox.getByRole('treeitem', { name: /Marcus Webb/ })).toHaveAttribute('aria-checked', 'mixed');
    await expect(checkbox.getByTestId('organization-chart-checkbox-log')).toContainText('Sofia Reyes');

    // Accessibility: arrow keys follow the chart and Enter selects.
    const a11y = page.locator('app-organization-chart-accessibility-demo');
    const rootItem = a11y.getByRole('treeitem', { name: /Head of Product/ });
    await rootItem.focus();
    await page.keyboard.press('ArrowDown');
    await expect(a11y.getByRole('treeitem', { name: /Design Lead/ })).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(a11y.getByRole('treeitem', { name: /Research Lead/ })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(a11y.getByRole('treeitem', { name: /Research Lead/ })).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press('ArrowUp');
    await expect(rootItem).toBeFocused();

    expect(errors).toEqual([]);
  });
});
