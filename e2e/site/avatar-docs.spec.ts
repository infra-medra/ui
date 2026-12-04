import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-icon',
  'example-image',
  'example-badge',
  'example-shape',
  'example-sizes',
  'example-avatar-group',
  'example-template',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Avatar docs page', () => {
  // @scenario FBK-021.S1
  test('FBK-021.S1: every example section is reachable with prose, a working demo and a code block', async ({
    page,
  }) => {
    const errors: string[] = [];
    const iconWarnings: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.text().includes('[med-icon]')) {
        iconWarnings.push(msg.text());
      }
      if (/NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/avatar', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Avatar', level: 1 })).toBeVisible();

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
      await expect(page.locator(`h2#${id} + app-prose`)).toHaveCount(1);
      await expect(page.locator(`app-avatar-${slug}-demo`)).toHaveCount(1);
    }

    // API table includes the new icon input and #content template.
    await expect(page.locator('app-api-table')).toHaveCount(1);
    await expect(page.locator('app-api-table')).toContainText('icon');
    await expect(page.locator('app-api-table')).toContainText('#content');

    // Basic: label initials avatars.
    const basic = page.locator('app-avatar-basic-demo');
    const basicTexts = await basic.locator('med-avatar > span').allTextContents();
    expect(basicTexts.some((t) => /^[A-Z]{1,2}$/.test(t.trim()))).toBe(true);

    // Icon: custom icon avatars.
    const iconDemo = page.locator('app-avatar-icon-demo');
    expect(await iconDemo.locator('med-avatar med-icon i').count()).toBeGreaterThan(0);
    expect(await iconDemo.locator('med-avatar med-icon:not([name="fa-solid fa-user"]) i').count()).toBeGreaterThan(0);

    // Image: photo avatar loads and broken-image avatar falls back.
    const imageDemo = page.locator('app-avatar-image-demo');
    const loadedImgs = imageDemo.locator('med-avatar img');
    await expect
      .poll(async () => {
        const widths = await loadedImgs.evaluateAll((els) =>
          els.map((el) => (el as HTMLImageElement).naturalWidth),
        );
        return widths.some((w) => w > 0);
      })
      .toBe(true);
    const imageAvatars = await imageDemo.locator('med-avatar').count();
    expect(imageAvatars).toBeGreaterThan(await loadedImgs.count());
    await expect(imageDemo).toContainText('CR');
    expect(await imageDemo.locator('med-avatar med-icon i').count()).toBeGreaterThan(0);

    // Badge: avatars wrapped with med-overlay-badge.
    const badgeDemo = page.locator('app-avatar-badge-demo');
    expect(await badgeDemo.locator('med-overlay-badge med-avatar').count()).toBeGreaterThan(0);

    // Shape: circle and square avatars.
    const shapeDemo = page.locator('app-avatar-shape-demo');
    expect(await shapeDemo.locator('med-avatar > span.rounded-full').count()).toBeGreaterThan(0);
    expect(await shapeDemo.locator('med-avatar > span.rounded-md').count()).toBeGreaterThan(0);

    // Sizes: sm, default, lg, xl avatars.
    const sizesDemo = page.locator('app-avatar-sizes-demo');
    for (const sizeClass of ['size-8', 'size-10', 'size-12', 'size-16']) {
      await expect(sizesDemo.locator(`med-avatar > span.${sizeClass}`)).toHaveCount(1);
    }

    // AvatarGroup: overlapping avatars inside med-avatar-group.
    const groupDemo = page.locator('app-avatar-avatar-group-demo');
    const groupAvatars = groupDemo.locator('med-avatar-group med-avatar');
    expect(await groupAvatars.count()).toBeGreaterThanOrEqual(2);
    const firstBox = (await groupAvatars.nth(0).boundingBox())!;
    const secondBox = (await groupAvatars.nth(1).boundingBox())!;
    expect(secondBox.x).toBeLessThan(firstBox.x + firstBox.width);

    // Template: custom projected content inside avatar without image or icon.
    const templateDemo = page.locator('app-avatar-template-demo');
    const templateAvatar = templateDemo.locator('med-avatar').first();
    await expect(templateAvatar).toBeVisible();
    expect((await templateAvatar.textContent())?.trim().length).toBeGreaterThan(0);
    await expect(templateAvatar.locator('img')).toHaveCount(0);
    await expect(templateAvatar.locator('med-icon')).toHaveCount(0);

    // Accessibility: labeled vs decorative avatars.
    const a11yDemo = page.locator('app-avatar-accessibility-demo');
    const labeledCount = await a11yDemo
      .locator('med-avatar > span[aria-label], med-avatar img[alt]:not([alt=""])')
      .count();
    expect(labeledCount).toBeGreaterThan(0);
    expect(await a11yDemo.locator('med-avatar > span[aria-hidden="true"]').count()).toBeGreaterThan(0);

    // No missing-icon placeholder anywhere on the page.
    expect(await page.locator('app-component-doc med-icon i').count()).toBeGreaterThan(0);
    await expect(page.locator('app-component-doc med-icon svg rect[stroke-dasharray]')).toHaveCount(0);
    expect(iconWarnings).toEqual([]);
    expect(errors).toEqual([]);
  });
});
