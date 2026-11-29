import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-readonly',
  'example-disabled',
  'example-signal-forms',
  'example-template-driven',
  'example-reactive-forms',
  'example-accessibility',
];

test.describe('Editor docs page', () => {
  test('renders all PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/editor', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Editor', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(8);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(8);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    await expect(page.locator('app-editor-basic-demo [role="textbox"]')).toHaveAttribute('contenteditable', 'true');
    await expect(page.locator('app-editor-readonly-demo [role="textbox"]')).toHaveAttribute('aria-readonly', 'true');
    await expect(page.locator('app-editor-readonly-demo [role="textbox"]')).toHaveAttribute('contenteditable', 'false');
    await expect(page.locator('app-editor-disabled-demo [role="textbox"]')).toHaveAttribute('aria-disabled', 'true');

    await expect(page.locator('app-editor-signal-forms-demo')).toContainText('Signal Forms');
    await expect(page.locator('app-editor-template-driven-demo')).toContainText('Template');
    await expect(page.locator('app-editor-reactive-forms-demo')).toContainText('Reactive');
    await expect(page.locator('app-editor-accessibility-demo [role="toolbar"]')).toBeVisible();

    expect(errors).toEqual([]);
  });
});
