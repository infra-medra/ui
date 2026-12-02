import { expect, test, type Locator } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-vertical',
  'example-type',
  'example-content',
  'example-custom',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

interface SegmentMetrics {
  width: number;
  height: number;
  borderTopStyle: string;
  borderLeftStyle: string;
  backgroundColor: string;
}

function segment(divider: Locator, which: 'leading' | 'trailing'): Promise<SegmentMetrics> {
  return divider.locator(`[data-segment="${which}"]`).evaluate((el) => {
    const rect = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    return {
      width: rect.width,
      height: rect.height,
      borderTopStyle: style.borderTopStyle,
      borderLeftStyle: style.borderLeftStyle,
      backgroundColor: style.backgroundColor,
    };
  });
}

test.describe('Divider docs page', () => {
  // @scenario CNT-107.S1
  test('CNT-107.S1: every example section is reachable with prose, a working demo and a code block', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(msg.text())) {
        errors.push(msg.text());
      }
    });

    await page.goto('/docs/components/divider', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Divider', level: 1 })).toBeVisible();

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
        page.locator(`h2#${id} + app-prose + div > app-divider-${slug}-demo`),
      ).toHaveCount(1);
      await expect(page.locator(`h2#${id} + app-prose + div + div > app-code-block`)).toHaveCount(
        1,
      );
    }

    // Basic: horizontal lines spanning their container.
    const basic = page.locator('app-divider-basic-demo').getByRole('separator');
    expect(await basic.count()).toBeGreaterThan(0);
    const basicFirst = basic.first();
    await expect(basicFirst).toHaveAttribute('aria-orientation', 'horizontal');
    const basicBox = (await basicFirst.boundingBox())!;
    const basicContainer = (await basicFirst.evaluate(
      (el) => el.parentElement!.clientWidth,
    )) as number;
    expect(basicBox.width).toBeGreaterThan(100);
    expect(Math.abs(basicBox.width - basicContainer)).toBeLessThanOrEqual(1);
    const basicLeading = await segment(basicFirst, 'leading');
    expect(basicLeading.height).toBeGreaterThan(0);

    // Vertical: vertical lines with a visible height.
    const vertical = page.locator('app-divider-vertical-demo').getByRole('separator');
    expect(await vertical.count()).toBeGreaterThan(0);
    for (const divider of await vertical.all()) {
      await expect(divider).toHaveAttribute('aria-orientation', 'vertical');
      const box = (await divider.boundingBox())!;
      expect(box.height).toBeGreaterThanOrEqual(12);
      expect(box.width).toBeLessThanOrEqual(2);
    }

    // Type: a solid, a dashed and a dotted line.
    const typeStyles: string[] = [];
    for (const divider of await page
      .locator('app-divider-type-demo')
      .getByRole('separator')
      .all()) {
      const lead = await segment(divider, 'leading');
      typeStyles.push(
        lead.borderTopStyle === 'none' && lead.backgroundColor !== 'rgba(0, 0, 0, 0)'
          ? 'solid'
          : lead.borderTopStyle,
      );
    }
    expect(typeStyles).toEqual(expect.arrayContaining(['solid', 'dashed', 'dotted']));

    // Content: each label has a line on both sides, placed start, center and end.
    const content = page.locator('app-divider-content-demo');
    const overview = content.getByRole('separator').filter({ hasText: 'Overview' });
    const details = content.getByRole('separator').filter({ hasText: 'Details' });
    const contact = content.getByRole('separator').filter({ hasText: 'Contact' });
    const [ovLead, ovTrail] = [
      await segment(overview, 'leading'),
      await segment(overview, 'trailing'),
    ];
    const [deLead, deTrail] = [
      await segment(details, 'leading'),
      await segment(details, 'trailing'),
    ];
    const [coLead, coTrail] = [
      await segment(contact, 'leading'),
      await segment(contact, 'trailing'),
    ];
    for (const s of [ovLead, ovTrail, deLead, deTrail, coLead, coTrail]) {
      expect(s.width).toBeGreaterThan(0);
    }
    expect(ovLead.width).toBeLessThanOrEqual(20);
    expect(ovTrail.width).toBeGreaterThan(ovLead.width * 4);
    expect(Math.abs(deLead.width - deTrail.width)).toBeLessThanOrEqual(2);
    expect(coTrail.width).toBeLessThanOrEqual(20);
    expect(coLead.width).toBeGreaterThan(coTrail.width * 4);
    expect(coLead.borderTopStyle).toBe('dashed');
    expect(coTrail.borderTopStyle).toBe('dashed');

    // Custom: a line colored differently from Basic's.
    const custom = page.locator('app-divider-custom-demo').getByRole('separator').first();
    const customLead = await segment(custom, 'leading');
    expect(customLead.backgroundColor).not.toBe(basicLeading.backgroundColor);
    expect(customLead.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');

    // Accessibility: separators exposing their orientation.
    const accessibility = page.locator('app-divider-accessibility-demo').getByRole('separator');
    const orientations = await accessibility.evaluateAll((els) =>
      els.map((el) => el.getAttribute('aria-orientation')),
    );
    expect(orientations).toEqual(expect.arrayContaining(['horizontal', 'vertical']));

    expect(errors).toEqual([]);
  });
});
