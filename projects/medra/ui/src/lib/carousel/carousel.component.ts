import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  PLATFORM_ID,
  TemplateRef,
  afterNextRender,
  afterRenderEffect,
  booleanAttribute,
  computed,
  contentChild,
  effect,
  inject,
  input,
  numberAttribute,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { DOCUMENT, NgTemplateOutlet, isPlatformBrowser } from '@angular/common';
import { IconComponent } from '../icon/icon.component';
import { mergeClasses } from '../utils/merge-classes';

/** One breakpoint tier for `responsiveOptions`; `breakpoint` is a pixel length such as `'768px'`, compared with `window.innerWidth`. */
export interface CarouselResponsiveOption {
  readonly breakpoint: string;
  readonly numVisible: number;
  readonly numScroll: number;
}

export type CarouselOrientation = 'horizontal' | 'vertical';

/** Context of Carousel's `#item` template. */
export interface CarouselItemTemplateContext<T> {
  /** The item, read with `let-item`. */
  $implicit: T;
  /** The item's position in `value`, read with `let-i="index"`. */
  index: number;
}

/** Minimum pointer travel along the carousel's axis, in pixels, that counts as a swipe. */
const SWIPE_THRESHOLD_PX = 50;

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-brand-500 dark:focus-visible:ring-brand-400';

const NAV_BUTTON = `flex size-9 items-center justify-center rounded-full border border-surface-200 bg-surface-0 text-surface-700 shadow-xs transition-colors hover:bg-surface-100 hover:text-surface-900 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-200 dark:hover:bg-surface-800 dark:hover:text-surface-50 ${FOCUS_RING}`;

function parseBreakpointPx(breakpoint: string): number {
  return parseInt(breakpoint, 10);
}

function fill(template: string, values: Record<string, number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

/**
 * Carousel primitive (Tier 3): pages through `value`, showing `numVisible` items at a time, with
 * each item rendered by a projected `<ng-template #item let-item let-i="index">`. Optional
 * `#header` and `#footer` templates render above and below the track, and `#previousicon` and
 * `#nexticon` replace the navigation chevrons.
 *
 * **Paging**: the next and previous buttons, the indicators, swipes and autoplay move by whole
 * pages of `numScroll` items (default `numVisible`). The last page is clamped so it is always full,
 * and it is current whenever the last item is visible. At the edges the buttons are hidden, unless
 * `circular`, which wraps; when navigation hides the focused button, focus moves to the other
 * one. The page is kept when `value` or a responsive tier changes, shown clamped to the pages that
 * then exist.
 * `page` sets the page to show, and `pageChange` emits the new page only when navigation changes
 * it, so `[(page)]` keeps a host value in sync. Writing `page` emits nothing; with a one-way
 * `[page]`, writing the same value again does not move the carousel back, as with any Angular input.
 *
 * **Swipe**: a pointer swipe of at least 50 pixels along the carousel's axis, and longer along it
 * than across it, goes to the next page (toward the start) or the previous one (toward the end),
 * with touch or mouse; the click that ends a swipe is swallowed, so a swipe over a link or button
 * does not activate it. Scrolling across the axis stays with the browser.
 *
 * **Accessibility**: the carousel is a region with `aria-roledescription="carousel"`, named by
 * `ariaLabel`. Each item is a group with `aria-roledescription="slide"`, named by `slideLabel`
 * (`{index}` and `{total}` are replaced). Items outside the visible window are `inert` and
 * `aria-hidden`, so neither Tab nor a screen reader reaches them. Only the current page's indicator
 * is in the tab order; ArrowLeft, ArrowRight, Home and End move focus between indicators and Enter
 * or Space shows that page. A live region announces `pageStatusLabel` (`{page}` and `{total}` are
 * replaced): `polite` normally and `off` while autoplay runs, so automatic changes are not read
 * out. All labels default to English, see roadmap/decisoes-produto.md, Phase 2, "i18n support".
 *
 * **Autoplay**: `autoplayInterval` advances every given number of milliseconds and wraps to the
 * first page at the end. A pause/play toggle is always shown with it, so any user can stop it
 * (WCAG 2.2.2). Focus moving into the carousel, anywhere but the toggle, pauses it until the toggle
 * is pressed, so a focused control never slides out of view. On the server the first page renders and no timer starts.
 *
 * **Layout**: `orientation="vertical"` slides along the y axis inside a viewport of
 * `verticalViewPortHeight`, since a vertical track has no natural height to page within.
 * `responsiveOptions` uses `numVisible` and `numScroll` of the narrowest tier whose breakpoint fits
 * the viewport width and updates on resize; on the server and before the first client render the
 * plain inputs apply. `contentClass`, `indicatorsClass` and `indicatorClass` are merged into the
 * viewport, the indicator list and each indicator.
 */
@Component({
  selector: 'med-carousel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  imports: [NgTemplateOutlet, IconComponent],
  template: `
    <div
      class="relative"
      role="region"
      (focusin)="onFocusIn($event)"
      [attr.aria-roledescription]="'carousel'"
      [attr.aria-label]="ariaLabel()"
    >
      @if (headerTemplate(); as header) {
        <div class="mb-3">
          <ng-container [ngTemplateOutlet]="header" />
        </div>
      }

      <div [class]="isVertical() ? 'flex flex-col items-center gap-2' : 'flex items-center gap-2'">
        @if (showNavigators()) {
          <div [class]="isVertical() ? 'flex h-9 flex-none items-center justify-center' : 'flex w-9 flex-none items-center justify-center'">
            @if (canPrev()) {
              <button
                #prevButton
                type="button"
                [attr.aria-label]="previousLabel()"
                [class]="prevButtonClass()"
                (click)="prev()"
              >
                @if (previousIconTemplate(); as tpl) {
                  <ng-container [ngTemplateOutlet]="tpl" />
                } @else {
                  <med-icon
                    [name]="isVertical() ? 'fa-solid fa-chevron-up' : 'fa-solid fa-chevron-left'"
                    variant="mini"
                    class="size-4"
                  />
                }
              </button>
            }
          </div>
        }

        <div
          #viewport
          [class]="contentClasses()"
          [style.height]="isVertical() ? verticalViewPortHeight() : null"
          (pointerdown)="onPointerDown($event)"
          (pointerup)="onPointerUp($event)"
          (pointercancel)="onPointerCancel()"
        >
          <div [class]="trackClass()" [style.transform]="trackTransform()">
            @for (item of value(); track $index) {
              <div
                class="shrink-0"
                role="group"
                [attr.aria-roledescription]="'slide'"
                [attr.aria-label]="slideAriaLabel($index)"
                [attr.aria-hidden]="isSlideVisible($index) ? null : 'true'"
                [attr.inert]="isSlideVisible($index) ? null : ''"
                [style.flex]="itemFlexBasis()"
              >
                <ng-container
                  [ngTemplateOutlet]="itemTemplate()"
                  [ngTemplateOutletContext]="{ $implicit: item, index: $index }"
                />
              </div>
            }
          </div>
        </div>

        @if (showNavigators()) {
          <div [class]="isVertical() ? 'flex h-9 flex-none items-center justify-center' : 'flex w-9 flex-none items-center justify-center'">
            @if (canNext()) {
              <button
                #nextButton
                type="button"
                [attr.aria-label]="nextLabel()"
                [class]="nextButtonClass()"
                (click)="next()"
              >
                @if (nextIconTemplate(); as tpl) {
                  <ng-container [ngTemplateOutlet]="tpl" />
                } @else {
                  <med-icon
                    [name]="isVertical() ? 'fa-solid fa-chevron-down' : 'fa-solid fa-chevron-right'"
                    variant="mini"
                    class="size-4"
                  />
                }
              </button>
            }
          </div>
        }
      </div>

      <div class="mt-3 flex items-center justify-center gap-3">
        @if (showIndicators() && pageCount() > 1) {
          <ul #indicatorList [class]="indicatorsClasses()">
            @for (page of pageIndexes(); track page) {
              <li class="flex">
                <button
                  type="button"
                  [attr.aria-label]="goToLabel() + ' ' + (page + 1)"
                  [attr.aria-current]="page === currentPage() ? 'true' : null"
                  [attr.tabindex]="page === currentPage() ? 0 : -1"
                  [class]="indicatorClasses(page === currentPage())"
                  (click)="goToPage(page)"
                  (keydown)="onIndicatorKeydown($event, page)"
                ></button>
              </li>
            }
          </ul>
        }
        @if (autoplayInterval() !== null) {
          <button
            #toggleButton
            type="button"
            [attr.aria-label]="paused() ? playLabel() : pauseLabel()"
            [class]="toggleClass"
            (click)="toggleAutoplay()"
          >
            <med-icon [name]="paused() ? 'fa-solid fa-play' : 'fa-solid fa-pause'" variant="mini" class="size-4" />
          </button>
        }
      </div>

      @if (footerTemplate(); as footer) {
        <div class="mt-3">
          <ng-container [ngTemplateOutlet]="footer" />
        </div>
      }

      <span class="sr-only" [attr.aria-live]="autoplaying() ? 'off' : 'polite'">{{
        liveAnnouncement()
      }}</span>
    </div>
  `,
})
export class CarouselComponent<T> {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  /** Items to page through, each rendered by the `#item` template. */
  readonly value = input<readonly T[]>([]);
  /** Number of items visible at a time. */
  readonly numVisible = input(1, { transform: numberAttribute });
  /** Number of items a page moves by; `null` (default) uses `numVisible`. */
  readonly numScroll = input<number | null>(null);
  /** Shows one indicator per page; hidden anyway when there is a single page. */
  readonly showIndicators = input(true, { transform: booleanAttribute });
  /** Shows the previous and next buttons. */
  readonly showNavigators = input(true, { transform: booleanAttribute });
  /** Wraps from the last page to the first on next, and from the first to the last on previous. */
  readonly circular = input(false, { transform: booleanAttribute });
  /** Axis the track slides along. */
  readonly orientation = input<CarouselOrientation>('horizontal');
  /** Height of the viewport in `orientation="vertical"`; ignored otherwise. */
  readonly verticalViewPortHeight = input('300px');
  /** Milliseconds between automatic page changes; `null` (default) disables autoplay and its toggle. */
  readonly autoplayInterval = input<number | null>(null);
  /** Per-breakpoint `numVisible` and `numScroll`; the narrowest tier that fits the viewport wins, in any order. */
  readonly responsiveOptions = input<readonly CarouselResponsiveOption[] | null>(null);
  /** Page to show, clamped to the existing pages; two-way bindable with `[(page)]`. Writing it does not emit `pageChange`. */
  readonly page = input(0, { transform: numberAttribute });

  /** Accessible name of the carousel region. */
  readonly ariaLabel = input('Carousel');
  /** Accessible name of each slide; `{index}` (1-based) and `{total}` are replaced. */
  readonly slideLabel = input('{index} of {total}');
  /** Text of the live region; `{page}` (1-based) and `{total}` are replaced. */
  readonly pageStatusLabel = input('Page {page} of {total}');
  /** Accessible name of the previous button. */
  readonly previousLabel = input('Previous slide');
  /** Accessible name of the next button. */
  readonly nextLabel = input('Next slide');
  /** Prefix of each indicator's accessible name, followed by its 1-based page. */
  readonly goToLabel = input('Go to page');
  /** Accessible name of the autoplay toggle while paused. */
  readonly playLabel = input('Play');
  /** Accessible name of the autoplay toggle while playing. */
  readonly pauseLabel = input('Pause');

  /** Classes merged into the viewport that clips the track. */
  readonly contentClass = input('');
  /** Classes merged into the indicator list. */
  readonly indicatorsClass = input('');
  /** Classes merged into each indicator. */
  readonly indicatorClass = input('');

  /** Emits the new page index when navigation, an indicator, a swipe or autoplay changes the page. */
  readonly pageChange = output<number>();

  protected readonly itemTemplate =
    contentChild.required<TemplateRef<CarouselItemTemplateContext<T>>>('item');
  protected readonly headerTemplate = contentChild('header', { read: TemplateRef });
  protected readonly footerTemplate = contentChild('footer', { read: TemplateRef });
  protected readonly previousIconTemplate = contentChild('previousicon', { read: TemplateRef });
  protected readonly nextIconTemplate = contentChild('nexticon', { read: TemplateRef });

  protected readonly isVertical = computed(() => this.orientation() === 'vertical');

  /** The page asked for by navigation or `page`; shown clamped to the existing pages. */
  private readonly pageIndex = signal(0);
  protected readonly paused = signal(false);
  /** `null` until the first client render (and on the server), so the plain inputs apply until then. */
  private readonly viewportWidth = signal<number | null>(null);

  private readonly activeResponsiveOption = computed<CarouselResponsiveOption | null>(() => {
    const options = this.responsiveOptions();
    const width = this.viewportWidth();
    if (!options || options.length === 0 || width === null) {
      return null;
    }
    const fitting = options.filter((option) => width <= parseBreakpointPx(option.breakpoint));
    if (fitting.length === 0) {
      return null;
    }
    return fitting.reduce((narrowest, option) =>
      parseBreakpointPx(option.breakpoint) < parseBreakpointPx(narrowest.breakpoint)
        ? option
        : narrowest,
    );
  });

  protected readonly effectiveNumVisible = computed(
    () => this.activeResponsiveOption()?.numVisible ?? this.numVisible(),
  );
  private readonly effectiveNumScroll = computed(
    () =>
      this.activeResponsiveOption()?.numScroll ?? this.numScroll() ?? this.effectiveNumVisible(),
  );
  protected readonly maxFirstIndex = computed(() =>
    Math.max(0, this.value().length - this.effectiveNumVisible()),
  );
  protected readonly pageCount = computed(() =>
    Math.max(1, Math.ceil(this.maxFirstIndex() / this.effectiveNumScroll()) + 1),
  );
  protected readonly currentPage = computed(() =>
    Math.min(Math.max(0, this.pageIndex()), this.pageCount() - 1),
  );
  /** First visible index; the clamped last page is always full, so it can overlap the page before. */
  private readonly shownFirstIndex = computed(() => this.indexForPage(this.currentPage()));
  protected readonly pageIndexes = computed(() =>
    Array.from({ length: this.pageCount() }, (_, i) => i),
  );

  protected readonly canPrev = computed(() =>
    this.circular() ? this.pageCount() > 1 : this.currentPage() > 0,
  );
  protected readonly canNext = computed(() =>
    this.circular() ? this.pageCount() > 1 : this.currentPage() < this.pageCount() - 1,
  );

  protected readonly autoplaying = computed(
    () => this.autoplayInterval() !== null && !this.paused(),
  );

  protected readonly itemFlexBasis = computed(() => `0 0 ${100 / this.effectiveNumVisible()}%`);
  protected readonly contentClasses = computed(() =>
    mergeClasses(
      this.isVertical() ? 'w-full overflow-hidden' : 'min-w-0 flex-1 overflow-hidden',
      this.contentClass(),
    ),
  );
  protected readonly trackClass = computed(() =>
    mergeClasses(
      'flex transition-transform duration-(--transition-duration-slow) ease-out motion-reduce:transition-none',
      this.isVertical() && 'h-full flex-col',
    ),
  );
  protected readonly trackTransform = computed(() => {
    const offset = (this.shownFirstIndex() * 100) / this.effectiveNumVisible();
    return this.isVertical() ? `translateY(-${offset}%)` : `translateX(-${offset}%)`;
  });
  protected readonly prevButtonClass = computed(() => NAV_BUTTON);
  protected readonly nextButtonClass = computed(() => NAV_BUTTON);
  protected readonly indicatorsClasses = computed(() =>
    mergeClasses('flex items-center gap-1.5', this.indicatorsClass()),
  );
  protected readonly toggleClass = mergeClasses(
    'rounded-sm p-1 text-surface-700 hover:bg-surface-100 dark:text-surface-200 dark:hover:bg-surface-800',
    FOCUS_RING,
  );
  protected readonly liveAnnouncement = computed(() =>
    fill(this.pageStatusLabel(), { page: this.currentPage() + 1, total: this.pageCount() }),
  );

  private readonly injector = inject(Injector);
  private readonly prevButtonRef = viewChild<ElementRef<HTMLButtonElement>>('prevButton');
  private readonly nextButtonRef = viewChild<ElementRef<HTMLButtonElement>>('nextButton');
  private readonly toggleButtonRef = viewChild<ElementRef<HTMLButtonElement>>('toggleButton');
  private readonly viewportRef = viewChild.required<ElementRef<HTMLElement>>('viewport');
  private readonly indicatorListRef = viewChild<ElementRef<HTMLElement>>('indicatorList');
  private swipeStart: { x: number; y: number } | null = null;
  private suppressClick = false;

  constructor() {
    // Autoplay is a browser-only side effect: on the server the first page renders and no timer starts.
    effect((onCleanup) => {
      const interval = this.autoplayInterval();
      if (interval === null || this.paused() || !isPlatformBrowser(this.platformId)) {
        return;
      }
      const id = setInterval(() => this.advanceAutoplay(), interval);
      onCleanup(() => clearInterval(id));
    });

    // Leaves scrolling across the carousel's axis to the browser and keeps swipes along it for paging.
    // Written on the element after render, so the server markup carries no inline style.
    afterRenderEffect(() => {
      this.viewportRef().nativeElement.style.touchAction = this.isVertical() ? 'pan-x' : 'pan-y';
    });

    // Shows the page the host writes to `page`, clamped to the existing pages, without emitting.
    effect(() => {
      const requested = this.page();
      untracked(() => this.pageIndex.set(requested));
    });

    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      // Swallows the click that ends a swipe, in the capture phase so item handlers never see it.
      const viewport = this.viewportRef().nativeElement;
      const onClick = (event: MouseEvent) => {
        if (this.suppressClick) {
          this.suppressClick = false;
          event.preventDefault();
          event.stopPropagation();
        }
      };
      viewport.addEventListener('click', onClick, { capture: true });
      destroyRef.onDestroy(() => viewport.removeEventListener('click', onClick, { capture: true }));

      const view = this.document.defaultView;
      if (!view) {
        return;
      }
      this.viewportWidth.set(view.innerWidth);
      const onResize = () => this.viewportWidth.set(view.innerWidth);
      view.addEventListener('resize', onResize, { passive: true });
      destroyRef.onDestroy(() => view.removeEventListener('resize', onResize));
    });
  }

  protected slideAriaLabel(index: number): string {
    return fill(this.slideLabel(), { index: index + 1, total: this.value().length });
  }

  protected isSlideVisible(index: number): boolean {
    const first = this.shownFirstIndex();
    return index >= first && index < first + this.effectiveNumVisible();
  }

  protected indicatorClasses(active: boolean): string {
    return mergeClasses(
      'block size-2 rounded-full transition-colors',
      active ? 'bg-brand-500 dark:bg-brand-400' : 'bg-surface-300 dark:bg-surface-600',
      FOCUS_RING,
      this.indicatorClass(),
    );
  }

  protected prev(): void {
    const current = this.currentPage();
    if (current > 0) {
      this.showPage(current - 1);
    } else if (this.circular()) {
      this.showPage(this.pageCount() - 1);
    }
  }

  protected next(): void {
    const current = this.currentPage();
    if (current < this.pageCount() - 1) {
      this.showPage(current + 1);
    } else if (this.circular()) {
      this.showPage(0);
    }
  }

  protected goToPage(page: number): void {
    this.showPage(page);
  }

  /** Pauses autoplay when focus enters the carousel anywhere but the toggle, as the WAI-ARIA carousel pattern asks. */
  protected onFocusIn(event: FocusEvent): void {
    if (
      this.autoplayInterval() !== null &&
      event.target !== this.toggleButtonRef()?.nativeElement
    ) {
      this.paused.set(true);
    }
  }

  protected toggleAutoplay(): void {
    this.paused.update((value) => !value);
  }

  protected onIndicatorKeydown(event: KeyboardEvent, page: number): void {
    const last = this.pageCount() - 1;
    const targets: Record<string, number> = {
      ArrowLeft: Math.max(0, page - 1),
      ArrowRight: Math.min(last, page + 1),
      Home: 0,
      End: last,
    };
    const target = targets[event.key];
    if (target === undefined) {
      return;
    }
    event.preventDefault();
    this.indicatorListRef()
      ?.nativeElement.querySelectorAll<HTMLButtonElement>('button')
      [target]?.focus();
  }

  protected onPointerDown(event: PointerEvent): void {
    this.suppressClick = false;
    this.swipeStart = event.button === 0 ? { x: event.clientX, y: event.clientY } : null;
  }

  protected onPointerUp(event: PointerEvent): void {
    const start = this.swipeStart;
    this.swipeStart = null;
    if (!start) {
      return;
    }
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const delta = this.isVertical() ? dy : dx;
    const cross = this.isVertical() ? dx : dy;
    if (Math.abs(delta) < SWIPE_THRESHOLD_PX || Math.abs(delta) <= Math.abs(cross)) {
      return;
    }
    this.suppressClick = true;
    if (delta < 0) {
      this.next();
    } else {
      this.prev();
    }
  }

  protected onPointerCancel(): void {
    this.swipeStart = null;
  }

  private advanceAutoplay(): void {
    const current = this.currentPage();
    this.showPage(current >= this.pageCount() - 1 ? 0 : current + 1);
  }

  private indexForPage(page: number): number {
    return Math.min(this.maxFirstIndex(), page * this.effectiveNumScroll());
  }

  /** Shows `page` and, when that changes the current page, emits `pageChange`. */
  private showPage(page: number): void {
    const previous = this.currentPage();
    const active = this.document.activeElement;
    const prevButton = this.prevButtonRef()?.nativeElement;
    const nextButton = this.nextButtonRef()?.nativeElement;
    this.pageIndex.set(page);
    const current = this.currentPage();
    if (current === previous) {
      return;
    }
    this.pageChange.emit(current);
    // A navigation button that loses its page is removed; keep focus on the other one.
    const fallback =
      active === nextButton && !this.canNext()
        ? 'prev'
        : active === prevButton && !this.canPrev()
          ? 'next'
          : null;
    if (fallback) {
      afterNextRender(
        () =>
          (fallback === 'prev'
            ? this.prevButtonRef()
            : this.nextButtonRef()
          )?.nativeElement.focus(),
        { injector: this.injector },
      );
    }
  }
}
