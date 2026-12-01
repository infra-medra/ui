import { expect, test, type Locator } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-severity',
  'example-variant',
  'example-icon',
  'example-closable',
  'example-life',
  'example-sizes',
  'example-form',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

function card(message: Locator): Locator {
  return message.locator(':scope > div');
}

test.describe('Message docs page', () => {
  // @scenario FBK-016.S1
  test('FBK-016.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/message', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Message', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-message-${slug}-demo`)).toHaveCount(1);
    }

    // Basic.
    await expect(page.locator('app-message-basic-demo med-message')).toHaveCount(1);

    // Severity: six severities.
    const severity = page.locator('app-message-severity-demo med-message');
    await expect(severity).toHaveCount(6);

    // Variant: outlined has no background, simple has no padding.
    const variant = page.locator('app-message-variant-demo');
    const outlined = card(variant.getByTestId('message-outlined-success'));
    const simple = card(variant.getByTestId('message-simple-danger'));
    await expect(outlined).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(simple).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(simple).toHaveCSS('padding-top', '0px');
    await expect(simple).toHaveCSS('border-top-width', '0px');

    // Icon: a custom icon and an icon template.
    const icon = page.locator('app-message-icon-demo');
    await expect(icon.locator('med-message')).toHaveCount(2);
    await expect(icon.getByTestId('message-icon-template')).toBeVisible();

    // Closable: closing removes the message.
    const closable = page.locator('app-message-closable-demo');
    await closable.scrollIntoViewIfNeeded();
    await expect(closable.locator('med-message')).toHaveCount(1);
    await closable.getByRole('button', { name: 'Close' }).click();
    await expect(closable.locator('med-message')).toHaveCount(0);
    await closable.getByRole('button', { name: 'Show again' }).click();
    await expect(closable.locator('med-message')).toHaveCount(1);

    // Life: hides itself after its time.
    const life = page.locator('app-message-life-demo');
    await life.scrollIntoViewIfNeeded();
    await life.getByRole('button', { name: 'Show for 2 seconds' }).click();
    await expect(life.locator('med-message')).toBeVisible();
    await expect(life.locator('med-message')).toHaveCount(0, { timeout: 4000 });

    // Sizes: three increasing heights.
    const sizes = page.locator('app-message-sizes-demo med-message');
    await expect(sizes).toHaveCount(3);
    const heights = await sizes.evaluateAll((els) => els.map((el) => el.getBoundingClientRect().height));
    expect(heights[0]).toBeLessThan(heights[1]);
    expect(heights[1]).toBeLessThan(heights[2]);

    // Form: a simple error under the empty field, linked to it.
    const form = page.locator('app-message-form-demo');
    await form.scrollIntoViewIfNeeded();
    await form.getByRole('button', { name: 'Subscribe' }).click();
    const error = form.getByRole('alert');
    await expect(error).toHaveText(/Enter your email address/);
    const field = form.getByRole('textbox', { name: 'Email' });
    await expect(field).toHaveAccessibleDescription(/Enter your email address/);
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    const fieldBox = (await field.boundingBox())!;
    const errorBox = (await error.boundingBox())!;
    expect(errorBox.y).toBeGreaterThanOrEqual(fieldBox.y + fieldBox.height - 1);

    // Accessibility: a polite status and an assertive alert.
    const accessibility = page.locator('app-message-accessibility-demo');
    await expect(accessibility.getByRole('status')).toHaveAttribute('aria-live', 'polite');
    await expect(accessibility.getByRole('alert')).toHaveAttribute('aria-live', 'assertive');

    expect(errors).toEqual([]);
  });
});
