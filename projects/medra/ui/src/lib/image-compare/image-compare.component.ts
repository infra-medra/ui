import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  TemplateRef,
  booleanAttribute,
  computed,
  contentChild,
  inject,
  input,
  model,
  numberAttribute,
  signal,
  viewChild,
} from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { mergeClasses } from '../utils/merge-classes';

let nextId = 0;

/** Distance in pixels a touch moves before its direction decides between a drag and a scroll. */
const TOUCH_SLOP = 8;

/**
 * ImageCompare primitive (Tier 4): a before/after slider. Two stacked layers, `beforeSrc` on top
 * and `afterSrc` below, or the `#before` and `#after` templates (also accepted as `#left` and
 * `#right`); the top one is clipped at `position`, a percentage bound with `[(position)]`, with
 * `clip-path: inset(...)` so a drag never reflows the layout.
 *
 * **Pointer**: the host is the drag surface: a click anywhere jumps the divider there, focuses
 * the handle so the keyboard can take over, and a drag keeps updating until the pointer is
 * released. On touch screens `touch-action: pan-y` leaves vertical scrolling to the page, and a
 * touch waits for its first move: a horizontal one drags the divider and focuses the handle, a
 * vertical one is left to the page and changes nothing, and a tap jumps the divider there and
 * keeps the handle focused through the mouse events the browser emulates afterwards. Each
 * failing image is replaced by a placeholder on its own.
 *
 * **Handle**: a `slider` from 0 to 100, named by `handleAriaLabel` or `ariaLabelledby`, with an
 * optional `aria-valuetext` from `valueText` (`{value}` is replaced). The images are hidden from
 * assistive technology, and the handle is described instead by "Before: {beforeAlt}. After:
 * {afterAlt}." (words from `beforeLabel` and `afterLabel`) when an alt is set. ArrowLeft and
 * ArrowDown, ArrowRight and ArrowUp move by `step`, PageDown and PageUp by 10 steps, and Home and
 * End to 0 and 100. It takes `tabindex` (default 0) and `handleClass`, and shows the library's
 * focus ring. `disabled` ignores pointer and keyboard input and removes the handle from the tab
 * order. Labels default to English, see roadmap/decisoes-produto.md, Phase 2, "i18n support".
 *
 * **Classes**: `class` sizes the host, which is also the clipping container, so the layers and
 * the handle always share its box.
 */
@Component({
  selector: 'med-image-compare',
  standalone: true,
  imports: [IconComponent, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'containerClass()',
    '[attr.tabindex]': 'null',
    '(pointerdown)': 'onPointerDown($event)',
    '(pointermove)': 'onPointerMove($event)',
    '(pointerup)': 'onPointerUp($event)',
    '(pointercancel)': 'onPointerCancel()',
    '(mousedown)': 'onMouseDown($event)',
  },
  template: `
    @if (afterTemplate(); as tpl) {
      <ng-container [ngTemplateOutlet]="tpl" />
    } @else if (afterFailed()) {
      <div
        class="flex h-full w-full items-center justify-center bg-surface-100 dark:bg-surface-800"
      >
        <med-icon
          name="photo"
          variant="outline"
          class="size-8 text-surface-400 dark:text-surface-500"
        />
      </div>
    } @else if (afterSrc()) {
      <img
        [src]="afterSrc()"
        [alt]="afterAlt()"
        aria-hidden="true"
        draggable="false"
        class="block h-full w-full select-none object-cover"
        (error)="onAfterError()"
      />
    }
    <div class="absolute inset-0 overflow-hidden" [style.clip-path]="clipPath()">
      @if (beforeTemplate(); as tpl) {
        <ng-container [ngTemplateOutlet]="tpl" />
      } @else if (beforeFailed()) {
        <div
          class="flex h-full w-full items-center justify-center bg-surface-100 dark:bg-surface-800"
        >
          <med-icon
            name="photo"
            variant="outline"
            class="size-8 text-surface-400 dark:text-surface-500"
          />
        </div>
      } @else if (beforeSrc()) {
        <img
          [src]="beforeSrc()"
          [alt]="beforeAlt()"
          aria-hidden="true"
          draggable="false"
          class="block h-full w-full select-none object-cover"
          (error)="onBeforeError()"
        />
      }
    </div>
    <div class="absolute inset-y-0 w-0.5 bg-surface-0" [style.left.%]="position()">
      <div
        #handle
        role="slider"
        [tabIndex]="isDisabled() ? -1 : tabindex()"
        aria-valuemin="0"
        aria-valuemax="100"
        [attr.aria-valuenow]="position()"
        [attr.aria-valuetext]="ariaValueText()"
        [attr.aria-label]="ariaLabelledby() ? null : handleAriaLabel()"
        [attr.aria-labelledby]="ariaLabelledby()"
        [attr.aria-describedby]="description() ? descriptionId : null"
        [attr.aria-disabled]="isDisabled() ? 'true' : null"
        [class]="handleClasses()"
        (keydown)="onKeydown($event)"
      >
        <med-icon name="chevron-left" variant="mini" class="size-3.5" />
        <med-icon name="chevron-right" variant="mini" class="-ml-1.5 size-3.5" />
      </div>
    </div>
    @if (description(); as text) {
      <span class="sr-only" [id]="descriptionId">{{ text }}</span>
    }
  `,
})
export class ImageCompareComponent {
  /** Source of the top image, revealed left of the divider; optional with a `#before` template. */
  readonly beforeSrc = input<string | null>(null);
  /** Source of the bottom image, revealed right of the divider; optional with an `#after` template. */
  readonly afterSrc = input<string | null>(null);
  /** Description of the before image, used in the handle's description. */
  readonly beforeAlt = input('');
  /** Description of the after image, used in the handle's description. */
  readonly afterAlt = input('');
  /** Divider position, a percentage from 0 to 100; two-way bindable. */
  readonly position = model(50);
  /** Ignores pointer and keyboard input and removes the handle from the tab order. */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Amount the arrow keys move the position; PageUp and PageDown move 10 times as much. */
  readonly step = input(1, { transform: numberAttribute });
  /** Tab order of the handle. */
  readonly tabindex = input(0, { transform: numberAttribute });
  /** Accessible name of the handle, unless `ariaLabelledby` is set. */
  readonly handleAriaLabel = input('Comparison position');
  /** Id of an element that names the handle, replacing `handleAriaLabel`. */
  readonly ariaLabelledby = input<string | null>(null);
  /** `aria-valuetext` of the handle with `{value}` replaced, e.g. `'{value}% before'`; `null` (default) leaves it out. */
  readonly valueText = input<string | null>(null);
  /** Word introducing the before alt in the handle's description. */
  readonly beforeLabel = input('Before');
  /** Word introducing the after alt in the handle's description. */
  readonly afterLabel = input('After');
  /** Classes merged into the host. */
  readonly class = input('', { alias: 'class' });
  /** Classes merged into the handle. */
  readonly handleClass = input('');

  protected readonly beforeTemplate = computed(
    () => this.beforeNamed() ?? this.leftNamed() ?? null,
  );
  protected readonly afterTemplate = computed(() => this.afterNamed() ?? this.rightNamed() ?? null);
  private readonly beforeNamed = contentChild<TemplateRef<void>>('before');
  private readonly afterNamed = contentChild<TemplateRef<void>>('after');
  private readonly leftNamed = contentChild<TemplateRef<void>>('left');
  private readonly rightNamed = contentChild<TemplateRef<void>>('right');

  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly handleRef = viewChild.required<ElementRef<HTMLElement>>('handle');
  private readonly dragging = signal(false);
  /** Start of a touch whose direction is not decided yet; `ignored` once it turned vertical. */
  private touchStart: { x: number; y: number; ignored: boolean } | null = null;
  private readonly beforeFailedUrl = signal<string | null>(null);
  private readonly afterFailedUrl = signal<string | null>(null);
  protected readonly descriptionId = `med-image-compare-desc-${nextId++}`;
  protected readonly isDisabled = computed(() => this.disabled());
  /** Tracks the URL that failed, so a new source retries. */
  protected readonly beforeFailed = computed(
    () => !!this.beforeSrc() && this.beforeFailedUrl() === this.beforeSrc(),
  );
  protected readonly afterFailed = computed(
    () => !!this.afterSrc() && this.afterFailedUrl() === this.afterSrc(),
  );

  protected readonly containerClass = computed(() =>
    mergeClasses(
      'relative block overflow-hidden select-none touch-pan-y',
      this.isDisabled() ? 'pointer-events-none opacity-(--opacity-disabled)' : 'cursor-ew-resize',
      this.class(),
    ),
  );
  protected readonly handleClasses = computed(() =>
    mergeClasses(
      'absolute top-1/2 left-1/2 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-surface-0 text-surface-700 shadow-overlay-md',
      'focus-visible:outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-brand-500 dark:focus-visible:ring-brand-400',
      this.handleClass(),
    ),
  );

  protected readonly clipPath = computed(() => `inset(0 ${100 - this.position()}% 0 0)`);
  protected readonly ariaValueText = computed(() => {
    const template = this.valueText();
    return template === null ? null : template.replace(/\{value\}/g, String(this.position()));
  });
  protected readonly description = computed(() => {
    const parts: string[] = [];
    if (this.beforeAlt()) {
      parts.push(`${this.beforeLabel()}: ${this.beforeAlt()}.`);
    }
    if (this.afterAlt()) {
      parts.push(`${this.afterLabel()}: ${this.afterAlt()}.`);
    }
    return parts.length ? parts.join(' ') : null;
  });

  private clampToStep(value: number): number {
    const step = this.step();
    const stepped = Math.round(value / step) * step;
    return Math.min(100, Math.max(0, stepped));
  }

  private commitFromPointer(event: PointerEvent): void {
    const rect = this.elementRef.nativeElement.getBoundingClientRect();
    const ratio =
      rect.width === 0 ? 0 : Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    this.position.set(this.clampToStep(ratio * 100));
  }

  protected onPointerDown(event: PointerEvent): void {
    if (this.isDisabled()) {
      return;
    }
    if (event.pointerType === 'touch') {
      // Leave the default alone so the browser can still scroll the page vertically.
      this.touchStart = { x: event.clientX, y: event.clientY, ignored: false };
      return;
    }
    event.preventDefault();
    this.elementRef.nativeElement.setPointerCapture?.(event.pointerId);
    this.startDrag(event);
  }

  protected onPointerMove(event: PointerEvent): void {
    const start = this.touchStart;
    if (start && !start.ignored) {
      const dx = Math.abs(event.clientX - start.x);
      const dy = Math.abs(event.clientY - start.y);
      if (Math.max(dx, dy) < TOUCH_SLOP) {
        return;
      }
      if (dx > dy) {
        this.touchStart = null;
        this.startDrag(event);
      } else {
        start.ignored = true;
      }
      return;
    }
    if (!this.dragging()) {
      return;
    }
    this.commitFromPointer(event);
  }

  protected onPointerUp(event: PointerEvent): void {
    const start = this.touchStart;
    this.touchStart = null;
    if (start && !start.ignored && !this.isDisabled()) {
      // A tap: the touch lifted before it moved past the slop.
      this.startDrag(event);
    }
    this.dragging.set(false);
  }

  protected onMouseDown(event: MouseEvent): void {
    // After a tap the browser emulates a mousedown, which would move focus from the handle to the body.
    if (!this.isDisabled()) {
      event.preventDefault();
    }
  }

  protected onPointerCancel(): void {
    this.touchStart = null;
    this.dragging.set(false);
  }

  private startDrag(event: PointerEvent): void {
    this.dragging.set(true);
    this.commitFromPointer(event);
    // Pointer down prevents the default, so the browser focuses nothing; focus the handle directly.
    this.handleRef().nativeElement.focus({ preventScroll: true });
  }

  protected onBeforeError(): void {
    this.beforeFailedUrl.set(this.beforeSrc());
  }

  protected onAfterError(): void {
    this.afterFailedUrl.set(this.afterSrc());
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (this.isDisabled()) {
      return;
    }
    const step = this.step();
    const moves: Record<string, () => number> = {
      ArrowRight: () => this.position() + step,
      ArrowUp: () => this.position() + step,
      ArrowLeft: () => this.position() - step,
      ArrowDown: () => this.position() - step,
      PageUp: () => this.position() + step * 10,
      PageDown: () => this.position() - step * 10,
      Home: () => 0,
      End: () => 100,
    };
    const move = moves[event.key];
    if (!move) {
      return;
    }
    event.preventDefault();
    // Home and End go to the exact ends, even when 100 is not a multiple of `step`.
    const edge = event.key === 'Home' ? 0 : event.key === 'End' ? 100 : null;
    this.position.set(edge ?? this.clampToStep(move()));
  }
}
