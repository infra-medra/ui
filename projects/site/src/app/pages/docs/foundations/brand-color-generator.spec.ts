import {
  BRAND_PRESETS,
  RAMP_STEPS,
  formatThemeCss,
  generateBrandRamp,
  isValidHex,
} from './brand-color-generator';

describe('brand-color-generator', () => {
  it('FND-003.S1: exposes the 8 Tailwind brand presets with all 11 steps', () => {
    expect(BRAND_PRESETS.map((p) => p.id)).toEqual([
      'teal',
      'indigo',
      'rose',
      'amber',
      'sky',
      'purple',
      'emerald',
      'blue',
    ]);
    for (const preset of BRAND_PRESETS) {
      for (const step of RAMP_STEPS) {
        expect(isValidHex(preset.ramp[step])).toBe(true);
      }
    }
  });

  it('FND-003.S1: generateBrandRamp anchors 500 to the input hex and produces 11 ordered steps', () => {
    const ramp = generateBrandRamp('#2563eb');
    expect(ramp['500']).toBe('#2563eb');
    for (const step of RAMP_STEPS) {
      expect(isValidHex(ramp[step])).toBe(true);
    }
    expect(ramp['50']).not.toBe(ramp['500']);
    expect(ramp['950']).not.toBe(ramp['500']);
  });

  it('FND-003.S1: formatThemeCss outputs Tailwind var() aliases for presets and hexes for custom colors', () => {
    const presetCss = formatThemeCss({
      presetId: 'indigo',
      radius: 'default',
      scope: ':root',
    });
    expect(presetCss).toContain(':root {');
    for (const step of RAMP_STEPS) {
      expect(presetCss).toContain(`--color-brand-${step}: var(--color-indigo-${step});`);
    }
    expect(presetCss).not.toContain('--radius-md');

    const customCss = formatThemeCss({
      presetId: null,
      customHex: '#e11d48',
      radius: 'round',
      scope: '.my-theme',
    });
    expect(customCss).toContain('.my-theme {');
    expect(customCss).toContain('#e11d48');
    expect(customCss).toContain('--color-brand-50:');
    expect(customCss).toContain('--color-brand-950:');
    expect(customCss).toContain('--radius-sm: 8px;');
    expect(customCss).toContain('--radius-md: 12px;');
    expect(customCss).toContain('--radius-lg: 16px;');
  });
});
