import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  booleanAttribute,
  computed,
  contentChild,
  input,
  model,
  output,
} from '@angular/core';
import { ButtonDirective } from '../button/button.directive';
import { IconComponent } from '../icon/icon.component';
import { mergeClasses } from '../utils/merge-classes';
import { FieldsetLegendDirective } from './fieldset.directives';

let nextFieldsetId = 0;

/** Context of the `#toggleIcon` template: whether the fieldset is collapsed. */
export interface FieldsetToggleIconContext {
  $implicit: boolean;
  collapsed: boolean;
}

/**
 * Fieldset primitive (Tier 2): a real `<fieldset>` and `<legend>`, for grouping form controls,
 * optionally collapsible. The semantic elements matter here: a screen reader announces the group's
 * name as context for every control inside it, and `disabled` reaches every descendant control
 * through the browser's own `<fieldset disabled>`, with no logic of its own. The border cut in
 * around the legend is native `<legend>` rendering too.
 *
 * **Legend and name**: `legend` sets the legend text; `<span medFieldsetLegend>` replaces it with
 * rich content. Either one sits in a label element with an `id`, and the `<fieldset>` is named by
 * that label through `aria-labelledby`, so the group's name is the legend alone and never includes
 * the toggle button's Expand or Collapse label. Only the fieldset's own `medFieldsetLegend`
 * counts, so a nested fieldset's rich legend does not affect it; import the directive wherever it
 * is used.
 *
 * **Toggling**: with `toggleable`, a toggle button with `aria-expanded`, `aria-controls` and the
 * `expandLabel` or `collapseLabel` name sits in the legend, and the whole legend toggles on click:
 * a button click bubbles to the legend's single handler, so it never toggles twice. The content is
 * then a `role="region"` named by the legend label; a static fieldset's content adds no landmark.
 * An `<ng-template #toggleIcon let-collapsed>` replaces the default chevron. `collapsed` is a
 * two-way `model()`. A user toggle emits `beforeToggle` with the current value, then updates
 * `collapsed`, then emits `afterToggle` with the new value; a programmatic write to `collapsed`
 * emits neither. There is no expand/collapse animation: the content toggles its `hidden`
 * attribute.
 *
 * **Classes**: `legendClass` and `contentClass` merge consumer classes into the legend and the
 * content, and `class` styles the `<fieldset>` itself.
 */
@Component({
  selector: 'med-fieldset',
  standalone: true,
  imports: [ButtonDirective, IconComponent, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <fieldset [class]="fieldsetClass()" [disabled]="disabled()" [attr.aria-labelledby]="labelId">
      <legend [class]="legendElementClass()" (click)="toggleable() && toggle()">
        <span [id]="labelId">
          <ng-content select="[medFieldsetLegend]" />
          @if (!hasLegendSlot() && legend()) {
            {{ legend() }}
          }
        </span>
        @if (toggleable()) {
          <button
            medButton
            type="button"
            variant="text"
            severity="secondary"
            iconOnly
            class="size-6 p-1 align-middle"
            [attr.aria-expanded]="!collapsed()"
            [attr.aria-controls]="contentId"
            [attr.aria-label]="collapsed() ? expandLabel() : collapseLabel()"
          >
            @if (toggleIconTemplate(); as template) {
              <ng-container
                [ngTemplateOutlet]="template"
                [ngTemplateOutletContext]="{ $implicit: collapsed(), collapsed: collapsed() }"
              />
            } @else {
              <med-icon name="fa-solid fa-chevron-down" [class]="chevronClass()" />
            }
          </button>
        }
      </legend>
      <div
        [id]="contentId"
        [hidden]="collapsed()"
        [attr.role]="toggleable() ? 'region' : null"
        [attr.aria-labelledby]="toggleable() ? labelId : null"
        [class]="contentRegionClass()"
      >
        <ng-content />
      </div>
    </fieldset>
  `,
})
export class FieldsetComponent {
  /** Legend text; replaced by `medFieldsetLegend` content when the fieldset has it. */
  readonly legend = input('');
  /** Adds a toggle button to the legend and lets the legend collapse and expand the content. */
  readonly toggleable = input(false, { transform: booleanAttribute });
  /** Whether the content is collapsed; two-way bindable with `[(collapsed)]`. */
  readonly collapsed = model(false);
  /** Disables the native `<fieldset>`, and with it every form control inside. */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Defaults are English — see roadmap/decisoes-produto.md, Phase 2, "i18n support". */
  readonly expandLabel = input('Expand');
  /** Accessible name of the toggle button while the content is expanded. */
  readonly collapseLabel = input('Collapse');
  /** Classes merged into the `<fieldset>`. */
  readonly class = input('', { alias: 'class' });
  /** Classes merged into the legend. */
  readonly legendClass = input('');
  /** Classes merged into the content, whose default top padding is `pt-2`. */
  readonly contentClass = input('');
  /** Emits the current `collapsed` value right before a user toggle changes it. */
  readonly beforeToggle = output<boolean>();
  /** Emits the new `collapsed` value right after a user toggle. */
  readonly afterToggle = output<boolean>();

  private readonly fieldsetId = nextFieldsetId++;
  protected readonly contentId = `med-fieldset-content-${this.fieldsetId}`;
  protected readonly labelId = `med-fieldset-label-${this.fieldsetId}`;

  private readonly legendSlot = contentChild(FieldsetLegendDirective, { descendants: false });
  protected readonly hasLegendSlot = computed(() => !!this.legendSlot());
  /** `<ng-template #toggleIcon let-collapsed>`: replaces the toggle button's chevron. */
  protected readonly toggleIconTemplate = contentChild<TemplateRef<FieldsetToggleIconContext>>(
    'toggleIcon',
    { descendants: false },
  );

  protected readonly fieldsetClass = computed(() =>
    mergeClasses(
      'rounded-lg border border-surface-200 px-4 pb-4 dark:border-surface-700',
      this.class(),
    ),
  );
  protected readonly legendElementClass = computed(() =>
    mergeClasses(
      'flex items-center gap-1 px-2 text-sm font-semibold text-surface-900 dark:text-surface-50',
      this.toggleable() ? 'cursor-pointer select-none' : '',
      this.legendClass(),
    ),
  );
  protected readonly contentRegionClass = computed(() =>
    mergeClasses('pt-2 text-sm text-surface-700 dark:text-surface-200', this.contentClass()),
  );
  protected readonly chevronClass = computed(() =>
    mergeClasses(
      'transition-transform duration-(--transition-duration-base)',
      this.collapsed() ? '-rotate-90' : '',
    ),
  );

  protected toggle(): void {
    this.beforeToggle.emit(this.collapsed());
    this.collapsed.update((value) => !value);
    this.afterToggle.emit(this.collapsed());
  }
}
