import { expect, type Locator, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-circular',
  'example-autoplay',
  'example-responsive',
  'example-vertical',
  'example-templates',
  'example-controlled',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

function currentIndicator(demo: Locator): Locator {
  return demo.locator('button[aria-label^="Go to page"][aria-current="true"]');
}

function track(demo: Locator): Locator {
  return demo.locator('[aria-roledescription="slide"]').first().locator('xpath=..');
}

test.describe('Carousel docs page', () => {
  // @scenario CNT-109.S1
  test('CNT-109.S1: every example section is reachable with prose, a working demo and a code block', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/carousel', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Carousel', level: 1 })).toBeVisible();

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
        page.locator(`h2#${id} + app-prose + div > app-carousel-${slug}-demo`),
      ).toHaveCount(1);
      await expect(page.locator(`h2#${id} + app-prose + div + div > app-code-block`)).toHaveCount(
        1,
      );
    }

    // Basic: Tab reaches the next button with a visible ring; next and a mouse swipe change page.
    const basic = page.locator('app-carousel-basic-demo');
    await basic.scrollIntoViewIfNeeded();
    await basic.evaluate((el) => {
      const anchor = document.createElement('button');
      anchor.textContent = 'anchor';
      el.before(anchor);
      anchor.focus();
    });
    await page.keyboard.press('Tab');
    const basicNext = basic.getByRole('button', { name: 'Next slide' });
    await expect(basicNext).toBeFocused();
    await expect
      .poll(() => basicNext.evaluate((el) => getComputedStyle(el).boxShadow))
      .not.toBe('none');
    await basicNext.click();
    await expect(currentIndicator(basic)).toHaveAttribute('aria-label', 'Go to page 2');
    await basic.getByRole('button', { name: 'Go to page 1' }).click();
    await expect(currentIndicator(basic)).toHaveAttribute('aria-label', 'Go to page 1');

    const box = (await track(basic).locator('xpath=..').boundingBox())!;
    const y = box.y + box.height / 2;
    const x = box.x + box.width / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x - 60, y, { steps: 4 });
    await page.mouse.move(x - 120, y, { steps: 4 });
    await page.mouse.up();
    await expect(currentIndicator(basic)).toHaveAttribute('aria-label', 'Go to page 2');

    // Circular: previous on the first page wraps to the last.
    const circular = page.locator('app-carousel-circular-demo');
    const circularIndicators = circular.locator('button[aria-label^="Go to page"]');
    const lastLabel = await circularIndicators.last().getAttribute('aria-label');
    await expect(currentIndicator(circular)).toHaveAttribute('aria-label', 'Go to page 1');
    await circular.getByRole('button', { name: 'Previous slide' }).click();
    await expect(currentIndicator(circular)).toHaveAttribute('aria-label', lastLabel!);

    // Autoplay: advances on its own with the live region off, then stops after Pause.
    const autoplay = page.locator('app-carousel-autoplay-demo');
    await expect(autoplay.locator('[aria-live]')).toHaveAttribute('aria-live', 'off');
    await expect(currentIndicator(autoplay)).not.toHaveAttribute('aria-label', 'Go to page 1', {
      timeout: 10_000,
    });
    await autoplay.getByRole('button', { name: 'Pause' }).click();
    await expect(autoplay.getByRole('button', { name: 'Play' })).toBeVisible();
    const pausedOn = await currentIndicator(autoplay).getAttribute('aria-label');
    await page.waitForTimeout(4000);
    await expect(currentIndicator(autoplay)).toHaveAttribute('aria-label', pausedOn!);

    // Vertical: next moves the track along the y axis.
    const vertical = page.locator('app-carousel-vertical-demo');
    await vertical.getByRole('button', { name: 'Next slide' }).click();
    await expect
      .poll(() => track(vertical).evaluate((el) => (el as HTMLElement).style.transform))
      .toMatch(/^translateY\(-[1-9]/);

    // Templates: header, footer and custom navigation icons.
    const templates = page.locator('app-carousel-templates-demo');
    await expect(templates.getByRole('heading', { name: 'Recently viewed' })).toBeVisible();
    await expect(templates.getByText('Prices shown in USD.')).toBeVisible();
    await expect(
      templates.getByRole('button', { name: 'Next slide' }).locator('med-icon[name="arrow-right"]'),
    ).toHaveCount(1);
    await expect(
      templates
        .getByRole('button', { name: 'Next slide' })
        .locator('med-icon[name="chevron-right"]'),
    ).toHaveCount(0);

    // Controlled: an outside button picks the page and page changes are reported back.
    const controlled = page.locator('app-carousel-controlled-demo');
    await controlled.getByRole('button', { name: 'Go to last' }).click();
    await expect(currentIndicator(controlled)).toHaveAttribute('aria-label', 'Go to page 3');
    await expect(controlled.getByText('Showing page 3 of 3')).toBeVisible();
    await controlled.getByRole('button', { name: 'Previous slide' }).click();
    await expect(controlled.getByText('Showing page 2 of 3')).toBeVisible();

    // Accessibility: arrow keys move between indicators; slides are labelled groups and hidden
    // slides cannot take focus.
    const accessibility = page.locator('app-carousel-accessibility-demo');
    await expect(accessibility.getByRole('group', { name: 'Member 1 of 6' })).toBeVisible();
    await accessibility.getByRole('button', { name: 'Go to page 1' }).focus();
    await page.keyboard.press('ArrowRight');
    await expect(accessibility.getByRole('button', { name: 'Go to page 2' })).toBeFocused();
    await expect(currentIndicator(accessibility)).toHaveAttribute('aria-label', 'Go to page 1');
    const hiddenButton = accessibility
      .locator('[aria-roledescription="slide"][inert]')
      .first()
      .getByRole('button', { includeHidden: true })
      .first();
    const tookFocus = await hiddenButton.evaluate((el) => {
      (el as HTMLElement).focus();
      return document.activeElement === el;
    });
    expect(tookFocus).toBe(false);

    // Responsive: a 600px-wide viewport shows one item at a time.
    await page.setViewportSize({ width: 600, height: 800 });
    const responsive = page.locator('app-carousel-responsive-demo');
    await expect(responsive.locator('[aria-roledescription="slide"]:not([inert])')).toHaveCount(1);

    expect(errors).toEqual([]);
  });
});
