import { expect, test } from '@playwright/test';

const SECTION_IDS = ['example-basic', 'example-severity', 'example-icon', 'example-sizes', 'example-form', 'example-accessibility'];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('InlineMessage docs page', () => {
  // @scenario FBK-017.S1
  test('FBK-017.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration|\[med-icon\]/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/inline-message', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'InlineMessage', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-inline-message-${slug}-demo`)).toHaveCount(1);
    }

    // Basic.
    await expect(page.locator('app-inline-message-basic-demo med-inline-message')).toHaveCount(1);

    // Severity: six severities.
    await expect(page.locator('app-inline-message-severity-demo med-inline-message')).toHaveCount(6);

    // Icon: a custom icon and an icon template.
    const icon = page.locator('app-inline-message-icon-demo');
    await expect(icon.getByTestId('inline-custom-icon').locator('med-icon i')).toHaveCount(1);
    await expect(icon.getByTestId('inline-icon-template')).toBeVisible();

    // Sizes: three text sizes.
    const sizes = page.locator('app-inline-message-sizes-demo');
    const fontSize = async (id: string) =>
      sizes.getByTestId(id).locator(':scope > span').evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    const [small, normal, large] = [await fontSize('inline-size-sm'), await fontSize('inline-size-default'), await fontSize('inline-size-lg')];
    expect(small).toBeLessThan(normal);
    expect(normal).toBeLessThan(large);

    // Form: a long error wraps under its field.
    const form = page.locator('app-inline-message-form-demo');
    await form.scrollIntoViewIfNeeded();
    const field = form.getByTestId('inline-form-field');
    const error = form.getByTestId('inline-form-error');
    await expect(field).toHaveAttribute('aria-describedby', (await error.getAttribute('id'))!);
    const fieldBox = (await field.boundingBox())!;
    const errorBox = (await error.boundingBox())!;
    expect(errorBox.y).toBeGreaterThanOrEqual(fieldBox.y + fieldBox.height - 1);
    const lineHeight = await error.locator(':scope > span').evaluate((el) => parseFloat(getComputedStyle(el).lineHeight));
    expect(errorBox.height).toBeGreaterThan(lineHeight * 1.5);

    // Accessibility: polite status regions.
    const regions = page.locator('app-inline-message-accessibility-demo').getByRole('status');
    await expect(regions).toHaveCount(2);
    for (const region of await regions.all()) {
      await expect(region).toHaveAttribute('aria-live', 'polite');
    }

    // No missing-icon placeholder anywhere on the page.
    await expect(page.locator('med-inline-message svg rect[stroke-dasharray]')).toHaveCount(0);

    expect(errors).toEqual([]);
  });
});
