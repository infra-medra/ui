import { Component, PLATFORM_ID, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CarouselComponent, CarouselResponsiveOption } from './carousel.component';

const SIX = ['a', 'b', 'c', 'd', 'e', 'f'];

// Leaves autoplayInterval, slideLabel and pageStatusLabel unbound, so their defaults apply.
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [CarouselComponent],
  template: `
    <med-carousel [value]="items" [numVisible]="2">
      <ng-template #item let-item>
        <span class="item">{{ item }}</span>
      </ng-template>
    </med-carousel>
  `,
})
class PlainHostComponent {
  readonly items = SIX;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [CarouselComponent],
  template: `
    <med-carousel
      [value]="items"
      [numVisible]="2"
      [autoplayInterval]="1000"
      pageStatusLabel="Slide group {page} / {total}"
    >
      <ng-template #item let-item>
        <span class="item">{{ item }}</span>
      </ng-template>
    </med-carousel>
  `,
})
class AutoplayHostComponent {
  readonly items = SIX;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [CarouselComponent],
  template: `
    <med-carousel [value]="items" [numVisible]="4" [responsiveOptions]="options()">
      <ng-template #item let-item>
        <span class="item">{{ item }}</span>
      </ng-template>
    </med-carousel>
  `,
})
class ResponsiveHostComponent {
  readonly items = SIX;
  readonly options = signal<readonly CarouselResponsiveOption[]>([
    { breakpoint: '768px', numVisible: 1, numScroll: 1 },
  ]);
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [CarouselComponent],
  template: `
    <med-carousel [value]="items" [numVisible]="3">
      <ng-template #item let-item let-i="index">
        <span class="item">{{ item }}:{{ i }}</span>
      </ng-template>
    </med-carousel>
  `,
})
class IndexHostComponent {
  readonly items = ['x', 'y', 'z'];
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [CarouselComponent],
  template: `
    <med-carousel
      [value]="items"
      [numVisible]="2"
      [autoplayInterval]="1000"
      contentClass="rounded-xl"
      indicatorsClass="gap-3"
      indicatorClass="size-3"
    >
      <ng-template #item let-item>
        <span class="item">{{ item }}</span>
      </ng-template>
    </med-carousel>
  `,
})
class ClassesHostComponent {
  readonly items = SIX;
}

type AnyFixture = ComponentFixture<unknown>;

const RING = 'focus-visible:ring-(length:--focus-ring-width)';

function el(fixture: AnyFixture): HTMLElement {
  return fixture.nativeElement as HTMLElement;
}

function render<T>(type: new () => T): ComponentFixture<T> {
  const fixture = TestBed.createComponent(type);
  fixture.detectChanges();
  return fixture;
}

function transformOf(fixture: AnyFixture): string {
  return el(fixture).querySelector<HTMLElement>('.transition-transform')!.style.transform;
}

function button(fixture: AnyFixture, label: string): HTMLButtonElement | null {
  return el(fixture).querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`);
}

function toggle(fixture: AnyFixture): HTMLButtonElement | null {
  return el(fixture).querySelector<HTMLButtonElement>(
    'button[aria-label="Pause"], button[aria-label="Play"]',
  );
}

function indicators(fixture: AnyFixture): HTMLButtonElement[] {
  return Array.from(el(fixture).querySelectorAll<HTMLButtonElement>('[aria-label^="Go to page"]'));
}

function slides(fixture: AnyFixture): HTMLElement[] {
  return Array.from(el(fixture).querySelectorAll<HTMLElement>('[aria-roledescription="slide"]'));
}

function liveRegion(fixture: AnyFixture): HTMLElement {
  return el(fixture).querySelector<HTMLElement>('[aria-live]')!;
}

function hiddenSlides(fixture: AnyFixture): boolean[] {
  return slides(fixture).map((slide) => {
    const inert = slide.hasAttribute('inert');
    const ariaHidden = slide.getAttribute('aria-hidden') === 'true';
    expect(inert).toBe(ariaHidden);
    return inert;
  });
}

function setViewportWidth(width: number): void {
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: width });
}

describe('Carousel accessibility', () => {
  afterEach(() => jest.useRealTimers());

  // @scenario CNT-015.S1
  it('CNT-015.S1: the pause toggle stops autoplay until it is clicked again', () => {
    jest.useFakeTimers();
    const fixture = render(AutoplayHostComponent);
    toggle(fixture)!.click();
    fixture.detectChanges();
    expect(toggle(fixture)!.getAttribute('aria-label')).toBe('Play');

    jest.advanceTimersByTime(5000);
    fixture.detectChanges();
    expect(transformOf(fixture)).toBe('translateX(-0%)');

    toggle(fixture)!.click();
    fixture.detectChanges();
    jest.advanceTimersByTime(1000);
    fixture.detectChanges();
    expect(transformOf(fixture)).toBe('translateX(-100%)');
  });

  // @scenario CNT-015.S2
  it('CNT-015.S2: without autoplayInterval no play/pause button exists', () => {
    const fixture = render(PlainHostComponent);
    expect(toggle(fixture)).toBeNull();
  });

  // @scenario CNT-015.S3
  it('CNT-015.S3: a 768px tier of numVisible 1 shows one item on a 700px viewport', () => {
    const original = window.innerWidth;
    setViewportWidth(700);
    try {
      const fixture = render(ResponsiveHostComponent);
      fixture.detectChanges();
      const item = el(fixture).querySelector<HTMLElement>('.shrink-0')!;
      expect(item.style.flex).toBe('0 0 100%');
      expect(hiddenSlides(fixture)).toEqual([false, true, true, true, true, true]);
    } finally {
      setViewportWidth(original);
    }
  });

  // @scenario CNT-015.S4
  it('CNT-015.S4: an autoplaying carousel on the server starts no timer and shows the first page', () => {
    TestBed.overrideProvider(PLATFORM_ID, { useValue: 'server' });
    const spy = jest.spyOn(globalThis, 'setInterval');
    try {
      const fixture = render(AutoplayHostComponent);
      expect(spy).not.toHaveBeenCalled();
      expect(transformOf(fixture)).toBe('translateX(-0%)');
      expect(indicators(fixture)[0].getAttribute('aria-current')).toBe('true');
    } finally {
      spy.mockRestore();
    }
  });

  // @scenario CNT-015.S5
  it('CNT-015.S5: each item is a labelled slide group and only the visible ones are reachable', () => {
    const fixture = render(PlainHostComponent);
    const list = slides(fixture);
    expect(list.length).toBe(6);
    expect(list.every((slide) => slide.getAttribute('role') === 'group')).toBe(true);
    expect(list.map((slide) => slide.getAttribute('aria-label'))).toEqual([
      '1 of 6',
      '2 of 6',
      '3 of 6',
      '4 of 6',
      '5 of 6',
      '6 of 6',
    ]);
    expect(hiddenSlides(fixture)).toEqual([false, false, true, true, true, true]);

    button(fixture, 'Next slide')!.click();
    fixture.detectChanges();
    expect(hiddenSlides(fixture)).toEqual([true, true, false, false, true, true]);
  });

  // @scenario CNT-015.S6
  it('CNT-015.S6: the live region is polite without autoplay and off while autoplay runs', () => {
    const plain = render(PlainHostComponent);
    expect(liveRegion(plain).getAttribute('aria-live')).toBe('polite');
    expect(liveRegion(plain).textContent?.trim()).toBe('Page 1 of 3');

    jest.useFakeTimers();
    const auto = render(AutoplayHostComponent);
    expect(liveRegion(auto).getAttribute('aria-live')).toBe('off');
    expect(liveRegion(auto).textContent?.trim()).toBe('Slide group 1 / 3');

    toggle(auto)!.click();
    auto.detectChanges();
    expect(liveRegion(auto).getAttribute('aria-live')).toBe('polite');
    expect(liveRegion(auto).textContent?.trim()).toBe('Slide group 1 / 3');
  });

  // @scenario CNT-015.S7
  it('CNT-015.S7: the #item template receives the item and its index', () => {
    const fixture = render(IndexHostComponent);
    const texts = Array.from(el(fixture).querySelectorAll('.item')).map((item) =>
      item.textContent?.trim(),
    );
    expect(texts).toEqual(['x:0', 'y:1', 'z:2']);
  });

  // @scenario CNT-015.S8
  it('CNT-015.S8: region classes merge into their parts and every button carries the focus ring', () => {
    jest.useFakeTimers();
    const fixture = render(ClassesHostComponent);
    toggle(fixture)!.click();
    fixture.detectChanges();

    const viewport = el(fixture).querySelector<HTMLElement>('.overflow-hidden')!;
    expect(viewport.classList).toContain('rounded-xl');

    const list = el(fixture).querySelector<HTMLElement>('ul')!;
    expect(list.classList).toContain('gap-3');
    expect(list.classList).not.toContain('gap-1.5');

    for (const dot of indicators(fixture)) {
      expect(dot.classList).toContain('size-3');
      expect(dot.classList).not.toContain('size-2');
      expect(dot.classList).toContain(RING);
    }

    button(fixture, 'Next slide')!.click();
    fixture.detectChanges();
    expect(button(fixture, 'Next slide')!.classList).toContain(RING);
    expect(button(fixture, 'Previous slide')!.classList).toContain(RING);
    expect(toggle(fixture)!.classList).toContain(RING);
  });
});
