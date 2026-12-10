import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScrollPanelComponent } from './scroll-panel.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ScrollPanelComponent],
  template: `
    <med-scroll-panel class="max-h-64" [step]="step()">
      <input aria-label="Filter" />
      <p style="height: 2000px;">Tall content</p>
    </med-scroll-panel>
  `,
})
class StepHostComponent {
  readonly step = signal<number | null>(40);
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ScrollPanelComponent],
  template: `
    <med-scroll-panel
      class="max-h-64 [--med-scrollbar-thumb:var(--color-brand-600)] dark:[--med-scrollbar-thumb:var(--color-brand-400)]"
    >
      <p style="height: 2000px;">Tall content</p>
    </med-scroll-panel>
  `,
})
class OverrideHostComponent {}

function panel(fixture: ComponentFixture<unknown>): HTMLElement {
  return (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('med-scroll-panel')!;
}

function setup(step: number | null = 40): {
  fixture: ComponentFixture<StepHostComponent>;
  el: HTMLElement;
} {
  const fixture = TestBed.createComponent(StepHostComponent);
  fixture.componentInstance.step.set(step);
  fixture.detectChanges();
  const el = panel(fixture);
  for (const [key, value] of Object.entries({ scrollHeight: 2000, clientHeight: 200 })) {
    Object.defineProperty(el, key, { value, configurable: true });
  }
  return { fixture, el };
}

function press(target: HTMLElement, key: string, init: KeyboardEventInit = {}): KeyboardEvent {
  const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init });
  target.dispatchEvent(event);
  return event;
}

describe('ScrollPanel review cases', () => {
  it('leaves an arrow key typed in an input inside the panel alone', () => {
    const { el } = setup();
    const event = press(el.querySelector('input')!, 'ArrowDown');
    expect(event.defaultPrevented).toBe(false);
    expect(el.scrollTop).toBe(0);
  });

  it.each(['altKey', 'ctrlKey', 'metaKey'] as const)(
    'does not intercept an arrow key held with %s',
    (modifier) => {
      const { el } = setup();
      const event = press(el, 'ArrowDown', { [modifier]: true });
      expect(event.defaultPrevented).toBe(false);
      expect(el.scrollTop).toBe(0);
    },
  );

  it('does not scroll on an arrow key whose event is already default-prevented', () => {
    const { el } = setup();
    // A widget inside the panel handles the key itself and cancels it; the panel must not move.
    el.querySelector('p')!.addEventListener('keydown', (event) => event.preventDefault());
    const event = new KeyboardEvent('keydown', {
      key: 'ArrowDown',
      bubbles: true,
      cancelable: true,
    });
    el.querySelector('p')!.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(el.scrollTop).toBe(0);
  });

  it.each([0, -40, Number.NaN])(
    'leaves the arrow keys to the browser with a step of %p',
    (step) => {
      const { el } = setup(step);
      const event = press(el, 'ArrowDown');
      expect(event.defaultPrevented).toBe(false);
      expect(el.scrollTop).toBe(0);
    },
  );

  it('lets a light and dark consumer class pair replace both default thumb classes', () => {
    const fixture = TestBed.createComponent(OverrideHostComponent);
    fixture.detectChanges();
    const classes = Array.from(panel(fixture).classList);
    expect(classes).toContain('[--med-scrollbar-thumb:var(--color-brand-600)]');
    expect(classes).toContain('dark:[--med-scrollbar-thumb:var(--color-brand-400)]');
    expect(classes).not.toContain('[--med-scrollbar-thumb:var(--color-surface-300)]');
    expect(classes).not.toContain('dark:[--med-scrollbar-thumb:var(--color-surface-600)]');
  });
});
