import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-toggleable',
  'example-controlled',
  'example-indicator',
  'example-template',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Panel docs page', () => {
  // @scenario CNT-104.S1
  test('CNT-104.S1: every example section is reachable with prose, a working demo and a code block', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/panel', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Panel', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-panel-${slug}-demo`)).toHaveCount(1);
    }

    // Basic: a static panel with no toggle button.
    const basic = page.locator('app-panel-basic-demo');
    await expect(basic.getByRole('heading', { name: 'Order summary', level: 3 })).toBeVisible();
    await expect(basic.getByRole('button')).toHaveCount(0);

    // Toggleable: the header collapses and expands the content.
    const toggleable = page.locator('app-panel-toggleable-demo');
    const shippingToggle = toggleable.locator('button[aria-controls]').first();
    await expect(toggleable.getByRole('region', { name: 'Shipping details' })).toBeVisible();
    await toggleable.getByRole('heading', { name: 'Shipping details' }).click();
    await expect(toggleable.getByRole('region', { name: 'Shipping details' })).toBeHidden();
    await expect(shippingToggle).toHaveAttribute('aria-expanded', 'false');
    await toggleable.getByRole('heading', { name: 'Shipping details' }).click();
    await expect(toggleable.getByRole('region', { name: 'Shipping details' })).toBeVisible();

    // Controlled: outside buttons open and close the panel.
    const controlled = page.locator('app-panel-controlled-demo');
    await controlled.getByRole('button', { name: 'Close', exact: true }).click();
    await expect(controlled.getByRole('region', { name: 'Delivery window' })).toBeHidden();
    await expect(controlled.getByTestId('panel-status')).toHaveText('Panel is closed');
    await controlled.getByRole('button', { name: 'Open', exact: true }).click();
    await expect(controlled.getByRole('region', { name: 'Delivery window' })).toBeVisible();
    await expect(controlled.getByTestId('panel-status')).toHaveText('Panel is open');

    // Indicator: plus while collapsed, minus while expanded.
    const indicator = page.locator('app-panel-indicator-demo');
    await expect(indicator.getByTestId('panel-indicator-plus')).toBeVisible();
    await expect(indicator.getByTestId('panel-indicator-minus')).toHaveCount(0);
    await indicator.getByRole('button', { expanded: false }).click();
    await expect(indicator.getByTestId('panel-indicator-minus')).toBeVisible();
    await expect(indicator.getByTestId('panel-indicator-plus')).toHaveCount(0);

    // Template: a rich header, a header action that does not toggle, and a footer.
    const template = page.locator('app-panel-template-demo');
    const profile = template.getByRole('region', { name: /Amy Rivera/ });
    await expect(profile).toBeVisible();
    await template.getByRole('button', { name: 'Settings' }).click();
    await expect(template.getByTestId('panel-status')).toHaveText('Settings opened');
    await expect(profile).toBeVisible();
    await expect(template.getByText('Updated 2 hours ago')).toBeVisible();

    // Accessibility: a region named by the header, and a level-4 heading.
    const accessibility = page.locator('app-panel-accessibility-demo');
    await expect(
      accessibility.getByRole('region', { name: 'Notification preferences' }),
    ).toBeVisible();
    await expect(
      accessibility.getByRole('heading', { name: 'Quiet hours', level: 4 }),
    ).toBeVisible();

    expect(errors).toEqual([]);
  });
});
