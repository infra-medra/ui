import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StepPanelComponent } from './step-panel.component';
import { StepperComponent } from './stepper.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [StepperComponent, StepPanelComponent],
  template: `
    <med-stepper orientation="vertical" [(activeIndex)]="activeIndex">
      <med-step-panel label="Account">Account content</med-step-panel>
      <med-step-panel label="Profile" [disabled]="profileDisabled">Profile content</med-step-panel>
      <med-step-panel label="Payment">Payment content</med-step-panel>
      <med-step-panel label="Review">Review content</med-step-panel>
    </med-stepper>
  `,
})
class VerticalHostComponent {
  activeIndex = 0;
  profileDisabled = false;
}

function root(fixture: ComponentFixture<unknown>): HTMLElement {
  return fixture.nativeElement as HTMLElement;
}

/** The header element of each step, button or plain span, in order. */
function stepHeaders(fixture: ComponentFixture<unknown>): HTMLElement[] {
  return Array.from(root(fixture).querySelectorAll('nav li')).map((li) => li.querySelector<HTMLElement>('button, :scope > span:not(.absolute)')!);
}

function press(fixture: ComponentFixture<unknown>, key: string): void {
  (document.activeElement as HTMLElement).dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
  fixture.detectChanges();
}

function tabStops(fixture: ComponentFixture<unknown>): number[] {
  return Array.from(root(fixture).querySelectorAll<HTMLButtonElement>('nav button'))
    .map((button, i) => (button.tabIndex === 0 ? i : -1))
    .filter((i) => i !== -1);
}

describe('Stepper vertical parity', () => {
  function create(configure?: (host: VerticalHostComponent) => void): ComponentFixture<VerticalHostComponent> {
    const fixture = TestBed.createComponent(VerticalHostComponent);
    configure?.(fixture.componentInstance);
    fixture.detectChanges();
    return fixture;
  }

  // @scenario NAV-017.S1
  it('NAV-017.S1: clicking the third step header shows the third panel', () => {
    const fixture = create();
    (stepHeaders(fixture)[2] as HTMLButtonElement).click();
    fixture.detectChanges();
    const visible = Array.from(root(fixture).querySelectorAll<HTMLElement>('med-step-panel')).find((el) => !el.hidden);
    expect(visible?.textContent?.trim()).toBe('Payment content');
  });

  // @scenario NAV-017.S2
  it('NAV-017.S2: ArrowDown, End and ArrowDown move focus over enabled steps with wrap, without changing the step', () => {
    const fixture = create((host) => (host.profileDisabled = true));
    const list = root(fixture).querySelector('nav ol')!;
    expect(list.getAttribute('role')).toBe('toolbar');
    expect(list.getAttribute('aria-orientation')).toBe('vertical');

    const headers = stepHeaders(fixture);
    expect(headers[1].tagName).toBe('SPAN');
    const [account, , payment, review] = headers;
    expect(tabStops(fixture)).toEqual([0]);

    account.focus();
    press(fixture, 'ArrowDown');
    expect(document.activeElement).toBe(payment);
    expect(payment.tabIndex).toBe(0);
    expect(account.tabIndex).toBe(-1);
    expect(tabStops(fixture)).toHaveLength(1);
    expect(fixture.componentInstance.activeIndex).toBe(0);

    press(fixture, 'End');
    expect(document.activeElement).toBe(review);
    expect(review.tabIndex).toBe(0);
    expect(tabStops(fixture)).toHaveLength(1);
    expect(fixture.componentInstance.activeIndex).toBe(0);

    press(fixture, 'ArrowDown');
    expect(document.activeElement).toBe(account);
    expect(account.tabIndex).toBe(0);
    expect(tabStops(fixture)).toHaveLength(1);
    expect(fixture.componentInstance.activeIndex).toBe(0);
  });

  it('Home moves focus to the first enabled step and ArrowUp wraps to the last', () => {
    const fixture = create();
    const headers = stepHeaders(fixture);
    headers[2].focus();
    press(fixture, 'Home');
    expect(document.activeElement).toBe(headers[0]);
    press(fixture, 'ArrowUp');
    expect(document.activeElement).toBe(headers[3]);
    expect(fixture.componentInstance.activeIndex).toBe(0);
  });

  it('the roving tab stop starts at the active step', () => {
    const fixture = create((host) => (host.activeIndex = 2));
    expect(tabStops(fixture)).toEqual([2]);
  });

  it('a disabled step stays a plain span outside the Tab order', () => {
    const fixture = create((host) => (host.profileDisabled = true));
    const disabled = stepHeaders(fixture)[1];
    expect(disabled.tagName).toBe('SPAN');
    expect(disabled.hasAttribute('tabindex')).toBe(false);
  });
});
