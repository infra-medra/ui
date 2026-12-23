import { Component, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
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
  disconnect(): void {}
  emit(target: Element, width: number, height: number): void {
    this.callback([{ target, contentRect: { width, height } } as unknown as ResizeObserverEntry], this as unknown as ResizeObserver);
  }
}

@Component({
  imports: [CanvasComponent],
  template: `<med-canvas [(transform)]="transform" [showToolbar]="false"><div style="width: 2000px; height: 1000px"></div></med-canvas>`,
})
class HostComponent {
  readonly transform = signal<CanvasTransform>({ x: 0, y: 0, scale: 1 });
  readonly canvas = viewChild.required(CanvasComponent);
}

describe('CanvasComponent visibleArea (CNV-009)', () => {
  const original = globalThis.ResizeObserver;
  beforeEach(() => {
    FakeResizeObserver.instances = [];
    globalThis.ResizeObserver = FakeResizeObserver as unknown as typeof ResizeObserver;
  });
  afterEach(() => {
    globalThis.ResizeObserver = original;
  });

  it('S1: exposes the visible area in content space and follows the transform', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const viewport = (fixture.nativeElement as HTMLElement).querySelector('[data-canvas-viewport]') as Element;
    for (const observer of FakeResizeObserver.instances.filter((o) => o.targets.includes(viewport))) {
      observer.emit(viewport, 400, 300);
    }
    fixture.detectChanges();
    const canvas = fixture.componentInstance.canvas();

    expect(canvas.visibleArea()).toEqual({ x: 0, y: 0, width: 400, height: 300 });

    fixture.componentInstance.transform.set({ x: -200, y: -100, scale: 2 });
    fixture.detectChanges();

    expect(canvas.visibleArea()).toEqual({ x: 100, y: 50, width: 200, height: 150 });
  });
});
