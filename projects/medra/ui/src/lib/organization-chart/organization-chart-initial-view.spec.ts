import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CanvasComponent } from '@medra.dev/ui/canvas';
import { OrganizationChartComponent } from './organization-chart.component';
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

@Component({
  imports: [OrganizationChartComponent],
  template: `<med-organization-chart viewport="canvas" [value]="value()" [nodeSize]="[160, 40]" [gap]="[20, 40]" />`,
})
class HostComponent {
  readonly value = signal<OrgChartNode>({ label: 'Root', children: [{ label: 'A' }, { label: 'B' }] });
}

function wide(count: number): OrgChartNode {
  return { label: 'Root', children: Array.from({ length: count }, (_, i) => ({ label: `n${i}` })) };
}

function measure(fixture: ReturnType<typeof TestBed.createComponent<HostComponent>>): void {
  const area = (fixture.nativeElement as HTMLElement).querySelector('[data-canvas-viewport]') as Element;
  for (const observer of FakeResizeObserver.instances.filter((o) => o.targets.includes(area))) {
    observer.emit(area, 800, 600);
  }
  fixture.detectChanges();
}

describe('OrganizationChartComponent canvas initial view (ORG-C04)', () => {
  const original = globalThis.ResizeObserver;
  beforeEach(() => {
    FakeResizeObserver.instances = [];
    globalThis.ResizeObserver = FakeResizeObserver as unknown as typeof ResizeObserver;
  });
  afterEach(() => {
    globalThis.ResizeObserver = original;
    jest.restoreAllMocks();
  });

  it('S1: a small chart is fitted once the viewport is measured, and only once', () => {
    const fit = jest.spyOn(CanvasComponent.prototype, 'fit').mockImplementation(() => undefined);
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(fit).not.toHaveBeenCalled();

    measure(fixture);
    expect(fit).toHaveBeenCalledTimes(1);

    fixture.componentInstance.value.set({ label: 'Other' });
    fixture.detectChanges();
    expect(fit).toHaveBeenCalledTimes(1);
  });

  it('S2: a chart with more than 200 boxes opens on the first root at the current scale instead of fitting', () => {
    const fit = jest.spyOn(CanvasComponent.prototype, 'fit').mockImplementation(() => undefined);
    const focus = jest.spyOn(CanvasComponent.prototype, 'focus').mockImplementation(() => undefined);
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.value.set(wide(300));
    fixture.detectChanges();
    measure(fixture);

    expect(fit).not.toHaveBeenCalled();
    expect(focus).toHaveBeenCalledTimes(1);
    // 300 children of 160px with 20px gaps: 300 * 160 + 299 * 20 = 53980 wide, the root centered over them.
    expect(focus.mock.calls[0][0]).toEqual({ x: (53980 - 160) / 2, y: 0, width: 160, height: 40 });
  });

  it('S3: before the viewport is measured a small chart renders every box and a large one none, so a server render stays small', () => {
    const small = TestBed.createComponent(HostComponent);
    small.detectChanges();
    expect((small.nativeElement as HTMLElement).querySelectorAll('[data-org-chart-box]').length).toBe(3);

    const large = TestBed.createComponent(HostComponent);
    large.componentInstance.value.set(wide(300));
    large.detectChanges();
    expect((large.nativeElement as HTMLElement).querySelectorAll('[data-org-chart-box]').length).toBe(0);
  });
});
