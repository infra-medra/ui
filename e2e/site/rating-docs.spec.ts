import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-controlled',
  'example-stars',
  'example-half-star',
  'example-vertical',
  'example-template',
  'example-emoji',
  'example-readonly',
  'example-disabled',
  'example-template-driven',
  'example-reactive-forms',
  'example-signal-forms',
  'example-accessibility',
];

test.describe('Rating docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/rating', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Rating', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(14);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(14);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    const basicRadios = page.locator('app-rating-basic-demo [role="radio"]');
    await basicRadios.nth(3).click();
    await expect(basicRadios.nth(3)).toHaveAttribute('aria-checked', 'true');

    const controlled = page.locator('app-rating-controlled-demo');
    await controlled.getByRole('button', { name: 'Set 4', exact: true }).click();
    await expect(controlled.locator('[role="radio"]').nth(4)).toHaveAttribute('aria-checked', 'true');
    await controlled.getByRole('button', { name: 'Clear', exact: true }).click();
    await expect(controlled.locator('[role="radio"]').first()).toHaveAttribute('aria-checked', 'true');

    await expect(page.locator('app-rating-stars-demo [role="radio"]')).toHaveCount(11);

    const halfDemo = page.locator('app-rating-allow-half-demo [role="radio"]');
    await halfDemo.nth(2).click();
    await expect(halfDemo.nth(2)).toHaveAttribute('aria-checked', 'true');

    const verticalRadios = page.locator('app-rating-vertical-demo [role="radio"]');
    const firstBox = await verticalRadios.first().boundingBox();
    const secondBox = await verticalRadios.nth(1).boundingBox();
    expect(firstBox && secondBox && secondBox.y > firstBox.y).toBeTruthy();

    const tplDemo = page.locator('app-rating-template-demo');
    await tplDemo.locator('[role="radio"]').nth(4).click();
    await expect(tplDemo.locator('[role="radio"]').nth(4)).toHaveAttribute('aria-checked', 'true');

    const emojiDemo = page.locator('app-rating-emoji-demo');
    await expect(emojiDemo).toContainText('★');

    await expect(page.locator('app-rating-readonly-demo [role="img"]')).toHaveAttribute('aria-label', '4 out of 5 stars');

    const disabledRadios = page.locator('app-rating-disabled-demo [role="radio"]');
    await expect(disabledRadios.first()).toHaveAttribute('aria-disabled', 'true');

    const tdForm = page.locator('app-rating-template-driven-demo');
    await tdForm.getByRole('button', { name: 'Submit', exact: true }).click();
    await expect(tdForm.getByText('Please select a rating.')).toBeVisible();

    const rfForm = page.locator('app-rating-reactive-forms-demo');
    await rfForm.getByRole('button', { name: 'Submit', exact: true }).click();
    await expect(rfForm.getByText('Rating is required.')).toBeVisible();

    const sfForm = page.locator('app-rating-signal-forms-demo');
    await sfForm.getByRole('button', { name: 'Submit', exact: true }).click();
    await expect(sfForm.getByText('Rating is required.')).toBeVisible();

    const a11yGroup = page.locator('app-rating-accessibility-demo [role="radiogroup"]');
    await expect(a11yGroup).toHaveAttribute('aria-label', 'Satisfaction');
    const a11yFirst = a11yGroup.locator('[role="radio"]').first();
    const a11yLast = a11yGroup.locator('[role="radio"]').last();
    await a11yFirst.focus();
    await a11yFirst.press('ArrowRight');
    await expect(a11yGroup.locator('[role="radio"]').nth(1)).toBeFocused();
    await a11yGroup.locator('[role="radio"]').nth(1).press('ArrowLeft');
    await expect(a11yFirst).toBeFocused();
    await a11yFirst.press('End');
    await expect(a11yLast).toBeFocused();
    await a11yLast.press('Home');
    await expect(a11yFirst).toBeFocused();

    expect(errors).toEqual([]);
  });
});
