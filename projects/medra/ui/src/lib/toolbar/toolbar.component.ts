import { ChangeDetectionStrategy, Component, computed, contentChild, input } from '@angular/core';
import { mergeClasses } from '../utils/merge-classes';
import { ToolbarCenterDirective } from './toolbar.directives';

const START_CLASS = 'flex flex-1 flex-wrap items-center gap-2';
const CENTER_CLASS = 'flex flex-wrap items-center justify-center gap-2';
const END_CLASS = 'flex flex-1 flex-wrap items-center justify-end gap-2';

/**
 * Layout primitive (Tier 2): a header/action bar with three named
 * projection slots (`<div medToolbarStart>`/`medToolbarCenter`/`medToolbarEnd`).
 * `start`/`end` are equal `flex-1` siblings around `center` — the classic
 * "holy grail" trick, so `center` sits at true visual center regardless of
 * how wide `start`/`end` are, without measuring anything in JS. The whole
 * bar (and each slot individually) wraps on narrow viewports rather than
 * overflowing.
 *
 * **Regions**: the start and end regions are always rendered, since they keep
 * the centre centred and push end content to the end; the centre region is
 * rendered only when the toolbar has `medToolbarCenter` content, so a bar
 * without it carries no empty region. That content is found through
 * `ToolbarCenterDirective`, so import it wherever `medToolbarCenter` is used.
 * `startClass`, `centerClass` and `endClass` merge consumer classes into each
 * region (a `gap-6` replaces the default `gap-2`), and `class` styles the bar
 * itself.
 *
 * **Accessibility**: the bar is a `role="toolbar"` named by `ariaLabel`, or by
 * the element whose id is `ariaLabelledBy` (then it has no `aria-label`). It
 * has no `aria-orientation` and no roving tabindex: projected content can be
 * anything (buttons, inputs, whole components), so every control stays its own
 * stop in the normal Tab order, as in PrimeNG's Toolbar.
 */
@Component({
  selector: 'med-toolbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div
      [class]="toolbarClass()"
      role="toolbar"
      [attr.aria-label]="ariaLabelledBy() ? null : ariaLabel()"
      [attr.aria-labelledby]="ariaLabelledBy() || null"
    >
      <div [class]="startRegionClass()">
        <ng-content select="[medToolbarStart]" />
      </div>
      @if (hasCenter()) {
        <div [class]="centerRegionClass()">
          <ng-content select="[medToolbarCenter]" />
        </div>
      }
      <div [class]="endRegionClass()">
        <ng-content select="[medToolbarEnd]" />
      </div>
    </div>
  `,
})
export class ToolbarComponent {
  /** Accessible name of the toolbar; ignored while `ariaLabelledBy` is set. */
  readonly ariaLabel = input<string | null>(null);
  /** Id of the element that names the toolbar; replaces `ariaLabel`. */
  readonly ariaLabelledBy = input<string | null>(null);
  /** Classes merged into the bar. */
  readonly class = input('', { alias: 'class' });
  /** Classes merged into the start region, e.g. `gap-6` to replace its default gap. */
  readonly startClass = input('');
  /**
   * Classes merged into the centre region, which is rendered only with
   * `medToolbarCenter` content.
   */
  readonly centerClass = input('');
  /** Classes merged into the end region. */
  readonly endClass = input('');

  private readonly centerContent = contentChild(ToolbarCenterDirective);
  protected readonly hasCenter = computed(() => this.centerContent() !== undefined);

  protected readonly toolbarClass = computed(() =>
    mergeClasses(
      'flex flex-wrap items-center gap-2 rounded-lg border border-surface-200 bg-surface-0 p-2 dark:border-surface-700 dark:bg-surface-800',
      this.class(),
    ),
  );
  protected readonly startRegionClass = computed(() =>
    mergeClasses(START_CLASS, this.startClass()),
  );
  protected readonly centerRegionClass = computed(() =>
    mergeClasses(CENTER_CLASS, this.centerClass()),
  );
  protected readonly endRegionClass = computed(() => mergeClasses(END_CLASS, this.endClass()));
}
