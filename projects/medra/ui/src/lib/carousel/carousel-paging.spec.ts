import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { CarouselComponent } from './carousel.component';

const SIX = ['a', 'b', 'c', 'd', 'e', 'f'];
const SEVEN = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];

// Leaves numScroll, circular, showIndicators and orientation unbound, so their defaults apply.
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [CarouselComponent],
  template: `
    <med-carousel [value]="items()" [numVisible]="numVisible()">
      <ng-template #item let-item>
        <button type="button" class="item" (click)="clicks.push(item)">{{ item }}</button>
      </ng-template>
    </med-carousel>
  `,
})
class PlainHostComponent {
  readonly items = signal<readonly string[]>(SIX);
  readonly numVisible = signal(2);
  readonly clicks: string[] = [];
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [CarouselComponent],
  template: `
    <med-carousel [value]="items" [numVisible]="2" circular>
      <ng-template #item let-item>
        <span class="item">{{ item }}</span>
      </ng-template>
    </med-carousel>
  `,
})
class CircularHostComponent {
  readonly items = SIX;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [CarouselComponent],
  template: `
    <med-carousel [value]="items" [numVisible]="2" [(page)]="page">
      <ng-template #item let-item>
        <span class="item">{{ item }}</span>
      </ng-template>
    </med-carousel>
  `,
})
class ControlledHostComponent {
  readonly items = SIX;
  readonly page = signal(0);
}

type AnyFixture = ComponentFixture<unknown>;

function el(fixture: AnyFixture): HTMLElement {
  return fixture.nativeElement as HTMLElement;
}

function carousel(fixture: AnyFixture): CarouselComponent<string> {
  return fixture.debugElement.query(By.directive(CarouselComponent))
    .componentInstance as CarouselComponent<string>;
}

function emitted(fixture: AnyFixture): number[] {
  const pages: number[] = [];
  carousel(fixture).pageChange.subscribe((page: number) => pages.push(page));
  return pages;
}

function transformOf(fixture: AnyFixture): string {
  return el(fixture).querySelector<HTMLElement>('.transition-transform')!.style.transform;
}

function viewport(fixture: AnyFixture): HTMLElement {
  return el(fixture).querySelector<HTMLElement>('.overflow-hidden')!;
}

function button(fixture: AnyFixture, label: string): HTMLButtonElement | null {
  return el(fixture).querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`);
}

function click(fixture: AnyFixture, label: string): void {
  button(fixture, label)!.click();
  fixture.detectChanges();
}

function indicators(fixture: AnyFixture): HTMLButtonElement[] {
  return Array.from(el(fixture).querySelectorAll<HTMLButtonElement>('[aria-label^="Go to page"]'));
}

function currentIndicator(fixture: AnyFixture): number {
  return indicators(fixture).findIndex((dot) => dot.getAttribute('aria-current') === 'true');
}

function render<T>(type: new () => T, configure?: (host: T) => void): ComponentFixture<T> {
  const fixture = TestBed.createComponent(type);
  configure?.(fixture.componentInstance);
  fixture.detectChanges();
  return fixture;
}

function swipe(fixture: AnyFixture, fromX: number, toX: number): void {
  const target = el(fixture).querySelector<HTMLElement>('.item')!;
  target.dispatchEvent(
    new MouseEvent('pointerdown', { clientX: fromX, clientY: 50, bubbles: true, button: 0 }),
  );
  target.dispatchEvent(
    new MouseEvent('pointermove', { clientX: toX, clientY: 50, bubbles: true, button: 0 }),
  );
  target.dispatchEvent(
    new MouseEvent('pointerup', { clientX: toX, clientY: 50, bubbles: true, button: 0 }),
  );
  fixture.detectChanges();
}

function clickItem(fixture: AnyFixture): MouseEvent {
  const event = new MouseEvent('click', { bubbles: true, cancelable: true });
  el(fixture).querySelector<HTMLElement>('.item')!.dispatchEvent(event);
  fixture.detectChanges();
  return event;
}

function key(fixture: AnyFixture, name: string): void {
  const target = document.activeElement as HTMLElement;
  target.dispatchEvent(
    new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true }),
  );
  fixture.detectChanges();
}

describe('Carousel paging', () => {
  // @scenario CNT-014.S1
  it('CNT-014.S1: next moves the track by numScroll (default numVisible) and emits page 1', () => {
    const fixture = render(PlainHostComponent);
    const pages = emitted(fixture);
    click(fixture, 'Next slide');
    expect(transformOf(fixture)).toBe('translateX(-100%)');
    expect(pages).toEqual([1]);
  });

  // @scenario CNT-014.S2
  it('CNT-014.S2: previous on the first page changes nothing and emits nothing', () => {
    const fixture = render(PlainHostComponent);
    const pages = emitted(fixture);
    expect(button(fixture, 'Previous slide')).toBeNull();
    carousel(fixture)['prev']();
    fixture.detectChanges();
    expect(transformOf(fixture)).toBe('translateX(-0%)');
    expect(currentIndicator(fixture)).toBe(0);
    expect(pages).toEqual([]);
  });

  // @scenario CNT-014.S3
  it('CNT-014.S3: a circular carousel wraps from the last page to the first on next', () => {
    const fixture = render(CircularHostComponent);
    indicators(fixture)[2].click();
    fixture.detectChanges();
    expect(currentIndicator(fixture)).toBe(2);
    click(fixture, 'Next slide');
    expect(currentIndicator(fixture)).toBe(0);
    expect(transformOf(fixture)).toBe('translateX(-0%)');
  });

  // @scenario CNT-014.S4
  it('CNT-014.S4: no indicators render when every item fits in numVisible', () => {
    const fixture = render(PlainHostComponent, (h) => h.numVisible.set(6));
    expect(indicators(fixture).length).toBe(0);
  });

  // @scenario CNT-014.S5
  it('CNT-014.S5: the clamped last page becomes current and previous returns to the second page', () => {
    const fixture = render(PlainHostComponent, (h) => {
      h.items.set(SEVEN);
      h.numVisible.set(3);
    });
    const pages = emitted(fixture);
    expect(indicators(fixture).length).toBe(3);

    click(fixture, 'Next slide');
    click(fixture, 'Next slide');
    expect(currentIndicator(fixture)).toBe(2);
    // firstIndex 4 of 7 with 3 visible: items 5 to 7, so the last item is visible.
    expect(transformOf(fixture)).toBe(`translateX(-${(4 * 100) / 3}%)`);
    expect(button(fixture, 'Next slide')).toBeNull();
    expect(pages).toEqual([1, 2]);

    click(fixture, 'Previous slide');
    expect(currentIndicator(fixture)).toBe(1);
    expect(transformOf(fixture)).toBe('translateX(-100%)');
    expect(pages).toEqual([1, 2, 1]);
  });

  // @scenario CNT-014.S6
  it('CNT-014.S6: [(page)] shows the page the host sets and receives the page navigation reaches', () => {
    const fixture = render(ControlledHostComponent);
    const pages = emitted(fixture);

    fixture.componentInstance.page.set(2);
    fixture.detectChanges();
    expect(currentIndicator(fixture)).toBe(2);
    expect(transformOf(fixture)).toBe('translateX(-200%)');
    expect(pages).toEqual([]);

    click(fixture, 'Previous slide');
    expect(fixture.componentInstance.page()).toBe(1);
    expect(currentIndicator(fixture)).toBe(1);
    expect(pages).toEqual([1]);
  });

  // @scenario CNT-014.S7
  it('CNT-014.S7: an 80px swipe goes to the next page and swallows its click; a 20px one does nothing', () => {
    const fixture = render(PlainHostComponent);
    const pages = emitted(fixture);

    swipe(fixture, 200, 120);
    expect(currentIndicator(fixture)).toBe(1);
    expect(transformOf(fixture)).toBe('translateX(-100%)');
    expect(pages).toEqual([1]);
    const swallowed = clickItem(fixture);
    expect(swallowed.defaultPrevented).toBe(true);
    expect(fixture.componentInstance.clicks).toEqual([]);

    swipe(fixture, 200, 180);
    expect(currentIndicator(fixture)).toBe(1);
    expect(transformOf(fixture)).toBe('translateX(-100%)');
    expect(pages).toEqual([1]);
    const plain = clickItem(fixture);
    expect(plain.defaultPrevented).toBe(false);
    expect(fixture.componentInstance.clicks).toEqual(['a']);

    expect(viewport(fixture).style.touchAction).toBe('pan-y');
  });

  // @scenario CNT-014.S8
  it('CNT-014.S8: arrow, Home and End keys move focus between indicators without changing the page', () => {
    const fixture = render(PlainHostComponent);
    const pages = emitted(fixture);
    const dots = indicators(fixture);
    expect(dots.length).toBe(3);
    expect(dots.map((dot) => dot.getAttribute('tabindex'))).toEqual(['0', '-1', '-1']);

    dots[0].focus();
    key(fixture, 'ArrowRight');
    expect(document.activeElement).toBe(indicators(fixture)[1]);
    key(fixture, 'End');
    expect(document.activeElement).toBe(indicators(fixture)[2]);
    key(fixture, 'Home');
    expect(document.activeElement).toBe(indicators(fixture)[0]);
    key(fixture, 'ArrowLeft');
    expect(document.activeElement).toBe(indicators(fixture)[0]);

    expect(currentIndicator(fixture)).toBe(0);
    expect(pages).toEqual([]);
    expect(indicators(fixture).map((dot) => dot.getAttribute('tabindex'))).toEqual([
      '0',
      '-1',
      '-1',
    ]);
  });
});
