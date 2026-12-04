import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-severity',
  'example-pill',
  'example-icon',
  'example-template',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Tag docs page', () => {
  // @scenario FBK-023.S1
  test('FBK-023.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    const missingIconWarnings: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      const text = msg.text();
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(text)) {
        errors.push(text);
      }
      if (/\[med-icon\].*not registered/i.test(text)) {
        missingIconWarnings.push(text);
      }
    });

    await page.goto('/docs/components/tag', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Tag', level: 1 })).toBeVisible();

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
      const prose = page.locator(`h2#${id} + app-prose`);
      await expect(prose).toHaveCount(1);
      await expect(prose).toBeVisible();
      expect((await prose.textContent())?.trim().length).toBeGreaterThan(0);

      const demo = page.locator(`h2#${id} + app-prose + div > app-tag-${slug}-demo`);
      await expect(demo).toHaveCount(1);
      await expect(demo).toBeVisible();

      const code = page.locator(`h2#${id} + app-prose + div + div > app-code-block pre code`);
      await expect(code).toHaveCount(1);
      await expect(code).toBeVisible();
      expect((await code.textContent())?.trim().length).toBeGreaterThan(0);
    }

    const apiTable = page.locator('#api-reference app-api-table');
    await expect(apiTable).toHaveCount(1);
    await expect(apiTable).toBeVisible();

    // Basic: renders value and projected tags with visible label text.
    const basicDemo = page.locator('app-tag-basic-demo');
    const basicTags = basicDemo.locator('med-tag');
    await expect(basicTags).toHaveCount(2);
    await expect(basicTags.nth(0)).toBeVisible();
    await expect(basicTags.nth(1)).toBeVisible();
    await expect(basicTags).toHaveText(['New', 'Projected']);

    // Severity: all six severities with distinct background colors and labels.
    const severityDemo = page.locator('app-tag-severity-demo');
    await expect(severityDemo.locator('med-tag')).toHaveText([
      'Primary',
      'Secondary',
      'Success',
      'Info',
      'Warn',
      'Danger',
    ]);
    const severitySpans = severityDemo.locator('med-tag > span');
    await expect(severitySpans).toHaveCount(6);
    for (let i = 0; i < 6; i++) {
      await expect(severitySpans.nth(i)).toBeVisible();
    }
    const severityColors = await severitySpans.evaluateAll((els) =>
      els.map((el) => getComputedStyle(el).backgroundColor),
    );
    expect(new Set(severityColors).size).toBe(6);

    // Pill: rounded-full pill tags across severities.
    const pillDemo = page.locator('app-tag-pill-demo');
    const pillSpans = pillDemo.locator('med-tag > span');
    await expect(pillSpans).toHaveCount(6);
    for (let i = 0; i < 6; i++) {
      await expect(pillSpans.nth(i)).toHaveClass(/rounded-full/);
    }

    // Icon: tags displaying mini med-icon icons alongside visible labels.
    const iconDemo = page.locator('app-tag-icon-demo');
    const iconTags = iconDemo.locator('med-tag');
    await expect(iconTags).toHaveCount(4);
    for (let i = 0; i < 4; i++) {
      await expect(iconTags.nth(i)).toBeVisible();
    }
    await expect(iconTags).toHaveText(['Success', 'Info', 'Warn', 'Danger']);
    const iconSvgs = iconDemo.locator('med-tag med-icon i');
    await expect(iconSvgs).toHaveCount(4);
    for (let i = 0; i < 4; i++) {
      await expect(iconSvgs.nth(i)).toBeVisible();
    }

    // Template: custom projected markup inside med-tag.
    const templateDemo = page.locator('app-tag-template-demo');
    const templateTags = templateDemo.locator('med-tag');
    await expect(templateTags).toHaveCount(2);
    await expect(templateTags.nth(0)).toBeVisible();
    await expect(templateTags.nth(0)).toContainText('Live');
    await expect(templateTags.nth(1)).toBeVisible();
    await expect(templateTags.nth(1)).toContainText('Release');
    await expect(templateTags.nth(1)).toContainText('v2.4');
    const templateIcons = templateDemo.locator('med-tag med-icon i');
    await expect(templateIcons).toHaveCount(1);
    await expect(templateIcons.first()).toBeVisible();
    await expect(templateDemo.locator('med-tag [data-testid="custom-status-dot"]')).toBeVisible();
    await expect(templateDemo.locator('med-tag [data-testid="custom-version-badge"]')).toBeVisible();

    // Accessibility: descriptive visible text labels and decorative icons hidden from assistive tech.
    const a11yDemo = page.locator('app-tag-accessibility-demo');
    const a11yTags = a11yDemo.locator('med-tag');
    await expect(a11yTags).toHaveCount(2);
    await expect(a11yTags.nth(0)).toBeVisible();
    await expect(a11yTags.nth(0)).toContainText('Verified');
    await expect(a11yTags.nth(1)).toBeVisible();
    await expect(a11yTags.nth(1)).toContainText('Beta');
    await expect(a11yDemo.locator('.sr-only')).toHaveCount(0);
    const a11yIcons = a11yDemo.locator('med-tag med-icon i');
    await expect(a11yIcons).toHaveCount(1);
    await expect(a11yIcons.first()).toBeVisible();
    await expect(a11yIcons.first()).toHaveAttribute('aria-hidden', 'true');

    // No missing-icon placeholders or console errors.
    await expect(page.locator('app-component-doc med-icon svg rect[stroke-dasharray]')).toHaveCount(0);
    expect(missingIconWarnings).toEqual([]);
    expect(errors).toEqual([]);
  });
});
