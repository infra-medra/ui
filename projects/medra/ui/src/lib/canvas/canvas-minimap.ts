import { CanvasRect, MinimapMapping } from './canvas-math';

/** Visual state of a minimap rectangle. Items without a state use the neutral color. */
export type CanvasMinimapItemState = 'selected' | 'match' | 'dim';

/** A rectangle of the overview, in content space. */
export interface CanvasMinimapItem extends CanvasRect {
  readonly state?: CanvasMinimapItemState;
}

export interface MinimapSwatch {
  readonly color: string;
  readonly alpha: number;
}

export interface MinimapPalette {
  readonly item: MinimapSwatch;
  readonly selected: MinimapSwatch;
  readonly match: MinimapSwatch;
  readonly dim: MinimapSwatch;
}

/** The subset of `CanvasRenderingContext2D` the minimap needs, so painting is testable with a fake. */
export interface MinimapContext {
  fillStyle: string | CanvasGradient | CanvasPattern;
  globalAlpha: number;
  setTransform(a: number, b: number, c: number, d: number, e: number, f: number): void;
  clearRect(x: number, y: number, width: number, height: number): void;
  fillRect(x: number, y: number, width: number, height: number): void;
}

export const DEFAULT_MINIMAP_PALETTE: MinimapPalette = {
  item: { color: '#94a3b8', alpha: 0.75 },
  selected: { color: '#14b8a6', alpha: 1 },
  match: { color: '#5eead4', alpha: 1 },
  dim: { color: '#94a3b8', alpha: 0.3 },
};

/** Smallest drawn side, in minimap pixels, so that tiny items on a huge chart stay visible. */
const MIN_SIDE = 1;

/** Bounding box of `items`, or an empty rectangle. */
export function itemsBounds(items: readonly CanvasRect[]): CanvasRect {
  if (items.length === 0) {
    return { x: 0, y: 0, width: 0, height: 0 };
  }
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const item of items) {
    minX = Math.min(minX, item.x);
    minY = Math.min(minY, item.y);
    maxX = Math.max(maxX, item.x + item.width);
    maxY = Math.max(maxY, item.y + item.height);
  }
  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
}

/**
 * Paints `items` into a minimap of `width` x `height` CSS pixels backed by a
 * bitmap of `ratio` times that size. Items are drawn grouped by state so the
 * fill style changes at most four times, which keeps tens of thousands of
 * items cheap. Only the nodes are painted; the moving viewport rectangle is a
 * separate element.
 */
export function paintMinimap(
  ctx: MinimapContext,
  items: readonly CanvasMinimapItem[],
  mapping: MinimapMapping,
  width: number,
  height: number,
  palette: MinimapPalette,
  ratio: number,
): void {
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  const groups: Record<'item' | CanvasMinimapItemState, CanvasMinimapItem[]> = { item: [], dim: [], match: [], selected: [] };
  for (const item of items) {
    groups[item.state ?? 'item'].push(item);
  }
  for (const key of ['item', 'dim', 'match', 'selected'] as const) {
    const group = groups[key];
    if (group.length === 0) {
      continue;
    }
    ctx.fillStyle = palette[key].color;
    ctx.globalAlpha = palette[key].alpha;
    for (const item of group) {
      ctx.fillRect(
        (item.x - mapping.originX) * mapping.scale + mapping.offsetX,
        (item.y - mapping.originY) * mapping.scale + mapping.offsetY,
        Math.max(MIN_SIDE, item.width * mapping.scale),
        Math.max(MIN_SIDE, item.height * mapping.scale),
      );
    }
  }
  ctx.globalAlpha = 1;
}
