import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-icons',
  'example-severity',
  'example-disabled',
  'example-rounded',
  'example-text',
  'example-outlined',
  'example-sizes',
  'example-template',
  'example-accessibility',
];

test.describe('SplitButton docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/split-button', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'SplitButton', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(11);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(11);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    const basicToggle = page.locator('app-split-button-basic-demo button[aria-haspopup="menu"]');
    await basicToggle.click();
    await expect(basicToggle).toHaveAttribute('aria-expanded', 'true');
    await page.getByRole('menuitem').first().click();
    await expect(basicToggle).toHaveAttribute('aria-expanded', 'false');

    await expect(page.locator('app-split-button-icons-demo med-split-button')).toHaveCount(2);

    const disabledDemo = page.locator('app-split-button-disabled-demo');
    await expect(disabledDemo.locator('med-split-button').first().locator('button').first()).toBeDisabled();
    await expect(disabledDemo.locator('med-split-button').first().locator('button').nth(1)).toBeDisabled();
    await expect(disabledDemo.locator('med-split-button').nth(1).locator('button').first()).toBeDisabled();
    await expect(disabledDemo.locator('med-split-button').nth(1).locator('button').nth(1)).toBeEnabled();
    await expect(disabledDemo.locator('med-split-button').nth(2).locator('button').first()).toBeEnabled();
    await expect(disabledDemo.locator('med-split-button').nth(2).locator('button').nth(1)).toBeDisabled();

    await expect(page.locator('app-split-button-severity-demo med-split-button')).toHaveCount(8);
    await expect(page.locator('app-split-button-rounded-demo med-split-button')).toHaveCount(3);
    await expect(page.locator('app-split-button-text-demo med-split-button')).toHaveCount(3);
    await expect(page.locator('app-split-button-outlined-demo med-split-button')).toHaveCount(3);
    await expect(page.locator('app-split-button-sizes-demo med-split-button')).toHaveCount(3);
    await expect(page.locator('app-split-button-template-demo')).toContainText('Custom');

    const a11yToggle = page.locator('app-split-button-accessibility-demo button[aria-haspopup="menu"]');
    await expect(a11yToggle).toHaveAttribute('aria-label', 'Account actions');
    await a11yToggle.focus();
    await a11yToggle.press('Enter');
    await expect(a11yToggle).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(a11yToggle).toHaveAttribute('aria-expanded', 'false');

    // Dropdown icon uses inline-flex and proportional 16px sizing (ICO-001)
    const toggleIconMetrics = await page
      .locator('app-split-button-basic-demo button[aria-haspopup="menu"] med-icon i')
      .evaluate((el) => {
        const s = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return { display: s.display, fontSize: s.fontSize, width: r.width, height: r.height };
      });
    expect(['flex', 'inline-flex']).toContain(toggleIconMetrics.display);
    expect(toggleIconMetrics.fontSize).toBe('16px');
    expect(Math.round(toggleIconMetrics.width)).toBe(16);
    expect(Math.round(toggleIconMetrics.height)).toBe(16);

    expect(errors).toEqual([]);
  });
});
