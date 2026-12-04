export type SpeedDialDirection =
  'up' | 'down' | 'left' | 'right' | 'up-left' | 'up-right' | 'down-left' | 'down-right';

/** The straight directions a linear or semi-circle layout uses; a diagonal maps to its vertical part. */
export type SpeedDialStraightDirection = 'up' | 'down' | 'left' | 'right';

/** Maps a diagonal direction to its vertical part (`up-left` → `up`) and leaves a straight one unchanged. */
export function verticalDirection(direction: SpeedDialDirection): SpeedDialStraightDirection {
  return direction.startsWith('up-')
    ? 'up'
    : direction.startsWith('down-')
      ? 'down'
      : (direction as SpeedDialStraightDirection);
}

/** Start angle, in radians, of a quarter circle for each direction; each spans a quarter turn clockwise from it. */
export const QUARTER_CIRCLE_START_ANGLE: Record<SpeedDialDirection, number> = {
  up: -Math.PI,
  'up-left': -Math.PI,
  right: -Math.PI / 2,
  'up-right': -Math.PI / 2,
  down: 0,
  'down-right': 0,
  left: Math.PI / 2,
  'down-left': Math.PI / 2,
};

/** Items stack away from the main button along this axis — array order becomes visual order (first item closest to the main button). */
export const DIRECTION_CONTAINER_CLASS: Record<SpeedDialStraightDirection, string> = {
  up: 'flex-col-reverse',
  down: 'flex-col',
  left: 'flex-row-reverse',
  right: 'flex-row',
};

/**
 * The closed-state offset each item slides in from — always rendered (not
 * `@if`-removed), so there's a real transition to animate, same "toggle a
 * class between two baked-in transform states" technique
 * `drawer.styles.ts` already uses for its own open/close slide.
 */
export const DIRECTION_CLOSED_OFFSET_CLASS: Record<SpeedDialStraightDirection, string> = {
  up: 'translate-y-2',
  down: '-translate-y-2',
  left: 'translate-x-2',
  right: '-translate-x-2',
};
