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
      [(sizes)]="sizes"
      (resizeStart)="log.push('start:' + $event.sizes.join(','))"
      (resizeMove)="log.push('move:' + $event.sizes.join(','))"
      (resizeEnd)="log.push('end:' + $event.sizes.join(','))"
      (panelCollapse)="collapses.push($event)"
    >
      <med-splitter-panel [collapsible]="collapsibleA">A</med-splitter-panel>
      <med-splitter-gutter />
      <med-splitter-panel>B</med-splitter-panel>
    </med-splitter>
  `,
})
class EventsHostComponent {
  readonly sizes = signal<readonly number[] | null>(null);
  collapsibleA = false;
  readonly log: string[] = [];
  readonly collapses: { index: number; collapsed: boolean }[] = [];
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: SPLITTER,
  template: `
    <med-splitter class="h-64 w-[200px]" stateKey="events-spec-key" stateStorage="local">
      <med-splitter-panel class="first">A</med-splitter-panel>
      <med-splitter-gutter />
      <med-splitter-panel>B</med-splitter-panel>
    </med-splitter>
  `,
})
class StatefulHostComponent {}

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

describe('Splitter collapse, persistence and events', () => {
  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  // @scenario CNT-012.S1
  it('CNT-012.S1: double-clicking twice collapses a collapsible first panel to 0% and restores it to 50%', () => {
    const fixture = render(EventsHostComponent, (host) => (host.collapsibleA = true));
    const gutter = gutters(root(fixture))[0];

    dblclick(gutter);
    fixture.detectChanges();
    expect(fixture.componentInstance.sizes()).toEqual([0, 100]);

    dblclick(gutter);
    fixture.detectChanges();
    expect(fixture.componentInstance.sizes()).toEqual([50, 50]);
  });

  // @scenario CNT-012.S2
  it('CNT-012.S2: double-clicking between two non-collapsible panels changes nothing', () => {
    const fixture = render(EventsHostComponent);
    dblclick(gutters(root(fixture))[0]);
    fixture.detectChanges();
    expect(fixture.componentInstance.sizes()).toBeNull();
    expect(panels(root(fixture)).map((p) => p.style.flex)).toEqual(['0 0 50%', '0 0 50%']);
  });

  // @scenario CNT-012.S3
  it('CNT-012.S3: stored sizes under stateKey in localStorage are restored on creation', () => {
    localStorage.setItem('events-spec-key', JSON.stringify([25, 75]));
    const fixture = render(StatefulHostComponent);
    expect(panels(root(fixture)).map((p) => p.style.flex)).toEqual(['0 0 25%', '0 0 75%']);
  });

  // @scenario CNT-012.S4
  it('CNT-012.S4: a drag emits start, a move per step and end; an arrow key emits one more move', () => {
    const fixture = render(EventsHostComponent);
    stubRect(root(fixture).querySelector<HTMLElement>('med-splitter')!);
    const gutter = gutters(root(fixture))[0];
    const log = fixture.componentInstance.log;

    gutter.dispatchEvent(pointer('pointerdown', 100, 0));
    gutter.dispatchEvent(pointer('pointermove', 110, 0));
    gutter.dispatchEvent(pointer('pointermove', 120, 0));
    gutter.dispatchEvent(pointer('pointerup', 120, 0));
    fixture.detectChanges();
    expect(log).toEqual(['start:50,50', 'move:55,45', 'move:60,40', 'end:60,40']);

    keydown(gutter, 'ArrowLeft');
    fixture.detectChanges();
    expect(log).toEqual(['start:50,50', 'move:55,45', 'move:60,40', 'end:60,40', 'move:59,41']);
  });

  // @scenario CNT-012.S5
  it('CNT-012.S5: collapsing and restoring emit panelCollapse with the index and state', () => {
    const fixture = render(EventsHostComponent, (host) => (host.collapsibleA = true));
    const gutter = gutters(root(fixture))[0];

    dblclick(gutter);
    fixture.detectChanges();
    dblclick(gutter);
    fixture.detectChanges();

    expect(fixture.componentInstance.collapses).toEqual([
      { index: 0, collapsed: true },
      { index: 0, collapsed: false },
    ]);
  });
});
