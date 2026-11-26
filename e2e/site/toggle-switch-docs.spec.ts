import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-controlled',
  'example-invalid',
  'example-disabled',
  'example-template-driven',
  'example-reactive-forms',
  'example-signal-forms',
  'example-template',
  'example-accessibility',
];

test.describe('ToggleSwitch docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || (msg.type() === 'warning' && /hydration/i.test(msg.text()))) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/toggle-switch');
    await expect(page.getByRole('heading', { name: 'ToggleSwitch', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(10);
    await expect(page.locator('app-code-block')).toHaveCount(10);

    const basicSwitch = page.locator('app-toggle-switch-basic-demo input[role="switch"]');
    await expect(basicSwitch).toBeChecked();
    await basicSwitch.click();
    await expect(basicSwitch).not.toBeChecked();

    const controlledBtn = page.locator('app-toggle-switch-controlled-demo button');
    const controlledSwitch = page.locator('app-toggle-switch-controlled-demo input[role="switch"]');
    await expect(controlledBtn).toContainText('Off');
    await controlledBtn.click();
    await expect(controlledBtn).toContainText('On');
    await controlledSwitch.click();
    await expect(controlledBtn).toContainText('Off');

    const invalidSwitch = page.locator('app-toggle-switch-invalid-demo input[role="switch"]');
    await expect(invalidSwitch).toHaveAttribute('aria-invalid', 'true');
    await invalidSwitch.click();
    await expect(invalidSwitch).not.toHaveAttribute('aria-invalid', 'true');

    const disabledSwitches = page.locator('app-toggle-switch-disabled-demo input[role="switch"]');
    await expect(disabledSwitches.first()).toBeDisabled();
    await expect(disabledSwitches.nth(1)).toBeDisabled();

    const tdForm = page.locator('app-toggle-switch-template-driven-demo');
    const tdSwitch = tdForm.locator('input[role="switch"]');
    await expect(tdSwitch).not.toHaveAttribute('aria-invalid', 'true');
    await tdForm.locator('button[type="submit"]').click();
    await expect(tdSwitch).toHaveAttribute('aria-invalid', 'true');

    const rfForm = page.locator('app-toggle-switch-reactive-forms-demo');
    const rfSwitch = rfForm.locator('input[role="switch"]');
    await expect(rfSwitch).not.toHaveAttribute('aria-invalid', 'true');
    await rfForm.locator('button[type="submit"]').click();
    await expect(rfSwitch).toHaveAttribute('aria-invalid', 'true');

    const sfForm = page.locator('app-toggle-switch-signal-forms-demo');
    const sfSwitch = sfForm.locator('input[role="switch"]');
    await expect(sfSwitch).not.toHaveAttribute('aria-invalid', 'true');
    await sfForm.locator('button[type="submit"]').click();
    await expect(sfSwitch).toHaveAttribute('aria-invalid', 'true');

    const tplDemo = page.locator('app-toggle-switch-template-demo');
    const tplSwitch = tplDemo.locator('input[role="switch"]');
    const tplThumb = tplDemo.locator('span[aria-hidden="true"]').nth(1);
    await expect(tplThumb).toContainText('O');
    await tplSwitch.click();
    await expect(tplThumb).toContainText('I');

    const a11ySwitch = page.locator('app-toggle-switch-accessibility-demo input[role="switch"]');
    const a11yLabel = page.locator('app-toggle-switch-accessibility-demo label');
    await expect(a11ySwitch).not.toBeChecked();
    await a11yLabel.click();
    await expect(a11ySwitch).toBeChecked();
    await a11ySwitch.press('Space');
    await expect(a11ySwitch).not.toBeChecked();

    expect(errors).toEqual([]);
  });
});
