import { expect, test, type Locator } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-linear',
  'example-navigation',
  'example-template',
  'example-steps-only',
  'example-vertical',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

function visiblePanel(demo: Locator): Locator {
  return demo.locator('med-step-panel:not([hidden])');
}

test.describe('Stepper docs page', () => {
  // @scenario NAV-036.S1
  test('NAV-036.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/stepper', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Stepper', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-stepper-${slug}-demo`)).toHaveCount(1);
    }

    // Basic: Next advances, and a header step jumps directly.
    const basic = page.locator('app-stepper-basic-demo');
    await expect(visiblePanel(basic)).toHaveAttribute('aria-label', 'Account');
    await basic.getByRole('button', { name: 'Next' }).click();
    await expect(visiblePanel(basic)).toHaveAttribute('aria-label', 'Profile');
    await basic.locator('med-steps').getByRole('button', { name: /Review/ }).click();
    await expect(visiblePanel(basic)).toHaveAttribute('aria-label', 'Review');

    // Linear: later steps are not clickable until reached.
    const linear = page.locator('app-stepper-linear-demo');
    const linearHeader = linear.locator('med-steps');
    await expect(linearHeader.getByRole('button', { name: /Review/ })).toHaveCount(0);
    await linear.getByRole('button', { name: 'Next' }).click();
    await linear.getByRole('button', { name: 'Next' }).click();
    await expect(visiblePanel(linear)).toHaveAttribute('aria-label', 'Review');
    await expect(linearHeader.getByRole('button', { name: /Account/ })).toBeVisible();

    // Custom navigation: buttons inside the panels move the stepper and report completion.
    const navigation = page.locator('app-stepper-navigation-demo');
    await expect(navigation.getByRole('button', { name: 'Next', exact: true })).toHaveCount(0);
    await visiblePanel(navigation).getByRole('button', { name: 'Continue' }).click();
    await expect(visiblePanel(navigation)).toHaveAttribute('aria-label', 'Shipping');
    await visiblePanel(navigation).getByRole('button', { name: 'Continue' }).click();
    await expect(visiblePanel(navigation)).toHaveAttribute('aria-label', 'Confirm');
    await visiblePanel(navigation).getByRole('button', { name: 'Place order' }).click();
    await expect(navigation.getByTestId('navigation-status')).toHaveText('Order placed');

    // Step template: custom header content.
    const template = page.locator('app-stepper-template-demo');
    await expect(template.getByTestId('step-caption')).toHaveCount(3);
    await expect(template.getByTestId('step-caption').first()).toHaveText('Sign in');

    // Steps only: the indicator changes without panels.
    const stepsOnly = page.locator('app-stepper-steps-only-demo');
    await expect(stepsOnly.locator('med-step-panel')).toHaveCount(0);
    await stepsOnly.getByRole('button', { name: 'Next stage' }).click();
    await expect(stepsOnly.locator('[aria-current="step"]')).toContainText('Develop');

    // Vertical: ArrowDown moves focus, Enter opens the focused step.
    const vertical = page.locator('app-stepper-vertical-demo');
    const verticalSteps = vertical.getByRole('toolbar');
    await expect(verticalSteps).toHaveAttribute('aria-orientation', 'vertical');
    await verticalSteps.getByRole('button', { name: /Account/ }).focus();
    await page.keyboard.press('ArrowDown');
    await expect(verticalSteps.getByRole('button', { name: /Profile/ })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(visiblePanel(vertical)).toHaveAttribute('aria-label', 'Profile');

    // Accessibility: a header step points at its panel.
    const accessibility = page.locator('app-stepper-accessibility-demo');
    const shippingStep = accessibility.getByRole('toolbar', { name: 'Checkout steps' }).getByRole('button', { name: /Shipping/ });
    const controls = await shippingStep.getAttribute('aria-controls');
    expect(controls).toBeTruthy();
    await expect(accessibility.locator(`med-step-panel#${controls}`)).toHaveAttribute('aria-label', 'Shipping');

    expect(errors).toEqual([]);
  });
});
