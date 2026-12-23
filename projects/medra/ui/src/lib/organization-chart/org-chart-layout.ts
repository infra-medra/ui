import { OrgChartNode } from './organization-chart.types';

/** Direction the levels of the chart run in: down the page (`vertical`) or across it (`horizontal`). */
export type OrgChartOrientation = 'vertical' | 'horizontal';

/** Reading direction of the chart; `rtl` mirrors the layout. */
export type OrgChartDirection = 'ltr' | 'rtl';

/** Size of a node box in pixels, `[width, height]`: one size for every node or a function of the node and its depth (1 for roots). */
export type OrgChartNodeSize = readonly [number, number] | ((node: OrgChartNode, level: number) => readonly [number, number]);

export interface OrgChartLayoutOptions {
  readonly nodeSize: OrgChartNodeSize;
  /** Screen-space gaps in pixels, `[horizontal, vertical]`: in a vertical chart siblings are separated by the first and levels by the second, in a horizontal chart the other way round. */
  readonly gap: readonly [number, number];
  readonly orientation: OrgChartOrientation;
  readonly direction: OrgChartDirection;
  /** Whether a parent shows its children. */
  readonly isExpanded: (node: OrgChartNode) => boolean;
}

/** One laid-out node. Positions are in content pixels, the top-left corner of the box. */
export interface OrgChartLayoutBox {
  readonly node: OrgChartNode;
  /** Depth in the chart, 1 for roots. */
  readonly level: number;
  /** Index in `boxes` of the parent, or -1 for a root. */
  readonly parent: number;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  /** Number of children in the data, shown or not. */
  readonly childCount: number;
  /** 1-based position among the siblings (roots are siblings of each other). */
  readonly position: number;
  /** Number of siblings, the box included. */
  readonly setSize: number;
  /** Whether the children are shown (always `true` for leaves). */
  readonly expanded: boolean;
  /** Number of descendants hidden by this node being collapsed, 0 otherwise. */
  readonly hiddenCount: number;
}

export interface OrgChartLayoutEdge {
  /** Index in `boxes` of the parent. */
  readonly from: number;
  /** Index in `boxes` of the child. */
  readonly to: number;
}

export interface OrgChartLayout {
  /** Visible nodes in pre-order: a parent comes before its children. */
  readonly boxes: readonly OrgChartLayoutBox[];
  readonly edges: readonly OrgChartLayoutEdge[];
  /** Rectangle enclosing every box, starting at the origin. */
  readonly bounds: { readonly x: number; readonly y: number; readonly width: number; readonly height: number };
}

/** Counts every descendant of `node` without recursion, so a very deep chain cannot overflow the stack. */
function countDescendants(node: OrgChartNode): number {
  let count = 0;
  const stack: OrgChartNode[] = [node];
  while (stack.length) {
    const children = stack.pop()?.children;
    if (children) {
      count += children.length;
      for (const child of children) {
        stack.push(child);
      }
    }
  }
  return count;
}

/**
 * Computes where every visible node of an organization chart goes, from the data alone: no DOM
 * measurement and no Angular, so it is cheap to run, easy to test and can move to a worker.
 *
 * Each subtree takes as much room on the cross axis as the wider of its root box and its children
 * side by side; a parent is centered over the span between its first and last child. Rows (one per
 * level) are as tall on the main axis as their tallest box, and shorter boxes are centered in the
 * row. Both passes are iterative and linear in the number of visible nodes.
 */
export function computeOrgChartLayout(roots: readonly OrgChartNode[], options: OrgChartLayoutOptions): OrgChartLayout {
  const { nodeSize, gap, orientation, direction, isExpanded } = options;
  const vertical = orientation === 'vertical';
  const crossGap = vertical ? gap[0] : gap[1];
  const mainGap = vertical ? gap[1] : gap[0];
  const sizeOf = typeof nodeSize === 'function' ? nodeSize : () => nodeSize;

  const nodes: OrgChartNode[] = [];
  const levels: number[] = [];
  const parents: number[] = [];
  const kids: number[][] = [];
  const shown: boolean[] = [];
  const hidden: number[] = [];
  const positions: number[] = [];
  const widths: number[] = [];
  const heights: number[] = [];

  // Pre-order flatten, skipping the children of collapsed nodes.
  const stack: { node: OrgChartNode; level: number; parent: number }[] = [];
  for (let i = roots.length - 1; i >= 0; i--) {
    stack.push({ node: roots[i], level: 1, parent: -1 });
  }
  const rootIndexes: number[] = [];
  while (stack.length) {
    const { node, level, parent } = stack.pop() as { node: OrgChartNode; level: number; parent: number };
    const index = nodes.length;
    const children = node.children ?? [];
    const open = children.length === 0 || isExpanded(node);
    const [width, height] = sizeOf(node, level);
    nodes.push(node);
    levels.push(level);
    parents.push(parent);
    kids.push([]);
    shown.push(open);
    hidden.push(open ? 0 : countDescendants(node));
    widths.push(width);
    heights.push(height);
    if (parent === -1) {
      rootIndexes.push(index);
      positions.push(rootIndexes.length);
    } else {
      kids[parent].push(index);
      positions.push(kids[parent].length);
    }
    if (open) {
      for (let i = children.length - 1; i >= 0; i--) {
        stack.push({ node: children[i], level: level + 1, parent: index });
      }
    }
  }

  const count = nodes.length;
  const cross = vertical ? widths : heights;
  const main = vertical ? heights : widths;

  // Row sizes on the main axis.
  const rowSize: number[] = [];
  for (let i = 0; i < count; i++) {
    const row = levels[i] - 1;
    rowSize[row] = Math.max(rowSize[row] ?? 0, main[i]);
  }
  const rowStart: number[] = [];
  let mainCursor = 0;
  for (let row = 0; row < rowSize.length; row++) {
    rowStart[row] = mainCursor;
    mainCursor += rowSize[row] + mainGap;
  }
  const mainTotal = rowSize.length ? mainCursor - mainGap : 0;

  // Bottom-up (reverse pre-order): extent of each subtree, offset of each child inside its parent's
  // extent, and the center of each box relative to the start of its own extent.
  const extent: number[] = new Array(count).fill(0);
  const offset: number[] = new Array(count).fill(0);
  const center: number[] = new Array(count).fill(0);
  for (let i = count - 1; i >= 0; i--) {
    const children = kids[i];
    if (children.length === 0) {
      extent[i] = cross[i];
      center[i] = cross[i] / 2;
      continue;
    }
    let span = 0;
    for (const child of children) {
      span += extent[child];
    }
    span += crossGap * (children.length - 1);
    extent[i] = Math.max(cross[i], span);
    let cursor = (extent[i] - span) / 2;
    for (const child of children) {
      offset[child] = cursor;
      cursor += extent[child] + crossGap;
    }
    const first = children[0];
    const last = children[children.length - 1];
    center[i] = (offset[first] + center[first] + offset[last] + center[last]) / 2;
  }

  // Top-down: absolute start of each extent on the cross axis.
  const start: number[] = new Array(count).fill(0);
  let rootCursor = 0;
  for (const root of rootIndexes) {
    start[root] = rootCursor;
    rootCursor += extent[root] + crossGap;
  }
  const crossTotal = rootIndexes.length ? rootCursor - crossGap : 0;
  for (let i = 0; i < count; i++) {
    for (const child of kids[i]) {
      start[child] = start[i] + offset[child];
    }
  }

  const rtl = direction === 'rtl';
  const boxes: OrgChartLayoutBox[] = [];
  const edges: OrgChartLayoutEdge[] = [];
  for (let i = 0; i < count; i++) {
    const row = levels[i] - 1;
    let crossPos = start[i] + center[i] - cross[i] / 2;
    let mainPos = rowStart[row] + (rowSize[row] - main[i]) / 2;
    if (rtl) {
      if (vertical) {
        crossPos = crossTotal - crossPos - cross[i];
      } else {
        mainPos = mainTotal - mainPos - main[i];
      }
    }
    boxes.push({
      node: nodes[i],
      level: levels[i],
      parent: parents[i],
      x: vertical ? crossPos : mainPos,
      y: vertical ? mainPos : crossPos,
      width: widths[i],
      height: heights[i],
      childCount: nodes[i].children?.length ?? 0,
      position: positions[i],
      setSize: parents[i] === -1 ? rootIndexes.length : kids[parents[i]].length,
      expanded: shown[i],
      hiddenCount: hidden[i],
    });
    if (parents[i] !== -1) {
      edges.push({ from: parents[i], to: i });
    }
  }

  return {
    boxes,
    edges,
    bounds: { x: 0, y: 0, width: vertical ? crossTotal : mainTotal, height: vertical ? mainTotal : crossTotal },
  };
}

/**
 * SVG path of the connector from a parent box to one of its children: an elbow that leaves the side
 * of the parent facing the children, runs to halfway between the two boxes, shifts across and
 * enters the child. The side follows the orientation and, for a horizontal chart, the direction.
 */
export function orgChartEdgePath(from: OrgChartBox, to: OrgChartBox, orientation: OrgChartOrientation, direction: OrgChartDirection): string {
  if (orientation === 'vertical') {
    const startX = from.x + from.width / 2;
    const startY = from.y + from.height;
    const endX = to.x + to.width / 2;
    const midY = (startY + to.y) / 2;
    return `M${startX} ${startY} V${midY} H${endX} V${to.y}`;
  }
  const rtl = direction === 'rtl';
  const startX = rtl ? from.x : from.x + from.width;
  const startY = from.y + from.height / 2;
  const endX = rtl ? to.x + to.width : to.x;
  const endY = to.y + to.height / 2;
  const midX = (startX + endX) / 2;
  return `M${startX} ${startY} H${midX} V${endY} H${endX}`;
}

/** The rectangle of a box. */
type OrgChartBox = Pick<OrgChartLayoutBox, 'x' | 'y' | 'width' | 'height'>;
