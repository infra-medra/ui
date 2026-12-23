import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CanvasComponent } from './canvas.component';
import { CanvasTransform } from './canvas-math';

class FakeResizeObserver {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

function pointer(type: string, init: { x: number; y: number; id?: number }): Event {
  const event = new MouseEvent(type, { clientX: init.x, clientY: init.y, button: 0, bubbles: true, cancelable: true });
  Object.defineProperty(event, 'pointerId', { value: init.id ?? 1 });
  Object.defineProperty(event, 'pointerType', { value: 'mouse' });
  return event;
}

@Component({
  imports: [CanvasComponent],
  template: `<med-canvas [(transform)]="transform" [showToolbar]="false"><div class="item" style="width: 2000px; height: 1000px"></div></med-canvas>`,
})
class HostComponent {
  readonly transform = signal<CanvasTransform>({ x: 0, y: 0, scale: 1 });
}

describe('CanvasComponent drag threshold (CNV-010)', () => {
  const original = globalThis.ResizeObserver;
  beforeEach(() => {
    globalThis.ResizeObserver = FakeResizeObserver as unknown as typeof ResizeObserver;
  });
  afterEach(() => {
    globalThis.ResizeObserver = original;
  });

  function setup() {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const viewport = (fixture.nativeElement as HTMLElement).querySelector('[data-canvas-viewport]') as HTMLElement;
    const capture = jest.fn();
    viewport.setPointerCapture = capture;
    return { fixture, viewport, capture, host: fixture.componentInstance };
  }

  it('S1: a press without movement leaves the pointer uncaptured so the click reaches the content', () => {
    const { fixture, viewport, capture, host } = setup();
    viewport.dispatchEvent(pointer('pointerdown', { x: 100, y: 100 }));
    viewport.dispatchEvent(pointer('pointermove', { x: 102, y: 101 }));
    viewport.dispatchEvent(pointer('pointerup', { x: 102, y: 101 }));
    fixture.detectChanges();

    expect(capture).not.toHaveBeenCalled();
    expect(host.transform()).toEqual({ x: 0, y: 0, scale: 1 });
  });

  it('S2: once the pointer moves past the threshold it is captured and the content follows from the press point', () => {
    const { fixture, viewport, capture, host } = setup();
    viewport.dispatchEvent(pointer('pointerdown', { x: 100, y: 100 }));
    viewport.dispatchEvent(pointer('pointermove', { x: 110, y: 100 }));
    fixture.detectChanges();

    expect(capture).toHaveBeenCalledTimes(1);
    expect(capture).toHaveBeenCalledWith(1);
    expect(host.transform()).toEqual({ x: 10, y: 0, scale: 1 });

    viewport.dispatchEvent(pointer('pointermove', { x: 130, y: 120 }));
    fixture.detectChanges();

    expect(host.transform()).toEqual({ x: 30, y: 20, scale: 1 });
    expect(capture).toHaveBeenCalledTimes(1);
  });
});
