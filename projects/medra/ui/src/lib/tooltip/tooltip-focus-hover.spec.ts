import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OverlayModule } from '@angular/cdk/overlay';
import { TooltipDirective } from './tooltip.directive';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [TooltipDirective],
  template: `<button type="button" medTooltip="Readable tip" [showDelay]="0" [autoHide]="false">Both</button>`,
})
class BothHostComponent {}

function tooltip(): HTMLElement | null {
  return document.querySelector('[role="tooltip"]');
}

function settle(fixture: ComponentFixture<unknown>): void {
  fixture.detectChanges();
  TestBed.tick();
}

describe('TooltipDirective opened by focus, then hovered', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [OverlayModule] });
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
    document.querySelectorAll('.cdk-overlay-container').forEach((el) => el.remove());
  });

  it('stays open when the pointer moves from the host onto the tooltip with autoHide false', () => {
    const fixture = TestBed.createComponent(BothHostComponent);
    settle(fixture);
    const host = fixture.nativeElement.querySelector('button') as HTMLButtonElement;

    host.dispatchEvent(new FocusEvent('focus'));
    jest.advanceTimersByTime(0);
    settle(fixture);
    expect(tooltip()).not.toBeNull();

    host.dispatchEvent(new MouseEvent('mouseenter'));
    jest.advanceTimersByTime(0);
    host.dispatchEvent(new MouseEvent('mouseleave'));
    jest.advanceTimersByTime(100);
    const pane = tooltip()!.closest('.cdk-overlay-pane') as HTMLElement;
    pane.dispatchEvent(new MouseEvent('mouseenter'));
    jest.advanceTimersByTime(1000);
    settle(fixture);

    expect(tooltip()).not.toBeNull();
  });
});
