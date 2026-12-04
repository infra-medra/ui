import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('ContextMenu command demo', () => {
  test('right-clicking the same row twice keeps it highlighted and the action still applies to it', async ({ page }) => {
    await page.goto('/docs/components/context-menu', { waitUntil: 'networkidle' });
    const menu = page.locator('.cdk-overlay-container [role="menu"]');
    const row = page.locator('app-context-menu-command-demo').getByTestId('user-row').filter({ hasText: 'Ana Souza' });
    await row.scrollIntoViewIfNeeded();

    await row.click({ button: 'right' });
    await expect(menu).toHaveCount(1);
    await row.click({ button: 'right' });
    await expect(menu).toHaveCount(1);
    await expect(row).toHaveAttribute('data-highlighted', 'true');

    await menu.getByRole('menuitem', { name: 'Make admin' }).click();
    await expect(menu).toHaveCount(0);
    await expect(row).toContainText('Admin');
  });

  test('Shift+F10 on a focused row opens the menu for that row', async ({ page }) => {
    await page.goto('/docs/components/context-menu', { waitUntil: 'networkidle' });
    const menu = page.locator('.cdk-overlay-container [role="menu"]');
    const row = page.locator('app-context-menu-command-demo').getByTestId('user-row').filter({ hasText: 'Bruno Lima' });

    await row.focus();
    await page.keyboard.press('Shift+F10');
    await expect(menu).toHaveCount(1);
    await expect(row).toHaveAttribute('data-highlighted', 'true');

    await menu.getByRole('menuitem', { name: 'Make member' }).click();
    await expect(row).toContainText('Member');
  });
});
