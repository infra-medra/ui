import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-multiple',
  'example-controlled',
  'example-disabled',
  'example-template',
  'example-dynamic',
  'example-indicator',
  'example-accessibility',
];

test.describe('Accordion docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/accordion', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Accordion', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(9);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(9);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    const basicDemo = page.locator('app-accordion-basic-demo');
    await basicDemo.getByRole('button').nth(1).click();
    await expect(basicDemo.getByRole('button').nth(1)).toHaveAttribute('aria-expanded', 'true');

    const multipleDemo = page.locator('app-accordion-multiple-demo');
    const multFirst = multipleDemo.getByRole('button', { name: 'Section one', exact: true });
    const multSecond = multipleDemo.getByRole('button', { name: 'Section two', exact: true });
    await expect(multFirst).toHaveAttribute('aria-expanded', 'true');
    await expect(multSecond).toHaveAttribute('aria-expanded', 'true');
    await multSecond.click();
    await expect(multFirst).toHaveAttribute('aria-expanded', 'true');
    await expect(multSecond).toHaveAttribute('aria-expanded', 'false');
    await multSecond.click();
    await expect(multSecond).toHaveAttribute('aria-expanded', 'true');

    const controlled = page.locator('app-accordion-controlled-demo');
    await controlled.getByRole('button', { name: 'Panel II', exact: true }).click();
    await expect(controlled.getByRole('button', { name: 'Header II', exact: true })).toHaveAttribute('aria-expanded', 'true');
    await controlled.getByRole('button', { name: 'Close All', exact: true }).click();
    await expect(controlled.getByRole('button', { name: 'Header II', exact: true })).toHaveAttribute('aria-expanded', 'false');

    const disabledHeader = page.locator('app-accordion-disabled-demo').getByRole('button', { name: 'Header II (Disabled)', exact: true });
    await expect(disabledHeader).toHaveAttribute('aria-disabled', 'true');
    await expect(disabledHeader).toBeDisabled();
    await disabledHeader.click({ force: true });
    await expect(disabledHeader).toHaveAttribute('aria-expanded', 'false');

    const templateDemo = page.locator('app-accordion-rich-header-demo');
    await templateDemo.getByRole('button').first().click();
    await expect(templateDemo.getByRole('button').first()).toHaveAttribute('aria-expanded', 'true');

    const dynamicDemo = page.locator('app-accordion-dynamic-demo');
    await dynamicDemo.getByRole('button', { name: 'Title 2', exact: true }).click();
    await expect(dynamicDemo.getByText('Dynamic Content 2')).toBeVisible();

    const indicatorDemo = page.locator('app-accordion-events-demo');
    await indicatorDemo.getByRole('button').first().click();
    await expect(indicatorDemo.getByRole('button').first()).toHaveAttribute('aria-expanded', 'true');
    const customIconTab = indicatorDemo.getByRole('button', { name: /Custom template/ });
    await expect(customIconTab.locator('.custom-toggleicon')).toHaveText('[+]');
    await customIconTab.click();
    await expect(customIconTab.locator('.custom-toggleicon')).toHaveText('[-]');

    const a11yFirst = page.locator('app-accordion-accessibility-demo').getByRole('button', { name: 'Keyboard I', exact: true });
    const a11ySecond = page.locator('app-accordion-accessibility-demo').getByRole('button', { name: 'Keyboard II', exact: true });
    await a11yFirst.focus();
    await a11yFirst.press('ArrowDown');
    await expect(a11ySecond).toBeFocused();
    await a11ySecond.press('ArrowUp');
    await expect(a11yFirst).toBeFocused();
    await a11yFirst.press('End');
    await expect(a11ySecond).toBeFocused();
    await a11ySecond.press('Home');
    await expect(a11yFirst).toBeFocused();
    await a11yFirst.press('ArrowDown');
    await a11ySecond.press('Enter');
    await expect(a11ySecond).toHaveAttribute('aria-expanded', 'true');

    expect(errors).toEqual([]);
  });
});
