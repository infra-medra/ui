import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CanvasComponent } from '@medra.dev/ui/canvas';
import { OrganizationChartComponent } from './organization-chart.component';
import { OrgChartNode } from './organization-chart.types';
import { OrgChartDirection, OrgChartOrientation } from './org-chart-layout';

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

const CHART: OrgChartNode = {
  label: 'CEO',
  key: 'ceo',
  children: [
    { label: 'CTO', key: 'cto', children: [{ label: 'Dev A' }, { label: 'Dev B' }] },
    { label: 'CFO', key: 'cfo' },
  ],
};

@Component({
  imports: [OrganizationChartComponent],
  template: `
    <med-organization-chart
      [value]="value()"
      [viewport]="viewport()"
      [orientation]="orientation()"
      [direction]="direction()"
      [nodeSize]="[160, 40]"
      [gap]="[20, 40]"
      [selectionMode]="selectionMode()"
      [(selection)]="selection"
      [(collapsedKeys)]="collapsedKeys"
      (nodeSelect)="selected.push($event.label)"
      (nodeCollapse)="collapsed.push($event.label)"
      (nodeExpand)="expanded.push($event.label)"
    >
      @if (useTemplate()) {
        <ng-template #node let-n let-level="level"><b class="tpl">{{ n.label }}@{{ level }}</b></ng-template>
      }
    </med-organization-chart>
  `,
})
class HostComponent {
  readonly value = signal<OrgChartNode | readonly OrgChartNode[] | null>(CHART);
  readonly viewport = signal<'native' | 'canvas'>('canvas');
  readonly orientation = signal<OrgChartOrientation>('vertical');
  readonly direction = signal<OrgChartDirection>('ltr');
  readonly selectionMode = signal<'single' | 'multiple' | 'checkbox' | null>(null);
  readonly useTemplate = signal(false);
  readonly selection = signal<OrgChartNode | readonly OrgChartNode[] | null>(null);
  readonly collapsedKeys = signal<Readonly<Record<string, boolean>> | null>(null);
  readonly selected: string[] = [];
  readonly collapsed: string[] = [];
  readonly expanded: string[] = [];
}

function setup(): { fixture: ComponentFixture<HostComponent>; el: HTMLElement; host: HostComponent } {
  const fixture = TestBed.createComponent(HostComponent);
  fixture.detectChanges();
  return { fixture, el: fixture.nativeElement as HTMLElement, host: fixture.componentInstance };
}

const boxes = (el: HTMLElement) => Array.from(el.querySelectorAll<HTMLElement>('[data-org-chart-box]'));
const box = (el: HTMLElement, label: string) => {
  const found = boxes(el).find((b) => b.textContent?.includes(label));
  if (!found) {
    throw new Error(`no box for ${label}`);
  }
  return found;
};
const item = (el: HTMLElement, label: string) => box(el, label).querySelector('[role="treeitem"]') as HTMLElement;
const styleOf = (element: HTMLElement) => ({ left: element.style.left, top: element.style.top, width: element.style.width, height: element.style.height });

describe('OrganizationChartComponent viewport="canvas"', () => {
  const original = globalThis.ResizeObserver;
  beforeEach(() => {
    FakeResizeObserver.instances = [];
    globalThis.ResizeObserver = FakeResizeObserver as unknown as typeof ResizeObserver;
  });
  afterEach(() => {
    globalThis.ResizeObserver = original;
    jest.restoreAllMocks();
  });

  describe('ORG-C01 canvas mode', () => {
    it('S1: renders inside med-canvas with every box at its layout position and one connector per edge', () => {
      const { el } = setup();

      expect(el.querySelector('med-canvas')).not.toBeNull();
      expect(boxes(el).length).toBe(5);
      // CEO is centered over CTO and CFO; Dev A and Dev B sit under CTO.
      expect(styleOf(box(el, 'Dev A'))).toEqual({ left: '0px', top: '160px', width: '160px', height: '40px' });
      expect(styleOf(box(el, 'Dev B'))).toEqual({ left: '180px', top: '160px', width: '160px', height: '40px' });
      expect(styleOf(box(el, 'CTO'))).toEqual({ left: '90px', top: '80px', width: '160px', height: '40px' });
      expect(styleOf(box(el, 'CFO'))).toEqual({ left: '360px', top: '80px', width: '160px', height: '40px' });
      expect(styleOf(box(el, 'CEO')).top).toBe('0px');
      expect(el.querySelectorAll('svg path[data-org-chart-edge]').length).toBe(4);
    });

    it('S2: without viewport="canvas" the chart is the native one and has no canvas', () => {
      const { fixture, el, host } = setup();
      host.viewport.set('native');
      fixture.detectChanges();

      expect(el.querySelector('med-canvas')).toBeNull();
      expect(el.querySelectorAll('med-org-chart-node').length).toBe(5);
    });

    it('S3: a horizontal orientation runs the levels along x', () => {
      const { fixture, el, host } = setup();
      host.orientation.set('horizontal');
      fixture.detectChanges();

      expect(styleOf(box(el, 'CEO')).left).toBe('0px');
      expect(styleOf(box(el, 'CTO')).left).toBe('180px');
      expect(styleOf(box(el, 'Dev A')).left).toBe('360px');
    });

    it('S4: rtl mirrors a vertical chart', () => {
      const { fixture, el, host } = setup();
      host.direction.set('rtl');
      fixture.detectChanges();

      expect(styleOf(box(el, 'CFO')).left).toBe('0px');
      expect(styleOf(box(el, 'Dev A')).left).toBe('360px');
    });

    it('S5: renders nothing for an empty value', () => {
      const { fixture, el, host } = setup();
      host.value.set(null);
      fixture.detectChanges();

      expect(boxes(el).length).toBe(0);
    });
  });

  describe('ORG-C02 shared behavior', () => {
    it('S1: the toggle collapses a branch, relays the chart out, emits and shows the hidden counter', () => {
      const { fixture, el, host } = setup();
      host.collapsedKeys.set({});
      fixture.detectChanges();
      (box(el, 'CTO').querySelector('button[aria-expanded]') as HTMLButtonElement).click();
      fixture.detectChanges();

      expect(boxes(el).map((b) => b.textContent?.trim())).not.toContain('Dev A');
      expect(boxes(el).length).toBe(3);
      expect(host.collapsed).toEqual(['CTO']);
      expect(host.collapsedKeys()).toEqual({ cto: true });
      expect(box(el, 'CTO').querySelector('[data-org-chart-hidden-count]')?.textContent?.trim()).toBe('2');

      (box(el, 'CTO').querySelector('button[aria-expanded]') as HTMLButtonElement).click();
      fixture.detectChanges();

      expect(boxes(el).length).toBe(5);
      expect(host.expanded).toEqual(['CTO']);
      expect(host.collapsedKeys()).toEqual({});
    });

    it('S1b: a node without a key collapses and expands too, with no collapsedKeys bound', () => {
      const { fixture, el, host } = setup();
      host.value.set({ label: 'Root', children: [{ label: 'Mid', children: [{ label: 'Leaf' }] }] });
      fixture.detectChanges();
      (box(el, 'Mid').querySelector('button[aria-expanded]') as HTMLButtonElement).click();
      fixture.detectChanges();

      expect(boxes(el).length).toBe(2);
      expect(box(el, 'Mid').querySelector('[data-org-chart-hidden-count]')?.textContent?.trim()).toBe('1');

      (box(el, 'Mid').querySelector('button[aria-expanded]') as HTMLButtonElement).click();
      fixture.detectChanges();

      expect(boxes(el).length).toBe(3);
    });

    it('S2: single selection selects on click and marks the box', () => {
      const { fixture, el, host } = setup();
      host.selectionMode.set('single');
      fixture.detectChanges();
      item(el, 'CFO').click();
      fixture.detectChanges();

      expect(host.selected).toEqual(['CFO']);
      expect((host.selection() as OrgChartNode).label).toBe('CFO');
      expect(item(el, 'CFO').getAttribute('aria-selected')).toBe('true');
    });

    it('S3: the #node template renders every box with its level', () => {
      const { fixture, el, host } = setup();
      host.useTemplate.set(true);
      fixture.detectChanges();

      expect(Array.from(el.querySelectorAll('.tpl')).map((n) => n.textContent)).toEqual(['CEO@1', 'CTO@2', 'Dev A@3', 'Dev B@3', 'CFO@2']);
    });
  });

  describe('ORG-C02 tree semantics in canvas mode', () => {
    it('S4: a role="tree" holds flat treeitems with level, set size and position, and no aria-owns', () => {
      const { el } = setup();

      expect(el.querySelectorAll('[role="tree"]').length).toBe(1);
      const cto = item(el, 'CTO');
      expect(cto.getAttribute('aria-level')).toBe('2');
      expect(cto.getAttribute('aria-setsize')).toBe('2');
      expect(cto.getAttribute('aria-posinset')).toBe('1');
      expect(cto.getAttribute('aria-expanded')).toBe('true');
      expect(cto.hasAttribute('aria-owns')).toBe(false);
      expect(item(el, 'CFO').hasAttribute('aria-expanded')).toBe(false);
    });
  });

  describe('ORG-C03 culling', () => {
    it('S1: only boxes intersecting the visible area plus a margin are in the DOM', () => {
      jest.spyOn(CanvasComponent.prototype, 'fit').mockImplementation(() => undefined);
      const { fixture, el } = setup();
      const viewport = el.querySelector('[data-canvas-viewport]') as Element;
      for (const observer of FakeResizeObserver.instances.filter((o) => o.targets.includes(viewport))) {
        observer.emit(viewport, 100, 100);
      }
      fixture.detectChanges();

      // The visible area is x 0..100, y 0..100; with the margin (128px, snapped outward to a 128px grid) the culling window is x 0..256, y 0..256, so CFO (x 360) is out.
      const labels = boxes(el).map((b) => b.textContent?.trim());
      expect(labels).toContain('CEO');
      expect(labels).toContain('CTO');
      expect(labels).not.toContain('CFO');
    });
  });
});
