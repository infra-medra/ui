import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-controlled',
  'example-image',
  'example-input',
  'example-lazy',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Inplace docs page', () => {
  // @scenario CNT-108.S1
  test('CNT-108.S1: every example section is reachable with prose, a working demo and a code block', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/inplace', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Inplace', level: 1 })).toBeVisible();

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
      await expect(page.locator(`h2#${id} + app-prose`)).toHaveCount(1);
      await expect(
        page.locator(`h2#${id} + app-prose + div > app-inplace-${slug}-demo`),
      ).toHaveCount(1);
      await expect(page.locator(`h2#${id} + app-prose + div + div > app-code-block`)).toHaveCount(
        1,
      );
    }

    // Basic: a visible focus ring from Tab, then edit the name and close.
    const basic = page.locator('app-inplace-basic-demo');
    const basicDisplay = basic.getByRole('button', { name: 'Edit name' });
    await basic.evaluate((el) => {
      const anchor = document.createElement('button');
      anchor.textContent = 'anchor';
      el.before(anchor);
      anchor.focus();
    });
    await page.keyboard.press('Tab');
    await expect(basicDisplay).toBeFocused();
    await expect
      .poll(() => basicDisplay.evaluate((el) => getComputedStyle(el).boxShadow))
      .not.toBe('none');
    await basicDisplay.click();
    const nameInput = basic.getByRole('textbox', { name: 'Name' });
    await expect(nameInput).toBeFocused();
    await nameInput.fill('Ana Silva');
    await basic.getByRole('button', { name: 'Close' }).click();
    await expect(basic.getByRole('button', { name: 'Edit name' })).toBeFocused();
    await expect(basic.getByRole('button', { name: 'Edit name' })).toContainText('Ana Silva');

    // Controlled: an outside button opens and closes it; Save shows only while open.
    const controlled = page.locator('app-inplace-controlled-demo');
    await expect(controlled.getByRole('button', { name: 'Save' })).toHaveCount(0);
    await controlled.getByRole('button', { name: 'Edit name' }).click();
    await expect(controlled.getByRole('textbox', { name: 'Name' })).toBeVisible();
    await expect(controlled.getByRole('button', { name: 'Save' })).toBeVisible();
    await controlled.getByRole('button', { name: 'Cancel' }).click();
    await expect(controlled.getByRole('textbox', { name: 'Name' })).toBeHidden();
    await expect(controlled.getByRole('button', { name: 'Save' })).toHaveCount(0);

    // Image: the image appears after the display button is clicked.
    const image = page.locator('app-inplace-image-demo');
    await expect(image.getByRole('img', { name: 'MedraUi logo' })).toBeHidden();
    await image.getByRole('button', { name: 'View logo' }).click();
    const logo = image.getByRole('img', { name: 'MedraUi logo' });
    await expect(logo).toBeVisible();
    await expect
      .poll(() => logo.evaluate((el) => (el as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);

    // Input: the template's own Done button closes it.
    const inputDemo = page.locator('app-inplace-input-demo');
    await inputDemo.getByRole('button', { name: 'Click to edit' }).click();
    await expect(inputDemo.getByRole('textbox', { name: 'Note' })).toBeFocused();
    await inputDemo.getByRole('button', { name: 'Done' }).click();
    await expect(inputDemo.getByRole('button', { name: 'Click to edit' })).toBeFocused();
    await expect(inputDemo.getByRole('textbox', { name: 'Note' })).toBeHidden();

    // Lazy: nothing is loaded before the first activation.
    const lazy = page.locator('app-inplace-lazy-demo');
    await expect(lazy.getByRole('listitem')).toHaveCount(0);
    await lazy.getByRole('button', { name: 'Show recent orders' }).click();
    await expect.poll(() => lazy.getByRole('listitem').count()).toBeGreaterThan(0);

    // Accessibility: named display button, Enter opens, Escape closes.
    const accessibility = page.locator('app-inplace-accessibility-demo');
    const emailDisplay = accessibility.getByRole('button', { name: 'Edit email address' });
    await emailDisplay.focus();
    await page.keyboard.press('Enter');
    const email = accessibility.getByRole('textbox', { name: 'Email address' });
    await expect(email).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(email).toBeHidden();
    await expect(accessibility.getByRole('button', { name: 'Edit email address' })).toBeFocused();

    expect(errors).toEqual([]);
  });
});
