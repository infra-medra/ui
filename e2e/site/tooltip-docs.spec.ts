import { expect, test, type Locator, type Page } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-template',
  'example-custom',
  'example-triggers',
  'example-timing',
  'example-auto-hide',
  'example-ellipsis',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

async function moveAway(page: Page): Promise<void> {
  await page.mouse.move(5, 795);
  await expect(page.getByRole('tooltip')).toHaveCount(0);
}

async function center(locator: Locator): Promise<{ x: number; y: number }> {
  const box = (await locator.boundingBox())!;
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}

test.describe('Tooltip docs page', () => {
  // @scenario OVL-031.S1
  test('OVL-031.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/tooltip', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Tooltip', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-tooltip-${slug}-demo`)).toHaveCount(1);
    }

    const tip = page.getByRole('tooltip');

    // Basic: one tooltip on each side of its button.
    const basic = page.locator('app-tooltip-basic-demo');
    await basic.scrollIntoViewIfNeeded();
    for (const side of ['Top', 'Bottom', 'Left', 'Right']) {
      const trigger = basic.getByRole('button', { name: side, exact: true });
      await trigger.hover();
      await expect(tip).toBeVisible();
      const t = (await trigger.boundingBox())!;
      const p = (await tip.boundingBox())!;
      if (side === 'Top') expect(p.y + p.height).toBeLessThanOrEqual(t.y + 1);
      if (side === 'Bottom') expect(p.y).toBeGreaterThanOrEqual(t.y + t.height - 1);
      if (side === 'Left') expect(p.x + p.width).toBeLessThanOrEqual(t.x + 1);
      if (side === 'Right') expect(p.x).toBeGreaterThanOrEqual(t.x + t.width - 1);
      await moveAway(page);
    }

    // Template: rich content from an ng-template.
    const template = page.locator('app-tooltip-template-demo');
    await template.scrollIntoViewIfNeeded();
    await template.getByRole('button', { name: 'Release info' }).hover();
    await expect(tip.getByTestId('tooltip-template-content')).toBeVisible();
    await moveAway(page);

    // Custom: a wider panel, moved down by its offset.
    const custom = page.locator('app-tooltip-custom-demo');
    await custom.scrollIntoViewIfNeeded();
    const customTrigger = custom.getByRole('button', { name: 'Wide tooltip' });
    await customTrigger.hover();
    await expect(tip).toBeVisible();
    const customBox = (await tip.boundingBox())!;
    const customTriggerBox = (await customTrigger.boundingBox())!;
    expect(customBox.width).toBeGreaterThan(250);
    expect(customBox.y - (customTriggerBox.y + customTriggerBox.height)).toBeGreaterThanOrEqual(18);
    await moveAway(page);

    // Triggers: focus-only tooltip on keyboard focus; none for the disabled one.
    const triggers = page.locator('app-tooltip-triggers-demo');
    await triggers.scrollIntoViewIfNeeded();
    const focusField = triggers.getByRole('textbox', { name: 'Username' });
    await focusField.hover();
    await page.waitForTimeout(400);
    await expect(tip).toHaveCount(0);
    await focusField.focus();
    await expect(tip).toBeVisible();
    await focusField.blur();
    await expect(tip).toHaveCount(0);
    await triggers.getByRole('button', { name: 'Disabled tooltip' }).hover();
    await page.waitForTimeout(400);
    await expect(tip).toHaveCount(0);
    await moveAway(page);

    // Timing: a delayed tooltip and one that hides itself while still hovered.
    const timing = page.locator('app-tooltip-timing-demo');
    await timing.scrollIntoViewIfNeeded();
    await timing.getByRole('button', { name: 'Delayed' }).hover();
    await page.waitForTimeout(200);
    await expect(tip).toHaveCount(0);
    await expect(tip).toBeVisible();
    await moveAway(page);
    await timing.getByRole('button', { name: 'Self-hiding' }).hover();
    await expect(tip).toBeVisible();
    await expect(tip).toHaveCount(0, { timeout: 4000 });
    await moveAway(page);

    // Auto Hide: the pointer can move onto the tooltip without closing it.
    const autoHide = page.locator('app-tooltip-auto-hide-demo');
    await autoHide.scrollIntoViewIfNeeded();
    await autoHide.getByRole('button', { name: 'Hoverable' }).hover();
    await expect(tip).toBeVisible();
    const onTip = await center(tip);
    await page.mouse.move(onTip.x, onTip.y, { steps: 3 });
    await page.waitForTimeout(600);
    await expect(tip).toBeVisible();
    await moveAway(page);

    // Ellipsis: only the truncated label gets a tooltip.
    const ellipsis = page.locator('app-tooltip-ellipsis-demo');
    await ellipsis.scrollIntoViewIfNeeded();
    await ellipsis.getByTestId('tooltip-ellipsis-short').hover();
    await page.waitForTimeout(400);
    await expect(tip).toHaveCount(0);
    await ellipsis.getByTestId('tooltip-ellipsis-long').hover();
    await expect(tip).toBeVisible();
    await moveAway(page);

    // Accessibility: the trigger keeps its own hint and gets it back after Escape.
    const accessibility = page.locator('app-tooltip-accessibility-demo');
    await accessibility.scrollIntoViewIfNeeded();
    const download = accessibility.getByRole('button', { name: 'Download report' });
    await expect(download).toHaveAttribute('aria-describedby', 'download-hint');
    await download.focus();
    await expect(tip).toBeVisible();
    const tipId = await tip.getAttribute('id');
    await expect(download).toHaveAttribute('aria-describedby', `download-hint ${tipId}`);
    await expect(download).toHaveAccessibleDescription(/PDF, about 2 MB/);
    await page.keyboard.press('Escape');
    await expect(tip).toHaveCount(0);
    await expect(download).toBeFocused();
    await expect(download).toHaveAttribute('aria-describedby', 'download-hint');

    expect(errors).toEqual([]);
  });
});
