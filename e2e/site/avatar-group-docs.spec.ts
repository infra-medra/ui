import { expect, type Locator, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-size',
  'example-overflow',
  'example-ring',
  'example-accessibility',
];

async function expectOverlappingAvatars(group: Locator, expectedCount: number): Promise<Locator> {
  const avatars = group.locator('med-avatar');
  await expect(avatars).toHaveCount(expectedCount);
  for (let i = 0; i < expectedCount; i++) {
    await expect(avatars.nth(i)).toBeVisible();
  }
  for (let i = 1; i < expectedCount; i++) {
    const prevBox = await avatars.nth(i - 1).boundingBox();
    const nextBox = await avatars.nth(i).boundingBox();
    expect(prevBox).not.toBeNull();
    expect(nextBox).not.toBeNull();
    expect(nextBox!.x).toBeGreaterThan(prevBox!.x);
    expect(nextBox!.x).toBeLessThan(prevBox!.x + prevBox!.width);
  }
  return avatars;
}

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('AvatarGroup docs page', () => {
  // @scenario FBK-024.S1
  test('FBK-024.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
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

    await page.goto('/docs/components/avatar-group', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'AvatarGroup', level: 1 })).toBeVisible();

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

      const demo = page.locator(`h2#${id} + app-prose + div > app-avatar-group-${slug}-demo`);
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

    // Basic: horizontally overlapping med-avatar children inside med-avatar-group.
    const basicDemo = page.locator('app-avatar-group-basic-demo');
    const basicGroup = basicDemo.locator('med-avatar-group');
    await expect(basicGroup).toHaveCount(1);
    await expectOverlappingAvatars(basicGroup, 4);

    // Size: sm circle (32px, rounded-full) and lg square (48px, rounded-md) avatar groups.
    const sizeDemo = page.locator('app-avatar-group-size-demo');
    const sizeGroups = sizeDemo.locator('med-avatar-group');
    await expect(sizeGroups).toHaveCount(2);
    const smSpans = sizeGroups.nth(0).locator('med-avatar > span');
    const lgSpans = sizeGroups.nth(1).locator('med-avatar > span');
    await expect(smSpans).toHaveCount(3);
    await expect(lgSpans).toHaveCount(3);
    const smRadii: number[] = [];
    for (let i = 0; i < 3; i++) {
      const span = smSpans.nth(i);
      await expect(span).toHaveClass(/\bsize-8\b/);
      await expect(span).toHaveClass(/\brounded-full\b/);
      const metrics = await span.evaluate((el) => ({
        height: el.getBoundingClientRect().height,
        borderRadius: Number.parseFloat(getComputedStyle(el).borderRadius),
      }));
      expect(metrics.height).toBe(32);
      smRadii.push(metrics.borderRadius);
    }
    for (let i = 0; i < 3; i++) {
      const span = lgSpans.nth(i);
      await expect(span).toHaveClass(/\bsize-12\b/);
      await expect(span).toHaveClass(/\brounded-md\b/);
      const metrics = await span.evaluate((el) => ({
        height: el.getBoundingClientRect().height,
        borderRadius: Number.parseFloat(getComputedStyle(el).borderRadius),
      }));
      expect(metrics.height).toBe(48);
      expect(metrics.borderRadius).toBeLessThan(smRadii[i]);
    }

    // Overflow: 4 avatars ending with +3 overflow tile.
    const overflowDemo = page.locator('app-avatar-group-overflow-demo');
    await expect(overflowDemo.locator('med-avatar-group')).toHaveCount(1);
    const overflowAvatars = overflowDemo.locator('med-avatar-group med-avatar');
    await expect(overflowAvatars).toHaveCount(4);
    const overflowLast = overflowAvatars.last();
    await expect(overflowLast).toBeVisible();
    await expect(overflowLast).toHaveText('+3');

    // Ring: compares overlap-only vs ring-separated avatars on med-avatar > span.
    const ringDemo = page.locator('app-avatar-group-ring-demo');
    const ringGroups = ringDemo.locator('med-avatar-group');
    await expect(ringGroups).toHaveCount(2);
    for (const [groupIndex, expectRing] of [
      [0, false],
      [1, true],
    ] as const) {
      const group = ringGroups.nth(groupIndex);
      await expectOverlappingAvatars(group, 3);
      const spans = group.locator('med-avatar > span');
      await expect(spans).toHaveCount(3);
      for (let i = 0; i < 3; i++) {
        const span = spans.nth(i);
        const boxShadow = await span.evaluate((el) => getComputedStyle(el).boxShadow);
        if (expectRing) {
          await expect(span).toHaveClass(/\bring-2\b/);
          expect(boxShadow).not.toBe('none');
        } else {
          await expect(span).not.toHaveClass(/\bring-2\b/);
          expect(boxShadow).toBe('none');
        }
      }
    }

    // Accessibility: role="group" with aria-label and role="img" + aria-label on overflow tile.
    const a11yDemo = page.locator('app-avatar-group-accessibility-demo');
    const a11yGroup = a11yDemo.locator('med-avatar-group[role="group"][aria-label]');
    await expect(a11yGroup).toHaveCount(1);
    await expect(a11yGroup).toBeVisible();
    const a11yOverflow = a11yGroup.locator('med-avatar[aria-label*="more"]');
    await expect(a11yOverflow).toHaveCount(1);
    await expect(a11yOverflow).toBeVisible();
    await expect(a11yOverflow).toContainText('+3');
    const a11yOverflowRole = a11yGroup.getByRole('img', { name: /3 more team members/i });
    await expect(a11yOverflowRole).toHaveCount(1);
    await expect(a11yOverflowRole).toBeVisible();

    // All demo images load locally without external pravatar.cc URLs or broken images.
    const imgs = page.locator('app-component-doc img');
    const imgCount = await imgs.count();
    expect(imgCount).toBeGreaterThan(0);
    for (let i = 0; i < imgCount; i++) {
      const img = imgs.nth(i);
      await expect(img).toBeVisible();
      const info = await img.evaluate((el: HTMLImageElement) => ({
        src: el.currentSrc || el.src,
        complete: el.complete,
        naturalWidth: el.naturalWidth,
      }));
      expect(info.src).not.toContain('pravatar.cc');
      expect(info.complete).toBe(true);
      expect(info.naturalWidth).toBeGreaterThan(0);
    }

    // No missing-icon placeholders or console errors.
    await expect(page.locator('app-component-doc med-icon svg rect[stroke-dasharray]')).toHaveCount(0);
    expect(missingIconWarnings).toEqual([]);
    expect(errors).toEqual([]);
  });
});
