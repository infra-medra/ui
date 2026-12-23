import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CanvasComponent } from './canvas.component';
import { CanvasMinimapItem } from './canvas-minimap';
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

function pointer(type: string, x: number, y: number, id = 1): Event {
  const event = new MouseEvent(type, { clientX: x, clientY: y, button: 0, bubbles: true, cancelable: true });
  Object.defineProperty(event, 'pointerId', { value: id });
  Object.defineProperty(event, 'pointerType', { value: 'mouse' });
  return event;
}

interface FakeContext {
  fillStyle: string;
  globalAlpha: number;
  clearRect: jest.Mock;
  fillRect: jest.Mock;
  setTransform: jest.Mock;
  scale: jest.Mock;
  fills: string[];
}

function createFakeContext(): FakeContext {
  const ctx = { fills: [] as string[], clearRect: jest.fn(), setTransform: jest.fn(), scale: jest.fn() } as unknown as FakeContext;
  let style = '';
  let alpha = 1;
  Object.defineProperty(ctx, 'fillStyle', { get: () => style, set: (v: string) => (style = v) });
  Object.defineProperty(ctx, 'globalAlpha', { get: () => alpha, set: (v: number) => (alpha = v) });
  // A swatch is a color plus an alpha, so record both.
  ctx.fillRect = jest.fn(() => ctx.fills.push(`${style}@${alpha}`));
  return ctx;
}

const ITEMS: readonly CanvasMinimapItem[] = [
  { x: 0, y: 0, width: 200, height: 100 },
  { x: 400, y: 300, width: 200, height: 100, state: 'selected' },
  { x: 800, y: 300, width: 200, height: 100, state: 'match' },
  { x: 1800, y: 900, width: 200, height: 100, state: 'dim' },
];

@Component({
  imports: [CanvasComponent],
  template: `
    <med-canvas [(transform)]="transform" [showToolbar]="false" [showMinimap]="showMinimap()" [minimapItems]="items()" [minimapWidth]="200" [minimapHeight]="128">
      <div style="width: 2000px; height: 1000px"></div>
    </med-canvas>
  `,
})
class HostComponent {
  readonly transform = signal<CanvasTransform>({ x: 0, y: 0, scale: 1 });
  readonly showMinimap = signal(true);
  readonly items = signal<readonly CanvasMinimapItem[]>(ITEMS);
}

describe('CanvasComponent minimap (CNV-007)', () => {
  let originalResizeObserver: typeof ResizeObserver;
  let originalGetContext: typeof HTMLCanvasElement.prototype.getContext;
  let ctx: FakeContext;

  beforeEach(() => {
    FakeResizeObserver.instances = [];
    originalResizeObserver = globalThis.ResizeObserver;
    globalThis.ResizeObserver = FakeResizeObserver as unknown as typeof ResizeObserver;
    originalGetContext = HTMLCanvasElement.prototype.getContext;
    ctx = createFakeContext();
    HTMLCanvasElement.prototype.getContext = jest.fn(() => ctx) as unknown as typeof HTMLCanvasElement.prototype.getContext;
  });

  afterEach(() => {
    globalThis.ResizeObserver = originalResizeObserver;
    HTMLCanvasElement.prototype.getContext = originalGetContext;
  });

  function create(): { fixture: ComponentFixture<HostComponent>; host: HostComponent; canvas: CanvasComponent; el: HTMLElement } {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    resize(el.querySelector('[data-canvas-viewport]') as Element, 1000, 500);
    resize(el.querySelector('[data-canvas-content]') as Element, 2000, 1000);
    fixture.detectChanges();
    return { fixture, host: fixture.componentInstance, canvas: fixture.debugElement.children[0].componentInstance as CanvasComponent, el };
  }

  const minimap = (el: HTMLElement) => el.querySelector('[data-canvas-minimap]') as HTMLElement | null;
  const overlay = (el: HTMLElement) => el.querySelector('[data-canvas-minimap-viewport]') as HTMLElement;

  it('is not rendered unless showMinimap is set, and is hidden from assistive technology', () => {
    const { host, fixture, el } = create();
    expect(minimap(el)).not.toBeNull();
    expect(minimap(el)?.getAttribute('aria-hidden')).toBe('true');
    host.showMinimap.set(false);
    fixture.detectChanges();
    expect(minimap(el)).toBeNull();
  });

  it('paints one rectangle per item and distinguishes the item states', () => {
    create();
    // Every paint (the first one, and the repaint once the content is measured) draws each item once.
    expect(ctx.clearRect.mock.calls.length).toBeGreaterThanOrEqual(1);
    expect(ctx.fillRect).toHaveBeenCalledTimes(ITEMS.length * ctx.clearRect.mock.calls.length);
    const lastPaint = ctx.fills.slice(-ITEMS.length);
    // Items are grouped by state: neutral, dim, match, selected, each with its own color and alpha.
    expect(new Set(lastPaint).size).toBe(4);
  });

  it('positions the viewport rectangle over the visible area', () => {
    const { el } = create();
    // content 2000x1000 into 200x128 with an 8px padding -> scale 0.092, offset (8, 18); the viewport is 1000x500.
    expect(overlay(el).style.left).toBe('8px');
    expect(overlay(el).style.top).toBe('18px');
    expect(overlay(el).style.width).toBe('92px');
    expect(overlay(el).style.height).toBe('46px');
  });

  it('tracks the view: panning to the right end moves the rectangle to the right half', () => {
    const { canvas, fixture, el } = create();
    canvas.panBy(-1000, 0);
    fixture.detectChanges();
    expect(overlay(el).style.left).toBe('100px'); // 8 + 1000 * 0.092
  });

  it('grows the rectangle when zooming out', () => {
    const { canvas, fixture, el } = create();
    canvas.zoomTo(0.5, { x: 0, y: 0 });
    fixture.detectChanges();
    // The view (2000x1000) now covers the whole content; the rectangle is clamped inside the minimap box.
    expect(overlay(el).style.width).toBe('184px');
    expect(overlay(el).style.height).toBe('92px');
  });

  it('does not repaint the items while panning or zooming, only when the items change', () => {
    const { canvas, host, fixture } = create();
    const clears = ctx.clearRect.mock.calls.length;
    canvas.panBy(-300, -50);
    canvas.zoomTo(1.5);
    fixture.detectChanges();
    expect(ctx.clearRect.mock.calls.length).toBe(clears);
    host.items.set(ITEMS.slice(0, 2));
    fixture.detectChanges();
    expect(ctx.clearRect.mock.calls.length).toBeGreaterThan(clears);
  });

  it('centers the visible area on the pressed point', () => {
    const { host, el, fixture } = create();
    minimap(el)!.dispatchEvent(pointer('pointerdown', 146, 64));
    fixture.detectChanges();
    // (146, 64) in the minimap is content (1500, 500); the viewport is 1000x500 at scale 1.
    expect(host.transform().x).toBeCloseTo(-1000, 6);
    expect(host.transform().y).toBeCloseTo(-250, 6);
    expect(host.transform().scale).toBe(1);
  });

  it('keeps following the pointer while it is dragged, and stops on release', () => {
    const { host, el } = create();
    const map = minimap(el)!;
    map.dispatchEvent(pointer('pointerdown', 146, 64));
    map.dispatchEvent(pointer('pointermove', 54, 64));
    expect(host.transform().x).toBeCloseTo(0, 6);
    expect(host.transform().y).toBeCloseTo(-250, 6);
    map.dispatchEvent(pointer('pointerup', 54, 64));
    map.dispatchEvent(pointer('pointermove', 146, 64));
    expect(host.transform().x).toBeCloseTo(0, 6);
  });

  it('does not start a canvas pan: the minimap lives outside the pannable viewport', () => {
    const { el } = create();
    expect((el.querySelector('[data-canvas-viewport]') as HTMLElement).contains(minimap(el))).toBe(false);
  });
});
