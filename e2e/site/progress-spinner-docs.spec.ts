import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-severity',
  'example-sizes',
  'example-custom',
  'example-determinate',
  'example-dynamic',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('ProgressSpinner docs page', () => {
  // @scenario FBK-019.S1
  test('FBK-019.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/progress-spinner', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'ProgressSpinner', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-progress-spinner-${slug}-demo`)).toHaveCount(1);
    }

    // Basic: a spinning status.
    const basic = page.locator('app-progress-spinner-basic-demo').getByRole('status', { name: 'Loading' });
    await expect(basic).toBeVisible();
    await expect(basic).not.toHaveCSS('animation-name', 'none');

    // Severity: five colors.
    const colors = await page
      .locator('app-progress-spinner-severity-demo svg')
      .evaluateAll((els) => els.map((el) => getComputedStyle(el).color));
    expect(colors).toHaveLength(5);
    expect(new Set(colors).size).toBe(5);

    // Sizes: three increasing sizes.
    const widths = await page
      .locator('app-progress-spinner-sizes-demo svg')
      .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().width));
    expect(widths).toHaveLength(3);
    expect(widths[0]).toBeLessThan(widths[1]);
    expect(widths[1]).toBeLessThan(widths[2]);

    // Custom: thicker, faster, with a filled background.
    const custom = page.locator('app-progress-spinner-custom-demo svg');
    await expect(custom).toHaveCSS('animation-duration', '0.5s');
    await expect(custom.locator('circle[stroke-width="8"]')).toHaveCount(2);
    await expect(custom.locator('circle[fill="#e2e8f0"]')).toHaveCount(1);

    // Determinate: a still arc with its value in the center.
    const determinate = page.locator('app-progress-spinner-determinate-demo').getByRole('progressbar');
    await expect(determinate).toHaveAttribute('aria-valuenow', '65');
    await expect(determinate).toHaveCSS('animation-name', 'none');
    await expect(determinate.locator('text')).toHaveText('65%');

    // Dynamic: reaches 100, then restarts.
    const dynamic = page.locator('app-progress-spinner-dynamic-demo');
    const dynamicBar = dynamic.getByRole('progressbar');
    await expect(dynamicBar).toHaveAttribute('aria-valuenow', '100', { timeout: 15_000 });
    await dynamic.getByRole('button', { name: 'Restart' }).click();
    await expect(dynamicBar).not.toHaveAttribute('aria-valuenow', '100');

    // Accessibility: named by its visible text.
    const named = page.locator('app-progress-spinner-accessibility-demo').getByRole('status', { name: 'Saving your changes' });
    await expect(named).toBeVisible();
    expect(await named.getAttribute('aria-label')).toBeNull();

    expect(errors).toEqual([]);
  });
});
