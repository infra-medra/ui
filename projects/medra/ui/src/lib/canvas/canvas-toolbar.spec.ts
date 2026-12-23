import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CanvasComponent } from './canvas.component';
import { CanvasTransform } from './canvas-math';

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
  disconnect(): void {
    this.targets.length = 0;
  }
  emit(target: Element, width: number, height: number): void {
    this.callback([{ target, contentRect: { width, height } } as unknown as ResizeObserverEntry], this as unknown as ResizeObserver);
  }
}

function resize(target: Element, width: number, height: number): void {
  FakeResizeObserver.instances.filter((o) => o.targets.includes(target)).forEach((o) => o.emit(target, width, height));
}

@Component({
  imports: [CanvasComponent],
  template: `
    <med-canvas
      [(transform)]="transform"
      [showToolbar]="showToolbar()"
      [maxZoom]="maxZoom()"
      [minZoom]="minZoom()"
      [zoomInLabel]="zoomInLabel()"
    >
      <div style="width: 2000px; height: 1000px"></div>
      @if (withSlot()) {
        <ng-template #toolbar><button type="button" class="extra">Extra</button></ng-template>
      }
    </med-canvas>
  `,
})
class HostComponent {
  readonly transform = signal<CanvasTransform>({ x: 0, y: 0, scale: 1 });
  readonly showToolbar = signal(true);
  readonly maxZoom = signal(4);
  readonly minZoom = signal(0.1);
  readonly zoomInLabel = signal('Zoom in');
  readonly withSlot = signal(false);
}

describe('CanvasComponent toolbar (CNV-006)', () => {
  let originalResizeObserver: typeof ResizeObserver;
  beforeEach(() => {
    FakeResizeObserver.instances = [];
    originalResizeObserver = globalThis.ResizeObserver;
    globalThis.ResizeObserver = FakeResizeObserver as unknown as typeof ResizeObserver;
  });
  afterEach(() => {
    globalThis.ResizeObserver = originalResizeObserver;
  });

  function create(): { fixture: ComponentFixture<HostComponent>; host: HostComponent; el: HTMLElement } {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    resize(el.querySelector('[data-canvas-viewport]') as Element, 1000, 500);
    resize(el.querySelector('[data-canvas-content]') as Element, 2000, 1000);
    fixture.detectChanges();
    return { fixture, host: fixture.componentInstance, el };
  }

  const button = (el: HTMLElement, name: string) => el.querySelector(`[role="toolbar"] button[aria-label="${name}"]`) as HTMLButtonElement;

  it('renders a labelled toolbar with zoom out, the zoom percentage, zoom in and fit', () => {
    const { el } = create();
    const toolbar = el.querySelector('[role="toolbar"]') as HTMLElement;
    expect(toolbar.getAttribute('aria-label')).toBe('Canvas controls');
    expect(button(el, 'Zoom out')).not.toBeNull();
    expect(button(el, 'Zoom in')).not.toBeNull();
    expect(button(el, 'Fit to screen')).not.toBeNull();
    expect(toolbar.textContent).toContain('100%');
  });

  it('renders nothing when showToolbar is false', () => {
    const { host, fixture, el } = create();
    host.showToolbar.set(false);
    fixture.detectChanges();
    expect(el.querySelector('[role="toolbar"]')).toBeNull();
  });

  it('zooms with the buttons and keeps the percentage in sync', () => {
    const { host, fixture, el } = create();
    button(el, 'Zoom in').click();
    fixture.detectChanges();
    expect(host.transform().scale).toBeCloseTo(1.2, 9);
    expect((el.querySelector('[role="toolbar"]') as HTMLElement).textContent).toContain('120%');
    button(el, 'Zoom out').click();
    fixture.detectChanges();
    expect(host.transform().scale).toBeCloseTo(1, 9);
  });

  it('fits the content with the fit button', () => {
    const { host, fixture, el } = create();
    button(el, 'Fit to screen').click();
    fixture.detectChanges();
    expect(host.transform().scale).toBeCloseTo(Math.min((1000 - 96) / 2000, (500 - 96) / 1000), 9);
  });

  it('disables the zoom controls at the limits', () => {
    const { host, fixture, el } = create();
    host.maxZoom.set(1);
    host.minZoom.set(1);
    fixture.detectChanges();
    expect(button(el, 'Zoom in').disabled).toBe(true);
    expect(button(el, 'Zoom out').disabled).toBe(true);
    host.maxZoom.set(4);
    host.minZoom.set(0.1);
    fixture.detectChanges();
    expect(button(el, 'Zoom in').disabled).toBe(false);
    expect(button(el, 'Zoom out').disabled).toBe(false);
  });

  it('takes its labels from inputs', () => {
    const { host, fixture, el } = create();
    host.zoomInLabel.set('Aumentar zoom');
    fixture.detectChanges();
    expect(button(el, 'Aumentar zoom')).not.toBeNull();
  });

  it('renders a host-provided #toolbar template after the built-in controls', () => {
    const { host, fixture, el } = create();
    host.withSlot.set(true);
    fixture.detectChanges();
    const extra = el.querySelector('[role="toolbar"] .extra') as HTMLElement;
    expect(extra).not.toBeNull();
    expect(extra.previousElementSibling === null).toBe(false);
  });

  it('is not part of the pannable viewport, so pressing a control never starts a pan', () => {
    const { el } = create();
    const toolbar = el.querySelector('[role="toolbar"]') as HTMLElement;
    expect((el.querySelector('[data-canvas-viewport]') as HTMLElement).contains(toolbar)).toBe(false);
  });
});
