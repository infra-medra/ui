import { expect, test } from '@playwright/test';

const SECTION_IDS = ['example-basic', 'example-custom', 'example-accessibility'];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Toolbar docs page', () => {
  // @scenario BTN-016.S1
  test('BTN-016.S1: every example section is reachable with prose, a working demo and a code block', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/toolbar', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Toolbar', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-toolbar-${slug}-demo`)).toHaveCount(1);
    }

    // Basic: icon buttons at the start, a search field at the toolbar's centre, Cancel and Save at the end.
    const basic = page.locator('app-toolbar-basic-demo');
    const basicToolbar = basic.getByRole('toolbar');
    await basicToolbar.scrollIntoViewIfNeeded();
    const search = basicToolbar.getByRole('textbox', { name: 'Search' });
    const toolbarBox = (await basicToolbar.boundingBox())!;
    const searchBox = (await search.boundingBox())!;
    const toolbarCenter = toolbarBox.x + toolbarBox.width / 2;
    const searchCenter = searchBox.x + searchBox.width / 2;
    expect(Math.abs(toolbarCenter - searchCenter)).toBeLessThanOrEqual(2);
    for (const name of ['New', 'Open', 'Upload']) {
      const box = (await basicToolbar.getByRole('button', { name, exact: true }).boundingBox())!;
      expect(box.x + box.width).toBeLessThanOrEqual(searchBox.x);
    }
    for (const name of ['Cancel', 'Save']) {
      const box = (await basicToolbar.getByRole('button', { name, exact: true }).boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(searchBox.x + searchBox.width);
    }
    await basicToolbar.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(basic.getByTestId('toolbar-status')).toHaveText('Last action: Save');

    // Custom: a bar with only start and end regions, whose start region has its own gap.
    const custom = page.locator('app-toolbar-custom-demo');
    const customToolbar = custom.getByRole('toolbar');
    const customRegions = customToolbar.locator(':scope > div');
    await expect(customRegions).toHaveCount(2);
    expect(await customRegions.first().evaluate((el) => getComputedStyle(el).columnGap)).toBe(
      '24px',
    );
    await expect(customRegions.last().getByRole('button', { name: 'Get started' })).toBeVisible();

    // Accessibility: named by a visible heading, items reached with Tab and not with the arrow keys.
    const accessibility = page.locator('app-toolbar-accessibility-demo');
    const toolbar = accessibility.getByRole('toolbar', { name: 'Text formatting' });
    await expect(toolbar).toHaveAttribute('aria-labelledby', /.+/);
    await expect(toolbar).not.toHaveAttribute('aria-label', /.*/);
    const buttons = toolbar.getByRole('button');
    await buttons.first().focus();
    await page.keyboard.press('ArrowRight');
    await expect(buttons.first()).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(buttons.nth(1)).toBeFocused();

    expect(errors).toEqual([]);
  });
});
