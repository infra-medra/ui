import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-controlled',
  'example-indicators',
  'example-position',
  'example-responsive',
  'example-full-screen',
  'example-navigator',
  'example-hover-event',
  'example-caption',
  'example-template',
  'example-autoplay',
  'example-accessibility',
];

test.describe('Galleria docs page', () => {
  test('renders relayout, all 12 PrimeNG parity sections, TOC links, prose, code blocks, and interactive demos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/galleria', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Galleria', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await expect(tocNav.locator(`a[href$="#${id}"]`)).toBeVisible();
    }

    await expect(page.locator('app-prose')).toHaveCount(13);
    await expect(page.locator('app-prose').first()).toBeVisible();
    await expect(page.locator('app-code-block')).toHaveCount(13);
    await expect(page.locator('app-code-block').first()).toBeVisible();

    const basicNext = page.locator('app-galleria-basic-demo button[aria-label="Next image"]');
    await expect(basicNext).toHaveClass(/rounded-full/);
    await expect(basicNext).toHaveClass(/backdrop-blur-md/);
    await basicNext.click();
    await expect(page.locator('app-galleria-basic-demo [role="tab"]').nth(1)).toHaveAttribute('aria-selected', 'true');

    const controlledDemo = page.locator('app-galleria-controlled-demo');
    await controlledDemo.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(controlledDemo.locator('[role="tab"]').nth(1)).toHaveAttribute('aria-selected', 'true');

    const indicatorsDemo = page.locator('app-galleria-indicators-demo');
    await indicatorsDemo.locator('[aria-label^="Go to image"]').nth(2).click();
    await expect(indicatorsDemo.locator('[aria-label^="Go to image"]').nth(2)).toHaveAttribute('aria-current', 'true');

    await expect(page.locator('app-galleria-position-demo med-galleria')).toHaveClass(/flex-row/);
    await expect(page.locator('app-galleria-responsive-demo [role="tablist"]')).toBeVisible();

    const fullScreenDemo = page.locator('app-galleria-full-screen-demo');
    await fullScreenDemo.getByRole('button', { name: 'Show', exact: true }).click();
    await expect(fullScreenDemo.locator('[data-galleria-fullscreen="true"]')).toBeVisible();
    await fullScreenDemo.locator('button[aria-label="Close"]').click();
    await expect(fullScreenDemo.locator('[data-galleria-fullscreen="true"]')).toBeHidden();

    await expect(page.locator('app-galleria-navigator-demo button[aria-label="Next image"]')).toHaveClass(/group-hover:opacity-100/);

    const hoverDemo = page.locator('app-galleria-hover-event-demo');
    await hoverDemo.locator('[aria-label^="Go to image"]').nth(1).hover();
    await expect(hoverDemo.locator('[aria-label^="Go to image"]').nth(1)).toHaveAttribute('aria-current', 'true');

    await expect(page.locator('app-galleria-caption-demo [data-slot="galleria-caption"]')).toBeVisible();
    await expect(page.locator('app-galleria-template-demo')).toContainText('Gallery Header');
    await expect(page.locator('app-galleria-autoplay-demo button[aria-label="Pause"]')).toBeVisible();

    const a11yTab = page.locator('app-galleria-accessibility-demo [role="tab"]').first();
    await a11yTab.focus();
    await a11yTab.press('ArrowRight');
    await expect(page.locator('app-galleria-accessibility-demo [role="tab"]').nth(1)).toHaveAttribute('aria-selected', 'true');

    expect(errors).toEqual([]);
  });
});
