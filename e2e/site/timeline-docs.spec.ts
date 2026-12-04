import { expect, test } from '@playwright/test';

const SECTION_IDS = ['example-basic', 'example-alignment', 'example-opposite', 'example-horizontal', 'example-custom', 'example-accessibility'];

test.describe('Timeline docs page', () => {
  test('DAT-086.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/timeline', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Timeline', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-timeline-${slug}-demo med-timeline`).first()).toBeVisible();
    }

    // Basic: an ordered list of the shipment events.
    const basic = page.locator('app-timeline-basic-demo');
    await expect(basic.locator('ol > li')).toHaveCount(4);
    await expect(basic.locator('ol > li').first()).toContainText('Order placed');

    // Alignment: left keeps markers at the start, right moves them to the end, alternate centers them.
    const alignment = page.locator('app-timeline-alignment-demo');
    for (const align of ['left', 'right', 'alternate']) {
      await expect(alignment.getByTestId(`timeline-align-${align}`).locator('ol > li')).toHaveCount(3);
    }
    const markerOffset = async (align: string, row: number): Promise<number> => {
      const list = alignment.getByTestId(`timeline-align-${align}`).locator('ol');
      const listBox = (await list.boundingBox())!;
      const markerBox = (await list.locator('> li').nth(row).locator('[data-timeline-separator]').boundingBox())!;
      return (markerBox.x + markerBox.width / 2 - listBox.x) / listBox.width;
    };
    expect(await markerOffset('left', 0)).toBeLessThan(0.15);
    expect(await markerOffset('right', 0)).toBeGreaterThan(0.85);
    for (const row of [0, 1, 2]) {
      const offset = await markerOffset('alternate', row);
      expect(offset).toBeGreaterThan(0.4);
      expect(offset).toBeLessThan(0.6);
    }

    // Opposite: timestamps render in the opposite column, before the marker.
    const opposite = page.locator('app-timeline-opposite-demo');
    await expect(opposite.locator('[data-timeline-opposite]').first()).toContainText('Mar 4');

    // Horizontal: the events sit side by side on one row.
    const horizontal = page.locator('app-timeline-horizontal-demo');
    await horizontal.scrollIntoViewIfNeeded();
    await expect(horizontal.locator('med-timeline')).toHaveCount(3);
    for (const index of [0, 1, 2]) {
      const row = horizontal.locator('med-timeline').nth(index).locator('ol > li');
      await expect(row).toHaveCount(4);
      const a = (await row.nth(0).boundingBox())!;
      const b = (await row.nth(1).boundingBox())!;
      expect(Math.abs(a.y - b.y)).toBeLessThan(2);
      expect(b.x).toBeGreaterThan(a.x + a.width - 2);
    }

    // Custom: icon markers and numbered steps from the template context.
    const custom = page.locator('app-timeline-custom-demo');
    await expect(custom.locator('[data-timeline-separator] med-icon')).toHaveCount(4);
    await expect(custom.getByTestId('timeline-custom-step').first()).toHaveText('Step 1 of 4');
    await expect(custom.getByTestId('timeline-custom-step').last()).toHaveText('Step 4 of 4');

    // Accessibility: the ordered list is named by the section's heading.
    const a11y = page.locator('app-timeline-accessibility-demo');
    await expect(a11y.getByRole('list', { name: 'Onboarding checklist' })).toBeVisible();
    await expect(a11y.getByRole('list', { name: 'Onboarding checklist' }).getByRole('listitem')).toHaveCount(4);

    expect(errors).toEqual([]);
  });
});
