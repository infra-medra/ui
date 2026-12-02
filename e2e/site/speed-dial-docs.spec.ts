import { expect, test, type Locator, type Page } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-linear',
  'example-circle',
  'example-semi-circle',
  'example-quarter-circle',
  'example-mask',
  'example-tooltip',
  'example-template',
  'example-router',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

/** Opens the n-th dial of a demo and checks that its actions are shown. */
async function openDial(demo: Locator, index = 0): Promise<Locator> {
  const dial = demo.locator('med-speed-dial').nth(index);
  const toggle = dial.locator('button[aria-haspopup="menu"]');
  await toggle.scrollIntoViewIfNeeded();
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(dial.getByRole('menuitem').first()).toHaveCSS('opacity', '1');
  return dial;
}

async function closeWithEscape(page: Page, dial: Locator): Promise<void> {
  await page.keyboard.press('Escape');
  await expect(dial.locator('button[aria-haspopup="menu"]')).toHaveAttribute(
    'aria-expanded',
    'false',
  );
}

test.describe('SpeedDial docs page', () => {
  // @scenario BTN-015.S1
  test('BTN-015.S1: every example section is reachable with prose, a working demo and a code block', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/speed-dial', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'SpeedDial', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-speed-dial-${slug}-demo`)).toHaveCount(1);
    }

    // Basic: picking an action reports it.
    const basic = page.locator('app-speed-dial-basic-demo');
    const basicDial = await openDial(basic);
    await basicDial.getByRole('menuitem', { name: 'Share' }).click();
    await expect(basic.getByTestId('speed-dial-status')).toHaveText('Selected: Share');

    // Linear: four dials, one per direction, each opens.
    const linear = page.locator('app-speed-dial-linear-demo');
    await expect(linear.locator('med-speed-dial')).toHaveCount(4);
    for (let i = 0; i < 4; i++) {
      await closeWithEscape(page, await openDial(linear, i));
    }

    // Radial layouts open their actions.
    for (const slug of ['circle', 'semi-circle', 'quarter-circle']) {
      const demo = page.locator(`app-speed-dial-${slug}-demo`);
      await closeWithEscape(page, await openDial(demo));
    }

    // Mask: a backdrop with the mask class closes the dial.
    const mask = page.locator('app-speed-dial-mask-demo');
    const maskDial = await openDial(mask);
    const backdrop = maskDial.locator('div.fixed');
    await expect(backdrop).toBeVisible();
    await backdrop.click({ position: { x: 5, y: 5 } });
    await expect(maskDial.locator('button[aria-haspopup="menu"]')).toHaveAttribute(
      'aria-expanded',
      'false',
    );

    // Tooltip: hovering an action shows its label.
    const tooltipDemo = page.locator('app-speed-dial-tooltip-demo');
    const tooltipDial = await openDial(tooltipDemo);
    await tooltipDial.getByRole('menuitem').first().hover();
    await expect(page.getByRole('tooltip')).toHaveText('Upload');
    await closeWithEscape(page, tooltipDial);

    // Template: custom main button and action content.
    const template = page.locator('app-speed-dial-template-demo');
    await expect(template.getByTestId('fab-label')).toHaveText('Create');
    const templateDial = await openDial(template);
    await expect(templateDial.getByTestId('action-chip')).toHaveCount(3);
    await closeWithEscape(page, templateDial);

    // Accessibility: the keyboard opens a named menu of menuitems, and an outside click closes it.
    const accessibility = page.locator('app-speed-dial-accessibility-demo');
    const toggle = accessibility.getByRole('button', { name: 'Document actions' });
    await toggle.focus();
    await page.keyboard.press('Enter');
    const menu = accessibility.getByRole('menu', { name: 'Document actions' });
    await expect(menu.getByRole('menuitem')).toHaveCount(3);
    await expect(menu.getByRole('menuitem').first()).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(menu.getByRole('menuitem').nth(1)).toBeFocused();
    await page.locator('h2#example-accessibility').click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    expect(errors).toEqual([]);

    // Router: a routerLink action navigates without a page reload (last, since it leaves the page).
    const router = page.locator('app-speed-dial-router-demo');
    const routerDial = await openDial(router);
    const stepsLink = routerDial.getByRole('menuitem', { name: 'Steps docs' });
    await expect(stepsLink).toHaveAttribute('href', /\/docs\/components\/steps$/);
    await page.evaluate(
      () => ((window as unknown as { __speedDialMarker: boolean }).__speedDialMarker = true),
    );
    await stepsLink.click();
    await expect(page).toHaveURL(/\/docs\/components\/steps$/);
    await expect(page.getByRole('heading', { name: 'Steps', level: 1 })).toBeVisible();
    expect(
      await page.evaluate(
        () => (window as unknown as { __speedDialMarker?: boolean }).__speedDialMarker,
      ),
    ).toBe(true);
  });
});
