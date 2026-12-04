import { expect, test } from '@playwright/test';

const GROUPS = [
  { label: 'Foundations', items: ['Overview'] },
  { label: 'Brand', items: ['Brand identity'] },
  {
    label: 'Design language',
    items: ['Color', 'Typography', 'Spacing', 'Shape & elevation', 'Motion', 'Iconography'],
  },
  { label: 'Theming', items: ['Design tokens', 'Theming & dark mode'] },
  { label: 'Principles', items: ['Accessibility', 'Forms', 'Overlays', 'Internationalization'] },
];

const SLUGS = [
  'overview',
  'brand-identity',
  'color',
  'typography',
  'spacing',
  'shape-elevation',
  'motion',
  'iconography',
  'design-tokens',
  'theming',
  'accessibility',
  'forms',
  'overlays',
  'i18n',
];

test.describe('Foundations section', () => {
  // FND-001.S1
  test('FND-001.S1: all Foundations routes render with grouped sidebar links', async ({ page }) => {
    await page.goto('/docs/foundations/overview');
    const sidebar = page.getByRole('navigation', { name: 'Sidebar' });

    for (const group of GROUPS) {
      await expect(sidebar.getByRole('button', { name: new RegExp(group.label, 'i') })).toBeVisible();
      for (const label of group.items) {
        await expect(sidebar.getByRole('link', { name: new RegExp(label, 'i') })).toBeVisible();
      }
    }

    for (const slug of SLUGS) {
      const response = await page.goto(`/docs/foundations/${slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflow).toBe(false);
    }
  });

  // SITE-015.S2
  test('SITE-015.S2: the design tokens page lists the brand and surface tokens by name', async ({ page }) => {
    await page.goto('/docs/foundations/design-tokens');
    const content = page.locator('main');

    await expect(content).toContainText('brand');
    await expect(content).toContainText('surface');
  });

  // DOC-001.S1
  test('DOC-001.S1: docs container is horizontally centered on wide viewports', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/docs/foundations/overview');

    const docsShell = page.getByTestId('docs-shell');
    await expect(docsShell).toBeVisible();

    const box = await docsShell.boundingBox();
    expect(box).not.toBeNull();
    const leftMargin = box!.x;
    const rightMargin = 1440 - (box!.x + box!.width);
    expect(Math.abs(leftMargin - rightMargin)).toBeLessThanOrEqual(2);
    expect(leftMargin).toBeGreaterThan(20);
    expect(box!.width).toBeLessThanOrEqual(1280);

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
  });

  // DOC-002.S1
  test('DOC-002.S1: remaining Foundations pages render structured sections and live examples', async ({ page }) => {
    const pages = [
      { slug: 'brand-identity', sections: ['#brand-mark', '#brand-palette', '#brand-type'] },
      { slug: 'design-tokens', sections: ['#tokens-architecture', '#tokens-color', '#tokens-other', '#tokens-usage'] },
      { slug: 'forms', sections: ['#forms-binding', '#forms-states', '#forms-a11y'] },
      { slug: 'overlays', sections: ['#overlays-types', '#overlays-service'] },
      { slug: 'i18n', sections: ['#i18n-locale', '#i18n-labels'] },
    ];

    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => consoleErrors.push(err.message));

    for (const item of pages) {
      const response = await page.goto(`/docs/foundations/${item.slug}`);
      expect(response?.status()).toBe(200);

      const h2Count = await page.locator('main article h2').count();
      expect(h2Count, `${item.slug} should have structured h2 sections`).toBeGreaterThanOrEqual(2);

      for (const selector of item.sections) {
        await expect(page.locator(selector)).toBeVisible();
      }
    }

    await page.goto('/docs/foundations/brand-identity');
    await expect(page.locator('main article img[src="/brand/lockup.svg"]')).toBeVisible();
    await expect(page.locator('main article img[src="/brand/lockup-inverted.svg"]')).toBeVisible();

    await page.goto('/docs/foundations/forms');
    await expect(page.locator('main article med-checkbox')).toBeVisible();

    await page.goto('/docs/foundations/overlays');
    await expect(page.locator('main article [data-testid="overlay-demo-trigger"]')).toBeVisible();

    await page.goto('/docs/foundations/i18n');
    await expect(page.locator('main article')).toContainText('pt-BR');

    expect(consoleErrors).toEqual([]);
  });
});
