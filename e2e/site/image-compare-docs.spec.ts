import { expect, type Locator, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-templates',
  'example-responsive',
  'example-controlled',
  'example-disabled',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

async function drag(
  page: import('@playwright/test').Page,
  root: Locator,
  from: number,
  to: number,
) {
  const box = (await root.boundingBox())!;
  const y = box.y + box.height / 2;
  await page.mouse.move(box.x + box.width * from, y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * to, y, { steps: 6 });
  await page.mouse.up();
}

test.describe('Image compare docs page', () => {
  // @scenario CNT-111.S1
  test('CNT-111.S1: every example section is reachable with prose, a working demo and a code block', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/image-compare', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    const tocNav = page.locator('nav[aria-label="On this page"]');
    for (const id of SECTION_IDS) {
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      const link = tocNav.locator(`a[href$="#${id}"]`);
      await expect(link).toBeVisible();
      await link.click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`h2#${id}`)).toBeInViewport();
    }

    for (const id of SECTION_IDS) {
      const slug = id.replace('example-', '');
      await expect(page.locator(`h2#${id} + app-prose`)).toHaveCount(1);
      await expect(
        page.locator(`h2#${id} + app-prose + div > app-image-compare-${slug}-demo`),
      ).toHaveCount(1);
      await expect(page.locator(`h2#${id} + app-prose + div + div > app-code-block`)).toHaveCount(
        1,
      );
    }

    // Basic: a mouse drag moves the divider and focuses the handle, which shows a ring and then
    // moves with the arrow keys.
    const basic = page.locator('app-image-compare-basic-demo');
    const basicRoot = basic.locator('med-image-compare');
    await basicRoot.scrollIntoViewIfNeeded();
    const basicHandle = basic.getByRole('slider');
    // Only the focus ring layer has a 1px spread; the handle's other shadow layers have none.
    const ringLayer = / 0px 0px 0px 1px/;
    const boxShadow = () => basicHandle.evaluate((el) => getComputedStyle(el).boxShadow);
    await basicHandle.evaluate((el) => el.blur());
    expect(await boxShadow()).not.toMatch(ringLayer);
    await drag(page, basicRoot, 0.5, 0.25);
    const dragged = Number(await basicHandle.getAttribute('aria-valuenow'));
    expect(dragged).toBeGreaterThan(15);
    expect(dragged).toBeLessThan(35);
    await expect(basicHandle).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(basicHandle).toHaveAttribute('aria-valuenow', String(dragged + 1));
    await expect.poll(() => basicHandle.evaluate((el) => el.matches(':focus-visible'))).toBe(true);
    await expect.poll(boxShadow).toMatch(ringLayer);

    // Templates: labels over both images.
    const templates = page.locator('app-image-compare-templates-demo');
    await expect(templates.getByText('Before', { exact: true })).toBeVisible();
    await expect(templates.getByText('After', { exact: true })).toBeVisible();

    // Controlled: outside buttons set the position, which the demo shows.
    const controlled = page.locator('app-image-compare-controlled-demo');
    await controlled.getByRole('button', { name: 'Show before' }).click();
    await expect(controlled.getByRole('slider')).toHaveAttribute('aria-valuenow', '100');
    await expect(controlled.getByText('Position: 100')).toBeVisible();
    await controlled.getByRole('button', { name: 'Show after' }).click();
    await expect(controlled.getByRole('slider')).toHaveAttribute('aria-valuenow', '0');
    await expect(controlled.getByText('Position: 0')).toBeVisible();

    // Disabled: a drag changes nothing and the handle is out of the tab order.
    const disabled = page.locator('app-image-compare-disabled-demo');
    const disabledRoot = disabled.locator('med-image-compare');
    await disabledRoot.scrollIntoViewIfNeeded();
    await drag(page, disabledRoot, 0.5, 0.2);
    await expect(disabled.getByRole('slider')).toHaveAttribute('aria-valuenow', '50');
    await expect(disabled.getByRole('slider')).toHaveAttribute('tabindex', '-1');

    // Accessibility: named by the caption and described by both alts.
    const accessibility = page.locator('app-image-compare-accessibility-demo');
    const named = accessibility.getByRole('slider', { name: 'Garden in winter and in summer' });
    await expect(named).toBeVisible();
    const describedBy = await named.getAttribute('aria-describedby');
    await expect(page.locator(`[id="${describedBy}"]`)).toHaveText(
      'Before: Garden in winter. After: Garden in summer.',
    );

    // Responsive: narrower on a 600px-wide viewport than on a wide one.
    const responsiveRoot = page.locator('app-image-compare-responsive-demo med-image-compare');
    const wide = (await responsiveRoot.boundingBox())!.width;
    await page.setViewportSize({ width: 600, height: 800 });
    await expect.poll(async () => (await responsiveRoot.boundingBox())!.width).toBeLessThan(wide);

    expect(errors).toEqual([]);
  });
});
