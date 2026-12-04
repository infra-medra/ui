import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-drag-drop',
  'example-checkbox',
  'example-meta-key',
  'example-filter',
  'example-disabled',
  'example-template',
  'example-accessibility',
];

test.describe('OrderList docs page', () => {
  test('SEL-041.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/order-list', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'OrderList', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-order-list-${slug}-demo med-order-list`)).toBeVisible();
    }

    // Basic: select a step and move it up.
    const basic = page.locator('app-order-list-basic-demo');
    const steps = basic.getByRole('listbox', { name: 'Deployment steps' });
    await expect(steps.getByRole('option').nth(2)).toContainText('Warm CDN cache');
    await steps.getByRole('option', { name: /Warm CDN cache/ }).click();
    await basic.getByRole('button', { name: 'Move up' }).click();
    await expect(steps.getByRole('option').nth(1)).toContainText('Warm CDN cache');

    // Drag drop: dragging the first task onto the third reorders the list and logs the move.
    const dragDrop = page.locator('app-order-list-drag-drop-demo');
    const checklist = dragDrop.getByRole('listbox', { name: 'Release checklist' });
    await expect(checklist.getByRole('option').first()).toHaveText('Freeze the release branch');
    await checklist.getByRole('option').nth(0).dragTo(checklist.getByRole('option').nth(2));
    await expect(checklist.getByRole('option').nth(2)).toHaveText('Freeze the release branch');
    await expect(dragDrop.getByTestId('order-list-drag-drop-log')).toHaveText('Moved: Freeze the release branch');

    // Checkbox: the select-all checkbox selects every task, clears them, and reads mixed for a partial selection.
    const checkbox = page.locator('app-order-list-checkbox-demo');
    const checkAll = checkbox.getByRole('checkbox', { name: 'Select all — Sprint backlog' });
    const backlogOptions = checkbox.getByRole('listbox', { name: 'Sprint backlog' }).getByRole('option');
    const backlogCount = await backlogOptions.count();
    expect(backlogCount).toBeGreaterThan(1);
    await expect(checkAll).toHaveAttribute('aria-checked', 'false');
    await checkAll.click();
    await expect(checkAll).toHaveAttribute('aria-checked', 'true');
    for (let i = 0; i < backlogCount; i++) {
      await expect(backlogOptions.nth(i)).toHaveAttribute('aria-selected', 'true');
    }
    await checkAll.click();
    await expect(checkAll).toHaveAttribute('aria-checked', 'false');
    for (let i = 0; i < backlogCount; i++) {
      await expect(backlogOptions.nth(i)).toHaveAttribute('aria-selected', 'false');
    }
    await backlogOptions.nth(0).click();
    await expect(checkAll).toHaveAttribute('aria-checked', 'mixed');
    await checkAll.click();
    await expect(checkAll).toHaveAttribute('aria-checked', 'true');

    // Meta key: a plain click replaces the selection, a Ctrl or Cmd click adds to it, a Shift click adds a range.
    const metaKey = page.locator('app-order-list-meta-key-demo');
    const tracks = metaKey.getByRole('listbox', { name: 'Playlist' }).getByRole('option');
    await tracks.nth(0).click();
    await tracks.nth(1).click();
    await expect(tracks.nth(0)).toHaveAttribute('aria-selected', 'false');
    await expect(tracks.nth(1)).toHaveAttribute('aria-selected', 'true');
    await tracks.nth(0).click({ modifiers: ['ControlOrMeta'] });
    await expect(tracks.nth(0)).toHaveAttribute('aria-selected', 'true');
    await expect(tracks.nth(1)).toHaveAttribute('aria-selected', 'true');
    await tracks.nth(1).click();
    await tracks.nth(3).click({ modifiers: ['Shift'] });
    await expect(tracks.nth(0)).toHaveAttribute('aria-selected', 'false');
    for (const i of [1, 2, 3]) {
      await expect(tracks.nth(i)).toHaveAttribute('aria-selected', 'true');
    }

    // Filter: the field filter narrows the list, reports no results, and the reset button restores it.
    const filter = page.locator('app-order-list-filter-demo');
    const filterBox = filter.getByRole('searchbox', { name: 'Search by city or country' });
    const stops = filter.getByRole('listbox', { name: 'Tour stops' });
    await filterBox.fill('spain');
    await expect(stops.getByRole('option')).toHaveCount(2);
    await expect(stops.getByRole('option').first()).toContainText('Madrid');
    await filterBox.fill('zzz');
    await expect(stops).toContainText('No results found');
    await filter.getByRole('button', { name: 'Clear search' }).click();
    await expect(filterBox).toHaveValue('');
    await expect(stops.getByRole('option')).toHaveCount(5);

    // Disabled: a pinned item is disabled; locking the list disables every control; unlocking restores them.
    const disabled = page.locator('app-order-list-disabled-demo');
    const agenda = disabled.getByRole('listbox', { name: 'Meeting agenda' });
    const lock = disabled.getByRole('button', { name: 'Lock list' });
    await expect(agenda.getByRole('option', { name: /Opening remarks/ })).toHaveAttribute('aria-disabled', 'true');
    // Playwright refuses to click an aria-disabled element; force the click to prove the list ignores it.
    await agenda.getByRole('option', { name: /Opening remarks/ }).click({ force: true });
    await expect(agenda.getByRole('option', { name: /Opening remarks/ })).toHaveAttribute('aria-selected', 'false');
    await agenda.getByRole('option', { name: /Demos/ }).click();
    await expect(disabled.getByRole('button', { name: 'Move up' })).toBeEnabled();
    await lock.click();
    await expect(lock).toHaveAttribute('aria-pressed', 'true');
    await expect(agenda).toHaveAttribute('aria-disabled', 'true');
    await expect(disabled.getByRole('button', { name: 'Move up' })).toBeDisabled();
    await lock.click();
    await expect(lock).toHaveAttribute('aria-pressed', 'false');
    await expect(disabled.getByRole('button', { name: 'Move up' })).toBeEnabled();

    // Template: custom header, item rows with their position, and an empty template once the list is cleared.
    const template = page.locator('app-order-list-template-demo');
    await expect(template.getByTestId('order-list-template-header')).toContainText('Onboarding plan');
    await expect(template.getByTestId('order-list-template-item').first()).toContainText('1.');
    await expect(template.getByTestId('order-list-template-item').nth(1)).toContainText('2.');
    await expect(template.getByTestId('order-list-template-empty')).toHaveCount(0);
    await template.getByRole('button', { name: 'Clear plan' }).click();
    await expect(template.getByTestId('order-list-template-item')).toHaveCount(0);
    await expect(template.getByTestId('order-list-template-empty')).toBeVisible();

    // Accessibility: the list is labelled by its visible title, the filter box has its own name, Ctrl+A selects every option and Ctrl+Shift+End selects a range.
    const a11y = page.locator('app-order-list-accessibility-demo');
    const queue = a11y.getByRole('listbox', { name: 'Review queue' });
    await expect(queue).toBeVisible();
    await expect(a11y.getByRole('searchbox', { name: 'Search the review queue' })).toBeVisible();
    await queue.getByRole('option').first().focus();
    await page.keyboard.press('ControlOrMeta+a');
    const options = queue.getByRole('option');
    const count = await options.count();
    expect(count).toBeGreaterThan(1);
    for (let i = 0; i < count; i++) {
      await expect(options.nth(i)).toHaveAttribute('aria-selected', 'true');
    }
    // Ctrl+A again clears the selection; Ctrl+Shift+End selects from the focused option to the last.
    await page.keyboard.press('ControlOrMeta+a');
    for (let i = 0; i < count; i++) {
      await expect(options.nth(i)).toHaveAttribute('aria-selected', 'false');
    }
    await options.nth(1).focus();
    await page.keyboard.press('ControlOrMeta+Shift+End');
    await expect(options.nth(0)).toHaveAttribute('aria-selected', 'false');
    for (let i = 1; i < count; i++) {
      await expect(options.nth(i)).toHaveAttribute('aria-selected', 'true');
    }
    await expect(options.nth(count - 1)).toBeFocused();

    expect(errors).toEqual([]);
  });
});
