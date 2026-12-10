import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OverlayModule } from '@angular/cdk/overlay';
import { OverlayService } from '../overlay/overlay.service';
import { TooltipDirective } from './tooltip.directive';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [TooltipDirective],
  template: `
    <input
      aria-label="Email"
      [attr.aria-describedby]="error()"
      medTooltip="Work address"
      tooltipEvent="focus"
      [showDelay]="0"
      [autoHide]="false"
    />
    <span id="email-error">Enter a valid address</span>
  `,
})
class FieldHostComponent {
  readonly error = signal<string | null>(null);
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [TooltipDirective],
  template: `<button type="button" [medTooltip]="text()" [tooltipDisabled]="disabled()" [showDelay]="300">Delayed</button>`,
})
class DelayedHostComponent {
  readonly text = signal('Later');
  readonly disabled = signal(false);
}

function tooltip(): HTMLElement | null {
  return document.querySelector('[role="tooltip"]');
}

function settle(fixture: ComponentFixture<unknown>): void {
  fixture.detectChanges();
  TestBed.tick();
}

describe('TooltipDirective review fixes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [OverlayModule] });
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
    document.querySelectorAll('.cdk-overlay-container').forEach((el) => el.remove());
  });

  function field(fixture: ComponentFixture<FieldHostComponent>): HTMLInputElement {
    return fixture.nativeElement.querySelector('input') as HTMLInputElement;
  }

  function focusField(fixture: ComponentFixture<FieldHostComponent>): void {
    field(fixture).dispatchEvent(new FocusEvent('focus'));
    jest.advanceTimersByTime(0);
    settle(fixture);
  }

  it('keeps a description the host bound while the tooltip was open', () => {
    const fixture = TestBed.createComponent(FieldHostComponent);
    settle(fixture);
    focusField(fixture);
    expect(tooltip()).not.toBeNull();

    fixture.componentInstance.error.set('email-error');
    settle(fixture);

    field(fixture).dispatchEvent(new FocusEvent('blur'));
    jest.runAllTimers();
    settle(fixture);
    expect(tooltip()).toBeNull();
    expect(field(fixture).getAttribute('aria-describedby')).toBe('email-error');
  });

  it('never opens when it becomes disabled during showDelay', () => {
    const spy = jest.spyOn(TestBed.inject(OverlayService), 'openConnected');
    const fixture = TestBed.createComponent(DelayedHostComponent);
    settle(fixture);
    (fixture.nativeElement.querySelector('button') as HTMLElement).dispatchEvent(new MouseEvent('mouseenter'));
    jest.advanceTimersByTime(100);

    fixture.componentInstance.disabled.set(true);
    settle(fixture);
    jest.advanceTimersByTime(500);
    settle(fixture);

    expect(spy).not.toHaveBeenCalled();
    expect(tooltip()).toBeNull();
  });

  it('never opens when its content becomes empty during showDelay', () => {
    const spy = jest.spyOn(TestBed.inject(OverlayService), 'openConnected');
    const fixture = TestBed.createComponent(DelayedHostComponent);
    settle(fixture);
    (fixture.nativeElement.querySelector('button') as HTMLElement).dispatchEvent(new MouseEvent('mouseenter'));
    jest.advanceTimersByTime(100);

    fixture.componentInstance.text.set('');
    settle(fixture);
    jest.advanceTimersByTime(500);
    settle(fixture);

    expect(spy).not.toHaveBeenCalled();
  });

  it('keeps a focus-opened tooltip open when the pointer leaves the panel with autoHide false', () => {
    const fixture = TestBed.createComponent(FieldHostComponent);
    settle(fixture);
    focusField(fixture);
    const pane = tooltip()!.closest('.cdk-overlay-pane') as HTMLElement;

    pane.dispatchEvent(new MouseEvent('mouseenter'));
    pane.dispatchEvent(new MouseEvent('mouseleave'));
    jest.runAllTimers();
    settle(fixture);

    expect(tooltip()).not.toBeNull();
  });
});
