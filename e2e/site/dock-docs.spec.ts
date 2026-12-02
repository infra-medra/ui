import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-vertical',
  'example-template',
  'example-router',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Dock docs page', () => {
  // @scenario NAV-039.S1
  test('NAV-039.S1: every example section is reachable with prose, a working demo and a code block', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/dock', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Dock', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-dock-${slug}-demo`)).toHaveCount(1);
    }

    // Basic: the dock moves to each edge of its stage, and launching an item reports it.
    const basic = page.locator('app-dock-basic-demo');
    const stage = basic.getByTestId('dock-stage');
    const basicDock = basic.getByRole('toolbar');
    await stage.scrollIntoViewIfNeeded();
    const edges: Record<string, { orientation: string; gap: (s: DOMRectLike, d: DOMRectLike) => number }> = {
      Bottom: { orientation: 'horizontal', gap: (s, d) => s.y + s.height - (d.y + d.height) },
      Top: { orientation: 'horizontal', gap: (s, d) => d.y - s.y },
      Left: { orientation: 'vertical', gap: (s, d) => d.x - s.x },
      Right: { orientation: 'vertical', gap: (s, d) => s.x + s.width - (d.x + d.width) },
    };
    for (const [label, { orientation, gap }] of Object.entries(edges)) {
      await basic.getByRole('button', { name: label, exact: true }).click();
      await expect(basicDock).toHaveAttribute('aria-orientation', orientation);
      const stageBox = (await stage.boundingBox())!;
      const dockBox = (await basicDock.boundingBox())!;
      const distance = gap(stageBox, dockBox);
      expect(distance).toBeGreaterThanOrEqual(0);
      expect(distance).toBeLessThanOrEqual(24);
    }
    await basic.getByRole('button', { name: 'Bottom', exact: true }).click();
    await basicDock.getByRole('button', { name: 'Mail' }).hover();
    await expect(page.getByRole('tooltip')).toHaveText('Mail');
    const tooltipBox = (await page.getByRole('tooltip').boundingBox())!;
    const dockBox = (await basicDock.boundingBox())!;
    expect(tooltipBox.y + tooltipBox.height).toBeLessThanOrEqual(dockBox.y + 1);
    await basicDock.getByRole('button', { name: 'Mail' }).click();
    await expect(basic.getByTestId('dock-status')).toHaveText('Opened: Mail');

    // Vertical: column docks.
    const vertical = page.locator('app-dock-vertical-demo');
    const verticalDocks = vertical.getByRole('toolbar');
    await expect(verticalDocks).toHaveCount(2);
    for (let i = 0; i < 2; i++) {
      await expect(verticalDocks.nth(i)).toHaveAttribute('aria-orientation', 'vertical');
    }

    // Template: custom item content, with a notification dot on one item.
    const template = page.locator('app-dock-template-demo');
    await expect(template.getByTestId('dock-tile')).toHaveCount(4);
    await expect(template.getByTestId('dock-dot')).toHaveCount(1);

    // Accessibility: a toolbar named by a visible heading, reached with the arrow keys.
    const accessibility = page.locator('app-dock-accessibility-demo');
    const toolbar = accessibility.getByRole('toolbar', { name: 'Workspace apps' });
    await expect(toolbar).toHaveAttribute('aria-orientation', 'horizontal');
    const buttons = toolbar.getByRole('button');
    await buttons.first().focus();
    await page.keyboard.press('ArrowRight');
    await expect(buttons.nth(1)).toBeFocused();
    await page.keyboard.press('End');
    await expect(buttons.last()).toBeFocused();

    expect(errors).toEqual([]);

    // Router: a routerLink item navigates without a page reload (last, since it leaves the page).
    const router = page.locator('app-dock-router-demo');
    const stepsLink = router.getByRole('link', { name: 'Steps docs' });
    await stepsLink.scrollIntoViewIfNeeded();
    await expect(stepsLink).toHaveAttribute('href', /\/docs\/components\/steps$/);
    await page.evaluate(() => ((window as unknown as { __dockMarker: boolean }).__dockMarker = true));
    await stepsLink.click();
    await expect(page).toHaveURL(/\/docs\/components\/steps$/);
    await expect(page.getByRole('heading', { name: 'Steps', level: 1 })).toBeVisible();
    expect(await page.evaluate(() => (window as unknown as { __dockMarker?: boolean }).__dockMarker)).toBe(true);
  });
});

interface DOMRectLike {
  x: number;
  y: number;
  width: number;
  height: number;
}
