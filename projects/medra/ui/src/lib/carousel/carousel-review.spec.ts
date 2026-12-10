import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CarouselComponent } from './carousel.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [CarouselComponent],
  template: `
    <med-carousel [value]="items" [numVisible]="2">
      <ng-template #item let-item>
        <button type="button" class="item" (click)="clicks.push(item)">{{ item }}</button>
      </ng-template>
    </med-carousel>
  `,
})
class HostComponent {
  readonly items = ['a', 'b', 'c', 'd', 'e', 'f'];
  readonly clicks: string[] = [];
}

function render(): ComponentFixture<HostComponent> {
  const fixture = TestBed.createComponent(HostComponent);
  fixture.detectChanges();
  return fixture;
}

function el(fixture: ComponentFixture<unknown>): HTMLElement {
  return fixture.nativeElement as HTMLElement;
}

function button(fixture: ComponentFixture<unknown>, label: string): HTMLButtonElement | null {
  return el(fixture).querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`);
}

function currentIndicator(fixture: ComponentFixture<unknown>): number {
  return Array.from(el(fixture).querySelectorAll('[aria-label^="Go to page"]')).findIndex(
    (dot) => dot.getAttribute('aria-current') === 'true',
  );
}

describe('Carousel review fixes', () => {
  // @scenario CNT-014.S9
  it('CNT-014.S9: focus moves to previous when next disappears at the last page', async () => {
    const fixture = render();
    button(fixture, 'Next slide')!.click();
    fixture.detectChanges();
    const next = button(fixture, 'Next slide')!;
    next.focus();
    expect(document.activeElement).toBe(next);

    next.click();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(currentIndicator(fixture)).toBe(2);
    expect(button(fixture, 'Next slide')).toBeNull();
    expect(document.activeElement).toBe(button(fixture, 'Previous slide'));
  });

  // @scenario CNT-014.S10
  it('CNT-014.S10: a pointer move longer across the axis than along it is not a swipe', () => {
    const fixture = render();
    const item = el(fixture).querySelector<HTMLElement>('.item')!;
    item.dispatchEvent(
      new MouseEvent('pointerdown', { clientX: 200, clientY: 50, bubbles: true, button: 0 }),
    );
    item.dispatchEvent(
      new MouseEvent('pointerup', { clientX: 140, clientY: 140, bubbles: true, button: 0 }),
    );
    fixture.detectChanges();
    expect(currentIndicator(fixture)).toBe(0);

    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    item.dispatchEvent(click);
    expect(click.defaultPrevented).toBe(false);
    expect(fixture.componentInstance.clicks).toEqual(['a']);
  });
});
