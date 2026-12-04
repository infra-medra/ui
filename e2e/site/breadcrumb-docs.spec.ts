import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-home',
  'example-separator',
  'example-template',
  'example-router',
  'example-collapsed',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Breadcrumb docs page', () => {
  // @scenario NAV-034.S1
  test('NAV-034.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/breadcrumb', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Breadcrumb', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-breadcrumb-${slug}-demo`)).toHaveCount(1);
    }

    // Basic: the last item is the current page and is not a link.
    const basic = page.locator('app-breadcrumb-basic-demo');
    const basicCurrent = basic.locator('[aria-current="page"]');
    await expect(basicCurrent).toHaveCount(1);
    await expect(basicCurrent).toHaveText('Atlas');
    await expect(basic.locator('li').last().locator('a')).toHaveCount(0);

    // Home: an icon-only home link named "Home" comes first.
    const home = page.locator('app-breadcrumb-home-demo');
    const homeLink = home.locator('li').first().locator('a');
    await expect(homeLink).toHaveAttribute('aria-label', 'Home');
    await expect(homeLink).toHaveText('');
    await expect(homeLink.locator('med-icon i')).toHaveCount(1);

    // Separator: every "/" is hidden from assistive technology.
    const separator = page.locator('app-breadcrumb-separator-demo');
    const slashes = separator.locator('li', { hasText: '/' }).getByText('/', { exact: true });
    await expect(slashes).toHaveCount(2);
    for (const slash of await slashes.all()) {
      expect(await slash.evaluate((el) => el.closest('[aria-hidden="true"]') !== null)).toBe(true);
    }

    // Template: a custom item with a count badge.
    const template = page.locator('app-breadcrumb-template-demo');
    await expect(template.getByTestId('crumb-count')).toHaveText('12');
    await expect(template.locator('[aria-current="page"]')).toContainText('Unread');

    // Collapsed: the ellipsis link expands the hidden levels.
    const collapsed = page.locator('app-breadcrumb-collapsed-demo');
    await expect(collapsed.locator('li')).toHaveCount(4);
    await expect(collapsed.getByText('Engineering')).toHaveCount(0);
    await collapsed.getByRole('link', { name: 'Show hidden levels' }).click();
    await expect(collapsed.locator('li')).toHaveCount(5);
    await expect(collapsed.getByRole('link', { name: 'Engineering' })).toBeVisible();
    await expect(collapsed.getByRole('link', { name: 'Platform' })).toBeVisible();
    await expect(page).toHaveURL(/\/docs\/components\/breadcrumb/);

    // Accessibility: a labelled landmark whose links are reached with Tab and show a focus ring.
    const accessibility = page.locator('app-breadcrumb-accessibility-demo');
    const landmark = accessibility.getByRole('navigation', { name: 'Project location' });
    await expect(landmark).toBeVisible();
    const links = landmark.getByRole('link');
    await expect(links).toHaveCount(2);
    await links.first().focus();
    await page.keyboard.press('Tab');
    await expect(links.nth(1)).toBeFocused();
    const ring = await links.nth(1).evaluate((el) => getComputedStyle(el).boxShadow);
    expect(ring).not.toBe('none');

    // Router: a routerLink item navigates without a page reload.
    const router = page.locator('app-breadcrumb-router-demo');
    await page.evaluate(() => ((window as unknown as { __breadcrumbMarker: number }).__breadcrumbMarker = 1));
    await router.getByRole('link', { name: 'Getting started' }).click();
    await expect(page).toHaveURL(/\/docs\/getting-started\/introduction$/);
    expect(await page.evaluate(() => (window as unknown as { __breadcrumbMarker?: number }).__breadcrumbMarker)).toBe(1);

    expect(errors).toEqual([]);
  });
});
