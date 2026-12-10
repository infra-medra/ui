import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ImageCompareComponent } from './image-compare.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ImageCompareComponent],
  template: `<med-image-compare
    beforeSrc="/before.jpg"
    afterSrc="/after.jpg"
    [(position)]="position"
  />`,
})
class TouchHostComponent {
  position = 50;
}

function render(): ComponentFixture<TouchHostComponent> {
  const fixture = TestBed.createComponent(TouchHostComponent);
  fixture.detectChanges();
  return fixture;
}

function setup(): {
  fixture: ComponentFixture<TouchHostComponent>;
  root: HTMLElement;
  slider: HTMLElement;
} {
  const fixture = render();
  const root = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>(
    'med-image-compare',
  )!;
  jest.spyOn(root, 'getBoundingClientRect').mockReturnValue({
    left: 0,
    width: 200,
    right: 200,
    top: 0,
    bottom: 100,
    height: 100,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  });
  return { fixture, root, slider: root.querySelector<HTMLElement>('[role="slider"]')! };
}

function touch(type: string, clientX: number, clientY: number, pointerId: number): PointerEvent {
  return Object.assign(new Event(type, { bubbles: true, cancelable: true }), {
    clientX,
    clientY,
    pointerId,
    pointerType: 'touch',
  }) as PointerEvent;
}

describe('Image compare touch', () => {
  beforeEach(() => (document.activeElement as HTMLElement | null)?.blur());

  // @scenario CNT-021.S11
  it('CNT-021.S11: a touch waits for a horizontal move or a tap before it moves the divider', () => {
    // A vertical touch leaves the position and focus unchanged, ending with the browser's cancel.
    const vertical = setup();
    vertical.root.dispatchEvent(touch('pointerdown', 40, 20, 1));
    vertical.fixture.detectChanges();
    vertical.root.dispatchEvent(touch('pointermove', 42, 70, 1));
    vertical.fixture.detectChanges();
    vertical.root.dispatchEvent(touch('pointermove', 160, 80, 1));
    vertical.root.dispatchEvent(touch('pointercancel', 160, 80, 1));
    vertical.fixture.detectChanges();
    expect(vertical.fixture.componentInstance.position).toBe(50);
    expect(document.activeElement).not.toBe(vertical.slider);

    // A horizontal touch moves the position to where it is and focuses the handle.
    const horizontal = setup();
    horizontal.root.dispatchEvent(touch('pointerdown', 100, 50, 2));
    horizontal.fixture.detectChanges();
    expect(horizontal.fixture.componentInstance.position).toBe(50);
    horizontal.root.dispatchEvent(touch('pointermove', 150, 52, 2));
    horizontal.fixture.detectChanges();
    expect(horizontal.fixture.componentInstance.position).toBe(75);
    expect(document.activeElement).toBe(horizontal.slider);
    horizontal.root.dispatchEvent(touch('pointerup', 150, 52, 2));
    horizontal.slider.blur();

    // A touch that lifts without moving jumps the position to where it lifted.
    const tap = setup();
    tap.root.dispatchEvent(touch('pointerdown', 20, 50, 3));
    tap.fixture.detectChanges();
    expect(tap.fixture.componentInstance.position).toBe(50);
    tap.root.dispatchEvent(touch('pointerup', 22, 51, 3));
    tap.fixture.detectChanges();
    expect(tap.fixture.componentInstance.position).toBe(11);
    expect(document.activeElement).toBe(tap.slider);
  });
});
