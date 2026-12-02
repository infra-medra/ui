import { expect, test, type Locator } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-horizontal',
  'example-custom',
  'example-scroll-to',
  'example-keyboard-step',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

function metrics(locator: Locator) {
  return locator.evaluate((el) => ({
    scrollTop: el.scrollTop,
    scrollLeft: el.scrollLeft,
    maxTop: el.scrollHeight - el.clientHeight,
    maxLeft: el.scrollWidth - el.clientWidth,
    scrollbarColor: getComputedStyle(el).scrollbarColor,
  }));
}

test.describe('ScrollPanel docs page', () => {
  // @scenario DAT-094.S1
  test('DAT-094.S1: every example section is reachable with prose, a working demo and a code block', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/scroll-panel', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'ScrollPanel', level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      const link = tocNav.locator(`a[href$="#${id}"]`);
      await expect(link).toBeVisible();
      await link.click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`h2#${id}`)).toBeInViewport();
    }

    // Each section's h2 is followed by its own prose, then its demo, then its code block.
    for (const id of SECTION_IDS) {
      const slug = id.replace('example-', '');
      await expect(page.locator(`h2#${id} + app-prose`)).toHaveCount(1);
      await expect(
        page.locator(`h2#${id} + app-prose + div > app-scroll-panel-${slug}-demo`),
      ).toHaveCount(1);
      await expect(page.locator(`h2#${id} + app-prose + div + div > app-code-block`)).toHaveCount(
        1,
      );
    }

    // Basic: a named region whose content overflows vertically.
    const basic = page
      .locator('app-scroll-panel-basic-demo')
      .getByRole('region', { name: 'Changelog' });
    await expect(basic).toBeVisible();
    const basicMetrics = await metrics(basic);
    expect(basicMetrics.maxTop).toBeGreaterThan(0);

    // Horizontal: the arrow keys scroll it sideways.
    const horizontal = page
      .locator('app-scroll-panel-horizontal-demo')
      .getByRole('region', { name: 'Featured products' });
    expect((await metrics(horizontal)).maxLeft).toBeGreaterThan(0);
    await horizontal.focus();
    await page.keyboard.press('ArrowRight');
    await expect.poll(async () => (await metrics(horizontal)).scrollLeft).toBeGreaterThan(0);

    // Custom: a scrollbar colored differently from the default one.
    const custom = page.locator('app-scroll-panel-custom-demo').getByRole('region');
    const customMetrics = await metrics(custom);
    expect(customMetrics.scrollbarColor).not.toBe(basicMetrics.scrollbarColor);

    // Scroll to: outside buttons move the panel to its bottom and back to its top.
    const scrollTo = page.locator('app-scroll-panel-scroll-to-demo');
    const log = scrollTo.getByRole('region', { name: 'Activity log' });
    await scrollTo.getByRole('button', { name: 'Scroll to bottom' }).click();
    await expect
      .poll(async () => {
        const m = await metrics(log);
        return m.scrollTop === m.maxTop && m.maxTop > 0;
      })
      .toBe(true);
    await scrollTo.getByRole('button', { name: 'Scroll to top' }).click();
    await expect.poll(async () => (await metrics(log)).scrollTop).toBe(0);

    // Keyboard step: ArrowDown scrolls by the step.
    const stepPanel = page
      .locator('app-scroll-panel-keyboard-step-demo')
      .getByRole('region', { name: 'Terms of service' });
    await stepPanel.focus();
    await page.keyboard.press('ArrowDown');
    await expect.poll(async () => (await metrics(stepPanel)).scrollTop).toBe(80);

    // Accessibility: a focusable region named by a visible heading.
    const accessibility = page.locator('app-scroll-panel-accessibility-demo');
    await expect(accessibility.getByRole('heading', { name: 'Meeting notes' })).toBeVisible();
    const notes = accessibility.getByRole('region', { name: 'Meeting notes' });
    await expect(notes).toHaveAttribute('aria-labelledby', /.+/);
    await expect(notes).toHaveAttribute('tabindex', '0');
    await notes.focus();
    await expect(notes).toBeFocused();

    expect(errors).toEqual([]);
  });
});
