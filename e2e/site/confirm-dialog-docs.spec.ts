import { expect, test, type Page } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-position',
  'example-template',
  'example-headless',
  'example-declarative',
  'example-behavior',
  'example-draggable',
  'example-accessibility',
];

async function closeWithEscape(page: Page): Promise<void> {
  await page.keyboard.press('Escape');
  await expect(page.getByRole('alertdialog')).toHaveCount(0);
}

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('ConfirmDialog docs page', () => {
  // @scenario OVL-029.S1
  test('OVL-029.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/confirm-dialog', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'ConfirmDialog', level: 1 })).toBeVisible();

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
      const demo = page.locator(`app-confirm-dialog-${slug}-demo`);
      await expect(demo).toHaveCount(1);
      await expect(demo.getByRole('button').first()).toBeVisible();
    }

    const viewport = page.viewportSize()!;
    const dialog = page.getByRole('alertdialog');

    // Basic: accept and reject resolve the result.
    const basic = page.locator('app-confirm-dialog-basic-demo');
    await basic.scrollIntoViewIfNeeded();
    const basicResult = basic.getByTestId('confirm-basic-result');
    await basic.getByRole('button', { name: 'Delete file' }).click();
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'Delete' }).click();
    await expect(dialog).toHaveCount(0);
    await expect(basicResult).toHaveText('Result: accepted');
    await basic.getByRole('button', { name: 'Delete file' }).click();
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'Cancel' }).click();
    await expect(dialog).toHaveCount(0);
    await expect(basicResult).toHaveText('Result: rejected');

    // Position: opens at the chosen edge.
    const position = page.locator('app-confirm-dialog-position-demo');
    await position.scrollIntoViewIfNeeded();
    await position.getByRole('button', { name: 'Top', exact: true }).click();
    await expect(dialog).toBeVisible();
    await expect.poll(async () => (await dialog.boundingBox())!.y).toBeLessThan(80);
    await closeWithEscape(page);
    await position.getByRole('button', { name: 'Bottom', exact: true }).click();
    await expect(dialog).toBeVisible();
    await expect
      .poll(async () => {
        const box = (await dialog.boundingBox())!;
        return box.y + box.height;
      })
      .toBeGreaterThan(viewport.height - 80);
    await closeWithEscape(page);

    // Template: custom message and button icons.
    const template = page.locator('app-confirm-dialog-template-demo');
    await template.scrollIntoViewIfNeeded();
    await template.getByRole('button', { name: 'Publish release' }).click();
    await expect(dialog).toBeVisible();
    await expect(dialog.getByTestId('confirm-template-message')).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Publish' }).locator('med-icon[data-icon="check"]')).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Not yet' }).locator('med-icon[data-icon="x-mark"]')).toBeVisible();
    await closeWithEscape(page);

    // Headless: closes from its own button.
    const headless = page.locator('app-confirm-dialog-headless-demo');
    await headless.scrollIntoViewIfNeeded();
    await headless.getByRole('button', { name: 'Rate MedraUi' }).click();
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'Maybe later' }).click();
    await expect(dialog).toHaveCount(0);

    // Declarative: the host's message template renders.
    const declarative = page.locator('app-confirm-dialog-declarative-demo');
    await declarative.scrollIntoViewIfNeeded();
    await declarative.getByRole('button', { name: 'Leave workspace' }).click();
    await expect(dialog).toBeVisible();
    await expect(dialog.getByTestId('confirm-declarative-message')).toBeVisible();
    await dialog.getByRole('button', { name: 'Stay' }).click();
    await expect(dialog).toHaveCount(0);

    // Behavior: Escape and a backdrop click keep it open.
    const behavior = page.locator('app-confirm-dialog-behavior-demo');
    await behavior.scrollIntoViewIfNeeded();
    await behavior.getByRole('button', { name: 'Close editor' }).click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
    await expect(dialog).toBeVisible();
    await expect(page.locator('.cdk-overlay-backdrop')).toHaveCount(1);
    await page.mouse.click(20, 20);
    await page.waitForTimeout(300);
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'Keep editing' }).click();
    await expect(dialog).toHaveCount(0);

    // Draggable: moves with its header.
    const draggable = page.locator('app-confirm-dialog-draggable-demo');
    await draggable.scrollIntoViewIfNeeded();
    await draggable.getByRole('button', { name: 'Open draggable' }).click();
    await expect(dialog).toBeVisible();
    const before = (await dialog.boundingBox())!;
    const heading = dialog.getByRole('heading').first();
    const headingBox = (await heading.boundingBox())!;
    await page.mouse.move(headingBox.x + 10, headingBox.y + headingBox.height / 2);
    await page.mouse.down();
    await page.mouse.move(headingBox.x + 60, headingBox.y + headingBox.height / 2, { steps: 5 });
    await page.mouse.move(headingBox.x + 110, headingBox.y + headingBox.height / 2 + 40, { steps: 5 });
    await page.mouse.up();
    const after = (await dialog.boundingBox())!;
    expect(after.x - before.x).toBeGreaterThan(80);
    expect(after.y - before.y).toBeGreaterThan(20);
    await closeWithEscape(page);

    // Accessibility: an alertdialog named by its header and described by its message.
    const accessibility = page.locator('app-confirm-dialog-accessibility-demo');
    await accessibility.scrollIntoViewIfNeeded();
    const trigger = accessibility.getByRole('button', { name: 'Remove member' });
    await trigger.click();
    const named = page.getByRole('alertdialog', { name: 'Remove member' });
    await expect(named).toBeVisible();
    await expect(named).toHaveAttribute('aria-modal', 'true');
    await expect(named).toHaveAccessibleDescription('Alex will lose access to this project.');
    await expect(named.getByRole('button', { name: 'Keep' })).toBeFocused();
    await closeWithEscape(page);
    await expect(trigger).toBeFocused();

    expect(errors).toEqual([]);
  });
});
