import { expect, test, type Locator } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 800 } });

interface Offset {
  dx: number;
  dy: number;
}

/** Opens a dial and returns each action's centre relative to the main button's centre, once the opening transition has settled. */
async function openOffsets(dial: Locator): Promise<Offset[]> {
  const toggle = dial.locator('button[aria-haspopup="menu"]');
  await toggle.scrollIntoViewIfNeeded();
  await toggle.click();
  const actions = dial.getByRole('menuitem');
  await expect(actions.last()).toHaveCSS('opacity', '1');
  await expect
    .poll(() => dial.evaluate((host) => host.getAnimations({ subtree: true }).length))
    .toBe(0);
  return dial.evaluate((host) => {
    const centre = (el: Element) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    };
    const main = centre(host.querySelector('button[aria-haspopup="menu"]')!);
    return Array.from(host.querySelectorAll('[role="menuitem"]')).map((el) => {
      const c = centre(el);
      return { dx: Math.round(c.x - main.x), dy: Math.round(c.y - main.y) };
    });
  });
}

async function close(dial: Locator): Promise<void> {
  await dial.page().keyboard.press('Escape');
  await expect(dial.locator('button[aria-haspopup="menu"]')).toHaveAttribute(
    'aria-expanded',
    'false',
  );
}

const distance = ({ dx, dy }: Offset) => Math.hypot(dx, dy);

test.describe('SpeedDial review', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/docs/components/speed-dial', { waitUntil: 'networkidle' });
  });

  test('linear directions stack the actions along their axis, away from the main button', async ({
    page,
  }) => {
    const dials = page.locator('app-speed-dial-linear-demo med-speed-dial');
    const axes: Record<string, (o: Offset) => number> = {
      up: (o) => -o.dy,
      down: (o) => o.dy,
      right: (o) => o.dx,
      left: (o) => -o.dx,
    };
    const order = ['up', 'down', 'right', 'left'];
    for (let i = 0; i < order.length; i++) {
      const dial = dials.nth(i);
      const offsets = await openOffsets(dial);
      const along = offsets.map(axes[order[i]]);
      const across = offsets.map((o) => (order[i] === 'up' || order[i] === 'down' ? o.dx : o.dy));
      expect(along.every((d) => d > 0)).toBe(true);
      expect(along).toEqual([...along].sort((a, b) => a - b));
      expect(across.every((d) => Math.abs(d) <= 1)).toBe(true);
      await close(dial);
    }
  });

  test('circle and semi circle place the actions at their radius around the main button', async ({
    page,
  }) => {
    const circle = page.locator('app-speed-dial-circle-demo med-speed-dial');
    const circleOffsets = await openOffsets(circle);
    expect(circleOffsets).toHaveLength(6);
    expect(circleOffsets.every((o) => Math.abs(distance(o) - 90) <= 2)).toBe(true);
    await close(circle);

    const semi = page.locator('app-speed-dial-semi-circle-demo med-speed-dial');
    const semiOffsets = await openOffsets(semi);
    expect(semiOffsets.every((o) => Math.abs(distance(o) - 90) <= 2 && o.dy <= 1)).toBe(true);
    await close(semi);
  });

  test('quarter circles open towards their diagonal at their radius', async ({ page }) => {
    const dials = page.locator('app-speed-dial-quarter-circle-demo med-speed-dial');
    const signs: [number, number][] = [
      [1, 1], // down-right
      [-1, 1], // down-left
      [1, -1], // up-right
      [-1, -1], // up-left
    ];
    for (let i = 0; i < signs.length; i++) {
      const dial = dials.nth(i);
      const offsets = await openOffsets(dial);
      const [sx, sy] = signs[i];
      expect(
        offsets.every(
          (o) => Math.abs(distance(o) - 100) <= 2 && o.dx * sx >= -1 && o.dy * sy >= -1,
        ),
      ).toBe(true);
      await close(dial);
    }
  });
});
