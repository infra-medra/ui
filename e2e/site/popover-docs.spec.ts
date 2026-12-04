import { expect, test, type Page } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-controlled',
  'example-template',
  'example-position',
  'example-dismissable',
  'example-focus',
  'example-accessibility',
];

async function closeWithEscape(page: Page): Promise<void> {
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
}

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Popover docs page', () => {
  // @scenario OVL-028.S1
  test('OVL-028.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/popover', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Popover', level: 1 })).toBeVisible();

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
      const demo = page.locator(`app-popover-${slug}-demo`);
      await expect(demo).toHaveCount(1);
      await expect(demo.getByRole('button').first()).toBeVisible();
    }

    const dialog = page.getByRole('dialog');

    // Basic: focus lands on the first field of the form.
    const basic = page.locator('app-popover-basic-demo');
    await basic.scrollIntoViewIfNeeded();
    await basic.getByRole('button', { name: 'New folder' }).click();
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('textbox', { name: 'Folder name' })).toBeFocused();
    await dialog.getByRole('button', { name: 'Cancel' }).click();
    await expect(dialog).toHaveCount(0);
    // A dismissable popover closes on an outside click.
    await basic.getByRole('button', { name: 'New folder' }).click();
    await expect(dialog).toBeVisible();
    await page.locator('h2#example-basic').click();
    await expect(dialog).toHaveCount(0);

    // Controlled: the popover is anchored to the target, not to the button that opened it.
    const controlled = page.locator('app-popover-controlled-demo');
    await controlled.scrollIntoViewIfNeeded();
    const controlledButton = controlled.getByRole('button', { name: 'Show delivery details' });
    const target = controlled.getByTestId('popover-controlled-target');
    await controlledButton.click();
    await expect(dialog).toBeVisible();
    const targetBox = (await target.boundingBox())!;
    const buttonBox = (await controlledButton.boundingBox())!;
    const controlledBox = (await dialog.boundingBox())!;
    const alignedToTarget =
      Math.abs(controlledBox.x - targetBox.x) <= 2 ||
      Math.abs(controlledBox.x + controlledBox.width - (targetBox.x + targetBox.width)) <= 2;
    expect(alignedToTarget).toBe(true);
    expect(Math.abs(controlledBox.x - buttonBox.x)).toBeGreaterThan(40);
    await closeWithEscape(page);

    // Template: the #content template closes the popover from its own button.
    const template = page.locator('app-popover-template-demo');
    await template.scrollIntoViewIfNeeded();
    await template.getByRole('button', { name: 'Track flight' }).click();
    await expect(dialog).toBeVisible();
    await expect(dialog.getByTestId('popover-template-flight')).toBeVisible();
    await dialog.getByRole('button', { name: 'Done' }).click();
    await expect(dialog).toHaveCount(0);

    // Position: opens to the right of its trigger.
    const position = page.locator('app-popover-position-demo');
    await position.scrollIntoViewIfNeeded();
    const positionButton = position.getByRole('button', { name: 'Open to the right' });
    await positionButton.click();
    await expect(dialog).toBeVisible();
    const positionTrigger = (await positionButton.boundingBox())!;
    const positionBox = (await dialog.boundingBox())!;
    expect(positionBox.x).toBeGreaterThanOrEqual(positionTrigger.x + positionTrigger.width);
    await closeWithEscape(page);

    // Dismissable: an outside click keeps it open, Escape closes it.
    const dismissable = page.locator('app-popover-dismissable-demo');
    await dismissable.scrollIntoViewIfNeeded();
    await dismissable.getByRole('button', { name: 'Edit filters' }).click();
    await expect(dialog).toBeVisible();
    await page.locator('h2#example-dismissable').click();
    await page.waitForTimeout(300);
    await expect(dialog).toBeVisible();
    await closeWithEscape(page);

    // Focus: focusOnShow false keeps focus on the trigger.
    const focus = page.locator('app-popover-focus-demo');
    await focus.scrollIntoViewIfNeeded();
    const tip = focus.getByRole('button', { name: 'Show tip' });
    await tip.click();
    await expect(dialog).toBeVisible();
    await expect(tip).toBeFocused();
    await closeWithEscape(page);

    // Accessibility: the trigger reports aria-expanded and the dialog is named.
    const accessibility = page.locator('app-popover-accessibility-demo');
    await accessibility.scrollIntoViewIfNeeded();
    const teamTrigger = accessibility.getByRole('button', { name: 'Choose team' });
    await expect(teamTrigger).toHaveAttribute('aria-expanded', 'false');
    await teamTrigger.click();
    await expect(page.getByRole('dialog', { name: 'Assign to a team' })).toBeVisible();
    await expect(teamTrigger).toHaveAttribute('aria-expanded', 'true');
    await closeWithEscape(page);
    await expect(teamTrigger).toHaveAttribute('aria-expanded', 'false');
    await expect(teamTrigger).toBeFocused();

    expect(errors).toEqual([]);
  });
});
