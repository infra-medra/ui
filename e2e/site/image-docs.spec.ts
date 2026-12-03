import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-preview',
  'example-preview-source',
  'example-lazy',
  'example-fallback',
  'example-template',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Image docs page', () => {
  // @scenario CNT-110.S1
  test('CNT-110.S1: every example section is reachable with prose, a working demo and a code block', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (/NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/image', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Image', level: 1 })).toBeVisible();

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
      await expect(page.locator(`h2#${id} + app-prose + div > app-image-${slug}-demo`)).toHaveCount(
        1,
      );
      await expect(page.locator(`h2#${id} + app-prose + div + div > app-code-block`)).toHaveCount(
        1,
      );
    }

    // Basic: the image loads.
    const basic = page.locator('app-image-basic-demo');
    const basicImg = basic.getByRole('img', { name: 'Mountain lake at dawn' });
    await expect
      .poll(() => basicImg.evaluate((el) => (el as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);

    // Preview: Tab shows a ring and the indicator; Enter opens with focus on close; zoom and
    // rotate change the image; Escape closes and returns focus to the trigger.
    const preview = page.locator('app-image-preview-demo');
    const trigger = preview.getByRole('button', {
      name: 'View larger image, Lighthouse on a cliff',
    });
    await preview.evaluate((el) => {
      const anchor = document.createElement('button');
      anchor.textContent = 'anchor';
      el.before(anchor);
      anchor.focus();
    });
    await page.keyboard.press('Tab');
    await expect(trigger).toBeFocused();
    await expect
      .poll(() => trigger.evaluate((el) => getComputedStyle(el).boxShadow))
      .not.toBe('none');
    await expect
      .poll(() =>
        trigger.locator('[data-indicator]').evaluate((el) => getComputedStyle(el).opacity),
      )
      .toBe('1');
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog', { name: 'Lighthouse on a cliff' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Close' })).toBeFocused();
    const large = dialog.getByRole('img', { name: 'Lighthouse on a cliff' });
    await dialog.getByRole('button', { name: 'Zoom in' }).click();
    await expect(large).toHaveAttribute('style', /scale\(1\.5\)/);
    await dialog.getByRole('button', { name: 'Rotate right' }).click();
    await expect(large).toHaveAttribute('style', /rotate\(90deg\)/);
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();

    // Preview source: the dialog shows a different image than the inline thumbnail.
    const source = page.locator('app-image-preview-source-demo');
    const thumbSrc = await source
      .getByRole('img', { name: 'City skyline at night' })
      .getAttribute('src');
    await source.getByRole('button', { name: 'View larger image, City skyline at night' }).click();
    const sourceDialog = page.getByRole('dialog', { name: 'City skyline at night' });
    const largeSrc = await sourceDialog
      .getByRole('img', { name: 'City skyline at night' })
      .getAttribute('src');
    expect(largeSrc).toBeTruthy();
    expect(largeSrc).not.toBe(thumbSrc);
    await sourceDialog.getByRole('button', { name: 'Close' }).click();
    await expect(sourceDialog).toHaveCount(0);

    // Lazy loading: the image is lazy.
    const lazy = page.locator('app-image-lazy-demo');
    await expect(lazy.locator('img').first()).toHaveAttribute('loading', 'lazy');

    // Fallback: the missing image becomes a placeholder labeled from alt.
    const fallback = page.locator('app-image-fallback-demo');
    await expect(
      fallback.getByRole('img', { name: 'Image failed to load: Team photo' }),
    ).toBeVisible();

    // Template: a custom indicator and custom toolbar icons.
    const template = page.locator('app-image-template-demo');
    const templateTrigger = template.getByRole('button', {
      name: 'View larger image, Rocky coastline',
    });
    await expect(templateTrigger.getByText('Inspect')).toHaveCount(1);
    await templateTrigger.click();
    const templateDialog = page.getByRole('dialog', { name: 'Rocky coastline' });
    await expect(
      templateDialog.getByRole('button', { name: 'Zoom in' }).locator('med-icon[name="plus"]'),
    ).toHaveCount(1);
    await expect(
      templateDialog.getByRole('button', { name: 'Zoom out' }).locator('med-icon[name="minus"]'),
    ).toHaveCount(1);
    await templateDialog.getByRole('button', { name: 'Close' }).click();
    await expect(templateDialog).toHaveCount(0);

    // Accessibility: the preview button's name keeps the image's alt.
    const accessibility = page.locator('app-image-accessibility-demo');
    await expect(
      accessibility.getByRole('button', { name: 'Enlarge photo, Garden path in spring' }),
    ).toBeVisible();

    // The missing image in Fallback logs a 404 by design; no other page error is expected.
    expect(errors).toEqual([]);
  });
});
