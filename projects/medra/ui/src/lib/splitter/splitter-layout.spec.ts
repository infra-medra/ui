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
    <med-splitter class="h-64 w-[200px]" [(sizes)]="sizes">
      <med-splitter-panel [minSize]="minSizeA">A</med-splitter-panel>
      <med-splitter-gutter />
      <med-splitter-panel>B</med-splitter-panel>
    </med-splitter>
  `,
})
class TwoPanelHostComponent {
  readonly sizes = signal<readonly number[] | null>(null);
  minSizeA = 5;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: SPLITTER,
  template: `
    <med-splitter class="outer h-64 w-[200px]" [(sizes)]="outerSizes">
      <med-splitter-panel class="outer-a">A</med-splitter-panel>
      <med-splitter-gutter class="outer-gutter" />
      <med-splitter-panel class="outer-b">
        <med-splitter class="inner h-full" orientation="vertical" [(sizes)]="innerSizes">
          <med-splitter-panel class="inner-a">B1</med-splitter-panel>
          <med-splitter-gutter class="inner-gutter" />
          <med-splitter-panel class="inner-b">B2</med-splitter-panel>
        </med-splitter>
      </med-splitter-panel>
    </med-splitter>
  `,
})
class NestedHostComponent {
  readonly outerSizes = signal<readonly number[] | null>([30, 70]);
  readonly innerSizes = signal<readonly number[] | null>([40, 60]);
}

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

function render<T>(host: new () => T, configure?: (instance: T) => void): ComponentFixture<T> {
  const fixture = TestBed.createComponent(host);
  configure?.(fixture.componentInstance);
  fixture.detectChanges();
  return fixture;
}

function root(fixture: ComponentFixture<unknown>): HTMLElement {
  return fixture.nativeElement as HTMLElement;
}

describe('Splitter layout', () => {
  // @scenario CNT-010.S1
  it('CNT-010.S1: two panels without sizes are 50% each', () => {
    const fixture = render(TwoPanelHostComponent);
    expect(panels(root(fixture)).map((p) => p.style.flex)).toEqual(['0 0 50%', '0 0 50%']);
  });

  // @scenario CNT-010.S2
  it('CNT-010.S2: dragging the gutter resizes both panels and updates sizes', () => {
    const fixture = render(TwoPanelHostComponent);
    stubRect(root(fixture).querySelector<HTMLElement>('med-splitter')!);
    const gutter = gutters(root(fixture))[0];

    gutter.dispatchEvent(pointer('pointerdown', 100, 0));
    gutter.dispatchEvent(pointer('pointermove', 120, 0));
    fixture.detectChanges();

    expect(fixture.componentInstance.sizes()).toEqual([60, 40]);
    expect(panels(root(fixture)).map((p) => p.style.flex)).toEqual(['0 0 60%', '0 0 40%']);
  });

  // @scenario CNT-010.S3
  it('CNT-010.S3: a drag past minSize stops at minSize', () => {
    const fixture = render(TwoPanelHostComponent, (host) => (host.minSizeA = 20));
    stubRect(root(fixture).querySelector<HTMLElement>('med-splitter')!);
    const gutter = gutters(root(fixture))[0];

    gutter.dispatchEvent(pointer('pointerdown', 100, 0));
    gutter.dispatchEvent(pointer('pointermove', 0, 0));
    fixture.detectChanges();

    expect(fixture.componentInstance.sizes()).toEqual([20, 80]);
  });

  // @scenario CNT-010.S4
  it('CNT-010.S4: after release, moving the pointer does not change the sizes', () => {
    const fixture = render(TwoPanelHostComponent);
    stubRect(root(fixture).querySelector<HTMLElement>('med-splitter')!);
    const gutter = gutters(root(fixture))[0];

    gutter.dispatchEvent(pointer('pointerdown', 100, 0));
    gutter.dispatchEvent(pointer('pointermove', 110, 0));
    gutter.dispatchEvent(pointer('pointerup', 110, 0));
    fixture.detectChanges();
    const afterRelease = fixture.componentInstance.sizes();
    gutter.dispatchEvent(pointer('pointermove', 180, 0));
    fixture.detectChanges();

    expect(afterRelease).toEqual([55, 45]);
    expect(fixture.componentInstance.sizes()).toEqual([55, 45]);
  });

  // @scenario CNT-010.S5
  it('CNT-010.S5: a nested splitter sizes and resizes only its own panels', () => {
    const fixture = render(NestedHostComponent);
    const el = root(fixture);
    const flex = (selector: string) => el.querySelector<HTMLElement>(selector)!.style.flex;

    expect(flex('.outer-a')).toBe('0 0 30%');
    expect(flex('.outer-b')).toBe('0 0 70%');
    expect(flex('.inner-a')).toBe('0 0 40%');
    expect(flex('.inner-b')).toBe('0 0 60%');

    const outerGutter = el.querySelector<HTMLElement>('.outer-gutter')!;
    const innerGutter = el.querySelector<HTMLElement>('.inner-gutter')!;
    const outerFirst = el.querySelector<HTMLElement>('.outer-a')!;
    const innerFirst = el.querySelector<HTMLElement>('.inner-a')!;
    expect(outerFirst.id).toBeTruthy();
    expect(innerFirst.id).toBeTruthy();
    expect(outerGutter.getAttribute('aria-controls')).toBe(outerFirst.id);
    expect(innerGutter.getAttribute('aria-controls')).toBe(innerFirst.id);

    keydown(innerGutter, 'ArrowDown');
    fixture.detectChanges();
    expect(fixture.componentInstance.innerSizes()).toEqual([41, 59]);
    expect(fixture.componentInstance.outerSizes()).toEqual([30, 70]);
  });
});
