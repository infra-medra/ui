import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-severity',
  'example-size',
  'example-overlay',
  'example-button',
  'example-dot',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Badge docs page', () => {
  // @scenario FBK-022.S1
  test('FBK-022.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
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

    await page.goto('/docs/components/badge', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Badge', level: 1 })).toBeVisible();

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

      const demo = page.locator(`h2#${id} + app-prose + div > app-badge-${slug}-demo`);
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

    // Basic: count/value badges.
    const basicDemo = page.locator('app-badge-basic-demo');
    const basicBadges = basicDemo.locator('med-badge');
    await expect(basicBadges).toHaveCount(4);
    await expect(basicBadges).toHaveText(['2', '8', '12', 'New']);

    // Severity: all six severities with distinct background colors.
    const severityDemo = page.locator('app-badge-severity-demo');
    const severitySpans = severityDemo.locator('med-badge > span');
    await expect(severitySpans).toHaveCount(6);
    for (let i = 0; i < 6; i++) {
      await expect(severitySpans.nth(i)).toBeVisible();
    }
    const severityColors = await severitySpans.evaluateAll((els) =>
      els.map((el) => getComputedStyle(el).backgroundColor),
    );
    expect(new Set(severityColors).size).toBe(6);

    // Size: sm, default, lg, xl badges with strictly increasing height.
    const sizeDemo = page.locator('app-badge-size-demo');
    const sizeBadges = sizeDemo.locator('med-badge');
    await expect(sizeBadges).toHaveCount(4);
    const sizeHeights = await sizeBadges.locator('> span').evaluateAll((els) =>
      els.map((el) => el.getBoundingClientRect().height),
    );
    expect(sizeHeights[0]).toBeLessThan(sizeHeights[1]);
    expect(sizeHeights[1]).toBeLessThan(sizeHeights[2]);
    expect(sizeHeights[2]).toBeLessThan(sizeHeights[3]);

    // Overlay: badges overlaid on icons via med-overlay-badge.
    const overlayDemo = page.locator('app-badge-overlay-demo');
    await expect(overlayDemo.locator('med-overlay-badge med-icon i')).toHaveCount(3);
    await expect(overlayDemo.locator('med-overlay-badge med-badge')).toHaveCount(3);
    // OverlayBadge applies `position: absolute` onto BadgeComponent's inner <span>,
    // leaving the <med-badge> host 0x0 while the positioned inner <span> is visible.
    const overlayBadgePills = overlayDemo.locator('med-overlay-badge med-badge > span');
    await expect(overlayBadgePills).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      await expect(overlayBadgePills.nth(i)).toBeVisible();
    }

    // Button: buttons with medButton badges.
    const buttonDemo = page.locator('app-badge-button-demo');
    await expect(buttonDemo.locator('button[medbutton]')).toHaveCount(2);
    const buttonBadges = buttonDemo.locator('button[medbutton] [data-med-button-badge]');
    await expect(buttonBadges).toHaveCount(2);
    await expect(buttonBadges.nth(0)).toBeVisible();
    await expect(buttonBadges.nth(1)).toBeVisible();
    await expect(buttonBadges).toHaveText(['8', '2']);
    const buttonBadgeColors = await buttonBadges.evaluateAll((els) =>
      els.map((el) => getComputedStyle(el).backgroundColor),
    );
    expect(new Set(buttonBadgeColors).size).toBe(2);

    // Dot: dot indicators with badgeDisabled hiding.
    const dotDemo = page.locator('app-badge-dot-demo');
    const dotBadges = dotDemo.locator('med-badge');
    await expect(dotBadges).toHaveCount(3);
    await expect(dotBadges.nth(0)).toBeVisible();
    await expect(dotBadges.nth(1)).toBeVisible();
    await expect(dotBadges.nth(2)).toBeHidden();
    const dotVisibleTexts = await dotDemo
      .locator('med-badge:not([hidden]) > span')
      .evaluateAll((els) =>
        els.map((el) =>
          Array.from(el.childNodes)
            .filter((node) => node.nodeType === Node.TEXT_NODE)
            .map((node) => node.textContent?.trim() ?? '')
            .join(''),
        ),
      );
    expect(dotVisibleTexts).toEqual(['', '']);

    // Accessibility: labeled dot badge (ariaLabel sr-only) alongside a decorative dot.
    const a11yDemo = page.locator('app-badge-accessibility-demo');
    const a11yBadges = a11yDemo.locator('med-badge');
    await expect(a11yBadges).toHaveCount(2);
    await expect(a11yBadges.nth(0)).toBeVisible();
    await expect(a11yBadges.nth(0).locator('.sr-only')).toHaveCount(1);
    await expect(a11yBadges.nth(0).locator('.sr-only')).toHaveText('Unread messages');
    await expect(a11yBadges.nth(1)).toBeVisible();
    await expect(a11yBadges.nth(1).locator('.sr-only')).toHaveCount(0);

    // No missing-icon placeholders or console warnings.
    expect(await page.locator('app-component-doc med-icon i').count()).toBeGreaterThan(0);
    await expect(page.locator('app-component-doc med-icon svg rect[stroke-dasharray]')).toHaveCount(0);
    expect(missingIconWarnings).toEqual([]);
    expect(errors).toEqual([]);
  });
});
