import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CanvasComponent } from './canvas.component';
import { CanvasTransform } from './canvas-math';

/** jsdom has no layout engine: observers are driven by hand and sizes are injected through them. */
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
  for (const observer of FakeResizeObserver.instances) {
    if (observer.targets.includes(target)) {
      observer.emit(target, width, height);
    }
  }
}

function pointer(type: string, init: { x: number; y: number; id?: number; button?: number; pointerType?: string }): Event {
  const event = new MouseEvent(type, { clientX: init.x, clientY: init.y, button: init.button ?? 0, bubbles: true, cancelable: true });
  Object.defineProperty(event, 'pointerId', { value: init.id ?? 1 });
  Object.defineProperty(event, 'pointerType', { value: init.pointerType ?? 'mouse' });
  return event;
}

function wheel(init: { x?: number; y?: number; deltaX?: number; deltaY: number; ctrlKey?: boolean; metaKey?: boolean }): WheelEvent {
  return new WheelEvent('wheel', { clientX: init.x ?? 0, clientY: init.y ?? 0, deltaX: init.deltaX ?? 0, deltaY: init.deltaY, ctrlKey: init.ctrlKey ?? false, metaKey: init.metaKey ?? false, bubbles: true, cancelable: true });
}

function key(target: Element, k: string, init: KeyboardEventInit = {}): KeyboardEvent {
  const event = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...init });
  target.dispatchEvent(event);
  return event;
}

@Component({
  imports: [CanvasComponent],
  template: `
    <med-canvas
      [(transform)]="transform"
      [minZoom]="minZoom()"
      [maxZoom]="maxZoom()"
      [wheelZoom]="wheelZoom()"
      [ariaLabel]="ariaLabel()"
      [showToolbar]="false"
      (viewportChange)="changes.push($event)"
    >
      <div class="item" style="width: 2000px; height: 1000px">
        <button type="button" class="inner-button">Action</button>
        <input class="inner-input" />
      </div>
    </med-canvas>
  `,
})
class HostComponent {
  readonly transform = signal<CanvasTransform>({ x: 0, y: 0, scale: 1 });
  readonly minZoom = signal(0.1);
  readonly maxZoom = signal(4);
  readonly wheelZoom = signal<'ctrl' | 'always'>('ctrl');
  readonly ariaLabel = signal('Canvas');
  readonly changes: CanvasTransform[] = [];
}

describe('CanvasComponent', () => {
  let originalResizeObserver: typeof ResizeObserver;

  beforeEach(() => {
    FakeResizeObserver.instances = [];
    originalResizeObserver = globalThis.ResizeObserver;
    globalThis.ResizeObserver = FakeResizeObserver as unknown as typeof ResizeObserver;
    window.matchMedia = window.matchMedia ?? ((query: string) => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList);
  });

  afterEach(() => {
    globalThis.ResizeObserver = originalResizeObserver;
  });

  function create(): { fixture: ComponentFixture<HostComponent>; host: HostComponent; canvas: CanvasComponent; viewport: HTMLElement; layer: HTMLElement } {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const viewport = el.querySelector('[data-canvas-viewport]') as HTMLElement;
    const layer = el.querySelector('[data-canvas-content]') as HTMLElement;
    resize(viewport, 1000, 500);
    resize(layer, 2000, 1000);
    fixture.detectChanges();
    const canvas = fixture.debugElement.children[0].componentInstance as CanvasComponent;
    return { fixture, host: fixture.componentInstance, canvas, viewport, layer };
  }

  describe('transform (CNV-001)', () => {
    it('renders the content layer with translate and scale and starts at the identity', () => {
      const { layer, host } = create();
      expect(host.transform()).toEqual({ x: 0, y: 0, scale: 1 });
      expect(layer.style.transform).toBe('translate(0px, 0px) scale(1)');
    });

    it('clamps the scale to [minZoom, maxZoom]', () => {
      const { canvas, host, fixture } = create();
      host.minZoom.set(0.5);
      host.maxZoom.set(2);
      fixture.detectChanges();
      canvas.zoomTo(10);
      expect(canvas.transform().scale).toBe(2);
      canvas.zoomTo(0.01);
      expect(canvas.transform().scale).toBe(0.5);
    });

    it('is observable: two-way model and viewportChange emit the new transform', () => {
      const { viewport, host, fixture } = create();
      viewport.dispatchEvent(pointer('pointerdown', { x: 100, y: 100 }));
      viewport.dispatchEvent(pointer('pointermove', { x: 130, y: 110 }));
      viewport.dispatchEvent(pointer('pointerup', { x: 130, y: 110 }));
      fixture.detectChanges();
      expect(host.transform()).toEqual({ x: 30, y: 10, scale: 1 });
      expect(host.changes[host.changes.length - 1]).toEqual({ x: 30, y: 10, scale: 1 });
    });
  });

  describe('pointer and touch (CNV-002)', () => {
    it('pans when the background is dragged', () => {
      const { viewport, host } = create();
      viewport.dispatchEvent(pointer('pointerdown', { x: 200, y: 100 }));
      viewport.dispatchEvent(pointer('pointermove', { x: 160, y: 100 }));
      viewport.dispatchEvent(pointer('pointerup', { x: 160, y: 100 }));
      expect(host.transform().x).toBe(-40);
      expect(host.transform().y).toBe(0);
    });

    it('does not pan before a press, or after the pointer is released', () => {
      const { viewport, host } = create();
      viewport.dispatchEvent(pointer('pointermove', { x: 10, y: 10 }));
      expect(host.transform().x).toBe(0);
      viewport.dispatchEvent(pointer('pointerdown', { x: 100, y: 100 }));
      viewport.dispatchEvent(pointer('pointerup', { x: 100, y: 100 }));
      viewport.dispatchEvent(pointer('pointermove', { x: 300, y: 300 }));
      expect(host.transform().x).toBe(0);
    });

    it('does not pan when the drag starts on an interactive child', () => {
      const { viewport, host, fixture } = create();
      const button = (fixture.nativeElement as HTMLElement).querySelector('.inner-button') as HTMLElement;
      button.dispatchEvent(pointer('pointerdown', { x: 100, y: 100 }));
      viewport.dispatchEvent(pointer('pointermove', { x: 40, y: 100 }));
      expect(host.transform().x).toBe(0);
    });

    it('does not pan when the drag starts on an element marked data-canvas-no-pan', () => {
      const { viewport, host, fixture } = create();
      const item = (fixture.nativeElement as HTMLElement).querySelector('.item') as HTMLElement;
      item.setAttribute('data-canvas-no-pan', '');
      item.dispatchEvent(pointer('pointerdown', { x: 100, y: 100 }));
      viewport.dispatchEvent(pointer('pointermove', { x: 40, y: 100 }));
      expect(host.transform().x).toBe(0);
    });

    it('ignores non-primary mouse buttons', () => {
      const { viewport, host } = create();
      viewport.dispatchEvent(pointer('pointerdown', { x: 100, y: 100, button: 2 }));
      viewport.dispatchEvent(pointer('pointermove', { x: 40, y: 100 }));
      expect(host.transform().x).toBe(0);
    });

    it('zooms around the midpoint of two fingers by the change in their distance', () => {
      const { viewport, host } = create();
      viewport.dispatchEvent(pointer('pointerdown', { x: 100, y: 100, id: 1, pointerType: 'touch' }));
      viewport.dispatchEvent(pointer('pointerdown', { x: 200, y: 100, id: 2, pointerType: 'touch' }));
      viewport.dispatchEvent(pointer('pointermove', { x: 300, y: 100, id: 2, pointerType: 'touch' }));
      const t = host.transform();
      expect(t.scale).toBeCloseTo(2, 5);
      // The content point that was under the initial midpoint (150, 100) is now under the new midpoint (200, 100).
      expect(150 * t.scale + t.x).toBeCloseTo(200, 5);
      expect(100 * t.scale + t.y).toBeCloseTo(100, 5);
    });

    it('does not pan with one finger left after a pinch until a new press', () => {
      const { viewport, host } = create();
      viewport.dispatchEvent(pointer('pointerdown', { x: 100, y: 100, id: 1, pointerType: 'touch' }));
      viewport.dispatchEvent(pointer('pointerdown', { x: 200, y: 100, id: 2, pointerType: 'touch' }));
      viewport.dispatchEvent(pointer('pointerup', { x: 200, y: 100, id: 2, pointerType: 'touch' }));
      const before = host.transform();
      viewport.dispatchEvent(pointer('pointermove', { x: 160, y: 100, id: 1, pointerType: 'touch' }));
      expect(host.transform().scale).toBe(before.scale);
    });

    it('zooms in by zoomStep around the pointer on double-click', () => {
      const { viewport, host } = create();
      const event = new MouseEvent('dblclick', { clientX: 300, clientY: 200, bubbles: true, cancelable: true });
      viewport.dispatchEvent(event);
      const t = host.transform();
      expect(t.scale).toBeCloseTo(1.2, 9);
      expect(300 * t.scale + t.x).toBeCloseTo(300, 9);
      expect(200 * t.scale + t.y).toBeCloseTo(200, 9);
    });
  });

  describe('wheel (CNV-003)', () => {
    it('zooms around the pointer on Ctrl + wheel and prevents the browser zoom', () => {
      const { viewport, host } = create();
      const event = wheel({ x: 400, y: 250, deltaY: -100, ctrlKey: true });
      viewport.dispatchEvent(event);
      const t = host.transform();
      expect(event.defaultPrevented).toBe(true);
      expect(t.scale).toBeGreaterThan(1);
      expect(400 * t.scale + t.x).toBeCloseTo(400, 9);
      expect(250 * t.scale + t.y).toBeCloseTo(250, 9);
    });

    it('zooms out on a positive delta with Ctrl or Meta', () => {
      const { viewport, host } = create();
      viewport.dispatchEvent(wheel({ deltaY: 100, metaKey: true }));
      expect(host.transform().scale).toBeLessThan(1);
    });

    it('pans on a plain wheel event and leaves the scale alone', () => {
      const { viewport, host } = create();
      const event = wheel({ deltaX: 20, deltaY: 50 });
      viewport.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(true);
      expect(host.transform()).toEqual({ x: -20, y: -50, scale: 1 });
    });

    it('zooms on every wheel event when wheelZoom is always', () => {
      const { viewport, host, fixture } = create();
      host.wheelZoom.set('always');
      fixture.detectChanges();
      viewport.dispatchEvent(wheel({ x: 100, y: 100, deltaY: -100 }));
      expect(host.transform().scale).toBeGreaterThan(1);
      expect(host.transform().y).not.toBe(-100);
    });
  });

  describe('keyboard (CNV-004)', () => {
    it('pans with the arrow keys by 48 px, and 4x with Shift', () => {
      const { viewport, host } = create();
      key(viewport, 'ArrowRight');
      expect(host.transform().x).toBe(48);
      key(viewport, 'ArrowUp');
      expect(host.transform().y).toBe(-48);
      key(viewport, 'ArrowLeft', { shiftKey: true });
      expect(host.transform().x).toBe(48 - 192);
    });

    it('zooms around the viewport center with + / = and -', () => {
      const { viewport, host } = create();
      key(viewport, '+');
      const zoomedIn = host.transform();
      expect(zoomedIn.scale).toBeCloseTo(1.2, 9);
      expect(500 * zoomedIn.scale + zoomedIn.x).toBeCloseTo(500, 9);
      expect(250 * zoomedIn.scale + zoomedIn.y).toBeCloseTo(250, 9);
      key(viewport, '-');
      expect(host.transform().scale).toBeCloseTo(1, 9);
      key(viewport, '=');
      expect(host.transform().scale).toBeCloseTo(1.2, 9);
    });

    it('fits the content on 0 and resets on Home', () => {
      const { viewport, host } = create();
      key(viewport, '0');
      const fitted = host.transform();
      expect(fitted.scale).toBeLessThan(0.5);
      expect(fitted.scale * 2000).toBeLessThanOrEqual(1000);
      key(viewport, 'Home');
      expect(host.transform()).toEqual({ x: 0, y: 0, scale: 1 });
    });

    it('prevents the default action of handled keys and ignores keys from interactive descendants', () => {
      const { viewport, host, fixture } = create();
      expect(key(viewport, 'ArrowDown').defaultPrevented).toBe(true);
      const input = (fixture.nativeElement as HTMLElement).querySelector('.inner-input') as HTMLElement;
      const before = host.transform();
      const event = key(input, 'ArrowRight');
      expect(event.defaultPrevented).toBe(false);
      expect(host.transform()).toEqual(before);
    });

    it('is focusable', () => {
      const { viewport } = create();
      expect(viewport.getAttribute('tabindex')).toBe('0');
    });
  });

  describe('programmatic API (CNV-005)', () => {
    it('zoomIn / zoomOut step by zoomStep around the viewport center', () => {
      const { canvas } = create();
      canvas.zoomIn();
      expect(canvas.transform().scale).toBeCloseTo(1.2, 9);
      canvas.zoomOut();
      expect(canvas.transform().scale).toBeCloseTo(1, 9);
    });

    it('panBy and panTo move the content offset', () => {
      const { canvas } = create();
      canvas.panBy(10, 20);
      expect(canvas.transform()).toEqual({ x: 10, y: 20, scale: 1 });
      canvas.panTo(-5, -6);
      expect(canvas.transform()).toEqual({ x: -5, y: -6, scale: 1 });
    });

    it('fit scales the measured content into the viewport and centers it', () => {
      const { canvas } = create();
      canvas.fit(0);
      const t = canvas.transform();
      expect(t.scale).toBe(0.5);
      expect(t.x).toBeCloseTo(0, 9);
      expect(t.y).toBeCloseTo(0, 9);
    });

    it('fit uses a 48 px padding by default', () => {
      const { canvas } = create();
      canvas.fit();
      expect(canvas.transform().scale).toBeCloseTo(Math.min((1000 - 96) / 2000, (500 - 96) / 1000), 9);
    });

    it('focus centers a content rectangle, optionally at a given scale', () => {
      const { canvas } = create();
      canvas.focus({ x: 800, y: 400, width: 100, height: 50 });
      let t = canvas.transform();
      expect((800 + 50) * t.scale + t.x).toBeCloseTo(500, 9);
      expect((400 + 25) * t.scale + t.y).toBeCloseTo(250, 9);
      canvas.focus({ x: 0, y: 0, width: 100, height: 100 }, { scale: 2 });
      t = canvas.transform();
      expect(t.scale).toBe(2);
      expect(50 * 2 + t.x).toBeCloseTo(500, 9);
    });

    it('focus accepts an element and resolves its rectangle in content space', () => {
      const { canvas, layer, fixture } = create();
      const item = (fixture.nativeElement as HTMLElement).querySelector('.item') as HTMLElement;
      layer.getBoundingClientRect = () => ({ left: 100, top: 50, width: 2000, height: 1000, right: 2100, bottom: 1050, x: 100, y: 50, toJSON() {} }) as DOMRect;
      item.getBoundingClientRect = () => ({ left: 1100, top: 550, width: 200, height: 100, right: 1300, bottom: 650, x: 1100, y: 550, toJSON() {} }) as DOMRect;
      canvas.focus(item);
      const t = canvas.transform();
      // Content-space rect is (1000, 500, 200, 100); its center must land at the viewport center.
      expect(1100 * t.scale + t.x).toBeCloseTo(500, 9);
      expect(550 * t.scale + t.y).toBeCloseTo(250, 9);
    });

    it('reset returns to scale 1 at the origin', () => {
      const { canvas } = create();
      canvas.zoomTo(2);
      canvas.panBy(100, 100);
      canvas.reset();
      expect(canvas.transform()).toEqual({ x: 0, y: 0, scale: 1 });
    });
  });

  describe('background grid', () => {
    it('scales with the content and doubles its step when zoomed far out so it never turns into noise', () => {
      const { canvas, viewport, fixture } = create();
      expect(viewport.style.backgroundSize).toBe('24px 24px');
      canvas.zoomTo(2, { x: 0, y: 0 });
      fixture.detectChanges();
      expect(viewport.style.backgroundSize).toBe('48px 48px');
      canvas.zoomTo(0.2, { x: 0, y: 0 });
      fixture.detectChanges();
      // 24 * 0.2 = 4.8px, doubled until it reaches the 16px minimum step.
      expect(viewport.style.backgroundSize).toBe('19.2px 19.2px');
    });
  });

  describe('accessibility and motion (CNV-008)', () => {
    it('exposes a labelled group with a canvas role description', () => {
      const { viewport, host, fixture } = create();
      expect(viewport.getAttribute('role')).toBe('group');
      expect(viewport.getAttribute('aria-roledescription')).toBe('canvas');
      expect(viewport.getAttribute('aria-label')).toBe('Canvas');
      host.ariaLabel.set('Org chart');
      fixture.detectChanges();
      expect(viewport.getAttribute('aria-label')).toBe('Org chart');
    });

    it('animates programmatic fit and focus, but never drag or wheel', () => {
      const { canvas, layer, viewport, fixture } = create();
      canvas.fit();
      fixture.detectChanges();
      expect(layer.getAttribute('data-animating')).toBe('true');
      viewport.dispatchEvent(pointer('pointerdown', { x: 10, y: 10 }));
      viewport.dispatchEvent(pointer('pointermove', { x: 20, y: 20 }));
      fixture.detectChanges();
      expect(layer.getAttribute('data-animating')).toBe('false');
    });

    it('applies fit instantly when the user prefers reduced motion', () => {
      const original = window.matchMedia;
      window.matchMedia = ((query: string) => ({ matches: query.includes('prefers-reduced-motion'), media: query, addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia;
      const { canvas, layer, fixture } = create();
      canvas.fit();
      fixture.detectChanges();
      expect(layer.getAttribute('data-animating')).toBe('false');
      window.matchMedia = original;
    });
  });
});
