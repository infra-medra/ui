import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, TemplateRef, computed, input } from '@angular/core';
import { mergeClasses } from '../utils/merge-classes';

const PANEL_BASE_CLASS =
  'max-w-xs rounded-md bg-surface-900 px-2 py-1 text-xs text-surface-0 shadow-overlay-sm dark:bg-surface-700';

/**
 * Internal overlay content for `[medTooltip]` (not part of the public API).
 * Plain text via interpolation or a `TemplateRef` via `NgTemplateOutlet`
 * (never `innerHTML`, `M-03`). `panelClass` goes through `mergeClasses`, so a
 * class from the same Tailwind group as a base class replaces it: `max-w-*`,
 * `px-*`/`py-*`, `rounded-*`, `text-*` size or color, or `bg-*` in light mode
 * (the base `dark:bg-*` needs its own `dark:` class). A `w-*` width is still
 * capped by `max-w-xs` unless `max-w-none` or another `max-w-*` is passed too.
 */
@Component({
  selector: 'med-tooltip-panel',
  standalone: true,
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block', role: 'tooltip', '[id]': 'panelId()' },
  template: `
    <div [class]="classes()">
      @if (template(); as tpl) {
        <ng-container [ngTemplateOutlet]="tpl" />
      } @else {
        {{ text() }}
      }
    </div>
  `,
})
export class TooltipPanelComponent {
  readonly text = input<string | null>(null);
  readonly template = input<TemplateRef<unknown> | null>(null);
  readonly panelId = input.required<string>();
  readonly panelClass = input('');

  protected readonly classes = computed(() => mergeClasses(PANEL_BASE_CLASS, this.panelClass()));
}
