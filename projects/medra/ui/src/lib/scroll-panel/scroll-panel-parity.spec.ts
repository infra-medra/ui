import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ScrollPanelComponent } from './scroll-panel.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ScrollPanelComponent],
  template: `
    <med-scroll-panel class="max-h-64" [step]="40">
      <p style="height: 2000px; width: 2000px;">Large content</p>
    </med-scroll-panel>
  `,
})
class StepHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ScrollPanelComponent],
  template: `
    <med-scroll-panel class="max-h-64">
      <p style="height: 2000px;">Tall content</p>
    </med-scroll-panel>
  `,
})
class NativeHostComponent {}

function panel(fixture: ComponentFixture<unknown>): HTMLElement {
  return (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('med-scroll-panel')!;
}

function mockScrollMetrics(el: HTMLElement, metrics: Record<string, number>): void {
  for (const [key, value] of Object.entries(metrics)) {
    Object.defineProperty(el, key, { value, configurable: true });
  }
}

function press(el: HTMLElement, key: string): KeyboardEvent {
  const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
  el.dispatchEvent(event);
  return event;
}

describe('ScrollPanel parity', () => {
  // @scenario DAT-023.S1
  it('DAT-023.S1: scrollTop beyond the maximum stops at the maximum scrollable offset', () => {
    const fixture = TestBed.createComponent(NativeHostComponent);
    fixture.detectChanges();
    const el = panel(fixture);
    mockScrollMetrics(el, { scrollHeight: 2000, clientHeight: 200 });

    const instance = fixture.debugElement.query(By.directive(ScrollPanelComponent))
      .componentInstance as ScrollPanelComponent;
    instance.scrollTop(9999);
    expect(el.scrollTop).toBe(1800);
  });

  // @scenario DAT-023.S2
  it('DAT-023.S2: ariaLabelledBy replaces the aria-label', () => {
    const fixture = TestBed.createComponent(ScrollPanelComponent);
    fixture.componentRef.setInput('ariaLabel', 'Changelog');
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    expect(host.getAttribute('role')).toBe('region');
    expect(host.getAttribute('aria-label')).toBe('Changelog');
    expect(host.hasAttribute('aria-labelledby')).toBe(false);

    fixture.componentRef.setInput('ariaLabelledBy', 'notes-title');
    fixture.detectChanges();
    expect(host.getAttribute('aria-labelledby')).toBe('notes-title');
    expect(host.hasAttribute('aria-label')).toBe(false);
  });

  // @scenario DAT-023.S3
  it('DAT-023.S3: with step set, the arrow keys scroll by step and prevent the native scroll', () => {
    const fixture = TestBed.createComponent(StepHostComponent);
    fixture.detectChanges();
    const el = panel(fixture);
    mockScrollMetrics(el, {
      scrollHeight: 2000,
      clientHeight: 200,
      scrollWidth: 2000,
      clientWidth: 200,
    });

    const events = [
      press(el, 'ArrowDown'),
      press(el, 'ArrowDown'),
      press(el, 'ArrowUp'),
      press(el, 'ArrowRight'),
    ];

    expect(events.every((event) => event.defaultPrevented)).toBe(true);
    expect(el.scrollTop).toBe(40);
    expect(el.scrollLeft).toBe(40);
  });

  // @scenario DAT-023.S4
  it('DAT-023.S4: with step unset, ArrowDown is left to the browser', () => {
    const fixture = TestBed.createComponent(NativeHostComponent);
    fixture.detectChanges();
    const el = panel(fixture);
    mockScrollMetrics(el, { scrollHeight: 2000, clientHeight: 200 });

    const event = press(el, 'ArrowDown');

    expect(event.defaultPrevented).toBe(false);
    expect(el.scrollTop).toBe(0);
  });

  // @scenario DAT-023.S5
  it('DAT-023.S5: the scrollbar reads the --med-scrollbar-thumb and --med-scrollbar-size custom properties', () => {
    const fixture = TestBed.createComponent(NativeHostComponent);
    fixture.detectChanges();
    const classes = Array.from(panel(fixture).classList);

    expect(classes).toContain('[--med-scrollbar-thumb:var(--color-surface-300)]');
    expect(classes).toContain('dark:[--med-scrollbar-thumb:var(--color-surface-600)]');
    expect(classes.some((c) => c.startsWith('[--med-scrollbar-size:'))).toBe(true);
    expect(
      classes.some(
        (c) => c.startsWith('[scrollbar-color:') && c.includes('var(--med-scrollbar-thumb)'),
      ),
    ).toBe(true);
    expect(
      classes.some(
        (c) =>
          c.startsWith('[&::-webkit-scrollbar-thumb]:bg-') && c.includes('--med-scrollbar-thumb'),
      ),
    ).toBe(true);
    expect(
      classes.some(
        (c) => c.startsWith('[&::-webkit-scrollbar]:w-') && c.includes('--med-scrollbar-size'),
      ),
    ).toBe(true);
    expect(
      classes.some(
        (c) => c.startsWith('[&::-webkit-scrollbar]:h-') && c.includes('--med-scrollbar-size'),
      ),
    ).toBe(true);
  });
});
