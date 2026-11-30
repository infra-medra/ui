import { expect, test, type Page } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-position',
  'example-full-screen',
  'example-responsive',
  'example-non-modal',
  'example-template',
  'example-headless',
  'example-behavior',
  'example-accessibility',
];

async function closeWithEscape(page: Page): Promise<void> {
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
}

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Drawer docs page', () => {
  // @scenario OVL-026.S1
  test('OVL-026.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/drawer', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Drawer', level: 1 })).toBeVisible();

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
      const demo = page.locator(`app-drawer-${slug}-demo`);
      await expect(demo).toHaveCount(1);
      await expect(demo.getByRole('button').first()).toBeVisible();
    }

    const viewport = page.viewportSize()!;
    const dialog = page.getByRole('dialog');

    // Basic: opens and closes.
    const basic = page.locator('app-drawer-basic-demo');
    await basic.getByRole('button', { name: 'Open drawer' }).click();
    await expect(dialog).toBeVisible();
    await closeWithEscape(page);

    // Position: each edge.
    const position = page.locator('app-drawer-position-demo');
    for (const edge of ['Left', 'Right', 'Top', 'Bottom'] as const) {
      await position.getByRole('button', { name: edge, exact: true }).click();
      await expect(dialog).toBeVisible();
      await expect
        .poll(async () => {
          const box = (await dialog.boundingBox())!;
          switch (edge) {
            case 'Left':
              return Math.round(box.x) === 0 && Math.round(box.height) === viewport.height;
            case 'Right':
              return Math.round(box.x + box.width) === viewport.width && Math.round(box.height) === viewport.height;
            case 'Top':
              return Math.round(box.y) === 0 && Math.round(box.width) === viewport.width;
            case 'Bottom':
              return Math.round(box.y + box.height) === viewport.height && Math.round(box.width) === viewport.width;
          }
        })
        .toBe(true);
      await closeWithEscape(page);
    }

    // Full Screen: covers the viewport.
    const fullScreen = page.locator('app-drawer-full-screen-demo');
    await fullScreen.getByRole('button', { name: 'Open full screen' }).click();
    await expect(dialog).toBeVisible();
    await expect
      .poll(async () => {
        const box = (await dialog.boundingBox())!;
        return [Math.round(box.x), Math.round(box.y), Math.round(box.width), Math.round(box.height)];
      })
      .toEqual([0, 0, viewport.width, viewport.height]);
    await closeWithEscape(page);

    // Responsive: wider than the default panel but narrower than a wide viewport.
    const responsive = page.locator('app-drawer-responsive-demo');
    await responsive.getByRole('button', { name: 'Sign in' }).click();
    await expect(dialog).toBeVisible();
    const responsiveBox = (await dialog.boundingBox())!;
    expect(responsiveBox.width).toBeGreaterThan(384);
    expect(responsiveBox.width).toBeLessThan(viewport.width);
    await expect(dialog.getByRole('textbox').first()).toBeVisible();
    await closeWithEscape(page);

    // Non-modal: no backdrop, the page stays usable.
    const nonModal = page.locator('app-drawer-non-modal-demo');
    await nonModal.getByRole('button', { name: 'Open non-modal drawer' }).click();
    await expect(dialog).toBeVisible();
    await expect(page.locator('.cdk-overlay-backdrop')).toHaveCount(0);
    await closeWithEscape(page);

    // Template: custom header, footer and close icon.
    const template = page.locator('app-drawer-template-demo');
    await template.getByRole('button', { name: 'Open account' }).click();
    await expect(dialog).toBeVisible();
    await expect(dialog.getByTestId('drawer-template-header')).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Log out' })).toBeVisible();
    const close = dialog.getByRole('button', { name: 'Close' });
    await expect(close.getByTestId('drawer-template-close-icon')).toBeVisible();
    await close.click();
    await expect(dialog).toHaveCount(0);

    // Headless: closes from its own button.
    const headless = page.locator('app-drawer-headless-demo');
    await headless.getByRole('button', { name: 'Open headless drawer' }).click();
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'Done' }).click();
    await expect(dialog).toHaveCount(0);

    // Behavior: a non-dismissible drawer ignores backdrop clicks but closes on Escape.
    const behavior = page.locator('app-drawer-behavior-demo');
    await behavior.getByRole('button', { name: 'Open checkout' }).click();
    await expect(dialog).toBeVisible();
    await expect(page.locator('.cdk-overlay-backdrop')).toHaveCount(1);
    await page.mouse.click(20, viewport.height / 2);
    await page.waitForTimeout(400);
    await expect(dialog).toBeVisible();
    await closeWithEscape(page);

    // Accessibility: a headerless drawer named by ariaLabel, with an expanded trigger.
    const accessibility = page.locator('app-drawer-accessibility-demo');
    const trigger = accessibility.getByRole('button', { name: 'Open filters' });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await trigger.click();
    await expect(page.getByRole('dialog', { name: 'Filters' })).toBeVisible();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const controls = await trigger.getAttribute('aria-controls');
    expect(controls).toBeTruthy();
    await expect(page.locator(`#${controls}`)).toBeVisible();
    await closeWithEscape(page);
    await expect(trigger).toBeFocused();

    expect(errors).toEqual([]);
  });
});
