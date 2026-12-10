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
    <med-splitter class="h-64 w-[200px]" [orientation]="orientation" [(sizes)]="sizes">
      <med-splitter-panel>A</med-splitter-panel>
      <med-splitter-gutter [disabled]="gutterDisabled" />
      <med-splitter-panel>B</med-splitter-panel>
    </med-splitter>
  `,
})
class DefaultStepHostComponent {
  orientation: 'horizontal' | 'vertical' = 'horizontal';
  readonly sizes = signal<readonly number[] | null>([50, 50]);
  gutterDisabled = false;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: SPLITTER,
  template: `
    <med-splitter class="h-64 w-[200px]" [step]="5" [(sizes)]="sizes">
      <med-splitter-panel [minSize]="20">A</med-splitter-panel>
      <med-splitter-gutter />
      <med-splitter-panel [minSize]="10">B</med-splitter-panel>
    </med-splitter>
  `,
})
class StepHostComponent {
  readonly sizes = signal<readonly number[] | null>([50, 50]);
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: SPLITTER,
  template: `
    <med-splitter class="h-64 w-[200px]" disabled [(sizes)]="sizes">
      <med-splitter-panel collapsible>A</med-splitter-panel>
      <med-splitter-gutter />
      <med-splitter-panel>B</med-splitter-panel>
    </med-splitter>
  `,
})
class DisabledSplitterHostComponent {
  readonly sizes = signal<readonly number[] | null>([50, 50]);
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

describe('Splitter keyboard and separator semantics', () => {
  // @scenario CNT-011.S1
  it('CNT-011.S1: with step unset, ArrowRight grows the preceding panel by 1%', () => {
    const fixture = render(DefaultStepHostComponent);
    const gutter = gutters(root(fixture))[0];
    gutter.focus();
    keydown(gutter, 'ArrowRight');
    fixture.detectChanges();
    expect(fixture.componentInstance.sizes()).toEqual([51, 49]);
    expect(gutter.getAttribute('aria-valuenow')).toBe('51');
  });

  // @scenario CNT-011.S2
  it('CNT-011.S2: in a vertical splitter ArrowDown grows the preceding panel and the separator is horizontal', () => {
    const fixture = render(DefaultStepHostComponent, (host) => (host.orientation = 'vertical'));
    const gutter = gutters(root(fixture))[0];
    expect(gutter.getAttribute('aria-orientation')).toBe('horizontal');

    keydown(gutter, 'ArrowDown');
    fixture.detectChanges();
    expect(fixture.componentInstance.sizes()).toEqual([51, 49]);
  });

  // @scenario CNT-011.S3
  it('CNT-011.S3: a disabled gutter is not focusable and ignores the arrow keys', () => {
    const fixture = render(DefaultStepHostComponent, (host) => (host.gutterDisabled = true));
    const gutter = gutters(root(fixture))[0];
    expect(gutter.getAttribute('tabindex')).toBe('-1');

    keydown(gutter, 'ArrowRight');
    keydown(gutter, 'ArrowLeft');
    fixture.detectChanges();
    expect(fixture.componentInstance.sizes()).toEqual([50, 50]);
  });

  // @scenario CNT-011.S4
  it('CNT-011.S4: in a horizontal splitter the separator is vertical, reports the preceding size and controls the first panel', () => {
    const fixture = render(DefaultStepHostComponent, (host) => host.sizes.set([30, 70]));
    const gutter = gutters(root(fixture))[0];
    const first = panels(root(fixture))[0];

    expect(gutter.getAttribute('role')).toBe('separator');
    expect(gutter.getAttribute('aria-orientation')).toBe('vertical');
    expect(gutter.getAttribute('aria-valuenow')).toBe('30');
    expect(first.id).toBeTruthy();
    expect(gutter.getAttribute('aria-controls')).toBe(first.id);
  });

  // @scenario CNT-011.S5
  it('CNT-011.S5: arrows move by step, Home and End move to the preceding panel limits', () => {
    const fixture = render(StepHostComponent);
    const gutter = gutters(root(fixture))[0];

    keydown(gutter, 'ArrowRight');
    fixture.detectChanges();
    expect(fixture.componentInstance.sizes()).toEqual([55, 45]);

    keydown(gutter, 'Home');
    fixture.detectChanges();
    expect(fixture.componentInstance.sizes()).toEqual([20, 80]);

    keydown(gutter, 'End');
    fixture.detectChanges();
    expect(fixture.componentInstance.sizes()).toEqual([90, 10]);
  });

  // @scenario CNT-011.S6
  it('CNT-011.S6: a disabled splitter makes its gutter unfocusable and ignores keys, drags and double-clicks', () => {
    const fixture = render(DisabledSplitterHostComponent);
    stubRect(root(fixture).querySelector<HTMLElement>('med-splitter')!);
    const gutter = gutters(root(fixture))[0];
    expect(gutter.getAttribute('tabindex')).toBe('-1');

    keydown(gutter, 'ArrowRight');
    gutter.dispatchEvent(pointer('pointerdown', 100, 0));
    gutter.dispatchEvent(pointer('pointermove', 140, 0));
    gutter.dispatchEvent(pointer('pointerup', 140, 0));
    dblclick(gutter);
    fixture.detectChanges();

    expect(fixture.componentInstance.sizes()).toEqual([50, 50]);
  });
});
