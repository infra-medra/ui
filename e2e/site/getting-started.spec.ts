import { expect, test } from '@playwright/test';

test.describe('Getting started section', () => {
  // SITE-014.S1
  test('SITE-014.S1: the sidebar lists every getting-started page', async ({ page }) => {
    await page.goto('/docs/getting-started/introduction');
    const sidebar = page.getByRole('navigation', { name: 'Sidebar' });

    for (const label of ['Introduction', 'Installation', 'Quick start', 'Icons']) {
      await expect(sidebar.getByRole('link', { name: label })).toBeVisible();
    }

    for (const slug of ['introduction', 'installation', 'quick-start', 'icons']) {
      const response = await page.goto(`/docs/getting-started/${slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    }
  });

  // DOC-003.S1
  test('DOC-003.S1: Getting Started pages render clear step-by-step layout and navigation', async ({ page }) => {
    const pages = [
      { slug: 'introduction', hasPrev: false, nextLabel: 'Installation', minCodeBlocks: 0 },
      { slug: 'installation', hasPrev: true, prevLabel: 'Introduction', nextLabel: 'Quick start', minCodeBlocks: 2 },
      { slug: 'quick-start', hasPrev: true, prevLabel: 'Installation', nextLabel: 'Icons', minCodeBlocks: 1 },
      { slug: 'icons', hasPrev: true, prevLabel: 'Quick start', nextLabel: 'Foundations Overview', minCodeBlocks: 2 },
    ];

    for (const item of pages) {
      const response = await page.goto(`/docs/getting-started/${item.slug}`);
      expect(response?.status()).toBe(200);

      await expect(page.locator('main article h1')).toBeVisible();
      await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible();

      const h2Count = await page.locator('main article h2').count();
      expect(h2Count, `${item.slug} should have structured h2 sections`).toBeGreaterThanOrEqual(2);

      if (item.minCodeBlocks > 0) {
        expect(await page.locator('main article app-code-block').count()).toBeGreaterThanOrEqual(item.minCodeBlocks);
      }

      const pagination = page.getByRole('navigation', { name: 'Getting started pagination' });
      await expect(pagination).toBeVisible();
      if (item.hasPrev && item.prevLabel) {
        await expect(pagination.getByRole('link', { name: new RegExp(item.prevLabel, 'i') })).toBeVisible();
      }
      await expect(pagination.getByRole('link', { name: new RegExp(item.nextLabel, 'i') })).toBeVisible();

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflow).toBe(false);
    }

    await page.goto('/docs/getting-started/quick-start');
    await expect(page.locator('main article med-checkbox')).toBeVisible();

    await page.goto('/docs/getting-started/icons');
    expect(await page.locator('main article med-icon').count()).toBeGreaterThanOrEqual(4);
  });
});
