import { DOCUMENT, NgTemplateOutlet, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  TemplateRef,
  afterNextRender,
  booleanAttribute,
  computed,
  contentChild,
  effect,
  inject,
  input,
  PLATFORM_ID,
  model,
  numberAttribute,
  output,
  signal,
  viewChildren,
} from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { ImageComponent } from '../image/image.component';
import { mergeClasses } from '../utils/merge-classes';
import { GalleriaItem, GalleriaPosition, GalleriaResponsiveOption } from './galleria.types';

const THUMB_SIZE_PX = 56;
const THUMB_GAP_PX = 8;

function parseBreakpointPx(breakpoint: string): number {
  return parseInt(breakpoint, 10);
}

/**
 * Galleria primitive (Tier 4): a large main image with a synchronized
 * thumbnail strip, centered circular glassmorphic navigators, pill indicators,
 * caption scrim, custom templates (`#item`, `#thumbnail`, `#caption`, `#header`,
 * `#footer`), and full-screen overlay mode.
 */
@Component({
  selector: 'med-galleria',
  standalone: true,
  imports: [NgTemplateOutlet, ImageComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'hostClass()' },
  template: `
    <ng-template #galleriaStage>
      @if (headerTemplate(); as header) {
        <div class="shrink-0">
          <ng-container [ngTemplateOutlet]="header" />
        </div>
      }
      <div [class]="mainAreaClass">
        @if (activeItem(); as item) {
          <div data-slot="galleria-item" class="h-full w-full" (click)="itemClick.emit(item)">
            @if (itemTemplate(); as tpl) {
              <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: item }" />
            } @else {
              <med-image [src]="item.src" [alt]="item.alt ?? ''" preview class="block h-full w-full" imageClass="h-full w-full object-cover" />
            }
          </div>
        }
        @if (showItemNavigators() && items().length > 1 && canPrev()) {
          <button type="button" [attr.aria-label]="previousLabel()" [class]="navigatorBtnClass('left')" (click)="prev()">
            <med-icon name="fa-solid fa-chevron-left" class="size-5" />
          </button>
        }
        @if (showItemNavigators() && items().length > 1 && canNext()) {
          <button type="button" [attr.aria-label]="nextLabel()" [class]="navigatorBtnClass('right')" (click)="next()">
            <med-icon name="fa-solid fa-chevron-right" class="size-5" />
          </button>
        }
        @if (activeItem(); as item) {
          @if (captionTemplate(); as cap) {
            <div
              data-slot="galleria-caption"
              class="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-surface-950/80 via-surface-950/40 to-transparent px-4 pt-8 pb-3 text-white"
            >
              <ng-container [ngTemplateOutlet]="cap" [ngTemplateOutletContext]="{ $implicit: item }" />
            </div>
          } @else if (item.title) {
            <div
              data-slot="galleria-caption"
              class="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-surface-950/80 via-surface-950/40 to-transparent px-4 pt-8 pb-3 text-white"
            >
              <p class="text-sm font-medium">{{ item.title }}</p>
            </div>
          }
        }
        @if (showIndicators() && items().length > 1 && showIndicatorsOnItem()) {
          <div [class]="indicatorsWrapperClass()">
            <div class="pointer-events-auto flex items-center gap-1.5 rounded-full bg-surface-950/45 px-2.5 py-1.5 ring-1 ring-white/15 backdrop-blur-md">
              @for (item of items(); track item; let i = $index) {
                <button
                  type="button"
                  [attr.aria-label]="goToLabel() + ' ' + (i + 1)"
                  [attr.aria-current]="i === activeIndex() ? 'true' : null"
                  [class]="indicatorDotClass(i)"
                  (click)="selectThumb(i)"
                  (mouseenter)="onIndicatorHover(i)"
                ></button>
              }
            </div>
          </div>
        }
        @if (autoPlay() && items().length > 1) {
          <button
            type="button"
            [attr.aria-label]="paused() ? playLabel() : pauseLabel()"
            class="absolute right-3 bottom-3 z-10 flex size-8 items-center justify-center rounded-full bg-surface-950/55 text-white shadow-md ring-1 ring-white/20 backdrop-blur-md transition-all hover:bg-surface-950/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            (click)="toggleAutoplay()"
          >
            <med-icon [name]="paused() ? 'fa-solid fa-play' : 'fa-solid fa-pause'" variant="mini" class="size-4" />
          </button>
        }
      </div>
      @if (showIndicators() && items().length > 1 && !showIndicatorsOnItem()) {
        <div class="flex shrink-0 justify-center py-1">
          <div class="flex items-center gap-1.5 rounded-full bg-surface-100 px-2.5 py-1.5 dark:bg-surface-800">
            @for (item of items(); track item; let i = $index) {
              <button
                type="button"
                [attr.aria-label]="goToLabel() + ' ' + (i + 1)"
                [attr.aria-current]="i === activeIndex() ? 'true' : null"
                [class]="outsideIndicatorDotClass(i)"
                (click)="selectThumb(i)"
                (mouseenter)="onIndicatorHover(i)"
              ></button>
            }
          </div>
        </div>
      }
      @if (showThumbnails() && items().length > 1) {
        <div [class]="thumbnailContainerClass()">
          <div [class]="thumbnailStripClass()" [style]="thumbnailStripStyle()" role="tablist" [attr.aria-label]="thumbnailsAriaLabel()">
            @for (item of items(); track item; let i = $index) {
              <button
                #thumbButton
                type="button"
                role="tab"
                [attr.aria-selected]="i === activeIndex()"
                [tabIndex]="i === activeIndex() ? 0 : -1"
                [class]="thumbClass(i)"
                (click)="selectThumb(i)"
                (keydown)="onThumbKeydown($event, i)"
              >
                @if (thumbnailTemplate(); as t) {
                  <ng-container [ngTemplateOutlet]="t" [ngTemplateOutletContext]="{ $implicit: item }" />
                } @else if (thumbFailed(item)) {
                  <span class="flex h-full w-full items-center justify-center bg-surface-100 dark:bg-surface-800">
                    <med-icon name="fa-regular fa-image" class="size-5 text-surface-400 dark:text-surface-500" />
                  </span>
                } @else {
                  <img [src]="item.thumbnailSrc ?? item.src" [alt]="item.alt ?? ''" class="h-full w-full object-cover" (error)="onThumbError(item)" />
                }
              </button>
            }
          </div>
        </div>
      }
      @if (footerTemplate(); as footer) {
        <div class="shrink-0">
          <ng-container [ngTemplateOutlet]="footer" />
        </div>
      }
    </ng-template>

    @if (!fullScreen() || visible()) {
      @if (fullScreen()) {
        <div data-galleria-fullscreen="true" class="fixed inset-0 z-50 flex flex-col items-center justify-center bg-surface-950/90 p-6 backdrop-blur-sm">
          <button
            type="button"
            aria-label="Close"
            class="mb-4 flex size-10 items-center justify-center self-end rounded-full bg-surface-900/70 text-white ring-1 ring-white/20 backdrop-blur-md transition-all hover:bg-surface-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            (click)="visible.set(false)"
          >
            <med-icon name="fa-solid fa-xmark" class="size-5" />
          </button>
          <div class="flex h-[75vh] w-full max-w-4xl flex-col gap-3">
            <ng-container [ngTemplateOutlet]="galleriaStage" />
          </div>
        </div>
      } @else {
        <ng-container [ngTemplateOutlet]="galleriaStage" />
      }
    }
  `,
})
export class GalleriaComponent {
  private readonly document = inject(DOCUMENT);
  readonly items = input<readonly GalleriaItem[]>([]);
  readonly activeIndex = model(0);
  readonly fullScreen = input(false, { transform: booleanAttribute });
  readonly visible = model(false);
  readonly showItemNavigators = input(true, { transform: booleanAttribute });
  readonly showItemNavigatorsOnHover = input(false, { transform: booleanAttribute });
  readonly showThumbnails = input(true, { transform: booleanAttribute });
  /** Clamps at the edges by default — see class doc. */
  readonly circular = input(false, { transform: booleanAttribute });
  readonly autoPlay = input(false, { transform: booleanAttribute });
  /** Milliseconds between auto-advances. */
  readonly transitionInterval = input(4000, { transform: numberAttribute });
  /** How many thumbnails the strip's own length is sized to show before its existing scroll takes over. */
  readonly numVisible = input(3, { transform: numberAttribute });
  /** Per-breakpoint `numVisible` overrides — same narrowest-fitting-wins resolution as `CarouselComponent`'s own. */
  readonly responsiveOptions = input<readonly GalleriaResponsiveOption[] | null>(null);
  readonly showIndicators = input(false, { transform: booleanAttribute });
  readonly showIndicatorsOnItem = input(true, { transform: booleanAttribute });
  readonly changeItemOnIndicatorHover = input(false, { transform: booleanAttribute });
  readonly indicatorsPosition = input<GalleriaPosition>('bottom');
  readonly thumbnailsPosition = input<GalleriaPosition>('bottom');
  /** Explicit strip length for `thumbnailsPosition="left"|"right"` — a vertical strip's natural constraint is height, not a `numVisible`-derived width. */
  readonly verticalThumbnailViewportHeight = input('300px');
  /** Defaults are English — see roadmap/decisoes-produto.md, Phase 2, "i18n support". */
  readonly previousLabel = input('Previous image');
  readonly nextLabel = input('Next image');
  readonly goToLabel = input('Go to image');
  readonly playLabel = input('Play');
  readonly pauseLabel = input('Pause');
  readonly thumbnailsAriaLabel = input('Image thumbnails');
  readonly class = input('', { alias: 'class' });

  readonly itemTemplate = contentChild<TemplateRef<{ $implicit: GalleriaItem }>>('item');
  readonly thumbnailTemplate = contentChild<TemplateRef<{ $implicit: GalleriaItem }>>('thumbnail');
  readonly captionTemplate = contentChild<TemplateRef<{ $implicit: GalleriaItem }>>('caption');
  readonly headerTemplate = contentChild<TemplateRef<void>>('header');
  readonly footerTemplate = contentChild<TemplateRef<void>>('footer');

  readonly itemClick = output<GalleriaItem>();

  private readonly thumbButtons = viewChildren<ElementRef<HTMLButtonElement>>('thumbButton');
  private readonly failedThumbnails = signal<ReadonlySet<string>>(new Set());
  protected readonly paused = signal(false);
  private readonly viewportWidth = signal<number | null>(null);

  protected readonly activeItem = computed(() => this.items()[this.activeIndex()] ?? null);
  protected readonly isVerticalThumbnails = computed(() => this.thumbnailsPosition() === 'left' || this.thumbnailsPosition() === 'right');
  protected readonly hostClass = computed(() => mergeClasses('flex gap-3', this.isVerticalThumbnails() ? 'flex-row' : 'flex-col', this.class()));
  protected readonly mainAreaClass = 'group relative min-h-0 flex-1 overflow-hidden rounded-xl bg-surface-100 dark:bg-surface-900';

  protected readonly canPrev = computed(() => this.circular() || this.activeIndex() > 0);
  protected readonly canNext = computed(() => this.circular() || this.activeIndex() < this.items().length - 1);

  private readonly activeResponsiveOption = computed<GalleriaResponsiveOption | null>(() => {
    const options = this.responsiveOptions();
    const width = this.viewportWidth();
    if (!options || options.length === 0 || width === null) {
      return null;
    }
    const fitting = options.filter((option) => width <= parseBreakpointPx(option.breakpoint));
    if (fitting.length === 0) {
      return null;
    }
    return fitting.reduce((narrowest, option) => (parseBreakpointPx(option.breakpoint) < parseBreakpointPx(narrowest.breakpoint) ? option : narrowest));
  });
  protected readonly effectiveNumVisible = computed(() => this.activeResponsiveOption()?.numVisible ?? this.numVisible());

  protected readonly indicatorsWrapperClass = computed(() => {
    const base = 'pointer-events-none absolute z-10 flex p-3';
    switch (this.indicatorsPosition()) {
      case 'top':
        return `${base} inset-x-0 top-0 justify-center`;
      case 'left':
        return `${base} inset-y-0 left-0 flex-col justify-center`;
      case 'right':
        return `${base} inset-y-0 right-0 flex-col justify-center`;
      default:
        return `${base} inset-x-0 bottom-0 justify-center`;
    }
  });

  protected readonly thumbnailContainerClass = computed(() => {
    const order = this.thumbnailsPosition() === 'top' || this.thumbnailsPosition() === 'left' ? 'order-first' : '';
    return mergeClasses(
      'flex shrink-0 justify-center rounded-lg bg-surface-100/80 p-2 dark:bg-surface-800/60',
      this.isVerticalThumbnails() ? 'items-center' : '',
      order,
    );
  });

  protected readonly thumbnailStripClass = computed(() => {
    const vertical = this.isVerticalThumbnails();
    const order = this.thumbnailsPosition() === 'top' || this.thumbnailsPosition() === 'left' ? 'order-first' : '';
    return mergeClasses('box-content flex shrink-0 gap-2 p-1', vertical ? 'flex-col overflow-y-auto' : 'flex-row overflow-x-auto', order);
  });

  protected readonly thumbnailStripStyle = computed(() => {
    const n = Math.max(1, this.effectiveNumVisible());
    const lengthPx = `${n * THUMB_SIZE_PX + (n - 1) * THUMB_GAP_PX}px`;
    return this.isVerticalThumbnails() ? { height: this.verticalThumbnailViewportHeight(), maxWidth: '100%' } : { width: lengthPx, maxWidth: '100%' };
  });

  private readonly platformId = inject(PLATFORM_ID);

  constructor() {
    // Autoplay is a browser-only side effect: on the server the active item renders and no timer starts.
    effect((onCleanup) => {
      const interval = this.transitionInterval();
      if (!this.autoPlay() || this.paused() || this.items().length <= 1 || !isPlatformBrowser(this.platformId)) {
        return;
      }
      const id = setInterval(() => this.advanceAutoplay(), interval);
      onCleanup(() => clearInterval(id));
    });

    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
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

  protected navigatorBtnClass(side: 'left' | 'right'): string {
    return mergeClasses(
      'absolute top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full',
      'bg-surface-950/55 text-white shadow-lg ring-1 ring-white/20 backdrop-blur-md',
      'transition-all duration-200 hover:scale-105 hover:bg-surface-950/80 active:scale-95',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
      side === 'left' ? 'left-3' : 'right-3',
      this.showItemNavigatorsOnHover() ? 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100' : '',
    );
  }

  protected indicatorDotClass(index: number): string {
    return mergeClasses(
      'block h-1.5 rounded-full transition-all duration-200',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
      index === this.activeIndex() ? 'w-5 bg-white' : 'w-2 bg-white/55 hover:bg-white/85',
    );
  }

  protected outsideIndicatorDotClass(index: number): string {
    return mergeClasses(
      'block h-1.5 rounded-full transition-all duration-200',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
      index === this.activeIndex() ? 'w-5 bg-brand-500 dark:bg-brand-400' : 'w-2 bg-surface-300 hover:bg-surface-400 dark:bg-surface-600 dark:hover:bg-surface-500',
    );
  }

  protected thumbClass(index: number): string {
    return mergeClasses(
      'size-14 shrink-0 overflow-hidden rounded-md transition-all duration-200',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
      index === this.activeIndex() ? 'ring-2 ring-brand-500 opacity-100 dark:ring-brand-400' : 'opacity-60 hover:opacity-95',
    );
  }

  protected thumbFailed(item: GalleriaItem): boolean {
    return this.failedThumbnails().has(item.thumbnailSrc ?? item.src);
  }

  protected onThumbError(item: GalleriaItem): void {
    this.failedThumbnails.update((failed) => new Set(failed).add(item.thumbnailSrc ?? item.src));
  }

  protected selectThumb(index: number): void {
    this.activeIndex.set(index);
  }

  protected onIndicatorHover(index: number): void {
    if (this.changeItemOnIndicatorHover()) {
      this.selectThumb(index);
    }
  }

  protected toggleAutoplay(): void {
    this.paused.update((value) => !value);
  }

  private advanceAutoplay(): void {
    const max = this.items().length - 1;
    this.activeIndex.set(this.activeIndex() >= max ? 0 : this.activeIndex() + 1);
  }

  protected onThumbKeydown(event: KeyboardEvent, currentIndex: number): void {
    const count = this.items().length;
    if (count === 0) {
      return;
    }

    let targetIndex: number | null = null;
    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault();
        targetIndex = (currentIndex + 1) % count;
        break;
      case 'ArrowLeft':
        event.preventDefault();
        targetIndex = (currentIndex - 1 + count) % count;
        break;
      case 'Home':
        event.preventDefault();
        targetIndex = 0;
        break;
      case 'End':
        event.preventDefault();
        targetIndex = count - 1;
        break;
    }

    if (targetIndex !== null) {
      this.selectThumb(targetIndex);
      this.thumbButtons()[targetIndex]?.nativeElement.focus();
    }
  }

  protected prev(): void {
    if (!this.canPrev()) {
      return;
    }
    const count = this.items().length;
    this.activeIndex.set((this.activeIndex() - 1 + count) % count);
  }

  protected next(): void {
    if (!this.canNext()) {
      return;
    }
    const count = this.items().length;
    this.activeIndex.set((this.activeIndex() + 1) % count);
  }
}
