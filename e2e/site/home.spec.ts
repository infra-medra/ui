import { expect, test } from '@playwright/test';

test.describe('Home landing page (HOM-001)', () => {
  // @scenario HOM-001.S1
  test('HOM-001.S1: renders hero, live workspace card, differentiators, accessibility band, category grid, and final CTA with valid routes and zero errors or overflow', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration|\[med-icon\]/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    await expect(page.getByRole('heading', { level: 1 })).toContainText('The Angular design system that ships with you');
    const getStartedLink = page.getByRole('link', { name: /Get started/i }).first();
    const browseComponentsLink = page.getByRole('link', { name: /Browse components/i }).first();
    await expect(getStartedLink).toHaveAttribute('href', '/docs');
    await expect(browseComponentsLink).toHaveAttribute('href', '/docs/components/button');

    // Live Workspace settings card & accessible names
    await expect(page.getByText('Workspace settings')).toBeVisible();
    await expect(page.getByRole('radiogroup', { name: 'Rating' })).toBeVisible();
    await expect(page.getByRole('radiogroup', { name: 'Plan' })).toBeVisible();
    await expect(page.getByRole('switch', { name: 'Dark mode' })).toBeVisible();
    await expect(page.locator('med-slider')).toBeVisible();
    await expect(page.locator('med-progress-bar')).toBeVisible();

    // Key sections + accessibility select + category links
    await expect(page.getByRole('heading', { name: /Everything a design system should give you/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Accessible by design/i })).toBeVisible();
    await expect(page.locator('med-select [role="combobox"]')).toBeVisible();
    await expect(page.getByRole('heading', { name: /Customize with the classes you already write/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Support you can see, not just promises/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /One library for the whole app/i })).toBeVisible();
    expect(await page.locator('a[href^="/docs/components/"]').count()).toBeGreaterThanOrEqual(5);
    await expect(page.getByRole('heading', { name: /Start building in five minutes/i })).toBeVisible();

    // Zero horizontal overflow on desktop
    const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(desktopOverflow).toBeLessThanOrEqual(0);

    // Zero horizontal overflow on mobile
    await page.setViewportSize({ width: 390, height: 844 });
    const mobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(mobileOverflow).toBeLessThanOrEqual(0);

    // Click-through navigation reaches real non-empty docs pages
    await page.setViewportSize({ width: 1280, height: 900 });
    await getStartedLink.click();
    await expect(page).toHaveURL(/\/docs$/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    await page.goto('/', { waitUntil: 'networkidle' });
    await page.getByRole('link', { name: /Browse components/i }).first().click();
    await expect(page).toHaveURL(/\/docs\/components\/button$/);
    await expect(page.getByRole('heading', { name: 'Button', level: 1 })).toBeVisible();

    expect(errors).toEqual([]);
  });

  // @scenario HOM-001.S2
  test('HOM-001.S2: install copy button, live Workspace controls, and bidirectional Dark mode sync work', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    const copyBtn = page.getByRole('button', { name: /Copy install command/i }).first();
    await expect(copyBtn).toContainText('Copy');
    await copyBtn.click();
    await expect(copyBtn).toContainText('Copied');

    const scaleOption = page.locator('med-select-button').getByRole('radio', { name: 'Scale' });
    await scaleOption.click();
    await expect(scaleOption).toHaveAttribute('aria-checked', 'true');
    await expect(page.locator('med-tag', { hasText: 'Scale' })).toBeVisible();

    await page.getByRole('button', { name: 'Save changes' }).click();
    await expect(page.locator('med-inline-message')).toContainText('Saved "acme-dashboard" (Scale, 64 GB).');

    // Bidirectional dark mode sync between Home ToggleSwitch and SiteHeader
    const darkSwitch = page.getByRole('switch', { name: 'Dark mode' });
    await darkSwitch.click();
    await expect(darkSwitch).toBeChecked();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await expect(page.locator('app-site-header')).toContainText('Light mode');

    await page.locator('app-site-header button', { hasText: 'Light mode' }).click();
    await expect(page.locator('html')).not.toHaveClass(/dark/);
    await expect(darkSwitch).not.toBeChecked();
  });
});
