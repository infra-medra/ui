import { Component, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { CanvasComponent } from '@medra.dev/ui/canvas';
import { OrganizationChartComponent } from './organization-chart.component';
import { OrgChartOrientation } from './org-chart-layout';
import { OrgChartNode } from './organization-chart.types';

class FakeResizeObserver {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

const CHART: OrgChartNode = {
  label: 'CEO',
  children: [
    { label: 'CTO', expanded: false, children: [{ label: 'Dev A' }, { label: 'Dev B' }] },
    { label: 'CFO', children: [{ label: 'Accountant' }] },
  ],
};

@Component({
  imports: [OrganizationChartComponent],
  template: `
    <med-organization-chart
      viewport="canvas"
      [value]="chart"
      [(orientation)]="orientation"
      [(searchQuery)]="query"
      [nodeSize]="[160, 40]"
      [gap]="[20, 40]"
      [showToolbar]="showToolbar()"
      [showMinimap]="showMinimap()"
      selectionMode="single"
      [(selection)]="selection"
    />
  `,
})
class HostComponent {
  readonly chart = CHART;
  readonly orientation = signal<OrgChartOrientation>('vertical');
  readonly query = signal('');
  readonly showToolbar = signal(true);
  readonly showMinimap = signal(true);
  readonly selection = signal<OrgChartNode | readonly OrgChartNode[] | null>(null);
  readonly chartRef = viewChild.required(OrganizationChartComponent);
}

function setup() {
  jest.spyOn(CanvasComponent.prototype, 'focus').mockImplementation(() => undefined);
  const fixture = TestBed.createComponent(HostComponent);
  fixture.detectChanges();
  const el = fixture.nativeElement as HTMLElement;
  const q = <T extends HTMLElement>(selector: string) => el.querySelector(selector) as T;
  const button = (label: string) => el.querySelector(`button[aria-label="${label}"]`) as HTMLButtonElement;
  const labels = () => Array.from(el.querySelectorAll('[data-org-chart-box]')).map((b) => b.textContent?.replace(/\d+$/, '').trim());
  const type = (value: string) => {
    const input = q<HTMLInputElement>('input[type="search"]');
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
  };
  const minimapItems = () => fixture.debugElement.query(By.directive(CanvasComponent)).componentInstance.minimapItems();
  return { fixture, el, host: fixture.componentInstance, q, button, labels, type, minimapItems };
}

describe('OrganizationChartComponent canvas toolbar and minimap', () => {
  const original = globalThis.ResizeObserver;
  beforeEach(() => {
    globalThis.ResizeObserver = FakeResizeObserver as unknown as typeof ResizeObserver;
  });
  afterEach(() => {
    globalThis.ResizeObserver = original;
    jest.restoreAllMocks();
  });

  describe('ORG-T01 toolbar', () => {
    it('S1: typing in the search box sets the query, Enter goes to the next match and Shift+Enter to the previous', () => {
      const { fixture, host, q, type } = setup();
      type('dev');
      const input = q<HTMLInputElement>('input[type="search"]');

      expect(host.query()).toBe('dev');
      expect(input.getAttribute('aria-label')).toBe('Search');

      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
      fixture.detectChanges();
      expect(host.chartRef().activeMatchIndex()).toBe(0);

      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', shiftKey: true, bubbles: true }));
      fixture.detectChanges();
      expect(host.chartRef().activeMatchIndex()).toBe(1);
    });

    it('S2: the previous and next buttons are disabled without matches and move through them otherwise', () => {
      const { fixture, host, button, type } = setup();
      expect(button('Next match').disabled).toBe(true);
      expect(button('Previous match').disabled).toBe(true);

      type('dev');
      expect(button('Next match').disabled).toBe(false);
      button('Next match').click();
      fixture.detectChanges();

      expect(host.chartRef().activeMatchIndex()).toBe(0);
    });

    it('S3: the orientation button flips the orientation, two-way', () => {
      const { fixture, host, button, labels } = setup();
      button('Toggle orientation').click();
      fixture.detectChanges();

      expect(host.orientation()).toBe('horizontal');
      expect(labels().length).toBe(4);

      button('Toggle orientation').click();
      fixture.detectChanges();

      expect(host.orientation()).toBe('vertical');
    });

    it('S4: expand all shows every node and collapse all leaves the roots', () => {
      const { fixture, button, labels } = setup();
      expect(labels()).not.toContain('Dev A');

      button('Expand all').click();
      fixture.detectChanges();
      expect(labels().length).toBe(6);

      button('Collapse all').click();
      fixture.detectChanges();
      expect(labels()).toEqual(['CEO']);
    });

    it('S5: showToolbar false removes the whole toolbar content, including the zoom controls', () => {
      const { fixture, host, el } = setup();
      host.showToolbar.set(false);
      fixture.detectChanges();

      expect(el.querySelector('input[type="search"]')).toBeNull();
      expect(el.querySelector('[role="toolbar"]')).toBeNull();
    });
  });

  describe('ORG-T01 minimap', () => {
    it('S6: draws one item per box at the layout position, with selected, match and dim states', () => {
      const { fixture, host, type, minimapItems } = setup();
      const items = () => minimapItems() as { x: number; y: number; width: number; height: number; state?: string }[];
      expect(items().length).toBe(4);
      expect(items().every((i) => i.state === undefined)).toBe(true);

      host.selection.set(CHART.children?.[0] as OrgChartNode);
      fixture.detectChanges();
      expect(items().filter((i) => i.state === 'selected').length).toBe(1);

      type('cfo');
      const states = items().map((i) => i.state);
      expect(states.filter((s) => s === 'match').length).toBe(1);
      expect(states.filter((s) => s === 'dim').length).toBe(2);
      expect(items()[0]).toEqual({ x: 90, y: 0, width: 160, height: 40, state: 'dim' });
    });

    it('S7: showMinimap false hides it', () => {
      const { fixture, host, el } = setup();
      expect(el.querySelector('[data-canvas-minimap]')).not.toBeNull();
      host.showMinimap.set(false);
      fixture.detectChanges();

      expect(el.querySelector('[data-canvas-minimap]')).toBeNull();
    });
  });
});
