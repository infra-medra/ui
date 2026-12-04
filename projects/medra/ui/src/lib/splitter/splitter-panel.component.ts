import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
  numberAttribute,
  signal,
} from '@angular/core';
import { mergeClasses } from '../utils/merge-classes';

let nextPanelId = 0;

/**
 * One panel of a `<med-splitter>`. Its size is set by the splitter through
 * `flexBasis`, which consumers do not set directly. `minSize` and `maxSize`
 * (percentages) clamp every drag and key on its neighboring gutters, and
 * `collapsible` lets a double-click on an adjacent gutter collapse it to 0%,
 * past `minSize`, and restore its earlier size. Its `id` is referenced by the
 * `aria-controls` of the gutter after it.
 */
@Component({
  selector: 'med-splitter-panel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'panelClass()', '[style.flex]': 'flexStyle()', '[id]': 'id()' },
  template: `<ng-content />`,
})
export class SplitterPanelComponent {
  /** Minimum size as a percentage of the splitter's main axis. */
  readonly minSize = input(5, { transform: numberAttribute });
  /** Maximum size as a percentage of the splitter's main axis. */
  readonly maxSize = input(100, { transform: numberAttribute });
  /** Opts this panel into collapsing to 0% (and restoring) via double-click on its adjacent gutter. */
  readonly collapsible = input(false, { transform: booleanAttribute });
  readonly class = input('', { alias: 'class' });

  /** Host `id`, referenced by the `aria-controls` of the gutter after this panel; generated when unset. */
  readonly id = input(`med-splitter-panel-${nextPanelId++}`);

  /** Percentage flex-basis, e.g. `'40%'` — pushed in by `SplitterComponent`. */
  readonly flexBasis = signal('0%');

  protected readonly flexStyle = computed(() => `0 0 ${this.flexBasis()}`);
  protected readonly panelClass = computed(() => mergeClasses('overflow-auto', this.class()));
}
