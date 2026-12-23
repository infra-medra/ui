import {
  CanvasTransform,
  clampScale,
  fitTransform,
  focusTransform,
  fromMinimap,
  minimapMapping,
  panBy,
  toMinimap,
  visibleRect,
  zoomAt,
} from './canvas-math';

const LIMITS = { min: 0.5, max: 2 };
const IDENTITY: CanvasTransform = { x: 0, y: 0, scale: 1 };

describe('clampScale', () => {
  it('keeps values inside the limits and passes in-range values through', () => {
    expect(clampScale(10, LIMITS)).toBe(2);
    expect(clampScale(0.01, LIMITS)).toBe(0.5);
    expect(clampScale(1.25, LIMITS)).toBe(1.25);
  });
});

describe('zoomAt', () => {
  it('keeps the content point under the origin fixed on screen', () => {
    const start: CanvasTransform = { x: 40, y: -20, scale: 1 };
    const origin = { x: 300, y: 200 };
    const contentPoint = { x: (origin.x - start.x) / start.scale, y: (origin.y - start.y) / start.scale };
    const next = zoomAt(start, 1.6, origin, LIMITS);
    expect(next.scale).toBe(1.6);
    expect(contentPoint.x * next.scale + next.x).toBeCloseTo(origin.x, 9);
    expect(contentPoint.y * next.scale + next.y).toBeCloseTo(origin.y, 9);
  });

  it('clamps the requested scale and anchors on the clamped value', () => {
    const next = zoomAt(IDENTITY, 10, { x: 100, y: 100 }, LIMITS);
    expect(next.scale).toBe(2);
    expect(100 / 1 * 2 + next.x).toBeCloseTo(100, 9);
  });

  it('returns the same transform when the scale does not change', () => {
    const atMax: CanvasTransform = { x: 5, y: 6, scale: 2 };
    expect(zoomAt(atMax, 3, { x: 10, y: 10 }, LIMITS)).toEqual(atMax);
  });
});

describe('panBy', () => {
  it('adds the delta to the offset and leaves the scale alone', () => {
    expect(panBy({ x: 1, y: 2, scale: 1.5 }, 30, -10)).toEqual({ x: 31, y: -8, scale: 1.5 });
  });
});

describe('fitTransform', () => {
  it('scales a 2000x1000 content to a 1000x500 viewport at 0.5 and centers it', () => {
    const t = fitTransform({ width: 1000, height: 500 }, { x: 0, y: 0, width: 2000, height: 1000 }, 0, { min: 0.1, max: 4 });
    expect(t.scale).toBe(0.5);
    expect(t.x).toBeCloseTo(0, 9);
    expect(t.y).toBeCloseTo(0, 9);
  });

  it('centers the limiting axis slack and honors the padding', () => {
    const t = fitTransform({ width: 1000, height: 1000 }, { x: 0, y: 0, width: 400, height: 200 }, 100, { min: 0.1, max: 4 });
    expect(t.scale).toBe(2);
    expect(t.x).toBeCloseTo(100, 9);
    expect(t.y).toBeCloseTo(300, 9);
  });

  it('accounts for a content origin that is not (0, 0)', () => {
    const t = fitTransform({ width: 800, height: 400 }, { x: -200, y: -100, width: 400, height: 200 }, 0, { min: 0.1, max: 4 });
    expect(t.scale).toBe(2);
    expect(-200 * t.scale + t.x).toBeCloseTo(0, 9);
    expect(-100 * t.scale + t.y).toBeCloseTo(0, 9);
  });

  it('respects the zoom limits and centers anyway', () => {
    const t = fitTransform({ width: 1000, height: 1000 }, { x: 0, y: 0, width: 10, height: 10 }, 0, { min: 0.1, max: 2 });
    expect(t.scale).toBe(2);
    expect(t.x).toBeCloseTo(490, 9);
    expect(t.y).toBeCloseTo(490, 9);
  });

  it('does not produce NaN for empty content', () => {
    const t = fitTransform({ width: 1000, height: 500 }, { x: 0, y: 0, width: 0, height: 0 }, 48, { min: 0.1, max: 4 });
    expect(Number.isFinite(t.scale)).toBe(true);
    expect(t.scale).toBe(1);
  });
});

describe('focusTransform', () => {
  it('centers a content rectangle in the viewport at the current scale by default', () => {
    const t = focusTransform({ width: 1000, height: 600 }, { x: 800, y: 400, width: 100, height: 50 }, { x: 0, y: 0, scale: 1 }, null, LIMITS);
    expect(t.scale).toBe(1);
    expect((800 + 50) * t.scale + t.x).toBeCloseTo(500, 9);
    expect((400 + 25) * t.scale + t.y).toBeCloseTo(300, 9);
  });

  it('applies a requested scale (clamped) before centering', () => {
    const t = focusTransform({ width: 1000, height: 600 }, { x: 0, y: 0, width: 100, height: 100 }, { x: 0, y: 0, scale: 1 }, 5, LIMITS);
    expect(t.scale).toBe(2);
    expect(50 * t.scale + t.x).toBeCloseTo(500, 9);
    expect(50 * t.scale + t.y).toBeCloseTo(300, 9);
  });
});

describe('visibleRect', () => {
  it('maps the viewport to content space', () => {
    expect(visibleRect({ x: -100, y: -50, scale: 2 }, { width: 800, height: 400 })).toEqual({ x: 50, y: 25, width: 400, height: 200 });
  });
});

describe('minimap mapping', () => {
  const content = { x: 0, y: 0, width: 2000, height: 1000 };
  const mapping = minimapMapping(content, { width: 200, height: 150 });

  it('fits the content bounds in the minimap, preserving the aspect ratio and centering', () => {
    expect(mapping.scale).toBeCloseTo(0.1, 9);
    expect(toMinimap(mapping, { x: 0, y: 0 })).toEqual({ x: 0, y: 25 });
    expect(toMinimap(mapping, { x: 2000, y: 1000 })).toEqual({ x: 200, y: 125 });
  });

  it('round-trips a point', () => {
    const p = { x: 1234, y: 567 };
    const back = fromMinimap(mapping, toMinimap(mapping, p));
    expect(back.x).toBeCloseTo(p.x, 9);
    expect(back.y).toBeCloseTo(p.y, 9);
  });

  it('keeps a padding on every side', () => {
    const padded = minimapMapping(content, { width: 200, height: 150 }, 10);
    expect(padded.scale).toBeCloseTo(0.09, 9);
    expect(toMinimap(padded, { x: 0, y: 0 }).x).toBeCloseTo(10, 9);
    expect(toMinimap(padded, { x: 2000, y: 1000 }).x).toBeCloseTo(190, 9);
    expect(toMinimap(padded, { x: 0, y: 0 }).y).toBeCloseTo(10 + (130 - 90) / 2, 9);
  });

  it('does not produce NaN for empty content', () => {
    const empty = minimapMapping({ x: 0, y: 0, width: 0, height: 0 }, { width: 200, height: 150 });
    expect(Number.isFinite(empty.scale)).toBe(true);
  });
});
