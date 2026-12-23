import { expect, test, type Locator, type Page } from '@playwright/test';

const PAGE = '/docs/components/canvas';

const EXPECTED_EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-minimap', label: 'Minimap' },
  { id: 'example-programmatic', label: 'Programmatic control' },
] as const;

interface Transform {
  x: number;
  y: number;
  scale: number;
}

/** Reads the content layer's `translate(x, y) scale(s)` back into numbers. */
async function readTransform(demo: Locator): Promise<Transform> {
  const css = await demo.locator('[data-canvas-content]').evaluate((el) => (el as HTMLElement).style.transform);
  const match = /translate\((-?[\d.e+-]+)px, (-?[\d.e+-]+)px\) scale\(([\d.e+-]+)\)/.exec(css);
  if (!match) {
    throw new Error(`Unexpected transform: ${css}`);
  }
  return { x: Number(match[1]), y: Number(match[2]), scale: Number(match[3]) };
}

async function centerOf(locator: Locator): Promise<{ x: number; y: number; width: number; height: number }> {
  const box = await locator.boundingBox();
  if (!box) {
    throw new Error('Element has no layout box');
  }
  return { x: box.x + box.width / 2, y: box.y + box.height / 2, width: box.width, height: box.height };
}

/** A point on the viewport background: the top-left area, far from the cards. */
async function backgroundPoint(demo: Locator): Promise<{ x: number; y: number }> {
  const box = await demo.locator('[data-canvas-viewport]').boundingBox();
  if (!box) {
    throw new Error('Viewport has no layout box');
  }
  return { x: box.x + box.width - 12, y: box.y + 12 };
}

async function openPage(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(PAGE);
  await expect(page.getByRole('heading', { level: 1, name: 'Canvas' })).toBeVisible();
}

test.describe('Canvas documentation page (CNV-001..CNV-008)', () => {
  test('renders On this page links, prose, live demos and code blocks without console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      const text = msg.text();
      if (msg.type() === 'error' || /hydration|NG0500|NG0501|NG0502|NG0503|NG0504|NG0505/i.test(text)) {
        errors.push(`[${msg.type()}] ${text}`);
      }
    });
    await openPage(page);
    for (const example of EXPECTED_EXAMPLES) {
      await expect(page.locator(`#${example.id}`)).toBeVisible();
      await expect(page.getByRole('link', { name: example.label, exact: true }).first()).toBeVisible();
    }
    await expect(page.locator('[data-canvas-viewport]')).toHaveCount(3);
    await expect(page.locator('pre code').first()).not.toBeEmpty();
    expect(errors).toEqual([]);
  });

  test('CNV-002.S1: dragging the background pans the content', async ({ page }) => {
    await openPage(page);
    const demo = page.getByTestId('canvas-demo-basic');
    await demo.scrollIntoViewIfNeeded();
    const before = await readTransform(demo);
    const start = await backgroundPoint(demo);
    await page.mouse.move(start.x, start.y);
    await page.mouse.down();
    await page.mouse.move(start.x - 120, start.y + 60, { steps: 6 });
    await page.mouse.up();
    const after = await readTransform(demo);
    expect(after.x - before.x).toBeCloseTo(-120, 0);
    expect(after.y - before.y).toBeCloseTo(60, 0);
    expect(after.scale).toBe(before.scale);
  });

  test('CNV-002.S2: pressing a button inside the content never pans', async ({ page }) => {
    await openPage(page);
    const demo = page.getByTestId('canvas-demo-programmatic');
    await demo.scrollIntoViewIfNeeded();
    const before = await readTransform(demo);
    const button = demo.locator('[data-canvas-content] button').first();
    const c = await centerOf(button);
    await page.mouse.move(c.x, c.y);
    await page.mouse.down();
    await page.mouse.move(c.x - 80, c.y, { steps: 4 });
    await page.mouse.up();
    expect(await readTransform(demo)).toEqual(before);
  });

  test('CNV-003: Ctrl + wheel zooms around the pointer, a plain wheel pans', async ({ page }) => {
    await openPage(page);
    const demo = page.getByTestId('canvas-demo-basic');
    await demo.scrollIntoViewIfNeeded();
    const viewport = demo.locator('[data-canvas-viewport]');
    const box = (await viewport.boundingBox())!;
    // Whole pixels: wheel events report integer client coordinates, so a fractional box would skew the anchor.
    const pointer = { x: Math.round(box.x + 300), y: Math.round(box.y + 200) };
    const local = { x: pointer.x - box.x, y: pointer.y - box.y };
    const before = await readTransform(demo);
    // The content point under the pointer, in content space.
    const under = { x: (local.x - before.x) / before.scale, y: (local.y - before.y) / before.scale };

    await page.mouse.move(pointer.x, pointer.y);
    await page.keyboard.down('Control');
    await page.mouse.wheel(0, -300);
    await page.keyboard.up('Control');
    const zoomed = await readTransform(demo);
    expect(zoomed.scale).toBeGreaterThan(before.scale);
    expect(under.x * zoomed.scale + zoomed.x).toBeCloseTo(local.x, 0);
    expect(under.y * zoomed.scale + zoomed.y).toBeCloseTo(local.y, 0);

    await page.mouse.wheel(0, 120);
    const panned = await readTransform(demo);
    expect(panned.scale).toBe(zoomed.scale);
    expect(panned.y).toBeLessThan(zoomed.y);
  });

  test('CNV-004 / CNV-008: the viewport is focusable with a visible ring and arrow keys pan', async ({ page }) => {
    await openPage(page);
    const demo = page.getByTestId('canvas-demo-basic');
    await demo.scrollIntoViewIfNeeded();
    const viewport = demo.locator('[data-canvas-viewport]');
    await viewport.focus();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Shift+Tab');
    await expect(viewport).toBeFocused();
    const ring = await viewport.evaluate((el) => getComputedStyle(el).boxShadow);
    expect(ring).not.toBe('none');
    const before = await readTransform(demo);
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowDown');
    const after = await readTransform(demo);
    expect(after.x - before.x).toBe(48);
    expect(after.y - before.y).toBe(48);
    await page.keyboard.press('0');
    const fitted = await readTransform(demo);
    expect(fitted.scale).toBeLessThanOrEqual(1);
  });

  test('CNV-006: the toolbar zooms in, fits and shows the percentage', async ({ page }) => {
    await openPage(page);
    const demo = page.getByTestId('canvas-demo-basic');
    await demo.scrollIntoViewIfNeeded();
    const toolbar = demo.getByRole('toolbar', { name: 'Canvas controls' });
    await expect(toolbar).toContainText('100%');
    await toolbar.getByRole('button', { name: 'Zoom in' }).click();
    await expect(toolbar).toContainText('120%');
    await toolbar.getByRole('button', { name: 'Fit to screen' }).click();
    await expect.poll(async () => (await readTransform(demo)).scale).toBeLessThan(1.2);
  });

  test('CNV-007: the minimap rectangle tracks the view and pressing the minimap pans', async ({ page }) => {
    await openPage(page);
    const demo = page.getByTestId('canvas-demo-minimap');
    await demo.scrollIntoViewIfNeeded();
    const minimap = demo.locator('[data-canvas-minimap]');
    const overlay = demo.locator('[data-canvas-minimap-viewport]');
    await expect(minimap).toBeVisible();
    await expect(minimap).toHaveAttribute('aria-hidden', 'true');
    const before = (await overlay.boundingBox())!;

    // Pan the content to the left with the keyboard: the visible area moves right on the minimap.
    await demo.locator('[data-canvas-viewport]').focus();
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press('ArrowLeft');
    }
    const moved = (await overlay.boundingBox())!;
    expect(moved.x).toBeGreaterThan(before.x);

    // Press the far bottom-right of the minimap: the transform must move accordingly.
    const map = (await minimap.boundingBox())!;
    const transformBefore = await readTransform(demo);
    await page.mouse.click(map.x + map.width - 8, map.y + map.height - 8);
    const transformAfter = await readTransform(demo);
    expect(transformAfter.x).toBeLessThan(transformBefore.x);
    expect(transformAfter.y).toBeLessThan(transformBefore.y);
  });

  test('CNV-005: external buttons focus an element and fit the content', async ({ page }) => {
    await openPage(page);
    const demo = page.getByTestId('canvas-demo-programmatic');
    await demo.scrollIntoViewIfNeeded();
    await page.getByRole('button', { name: 'Focus "Launch"' }).click();
    const card = demo.locator('[data-card="launch"]');
    await expect.poll(async () => {
      const cardCenter = await centerOf(card);
      const viewportCenter = await centerOf(demo.locator('[data-canvas-viewport]'));
      return Math.hypot(cardCenter.x - viewportCenter.x, cardCenter.y - viewportCenter.y);
    }).toBeLessThan(2);
  });

  test('CNV-002: a two-finger pinch zooms (real touch events)', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'Touch emulation through CDP is Chromium-only');
    await openPage(page);
    const demo = page.getByTestId('canvas-demo-basic');
    await demo.scrollIntoViewIfNeeded();
    const box = (await demo.locator('[data-canvas-viewport]').boundingBox())!;
    const cdp = await page.context().newCDPSession(page);
    // An empty spot of the board: left of the "Research" card, above the toolbar, which sits outside the pannable viewport.
    const cx = box.x + 300;
    const cy = box.y + 290;
    const before = await readTransform(demo);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: cx - 40, y: cy, id: 1 }, { x: cx + 40, y: cy, id: 2 }] });
    for (let i = 1; i <= 6; i++) {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: cx - 40 - i * 12, y: cy, id: 1 }, { x: cx + 40 + i * 12, y: cy, id: 2 }] });
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    const after = await readTransform(demo);
    expect(after.scale).toBeGreaterThan(before.scale * 1.5);
  });
});
