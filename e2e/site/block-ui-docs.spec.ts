import { expect, test } from '@playwright/test';

const SECTION_IDS = ['example-basic', 'example-target', 'example-full-screen', 'example-template', 'example-accessibility'];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('BlockUI docs page', () => {
  // @scenario OVL-036.S1
  test('OVL-036.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/block-ui', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'BlockUI', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-block-ui-${slug}-demo`)).toHaveCount(1);
    }

    // Basic: blocks and unblocks its panel.
    const basic = page.locator('app-block-ui-basic-demo');
    const basicMask = basic.locator('med-block-ui > [role="status"]');
    await expect(basicMask).toHaveCount(0);
    await basic.getByRole('button', { name: 'Block' }).click();
    await expect(basicMask).toBeVisible();
    await expect(basic.locator('med-block-ui > div').first()).toHaveAttribute('inert', '');
    await basic.getByRole('button', { name: 'Unblock' }).click();
    await expect(basicMask).toHaveCount(0);

    // Target: an external card that can no longer be focused.
    const target = page.locator('app-block-ui-target-demo');
    const card = target.getByTestId('block-target-card');
    const inside = card.getByRole('button', { name: 'View details' });
    await target.getByRole('button', { name: 'Block card' }).click();
    await expect(card).toHaveAttribute('inert', '');
    await expect(card).toHaveAttribute('aria-busy', 'true');
    await expect(card.locator('[role="status"]').first()).toBeVisible();
    await inside.evaluate((el: HTMLElement) => el.focus());
    expect(await inside.evaluate((el) => document.activeElement === el)).toBe(false);

    // Full Screen: covers the page, then unblocks itself.
    await page.locator('app-block-ui-full-screen-demo').getByRole('button', { name: 'Block the page for 2 seconds' }).click();
    const backdrop = page.locator('.cdk-overlay-backdrop');
    await expect(backdrop).toBeVisible();
    const box = (await backdrop.boundingBox())!;
    expect(box.width).toBeGreaterThanOrEqual(1270);
    expect(box.height).toBeGreaterThanOrEqual(790);
    await expect(page.locator('body')).toHaveAttribute('aria-busy', 'true');
    await expect(page.locator('.cdk-overlay-pane [role="status"]').first()).toBeVisible();
    await expect(backdrop).toHaveCount(0, { timeout: 6000 });
    expect(await page.locator('body').getAttribute('aria-busy')).toBeNull();

    // Template: custom mask content.
    await expect(page.locator('app-block-ui-template-demo med-block-ui > [role="status"]')).toContainText('Uploading 3 files');

    // Accessibility: a busy region with a labelled mask.
    const a11y = page.locator('app-block-ui-accessibility-demo');
    await expect(a11y.getByRole('status', { name: 'Saving profile' })).toBeVisible();
    await expect(a11y.locator('med-block-ui > div').first()).toHaveAttribute('aria-busy', 'true');

    expect(errors).toEqual([]);
  });
});
