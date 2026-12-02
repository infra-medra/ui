import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { mergeClasses } from '../utils/merge-classes';
import { SplitterHost } from './splitter.tokens';
import { SplitterOrientation } from './splitter.types';

/**
 * The draggable bar between two panels of a `<med-splitter>`. It forwards
 * pointer, key and double-click input to the splitter through `SplitterHost`,
 * which owns the size math; the splitter pushes its layout `orientation`, the
 * preceding panel's size and `id`, and its own `disabled` back in.
 *
 * It follows the WAI-ARIA Window Splitter pattern: `role="separator"` with
 * `aria-orientation` set to the orientation of the line (`vertical` between
 * side-by-side panels), `aria-valuenow`/`aria-valuemin`/`aria-valuemax` for the
 * preceding panel's size, `aria-controls` referencing that panel and an
 * `aria-label` from `ariaLabel`. The arrow keys of the layout's axis step it,
 * Home and End move it to the preceding panel's limits, and a double-click
 * collapses or restores a `collapsible` neighbor.
 */
@Component({
  selector: 'med-splitter-gutter',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'separator',
    '[attr.aria-orientation]': 'separatorOrientation()',
    '[attr.aria-controls]': 'controls()',
    '[attr.aria-valuenow]': 'Math.round(valueNow())',
    'aria-valuemin': '0',
    'aria-valuemax': '100',
    '[attr.aria-label]': 'ariaLabel()',
    '[attr.tabindex]': 'isDisabled() ? -1 : 0',
    '[class]': 'gutterClass()',
    '(pointerdown)': 'onPointerDown($event)',
    '(pointermove)': 'onPointerMove($event)',
    '(pointerup)': 'onPointerUp($event)',
    '(pointercancel)': 'onPointerUp($event)',
    '(keydown)': 'onKeydown($event)',
    '(dblclick)': 'onDoubleClick()',
  },
  template: ``,
})
export class SplitterGutterComponent {
  private readonly host = inject(SplitterHost);
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  /** Takes this gutter out of the Tab order and makes it ignore input. */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Defaults are English — see roadmap/decisoes-produto.md, Phase 2, "i18n support". */
  readonly ariaLabel = input('Resize');
  /** Classes merged into the gutter, e.g. to change its thickness. */
  readonly class = input('', { alias: 'class' });

  /** Pushed in by `SplitterComponent`. */
  readonly orientation = signal<SplitterOrientation>('horizontal');
  readonly valueNow = signal(0);
  /** `id` of the panel before this gutter — pushed in by `SplitterComponent`. */
  readonly controls = signal<string | null>(null);
  /** The splitter's own `disabled` — pushed in by `SplitterComponent`. */
  readonly hostDisabled = signal(false);
  /** Disabled by its own `disabled` or by its splitter's. */
  protected readonly isDisabled = computed(() => this.disabled() || this.hostDisabled());
  /** The separator line runs across the layout axis: vertical between side-by-side panels. */
  protected readonly separatorOrientation = computed(() =>
    this.orientation() === 'horizontal' ? 'vertical' : 'horizontal',
  );

  protected readonly Math = Math;

  protected readonly gutterClass = computed(() =>
    mergeClasses(
      'shrink-0 touch-none bg-surface-200 transition-colors duration-(--transition-duration-base) hover:bg-brand-300 dark:bg-surface-700 dark:hover:bg-brand-600',
      'focus-visible:outline-none focus-visible:ring-(--focus-ring-width) focus-visible:ring-inset focus-visible:ring-brand-500 dark:focus-visible:ring-brand-400',
      this.orientation() === 'horizontal' ? 'w-1 cursor-col-resize' : 'h-1 cursor-row-resize',
      this.isDisabled() ? 'pointer-events-none opacity-(--opacity-disabled)' : '',
      this.class(),
    ),
  );

  protected onPointerDown(event: PointerEvent): void {
    if (this.isDisabled()) {
      return;
    }
    event.preventDefault();
    this.elementRef.nativeElement.setPointerCapture(event.pointerId);
    this.host.startResize(this, event);
  }

  protected onPointerMove(event: PointerEvent): void {
    if (this.isDisabled()) {
      return;
    }
    this.host.continueResize(this, event);
  }

  protected onPointerUp(_event: PointerEvent): void {
    this.host.endResize(this);
  }

  protected onDoubleClick(): void {
    if (this.isDisabled()) {
      return;
    }
    this.host.toggleCollapse(this);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (this.isDisabled()) {
      return;
    }
    const horizontal = this.orientation() === 'horizontal';
    let delta = 0;
    switch (event.key) {
      case 'ArrowRight':
        delta = horizontal ? 1 : 0;
        break;
      case 'ArrowLeft':
        delta = horizontal ? -1 : 0;
        break;
      case 'ArrowDown':
        delta = horizontal ? 0 : 1;
        break;
      case 'ArrowUp':
        delta = horizontal ? 0 : -1;
        break;
      case 'Home':
      case 'End':
        event.preventDefault();
        this.host.jumpResize(this, event.key === 'Home' ? 'min' : 'max');
        return;
      default:
        return;
    }
    if (delta === 0) {
      return;
    }
    event.preventDefault();
    this.host.stepResize(this, delta);
  }
}
