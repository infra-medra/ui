import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-min-max',
  'example-step',
  'example-template',
  'example-stroke',
  'example-size',
  'example-color',
  'example-reactive',
  'example-readonly',
  'example-disabled',
  'example-template-driven',
  'example-reactive-forms',
  'example-signal-forms',
  'example-accessibility',
];

test.describe('Knob docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/knob', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Knob', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(15);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(15);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    const basicSlider = page.locator('app-knob-basic-demo [role="slider"]');
    await expect(basicSlider).toHaveAttribute('aria-valuenow', '40');
    await basicSlider.focus();
    await basicSlider.press('ArrowUp');
    await expect(basicSlider).toHaveAttribute('aria-valuenow', '45');

    const minMaxSlider = page.locator('app-knob-min-max-demo [role="slider"]');
    await expect(minMaxSlider).toHaveAttribute('aria-valuemin', '-50');
    await expect(minMaxSlider).toHaveAttribute('aria-valuemax', '50');

    const stepSlider = page.locator('app-knob-step-demo [role="slider"]');
    await expect(stepSlider).toHaveAttribute('aria-valuenow', '20');
    await stepSlider.focus();
    await stepSlider.press('ArrowUp');
    await expect(stepSlider).toHaveAttribute('aria-valuenow', '30');

    await expect(page.locator('app-knob-template-demo svg text')).toHaveText('60%');
    await expect(page.locator('app-knob-stroke-demo svg path').first()).toHaveAttribute('stroke-width', '5');
    await expect(page.locator('app-knob-size-demo svg')).toHaveAttribute('width', '140');
    const colorPaths = page.locator('app-knob-colors-template-demo svg path');
    await expect(colorPaths.nth(0)).toHaveCSS('stroke', 'rgb(254, 215, 170)');
    await expect(colorPaths.nth(1)).toHaveCSS('stroke', 'rgb(249, 115, 22)');
    await expect(page.locator('app-knob-colors-template-demo svg text')).toHaveCSS('fill', 'rgb(194, 65, 12)');

    const reactiveDemo = page.locator('app-knob-reactive-demo');
    const reactiveSlider = reactiveDemo.locator('[role="slider"]');
    await reactiveDemo.getByRole('button', { name: '+', exact: true }).click();
    await expect(reactiveSlider).toHaveAttribute('aria-valuenow', '10');
    await reactiveDemo.getByRole('button', { name: '-', exact: true }).click();
    await expect(reactiveSlider).toHaveAttribute('aria-valuenow', '0');

    const readonlySlider = page.locator('app-knob-readonly-demo [role="slider"]');
    await expect(readonlySlider).toHaveAttribute('aria-readonly', 'true');
    await expect(readonlySlider).toHaveAttribute('tabindex', '-1');
    await expect(readonlySlider).toHaveAttribute('aria-valuenow', '65');

    const disabledSlider = page.locator('app-knob-disabled-demo [role="slider"]');
    await expect(disabledSlider).toHaveAttribute('aria-disabled', 'true');
    await expect(disabledSlider).toHaveAttribute('tabindex', '-1');

    const tdForm = page.locator('app-knob-template-driven-demo');
    await tdForm.getByRole('button', { name: 'Submit', exact: true }).click();
    await expect(tdForm.getByText('Value must be at least 10.')).toBeVisible();
    await expect(tdForm.locator('[role="slider"]')).toHaveAttribute('aria-invalid', 'true');
    await tdForm.locator('[role="slider"]').focus();
    await tdForm.locator('[role="slider"]').press('ArrowUp');
    await expect(tdForm.getByText('Value must be at least 10.')).toBeHidden();
    await expect(tdForm.locator('[role="slider"]')).not.toHaveAttribute('aria-invalid', 'true');

    const rfForm = page.locator('app-knob-reactive-forms-demo');
    await rfForm.getByRole('button', { name: 'Submit', exact: true }).click();
    await expect(rfForm.getByText('Value must be at least 10.')).toBeVisible();
    await expect(rfForm.locator('[role="slider"]')).toHaveAttribute('aria-invalid', 'true');
    await rfForm.locator('[role="slider"]').focus();
    await rfForm.locator('[role="slider"]').press('ArrowUp');
    await expect(rfForm.getByText('Value must be at least 10.')).toBeHidden();
    await expect(rfForm.locator('[role="slider"]')).not.toHaveAttribute('aria-invalid', 'true');

    const sfForm = page.locator('app-knob-signal-forms-demo');
    await sfForm.getByRole('button', { name: 'Submit', exact: true }).click();
    await expect(sfForm.getByText('Value must be at least 10.')).toBeVisible();
    await expect(sfForm.locator('[role="slider"]')).toHaveAttribute('aria-invalid', 'true');
    await sfForm.locator('[role="slider"]').focus();
    await sfForm.locator('[role="slider"]').press('ArrowUp');
    await expect(sfForm.getByText('Value must be at least 10.')).toBeHidden();
    await expect(sfForm.locator('[role="slider"]')).not.toHaveAttribute('aria-invalid', 'true');

    const a11ySlider = page.locator('app-knob-accessibility-demo [role="slider"]');
    await a11ySlider.focus();
    await a11ySlider.press('End');
    await expect(a11ySlider).toHaveAttribute('aria-valuenow', '100');
    await a11ySlider.press('Home');
    await expect(a11ySlider).toHaveAttribute('aria-valuenow', '0');

    expect(errors).toEqual([]);
  });
});
