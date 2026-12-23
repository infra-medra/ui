import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CanvasComponent } from '@medra.dev/ui/canvas';
import { OrganizationChartComponent } from './organization-chart.component';
import { OrgChartDirection, OrgChartOrientation } from './org-chart-layout';
import { OrgChartNode } from './organization-chart.types';

class FakeResizeObserver {
  static instances: FakeResizeObserver[] = [];
  readonly targets: Element[] = [];
  constructor(private readonly callback: ResizeObserverCallback) {
    FakeResizeObserver.instances.push(this);
  }
  observe(target: Element): void {
    this.targets.push(target);
  }
  unobserve(): void {}
  disconnect(): void {}
  emit(target: Element, width: number, height: number): void {
    this.callback([{ target, contentRect: { width, height } } as unknown as ResizeObserverEntry], this as unknown as ResizeObserver);
  }
}

const DEV_A: OrgChartNode = { label: 'Dev A' };
const SELECTED_CHART: OrgChartNode = {
  label: 'CEO',
  children: [
    { label: 'CTO', children: [DEV_A, { label: 'Dev B' }] },
    { label: 'Vacant', selectable: false },
    { label: 'CFO', children: [{ label: 'Accountant' }] },
  ],
};

@Component({
  imports: [OrganizationChartComponent],
  template: `
    <med-organization-chart
      viewport="canvas"
      [value]="chart"
      [orientation]="orientation()"
      [direction]="direction()"
      [nodeSize]="[160, 40]"
      [gap]="[20, 40]"
      selectionMode="single"
      [(selection)]="selection"
    />
  `,
})
class HostComponent {
  readonly chart = SELECTED_CHART;
  readonly orientation = signal<OrgChartOrientation>('vertical');
  readonly direction = signal<OrgChartDirection>('ltr');
  readonly selection = signal<OrgChartNode | readonly OrgChartNode[] | null>(null);
}

function setup(viewport?: { width: number; height: number }) {
  jest.spyOn(CanvasComponent.prototype, 'fit').mockImplementation(() => undefined);
  const fixture = TestBed.createComponent(HostComponent);
  fixture.detectChanges();
  const el = fixture.nativeElement as HTMLElement;
  if (viewport) {
    const area = el.querySelector('[data-canvas-viewport]') as Element;
    for (const observer of FakeResizeObserver.instances.filter((o) => o.targets.includes(area))) {
      observer.emit(area, viewport.width, viewport.height);
    }
    fixture.detectChanges();
  }
  const item = (label: string) => {
    const box = Array.from(el.querySelectorAll<HTMLElement>('[data-org-chart-box]')).find((b) => b.textContent?.includes(label));
    return box?.querySelector('[role="treeitem"]') as HTMLElement;
  };
  const press = (label: string, key: string) => {
    item(label).dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
    fixture.detectChanges();
  };
  const active = () => (document.activeElement as HTMLElement | null)?.textContent?.trim();
  return { fixture, el, host: fixture.componentInstance, item, press, active };
}

describe('OrganizationChartComponent canvas navigation', () => {
  const original = globalThis.ResizeObserver;
  beforeEach(() => {
    FakeResizeObserver.instances = [];
    globalThis.ResizeObserver = FakeResizeObserver as unknown as typeof ResizeObserver;
  });
  afterEach(() => {
    globalThis.ResizeObserver = original;
    jest.restoreAllMocks();
  });

  describe('ORG-P01 path highlight', () => {
    it('S1: the edges from the root to the selected node are active and no others', () => {
      const { fixture, el, host } = setup();
      host.selection.set(DEV_A);
      fixture.detectChanges();
      const edges = Array.from(el.querySelectorAll('path[data-org-chart-edge]'));
      const active = edges.filter((e) => e.getAttribute('data-active') === 'true');

      expect(edges.length).toBe(6);
      expect(active.length).toBe(2);
    });

    it('S2: with nothing selected no edge is active', () => {
      const { el } = setup();

      expect(el.querySelectorAll('path[data-org-chart-edge][data-active="true"]').length).toBe(0);
    });
  });

  describe('ORG-K01 keyboard along the layout', () => {
    it('S1: in a vertical chart ArrowDown goes to the first child and ArrowUp to the parent', () => {
      const { press, active } = setup();
      press('CEO', 'ArrowDown');
      expect(active()).toBe('CTO');

      press('CTO', 'ArrowDown');
      expect(active()).toBe('Dev A');

      press('Dev A', 'ArrowUp');
      expect(active()).toBe('CTO');
    });

    it('S2: ArrowRight and ArrowLeft move among siblings, skipping a node that is not selectable', () => {
      const { press, active } = setup();
      press('CTO', 'ArrowRight');
      expect(active()).toBe('CFO');

      press('CFO', 'ArrowLeft');
      expect(active()).toBe('CTO');
    });

    it('S3: Home and End jump to the first and last sibling', () => {
      const { press, active } = setup();
      press('CTO', 'End');
      expect(active()).toBe('CFO');

      press('CFO', 'Home');
      expect(active()).toBe('CTO');
    });

    it('S4: ArrowDown on a collapsed parent expands it without moving', () => {
      const { fixture, el, host, item, press, active } = setup();
      (item('CFO').querySelector('button[aria-expanded]') as HTMLButtonElement).click();
      fixture.detectChanges();
      expect(el.textContent).not.toContain('Accountant');
      item('CFO').focus();

      press('CFO', 'ArrowDown');

      expect(el.textContent).toContain('Accountant');
      expect(active()).toBe('CFO');
      expect(host.selection()).toBeNull();
    });

    it('S5: in an rtl chart the sibling keys follow the mirrored layout', () => {
      const { fixture, host, press, active } = setup();
      host.direction.set('rtl');
      fixture.detectChanges();
      press('CTO', 'ArrowLeft');
      expect(active()).toBe('CFO');

      press('CFO', 'ArrowRight');
      expect(active()).toBe('CTO');
    });

    it('S6: in a horizontal chart ArrowRight goes to the child and ArrowDown to the next sibling', () => {
      const { fixture, host, press, active } = setup();
      host.orientation.set('horizontal');
      fixture.detectChanges();
      press('CEO', 'ArrowRight');
      expect(active()).toBe('CTO');

      press('CTO', 'ArrowDown');
      expect(active()).toBe('CFO');

      press('CFO', 'ArrowLeft');
      expect(active()).toBe('CEO');
    });

    it('S7: focusing a box outside the visible area pans the canvas to it, and one inside leaves the canvas alone', () => {
      const focus = jest.spyOn(CanvasComponent.prototype, 'focus').mockImplementation(() => undefined);
      const { item } = setup({ width: 400, height: 200 });
      item('CTO').focus();
      expect(focus).not.toHaveBeenCalled();

      item('CFO').focus();
      expect(focus).toHaveBeenCalledTimes(1);
    });
  });
});
