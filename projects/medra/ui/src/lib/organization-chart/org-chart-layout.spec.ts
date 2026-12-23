import { computeOrgChartLayout, orgChartEdgePath, OrgChartLayoutOptions } from './org-chart-layout';
import { OrgChartNode } from './organization-chart.types';

const options = (overrides: Partial<OrgChartLayoutOptions> = {}): OrgChartLayoutOptions => ({
  nodeSize: [100, 40],
  gap: [20, 40],
  orientation: 'vertical',
  direction: 'ltr',
  isExpanded: (node) => node.expanded !== false,
  ...overrides,
});

const leaf = (label: string): OrgChartNode => ({ label });
const tree = (label: string, ...children: OrgChartNode[]): OrgChartNode => ({ label, children });
const byLabel = (layout: ReturnType<typeof computeOrgChartLayout>, label: string) => {
  const box = layout.boxes.find((b) => b.node.label === label);
  if (!box) {
    throw new Error(`no box for ${label}`);
  }
  return box;
};

describe('computeOrgChartLayout', () => {
  describe('ORG-L01 layout from the data model', () => {
    it('S1: centers a parent over two children separated by the horizontal gap', () => {
      const layout = computeOrgChartLayout([tree('p', leaf('a'), leaf('b'))], options());
      const [p, a, b] = [byLabel(layout, 'p'), byLabel(layout, 'a'), byLabel(layout, 'b')];

      expect(b.x - a.x).toBe(120);
      expect(p.x + p.width / 2).toBe((a.x + a.width / 2 + b.x + b.width / 2) / 2);
      expect([a.x, b.x]).toEqual([0, 120]);
      expect(p.x).toBe(60);
    });

    it('places each level below the previous one, separated by the vertical gap', () => {
      const layout = computeOrgChartLayout([tree('p', leaf('a'))], options());

      expect(byLabel(layout, 'p').y).toBe(0);
      expect(byLabel(layout, 'a').y).toBe(80);
    });

    it('records level and parent index for every box, in pre-order', () => {
      const layout = computeOrgChartLayout([tree('p', tree('a', leaf('c')), leaf('b'))], options());

      expect(layout.boxes.map((b) => b.node.label)).toEqual(['p', 'a', 'c', 'b']);
      expect(layout.boxes.map((b) => b.level)).toEqual([1, 2, 3, 2]);
      expect(layout.boxes.map((b) => b.parent)).toEqual([-1, 0, 1, 0]);
      expect(layout.edges).toEqual([
        { from: 0, to: 1 },
        { from: 1, to: 2 },
        { from: 0, to: 3 },
      ]);
    });

    it('lays several roots side by side, separated by the horizontal gap', () => {
      const layout = computeOrgChartLayout([leaf('r1'), leaf('r2')], options());

      expect(byLabel(layout, 'r1').x).toBe(0);
      expect(byLabel(layout, 'r2').x).toBe(120);
      expect(byLabel(layout, 'r2').parent).toBe(-1);
    });

    it('widens a subtree to a parent wider than its children and centers the children under it', () => {
      const layout = computeOrgChartLayout([tree('p', leaf('a'))], options({ nodeSize: (node) => (node.label === 'p' ? [300, 40] : [100, 40]) }));

      expect(byLabel(layout, 'p').x).toBe(0);
      expect(byLabel(layout, 'a').x).toBe(100);
    });

    it('supports per-node sizes through a function of node and level', () => {
      const layout = computeOrgChartLayout(
        [tree('p', leaf('a'), leaf('b'))],
        options({ nodeSize: (node, level) => (node.label === 'a' ? [100, 40] : level === 1 ? [80, 30] : [60, 60]) }),
      );
      const [a, b] = [byLabel(layout, 'a'), byLabel(layout, 'b')];

      expect([a.width, a.height]).toEqual([100, 40]);
      expect([b.width, b.height]).toEqual([60, 60]);
      expect(b.x - (a.x + a.width)).toBe(20);
      expect(byLabel(layout, 'p').width).toBe(80);
    });

    it('centers boxes of different heights inside their row and puts the next row below the tallest', () => {
      const layout = computeOrgChartLayout(
        [tree('p', leaf('a'), leaf('b'), tree('c', leaf('d')))],
        options({ nodeSize: (node) => (node.label === 'a' ? [100, 100] : [100, 40]) }),
      );

      expect(byLabel(layout, 'a').y).toBe(40 + 40);
      expect(byLabel(layout, 'b').y).toBe(40 + 40 + 30);
      expect(byLabel(layout, 'd').y).toBe(40 + 40 + 100 + 40);
    });

    it('reports the bounds enclosing every box', () => {
      const layout = computeOrgChartLayout([tree('p', leaf('a'), leaf('b'))], options());

      expect(layout.bounds).toEqual({ x: 0, y: 0, width: 220, height: 120 });
    });

    it('returns an empty layout for no roots', () => {
      const layout = computeOrgChartLayout([], options());

      expect(layout.boxes).toEqual([]);
      expect(layout.edges).toEqual([]);
      expect(layout.bounds).toEqual({ x: 0, y: 0, width: 0, height: 0 });
    });
  });

  describe('ORG-L02 collapsed branches', () => {
    it('lays a collapsed node out as a leaf and counts its hidden descendants', () => {
      const root = tree('p', { label: 'a', expanded: false, children: [tree('c', leaf('d')), leaf('e')] }, leaf('b'));
      const layout = computeOrgChartLayout([root], options());
      const a = byLabel(layout, 'a');

      expect(layout.boxes.map((b) => b.node.label)).toEqual(['p', 'a', 'b']);
      expect(a.childCount).toBe(2);
      expect(a.expanded).toBe(false);
      expect(a.hiddenCount).toBe(3);
      expect(byLabel(layout, 'p').hiddenCount).toBe(0);
      expect(byLabel(layout, 'p').expanded).toBe(true);
    });

    it('asks the expanded predicate for every parent', () => {
      const root = tree('p', tree('a', leaf('c')));
      const layout = computeOrgChartLayout([root], options({ isExpanded: (node) => node.label !== 'a' }));

      expect(layout.boxes.map((b) => b.node.label)).toEqual(['p', 'a']);
      expect(byLabel(layout, 'a').hiddenCount).toBe(1);
    });
  });

  describe('ORG-L03 orientation and direction', () => {
    const root = tree('p', leaf('a'), leaf('b'));

    it('S1: horizontal swaps the axes, levels run along x and siblings stack along y', () => {
      const layout = computeOrgChartLayout([root], options({ orientation: 'horizontal', gap: [60, 10] }));
      const [p, a, b] = [byLabel(layout, 'p'), byLabel(layout, 'a'), byLabel(layout, 'b')];

      expect(p.x).toBe(0);
      expect(a.x).toBe(160);
      expect(b.x).toBe(160);
      expect(b.y - a.y).toBe(50);
      expect(p.y + p.height / 2).toBe((a.y + a.height / 2 + b.y + b.height / 2) / 2);
      expect(layout.bounds).toEqual({ x: 0, y: 0, width: 260, height: 90 });
    });

    it('S2: rtl mirrors the sibling order in a vertical chart', () => {
      const ltr = computeOrgChartLayout([root], options());
      const rtl = computeOrgChartLayout([root], options({ direction: 'rtl' }));

      expect(byLabel(rtl, 'a').x).toBe(ltr.bounds.width - byLabel(ltr, 'a').x - 100);
      expect(byLabel(rtl, 'b').x).toBe(0);
      expect(byLabel(rtl, 'p').y).toBe(byLabel(ltr, 'p').y);
    });

    it('S3: rtl puts the root on the right in a horizontal chart', () => {
      const layout = computeOrgChartLayout([root], options({ orientation: 'horizontal', direction: 'rtl', gap: [60, 10] }));

      expect(byLabel(layout, 'p').x).toBe(160);
      expect(byLabel(layout, 'a').x).toBe(0);
      expect(byLabel(layout, 'a').y).toBeLessThan(byLabel(layout, 'b').y);
    });
  });

  describe('ORG-L04 linear cost', () => {
    it('S1: lays out more than 36,000 visible nodes in one go', () => {
      const children = (depth: number): OrgChartNode[] => (depth === 0 ? [] : Array.from({ length: 8 }, (_, i) => ({ label: `n${depth}-${i}`, children: children(depth - 1) })));
      const root: OrgChartNode = { label: 'root', children: children(5) };
      const start = performance.now();
      const layout = computeOrgChartLayout([root], options());
      const elapsed = performance.now() - start;

      expect(layout.boxes.length).toBe(1 + 8 + 64 + 512 + 4096 + 32768);
      expect(layout.boxes.length).toBeGreaterThan(36000);
      expect(elapsed).toBeLessThan(2000);
    });

    it('survives a chain far deeper than the call stack allows', () => {
      let node: OrgChartNode = leaf('bottom');
      for (let i = 0; i < 30000; i++) {
        node = tree(`n${i}`, node);
      }
      const layout = computeOrgChartLayout([node], options());

      expect(layout.boxes.length).toBe(30001);
      expect(layout.boxes[30000].level).toBe(30001);
    });
  });

  describe('sibling position', () => {
    it('S1: records each box position among its siblings and the sibling count, roots included', () => {
      const layout = computeOrgChartLayout([tree('p', leaf('a'), leaf('b'), leaf('c')), leaf('r2')], options());
      const at = (label: string) => [byLabel(layout, label).position, byLabel(layout, label).setSize];

      expect(at('p')).toEqual([1, 2]);
      expect(at('r2')).toEqual([2, 2]);
      expect(at('a')).toEqual([1, 3]);
      expect(at('c')).toEqual([3, 3]);
    });
  });

  describe('ORG-L05 connector paths', () => {
    const layout = computeOrgChartLayout([tree('p', leaf('a'), leaf('b'))], options());
    const [p, a] = [byLabel(layout, 'p'), byLabel(layout, 'a')];

    it('S1: a vertical edge leaves the bottom of the parent and enters the top of the child through an elbow', () => {
      expect(orgChartEdgePath(p, a, 'vertical', 'ltr')).toBe('M110 40 V60 H50 V80');
    });

    it('S2: a horizontal edge leaves the right side of the parent in ltr and the left side in rtl', () => {
      const horizontal = computeOrgChartLayout([tree('p', leaf('a'), leaf('b'))], options({ orientation: 'horizontal', gap: [60, 10] }));
      const [hp, ha] = [byLabel(horizontal, 'p'), byLabel(horizontal, 'a')];
      expect(orgChartEdgePath(hp, ha, 'horizontal', 'ltr')).toBe('M100 45 H130 V20 H160');

      const rtl = computeOrgChartLayout([tree('p', leaf('a'), leaf('b'))], options({ orientation: 'horizontal', direction: 'rtl', gap: [60, 10] }));
      const [rp, ra] = [byLabel(rtl, 'p'), byLabel(rtl, 'a')];
      expect(orgChartEdgePath(rp, ra, 'horizontal', 'rtl')).toBe('M160 45 H130 V20 H100');
    });
  });
});
