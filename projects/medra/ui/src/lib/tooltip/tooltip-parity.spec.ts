import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OverlayModule } from '@angular/cdk/overlay';
import { OverlayService } from '../overlay/overlay.service';
import { TooltipDirective, TooltipPosition } from './tooltip.directive';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [TooltipDirective],
  template: `
    <button
      type="button"
      aria-describedby="hint"
      [medTooltip]="text()"
      [tooltipDisabled]="disabled()"
      [tooltipPosition]="position"
      [showDelay]="0"
      [showOnEllipsis]="showOnEllipsis"
      [tooltipClass]="tooltipClass"
      [tooltipOffsetX]="offsetX"
      [tooltipOffsetY]="offsetY"
    >
      With hint
    </button>
    <span id="hint">Opens in a new tab</span>
  `,
})
class HintHostComponent {
  readonly text = signal('Helpful hint');
  readonly disabled = signal(false);
  position: TooltipPosition = 'top';
  showOnEllipsis = false;
  tooltipClass = '';
  offsetX = 0;
  offsetY = 0;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [TooltipDirective],
  template: `<button type="button" medTooltip="Hover tip" [showDelay]="0" [autoHide]="autoHide">Plain</button>`,
})
class AutoHideHostComponent {
  autoHide = false;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [TooltipDirective],
  template: `<button type="button" medTooltip="Hover tip" [showDelay]="0">Plain</button>`,
})
class DefaultHostComponent {}

function tooltip(): HTMLElement | null {
  return document.querySelector('[role="tooltip"]');
}

function pane(): HTMLElement {
  return tooltip()!.closest('.cdk-overlay-pane') as HTMLElement;
}

function button(fixture: ComponentFixture<unknown>): HTMLButtonElement {
  return (fixture.nativeElement as HTMLElement).querySelector('button') as HTMLButtonElement;
}

function settle(fixture: ComponentFixture<unknown>): void {
  fixture.detectChanges();
  TestBed.tick();
}

describe('TooltipDirective parity', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [OverlayModule] });
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
    document.querySelectorAll('.cdk-overlay-container').forEach((el) => el.remove());
  });

  function create<T>(type: new (...args: never[]) => T, overrides: Partial<T> = {}): ComponentFixture<T> {
    const fixture = TestBed.createComponent(type);
    Object.assign(fixture.componentInstance as object, overrides);
    settle(fixture);
    return fixture;
  }

  function hover(fixture: ComponentFixture<unknown>): void {
    button(fixture).dispatchEvent(new MouseEvent('mouseenter'));
    jest.advanceTimersByTime(0);
    settle(fixture);
  }

  // @scenario OVL-016.S1
  it('OVL-016.S1: appears on keyboard focus and disappears on blur', () => {
    const fixture = create(DefaultHostComponent);

    button(fixture).dispatchEvent(new FocusEvent('focus'));
    jest.runAllTimers();
    settle(fixture);
    expect(tooltip()?.textContent?.trim()).toBe('Hover tip');

    button(fixture).dispatchEvent(new FocusEvent('blur'));
    jest.runAllTimers();
    settle(fixture);
    expect(tooltip()).toBeNull();
  });

  // @scenario OVL-016.S2
  it('OVL-016.S2: does not appear on hover when tooltipDisabled is true', () => {
    const fixture = create(HintHostComponent, { disabled: signal(true) });

    hover(fixture);
    jest.runAllTimers();

    expect(tooltip()).toBeNull();
  });

  // @scenario OVL-016.S3
  it('OVL-016.S3: with autoHide false, stays open while the pointer is over it and hides after leaving it', () => {
    const fixture = create(AutoHideHostComponent);
    hover(fixture);
    expect(tooltip()).not.toBeNull();

    button(fixture).dispatchEvent(new MouseEvent('mouseleave'));
    jest.advanceTimersByTime(100);
    pane().dispatchEvent(new MouseEvent('mouseenter'));
    jest.advanceTimersByTime(1000);
    settle(fixture);
    expect(tooltip()).not.toBeNull();

    pane().dispatchEvent(new MouseEvent('mouseleave'));
    jest.advanceTimersByTime(149);
    settle(fixture);
    expect(tooltip()).not.toBeNull();
    jest.advanceTimersByTime(1);
    settle(fixture);
    expect(tooltip()).toBeNull();
  });

  // @scenario OVL-016.S4
  it('OVL-016.S4: with autoHide unset, hides after hideDelay even when the pointer enters the tooltip', () => {
    const fixture = create(DefaultHostComponent);
    hover(fixture);
    expect(tooltip()).not.toBeNull();

    button(fixture).dispatchEvent(new MouseEvent('mouseleave'));
    jest.advanceTimersByTime(100);
    pane().dispatchEvent(new MouseEvent('mouseenter'));
    jest.advanceTimersByTime(50);
    settle(fixture);

    expect(tooltip()).toBeNull();
  });

  // @scenario OVL-016.S5
  it('OVL-016.S5: closes an open tooltip when tooltipDisabled becomes true', () => {
    const fixture = create(HintHostComponent);
    hover(fixture);
    expect(tooltip()).not.toBeNull();

    fixture.componentInstance.disabled.set(true);
    settle(fixture);

    expect(tooltip()).toBeNull();
  });

  // @scenario OVL-017.S1
  it('OVL-017.S1: shows HTML markup as literal text', () => {
    const fixture = create(HintHostComponent, { text: signal('<em>Important</em>') });
    hover(fixture);

    expect(tooltip()!.querySelector('em')).toBeNull();
    expect(tooltip()!.textContent).toContain('<em>Important</em>');
  });

  // @scenario OVL-017.S2
  it('OVL-017.S2: with showOnEllipsis, does not appear for text that is not truncated', () => {
    const fixture = create(HintHostComponent, { showOnEllipsis: true });

    hover(fixture);
    jest.runAllTimers();

    expect(tooltip()).toBeNull();
  });

  // @scenario OVL-017.S3
  it('OVL-017.S3: keeps the host description while open and restores it on close', () => {
    const fixture = create(HintHostComponent);
    expect(button(fixture).getAttribute('aria-describedby')).toBe('hint');

    hover(fixture);
    expect(button(fixture).getAttribute('aria-describedby')).toBe(`hint ${tooltip()!.id}`);

    button(fixture).dispatchEvent(new MouseEvent('mouseleave'));
    jest.runAllTimers();
    settle(fixture);
    expect(tooltip()).toBeNull();
    expect(button(fixture).getAttribute('aria-describedby')).toBe('hint');
  });

  // @scenario OVL-017.S4
  it('OVL-017.S4: merges tooltipClass onto the panel and adds tooltipOffsetY to the position', () => {
    const spy = jest.spyOn(TestBed.inject(OverlayService), 'openConnected');
    const fixture = create(HintHostComponent, { tooltipClass: 'w-60', offsetY: 12, position: 'bottom' });
    hover(fixture);

    expect(tooltip()!.querySelector('.w-60')).not.toBeNull();
    const positions = spy.mock.calls[0][2]!.positions!;
    expect(positions[0].offsetY).toBe(20);
  });

  // @scenario OVL-017.S5
  it('OVL-017.S5: shows new content while open', () => {
    const fixture = create(HintHostComponent, { text: signal('Saving') });
    hover(fixture);
    expect(tooltip()!.textContent?.trim()).toBe('Saving');

    fixture.componentInstance.text.set('Saved');
    settle(fixture);

    expect(tooltip()!.textContent?.trim()).toBe('Saved');
  });

  it('leaves no aria-describedby behind when the host had none', () => {
    const fixture = create(DefaultHostComponent);
    hover(fixture);
    expect(button(fixture).getAttribute('aria-describedby')).toBe(tooltip()!.id);

    button(fixture).dispatchEvent(new MouseEvent('mouseleave'));
    jest.runAllTimers();
    settle(fixture);
    expect(button(fixture).hasAttribute('aria-describedby')).toBe(false);
  });

  it('closes an open tooltip when its content becomes empty', () => {
    const fixture = create(HintHostComponent);
    hover(fixture);

    fixture.componentInstance.text.set('');
    settle(fixture);

    expect(tooltip()).toBeNull();
  });

  it('keeps the tap lifecycle for a touch-opened tooltip with autoHide false', () => {
    const fixture = create(AutoHideHostComponent);
    const touch = new MouseEvent('pointerdown', { bubbles: true });
    Object.defineProperty(touch, 'pointerType', { value: 'touch' });
    button(fixture).dispatchEvent(touch);
    hover(fixture);
    expect(tooltip()).not.toBeNull();

    pane().dispatchEvent(new MouseEvent('mouseleave'));
    jest.runAllTimers();
    settle(fixture);
    expect(tooltip()).not.toBeNull();

    button(fixture).dispatchEvent(new MouseEvent('click'));
    settle(fixture);
    expect(tooltip()).toBeNull();
  });

  it('adds tooltipOffsetX to the fallback position too', () => {
    const spy = jest.spyOn(TestBed.inject(OverlayService), 'openConnected');
    const fixture = create(HintHostComponent, { offsetX: 5, position: 'right' });
    hover(fixture);

    const positions = spy.mock.calls[0][2]!.positions!;
    expect(positions[0].offsetX).toBe(13);
    expect(positions[1].offsetX).toBe(-3);
  });
});
