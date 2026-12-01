import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-dynamic',
  'example-indeterminate',
  'example-steps',
  'example-template',
  'example-severity',
  'example-sizes',
  'example-color',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('ProgressBar docs page', () => {
  // @scenario FBK-018.S1
  test('FBK-018.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/progress-bar', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'ProgressBar', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-progress-bar-${slug}-demo`)).toHaveCount(1);
    }

    // Basic: the value inside the fill.
    const basicFill = page.locator('app-progress-bar-basic-demo [role="progressbar"] > div').first();
    await expect(basicFill).toHaveText('50%');

    // Dynamic: reaches 100, then restarts.
    const dynamic = page.locator('app-progress-bar-dynamic-demo');
    const dynamicBar = dynamic.getByRole('progressbar');
    await expect(dynamicBar).toHaveAttribute('aria-valuenow', '100', { timeout: 15_000 });
    await dynamic.getByRole('button', { name: 'Restart' }).click();
    await expect(dynamicBar).not.toHaveAttribute('aria-valuenow', '100');

    // Indeterminate: no value.
    const indeterminate = page.locator('app-progress-bar-indeterminate-demo').getByRole('progressbar');
    await expect(indeterminate).toBeVisible();
    expect(await indeterminate.getAttribute('aria-valuenow')).toBeNull();

    // Steps: one step per click.
    const steps = page.locator('app-progress-bar-steps-demo');
    const stepsBar = steps.getByRole('progressbar');
    await expect(stepsBar).toHaveAttribute('aria-valuenow', '25');
    await steps.getByRole('button', { name: 'Next' }).click();
    await expect(stepsBar).toHaveAttribute('aria-valuenow', '50');
    await expect(steps).toContainText('Step 2 of 4');

    // Template: a custom label.
    await expect(page.locator('app-progress-bar-template-demo').getByTestId('progress-template-label')).toHaveText('60 of 100 files');

    // Severity: five colored bars, each a different color.
    const severityFills = page.locator('app-progress-bar-severity-demo [role="progressbar"] > div');
    await expect(severityFills).toHaveCount(5);
    const colors = await severityFills.evaluateAll((els) => els.map((el) => getComputedStyle(el).backgroundColor));
    expect(new Set(colors).size).toBe(5);

    // Sizes: three increasing heights.
    const heights = await page
      .locator('app-progress-bar-sizes-demo [role="progressbar"]')
      .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().height));
    expect(heights).toHaveLength(3);
    expect(heights[0]).toBeLessThan(heights[1]);
    expect(heights[1]).toBeLessThan(heights[2]);

    // Color: a custom fill color.
    const colorFill = page.locator('app-progress-bar-color-demo [role="progressbar"] > div').first();
    await expect(colorFill).toHaveCSS('background-color', 'rgb(124, 58, 237)');

    // Accessibility: named by its visible heading.
    const named = page.locator('app-progress-bar-accessibility-demo').getByRole('progressbar', { name: 'Uploading photos' });
    await expect(named).toBeVisible();
    expect(await named.getAttribute('aria-label')).toBeNull();

    expect(errors).toEqual([]);
  });
});
