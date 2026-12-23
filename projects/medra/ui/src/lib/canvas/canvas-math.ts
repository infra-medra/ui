/**
 * Pure geometry for `med-canvas`: no Angular, no DOM, plain numbers. A
 * `CanvasTransform` maps content space to viewport space as
 * `screen = content * scale + (x, y)`.
 */
export interface CanvasTransform {
  readonly x: number;
  readonly y: number;
  readonly scale: number;
}

export interface CanvasSize {
  readonly width: number;
  readonly height: number;
}

export interface CanvasPoint {
  readonly x: number;
  readonly y: number;
}

export interface CanvasRect extends CanvasPoint, CanvasSize {}

export interface ZoomLimits {
  readonly min: number;
  readonly max: number;
}

export interface MinimapMapping {
  readonly scale: number;
  readonly offsetX: number;
  readonly offsetY: number;
  readonly originX: number;
  readonly originY: number;
}

export function clampScale(scale: number, limits: ZoomLimits): number {
  return Math.min(limits.max, Math.max(limits.min, scale));
}

/** Zooms to `nextScale` (clamped) keeping the content point under `origin` (viewport coordinates) fixed on screen. */
export function zoomAt(transform: CanvasTransform, nextScale: number, origin: CanvasPoint, limits: ZoomLimits): CanvasTransform {
  const scale = clampScale(nextScale, limits);
  if (scale === transform.scale) {
    return transform;
  }
  const ratio = scale / transform.scale;
  return {
    x: origin.x - (origin.x - transform.x) * ratio,
    y: origin.y - (origin.y - transform.y) * ratio,
    scale,
  };
}

export function panBy(transform: CanvasTransform, dx: number, dy: number): CanvasTransform {
  return { x: transform.x + dx, y: transform.y + dy, scale: transform.scale };
}

/** The largest scale within `limits` at which `content` plus `padding` fits `viewport`, centered. Empty content resets to scale 1. */
export function fitTransform(viewport: CanvasSize, content: CanvasRect, padding: number, limits: ZoomLimits): CanvasTransform {
  if (content.width <= 0 || content.height <= 0) {
    return { x: viewport.width / 2 - (content.x + content.width / 2), y: viewport.height / 2 - (content.y + content.height / 2), scale: clampScale(1, limits) };
  }
  const availableWidth = Math.max(1, viewport.width - 2 * padding);
  const availableHeight = Math.max(1, viewport.height - 2 * padding);
  const scale = clampScale(Math.min(availableWidth / content.width, availableHeight / content.height), limits);
  return {
    x: (viewport.width - content.width * scale) / 2 - content.x * scale,
    y: (viewport.height - content.height * scale) / 2 - content.y * scale,
    scale,
  };
}

/** Centers `rect` (content space) in the viewport; `scale` of `null` keeps the current scale. */
export function focusTransform(viewport: CanvasSize, rect: CanvasRect, current: CanvasTransform, scale: number | null, limits: ZoomLimits): CanvasTransform {
  const next = clampScale(scale ?? current.scale, limits);
  return {
    x: viewport.width / 2 - (rect.x + rect.width / 2) * next,
    y: viewport.height / 2 - (rect.y + rect.height / 2) * next,
    scale: next,
  };
}

/** The part of the content currently visible, in content space. */
export function visibleRect(transform: CanvasTransform, viewport: CanvasSize): CanvasRect {
  return {
    // `+ 0` turns a negative zero into a plain zero.
    x: -transform.x / transform.scale + 0,
    y: -transform.y / transform.scale + 0,
    width: viewport.width / transform.scale,
    height: viewport.height / transform.scale,
  };
}

/** Maps `content` bounds into a `minimap` box (minus `padding` on every side), preserving the aspect ratio and centering. */
export function minimapMapping(content: CanvasRect, minimap: CanvasSize, padding = 0): MinimapMapping {
  const innerWidth = Math.max(1, minimap.width - 2 * padding);
  const innerHeight = Math.max(1, minimap.height - 2 * padding);
  if (content.width <= 0 || content.height <= 0) {
    return { scale: 1, offsetX: padding, offsetY: padding, originX: content.x, originY: content.y };
  }
  const scale = Math.min(innerWidth / content.width, innerHeight / content.height);
  return {
    scale,
    offsetX: padding + (innerWidth - content.width * scale) / 2,
    offsetY: padding + (innerHeight - content.height * scale) / 2,
    originX: content.x,
    originY: content.y,
  };
}

export function toMinimap(mapping: MinimapMapping, point: CanvasPoint): CanvasPoint {
  return { x: (point.x - mapping.originX) * mapping.scale + mapping.offsetX, y: (point.y - mapping.originY) * mapping.scale + mapping.offsetY };
}

export function fromMinimap(mapping: MinimapMapping, point: CanvasPoint): CanvasPoint {
  return { x: (point.x - mapping.offsetX) / mapping.scale + mapping.originX, y: (point.y - mapping.offsetY) / mapping.scale + mapping.originY };
}
