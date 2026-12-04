import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-toggleable',
  'example-controlled',
  'example-indicator',
  'example-template',
  'example-disabled',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Fieldset docs page', () => {
  // @scenario CNT-105.S1
  test('CNT-105.S1: every example section is reachable with prose, a working demo and a code block', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/fieldset', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Fieldset', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      const link = tocNav.locator(`a[href$="#${id}"]`);
      await expect(link).toBeVisible();
      await link.click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`h2#${id}`)).toBeInViewport();
    }

    // Each section's h2 is followed by its own prose, then its demo, then its code block.
    for (const id of SECTION_IDS) {
      const slug = id.replace('example-', '');
      const prose = page.locator(`h2#${id} + app-prose`);
      await expect(prose).toHaveCount(1);
      await expect(page.locator(`h2#${id} + app-prose + div > app-fieldset-${slug}-demo`)).toHaveCount(1);
      await expect(page.locator(`h2#${id} + app-prose + div + div > app-code-block`)).toHaveCount(1);
      await expect(page.locator(`app-fieldset-${slug}-demo`)).toHaveCount(1);
    }

    // Basic: a group named by its legend, with no toggle button.
    const basic = page.locator('app-fieldset-basic-demo');
    await expect(basic.getByRole('group', { name: 'Shipping address', exact: true })).toBeVisible();
    await expect(basic.getByRole('button')).toHaveCount(0);

    // Toggleable: the legend collapses and expands the content.
    const toggleable = page.locator('app-fieldset-toggleable-demo');
    const billingToggle = toggleable.locator('button[aria-controls]').first();
    const billingRegion = toggleable.getByRole('region', { name: 'Billing address', exact: true });
    await expect(billingRegion).toBeVisible();
    await toggleable.getByText('Billing address', { exact: true }).click();
    await expect(billingRegion).toBeHidden();
    await expect(billingToggle).toHaveAttribute('aria-expanded', 'false');
    await toggleable.getByText('Billing address', { exact: true }).click();
    await expect(billingRegion).toBeVisible();
    await expect(billingToggle).toHaveAttribute('aria-expanded', 'true');

    // Controlled: outside buttons open and close the fieldset.
    const controlled = page.locator('app-fieldset-controlled-demo');
    const notesRegion = controlled.getByRole('region', { name: 'Delivery notes', exact: true });
    await controlled.getByRole('button', { name: 'Close', exact: true }).click();
    await expect(notesRegion).toBeHidden();
    await expect(controlled.getByTestId('fieldset-status')).toHaveText('Fieldset is closed');
    await controlled.getByRole('button', { name: 'Open', exact: true }).click();
    await expect(notesRegion).toBeVisible();
    await expect(controlled.getByTestId('fieldset-status')).toHaveText('Fieldset is open');

    // Indicator: plus while collapsed, minus while expanded.
    const indicator = page.locator('app-fieldset-indicator-demo');
    await expect(indicator.getByTestId('fieldset-indicator-plus')).toBeVisible();
    await expect(indicator.getByTestId('fieldset-indicator-minus')).toHaveCount(0);
    await indicator.locator('button[aria-controls]').first().click();
    await expect(indicator.getByTestId('fieldset-indicator-minus')).toBeVisible();
    await expect(indicator.getByTestId('fieldset-indicator-plus')).toHaveCount(0);

    // Template: a rich legend names the group.
    const template = page.locator('app-fieldset-template-demo');
    await expect(template.getByRole('group', { name: 'Amy Rivera', exact: true })).toBeVisible();

    // Disabled: one switch disables every field in the group.
    const disabled = page.locator('app-fieldset-disabled-demo');
    const account = disabled.getByRole('group', { name: 'Account details', exact: true });
    const fields = account.getByRole('textbox');
    await expect(fields).toHaveCount(2);
    for (let i = 0; i < 2; i++) {
      await expect(fields.nth(i)).toBeEnabled();
    }
    await disabled.getByRole('button', { name: 'Disable form' }).click();
    for (let i = 0; i < 2; i++) {
      await expect(fields.nth(i)).toBeDisabled();
    }

    // Accessibility: the group name is the legend alone, and the content is a region named by it.
    const accessibility = page.locator('app-fieldset-accessibility-demo');
    await expect(
      accessibility.getByRole('group', { name: 'Contact preferences', exact: true }),
    ).toBeVisible();
    await expect(
      accessibility.getByRole('region', { name: 'Contact preferences', exact: true }),
    ).toBeVisible();

    expect(errors).toEqual([]);
  });
});
