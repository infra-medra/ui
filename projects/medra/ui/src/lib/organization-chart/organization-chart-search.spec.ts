import { Component, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CanvasComponent } from '@medra.dev/ui/canvas';
import { OrganizationChartComponent } from './organization-chart.component';
import { OrgChartNode } from './organization-chart.types';

class FakeResizeObserver {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

const DEV_A: OrgChartNode = { label: 'Dev A' };
const DEV_B: OrgChartNode = { label: 'Dev B' };
const CHART: OrgChartNode = {
  label: 'CEO',
  children: [
    { label: 'CTO', expanded: false, children: [DEV_A, DEV_B] },
    { label: 'CFO', children: [{ label: 'Accountant' }] },
  ],
};

@Component({
  imports: [OrganizationChartComponent],
  template: `
    <med-organization-chart
      viewport="canvas"
      [value]="chart"
      [nodeSize]="[160, 40]"
      [gap]="[20, 40]"
      [(searchQuery)]="query"
      [searchFn]="searchFn()"
      (nodeExpand)="expanded.push($event.label)"
    />
  `,
})
class HostComponent {
  readonly chart = CHART;
  readonly query = signal('');
  readonly searchFn = signal<((node: OrgChartNode, query: string) => boolean) | undefined>(undefined);
  readonly expanded: string[] = [];
  readonly chartRef = viewChild.required(OrganizationChartComponent);
}

function setup() {
  const fixture = TestBed.createComponent(HostComponent);
  fixture.detectChanges();
  const el = fixture.nativeElement as HTMLElement;
  const focus = jest.spyOn(CanvasComponent.prototype, 'focus').mockImplementation(() => undefined);
  const state = (label: string) => {
    const box = Array.from(el.querySelectorAll<HTMLElement>('[data-org-chart-box]')).find((b) => b.textContent?.includes(label));
    return box ? (box.querySelector('[role="treeitem"]') as HTMLElement).getAttribute('data-search') : 'absent';
  };
  return { fixture, el, host: fixture.componentInstance, chart: fixture.componentInstance.chartRef(), focus, state };
}

describe('OrganizationChartComponent search', () => {
  const original = globalThis.ResizeObserver;
  beforeEach(() => {
    globalThis.ResizeObserver = FakeResizeObserver as unknown as typeof ResizeObserver;
  });
  afterEach(() => {
    globalThis.ResizeObserver = original;
    jest.restoreAllMocks();
  });

  describe('ORG-S01 search', () => {
    it('S1: marks matching nodes and dims the others, case-insensitively on the label', () => {
      const { fixture, host, state } = setup();
      host.query.set('cf');
      fixture.detectChanges();

      expect(state('CFO')).toBe('match');
      expect(state('CEO')).toBe('dim');
      expect(state('CTO')).toBe('dim');
      expect(state('Accountant')).toBe('dim');
    });

    it('S2: an empty query marks nothing', () => {
      const { fixture, host, state } = setup();
      host.query.set('cf');
      fixture.detectChanges();
      host.query.set('');
      fixture.detectChanges();

      expect(state('CFO')).toBeNull();
      expect(state('CEO')).toBeNull();
    });

    it('S3: counts matches in collapsed branches and announces the count politely', () => {
      const { fixture, el, host, chart } = setup();
      host.query.set('dev');
      fixture.detectChanges();

      expect(chart.matchCount()).toBe(2);
      const live = el.querySelector('[data-org-chart-search-status]') as HTMLElement;
      expect(live.getAttribute('aria-live')).toBe('polite');
      expect(live.textContent?.trim()).toBe('2 matches');
    });

    it('S4: a custom searchFn decides what matches', () => {
      const { fixture, host, state } = setup();
      host.searchFn.set((node) => node.label === 'CEO');
      host.query.set('anything');
      fixture.detectChanges();

      expect(state('CEO')).toBe('match');
      expect(state('CFO')).toBe('dim');
    });
  });

  describe('ORG-S02 navigate matches', () => {
    it('S1: nextMatch expands the collapsed ancestors of the match, marks it active and focuses it in the canvas', () => {
      const { fixture, host, chart, focus, state } = setup();
      host.query.set('dev');
      fixture.detectChanges();
      chart.nextMatch();
      fixture.detectChanges();

      expect(host.expanded).toEqual(['CTO']);
      expect(chart.activeMatchIndex()).toBe(0);
      expect(state('Dev A')).toBe('active');
      expect(state('Dev B')).toBe('match');
      expect(focus).toHaveBeenCalledTimes(1);
      expect(focus.mock.calls[0][0]).toEqual({ x: 0, y: 160, width: 160, height: 40 });
    });

    it('S2: nextMatch advances and wraps around, previousMatch goes back and wraps', () => {
      const { fixture, host, chart, focus } = setup();
      host.query.set('dev');
      fixture.detectChanges();
      chart.nextMatch();
      chart.nextMatch();
      expect(chart.activeMatchIndex()).toBe(1);
      expect(focus.mock.calls[1][0]).toEqual({ x: 180, y: 160, width: 160, height: 40 });

      chart.nextMatch();
      expect(chart.activeMatchIndex()).toBe(0);

      chart.previousMatch();
      expect(chart.activeMatchIndex()).toBe(1);
      fixture.detectChanges();
    });

    it('S3: with no match nothing moves', () => {
      const { fixture, host, chart, focus } = setup();
      host.query.set('zzz');
      fixture.detectChanges();
      chart.nextMatch();

      expect(chart.activeMatchIndex()).toBe(-1);
      expect(focus).not.toHaveBeenCalled();
    });

    it('S4: changing the query resets the active match', () => {
      const { fixture, host, chart } = setup();
      host.query.set('dev');
      fixture.detectChanges();
      chart.nextMatch();
      host.query.set('cf');
      fixture.detectChanges();

      expect(chart.activeMatchIndex()).toBe(-1);
    });
  });

  describe('ORG-S03 focus a node', () => {
    it('S1: focusNode expands the ancestors and focuses the node', () => {
      const { fixture, host, chart, focus } = setup();
      chart.focusNode(DEV_B);
      fixture.detectChanges();

      expect(host.expanded).toEqual(['CTO']);
      expect(focus.mock.calls[0][0]).toEqual({ x: 180, y: 160, width: 160, height: 40 });
    });

    it('S2: a node that is not in the chart is ignored', () => {
      const { chart, focus } = setup();
      chart.focusNode({ label: 'Stranger' });

      expect(focus).not.toHaveBeenCalled();
    });
  });
});
