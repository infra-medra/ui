import { expect, test } from '@playwright/test';

const SECTION_IDS = [
  'example-basic',
  'example-multiple',
  'example-icon',
  'example-label',
  'example-minmax',
  'example-vertical',
  'example-size',
  'example-template',
  'example-accessibility',
];

test.use({ viewport: { width: 1280, height: 800 } });

test.describe('MeterGroup docs page', () => {
  // @scenario FBK-027.S1
  test('FBK-027.S1: every example section is reachable with prose, a working demo and a code block', async ({ page }) => {
    const errors: string[] = [];
    const missingIconWarnings: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      const text = msg.text();
      if (msg.type() === 'error' || /NG050[0-5]|hydration/i.test(text)) {
        errors.push(text);
      }
      if (/\[med-icon\].*not registered/i.test(text)) {
        missingIconWarnings.push(text);
      }
    });

    await page.goto('/docs/components/meter-group', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'MeterGroup', level: 1 })).toBeVisible();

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

      const demo = page.locator(`h2#${id} + app-prose + div > app-meter-group-${slug}-demo`);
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

    // Basic: single-item meter with proportional width, legend, and aria-hidden track.
    const basicDemo = page.locator('app-meter-group-basic-demo');
    const basicTrack = basicDemo.locator('med-meter-group > div[aria-hidden="true"]');
    await expect(basicTrack).toBeVisible();
    const basicSegment = basicTrack.locator('> div').first();
    const basicTrackBox = await basicTrack.boundingBox();
    const basicSegBox = await basicSegment.boundingBox();
    expect(basicTrackBox).not.toBeNull();
    expect(basicSegBox).not.toBeNull();
    expect(basicSegBox!.width / basicTrackBox!.width).toBeCloseTo(0.35, 1);
    await expect(basicDemo.getByRole('listitem')).toHaveCount(1);
    await expect(basicDemo).toContainText('Space used');
    await expect(basicDemo).toContainText('35%');

    // Multiple: explicit severities and auto-rotated severities without explicit severity.
    const multipleDemo = page.locator('app-meter-group-multiple-demo');
    const multipleMeters = multipleDemo.locator('med-meter-group');
    await expect(multipleMeters).toHaveCount(2);
    const firstTrack = multipleMeters.nth(0).locator('div[aria-hidden="true"]');
    const firstTrackBox = await firstTrack.boundingBox();
    const firstSegments = firstTrack.locator('> div');
    await expect(firstSegments).toHaveCount(4);
    const firstWidths = await firstSegments.evaluateAll((els) =>
      els.map((el) => el.getBoundingClientRect().width),
    );
    [0.42, 0.28, 0.11, 0.06].forEach((expected, idx) => {
      expect(firstWidths[idx] / firstTrackBox!.width).toBeCloseTo(expected, 2);
    });
    const firstColors = await firstSegments.evaluateAll((els) =>
      els.map((el) => getComputedStyle(el).backgroundColor),
    );
    expect(new Set(firstColors).size).toBe(4);
    const rotatedTrack = multipleMeters.nth(1).locator('div[aria-hidden="true"]');
    const rotatedTrackBox = await rotatedTrack.boundingBox();
    const rotatedSegments = rotatedTrack.locator('> div');
    await expect(rotatedSegments).toHaveCount(3);
    const rotatedWidths = await rotatedSegments.evaluateAll((els) =>
      els.map((el) => el.getBoundingClientRect().width),
    );
    [0.30, 0.25, 0.15].forEach((expected, idx) => {
      expect(rotatedWidths[idx] / rotatedTrackBox!.width).toBeCloseTo(expected, 2);
    });
    const rotatedColors = await rotatedSegments.evaluateAll((els) =>
      els.map((el) => getComputedStyle(el).backgroundColor),
    );
    expect(new Set(rotatedColors).size).toBe(3);

    // Icon: legend items render registered mini icons.
    const iconDemo = page.locator('app-meter-group-icon-demo');
    const iconItems = iconDemo.getByRole('listitem');
    await expect(iconItems).toHaveCount(4);
    await expect(iconDemo.locator('li med-icon[variant="mini"] i')).toHaveCount(4);

    // Label: labelPosition="start" places legend above track, "end" below track, showLegend="false" uses sr-only.
    const labelDemo = page.locator('app-meter-group-label-demo');
    const labelMeters = labelDemo.locator('med-meter-group');
    await expect(labelMeters).toHaveCount(3);
    const startLegendBox = await labelMeters.nth(0).locator('ul').boundingBox();
    const startTrackBox = await labelMeters.nth(0).locator('div[aria-hidden="true"]').boundingBox();
    expect(startLegendBox!.y).toBeLessThan(startTrackBox!.y);
    const endTrackBox = await labelMeters.nth(1).locator('div[aria-hidden="true"]').boundingBox();
    const endLegendBox = await labelMeters.nth(1).locator('ul').boundingBox();
    expect(endLegendBox!.y).toBeGreaterThan(endTrackBox!.y);
    await expect(labelMeters.nth(2).locator('ul.sr-only')).toHaveCount(1);

    // Min and Max: custom bounds scale segment width.
    const minmaxDemo = page.locator('app-meter-group-minmax-demo');
    const minmaxTrack = minmaxDemo.locator('div[aria-hidden="true"]');
    const minmaxSeg = minmaxTrack.locator('> div').first();
    const minmaxTrackBox = await minmaxTrack.boundingBox();
    const minmaxSegBox = await minmaxSeg.boundingBox();
    expect(minmaxSegBox!.width / minmaxTrackBox!.width).toBeCloseTo(0.5, 2);
    await expect(minmaxDemo).toContainText('120 GB');

    // Vertical: orientation="vertical" stacks segments vertically with explicit verticalHeight.
    const verticalDemo = page.locator('app-meter-group-vertical-demo');
    const verticalTrack = verticalDemo.locator('div[aria-hidden="true"]');
    const verticalTrackBox = await verticalTrack.boundingBox();
    expect(verticalTrackBox!.height).toBeGreaterThan(verticalTrackBox!.width);
    expect(verticalTrackBox!.height).toBeCloseTo(160, 0);
    const vSeg0 = await verticalTrack.locator('> div').nth(0).boundingBox();
    const vSeg1 = await verticalTrack.locator('> div').nth(1).boundingBox();
    const vSeg2 = await verticalTrack.locator('> div').nth(2).boundingBox();
    expect(vSeg0!.y).toBeLessThan(vSeg1!.y);
    expect(vSeg1!.y).toBeLessThan(vSeg2!.y);
    [0.42, 0.28, 0.11].forEach((expected, idx) => {
      const segBox = [vSeg0!, vSeg1!, vSeg2!][idx];
      expect(segBox.height / verticalTrackBox!.height).toBeCloseTo(expected, 2);
    });

    // Size: sm, default, lg track thicknesses strictly increase.
    const sizeDemo = page.locator('app-meter-group-size-demo');
    const sizeTracks = sizeDemo.locator('med-meter-group > div[aria-hidden="true"]');
    await expect(sizeTracks).toHaveCount(3);
    const sizeHeights = await sizeTracks.evaluateAll((els) =>
      els.map((el) => el.getBoundingClientRect().height),
    );
    expect(sizeHeights[0]).toBeLessThan(sizeHeights[1]);
    expect(sizeHeights[1]).toBeLessThan(sizeHeights[2]);

    // Template: #start, #end, #label, #meter, and #icon templates render custom content.
    const templateDemo = page.locator('app-meter-group-template-demo');
    await expect(templateDemo).toContainText('Storage summary');
    await expect(templateDemo).toContainText('Total: 60 GB used');
    await expect(templateDemo).toContainText('Custom label:');
    await expect(templateDemo.locator('[data-custom-meter="true"]')).toHaveCount(2);
    await expect(templateDemo.locator('[data-custom-icon="true"]')).toHaveCount(2);

    // Accessibility: decorative bar is aria-hidden while legend remains accessible.
    const a11yDemo = page.locator('app-meter-group-accessibility-demo');
    await expect(a11yDemo.locator('div[aria-hidden="true"]')).toHaveCount(2);
    await expect(a11yDemo.getByRole('list')).toHaveCount(2);
    await expect(a11yDemo.locator('ul.sr-only li')).toHaveCount(2);

    // Zero missing-icon placeholders across the page.
    await expect(page.locator('app-component-doc med-icon svg rect[stroke-dasharray]')).toHaveCount(0);
    expect(missingIconWarnings).toEqual([]);
    expect(errors).toEqual([]);
  });
});
