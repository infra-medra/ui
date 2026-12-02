import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-submenu',
  'example-global',
  'example-command',
  'example-template',
  'example-router',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('ContextMenu docs page', () => {
  // @scenario NAV-035.S1
  test('NAV-035.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/context-menu', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'ContextMenu', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-context-menu-${slug}-demo`)).toHaveCount(1);
    }

    const menu = page.locator('.cdk-overlay-container [role="menu"]');

    // Basic: opens at the pointer and runs the chosen item.
    const basic = page.locator('app-context-menu-basic-demo');
    const basicTarget = basic.getByTestId('context-target');
    await basicTarget.scrollIntoViewIfNeeded();
    const box = (await basicTarget.boundingBox())!;
    const point = { x: box.x + 40, y: box.y + 20 };
    await page.mouse.click(point.x, point.y, { button: 'right' });
    await expect(menu).toHaveCount(1);
    const menuBox = (await menu.first().boundingBox())!;
    expect(Math.abs(menuBox.x - point.x)).toBeLessThan(24);
    expect(Math.abs(menuBox.y - point.y)).toBeLessThan(24);
    await menu.getByRole('menuitem', { name: 'Rename' }).click();
    await expect(menu).toHaveCount(0);
    await expect(basic.getByTestId('context-status')).toHaveText('Rename');

    // Submenu: a nested level opens from its parent item.
    const submenu = page.locator('app-context-menu-submenu-demo');
    await submenu.getByTestId('context-target').click({ button: 'right' });
    await expect(menu).toHaveCount(1);
    await menu.first().getByRole('menuitem', { name: 'Share' }).hover();
    await expect(menu).toHaveCount(2);
    await expect(menu.nth(1).getByRole('menuitem', { name: 'Copy link' })).toBeVisible();
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
    await expect(menu).toHaveCount(0);

    // Global: off by default; once switched on, a right-click anywhere opens it.
    const global = page.locator('app-context-menu-global-demo');
    await page.getByRole('heading', { name: 'ContextMenu', level: 1 }).click({ button: 'right' });
    await expect(menu).toHaveCount(0);
    await global.getByRole('button', { name: 'Enable page-wide menu' }).click();
    await page.getByRole('heading', { name: 'ContextMenu', level: 1 }).click({ button: 'right' });
    await expect(menu).toHaveCount(1);
    await expect(menu.getByRole('menuitem', { name: 'Copy page link' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toHaveCount(0);
    await global.getByRole('button', { name: 'Disable page-wide menu' }).click();

    // Command: the right-clicked row is highlighted until the menu closes.
    const command = page.locator('app-context-menu-command-demo');
    const row = command.getByTestId('user-row').filter({ hasText: 'Ana Souza' });
    await row.click({ button: 'right' });
    await expect(menu).toHaveCount(1);
    await expect(row).toHaveAttribute('data-highlighted', 'true');
    await page.keyboard.press('Escape');
    await expect(menu).toHaveCount(0);
    await expect(row).not.toHaveAttribute('data-highlighted', 'true');
    await row.click({ button: 'right' });
    await menu.getByRole('menuitem', { name: 'Make admin' }).click();
    await expect(row).toContainText('Admin');

    // Template: custom item content with a shortcut and a badge.
    const template = page.locator('app-context-menu-template-demo');
    await template.getByTestId('context-target').click({ button: 'right' });
    await expect(menu).toHaveCount(1);
    await expect(menu.getByTestId('item-shortcut').first()).toHaveText('Ctrl+N');
    await expect(menu.getByTestId('item-badge')).toHaveText('3');
    await page.keyboard.press('Escape');

    // Accessibility: Shift+F10 opens a named menu; Escape returns focus.
    const accessibility = page.locator('app-context-menu-accessibility-demo');
    const focusTarget = accessibility.getByTestId('context-target');
    await focusTarget.focus();
    await page.keyboard.press('Shift+F10');
    await expect(page.getByRole('menu', { name: 'Document actions' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toHaveCount(0);
    await expect(focusTarget).toBeFocused();

    // Router: a routerLink item navigates to another docs page.
    const router = page.locator('app-context-menu-router-demo');
    await router.getByTestId('context-target').click({ button: 'right' });
    await menu.getByRole('menuitem', { name: 'Installation guide' }).click();
    await expect(page).toHaveURL(/\/docs\/getting-started\/installation$/);

    expect(errors).toEqual([]);
  });
});
