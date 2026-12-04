/**
 * Pure TypeScript brand-color ramp generator and CSS theme formatter.
 * No Angular imports so Jest can unit-test it directly.
 */

export const RAMP_STEPS = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'] as const;

export type BrandRampStep = (typeof RAMP_STEPS)[number];
export type BrandRamp = Record<BrandRampStep, string>;
export type RadiusPreset = 'none' | 'default' | 'round';
export type ThemeScope = ':root' | '.my-theme';

export interface BrandPreset {
  readonly id: string;
  readonly label: string;
  readonly ramp: BrandRamp;
}

export const BRAND_PRESETS: readonly BrandPreset[] = [
  {
    id: 'teal',
    label: 'Teal',
    ramp: {
      '50': '#f0fdfa',
      '100': '#ccfbf1',
      '200': '#99f6e4',
      '300': '#5eead4',
      '400': '#2dd4bf',
      '500': '#14b8a6',
      '600': '#0d9488',
      '700': '#0f766e',
      '800': '#115e59',
      '900': '#134e4a',
      '950': '#042f2e',
    },
  },
  {
    id: 'indigo',
    label: 'Indigo',
    ramp: {
      '50': '#eef2ff',
      '100': '#e0e7ff',
      '200': '#c7d2fe',
      '300': '#a5b4fc',
      '400': '#818cf8',
      '500': '#6366f1',
      '600': '#4f46e5',
      '700': '#4338ca',
      '800': '#3730a3',
      '900': '#312e81',
      '950': '#1e1b4b',
    },
  },
  {
    id: 'rose',
    label: 'Rose',
    ramp: {
      '50': '#fff1f2',
      '100': '#ffe4e6',
      '200': '#fecdd3',
      '300': '#fda4af',
      '400': '#fb7185',
      '500': '#f43f5e',
      '600': '#e11d48',
      '700': '#be123c',
      '800': '#9f1239',
      '900': '#881337',
      '950': '#4c0519',
    },
  },
  {
    id: 'amber',
    label: 'Amber',
    ramp: {
      '50': '#fffbeb',
      '100': '#fef3c7',
      '200': '#fde68a',
      '300': '#fcd34d',
      '400': '#fbbf24',
      '500': '#f59e0b',
      '600': '#d97706',
      '700': '#b45309',
      '800': '#92400e',
      '900': '#78350f',
      '950': '#451a03',
    },
  },
  {
    id: 'sky',
    label: 'Sky',
    ramp: {
      '50': '#f0f9ff',
      '100': '#e0f2fe',
      '200': '#bae6fd',
      '300': '#7dd3fc',
      '400': '#38bdf8',
      '500': '#0ea5e9',
      '600': '#0284c7',
      '700': '#0369a1',
      '800': '#075985',
      '900': '#0c4a6e',
      '950': '#082f49',
    },
  },
  {
    id: 'purple',
    label: 'Purple',
    ramp: {
      '50': '#faf5ff',
      '100': '#f3e8ff',
      '200': '#e9d5ff',
      '300': '#d8b4fe',
      '400': '#c084fc',
      '500': '#a855f7',
      '600': '#9333ea',
      '700': '#7e22ce',
      '800': '#6b21a8',
      '900': '#581c87',
      '950': '#3b0764',
    },
  },
  {
    id: 'emerald',
    label: 'Emerald',
    ramp: {
      '50': '#ecfdf5',
      '100': '#d1fae5',
      '200': '#a7f3d0',
      '300': '#6ee7b7',
      '400': '#34d399',
      '500': '#10b981',
      '600': '#059669',
      '700': '#047857',
      '800': '#065f46',
      '900': '#064e3b',
      '950': '#022c22',
    },
  },
  {
    id: 'blue',
    label: 'Blue',
    ramp: {
      '50': '#eff6ff',
      '100': '#dbeafe',
      '200': '#bfdbfe',
      '300': '#93c5fd',
      '400': '#60a5fa',
      '500': '#3b82f6',
      '600': '#2563eb',
      '700': '#1d4ed8',
      '800': '#1e40af',
      '900': '#1e3a8a',
      '950': '#172554',
    },
  },
];

const HEX_RE = /^#?[0-9a-fA-F]{6}$/;

export function isValidHex(hex: string): boolean {
  return HEX_RE.test(hex.trim());
}

export function normalizeHex(hex: string): string {
  const clean = hex.trim().replace(/^#/, '').toLowerCase();
  if (!/^[0-9a-f]{6}$/.test(clean)) {
    throw new Error(`Invalid 6-digit hex color: "${hex}"`);
  }
  return `#${clean}`;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = normalizeHex(hex).slice(1);
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return `#${clamp(r)}${clamp(g)}${clamp(b)}`;
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
  else if (max === gn) h = (bn - rn) / d + 2;
  else h = (rn - gn) / d + 4;
  return [h / 6, s, l];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  if (s === 0) {
    const v = l * 255;
    return [v, v, v];
  }
  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [hue2rgb(p, q, h + 1 / 3) * 255, hue2rgb(p, q, h) * 255, hue2rgb(p, q, h - 1 / 3) * 255];
}

const LIGHT_TARGET: Record<'50' | '100' | '200' | '300' | '400', number> = {
  '50': 0.96,
  '100': 0.91,
  '200': 0.83,
  '300': 0.72,
  '400': 0.6,
};

const DARK_TARGET: Record<'600' | '700' | '800' | '900' | '950', number> = {
  '600': 0.82,
  '700': 0.66,
  '800': 0.5,
  '900': 0.36,
  '950': 0.2,
};

/**
 * Derives an 11-step (50–950) brand ramp anchored at `500` from any 6-digit hex color.
 */
export function generateBrandRamp(hex: string): BrandRamp {
  const anchor = normalizeHex(hex);
  const [r, g, b] = hexToRgb(anchor);
  const [h, s, l] = rgbToHsl(r, g, b);

  const ramp: Partial<BrandRamp> = { '500': anchor };

  for (const step of ['50', '100', '200', '300', '400'] as const) {
    const targetL = Math.max(l + (1 - l) * LIGHT_TARGET[step], LIGHT_TARGET[step]);
    const factor = (targetL - l) / Math.max(0.01, 1 - l);
    const targetS = s * (1 - factor * 0.22);
    const [rr, gg, bb] = hslToRgb(h, targetS, Math.min(0.98, targetL));
    ramp[step] = rgbToHex(rr, gg, bb);
  }

  for (const step of ['600', '700', '800', '900', '950'] as const) {
    const scale = DARK_TARGET[step];
    const targetL = l * scale;
    const targetS = Math.min(1, s * (1 + (1 - scale) * 0.12));
    const [rr, gg, bb] = hslToRgb(h, targetS, Math.max(0.06, targetL));
    ramp[step] = rgbToHex(rr, gg, bb);
  }

  return ramp as BrandRamp;
}

export interface FormatThemeCssOptions {
  readonly presetId?: string | null;
  readonly customHex?: string;
  readonly radius: RadiusPreset;
  readonly scope: ThemeScope;
}

export function formatThemeCss(options: FormatThemeCssOptions): string {
  const lines: string[] = [];
  const preset = options.presetId ? BRAND_PRESETS.find((p) => p.id === options.presetId) : undefined;

  lines.push(`${options.scope} {`);
  if (preset) {
    lines.push(`  /* Brand palette: ${preset.label} */`);
    for (const step of RAMP_STEPS) {
      lines.push(`  --color-brand-${step}: var(--color-${preset.id}-${step});`);
    }
  } else {
    const hex = normalizeHex(options.customHex ?? '#14b8a6');
    const ramp = generateBrandRamp(hex);
    lines.push(`  /* Custom brand ramp from ${hex} */`);
    for (const step of RAMP_STEPS) {
      lines.push(`  --color-brand-${step}: ${ramp[step]};`);
    }
  }

  if (options.radius === 'none') {
    lines.push('');
    lines.push('  --radius-sm: 0px;');
    lines.push('  --radius-md: 0px;');
    lines.push('  --radius-lg: 0px;');
  } else if (options.radius === 'round') {
    lines.push('');
    lines.push('  --radius-sm: 8px;');
    lines.push('  --radius-md: 12px;');
    lines.push('  --radius-lg: 16px;');
  }

  lines.push('}');
  return lines.join('\n');
}
