import { DOCUMENT, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, TemplateRef, booleanAttribute, computed, contentChild, effect, inject, input, model, numberAttribute, output, signal, viewChild } from '@angular/core';
import { IconComponent } from '@medra.dev/ui/icon';
import { mergeClasses } from '@medra.dev/ui/utils';
import {
  CanvasPoint,
  CanvasRect,
  CanvasSize,
  CanvasTransform,
  ZoomLimits,
  clampScale,
  fitTransform,
  focusTransform,
  fromMinimap,
  minimapMapping,
  panBy,
  toMinimap,
  visibleRect,
  zoomAt,
} from './canvas-math';
import { CanvasMinimapItem, DEFAULT_MINIMAP_PALETTE, MinimapPalette, MinimapSwatch, itemsBounds, paintMinimap } from './canvas-minimap';

export type CanvasWheelZoom = 'ctrl' | 'always';
export type CanvasMinimapPosition = 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';

export interface CanvasFocusOptions {
  /** Scale to apply while centering; the current scale is kept when omitted. */
  readonly scale?: number;
}

/** Elements that keep their own pointer and keyboard behavior inside the canvas. */
const INTERACTIVE_SELECTOR = 'button, a[href], input, select, textarea, summary, [contenteditable=""], [contenteditable="true"], [role="button"], [data-canvas-no-pan]';

const GRID_SIZE = 24;
/** Inner margin of the minimap, in pixels, so the items never touch its border. */
const MINIMAP_PADDING = 8;
/** Below this spacing the grid doubles its step, so it never turns into noise when zoomed far out. */
const MIN_GRID_STEP = 16;
const WHEEL_ZOOM_SPEED = 0.002;
/** Pixels a press must travel before it counts as a drag. */
const DRAG_THRESHOLD = 4;

/**
 * Canvas primitive (Tier 4): a pannable, zoomable viewport around projected
 * content. It knows nothing about what it shows; the organization chart, and
 * later diagram and viewer components, build on it.
 *
 * **Transform.** The content layer is moved with `translate(x, y) scale(s)`
 * (origin top-left), so `screen = content * scale + (x, y)`. The current
 * `{ x, y, scale }` is the two-way `transform` model, and `viewportChange`
 * emits every navigation. The scale stays within `[minZoom, maxZoom]`.
 *
 * **Navigation.** Dragging the background pans (pointer and one finger), two
 * fingers pinch-zoom around their midpoint, a double-click zooms in around the
 * pointer, the wheel pans (`wheelZoom="ctrl"`, default: Ctrl/Meta + wheel, which
 * is also the trackpad pinch gesture, zooms) or always zooms
 * (`wheelZoom="always"`). A drag that starts on an interactive child (button,
 * link, input, ...) or on an element marked `data-canvas-no-pan` is left to that
 * element. With the viewport focused: arrows pan (Shift: 4x), `+`/`=` and `-`
 * zoom around the center, `0` fits the content and Home resets.
 *
 * **Measuring.** The viewport and the content layer are observed with a
 * `ResizeObserver` (layout boxes, unaffected by the transform), so `fit()` and
 * the minimap need no layout reads while navigating. `contentSize` overrides the
 * measured content size.
 *
 * **Motion.** Programmatic `zoomIn`/`zoomOut`/`zoomTo`/`fit`/`focus`/`reset`
 * animate with a short CSS transition on the content layer; dragging, the wheel
 * and the keyboard never do, and `prefers-reduced-motion` turns it off.
 */
@Component({
  selector: 'med-canvas',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, NgTemplateOutlet],
  host: { '[class]': 'hostClass()' },
  template: `
    <div
      #viewport
      data-canvas-viewport
      role="group"
      aria-roledescription="canvas"
      tabindex="0"
      [attr.aria-label]="ariaLabel()"
      [class]="viewportClass()"
      [style.backgroundSize]="gridSize()"
      [style.backgroundPosition]="gridPosition()"
      (pointerdown)="onPointerDown($event)"
      (pointermove)="onPointerMove($event)"
      (pointerup)="onPointerUp($event)"
      (pointercancel)="onPointerUp($event)"
      (wheel)="onWheel($event)"
      (dblclick)="onDoubleClick($event)"
      (keydown)="onKeydown($event)"
    >
      <div
        #layer
        data-canvas-content
        class="absolute left-0 top-0 origin-top-left will-change-transform data-[animating=true]:transition-transform data-[animating=true]:duration-200 data-[animating=true]:ease-out motion-reduce:transition-none"
        [attr.data-animating]="animating()"
        [style.transform]="transformCss()"
        (transitionend)="animating.set(false)"
      >
        <ng-content />
      </div>
    </div>
    @if (showToolbar()) {
      <div role="toolbar" [attr.aria-label]="toolbarLabel()" [class]="toolbarClass">
        <button type="button" [class]="toolButtonClass" [attr.aria-label]="zoomOutLabel()" [disabled]="transform().scale <= minZoom()" (click)="zoomOut()">
          <med-icon name="fa-solid fa-minus" class="size-4" />
        </button>
        <span class="min-w-12 select-none text-center text-[13px] font-medium tabular-nums text-surface-900 dark:text-surface-50">{{ zoomPercent() }}%</span>
        <button type="button" [class]="toolButtonClass" [attr.aria-label]="zoomInLabel()" [disabled]="transform().scale >= maxZoom()" (click)="zoomIn()">
          <med-icon name="fa-solid fa-plus" class="size-4" />
        </button>
        <span class="mx-1.5 h-5 w-px bg-surface-200 dark:bg-surface-700" aria-hidden="true"></span>
        <button type="button" [class]="toolButtonClass" [attr.aria-label]="fitLabel()" (click)="fit()">
          <med-icon name="fa-solid fa-expand" class="size-4" />
        </button>
        @if (toolbarTemplate(); as tpl) {
          <span class="mx-1.5 h-5 w-px bg-surface-200 dark:bg-surface-700" aria-hidden="true"></span>
          <ng-container [ngTemplateOutlet]="tpl" />
        }
      </div>
    }
    @if (showMinimap()) {
      <div
        data-canvas-minimap
        aria-hidden="true"
        [class]="minimapClass()"
        [style.width.px]="minimapWidth()"
        [style.height.px]="minimapHeight()"
        (pointerdown)="onMinimapDown($event)"
        (pointermove)="onMinimapMove($event)"
        (pointerup)="onMinimapUp($event)"
        (pointercancel)="onMinimapUp($event)"
      >
        <canvas #minimapCanvas class="absolute inset-0 size-full"></canvas>
        <div
          data-canvas-minimap-viewport
          class="pointer-events-none absolute rounded-[5px] border-[1.5px] border-brand-500 bg-brand-500/10"
          [style.left.px]="viewportRect().x"
          [style.top.px]="viewportRect().y"
          [style.width.px]="viewportRect().width"
          [style.height.px]="viewportRect().height"
        ></div>
      </div>
    }
  `,
})
export class CanvasComponent {
  private readonly document = inject(DOCUMENT);

  /** The viewport transform, two-way bindable. */
  readonly transform = model<CanvasTransform>({ x: 0, y: 0, scale: 1 });
  /** Smallest allowed scale. */
  readonly minZoom = input(0.1, { transform: numberAttribute });
  /** Largest allowed scale. */
  readonly maxZoom = input(4, { transform: numberAttribute });
  /** Factor of one zoom step (toolbar, keyboard, double-click). */
  readonly zoomStep = input(1.2, { transform: numberAttribute });
  /** Pixels per arrow-key press; Shift multiplies it by 4. */
  readonly keyboardPanStep = input(48, { transform: numberAttribute });
  /** `'ctrl'`: Ctrl/Meta + wheel zooms and a plain wheel pans. `'always'`: the wheel always zooms. */
  readonly wheelZoom = input<CanvasWheelZoom>('ctrl');
  /** Overrides the measured size of the content, in content pixels. */
  readonly contentSize = input<CanvasSize | null>(null);
  /** Draws the dotted background grid, which pans and scales with the content. */
  readonly showGrid = input(true, { transform: booleanAttribute });
  /** Accessible name of the viewport; describe what the canvas holds. */
  readonly ariaLabel = input('Canvas');
  /** Shows the floating toolbar (zoom out, percentage, zoom in, fit). */
  readonly showToolbar = input(true, { transform: booleanAttribute });
  /** Shows the overview minimap in a corner (see `minimapPosition`). */
  readonly showMinimap = input(false, { transform: booleanAttribute });
  /** Rectangles of the overview, in content space. The minimap draws these, never the DOM. */
  readonly minimapItems = input<readonly CanvasMinimapItem[]>([]);
  /** Minimap width in CSS pixels. */
  readonly minimapWidth = input(200, { transform: numberAttribute });
  /** Minimap height in CSS pixels. */
  readonly minimapHeight = input(128, { transform: numberAttribute });
  /** Corner the minimap sits in. */
  readonly minimapPosition = input<CanvasMinimapPosition>('bottom-right');
  /** Accessible name of the toolbar. */
  readonly toolbarLabel = input('Canvas controls');
  /** Accessible name of the zoom out button. */
  readonly zoomOutLabel = input('Zoom out');
  /** Accessible name of the zoom in button. */
  readonly zoomInLabel = input('Zoom in');
  /** Accessible name of the fit button. */
  readonly fitLabel = input('Fit to screen');
  /** Extra classes for the host, merged with the defaults. Give the host (or its parent) a height. */
  readonly class = input('', { alias: 'class' });

  /** Emits after every navigation (drag, pinch, wheel, keyboard, API). */
  readonly viewportChange = output<CanvasTransform>();

  /** Extra toolbar controls, projected after the built-in ones: `<ng-template #toolbar>...</ng-template>`. */
  protected readonly toolbarTemplate = contentChild<TemplateRef<unknown>>('toolbar');

  private readonly minimapCanvas = viewChild<ElementRef<HTMLCanvasElement>>('minimapCanvas');
  private readonly viewportRef = viewChild.required<ElementRef<HTMLElement>>('viewport');
  private readonly layerRef = viewChild.required<ElementRef<HTMLElement>>('layer');

  protected readonly animating = signal(false);
  protected readonly panning = signal(false);
  private readonly viewportSize = signal<CanvasSize>({ width: 0, height: 0 });
  private readonly measuredContent = signal<CanvasSize>({ width: 0, height: 0 });

  /** Bumped when the theme changes so the minimap repaints with the new palette. */
  private readonly themeTick = signal(0);
  private minimapPointer: number | null = null;
  private readonly pointers = new Map<number, CanvasPoint>();
  /** Pointers the viewport has captured, which happens once a press turns into a drag or a pinch. */
  private readonly captured = new Set<number>();
  private pinch: { distance: number; midpoint: CanvasPoint; transform: CanvasTransform } | null = null;
  private pinchLocked = false;

  protected readonly limits = computed<ZoomLimits>(() => ({ min: this.minZoom(), max: this.maxZoom() }));
  /** Content bounds in content space; the origin is the layer's top-left. */
  protected readonly contentBounds = computed<CanvasRect>(() => {
    const size = this.contentSize() ?? this.measuredContent();
    return { x: 0, y: 0, width: size.width, height: size.height };
  });

  /** The part of the content currently inside the viewport, in content space; empty until the viewport is measured. */
  readonly visibleArea = computed<CanvasRect>(() => visibleRect(this.transform(), this.viewportSize()));

  protected readonly transformCss = computed(() => {
    const t = this.transform();
    return `translate(${t.x}px, ${t.y}px) scale(${t.scale})`;
  });
  protected readonly gridSize = computed(() => {
    if (!this.showGrid()) {
      return null;
    }
    let step = GRID_SIZE * this.transform().scale;
    while (step < MIN_GRID_STEP) {
      step *= 2;
    }
    const rounded = Math.round(step * 100) / 100;
    return `${rounded}px ${rounded}px`;
  });
  protected readonly gridPosition = computed(() => (this.showGrid() ? `${this.transform().x}px ${this.transform().y}px` : null));

  /** Bounds the minimap maps to its box: the content, or the items when the content is not measured yet. */
  private readonly minimapBounds = computed<CanvasRect>(() => {
    const content = this.contentBounds();
    return content.width > 0 && content.height > 0 ? content : itemsBounds(this.minimapItems());
  });
  private readonly mapping = computed(() => minimapMapping(this.minimapBounds(), { width: this.minimapWidth(), height: this.minimapHeight() }, MINIMAP_PADDING));
  /** The visible area as a rectangle in minimap pixels. Depends on the transform, never repaints the items. */
  protected readonly viewportRect = computed(() => {
    const mapping = this.mapping();
    const visible = visibleRect(this.transform(), this.viewportSize());
    const origin = toMinimap(mapping, visible);
    const round = (value: number) => Math.round(value * 100) / 100;
    // Clamped to the minimap box (1px inset): fully zoomed out the view is larger than the content, and the rectangle must stay visible.
    const maxX = this.minimapWidth() - 1;
    const maxY = this.minimapHeight() - 1;
    const left = Math.min(maxX, Math.max(1, origin.x));
    const top = Math.min(maxY, Math.max(1, origin.y));
    const right = Math.min(maxX, Math.max(1, origin.x + visible.width * mapping.scale));
    const bottom = Math.min(maxY, Math.max(1, origin.y + visible.height * mapping.scale));
    return { x: round(left), y: round(top), width: round(right - left), height: round(bottom - top) };
  });

  protected readonly minimapClass = computed(() =>
    mergeClasses(
      'absolute z-10 touch-none overflow-hidden rounded-2xl border border-surface-200 bg-white/80 shadow-overlay-lg backdrop-blur-md',
      'cursor-pointer dark:border-surface-800 dark:bg-surface-900/80',
      { 'bottom-6 right-6': this.minimapPosition() === 'bottom-right', 'bottom-6 left-6': this.minimapPosition() === 'bottom-left', 'right-6 top-6': this.minimapPosition() === 'top-right', 'left-6 top-6': this.minimapPosition() === 'top-left' },
    ),
  );

  protected readonly zoomPercent = computed(() => Math.round(this.transform().scale * 100));

  protected readonly toolbarClass = mergeClasses(
    'absolute bottom-6 left-1/2 z-10 flex h-12 -translate-x-1/2 items-center gap-0.5 rounded-full px-2',
    'border border-surface-200 bg-white/80 text-surface-600 shadow-overlay-lg backdrop-blur-md',
    'dark:border-surface-800 dark:bg-surface-900/80 dark:text-surface-300',
  );
  protected readonly toolButtonClass = mergeClasses(
    'inline-flex size-[34px] items-center justify-center rounded-full outline-none transition-colors',
    'hover:bg-surface-100 hover:text-surface-900 focus-visible:ring-2 focus-visible:ring-brand-500',
    'disabled:pointer-events-none disabled:opacity-(--opacity-disabled)',
    'dark:hover:bg-surface-800 dark:hover:text-surface-50',
  );

  protected readonly hostClass = computed(() => mergeClasses('relative block h-full w-full overflow-hidden', this.class()));
  protected readonly viewportClass = computed(() =>
    mergeClasses(
      'absolute inset-0 touch-none select-none overflow-hidden outline-none',
      'bg-surface-50 dark:bg-surface-950',
      'focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500',
      this.showGrid() &&
        '[background-image:radial-gradient(var(--color-surface-300)_1.1px,transparent_1.1px)] dark:[background-image:radial-gradient(var(--color-surface-800)_1.1px,transparent_1.1px)]',
      this.panning() ? 'cursor-grabbing' : 'cursor-grab',
    ),
  );

  constructor() {
    effect((onCleanup) => {
      const viewport = this.viewportRef().nativeElement;
      const layer = this.layerRef().nativeElement;
      if (typeof ResizeObserver === 'undefined') {
        return;
      }
      const observer = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const size = { width: entry.contentRect.width, height: entry.contentRect.height };
          if (entry.target === viewport) {
            this.viewportSize.set(size);
          } else if (entry.target === layer) {
            this.measuredContent.set(size);
          }
        }
      });
      observer.observe(viewport);
      observer.observe(layer);
      onCleanup(() => observer.disconnect());
    });

    effect((onCleanup) => {
      if (typeof MutationObserver === 'undefined') {
        return;
      }
      const observer = new MutationObserver(() => this.themeTick.update((tick) => tick + 1));
      observer.observe(this.document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });
      onCleanup(() => observer.disconnect());
    });

    // Paints only the items: it reads the items, the mapping and the theme, never the transform.
    effect(() => {
      const canvas = this.minimapCanvas()?.nativeElement;
      const items = this.minimapItems();
      const mapping = this.mapping();
      const width = this.minimapWidth();
      const height = this.minimapHeight();
      this.themeTick();
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx) {
        return;
      }
      const ratio = this.document.defaultView?.devicePixelRatio || 1;
      if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
      }
      paintMinimap(ctx, items, mapping, width, height, this.readPalette(canvas), ratio);
    });
  }

  // ---- Programmatic API -------------------------------------------------

  /** Zooms in by one `zoomStep` around the viewport center. */
  zoomIn(): void {
    this.zoomBy(this.zoomStep(), true);
  }

  /** Zooms out by one `zoomStep` around the viewport center. */
  zoomOut(): void {
    this.zoomBy(1 / this.zoomStep(), true);
  }

  /** Zooms to `scale` (clamped) around `origin` in viewport pixels; the viewport center when omitted. */
  zoomTo(scale: number, origin?: CanvasPoint): void {
    this.apply(zoomAt(this.transform(), scale, origin ?? this.viewportCenter(), this.limits()), true);
  }

  /** Moves the content by `dx` and `dy` pixels. */
  panBy(dx: number, dy: number): void {
    this.apply(panBy(this.transform(), dx, dy), false);
  }

  /** Sets the content offset to `x` and `y` pixels. */
  panTo(x: number, y: number): void {
    this.apply({ ...this.transform(), x, y }, false);
  }

  /** Largest scale (within the limits) at which the content plus `padding` pixels fits the viewport, centered. */
  fit(padding = 48): void {
    const viewport = this.viewportSize();
    if (viewport.width <= 0 || viewport.height <= 0) {
      return;
    }
    this.apply(fitTransform(viewport, this.contentBounds(), padding, this.limits()), true);
  }

  /** Centers an element or a content-space rectangle, optionally at a given scale. */
  focus(target: HTMLElement | CanvasRect, options: CanvasFocusOptions = {}): void {
    const rect = target instanceof HTMLElement ? this.elementRect(target) : target;
    this.apply(focusTransform(this.viewportSize(), rect, this.transform(), options.scale ?? null, this.limits()), true);
  }

  /** Returns to scale 1 at the origin. */
  reset(): void {
    this.apply({ x: 0, y: 0, scale: clampScale(1, this.limits()) }, true);
  }

  private capture(pointerId: number): void {
    if (!this.captured.has(pointerId)) {
      this.captured.add(pointerId);
      this.viewportRef().nativeElement.setPointerCapture?.(pointerId);
    }
  }

  // ---- Input handling ---------------------------------------------------

  protected onPointerDown(event: PointerEvent): void {
    if ((event.pointerType === 'mouse' && event.button !== 0) || this.isInteractive(event.target)) {
      return;
    }
    this.animating.set(false);
    this.pointers.set(event.pointerId, this.local(event));
    if (this.pointers.size === 2) {
      for (const id of this.pointers.keys()) {
        this.capture(id);
      }
      this.startPinch();
    }
    this.panning.set(true);
  }

  protected onPointerMove(event: PointerEvent): void {
    const previous = this.pointers.get(event.pointerId);
    if (!previous) {
      return;
    }
    const current = this.local(event);
    if (this.pointers.size === 1 && !this.captured.has(event.pointerId)) {
      // A press that has not moved yet may still turn out to be a click on the content: wait for a real drag before capturing the pointer, which would redirect the click to the viewport.
      if (this.pinchLocked || Math.hypot(current.x - previous.x, current.y - previous.y) < DRAG_THRESHOLD) {
        return;
      }
      this.capture(event.pointerId);
    }
    this.pointers.set(event.pointerId, current);
    if (this.pointers.size === 2 && this.pinch) {
      this.updatePinch();
    } else if (this.pointers.size === 1 && !this.pinchLocked) {
      this.apply(panBy(this.transform(), current.x - previous.x, current.y - previous.y), false);
    }
  }

  protected onPointerUp(event: PointerEvent): void {
    if (!this.pointers.delete(event.pointerId)) {
      return;
    }
    if (this.captured.delete(event.pointerId)) {
      this.viewportRef().nativeElement.releasePointerCapture?.(event.pointerId);
    }
    this.pinch = null;
    if (this.pointers.size === 0) {
      this.pinchLocked = false;
      this.panning.set(false);
    }
  }

  protected onWheel(event: WheelEvent): void {
    event.preventDefault();
    this.animating.set(false);
    const zoom = this.wheelZoom() === 'always' || event.ctrlKey || event.metaKey;
    if (zoom) {
      const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
      const current = this.transform();
      this.apply(zoomAt(current, current.scale * Math.exp(-delta * WHEEL_ZOOM_SPEED), this.local(event), this.limits()), false);
    } else {
      this.apply(panBy(this.transform(), -event.deltaX, -event.deltaY), false);
    }
  }

  protected onDoubleClick(event: MouseEvent): void {
    if (this.isInteractive(event.target)) {
      return;
    }
    const current = this.transform();
    this.apply(zoomAt(current, current.scale * this.zoomStep(), this.local(event), this.limits()), false);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.target !== this.viewportRef().nativeElement && this.isInteractive(event.target)) {
      return;
    }
    const pan = this.keyboardPanStep() * (event.shiftKey ? 4 : 1);
    switch (event.key) {
      case 'ArrowRight':
        this.panBy(pan, 0);
        break;
      case 'ArrowLeft':
        this.panBy(-pan, 0);
        break;
      case 'ArrowDown':
        this.panBy(0, pan);
        break;
      case 'ArrowUp':
        this.panBy(0, -pan);
        break;
      case '+':
      case '=':
        this.zoomBy(this.zoomStep(), false);
        break;
      case '-':
        this.zoomBy(1 / this.zoomStep(), false);
        break;
      case '0':
        this.fit();
        break;
      case 'Home':
        this.reset();
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  // ---- Minimap ----------------------------------------------------------

  protected onMinimapDown(event: PointerEvent): void {
    event.preventDefault();
    this.minimapPointer = event.pointerId;
    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
    this.animating.set(false);
    this.centerOnMinimapPoint(event);
  }

  protected onMinimapMove(event: PointerEvent): void {
    if (this.minimapPointer === event.pointerId) {
      this.centerOnMinimapPoint(event);
    }
  }

  protected onMinimapUp(event: PointerEvent): void {
    if (this.minimapPointer === event.pointerId) {
      (event.currentTarget as HTMLElement).releasePointerCapture?.(event.pointerId);
      this.minimapPointer = null;
    }
  }

  private centerOnMinimapPoint(event: MouseEvent): void {
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const point = fromMinimap(this.mapping(), { x: event.clientX - box.left, y: event.clientY - box.top });
    this.apply(focusTransform(this.viewportSize(), { x: point.x, y: point.y, width: 0, height: 0 }, this.transform(), null, this.limits()), false);
  }

  /** Reads the minimap colors from the design-token CSS variables, falling back to the defaults. */
  private readPalette(canvas: HTMLCanvasElement): MinimapPalette {
    const view = this.document.defaultView;
    if (!view) {
      return DEFAULT_MINIMAP_PALETTE;
    }
    const style = view.getComputedStyle(canvas);
    const swatch = (variable: string, fallback: MinimapSwatch): MinimapSwatch => ({ color: style.getPropertyValue(variable).trim() || fallback.color, alpha: fallback.alpha });
    const d = DEFAULT_MINIMAP_PALETTE;
    return {
      item: swatch('--color-surface-400', d.item),
      selected: swatch('--color-brand-500', d.selected),
      match: swatch('--color-brand-300', d.match),
      dim: swatch('--color-surface-400', d.dim),
    };
  }

  // ---- Internals --------------------------------------------------------

  private zoomBy(factor: number, animate: boolean): void {
    const current = this.transform();
    this.apply(zoomAt(current, current.scale * factor, this.viewportCenter(), this.limits()), animate);
  }

  private apply(next: CanvasTransform, animate: boolean): void {
    const current = this.transform();
    if (next.x === current.x && next.y === current.y && next.scale === current.scale) {
      return;
    }
    this.animating.set(animate && !this.prefersReducedMotion());
    this.transform.set(next);
    this.viewportChange.emit(next);
  }

  private startPinch(): void {
    const [a, b] = [...this.pointers.values()];
    this.pinch = { distance: Math.max(1, Math.hypot(b.x - a.x, b.y - a.y)), midpoint: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, transform: this.transform() };
    this.pinchLocked = true;
  }

  private updatePinch(): void {
    const pinch = this.pinch;
    if (!pinch) {
      return;
    }
    const [a, b] = [...this.pointers.values()];
    const midpoint = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    const distance = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));
    const scale = clampScale(pinch.transform.scale * (distance / pinch.distance), this.limits());
    // The content point that was under the initial midpoint follows the current midpoint.
    const anchor = { x: (pinch.midpoint.x - pinch.transform.x) / pinch.transform.scale, y: (pinch.midpoint.y - pinch.transform.y) / pinch.transform.scale };
    this.apply({ x: midpoint.x - anchor.x * scale, y: midpoint.y - anchor.y * scale, scale }, false);
  }

  private viewportCenter(): CanvasPoint {
    const size = this.viewportSize();
    return { x: size.width / 2, y: size.height / 2 };
  }

  /** Pointer position in viewport pixels. */
  private local(event: MouseEvent): CanvasPoint {
    const rect = this.viewportRef().nativeElement.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  private elementRect(element: HTMLElement): CanvasRect {
    const layer = this.layerRef().nativeElement.getBoundingClientRect();
    const box = element.getBoundingClientRect();
    const scale = this.transform().scale;
    return { x: (box.left - layer.left) / scale, y: (box.top - layer.top) / scale, width: box.width / scale, height: box.height / scale };
  }

  private isInteractive(target: EventTarget | null): boolean {
    return target instanceof Element && target.closest(INTERACTIVE_SELECTOR) !== null && this.viewportRef().nativeElement.contains(target);
  }

  private prefersReducedMotion(): boolean {
    const view = this.document.defaultView;
    return !!view && typeof view.matchMedia === 'function' && view.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
}
