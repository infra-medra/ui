import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CarouselComponent } from './carousel.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [CarouselComponent],
  template: `
    <med-carousel [value]="items" [numVisible]="2" [autoplayInterval]="1000">
      <ng-template #item let-item>
        <span class="item">{{ item }}</span>
      </ng-template>
    </med-carousel>
  `,
})
class AutoplayHostComponent {
  readonly items = ['a', 'b', 'c', 'd', 'e', 'f'];
}

function render(): ComponentFixture<AutoplayHostComponent> {
  const fixture = TestBed.createComponent(AutoplayHostComponent);
  fixture.detectChanges();
  return fixture;
}

function el(fixture: ComponentFixture<unknown>): HTMLElement {
  return fixture.nativeElement as HTMLElement;
}

function toggle(fixture: ComponentFixture<unknown>): HTMLButtonElement {
  return el(fixture).querySelector<HTMLButtonElement>(
    'button[aria-label="Pause"], button[aria-label="Play"]',
  )!;
}

function transformOf(fixture: ComponentFixture<unknown>): string {
  return el(fixture).querySelector<HTMLElement>('.transition-transform')!.style.transform;
}

function tick(fixture: ComponentFixture<unknown>, ms: number): void {
  jest.advanceTimersByTime(ms);
  fixture.detectChanges();
}

describe('Carousel autoplay and focus', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  // @scenario CNT-015.S9
  it('CNT-015.S9: focus inside the carousel pauses autoplay until the toggle resumes it', () => {
    const fixture = render();
    el(fixture).querySelector<HTMLButtonElement>('button[aria-label="Next slide"]')!.focus();
    fixture.detectChanges();
    expect(toggle(fixture).getAttribute('aria-label')).toBe('Play');
    tick(fixture, 5000);
    expect(transformOf(fixture)).toBe('translateX(-0%)');

    toggle(fixture).click();
    fixture.detectChanges();
    expect(toggle(fixture).getAttribute('aria-label')).toBe('Pause');
    tick(fixture, 1000);
    expect(transformOf(fixture)).toBe('translateX(-100%)');

    const other = render();
    toggle(other).focus();
    other.detectChanges();
    expect(toggle(other).getAttribute('aria-label')).toBe('Pause');
    tick(other, 1000);
    expect(transformOf(other)).toBe('translateX(-100%)');
  });
});
