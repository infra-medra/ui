import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-footer',
  'example-form',
  'example-advanced',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Card docs page', () => {
  // @scenario CNT-103.S1
  test('CNT-103.S1: every example section is reachable with prose, a working demo and a code block', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/card', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Card', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-card-${slug}-demo`)).toHaveCount(1);
    }

    // Basic: a titled card with a footer note.
    const basic = page.locator('app-card-basic-demo');
    await expect(basic.getByRole('heading', { name: 'Starter plan', level: 3 })).toBeVisible();
    await expect(basic.getByText('Cancel anytime')).toBeVisible();

    // Footer: the footer button upgrades the plan.
    const footer = page.locator('app-card-footer-demo');
    await footer.getByRole('button', { name: 'Upgrade' }).click();
    await expect(footer.getByTestId('card-status')).toHaveText('Upgraded to Pro');

    // Form: signing in reports the entered email.
    const form = page.locator('app-card-form-demo');
    await form.getByLabel('Email').fill('ana@example.com');
    await form.getByLabel('Password').fill('correct-horse');
    await form.getByRole('button', { name: 'Sign in' }).click();
    await expect(form.getByTestId('card-status')).toHaveText('Signed in as ana@example.com');

    // Advanced: an avatar over the header's bottom edge, two tags, and a body cleared by bodyClass.
    const advanced = page.locator('app-card-advanced-demo');
    await advanced.scrollIntoViewIfNeeded();
    const banner = advanced.getByTestId('card-banner');
    const avatar = advanced.getByTestId('card-avatar');
    const bannerBox = (await banner.boundingBox())!;
    const avatarBox = (await avatar.boundingBox())!;
    const bannerBottom = bannerBox.y + bannerBox.height;
    expect(avatarBox.y).toBeLessThan(bannerBottom);
    expect(avatarBox.y + avatarBox.height).toBeGreaterThan(bannerBottom);
    await expect(advanced.getByText('Open now', { exact: true })).toBeVisible();
    await expect(advanced.getByText('Organic', { exact: true })).toBeVisible();
    const body = advanced.locator('med-card > div > div').nth(1);
    expect(await body.evaluate((el) => getComputedStyle(el).paddingTop)).toBe('48px');

    // Accessibility: a region named by its title, and a level-4 card title.
    const accessibility = page.locator('app-card-accessibility-demo');
    await expect(accessibility.getByRole('region', { name: 'Storage usage' })).toBeVisible();
    await expect(
      accessibility.getByRole('heading', { name: 'Recent uploads', level: 4 }),
    ).toBeVisible();

    expect(errors).toEqual([]);
  });
});
