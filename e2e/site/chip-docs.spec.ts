import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-icon',
  'example-image',
  'example-template',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('Chip docs page', () => {
  // @scenario FBK-026.S1
  test('FBK-026.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    const missingIconWarnings: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      const text = msg.text();
      if (/NG050[0-5]|hydration/i.test(text)) {
        errors.push(text);
      }
      if (/\[med-icon\].*not registered/i.test(text)) {
        missingIconWarnings.push(text);
      }
    });

    await page.goto('/docs/components/chip', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Chip', level: 1 })).toBeVisible();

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
      const prose = page.locator(`h2#${id} + app-prose`);
      await expect(prose).toHaveCount(1);
      await expect(prose).toBeVisible();
      expect((await prose.textContent())?.trim().length).toBeGreaterThan(0);

      const demo = page.locator(`h2#${id} + app-prose + div > app-chip-${slug}-demo`);
      await expect(demo).toHaveCount(1);
      await expect(demo).toBeVisible();

      const code = page.locator(`h2#${id} + app-prose + div + div > app-code-block pre code`);
      await expect(code).toHaveCount(1);
      await expect(code).toBeVisible();
      expect((await code.textContent())?.trim().length).toBeGreaterThan(0);
    }

    const apiTable = page.locator('#api-reference app-api-table');
    await expect(apiTable).toHaveCount(1);
    await expect(apiTable).toBeVisible();

    // Basic: label input and projected content chips.
    const basicDemo = page.locator('app-chip-basic-demo');
    const basicChips = basicDemo.locator('med-chip');
    await expect(basicChips).toHaveCount(2);
    await expect(basicChips.nth(0)).toBeVisible();
    await expect(basicChips.nth(1)).toBeVisible();
    await expect(basicChips).toHaveText(['Angular', 'TypeScript']);

    // Icon: chips with leading mini icons and interactive removal.
    const iconDemo = page.locator('app-chip-icon-demo');
    const iconChips = iconDemo.locator('med-chip');
    await expect(iconChips).toHaveCount(3);
    await expect(iconChips).toHaveText(['Design', 'Frontend', 'Testing']);
    for (let i = 0; i < 3; i++) {
      await expect(iconChips.nth(i).locator('med-icon i').first()).toBeVisible();
    }
    await iconChips.first().getByRole('button', { name: 'Remove' }).click();
    await expect(iconChips).toHaveCount(2);
    await expect(iconChips).toHaveText(['Frontend', 'Testing']);

    // Image: local images load cleanly, and broken image falls back to icon.
    const imageDemo = page.locator('app-chip-image-demo');
    const imageChips = imageDemo.locator('med-chip');
    await expect(imageChips).toHaveCount(3);
    await expect(imageChips).toHaveText(['Camila Reis', 'Diego Souza', 'Fallback']);
    const expectedAlts = ['Camila Reis', 'Diego Souza'];
    for (let i = 0; i < 2; i++) {
      const img = imageChips.nth(i).locator('img');
      await expect(img).toBeVisible();
      await expect(img).toHaveAttribute('alt', expectedAlts[i]);
      const info = await img.evaluate((el: HTMLImageElement) => ({
        src: el.currentSrc || el.src,
        complete: el.complete,
        naturalWidth: el.naturalWidth,
      }));
      expect(info.src).toMatch(/^data:image\//);
      expect(info.complete).toBe(true);
      expect(info.naturalWidth).toBeGreaterThan(0);
    }
    await expect(imageChips.nth(2).locator('img')).toHaveCount(0);
    await expect(imageChips.nth(2).locator('med-icon i')).toBeVisible();

    // Template: custom #removeicon template and custom projected content.
    const templateDemo = page.locator('app-chip-template-demo');
    await expect(templateDemo.locator('med-chip')).toHaveCount(2);
    await expect(templateDemo.locator('med-chip button [data-testid="custom-remove-icon"]')).toBeVisible();
    await expect(templateDemo.locator('med-chip [data-testid="custom-chip-badge"]')).toBeVisible();
    await expect(templateDemo.locator('med-chip').nth(1)).toContainText('Release');

    // Accessibility: removable chips expose descriptive removeLabel in the accessibility tree.
    const a11yDemo = page.locator('app-chip-accessibility-demo');
    const removeAngular = a11yDemo.getByRole('button', { name: 'Remove Angular tag' });
    const removeTs = a11yDemo.getByRole('button', { name: 'Remove TypeScript tag' });
    await expect(removeAngular).toBeVisible();
    await expect(removeTs).toBeVisible();
    await removeAngular.click();
    await expect(a11yDemo.getByRole('button', { name: 'Remove Angular tag' })).toHaveCount(0);
    await expect(removeTs).toBeVisible();

    // No missing-icon placeholders or hydration/runtime errors.
    await expect(page.locator('app-component-doc med-icon svg rect[stroke-dasharray]')).toHaveCount(0);
    expect(missingIconWarnings).toEqual([]);
    expect(errors).toEqual([]);
  });
});
