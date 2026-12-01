import { expect, test, type Page } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-severity',
  'example-position',
  'example-multiple',
  'example-life',
  'example-template',
  'example-headless',
  'example-duplicates',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

/** The toast stack (one per `<med-toast>` host) that currently shows `text`. */
function stackWith(page: Page, text: string) {
  return page.locator('med-toast-container').filter({ hasText: text });
}

test.describe('Toast docs page', () => {
  // @scenario OVL-035.S1
  test('OVL-035.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration|\[med-icon\]/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/toast', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Toast', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-toast-${slug}-demo`)).toHaveCount(1);
    }

    // Basic: a summary and a detail.
    await page.locator('app-toast-basic-demo').getByRole('button', { name: 'Show toast' }).click();
    const basic = stackWith(page, 'Changes saved');
    await expect(basic.locator('med-message')).toHaveCount(1);
    await expect(basic).toContainText('Your profile is up to date.');

    // Severity: six severities.
    const severityDemo = page.locator('app-toast-severity-demo');
    for (const name of ['Info', 'Success', 'Warn', 'Danger', 'Secondary', 'Contrast']) {
      await severityDemo.getByRole('button', { name, exact: true }).click();
    }
    const severity = stackWith(page, 'Severity: info');
    await expect(severity.locator('med-message')).toHaveCount(6);
    for (const name of ['info', 'success', 'warn', 'danger', 'secondary', 'contrast']) {
      await expect(severity).toContainText(`Severity: ${name}`);
    }

    // Position: two corners at once.
    const positionDemo = page.locator('app-toast-position-demo');
    await positionDemo.getByRole('button', { name: 'Top left' }).click();
    await positionDemo.getByRole('button', { name: 'Bottom right' }).click();
    const topLeft = (await stackWith(page, 'Shown at top left').boundingBox())!;
    const bottomRight = (await stackWith(page, 'Shown at bottom right').boundingBox())!;
    expect(topLeft.x).toBeLessThan(400);
    expect(topLeft.y).toBeLessThan(200);
    expect(bottomRight.x + bottomRight.width).toBeGreaterThan(880);
    expect(bottomRight.y + bottomRight.height).toBeGreaterThan(600);

    // Multiple: three toasts from one click.
    await page.locator('app-toast-multiple-demo').getByRole('button', { name: 'Show three' }).click();
    const multiple = stackWith(page, 'Step 1 of 3');
    await expect(multiple.locator('med-message')).toHaveCount(3);

    // Life: the sticky toast stays, and the timed one stays while hovered.
    const lifeDemo = page.locator('app-toast-life-demo');
    await lifeDemo.getByRole('button', { name: 'Sticky' }).click();
    await lifeDemo.getByRole('button', { name: 'Two seconds' }).click();
    const timed = page.locator('med-message').filter({ hasText: 'Gone in two seconds' });
    await timed.hover();
    await page.waitForTimeout(3000);
    await expect(timed).toBeVisible();
    await page.mouse.move(640, 400);
    await expect(timed).toHaveCount(0, { timeout: 5000 });
    await expect(page.locator('med-message').filter({ hasText: 'Stays until closed' })).toBeVisible();

    // Template: a custom body whose button closes it.
    await page.locator('app-toast-template-demo').getByRole('button', { name: 'Show offer' }).click();
    const offer = page.locator('med-message').filter({ hasText: '3 items in your cart' });
    await expect(offer).toBeVisible();
    await offer.getByRole('button', { name: 'Check out' }).click();
    await expect(offer).toHaveCount(0);

    // Headless: custom content without the message chrome.
    await page.locator('app-toast-headless-demo').getByRole('button', { name: 'Upload' }).click();
    const headless = stackWith(page, 'Uploading report.pdf');
    await expect(headless).toBeVisible();
    await expect(headless.locator('med-message')).toHaveCount(0);

    // Duplicates: one toast after two clicks.
    const duplicatesDemo = page.locator('app-toast-duplicates-demo');
    await duplicatesDemo.getByRole('button', { name: 'Notify' }).click();
    await duplicatesDemo.getByRole('button', { name: 'Notify' }).click();
    await expect(stackWith(page, 'New comment on your post').locator('med-message')).toHaveCount(1);

    // Accessibility: a polite status and an assertive alert.
    const accessibilityDemo = page.locator('app-toast-accessibility-demo');
    await accessibilityDemo.getByRole('button', { name: 'Polite' }).click();
    await accessibilityDemo.getByRole('button', { name: 'Assertive' }).click();
    const polite = page.locator('med-message').filter({ hasText: 'Draft saved' });
    const assertive = page.locator('med-message').filter({ hasText: 'Payment failed' });
    await expect(polite).toHaveAttribute('role', 'status');
    await expect(polite).toHaveAttribute('aria-live', 'polite');
    await expect(assertive).toHaveAttribute('role', 'alert');
    await expect(assertive).toHaveAttribute('aria-live', 'assertive');

    expect(errors).toEqual([]);
  });
});
