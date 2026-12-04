import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-controlled',
  'example-mask',
  'example-integer-only',
  'example-filled',
  'example-sizes',
  'example-disabled',
  'example-template',
  'example-sample',
  'example-template-driven',
  'example-reactive-forms',
  'example-signal-forms',
  'example-accessibility',
];

test.describe('InputOtp docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/input-otp', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'InputOtp', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(14);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(14);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    const basicFirst = page.locator('app-input-otp-basic-demo input').first();
    await basicFirst.fill('4');
    await expect(basicFirst).toHaveValue('4');

    const controlled = page.locator('app-input-otp-controlled-demo');
    await controlled.getByRole('button', { name: 'Set 1234', exact: true }).click();
    await expect(controlled.locator('input').first()).toHaveValue('1');
    await controlled.getByRole('button', { name: 'Clear', exact: true }).click();
    await expect(controlled.locator('input').first()).toHaveValue('');

    const maskFirst = page.locator('app-input-otp-mask-demo input').first();
    await maskFirst.fill('9');
    await expect(maskFirst).toHaveValue('•');

    const intOnlyFirst = page.locator('app-input-otp-integer-only-demo med-input-otp').first().locator('input').first();
    const intOnlySecond = page.locator('app-input-otp-integer-only-demo med-input-otp').first().locator('input').nth(1);
    await intOnlyFirst.focus();
    await intOnlyFirst.press('a');
    await expect(intOnlySecond).not.toBeFocused();
    await intOnlyFirst.fill('7');
    await expect(intOnlyFirst).toHaveValue('7');
    const alphaFirst = page.locator('app-input-otp-integer-only-demo med-input-otp').nth(1).locator('input').first();
    await alphaFirst.fill('a');
    await expect(alphaFirst).toHaveValue('a');

    const filledHost = page.locator('app-input-otp-filled-demo med-input-otp');
    await expect(filledHost).toHaveAttribute('data-variant', 'filled');

    await expect(page.locator('app-input-otp-sizes-demo med-input-otp')).toHaveCount(3);

    const disabledInputs = page.locator('app-input-otp-disabled-demo input');
    await expect(disabledInputs.first()).toBeDisabled();

    const tplInputs = page.locator('app-input-otp-template-demo input');
    await expect(tplInputs).toHaveCount(4);
    await tplInputs.first().fill('5');
    await expect(tplInputs.first()).toHaveValue('5');

    const sampleDemo = page.locator('app-input-otp-sample-demo');
    await sampleDemo.getByRole('button', { name: 'Resend Code', exact: true }).click();
    await expect(sampleDemo.getByText('A new code has been sent.')).toBeVisible();
    await sampleDemo.getByRole('button', { name: 'Submit Code', exact: true }).click();
    await expect(sampleDemo.getByText('Please enter all 6 digits.')).toBeVisible();

    const tdForm = page.locator('app-input-otp-template-driven-demo');
    await tdForm.getByRole('button', { name: 'Submit', exact: true }).click();
    await expect(tdForm.locator('input').first()).toHaveAttribute('aria-invalid', 'true');

    const rfForm = page.locator('app-input-otp-reactive-forms-demo');
    await rfForm.getByRole('button', { name: 'Submit', exact: true }).click();
    await expect(rfForm.locator('input').first()).toHaveAttribute('aria-invalid', 'true');

    const sfForm = page.locator('app-input-otp-signal-forms-demo');
    await sfForm.getByRole('button', { name: 'Submit', exact: true }).click();
    await expect(sfForm.locator('input').first()).toHaveAttribute('aria-invalid', 'true');

    const a11yGroup = page.locator('app-input-otp-accessibility-demo [role="group"]');
    await expect(a11yGroup).toHaveAttribute('aria-label', 'Verification code');
    await expect(a11yGroup.locator('input').first()).toHaveAttribute('aria-label', 'Code digit 1');

    expect(errors).toEqual([]);
  });
});
