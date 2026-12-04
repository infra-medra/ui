import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Stepper review cases', () => {
  test('the focused vertical step shows a focus ring after keyboard focus', async ({ page }) => {
    await page.goto('/docs/components/stepper', { waitUntil: 'networkidle' });
    const steps = page.locator('app-stepper-vertical-demo').getByRole('toolbar');
    await steps.getByRole('button', { name: /Account/ }).focus();
    await page.keyboard.press('ArrowDown');
    const profile = steps.getByRole('button', { name: /Profile/ });
    await expect(profile).toBeFocused();
    const shadow = await profile.evaluate((el) => getComputedStyle(el).boxShadow);
    expect(shadow).not.toBe('none');
  });

  test('a linear step header becomes clickable once reached', async ({ page }) => {
    await page.goto('/docs/components/stepper', { waitUntil: 'networkidle' });
    const linear = page.locator('app-stepper-linear-demo');
    const header = linear.locator('med-steps');
    await expect(header.getByRole('button', { name: /Review/ })).toHaveCount(0);
    await linear.getByRole('button', { name: 'Next' }).click();
    await linear.getByRole('button', { name: 'Next' }).click();
    // Reached: Review is now the current step and a real button; earlier steps stay clickable.
    await expect(header.getByRole('button', { name: /Review/ })).toBeVisible();
    await expect(header.getByRole('button', { name: /Review/ })).toHaveAttribute(
      'aria-current',
      'step',
    );
    await expect(header.getByRole('button', { name: /Account/ })).toBeVisible();
  });
});
