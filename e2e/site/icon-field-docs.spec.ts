import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-sizes',
  'example-float-label',
  'example-accessibility',
];

test.describe('IconField docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/icon-field', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'IconField', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(5);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(5);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    const emailInput = page.locator('app-icon-field-basic-demo input').first();
    await expect(page.locator('app-icon-field-basic-demo med-icon-field')).toHaveCount(2);
    await emailInput.focus();
    await expect(emailInput).toBeFocused();
    await emailInput.fill('user@medra.dev');
    await expect(emailInput).toHaveValue('user@medra.dev');

    await expect(page.locator('app-icon-field-sizes-demo med-icon-field')).toHaveCount(3);
    await expect(page.locator('app-icon-field-float-label-demo med-float-label')).toBeVisible();
    await expect(page.locator('app-icon-field-accessibility-demo label[for="if-a11y"]')).toBeVisible();
    await expect(page.locator('app-icon-field-accessibility-demo input#if-a11y')).toBeVisible();

    // Real-browser IconField clearance & proportional sizing (ICO-003.S1)
    const basicClearance = await page.locator('app-icon-field-basic-demo med-icon-field').first().evaluate((field) => {
      const icon = field.querySelector('med-icon i') as HTMLElement;
      const input = field.querySelector('input') as HTMLElement;
      const iconRect = icon.getBoundingClientRect();
      const textStart = input.getBoundingClientRect().left + parseFloat(getComputedStyle(input).paddingLeft);
      return {
        fontSize: parseFloat(getComputedStyle(icon).fontSize),
        width: Math.round(iconRect.width),
        height: Math.round(iconRect.height),
        gap: textStart - iconRect.right,
      };
    });
    expect(basicClearance.fontSize).toBe(16);
    expect(basicClearance.width).toBe(16);
    expect(basicClearance.height).toBe(16);
    expect(basicClearance.gap).toBeGreaterThanOrEqual(6);

    const trailingClearance = await page.locator('app-icon-field-basic-demo med-icon-field').nth(1).evaluate((field) => {
      const icon = field.querySelector('med-icon i') as HTMLElement;
      const input = field.querySelector('input') as HTMLElement;
      const iconRect = icon.getBoundingClientRect();
      const textEnd = input.getBoundingClientRect().right - parseFloat(getComputedStyle(input).paddingRight);
      return {
        fontSize: parseFloat(getComputedStyle(icon).fontSize),
        width: Math.round(iconRect.width),
        height: Math.round(iconRect.height),
        gap: iconRect.left - textEnd,
      };
    });
    expect(trailingClearance.fontSize).toBe(16);
    expect(trailingClearance.width).toBe(16);
    expect(trailingClearance.height).toBe(16);
    expect(trailingClearance.gap).toBeGreaterThanOrEqual(6);

    const sizeMetrics = await page.locator('app-icon-field-sizes-demo med-icon-field').evaluateAll((fields) =>
      fields.map((field) => {
        const icon = field.querySelector('med-icon i') as HTMLElement;
        const input = field.querySelector('input') as HTMLElement;
        const iconRight = icon.getBoundingClientRect().right;
        const textStart = input.getBoundingClientRect().left + parseFloat(getComputedStyle(input).paddingLeft);
        return {
          fontSize: parseFloat(getComputedStyle(icon).fontSize),
          gap: textStart - iconRight,
        };
      }),
    );
    expect(sizeMetrics[0].fontSize).toBe(14);
    expect(sizeMetrics[1].fontSize).toBe(16);
    expect(sizeMetrics[2].fontSize).toBe(20);
    for (const m of sizeMetrics) {
      expect(m.gap).toBeGreaterThanOrEqual(5);
    }

    expect(errors).toEqual([]);
  });
});
