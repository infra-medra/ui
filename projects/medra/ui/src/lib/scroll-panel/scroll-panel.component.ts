import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
} from '@angular/core';
import { mergeClasses } from '../utils/merge-classes';

/** Keys that scroll the panel by `step`, as `[axis, direction]`. */
const STEP_KEYS: Record<string, ['top' | 'left', 1 | -1]> = {
  ArrowDown: ['top', 1],
  ArrowUp: ['top', -1],
  ArrowRight: ['left', 1],
  ArrowLeft: ['left', -1],
};

/**
 * Scrollable container primitive (Tier 3): a themed replacement for a plain `overflow-auto` box.
 * The host itself is the scrollable viewport, so a consumer's `class` (e.g. `max-h-40`) sizes the
 * very element that scrolls.
 *
 * **Native scrollbar**: the browser's own scrollbar is styled with `scrollbar-color` (Firefox) and
 * `::-webkit-scrollbar` (Chromium and WebKit) instead of being replaced by synthetic bars, so wheel,
 * touch, momentum, dragging and assistive technology keep their native behavior. Its thumb color
 * and thickness come from the `--med-scrollbar-thumb` and `--med-scrollbar-size` custom properties,
 * which the host sets to surface tokens (with a dark-mode thumb). Override the thumb with a class
 * pair that covers both modes, such as `[--med-scrollbar-thumb:var(--color-brand-600)]
 * dark:[--med-scrollbar-thumb:var(--color-brand-400)]` (a class without `dark:` leaves the dark
 * default in place), or with `style`, which wins in both modes. Firefox only knows `thin`
 * and `auto` widths, so the size applies to Chromium and WebKit.
 *
 * **Keyboard and name**: the host has `tabindex="0"` and `role="region"`, so a panel without
 * focusable content can still be reached and scrolled from the keyboard (WCAG 2.1.1). Name it with
 * `ariaLabel`, or with `ariaLabelledBy` pointing at a visible heading, in which case it has no
 * `aria-label`. The arrow keys, Page Up/Down, Home and End scroll natively; with `step` set, the
 * arrow keys scroll by `step` pixels on their axis instead. Keys typed in an editable element
 * inside the panel, keys held with Alt, Ctrl or Meta, and keys a nested element has already
 * handled (default-prevented) are never intercepted.
 *
 * **Methods**: `scrollTop(value)` scrolls to an offset, clamped to the scrollable range, and
 * `refresh()` re-clamps the current offset after the content shrinks. The native scrollbar never
 * needs refreshing itself: the browser keeps it in sync on every reflow.
 */
@Component({
  selector: 'med-scroll-panel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'viewportClass()',
    tabindex: '0',
    role: 'region',
    '[attr.aria-label]': 'ariaLabelledBy() ? null : ariaLabel()',
    '[attr.aria-labelledby]': 'ariaLabelledBy() || null',
    '(keydown)': 'onKeydown($event)',
  },
  template: `<ng-content />`,
})
export class ScrollPanelComponent {
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  /** Accessible name of the region; ignored while `ariaLabelledBy` is set. */
  readonly ariaLabel = input<string | null>(null);
  /** Id of the element that names the region; replaces `ariaLabel`. */
  readonly ariaLabelledBy = input<string | null>(null);
  /**
   * Pixels the arrow keys scroll by; `null`, or anything but a positive finite number, keeps the
   * browser's own key scrolling.
   */
  readonly step = input<number | null, number | null | undefined>(null, { transform: toStep });
  /** Classes merged into the panel, e.g. its height or `--med-scrollbar-*` overrides. */
  readonly class = input('', { alias: 'class' });

  /** Scrolls the viewport to `value`, clamped to the valid scroll range. */
  scrollTop(value: number): void {
    const el = this.elementRef.nativeElement;
    const max = el.scrollHeight - el.clientHeight;
    el.scrollTop = value > max ? max : value > 0 ? value : 0;
  }

  /** Re-validates the current scroll offset against the viewport bounds. */
  refresh(): void {
    const el = this.elementRef.nativeElement;
    const max = Math.max(0, el.scrollHeight - el.clientHeight);
    if (el.scrollTop > max) {
      el.scrollTop = max;
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    const step = this.step();
    const move = STEP_KEYS[event.key];
    if (
      step === null ||
      !move ||
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      isEditable(event.target)
    ) {
      return;
    }
    event.preventDefault();
    const el = this.elementRef.nativeElement;
    const [axis, direction] = move;
    if (axis === 'top') {
      el.scrollTop = clamp(el.scrollTop + direction * step, el.scrollHeight - el.clientHeight);
    } else {
      el.scrollLeft = clamp(el.scrollLeft + direction * step, el.scrollWidth - el.clientWidth);
    }
  }

  protected readonly viewportClass = computed(() =>
    mergeClasses(
      'block max-h-full overflow-auto',
      'focus-visible:outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-inset focus-visible:ring-brand-500 dark:focus-visible:ring-brand-400',
      '[--med-scrollbar-thumb:var(--color-surface-300)] dark:[--med-scrollbar-thumb:var(--color-surface-600)] [--med-scrollbar-size:0.5rem]',
      '[scrollbar-width:thin] [scrollbar-color:var(--med-scrollbar-thumb)_transparent]',
      '[&::-webkit-scrollbar]:w-(--med-scrollbar-size) [&::-webkit-scrollbar]:h-(--med-scrollbar-size)',
      '[&::-webkit-scrollbar-track]:bg-transparent',
      '[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-(--med-scrollbar-thumb)',
      this.class(),
    ),
  );
}

function toStep(value: number | null | undefined): number | null {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : null;
}

function clamp(value: number, max: number): number {
  return Math.min(Math.max(value, 0), Math.max(max, 0));
}

function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  return target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
}
