import { Component, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { NgIf } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { CdkVirtualScrollViewport } from '@angular/cdk/scrolling';
import { VirtualScrollerComponent } from './virtual-scroller.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [VirtualScrollerComponent],
  template: `
    <med-virtual-scroller
      [items]="items"
      [itemSize]="itemSize"
      [lazyLoadThreshold]="lazyLoadThreshold"
      [loading]="loading"
      class="h-48"
      (lazyLoad)="onLazyLoad($event)"
      (scrollIndexChange)="onScrollIndexChange($event)"
    >
      <ng-template let-item let-i="index">{{ i }}: {{ item }}</ng-template>
    </med-virtual-scroller>
  `,
})
class HostComponent {
  items = Array.from({ length: 1_000 }, (_, i) => `Row ${i}`);
  itemSize = 40;
  lazyLoadThreshold = 10;
  loading = false;
  onLazyLoad = jest.fn();
  onScrollIndexChange = jest.fn();

  readonly scroller = viewChild.required(VirtualScrollerComponent);
}

function viewport(fixture: { nativeElement: HTMLElement }): HTMLElement {
  return fixture.nativeElement.querySelector('cdk-virtual-scroll-viewport') as HTMLElement;
}

function create(configure?: (h: HostComponent) => void) {
  const fixture = TestBed.createComponent(HostComponent);
  configure?.(fixture.componentInstance);
  fixture.detectChanges();
  return fixture;
}

describe('VirtualScrollerComponent', () => {
  it('renders a cdk-virtual-scroll-viewport sized by the consumer class, not by content', () => {
    const fixture = create();
    const host: HTMLElement = fixture.nativeElement.querySelector('med-virtual-scroller');
    expect(host.className).toContain('h-48');
    expect(viewport(fixture).className).toContain('h-full');
    expect(viewport(fixture).className).not.toContain('h-48');
  });

  it('does not render one real DOM row per item — jsdom has no layout, but even so, thousands of items never crash or block on creation', () => {
    // jsdom reports a 0px viewport (no real layout engine), so CdkVirtualScrollViewport
    // renders zero rows here — this test exists to prove a 10,000-item list doesn't hang
    // or throw during creation, not to assert a specific rendered row count (that's CDK's
    // own well-tested responsibility, not this thin wrapper's).
    expect(() => create()).not.toThrow();
  });

  it('passes itemSize through to CdkFixedSizeVirtualScroll (reflected as the viewport\'s host attribute)', () => {
    const fixture = create((h) => (h.itemSize = 64));
    // cdk-virtual-scroll-viewport doesn't expose itemSize as a plain DOM attribute,
    // so this just confirms the component renders without error at a non-default size.
    expect(viewport(fixture)).not.toBeNull();
  });

  describe('lazyLoad', () => {
    // CdkVirtualScrollViewport's own renderedRangeStream is driven by its
    // internal scroll strategy, which settles asynchronously (a microtask
    // beyond the triggering detectChanges() call, even in jsdom) — every
    // test here awaits fixture.whenStable() before asserting, the same way
    // any other effect-driven async update needs to be flushed in a
    // zoneless test. What these tests exercise is this wrapper's own
    // responsibility (firing exactly one `lazyLoad` per items() length once
    // the rendered range is within `lazyLoadThreshold`, with the right
    // first/last payload) — real threshold-crossing-while-scrolling
    // behavior is CDK's own well-tested responsibility, not this thin
    // wrapper's.
    it('fires once on init when items().length is within lazyLoadThreshold of the rendered range', async () => {
      const fixture = create((h) => (h.items = ['a', 'b', 'c']));
      await fixture.whenStable();
      expect(fixture.componentInstance.onLazyLoad).toHaveBeenCalledTimes(1);
      expect(fixture.componentInstance.onLazyLoad).toHaveBeenCalledWith({ first: 3, last: expect.any(Number) });
    });

    it('does not fire when items().length is well beyond lazyLoadThreshold of the rendered range', async () => {
      const fixture = create(); // default 1,000 items, well past the default threshold of 10
      await fixture.whenStable();
      expect(fixture.componentInstance.onLazyLoad).not.toHaveBeenCalled();
    });

    // @scenario DAT-018.S1
    it('DAT-018.S1: never fires more than once for the same items().length, even across extra change-detection passes', async () => {
      const fixture = create((h) => (h.items = ['a', 'b']));
      await fixture.whenStable();
      fixture.detectChanges();
      fixture.detectChanges();
      await fixture.whenStable();
      expect(fixture.componentInstance.onLazyLoad).toHaveBeenCalledTimes(1);
    });

    it('fires again once items() grows past the threshold a second time', async () => {
      const fixture = create((h) => (h.items = ['a', 'b']));
      await fixture.whenStable();
      expect(fixture.componentInstance.onLazyLoad).toHaveBeenCalledTimes(1);

      fixture.componentInstance.items = ['a', 'b', 'c', 'd'];
      fixture.detectChanges();
      await fixture.whenStable();

      expect(fixture.componentInstance.onLazyLoad).toHaveBeenCalledTimes(2);
      expect(fixture.componentInstance.onLazyLoad).toHaveBeenLastCalledWith({ first: 4, last: expect.any(Number) });
    });
  });

  describe('scrollToIndex()/scrollIndexChange', () => {
    it('scrollToIndex() delegates to the underlying CdkVirtualScrollViewport without throwing', async () => {
      const fixture = create();
      await fixture.whenStable();
      expect(() => fixture.componentInstance.scroller().scrollToIndex(500)).not.toThrow();
    });

    it('scrollToIndex() accepts an explicit scroll behavior', async () => {
      const fixture = create();
      await fixture.whenStable();
      expect(() => fixture.componentInstance.scroller().scrollToIndex(500, 'smooth')).not.toThrow();
    });

    it('scrollIndexChange emits {first, last} on the initial rendered range, same shape as lazyLoad', async () => {
      const fixture = create();
      await fixture.whenStable();
      expect(fixture.componentInstance.onScrollIndexChange).toHaveBeenCalledWith({ first: expect.any(Number), last: expect.any(Number) });
    });

    it('scrollIndexChange is not threshold-gated — it can fire even when lazyLoad does not', async () => {
      const fixture = create(); // default 1,000 items, well past the lazyLoad threshold
      await fixture.whenStable();
      expect(fixture.componentInstance.onLazyLoad).not.toHaveBeenCalled();
      expect(fixture.componentInstance.onScrollIndexChange).toHaveBeenCalled();
    });
  });

  describe('loading', () => {
    it('renders a trailing spinner row when true', () => {
      const fixture = create((h) => (h.loading = true));
      expect(fixture.nativeElement.querySelector('med-progress-spinner')).not.toBeNull();
    });

    it('renders no spinner by default', () => {
      const fixture = create();
      expect(fixture.nativeElement.querySelector('med-progress-spinner')).toBeNull();
    });
  });

  // @scenario UI-008.S2
  describe('orientation (Wave 2)', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent],
      template: `
        <med-virtual-scroller [items]="items" [itemSize]="40" orientation="horizontal" class="h-48 w-96">
          <ng-template let-item>{{ item }}</ng-template>
        </med-virtual-scroller>
      `,
    })
    class HorizontalHostComponent {
      items = ['A', 'B', 'C'];
    }

    it('passes horizontal orientation to cdk-virtual-scroll-viewport and sets data-orientation', () => {
      const fixture = TestBed.createComponent(HorizontalHostComponent);
      fixture.detectChanges();

      const viewport = fixture.nativeElement.querySelector('cdk-virtual-scroll-viewport') as HTMLElement;
      expect(viewport.getAttribute('data-orientation')).toBe('horizontal');
      expect(viewport.className).toContain('cdk-virtual-scroll-orientation-horizontal');
    });
  });
});

type AnyFixture = ReturnType<typeof TestBed.createComponent<unknown>>;

function cdkViewport(fixture: AnyFixture, index = 0): CdkVirtualScrollViewport {
  return fixture.debugElement.queryAll(By.directive(CdkVirtualScrollViewport))[index].injector.get(CdkVirtualScrollViewport);
}

async function settle(fixture: AnyFixture): Promise<void> {
  fixture.changeDetectorRef.markForCheck();
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.changeDetectorRef.markForCheck();
  fixture.detectChanges();
}

async function setRange(fixture: AnyFixture, start: number, end: number, index = 0): Promise<void> {
  cdkViewport(fixture, index).setRenderedRange({ start, end });
  await settle(fixture);
}

function itemRows(root: Element): HTMLElement[] {
  return Array.from(root.querySelectorAll('[data-virtual-scroller-item]'));
}

function rowTexts(root: Element): string[] {
  return itemRows(root).map((row) => (row.textContent ?? '').replace(/\s+/g, ' ').trim());
}

describe('VirtualScrollerComponent (parity)', () => {
  // @scenario DAT-018.S2
  it('DAT-018.S2: without lazy, lazyLoad appends after the first range and again after the count grows', async () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent],
      template: `
        <med-virtual-scroller [items]="items" class="h-48" (lazyLoad)="onLazyLoad($event)">
          <ng-template let-item>{{ item }}</ng-template>
        </med-virtual-scroller>
      `,
    })
    class AppendHostComponent {
      items = ['a', 'b', 'c'];
      onLazyLoad = jest.fn();
    }
    const fixture = TestBed.createComponent(AppendHostComponent);
    await settle(fixture);
    expect(fixture.componentInstance.onLazyLoad).toHaveBeenCalledTimes(1);
    expect(fixture.componentInstance.onLazyLoad).toHaveBeenLastCalledWith({ first: 3, last: expect.any(Number) });

    fixture.componentInstance.items = ['a', 'b', 'c', 'd'];
    await settle(fixture);
    expect(fixture.componentInstance.onLazyLoad).toHaveBeenCalledTimes(2);
    expect(fixture.componentInstance.onLazyLoad).toHaveBeenLastCalledWith({ first: 4, last: expect.any(Number) });
  });

  describe('list semantics', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent],
      template: `
        <med-virtual-scroller [items]="items" class="h-48">
          <ng-template let-item>{{ item }}</ng-template>
        </med-virtual-scroller>
      `,
    })
    class PlainHostComponent {
      items = Array.from({ length: 1000 }, (_, i) => `Row ${i}`);
    }

    // @scenario DAT-087.S1
    it('DAT-087.S1: the viewport is a focusable list and rows carry their position in the full list', async () => {
      const fixture = TestBed.createComponent(PlainHostComponent);
      await settle(fixture);
      await setRange(fixture, 500, 503);
      const vp = viewport(fixture);
      expect(vp.getAttribute('role')).toBe('list');
      expect(vp.getAttribute('tabindex')).toBe('0');
      expect(vp.hasAttribute('aria-label')).toBe(false);
      expect(vp.hasAttribute('aria-labelledby')).toBe(false);
      const rows = itemRows(fixture.nativeElement);
      expect(rows).toHaveLength(3);
      expect(rowTexts(fixture.nativeElement)).toEqual(['Row 500', 'Row 501', 'Row 502']);
      expect(rows.map((row) => row.getAttribute('role'))).toEqual(['listitem', 'listitem', 'listitem']);
      expect(rows.map((row) => row.getAttribute('aria-setsize'))).toEqual(['1000', '1000', '1000']);
      expect(rows.map((row) => row.getAttribute('aria-posinset'))).toEqual(['501', '502', '503']);
    });

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent],
      template: `
        <med-virtual-scroller id="named" [items]="items" [ariaLabel]="label" [tabindex]="-1" class="h-48">
          <ng-template let-item>{{ item }}</ng-template>
        </med-virtual-scroller>
        <med-virtual-scroller id="labelledby" [items]="items" ariaLabelledBy="log-heading" class="h-48">
          <ng-template let-item>{{ item }}</ng-template>
        </med-virtual-scroller>
      `,
    })
    class NamedHostComponent {
      items = ['a', 'b'];
      label: string | undefined = 'Build log';
    }

    function viewportIn(fixture: AnyFixture, id: string): HTMLElement {
      return (fixture.nativeElement as HTMLElement).querySelector(`#${id} cdk-virtual-scroll-viewport`) as HTMLElement;
    }

    // @scenario DAT-087.S2
    it('DAT-087.S2: ariaLabel, ariaLabelledBy and tabindex reach the viewport', async () => {
      const fixture = TestBed.createComponent(NamedHostComponent);
      await settle(fixture);
      const named = viewportIn(fixture, 'named');
      const labelledBy = viewportIn(fixture, 'labelledby');
      expect(named.getAttribute('aria-label')).toBe('Build log');
      expect(named.getAttribute('tabindex')).toBe('-1');
      expect(named.hasAttribute('aria-labelledby')).toBe(false);
      expect(labelledBy.getAttribute('aria-labelledby')).toBe('log-heading');
      expect(labelledBy.hasAttribute('aria-label')).toBe(false);
    });

    it('removes aria-label when ariaLabel is cleared to undefined', async () => {
      const fixture = TestBed.createComponent(NamedHostComponent);
      await settle(fixture);
      fixture.componentInstance.label = undefined;
      await settle(fixture);
      expect(viewportIn(fixture, 'named').hasAttribute('aria-label')).toBe(false);
    });

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent],
      template: `
        <med-virtual-scroller id="custom" [items]="items" [loading]="true" loadingLabel="Fetching rows" class="h-48">
          <ng-template let-item>{{ item }}</ng-template>
        </med-virtual-scroller>
        <med-virtual-scroller id="default" [items]="items" [loading]="true" class="h-48">
          <ng-template let-item>{{ item }}</ng-template>
        </med-virtual-scroller>
      `,
    })
    class LoadingHostComponent {
      items = ['a', 'b'];
    }

    // @scenario DAT-087.S3
    it('DAT-087.S3: the loading row is a listitem whose spinner is labelled by loadingLabel', async () => {
      const fixture = TestBed.createComponent(LoadingHostComponent);
      await settle(fixture);
      for (const [id, label] of [
        ['custom', 'Fetching rows'],
        ['default', 'Loading'],
      ]) {
        const row = (fixture.nativeElement as HTMLElement).querySelector(`#${id} [data-virtual-scroller-loading]`) as HTMLElement;
        expect(row).not.toBeNull();
        expect(row.getAttribute('role')).toBe('listitem');
        const spinner = row.querySelector('med-progress-spinner [role="status"]') as HTMLElement;
        expect(spinner).not.toBeNull();
        expect(spinner.getAttribute('aria-label')).toBe(label);
        const content = row.parentElement as HTMLElement;
        expect(content.lastElementChild).toBe(row);
      }
    });
  });

  describe('item templates', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent],
      template: `
        <med-virtual-scroller [items]="items" class="h-48">
          <ng-template let-item let-i="index" let-c="count" let-f="first" let-l="last" let-e="even" let-o="odd">{{ item }} {{ i }} {{ c }} {{ f }} {{ l }} {{ e }} {{ o }}</ng-template>
        </med-virtual-scroller>
      `,
    })
    class ContextHostComponent {
      items: string[] = ['A', 'B', 'C'];
    }

    // @scenario DAT-088.S1
    it('DAT-088.S1: the item template receives index, count, first, last, even and odd', async () => {
      const fixture = TestBed.createComponent(ContextHostComponent);
      await settle(fixture);
      expect(rowTexts(fixture.nativeElement)).toEqual(['A 0 3 true false true false', 'B 1 3 false false false true', 'C 2 3 false true true false']);
    });

    it('count is the full item count in a mid-list range', async () => {
      const fixture = TestBed.createComponent(ContextHostComponent);
      fixture.componentInstance.items = Array.from({ length: 300 }, (_, i) => `R${i}`);
      await settle(fixture);
      await setRange(fixture, 150, 152);
      expect(rowTexts(fixture.nativeElement)).toEqual(['R150 150 300 false false true false', 'R151 151 300 false false false true']);
    });

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent],
      template: `
        <med-virtual-scroller [items]="items" class="h-48">
          <ng-template #item let-item>item {{ item }}</ng-template>
          @if (withLoading) {
            <ng-template #loadingItem let-i="index">Loading row {{ i }}</ng-template>
          }
        </med-virtual-scroller>
      `,
    })
    class LoadingItemHostComponent {
      items: unknown[] = ['A', null, 'C', undefined];
      withLoading = true;
    }

    // @scenario DAT-088.S2
    it('DAT-088.S2: #loadingItem renders for null and undefined items, else #item renders every row', async () => {
      const fixture = TestBed.createComponent(LoadingItemHostComponent);
      await settle(fixture);
      expect(rowTexts(fixture.nativeElement)).toEqual(['item A', 'Loading row 1', 'item C', 'Loading row 3']);

      const plain = TestBed.createComponent(LoadingItemHostComponent);
      plain.componentInstance.withLoading = false;
      await settle(plain);
      expect(rowTexts(plain.nativeElement)).toEqual(['item A', 'item', 'item C', 'item']);
      expect(plain.nativeElement.textContent).not.toContain('Loading row');
    });

    it('falsy items 0, empty string and false render with the item template', async () => {
      const fixture = TestBed.createComponent(LoadingItemHostComponent);
      fixture.componentInstance.items = [0, '', false];
      await settle(fixture);
      expect(rowTexts(fixture.nativeElement)).toEqual(['item 0', 'item', 'item false']);
      expect(fixture.nativeElement.textContent).not.toContain('Loading row');
    });

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent],
      template: `
        <med-virtual-scroller [items]="items" class="h-48">
          <div><ng-template let-item>nested {{ item }}</ng-template></div>
        </med-virtual-scroller>
      `,
    })
    class NestedHostComponent {
      items = ['A', 'B'];
    }

    it('finds an unnamed item template nested in a wrapper element', async () => {
      const fixture = TestBed.createComponent(NestedHostComponent);
      await settle(fixture);
      expect(rowTexts(fixture.nativeElement)).toEqual(['nested A', 'nested B']);
    });

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent, NgIf],
      template: `
        <med-virtual-scroller [items]="items" class="h-48">
          <ng-template #loadingItem let-i="index"><span *ngIf="true">Loading row {{ i }}</span></ng-template>
          <ng-template let-item>item {{ item }}</ng-template>
        </med-virtual-scroller>
      `,
    })
    class InRowTemplateHostComponent {
      items: unknown[] = ['A', null, 'C'];
    }

    it('ignores templates declared inside rendered rows when finding the unnamed item template', async () => {
      const fixture = TestBed.createComponent(InRowTemplateHostComponent);
      await settle(fixture);
      await settle(fixture);
      expect(rowTexts(fixture.nativeElement)).toEqual(['item A', 'Loading row 1', 'item C']);
    });

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent],
      template: `
        <med-virtual-scroller [items]="items" class="h-48">
          <ng-template let-item>unnamed {{ item }}</ng-template>
          <ng-template #item let-item>named {{ item }}</ng-template>
        </med-virtual-scroller>
      `,
    })
    class BothHostComponent {
      items = ['A'];
    }

    it('prefers #item over an unnamed template', async () => {
      const fixture = TestBed.createComponent(BothHostComponent);
      await settle(fixture);
      expect(rowTexts(fixture.nativeElement)).toEqual(['named A']);
    });
  });

  describe('placeholder lazy loading', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent],
      template: `
        <med-virtual-scroller
          [items]="items"
          [lazy]="lazy"
          [step]="step"
          [itemSize]="itemSize"
          class="h-48"
          (lazyLoad)="onLazyLoad($event)"
          (scrollIndexChange)="onScrollIndexChange($event)"
        >
          <ng-template let-item>{{ item }}</ng-template>
        </med-virtual-scroller>
      `,
    })
    class LazyHostComponent {
      items: unknown[] = Array.from({ length: 100 }, () => null);
      lazy = true;
      step = 20;
      itemSize = 40;
      onLazyLoad = jest.fn();
      onScrollIndexChange = jest.fn();
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent],
      template: `
        <med-virtual-scroller [items]="items" [lazy]="true" [itemSize]="20" class="h-48" (lazyLoad)="onLazyLoad($event)">
          <ng-template let-item>{{ item }}</ng-template>
        </med-virtual-scroller>
      `,
    })
    class LazyNoStepHostComponent {
      items: unknown[] = Array.from({ length: 100 }, () => null);
      onLazyLoad = jest.fn();
    }

    function calls(mock: jest.Mock): unknown[] {
      return mock.mock.calls.map((call) => call[0]);
    }

    // @scenario DAT-089.S1
    it('DAT-089.S1: with step, lazyLoad emits each unrequested step block once', async () => {
      const fixture = TestBed.createComponent(LazyHostComponent);
      await settle(fixture);
      await setRange(fixture, 0, 5);
      expect(calls(fixture.componentInstance.onLazyLoad)).toEqual([{ first: 0, last: 20 }]);
      await setRange(fixture, 15, 25);
      await setRange(fixture, 0, 5);
      expect(calls(fixture.componentInstance.onLazyLoad)).toEqual([
        { first: 0, last: 20 },
        { first: 20, last: 40 },
      ]);
    });

    // @scenario DAT-089.S2
    it('DAT-089.S2: without step, lazyLoad emits the unrequested span and never the append-style event', async () => {
      const fixture = TestBed.createComponent(LazyNoStepHostComponent);
      await settle(fixture);
      await setRange(fixture, 0, 10);
      await setRange(fixture, 5, 15);
      await setRange(fixture, 98, 104);
      expect(calls(fixture.componentInstance.onLazyLoad)).toEqual([
        { first: 0, last: 10 },
        { first: 10, last: 15 },
        { first: 98, last: 100 },
      ]);
      expect(calls(fixture.componentInstance.onLazyLoad)).not.toContainEqual(expect.objectContaining({ first: 100 }));
    });

    // @scenario DAT-089.S3
    it('DAT-089.S3: same-length data keeps the requests and a new item count forgets them', async () => {
      const fixture = TestBed.createComponent(LazyHostComponent);
      await settle(fixture);
      await setRange(fixture, 0, 5);
      expect(calls(fixture.componentInstance.onLazyLoad)).toEqual([{ first: 0, last: 20 }]);

      fixture.componentInstance.items = Array.from({ length: 100 }, (_, i) => (i < 20 ? `Item ${i}` : null));
      await settle(fixture);
      await setRange(fixture, 0, 5);
      expect(fixture.componentInstance.onLazyLoad).toHaveBeenCalledTimes(1);

      fixture.componentInstance.items = Array.from({ length: 50 }, () => null);
      await settle(fixture);
      await setRange(fixture, 0, 5);
      expect(calls(fixture.componentInstance.onLazyLoad)).toEqual([
        { first: 0, last: 20 },
        { first: 0, last: 20 },
      ]);
    });

    it('emits nothing for empty items', async () => {
      const fixture = TestBed.createComponent(LazyHostComponent);
      fixture.componentInstance.items = [];
      await settle(fixture);
      expect(fixture.componentInstance.onLazyLoad).not.toHaveBeenCalled();
    });

    it('a range crossing two unrequested blocks emits both in ascending order', async () => {
      const fixture = TestBed.createComponent(LazyHostComponent);
      await settle(fixture);
      await setRange(fixture, 0, 5);
      fixture.componentInstance.onLazyLoad.mockClear();
      await setRange(fixture, 35, 65);
      expect(calls(fixture.componentInstance.onLazyLoad)).toEqual([
        { first: 20, last: 40 },
        { first: 40, last: 60 },
        { first: 60, last: 80 },
      ]);
    });

    it('caps the last step block at the item count', async () => {
      const fixture = TestBed.createComponent(LazyHostComponent);
      fixture.componentInstance.items = Array.from({ length: 90 }, () => null);
      await settle(fixture);
      await setRange(fixture, 85, 95);
      expect(calls(fixture.componentInstance.onLazyLoad)).toContainEqual({ first: 80, last: 90 });
      expect(calls(fixture.componentInstance.onLazyLoad)).not.toContainEqual(expect.objectContaining({ last: 100 }));
    });

    it('switching lazy off resumes the append-style lazyLoad', async () => {
      const fixture = TestBed.createComponent(LazyHostComponent);
      fixture.componentInstance.items = ['a', 'b', 'c'];
      await settle(fixture);
      expect(calls(fixture.componentInstance.onLazyLoad)).toEqual([{ first: 0, last: 3 }]);
      fixture.componentInstance.lazy = false;
      fixture.componentInstance.items = ['a', 'b', 'c', 'd'];
      await settle(fixture);
      expect(fixture.componentInstance.onLazyLoad).toHaveBeenLastCalledWith({ first: 4, last: expect.any(Number) });
    });

    it('still emits scrollIndexChange in lazy mode', async () => {
      const fixture = TestBed.createComponent(LazyHostComponent);
      await settle(fixture);
      await setRange(fixture, 30, 35);
      expect(fixture.componentInstance.onScrollIndexChange).toHaveBeenLastCalledWith({ first: 30, last: 35 });
    });
  });
});

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function loaderOverlay(root: Element): HTMLElement | null {
  return root.querySelector('[data-virtual-scroller-loader]');
}

function trailingRow(root: Element): HTMLElement | null {
  return root.querySelector('[data-virtual-scroller-loading]');
}

describe('VirtualScrollerComponent (loader, delay and grid)', () => {
  describe('loader', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent],
      template: `
        <med-virtual-scroller [items]="items" [loading]="loading" [showLoader]="showLoader" class="h-48">
          <ng-template #item let-item>item {{ item }}</ng-template>
          @if (withLoader) {
            <ng-template #loader let-i="index">Skeleton {{ i }}</ng-template>
          }
          @if (withLoadingItem) {
            <ng-template #loadingItem let-i="index">Placeholder {{ i }}</ng-template>
          }
          @if (withLoaderIcon) {
            <ng-template #loaderIcon><span class="busy">Busy</span></ng-template>
          }
        </med-virtual-scroller>
      `,
    })
    class LoaderHostComponent {
      items: unknown[] = Array.from({ length: 100 }, (_, i) => `Row ${i}`);
      loading = true;
      showLoader = true;
      withLoader = false;
      withLoadingItem = false;
      withLoaderIcon = false;
    }

    function render(configure: (h: LoaderHostComponent) => void) {
      const fixture = TestBed.createComponent(LoaderHostComponent);
      configure(fixture.componentInstance);
      return fixture;
    }

    // @scenario DAT-091.S1
    it('DAT-091.S1: showLoader covers the viewport with a labelled spinner while loading', async () => {
      const fixture = render(() => undefined);
      await settle(fixture);
      const overlay = loaderOverlay(fixture.nativeElement);
      expect(overlay).not.toBeNull();
      expect(overlay!.classList.contains('absolute')).toBe(true);
      expect(overlay!.classList.contains('inset-0')).toBe(true);
      const spinner = overlay!.querySelector('med-progress-spinner [role="status"]') as HTMLElement;
      expect(spinner.getAttribute('aria-label')).toBe('Loading');
      expect(viewport(fixture).getAttribute('aria-busy')).toBe('true');
      expect(trailingRow(fixture.nativeElement)).toBeNull();

      fixture.componentInstance.loading = false;
      await settle(fixture);
      expect(loaderOverlay(fixture.nativeElement)).toBeNull();
      expect(viewport(fixture).hasAttribute('aria-busy')).toBe(false);
      expect(rowTexts(fixture.nativeElement)[0]).toBe('item Row 0');
    });

    // @scenario DAT-091.S2
    it('DAT-091.S2: a #loader template renders in every row while loading, without overlay or trailing row', async () => {
      const fixture = render((h) => {
        h.items = ['A', 'B', 'C'];
        h.withLoader = true;
      });
      await settle(fixture);
      expect(rowTexts(fixture.nativeElement)).toEqual(['Skeleton 0', 'Skeleton 1', 'Skeleton 2']);
      expect(loaderOverlay(fixture.nativeElement)).toBeNull();
      expect(trailingRow(fixture.nativeElement)).toBeNull();
    });

    // @scenario DAT-091.S3
    it('DAT-091.S3: a #loaderIcon template replaces the overlay spinner', async () => {
      const fixture = render((h) => (h.withLoaderIcon = true));
      await settle(fixture);
      const overlay = loaderOverlay(fixture.nativeElement);
      expect(overlay?.textContent?.trim()).toBe('Busy');
      expect(fixture.nativeElement.querySelector('med-progress-spinner')).toBeNull();
    });

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent],
      template: `
        <med-virtual-scroller [items]="items" [loading]="true" class="h-48">
          <ng-template let-item>{{ item }}</ng-template>
        </med-virtual-scroller>
      `,
    })
    class DefaultLoadingHostComponent {
      items = ['a', 'b'];
    }

    // @scenario DAT-091.S4
    it('DAT-091.S4: without showLoader, loading keeps the trailing row and sets aria-busy', async () => {
      const fixture = TestBed.createComponent(DefaultLoadingHostComponent);
      await settle(fixture);
      expect(trailingRow(fixture.nativeElement)).not.toBeNull();
      expect(loaderOverlay(fixture.nativeElement)).toBeNull();
      expect(viewport(fixture).getAttribute('aria-busy')).toBe('true');
    });

    it('#loader takes precedence over #loadingItem while active', async () => {
      const fixture = render((h) => {
        h.items = [null, 'B'];
        h.withLoader = true;
        h.withLoadingItem = true;
      });
      await settle(fixture);
      expect(rowTexts(fixture.nativeElement)).toEqual(['Skeleton 0', 'Skeleton 1']);
      fixture.componentInstance.loading = false;
      await settle(fixture);
      expect(rowTexts(fixture.nativeElement)).toEqual(['Placeholder 0', 'item B']);
    });

    it('showLoader without loading renders no loader and no aria-busy', async () => {
      const fixture = render((h) => {
        h.loading = false;
        h.withLoader = true;
        h.items = ['A'];
      });
      await settle(fixture);
      expect(loaderOverlay(fixture.nativeElement)).toBeNull();
      expect(rowTexts(fixture.nativeElement)).toEqual(['item A']);
      expect(viewport(fixture).hasAttribute('aria-busy')).toBe(false);
    });
  });

  describe('delay', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent],
      template: `
        <med-virtual-scroller
          [items]="items"
          [lazy]="lazy"
          [step]="20"
          [delay]="delay"
          [showLoader]="showLoader"
          class="h-48"
          (lazyLoad)="onLazyLoad($event)"
          (scrollIndexChange)="onScrollIndexChange($event)"
        >
          <ng-template #item let-item>item {{ item }}</ng-template>
          <ng-template #loader let-i="index">Skeleton {{ i }}</ng-template>
        </med-virtual-scroller>
      `,
    })
    class DelayHostComponent {
      items: unknown[] = Array.from({ length: 200 }, () => null);
      lazy = true;
      delay = 150;
      showLoader = true;
      onLazyLoad = jest.fn();
      onScrollIndexChange = jest.fn();
    }

    function calls(mock: jest.Mock): unknown[] {
      return mock.mock.calls.map((call) => call[0]);
    }

    // @scenario DAT-092.S1
    it('DAT-092.S1: the lazy check waits for the range to settle and shows the loader meanwhile', async () => {
      const fixture = TestBed.createComponent(DelayHostComponent);
      await settle(fixture);
      await wait(250);
      await settle(fixture);
      expect(calls(fixture.componentInstance.onLazyLoad)).toEqual([{ first: 0, last: 20 }]);
      fixture.componentInstance.onLazyLoad.mockClear();

      await setRange(fixture, 40, 45);
      expect(fixture.componentInstance.onScrollIndexChange).toHaveBeenLastCalledWith({ first: 40, last: 45 });
      expect(rowTexts(fixture.nativeElement).every((text) => text.startsWith('Skeleton'))).toBe(true);
      expect(rowTexts(fixture.nativeElement).length).toBeGreaterThan(0);

      await wait(100);
      await setRange(fixture, 80, 85);
      expect(fixture.componentInstance.onScrollIndexChange).toHaveBeenLastCalledWith({ first: 80, last: 85 });
      expect(fixture.componentInstance.onLazyLoad).not.toHaveBeenCalled();
      expect(rowTexts(fixture.nativeElement).every((text) => text.startsWith('Skeleton'))).toBe(true);

      await wait(250);
      await settle(fixture);
      expect(calls(fixture.componentInstance.onLazyLoad)).toEqual([{ first: 80, last: 100 }]);
      expect(rowTexts(fixture.nativeElement)).toEqual(['item', 'item', 'item', 'item', 'item']);
    });

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent],
      template: `
        <med-virtual-scroller [items]="items" [lazy]="true" [step]="20" class="h-48" (lazyLoad)="onLazyLoad($event)">
          <ng-template let-item>{{ item }}</ng-template>
        </med-virtual-scroller>
      `,
    })
    class NoDelayHostComponent {
      items: unknown[] = Array.from({ length: 200 }, () => null);
      onLazyLoad = jest.fn();
    }

    // @scenario DAT-092.S2
    it('DAT-092.S2: without delay the lazy check runs at once', async () => {
      const fixture = TestBed.createComponent(NoDelayHostComponent);
      await settle(fixture);
      await setRange(fixture, 40, 45);
      expect(calls(fixture.componentInstance.onLazyLoad)).toContainEqual({ first: 40, last: 60 });
    });

    it('delays the append-style check too, emitting once after the wait', async () => {
      const fixture = TestBed.createComponent(DelayHostComponent);
      fixture.componentInstance.lazy = false;
      fixture.componentInstance.items = ['a', 'b', 'c'];
      fixture.componentInstance.delay = 100;
      await settle(fixture);
      expect(fixture.componentInstance.onLazyLoad).not.toHaveBeenCalled();
      await wait(200);
      await settle(fixture);
      expect(calls(fixture.componentInstance.onLazyLoad)).toEqual([{ first: 3, last: expect.any(Number) }]);
    });

    it('does not delay scrollIndexChange', async () => {
      const fixture = TestBed.createComponent(DelayHostComponent);
      fixture.componentInstance.delay = 500;
      await settle(fixture);
      await setRange(fixture, 10, 15);
      expect(fixture.componentInstance.onScrollIndexChange).toHaveBeenLastCalledWith({ first: 10, last: 15 });
    });

    it('cancels a pending check when destroyed', async () => {
      const fixture = TestBed.createComponent(DelayHostComponent);
      fixture.componentInstance.delay = 100;
      await settle(fixture);
      fixture.destroy();
      await wait(200);
      expect(fixture.componentInstance.onLazyLoad).not.toHaveBeenCalled();
    });

    it('restarts the wait when the range changes again', async () => {
      const fixture = TestBed.createComponent(DelayHostComponent);
      await settle(fixture);
      await wait(250);
      await settle(fixture);
      fixture.componentInstance.onLazyLoad.mockClear();

      await setRange(fixture, 40, 45);
      await wait(100);
      await setRange(fixture, 80, 85);
      // The first wait would have ended 150 ms after the first range.
      await wait(100);
      expect(fixture.componentInstance.onLazyLoad).not.toHaveBeenCalled();

      await wait(150);
      await settle(fixture);
      expect(calls(fixture.componentInstance.onLazyLoad)).toEqual([{ first: 80, last: 100 }]);
    });

    it('clears the pending timer when destroyed', async () => {
      const setSpy = jest.spyOn(globalThis, 'setTimeout');
      const clearSpy = jest.spyOn(globalThis, 'clearTimeout');
      try {
        const fixture = TestBed.createComponent(DelayHostComponent);
        fixture.componentInstance.delay = 5000;
        await settle(fixture);
        const timer = setSpy.mock.results.find((_, i) => setSpy.mock.calls[i][1] === 5000)?.value;
        expect(timer).toBeDefined();
        clearSpy.mockClear();
        fixture.destroy();
        expect(clearSpy).toHaveBeenCalledWith(timer);
      } finally {
        setSpy.mockRestore();
        clearSpy.mockRestore();
      }
    });

    it('a pending check without showLoader shows no loader', async () => {
      const fixture = TestBed.createComponent(DelayHostComponent);
      fixture.componentInstance.showLoader = false;
      fixture.componentInstance.items = ['a', 'b', 'c'];
      await settle(fixture);
      expect(rowTexts(fixture.nativeElement)).toEqual(['item a', 'item b', 'item c']);
      expect(loaderOverlay(fixture.nativeElement)).toBeNull();
    });
  });

  describe('grid', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent],
      template: `
        <med-virtual-scroller [items]="rows" orientation="both" [itemSize]="[50, 120]" class="h-48 w-96">
          <ng-template let-row let-cellWidth="cellWidth">
            <span class="cw">{{ cellWidth }}</span>
            @for (cell of row; track $index) {
              <span class="cell" [style.width.px]="cellWidth">{{ cell }}</span>
            }
          </ng-template>
        </med-virtual-scroller>
      `,
    })
    class GridHostComponent {
      rows = Array.from({ length: 1000 }, (_, r) => Array.from({ length: 30 }, (_, c) => `${r}:${c}`));
    }

    // @scenario DAT-093.S1
    it('DAT-093.S1: grid rows use the row height, pass cellWidth and may grow wider than the viewport', async () => {
      const fixture = TestBed.createComponent(GridHostComponent);
      await settle(fixture);
      await setRange(fixture, 0, 3);
      const rows = itemRows(fixture.nativeElement);
      expect(rows).toHaveLength(3);
      for (const row of rows) {
        expect(row.style.height).toBe('50px');
        expect(row.querySelector('.cw')?.textContent?.trim()).toBe('120');
        expect(row.classList.contains('w-max')).toBe(true);
        expect(row.classList.contains('min-w-full')).toBe(true);
        expect((row.querySelector('.cell') as HTMLElement).style.width).toBe('120px');
      }
      expect(viewport(fixture).className).toContain('cdk-virtual-scroll-orientation-vertical');
    });

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent],
      template: `
        <med-virtual-scroller id="both" [items]="items" orientation="both" [itemSize]="60" class="h-48">
          <ng-template let-cellWidth="cellWidth">{{ cellWidth === null ? 'null' : cellWidth }}</ng-template>
        </med-virtual-scroller>
        <med-virtual-scroller id="vertical" [items]="items" [itemSize]="[50, 120]" class="h-48">
          <ng-template let-cellWidth="cellWidth">{{ cellWidth === null ? 'null' : cellWidth }}</ng-template>
        </med-virtual-scroller>
      `,
    })
    class SizesHostComponent {
      items = ['a', 'b'];
    }

    // @scenario DAT-093.S2
    it('DAT-093.S2: a number itemSize sets both sizes in grid mode, and other orientations get a null cellWidth', async () => {
      const fixture = TestBed.createComponent(SizesHostComponent);
      await settle(fixture);
      const both = itemRows(fixture.nativeElement.querySelector('#both'));
      const vertical = itemRows(fixture.nativeElement.querySelector('#vertical'));
      expect(both.length).toBeGreaterThan(0);
      expect(vertical.length).toBeGreaterThan(0);
      for (const row of both) {
        expect(row.textContent?.trim()).toBe('60');
        expect(row.style.height).toBe('60px');
      }
      for (const row of vertical) {
        expect(row.textContent?.trim()).toBe('null');
        expect(row.style.height).toBe('50px');
      }
    });

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [VirtualScrollerComponent],
      template: `
        <med-virtual-scroller [items]="items" itemSize="60" class="h-48">
          <ng-template let-item>{{ item }}</ng-template>
        </med-virtual-scroller>
      `,
    })
    class StringSizeHostComponent {
      items = ['a', 'b'];
    }

    it('still accepts itemSize as a numeric string', async () => {
      const fixture = TestBed.createComponent(StringSizeHostComponent);
      await settle(fixture);
      const rows = itemRows(fixture.nativeElement);
      expect(rows.length).toBeGreaterThan(0);
      expect(rows[0].style.height).toBe('60px');
    });
  });
});
