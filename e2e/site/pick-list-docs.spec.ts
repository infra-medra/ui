import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-drag-drop',
  'example-checkbox',
  'example-meta-key',
  'example-filter',
  'example-reorder',
  'example-disabled',
  'example-template',
  'example-accessibility',
];

test.describe('PickList docs page', () => {
  test('SEL-032.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/pick-list', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'PickList', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-pick-list-${slug}-demo med-pick-list`)).toBeVisible();
    }

    // Basic: select a reviewer and move it to the target list.
    const basic = page.locator('app-pick-list-basic-demo');
    await basic.getByRole('listbox', { name: 'Available reviewers' }).getByRole('option', { name: /Lena Ortiz/ }).click();
    await basic.getByRole('button', { name: 'Move selected to target' }).click();
    await expect(basic.getByRole('listbox', { name: 'Assigned reviewers' }).getByRole('option', { name: /Lena Ortiz/ })).toBeVisible();
    await expect(basic.getByRole('listbox', { name: 'Available reviewers' }).getByRole('option', { name: /Lena Ortiz/ })).toHaveCount(0);

    // Drag drop: dragging the first task onto the third reorders the list.
    const dragDrop = page.locator('app-pick-list-drag-drop-demo');
    const backlog = dragDrop.getByRole('listbox', { name: 'Backlog' });
    await expect(backlog.getByRole('option').first()).toHaveText('Write release notes');
    await backlog.getByRole('option').nth(0).dragTo(backlog.getByRole('option').nth(2));
    await expect(backlog.getByRole('option').first()).not.toHaveText('Write release notes');
    await expect(backlog.getByRole('option', { name: 'Write release notes' })).toBeVisible();

    // Checkbox: the select-all checkbox selects every reviewer of its list, clears them, and reads mixed for a partial selection.
    const checkbox = page.locator('app-pick-list-checkbox-demo');
    const checkAll = checkbox.getByRole('checkbox', { name: 'Select all — Available reviewers' });
    await expect(checkAll).toHaveAttribute('aria-checked', 'false');
    await checkAll.click();
    await expect(checkAll).toHaveAttribute('aria-checked', 'true');
    const checkboxOptions = checkbox.getByRole('listbox', { name: 'Available reviewers' }).getByRole('option');
    for (let i = 0; i < (await checkboxOptions.count()); i++) {
      await expect(checkboxOptions.nth(i)).toHaveAttribute('aria-selected', 'true');
    }
    await checkAll.click();
    await expect(checkAll).toHaveAttribute('aria-checked', 'false');
    for (let i = 0; i < (await checkboxOptions.count()); i++) {
      await expect(checkboxOptions.nth(i)).toHaveAttribute('aria-selected', 'false');
    }
    await checkboxOptions.nth(0).click();
    await expect(checkAll).toHaveAttribute('aria-checked', 'mixed');
    await checkAll.click();
    await expect(checkAll).toHaveAttribute('aria-checked', 'true');

    // Meta key: a plain click replaces the selection, a Ctrl or Cmd click adds to it, a Shift click adds a range.
    const metaKey = page.locator('app-pick-list-meta-key-demo');
    const metaOptions = metaKey.getByRole('listbox', { name: 'Backlog' }).getByRole('option');
    await metaOptions.nth(0).click();
    await metaOptions.nth(1).click();
    await expect(metaOptions.nth(0)).toHaveAttribute('aria-selected', 'false');
    await expect(metaOptions.nth(1)).toHaveAttribute('aria-selected', 'true');
    await metaOptions.nth(0).click({ modifiers: ['ControlOrMeta'] });
    await expect(metaOptions.nth(0)).toHaveAttribute('aria-selected', 'true');
    await expect(metaOptions.nth(1)).toHaveAttribute('aria-selected', 'true');
    // A Shift click adds the range from the last clicked option.
    await metaOptions.nth(1).click();
    await metaOptions.nth(3).click({ modifiers: ['Shift'] });
    await expect(metaOptions.nth(0)).toHaveAttribute('aria-selected', 'false');
    for (const i of [1, 2, 3]) {
      await expect(metaOptions.nth(i)).toHaveAttribute('aria-selected', 'true');
    }

    // Filter: the field filter narrows the list and reports no results.
    const filter = page.locator('app-pick-list-filter-demo');
    const filterBox = filter.getByRole('textbox', { name: 'Search available reviewers' });
    const filterSource = filter.getByRole('listbox', { name: 'Available reviewers' });
    await filterBox.fill('secur');
    await expect(filterSource.getByRole('option')).toHaveCount(1);
    await expect(filterSource.getByRole('option')).toContainText('Chidi Okafor');
    await filterBox.fill('zzz');
    await expect(filterSource).toContainText('No results found');
    await filterBox.fill('');
    await expect(filterSource.getByRole('option')).toHaveCount(4);

    // Reorder: moving an agenda item up reports the reorder.
    const reorder = page.locator('app-pick-list-reorder-demo');
    const agenda = reorder.getByRole('listbox', { name: 'Agenda' });
    await agenda.getByRole('option', { name: 'Demos' }).click();
    await reorder.getByRole('button', { name: 'Move up — Agenda' }).click();
    await expect(agenda.getByRole('option').nth(1)).toHaveText('Demos');
    await expect(reorder.getByTestId('pick-list-reorder-log')).toHaveText('Agenda reordered: Demos');

    // Disabled: locking the lists disables every control; unlocking restores them.
    const disabled = page.locator('app-pick-list-disabled-demo');
    const lock = disabled.getByRole('button', { name: 'Lock lists' });
    await expect(disabled.getByRole('option', { name: /Hassan Ibrahim/ })).toHaveAttribute('aria-disabled', 'true');
    await lock.click();
    await expect(lock).toHaveAttribute('aria-pressed', 'true');
    await expect(disabled.getByRole('listbox', { name: 'Available reviewers' })).toHaveAttribute('aria-disabled', 'true');
    await expect(disabled.getByRole('button', { name: 'Move all to target' })).toBeDisabled();
    await lock.click();
    await expect(disabled.getByRole('button', { name: 'Move all to target' })).toBeEnabled();

    // Template: custom header, item and empty templates.
    const template = page.locator('app-pick-list-template-demo');
    await expect(template.getByTestId('pick-list-template-source-header')).toContainText('Available reviewers');
    await expect(template.getByTestId('pick-list-template-item').first()).toBeVisible();
    await expect(template.getByTestId('pick-list-template-empty-target')).toBeVisible();
    await template.getByRole('button', { name: 'Move all to target' }).click();
    await expect(template.getByTestId('pick-list-template-empty-target')).toHaveCount(0);
    await expect(template.getByTestId('pick-list-template-empty-source')).toBeVisible();

    // Accessibility: named listboxes and filter boxes, and Ctrl+A selects every option.
    const a11y = page.locator('app-pick-list-accessibility-demo');
    const a11ySource = a11y.getByRole('listbox', { name: 'Reviewers you can assign' });
    await expect(a11ySource).toBeVisible();
    await expect(a11y.getByRole('listbox', { name: 'Reviewers on this pull request' })).toBeVisible();
    await expect(a11y.getByRole('textbox', { name: 'Search reviewers you can assign' })).toBeVisible();
    await expect(a11y.getByRole('textbox', { name: 'Search reviewers on this pull request' })).toBeVisible();
    await a11ySource.getByRole('option').first().focus();
    await page.keyboard.press('ControlOrMeta+a');
    const options = a11ySource.getByRole('option');
    const count = await options.count();
    for (let i = 0; i < count; i++) {
      await expect(options.nth(i)).toHaveAttribute('aria-selected', 'true');
    }

    expect(errors).toEqual([]);
  });
});
