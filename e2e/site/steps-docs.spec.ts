import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-readonly',
  'example-template',
  'example-router',
  'example-item-class',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Steps docs page', () => {
  // @scenario NAV-037.S1
  test('NAV-037.S1: every example section is reachable with prose, a working demo and a code block', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/steps', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Steps', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-steps-${slug}-demo`)).toHaveCount(1);
    }

    // Basic: a step and Next both change the active step.
    const basic = page.locator('app-steps-basic-demo');
    await basic
      .locator('med-steps')
      .getByRole('button', { name: /Payment/ })
      .click();
    await expect(basic.locator('[aria-current="step"]')).toContainText('Payment');
    await basic.getByRole('button', { name: 'Next' }).click();
    await expect(basic.locator('[aria-current="step"]')).toContainText('Confirm');

    // Read-only: the steps are not buttons.
    const readonly = page.locator('app-steps-readonly-demo');
    await expect(readonly.locator('med-steps li')).toHaveCount(4);
    await expect(readonly.locator('med-steps button')).toHaveCount(0);
    await expect(readonly.locator('[aria-current="step"]')).toContainText('Shipped');

    // Step template: custom content in every step.
    const template = page.locator('app-steps-template-demo');
    await expect(template.getByTestId('step-caption')).toHaveCount(3);
    await expect(template.getByTestId('step-caption').first()).toHaveText('Sign in');

    // Item class: one step carries its own class.
    const itemClass = page.locator('app-steps-item-class-demo');
    await expect(
      itemClass.locator('med-steps').getByRole('button', { name: /Review/ }),
    ).toHaveClass(/bg-brand-50/);

    // Accessibility: a named toolbar of role="none" items, ArrowRight moves focus to a step with a focus ring.
    const accessibility = page.locator('app-steps-accessibility-demo');
    const toolbar = accessibility.getByRole('toolbar', { name: 'Checkout progress' });
    await expect(toolbar).toBeVisible();
    await expect(toolbar.locator('li[role="none"]')).toHaveCount(4);
    await toolbar.getByRole('button', { name: /Cart/ }).focus();
    await page.keyboard.press('ArrowRight');
    const shipping = toolbar.getByRole('button', { name: /Shipping/ });
    await expect(shipping).toBeFocused();
    expect(await shipping.evaluate((el) => getComputedStyle(el).boxShadow)).not.toBe('none');

    expect(errors).toEqual([]);

    // Router: a routerLink step navigates without a page reload (last, since it leaves the page).
    const router = page.locator('app-steps-router-demo');
    const stepperLink = router.getByRole('link', { name: /Stepper/ });
    await expect(stepperLink).toHaveAttribute('href', /\/docs\/components\/stepper$/);
    await page.evaluate(
      () => ((window as unknown as { __stepsMarker: boolean }).__stepsMarker = true),
    );
    await stepperLink.click();
    await expect(page).toHaveURL(/\/docs\/components\/stepper$/);
    await expect(page.getByRole('heading', { name: 'Stepper', level: 1 })).toBeVisible();
    expect(
      await page.evaluate(() => (window as unknown as { __stepsMarker?: boolean }).__stepsMarker),
    ).toBe(true);
  });
});
