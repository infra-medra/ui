import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SplitterGutterComponent } from './splitter-gutter.component';
import { SplitterPanelComponent } from './splitter-panel.component';
import { SplitterComponent } from './splitter.component';

const SPLITTER = [SplitterComponent, SplitterPanelComponent, SplitterGutterComponent];

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: SPLITTER,
  template: `
    <med-splitter
      class="h-64 w-[200px]"
      [step]="step"
      [(sizes)]="sizes"
      (resizeMove)="moves.push($event.sizes)"
      (panelCollapse)="collapses.push($event)"
    >
      <med-splitter-panel [minSize]="minSizeA" [collapsible]="collapsibleA">A</med-splitter-panel>
      <med-splitter-gutter />
      <med-splitter-panel [minSize]="minSizeB">B</med-splitter-panel>
    </med-splitter>
  `,
})
class ReviewHostComponent {
  readonly sizes = signal<readonly number[] | null>(null);
  step = 1;
  minSizeA = 5;
  minSizeB = 5;
  collapsibleA = false;
  readonly moves: (readonly number[])[] = [];
  readonly collapses: { index: number; collapsed: boolean }[] = [];
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: SPLITTER,
  template: `
    <med-splitter class="h-64 w-[200px]">
      <med-splitter-panel id="nav-panel">A</med-splitter-panel>
      <med-splitter-gutter />
      <med-splitter-panel>B</med-splitter-panel>
    </med-splitter>
  `,
})
class ConsumerIdHostComponent {}

function panels(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>('med-splitter-panel'));
}

function gutters(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>('[role="separator"]'));
}

/** jsdom always reports a 0-size rect: stub a real one so pointer-position math has something to work with. */
function stubRect(el: HTMLElement, width = 200, height = 200): void {
  jest.spyOn(el, 'getBoundingClientRect').mockReturnValue({
    left: 0,
    top: 0,
    width,
    height,
    right: width,
    bottom: height,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  });
}

/** jsdom has no PointerEvent constructor: a plain Event carrying the pointer fields. */
function pointer(type: string, clientX: number, clientY: number, pointerId = 1): PointerEvent {
  return Object.assign(new Event(type, { bubbles: true, cancelable: true }), {
    clientX,
    clientY,
    pointerId,
  }) as PointerEvent;
}

function keydown(el: HTMLElement, key: string): void {
  el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
}

function dblclick(el: HTMLElement): void {
  el.dispatchEvent(new MouseEvent('dblclick', { bubbles: true, cancelable: true }));
}

function render<T>(host: new () => T, configure?: (instance: T) => void): ComponentFixture<T> {
  const fixture = TestBed.createComponent(host);
  configure?.(fixture.componentInstance);
  fixture.detectChanges();
  return fixture;
}

function root(fixture: ComponentFixture<unknown>): HTMLElement {
  return fixture.nativeElement as HTMLElement;
}

describe('Splitter review cases', () => {
  it('moves held past a limit emit no further resizeMove', () => {
    const fixture = render(ReviewHostComponent, (host) => (host.minSizeA = 20));
    stubRect(root(fixture).querySelector<HTMLElement>('med-splitter')!);
    const gutter = gutters(root(fixture))[0];

    gutter.dispatchEvent(pointer('pointerdown', 100, 0));
    gutter.dispatchEvent(pointer('pointermove', 0, 0));
    gutter.dispatchEvent(pointer('pointermove', -20, 0));
    gutter.dispatchEvent(pointer('pointermove', -40, 0));
    fixture.detectChanges();

    expect(fixture.componentInstance.moves).toEqual([[20, 80]]);
    expect(fixture.componentInstance.sizes()).toEqual([20, 80]);
  });

  it('a drag back to its start pixel restores the start sizes', () => {
    const fixture = render(ReviewHostComponent);
    stubRect(root(fixture).querySelector<HTMLElement>('med-splitter')!);
    const gutter = gutters(root(fixture))[0];

    gutter.dispatchEvent(pointer('pointerdown', 100, 0));
    gutter.dispatchEvent(pointer('pointermove', 120, 0));
    gutter.dispatchEvent(pointer('pointermove', 100, 0));
    fixture.detectChanges();

    expect(fixture.componentInstance.sizes()).toEqual([50, 50]);
    expect(fixture.componentInstance.moves).toEqual([
      [60, 40],
      [50, 50],
    ]);
  });

  it('restoring a collapsed panel with no room emits nothing and keeps it collapsed', () => {
    const fixture = render(ReviewHostComponent, (host) => {
      host.collapsibleA = true;
      host.minSizeB = 100;
      host.sizes.set([50, 50]);
    });
    const gutter = gutters(root(fixture))[0];

    dblclick(gutter);
    fixture.detectChanges();
    expect(fixture.componentInstance.sizes()).toEqual([0, 100]);

    dblclick(gutter);
    fixture.detectChanges();
    expect(fixture.componentInstance.sizes()).toEqual([0, 100]);
    expect(fixture.componentInstance.collapses).toEqual([{ index: 0, collapsed: true }]);
  });

  it('keeps an id the consumer sets on a panel and references it from aria-controls', () => {
    const fixture = render(ConsumerIdHostComponent);
    const first = panels(root(fixture))[0];
    expect(first.id).toBe('nav-panel');
    expect(gutters(root(fixture))[0].getAttribute('aria-controls')).toBe('nav-panel');
  });

  it.each([0, -5, Number.NaN])('a step of %p falls back to 1', (step) => {
    const fixture = render(ReviewHostComponent, (host) => {
      host.step = step;
      host.sizes.set([50, 50]);
    });
    keydown(gutters(root(fixture))[0], 'ArrowRight');
    fixture.detectChanges();
    expect(fixture.componentInstance.sizes()).toEqual([51, 49]);
  });

  it('Home next to a collapsed panel does not grow it', () => {
    const fixture = render(ReviewHostComponent, (host) => {
      host.collapsibleA = true;
      host.minSizeA = 20;
      host.sizes.set([50, 50]);
    });
    const gutter = gutters(root(fixture))[0];

    dblclick(gutter);
    fixture.detectChanges();
    keydown(gutter, 'Home');
    fixture.detectChanges();

    expect(fixture.componentInstance.sizes()).toEqual([0, 100]);
  });
});
