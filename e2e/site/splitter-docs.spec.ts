import { expect, test, type Locator, type Page } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-vertical',
  'example-size',
  'example-min-max',
  'example-nested',
  'example-collapsible',
  'example-stateful',
  'example-events',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

/** Drags a gutter by `dx`/`dy` pixels with the mouse, in a few steps. */
async function drag(page: Page, gutter: Locator, dx: number, dy: number): Promise<void> {
  await gutter.scrollIntoViewIfNeeded();
  const box = (await gutter.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + dx, y + dy, { steps: 5 });
  await page.mouse.up();
}

async function valueNow(gutter: Locator): Promise<number> {
  return Number(await gutter.getAttribute('aria-valuenow'));
}

test.describe('Splitter docs page', () => {
  // @scenario CNT-106.S1
  test('CNT-106.S1: every example section is reachable with prose, a working demo and a code block', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/splitter', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Splitter', level: 1 })).toBeVisible();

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
        page.locator(`h2#${id} + app-prose + div > app-splitter-${slug}-demo`),
      ).toHaveCount(1);
      await expect(page.locator(`h2#${id} + app-prose + div + div > app-code-block`)).toHaveCount(
        1,
      );
    }

    // Basic: dragging the gutter grows the first panel.
    const basic = page.locator('app-splitter-basic-demo');
    const basicFirst = basic.locator('med-splitter-panel').first();
    await basicFirst.scrollIntoViewIfNeeded();
    const widthBefore = (await basicFirst.boundingBox())!.width;
    await drag(page, basic.getByRole('separator'), 60, 0);
    const widthAfter = (await basicFirst.boundingBox())!.width;
    expect(widthAfter).toBeGreaterThan(widthBefore + 40);

    // Vertical: stacked panels, separated by a horizontal separator.
    const vertical = page.locator('app-splitter-vertical-demo');
    await expect(vertical.getByRole('separator')).toHaveAttribute('aria-orientation', 'horizontal');
    const [top, bottom] = await vertical.locator('med-splitter-panel').all();
    await top.scrollIntoViewIfNeeded();
    expect((await bottom.boundingBox())!.y).toBeGreaterThan((await top.boundingBox())!.y);

    // Size: the first panel starts at a quarter of the width.
    const size = page.locator('app-splitter-size-demo');
    await size.scrollIntoViewIfNeeded();
    const sizeSplitter = (await size.locator('med-splitter').boundingBox())!;
    const sizeFirst = (await size.locator('med-splitter-panel').first().boundingBox())!;
    expect(Math.abs(sizeFirst.width / sizeSplitter.width - 0.25)).toBeLessThan(0.03);

    // Min and max: the first panel stays within 20% and 60%.
    const minMax = page.locator('app-splitter-min-max-demo');
    const minMaxGutter = minMax.getByRole('separator');
    await drag(page, minMaxGutter, -600, 0);
    expect(await valueNow(minMaxGutter)).toBe(20);
    await drag(page, minMaxGutter, 900, 0);
    expect(await valueNow(minMaxGutter)).toBe(60);

    // Nested: the inner gutter moves with the keyboard without moving the outer one.
    const nested = page.locator('app-splitter-nested-demo');
    const nestedGutters = nested.getByRole('separator');
    await expect(nestedGutters).toHaveCount(2);
    const outerBefore = await valueNow(nestedGutters.nth(0));
    const innerBefore = await valueNow(nestedGutters.nth(1));
    await nestedGutters.nth(1).focus();
    await page.keyboard.press('ArrowDown');
    await expect(nestedGutters.nth(1)).toHaveAttribute('aria-valuenow', String(innerBefore + 1));
    await expect(nestedGutters.nth(0)).toHaveAttribute('aria-valuenow', String(outerBefore));

    // Collapsible: double-click collapses and restores the sidebar, and reports it.
    const collapsible = page.locator('app-splitter-collapsible-demo');
    const collapsibleGutter = collapsible.getByRole('separator');
    await collapsibleGutter.scrollIntoViewIfNeeded();
    const sidebarBefore = await valueNow(collapsibleGutter);
    await collapsibleGutter.dblclick();
    await expect(collapsibleGutter).toHaveAttribute('aria-valuenow', '0');
    await expect(collapsible.getByTestId('splitter-collapse-status')).toHaveText(
      'Sidebar collapsed',
    );
    await collapsibleGutter.dblclick();
    await expect(collapsibleGutter).toHaveAttribute('aria-valuenow', String(sidebarBefore));
    await expect(collapsible.getByTestId('splitter-collapse-status')).toHaveText(
      'Sidebar expanded',
    );

    // Events: the sizes are reported while and after a drag.
    const events = page.locator('app-splitter-events-demo');
    await drag(page, events.getByRole('separator'), 50, 0);
    await expect(events.getByTestId('splitter-move-status')).toHaveText(/^Moving: \d+% \/ \d+%$/);
    await expect(events.getByTestId('splitter-end-status')).toHaveText(
      /^Last resize: \d+% \/ \d+%$/,
    );

    // Accessibility: arrows move by the step, Home and End go to the limits.
    const accessibility = page.locator('app-splitter-accessibility-demo');
    const named = accessibility.getByRole('separator', { name: 'Resize navigation' });
    await named.focus();
    const start = await valueNow(named);
    await page.keyboard.press('ArrowRight');
    await expect(named).toHaveAttribute('aria-valuenow', String(start + 5));
    await page.keyboard.press('Home');
    await expect(named).toHaveAttribute('aria-valuenow', '15');
    await page.keyboard.press('End');
    await expect(named).toHaveAttribute('aria-valuenow', '70');

    // Stateful: a dragged size survives a reload (last, since it reloads the page).
    const statefulGutter = page.locator('app-splitter-stateful-demo').getByRole('separator');
    await expect(statefulGutter).toHaveAttribute('aria-valuenow', '40');
    await drag(page, statefulGutter, 80, 0);
    const saved = await valueNow(statefulGutter);
    expect(saved).not.toBe(40);
    await page.reload({ waitUntil: 'networkidle' });
    await expect(page.locator('app-splitter-stateful-demo').getByRole('separator')).toHaveAttribute(
      'aria-valuenow',
      String(saved),
    );

    expect(errors).toEqual([]);
  });
});
