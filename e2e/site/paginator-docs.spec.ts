import { expect, Page, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-rows-per-page',
  'example-first-last-jump',
  'example-page-links',
  'example-current-page-report',
  'example-template',
  'example-icons',
  'example-images',
  'example-localization',
  'example-accessibility',
];

/** Opens the `med-select` named `label` inside `scope` and picks the option whose text is `option`. */
async function choose(page: Page, scope: ReturnType<Page['locator']>, label: string, option: string): Promise<void> {
  await scope.getByRole('combobox', { name: label }).click();
  await page.getByRole('listbox').getByRole('option', { name: option, exact: true }).click();
  await expect(page.getByRole('listbox')).toHaveCount(0);
}

test.describe('Paginator docs page', () => {
  test('NAV-032.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/paginator', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Paginator', level: 1 })).toBeVisible();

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
      await expect(page.locator(`app-paginator-${slug}-demo med-paginator`).first()).toBeVisible();
    }

    // Basic: Next moves the page and the pageChange state is shown.
    const basic = page.locator('app-paginator-basic-demo');
    await expect(basic.getByTestId('paginator-basic-state')).toHaveText('Page 1 of 12');
    await basic.getByRole('button', { name: 'Next page' }).click();
    await expect(basic.getByTestId('paginator-basic-state')).toHaveText('Page 2 of 12');

    // Rows per page: page size, then the show-all entry.
    const rows = page.locator('app-paginator-rows-per-page-demo');
    await expect(rows).toContainText('Showing 1-10 of 97');
    await choose(page, rows, 'Rows per page', '20');
    await expect(rows).toContainText('Showing 1-20 of 97');
    await choose(page, rows, 'Rows per page', 'All');
    await expect(rows).toContainText('Showing 1-97 of 97');

    // First/last and jump to page: Last button, jump dropdown and jump input.
    const jump = page.locator('app-paginator-first-last-jump-demo');
    await jump.getByRole('button', { name: 'Last page' }).click();
    await expect(jump).toContainText('Showing 91-97 of 97');
    await choose(page, jump, 'Go to page', '3');
    await expect(jump).toContainText('Showing 21-30 of 97');
    const jumpInput = jump.locator('input[type="number"]');
    await jumpInput.fill('5');
    await jumpInput.press('Enter');
    await expect(jump).toContainText('Showing 41-50 of 97');

    // Page links: a narrow window, and a paginator with no page links at all.
    const links = page.locator('app-paginator-page-links-demo med-paginator');
    await expect(links.nth(0).locator('button[aria-label^="Page "]')).toHaveCount(3);
    await expect(links.nth(1).locator('button[aria-label^="Page "]')).toHaveCount(0);
    await expect(links.nth(1).getByRole('button', { name: 'Next page' })).toBeVisible();

    // Current page report: custom template, polite live region.
    const report = page.locator('app-paginator-current-page-report-demo');
    const reportText = report.locator('[aria-live="polite"]');
    await expect(reportText).toHaveText('1 - 10 of 120');
    await report.getByRole('button', { name: 'Next page' }).click();
    await expect(reportText).toHaveText('11 - 20 of 120');

    // Template: start/end templates follow the state; the end action resets to page 1.
    const template = page.locator('app-paginator-template-demo');
    await expect(template.getByTestId('paginator-template-start')).toHaveText('Page 1 of 10');
    await template.getByRole('button', { name: 'Next page' }).click();
    await expect(template.getByTestId('paginator-template-start')).toHaveText('Page 2 of 10');
    await template.getByRole('button', { name: 'Back to first page' }).click();
    await expect(template.getByTestId('paginator-template-start')).toHaveText('Page 1 of 10');

    // Icons: custom icons keep the accessible names and still navigate.
    const icons = page.locator('app-paginator-icons-demo');
    await icons.getByRole('button', { name: 'Next page' }).click();
    await expect(icons).toContainText('Showing 11-20 of 50');
    await expect(icons.getByRole('button', { name: 'Previous page' }).locator('med-icon i')).toHaveCount(1);

    // Images: one record per page drives the displayed image.
    const images = page.locator('app-paginator-images-demo');
    await expect(images.getByRole('img')).toHaveAttribute('alt', 'Illustration 1 of 6');
    await images.getByRole('button', { name: 'Next page' }).click();
    await expect(images.getByRole('img')).toHaveAttribute('alt', 'Illustration 2 of 6');
    await choose(page, images, 'Go to page', '5');
    await expect(images.getByRole('img')).toHaveAttribute('alt', 'Illustration 5 of 6');

    // Localization: de-DE grouping in the report and the page buttons.
    const locale = page.locator('app-paginator-localization-demo');
    await expect(locale).toContainText('Showing 1-10 of 12.500');
    await locale.getByRole('button', { name: 'Last page' }).click();
    await expect(locale).toContainText('Showing 12.491-12.500 of 12.500');
    await expect(locale.locator('button[aria-current="page"]')).toHaveText('1.250');

    // Accessibility: labelled navigation, toolbar with a roving tab stop moved by arrow keys.
    const a11y = page.locator('app-paginator-accessibility-demo');
    await expect(a11y.getByRole('navigation', { name: 'Search results pages' })).toBeVisible();
    const toolbar = a11y.getByRole('toolbar', { name: 'Search results pages' });
    const current = toolbar.locator('button[aria-current="page"]');
    await expect(current).toHaveAttribute('tabindex', '0');
    await current.focus();
    await page.keyboard.press('ArrowRight');
    await expect(toolbar.getByRole('button', { name: 'Page 2' })).toBeFocused();
    await page.keyboard.press('End');
    await expect(toolbar.getByRole('button', { name: 'Next page' })).toBeFocused();

    expect(errors).toEqual([]);
  });
});
