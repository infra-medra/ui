import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-severity',
  'example-size',
  'example-position',
  'example-dot',
  'example-hidden',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('OverlayBadge docs page', () => {
  // @scenario FBK-025.S1
  test('FBK-025.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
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

    await page.goto('/docs/components/overlay-badge', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'OverlayBadge', level: 1 })).toBeVisible();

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

      const demo = page.locator(`h2#${id} + app-prose + div > app-overlay-badge-${slug}-demo`);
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

    // Basic: overlays badges on an icon and an avatar.
    const basicDemo = page.locator('app-overlay-badge-basic-demo');
    await expect(basicDemo.locator('med-overlay-badge')).toHaveCount(2);
    await expect(basicDemo.locator('med-overlay-badge med-icon i')).toHaveCount(1);
    await expect(basicDemo.locator('med-overlay-badge med-avatar')).toHaveCount(1);
    await expect(basicDemo.locator('med-overlay-badge med-badge')).toHaveText(['5', '2']);

    // Severity: all six severities with distinct background colors.
    const severityDemo = page.locator('app-overlay-badge-severity-demo');
    const severitySpans = severityDemo.locator('med-overlay-badge med-badge > span');
    await expect(severitySpans).toHaveCount(6);
    for (let i = 0; i < 6; i++) {
      await expect(severitySpans.nth(i)).toBeVisible();
    }
    const severityColors = await severitySpans.evaluateAll((els) =>
      els.map((el) => getComputedStyle(el).backgroundColor),
    );
    expect(new Set(severityColors).size).toBe(6);

    // Size: sm, default, lg, xl with strictly increasing heights.
    const sizeDemo = page.locator('app-overlay-badge-size-demo');
    const sizeSpans = sizeDemo.locator('med-overlay-badge med-badge > span');
    await expect(sizeSpans).toHaveCount(4);
    const sizeHeights = await sizeSpans.evaluateAll((els) =>
      els.map((el) => el.getBoundingClientRect().height),
    );
    expect(sizeHeights[0]).toBeLessThan(sizeHeights[1]);
    expect(sizeHeights[1]).toBeLessThan(sizeHeights[2]);
    expect(sizeHeights[2]).toBeLessThan(sizeHeights[3]);

    // Position: all four corners verified by rendered coordinates.
    const positionDemo = page.locator('app-overlay-badge-position-demo');
    const positionHosts = positionDemo.locator('med-overlay-badge');
    await expect(positionHosts).toHaveCount(4);
    const expectedQuadrants = [
      { right: true, bottom: false }, // top-right
      { right: false, bottom: false }, // top-left
      { right: true, bottom: true }, // bottom-right
      { right: false, bottom: true }, // bottom-left
    ];
    for (let i = 0; i < 4; i++) {
      const hostBox = await positionHosts.nth(i).boundingBox();
      const badgeBox = await positionHosts.nth(i).locator('med-badge > span').boundingBox();
      expect(hostBox).not.toBeNull();
      expect(badgeBox).not.toBeNull();
      const hostCx = hostBox!.x + hostBox!.width / 2;
      const hostCy = hostBox!.y + hostBox!.height / 2;
      const badgeCx = badgeBox!.x + badgeBox!.width / 2;
      const badgeCy = badgeBox!.y + badgeBox!.height / 2;
      expect(badgeCx > hostCx).toBe(expectedQuadrants[i].right);
      expect(badgeCy > hostCy).toBe(expectedQuadrants[i].bottom);
    }

    // Dot: compact circular dot overlays without visible digit text.
    const dotDemo = page.locator('app-overlay-badge-dot-demo');
    const dotSpans = dotDemo.locator('med-overlay-badge med-badge > span');
    await expect(dotSpans).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      await expect(dotSpans.nth(i)).toBeVisible();
      expect((await dotSpans.nth(i).textContent())?.trim()).toBe('');
      const box = await dotSpans.nth(i).boundingBox();
      expect(box).not.toBeNull();
      expect(Math.abs(box!.width - box!.height)).toBeLessThanOrEqual(1);
      expect(box!.width).toBeLessThanOrEqual(12);
    }

    // Hidden: interactive toggle suppresses badge while keeping wrapped icon visible.
    const hiddenDemo = page.locator('app-overlay-badge-hidden-demo');
    await expect(hiddenDemo.locator('med-overlay-badge med-icon i')).toBeVisible();
    await expect(hiddenDemo.locator('med-overlay-badge med-badge')).toHaveCount(1);
    const toggleBtn = hiddenDemo.getByRole('button', { name: /toggle badge/i });
    await toggleBtn.click();
    await expect(hiddenDemo.locator('med-overlay-badge med-badge')).toHaveCount(0);
    await expect(hiddenDemo.locator('med-overlay-badge med-icon i')).toBeVisible();
    await toggleBtn.click();
    await expect(hiddenDemo.locator('med-overlay-badge med-badge')).toHaveCount(1);

    // Accessibility: badgeAriaLabel exposed in accessibility tree while raw digit is aria-hidden.
    const a11yDemo = page.locator('app-overlay-badge-accessibility-demo');
    const a11yBtn = a11yDemo.getByRole('button', { name: /5 unread notifications/i });
    await expect(a11yBtn).toHaveCount(1);
    await expect(a11yBtn).toBeVisible();
    await expect(a11yBtn.locator('med-badge [aria-hidden="true"]')).toHaveText('5');
    await expect(a11yBtn.locator('med-badge .sr-only')).toHaveText('5 unread notifications');

    // No missing-icon placeholders or console errors.
    await expect(page.locator('app-component-doc med-icon svg rect[stroke-dasharray]')).toHaveCount(0);
    expect(missingIconWarnings).toEqual([]);
    expect(errors).toEqual([]);
  });
});
