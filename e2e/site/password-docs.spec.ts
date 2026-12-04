import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-meter',
  'example-template',
  'example-toggle-mask',
  'example-clear-icon',
  'example-sizes',
  'example-invalid',
  'example-disabled',
  'example-signal-forms',
  'example-template-driven',
  'example-reactive-forms',
  'example-accessibility',
];

test.describe('Password docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/password', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Password', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(13);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(13);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    const meterDemo = page.locator('app-password-meter-demo');
    await meterDemo.locator('input').focus();
    await expect(page.locator('[role="status"]').last()).toContainText('Please enter a password');
    await meterDemo.locator('input').fill('StrongPass1!');
    await expect(page.locator('[role="status"]').last()).toContainText('Strong');
    await meterDemo.locator('input').blur();

    const templateDemo = page.locator('app-password-template-demo');
    await templateDemo.locator('input').focus();
    const templatePanel = page.locator('[role="status"]').last();
    await expect(templatePanel).toContainText('Pick a password');
    await expect(templatePanel).toContainText('At least 8 characters');
    await templateDemo.locator('input').blur();

    const toggleDemo = page.locator('app-password-toggle-mask-demo');
    await expect(toggleDemo.locator('input')).toHaveAttribute('type', 'password');
    await toggleDemo.getByRole('button', { name: 'Show password' }).click();
    await expect(toggleDemo.locator('input')).toHaveAttribute('type', 'text');

    const clearDemo = page.locator('app-password-clear-icon-demo');
    await clearDemo.locator('input').fill('secret');
    await clearDemo.getByRole('button', { name: 'Clear' }).click();
    await expect(clearDemo.locator('input')).toHaveValue('');

    await expect(page.locator('app-password-sizes-demo med-password')).toHaveCount(3);
    await expect(page.locator('app-password-invalid-demo input')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('app-password-disabled-demo input')).toBeDisabled();

    const sfDemo = page.locator('app-password-signal-forms-demo');
    await sfDemo.locator('input').fill('SignalPass1!');
    await expect(sfDemo).toContainText('SignalPass1!');

    const tdDemo = page.locator('app-password-template-driven-demo');
    await tdDemo.locator('input').fill('TemplatePass1!');
    await expect(tdDemo).toContainText('TemplatePass1!');

    const rfDemo = page.locator('app-password-reactive-forms-demo');
    await rfDemo.locator('input').fill('ReactivePass1!');
    await expect(rfDemo).toContainText('ReactivePass1!');

    await expect(page.locator('app-password-accessibility-demo label[for="pw-a11y"]')).toBeVisible();
    await expect(page.locator('app-password-accessibility-demo input#pw-a11y')).toBeVisible();

    expect(errors).toEqual([]);
  });
});
