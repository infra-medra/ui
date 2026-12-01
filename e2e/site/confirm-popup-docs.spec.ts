import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-template',
  'example-headless',
  'example-declarative',
  'example-focus',
  'example-behavior',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('ConfirmPopup docs page', () => {
  // @scenario OVL-030.S1
  test('OVL-030.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/confirm-popup', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'ConfirmPopup', level: 1 })).toBeVisible();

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
      const demo = page.locator(`app-confirm-popup-${slug}-demo`);
      await expect(demo).toHaveCount(1);
      await expect(demo.getByRole('button').first()).toBeVisible();
    }

    const popup = page.getByRole('alertdialog');

    // Basic: opens next to its trigger; accept and reject resolve the result.
    const basic = page.locator('app-confirm-popup-basic-demo');
    await basic.scrollIntoViewIfNeeded();
    const basicResult = basic.getByTestId('confirm-popup-basic-result');
    const basicTrigger = basic.getByRole('button', { name: 'Delete row' });
    await basicTrigger.click();
    await expect(popup).toBeVisible();
    const triggerBox = (await basicTrigger.boundingBox())!;
    const popupBox = (await popup.boundingBox())!;
    expect(Math.abs(popupBox.x - triggerBox.x)).toBeLessThan(40);
    expect(Math.abs(popupBox.y - (triggerBox.y + triggerBox.height))).toBeLessThan(40);
    await popup.getByRole('button', { name: 'Delete' }).click();
    await expect(popup).toHaveCount(0);
    await expect(basicResult).toHaveText('Result: accepted');
    await basicTrigger.click();
    await expect(popup).toBeVisible();
    await popup.getByRole('button', { name: 'Cancel' }).click();
    await expect(popup).toHaveCount(0);
    await expect(basicResult).toHaveText('Result: rejected');

    // Template: custom content and button icons.
    const template = page.locator('app-confirm-popup-template-demo');
    await template.scrollIntoViewIfNeeded();
    await template.getByRole('button', { name: 'Publish draft' }).click();
    await expect(popup).toBeVisible();
    await expect(popup.getByTestId('confirm-popup-template-content')).toBeVisible();
    await expect(popup.getByRole('button', { name: 'Publish' }).locator('med-icon[data-icon="check"]')).toBeVisible();
    await expect(popup.getByRole('button', { name: 'Not yet' }).locator('med-icon[data-icon="x-mark"]')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(popup).toHaveCount(0);

    // Headless: closes from its own button.
    const headless = page.locator('app-confirm-popup-headless-demo');
    await headless.scrollIntoViewIfNeeded();
    await headless.getByRole('button', { name: 'Move to archive' }).click();
    await expect(popup).toBeVisible();
    await popup.getByRole('button', { name: 'Cancel' }).click();
    await expect(popup).toHaveCount(0);
    await expect(headless.getByTestId('confirm-popup-headless-result')).toHaveText('Result: rejected');

    // Declarative: the host's content template renders.
    const declarative = page.locator('app-confirm-popup-declarative-demo');
    await declarative.scrollIntoViewIfNeeded();
    await declarative.getByRole('button', { name: 'Discard comment' }).click();
    await expect(popup).toBeVisible();
    await expect(popup.getByTestId('confirm-popup-declarative-content')).toBeVisible();
    await popup.getByRole('button', { name: 'Keep' }).click();
    await expect(popup).toHaveCount(0);

    // Focus: a single-button notice with focus on that button.
    const focus = page.locator('app-confirm-popup-focus-demo');
    await focus.scrollIntoViewIfNeeded();
    await focus.getByRole('button', { name: 'Export data' }).click();
    await expect(popup).toBeVisible();
    await expect(popup.getByRole('button')).toHaveCount(1);
    await expect(popup.getByRole('button', { name: 'Got it' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(popup).toHaveCount(0);

    // Behavior: Escape keeps it open.
    const behavior = page.locator('app-confirm-popup-behavior-demo');
    await behavior.scrollIntoViewIfNeeded();
    await behavior.getByRole('button', { name: 'Close editor' }).click();
    await expect(popup).toBeVisible();
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
    await expect(popup).toBeVisible();
    await popup.getByRole('button', { name: 'Keep editing' }).click();
    await expect(popup).toHaveCount(0);

    // Accessibility: a modal alertdialog described by its message, with trigger state and contained focus.
    const accessibility = page.locator('app-confirm-popup-accessibility-demo');
    await accessibility.scrollIntoViewIfNeeded();
    const trigger = accessibility.getByRole('button', { name: 'Remove member' });
    await trigger.click();
    await expect(popup).toBeVisible();
    await expect(popup).toHaveAttribute('aria-modal', 'true');
    await expect(popup).toHaveAccessibleDescription('Alex will lose access to this project.');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(trigger).toHaveAttribute('aria-controls', (await popup.getAttribute('id'))!);
    const keep = popup.getByRole('button', { name: 'Keep' });
    const remove = popup.getByRole('button', { name: 'Remove' });
    await expect(keep).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(remove).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(keep).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(remove).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(popup).toHaveCount(0);
    await expect(trigger).toBeFocused();
    await expect(trigger).not.toHaveAttribute('aria-expanded', 'true');

    expect(errors).toEqual([]);
  });
});
