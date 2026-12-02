import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  TemplateRef,
  booleanAttribute,
  computed,
  contentChild,
  contentChildren,
  effect,
  input,
  model,
  output,
  signal,
  viewChildren,
} from '@angular/core';
import { ButtonDirective } from '../button/button.directive';
import { IconComponent } from '../icon/icon.component';
import { StepsComponent } from '../steps/steps.component';
import { CONNECTOR_CLASS, StepState, stepCircleVariants } from '../steps/steps.styles';
import { StepItem, StepTemplateContext } from '../steps/steps.types';
import { StepPanelComponent } from './step-panel.component';

/**
 * Stepper primitive (Tier 3): a wizard — reuses `<med-steps>` unchanged for
 * its own header row instead of a second parallel step-indicator (same
 * "reuse the shared internal panel" precedent ContextMenu/SplitButton
 * already established for `MenuPanelComponent`), plus Next/Back buttons and
 * one content panel per step (`<med-step-panel label="...">`, same
 * declared-content-children shape `<med-tab>` already uses inside
 * `<med-tabs>`).
 *
 * **`linear` maps onto `StepsComponent`'s existing per-item `disabled`, not its all-or-nothing
 * `readonly`**: "linear" wizards still let you click back to an already-visited step's header, they
 * just block jumping *ahead* of the current one — `readonly` on `<med-steps>` would block both
 * directions, so instead `linear` disables only the header items with an index greater than
 * `activeIndex`, going through the exact mechanism `StepsComponent` already had for a per-step
 * `disabled` state (an individual author-supplied `StepPanelComponent.disabled` still composes with
 * this normally — either reason disables that one header item).
 *
 * **Next/Back don't skip a `disabled` panel automatically** — advancing by
 * one step is exactly that, a step; if a consumer disables a specific
 * panel, that only blocks *jumping to it via the header*, the same
 * "disabled narrows one interaction, not every path to that state"
 * scope already accepted for `StepsComponent` itself.
 *
 * **`orientation: 'vertical'`**. `StepsComponent` itself
 * stays horizontal-only by its own explicit design (see that file's doc)
 * — its roving-tabindex toolbar and rendering are built entirely around a
 * single horizontal `<ol class="flex items-center">`, and it's used
 * standalone elsewhere in this library as a plain progress indicator, not
 * just as Stepper's header. So `'vertical'` doesn't reuse `<med-steps>` at
 * all: it renders its own vertical step column directly, reusing only
 * `StepsComponent`'s already-shared styling primitives
 * (`stepCircleVariants`/`CONNECTOR_CLASS` from `steps.styles.ts`) for a
 * visually identical circle/connector look, rotated onto the vertical
 * axis.
 *
 * **No per-step nested content**: every `<med-step-panel>` is a sibling projected into one shared
 * `<ng-content>` region regardless of position (`StepPanelComponent`'s own `[hidden]="!active()"`
 * already narrows that shared region down to just the current step, which is what makes horizontal
 * mode work with a single content area below the header row). Nesting each step's content directly
 * under its own header would be a breaking API change to how every existing consumer authors
 * panels. Vertical mode instead keeps that same single shared content area, now positioned beside
 * the vertical step rail — a side-rail wizard layout (steps in a column on one side, one active
 * panel's content in a pane on the other), itself a common, legitimate vertical-stepper shape.
 *
 * **Navigation from the panels, step template and panel links**. The stepper is exported as
 * `medStepper`, and `next()`/`back()` are public and behave like the Next and Back buttons, so a
 * panel's own buttons can drive it (`#stepper="medStepper"` with `showNavigation` false); `next()`
 * on the last step emits `completed`. A `#step` template placed directly inside the stepper
 * replaces each header step's circle and label in both orientations (passed to `<med-steps>` as
 * `stepTemplate` horizontally), with a `StepTemplateContext`; a `#step` inside a panel is ignored.
 * Each panel has a generated `panelId`, and each interactive header step references it with
 * `aria-controls`.
 *
 * **Vertical keyboard**: the vertical step column is a `role="toolbar"` with
 * `aria-orientation="vertical"` and a roving tabindex, the same pattern `<med-steps>` uses
 * horizontally. The single tab stop starts at the active step (or the first enabled one);
 * ArrowUp/ArrowDown move it between enabled steps with wraparound and Home/End jump to the first
 * and last, moving focus without changing `activeIndex`. Enter and Space activate the focused step.
 */
@Component({
  selector: 'med-stepper',
  exportAs: 'medStepper',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  imports: [StepsComponent, ButtonDirective, IconComponent, NgTemplateOutlet],
  template: `
    <div [class]="orientation() === 'vertical' ? 'flex gap-6' : ''">
      @if (orientation() === 'vertical') {
        <nav [attr.aria-label]="ariaLabel()">
          <ol
            class="flex flex-col"
            role="toolbar"
            aria-orientation="vertical"
            [attr.aria-label]="ariaLabel()"
          >
            @for (
              item of stepItems();
              track item.label + '-' + $index;
              let i = $index;
              let last = $last
            ) {
              <li class="relative pb-6 last:pb-0">
                @if (!last) {
                  <span
                    class="absolute top-8 left-4 -ml-px h-full w-0.5"
                    [class]="connectorClass(i)"
                  ></span>
                }
                @if (!item.disabled) {
                  <button
                    #verticalStep
                    type="button"
                    [class]="verticalButtonClass"
                    [attr.aria-current]="i === activeIndex() ? 'step' : null"
                    [attr.aria-controls]="item.controls ?? null"
                    [tabIndex]="verticalTabIndex(i)"
                    (click)="activeIndex.set(i)"
                    (focus)="verticalRovingIndex.set(i)"
                    (keydown)="onVerticalKeydown($event, i)"
                  >
                    <ng-container *ngTemplateOutlet="verticalStepContent; context: { item, i }" />
                  </button>
                } @else {
                  <span
                    class="relative flex items-center gap-3 opacity-(--opacity-disabled)"
                    [attr.aria-current]="i === activeIndex() ? 'step' : null"
                  >
                    <ng-container *ngTemplateOutlet="verticalStepContent; context: { item, i }" />
                  </span>
                }
              </li>
            }
          </ol>
        </nav>
      } @else {
        <med-steps
          [items]="stepItems()"
          [(activeIndex)]="activeIndex"
          [ariaLabel]="ariaLabel()"
          [stepTemplate]="stepTemplate() ?? null"
        />
      }
      <div [class]="orientation() === 'vertical' ? 'min-w-0 flex-1' : 'mt-4'">
        <ng-content />
      </div>
    </div>
    @if (showNavigation()) {
      <div class="mt-4 flex justify-between">
        <button
          medButton
          type="button"
          variant="outlined"
          severity="secondary"
          [disabled]="!canGoBack()"
          (click)="back()"
        >
          {{ backLabel() }}
        </button>
        <button medButton type="button" (click)="next()">
          {{ isLastStep() ? completeLabel() : nextLabel() }}
        </button>
      </div>
    }
    <ng-template #verticalStepContent let-item="item" let-i="i">
      @if (stepTemplate(); as template) {
        <ng-container *ngTemplateOutlet="template; context: templateContext(item, i)" />
      } @else {
        <span [class]="circleClass(i)">
          @if (stateOf(i) === 'completed') {
            <med-icon name="check" variant="mini" class="size-4" />
          } @else {
            {{ i + 1 }}
          }
        </span>
        <span [class]="verticalLabelClass(i)">{{ item.label }}</span>
      }
    </ng-template>
  `,
})
export class StepperComponent {
  readonly activeIndex = model(0);
  readonly linear = input(false, { transform: booleanAttribute });
  readonly showNavigation = input(true, { transform: booleanAttribute });
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');

  /** Defaults are English — see roadmap/decisoes-produto.md, Phase 2, "i18n support". */
  readonly ariaLabel = input('Stepper');
  readonly backLabel = input('Back');
  readonly nextLabel = input('Next');
  readonly completeLabel = input('Finish');

  /** Emitted instead of advancing when Next is clicked on the last step. */
  readonly completed = output<void>();

  protected readonly panels = contentChildren(StepPanelComponent);
  /**
   * `#step` template placed directly inside the stepper. It replaces each header step's circle and
   * label in both orientations; its context is a `StepTemplateContext` (the item as `$implicit`,
   * `index`, `state` and `disabled`). The step button, `aria-current` and keyboard handling stay the
   * stepper's. A `#step` inside a panel is not a header template.
   */
  protected readonly stepTemplate = contentChild<TemplateRef<StepTemplateContext>>('step', {
    descendants: false,
  });

  protected readonly stepItems = computed<StepItem[]>(() =>
    this.panels().map((panel, i) => ({
      label: panel.label(),
      disabled: panel.disabled() || (this.linear() && i > this.activeIndex()),
      controls: panel.panelId,
    })),
  );

  protected readonly verticalButtonClass =
    'relative flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-brand-500 dark:focus-visible:ring-brand-400';
  /** The vertical toolbar's single tab stop, set by focus; see `effectiveVerticalRovingIndex()`. */
  protected readonly verticalRovingIndex = signal<number | null>(null);
  private readonly verticalSteps = viewChildren<ElementRef<HTMLButtonElement>>('verticalStep');

  protected readonly isLastStep = computed(() => this.activeIndex() === this.panels().length - 1);
  protected readonly canGoBack = computed(() => this.activeIndex() > 0);

  /** Vertical mode's own step column — reuses `StepsComponent`'s shared styling primitives directly rather than `<med-steps>` itself, see class doc. */
  protected stateOf(index: number): StepState {
    const active = this.activeIndex();
    return index < active ? 'completed' : index === active ? 'active' : 'upcoming';
  }

  private enabledIndexes(): number[] {
    return this.stepItems()
      .map((item, i) => (item.disabled ? -1 : i))
      .filter((i) => i !== -1);
  }

  /** The focused step if it is still enabled, otherwise the active step, otherwise the first enabled one. */
  private effectiveVerticalRovingIndex(): number {
    const enabled = this.enabledIndexes();
    const focused = this.verticalRovingIndex();
    if (focused !== null && enabled.includes(focused)) {
      return focused;
    }
    const active = this.activeIndex();
    return enabled.includes(active) ? active : (enabled[0] ?? 0);
  }

  protected verticalTabIndex(index: number): number {
    return this.effectiveVerticalRovingIndex() === index ? 0 : -1;
  }

  /** ArrowUp/ArrowDown (wrapping) and Home/End move focus between enabled steps without activating one. */
  protected onVerticalKeydown(event: KeyboardEvent, current: number): void {
    const enabled = this.enabledIndexes();
    const position = enabled.indexOf(current);
    if (position === -1) {
      return;
    }
    let target: number;
    switch (event.key) {
      case 'ArrowDown':
        target = enabled[(position + 1) % enabled.length];
        break;
      case 'ArrowUp':
        target = enabled[(position - 1 + enabled.length) % enabled.length];
        break;
      case 'Home':
        target = enabled[0];
        break;
      case 'End':
        target = enabled[enabled.length - 1];
        break;
      default:
        return;
    }
    event.preventDefault();
    this.verticalRovingIndex.set(target);
    // Buttons exist only for enabled steps, so the target's button is found by its enabled position.
    this.verticalSteps()[enabled.indexOf(target)]?.nativeElement.focus();
  }

  protected templateContext(item: StepItem, index: number): StepTemplateContext {
    return { $implicit: item, index, state: this.stateOf(index), disabled: !!item.disabled };
  }

  protected circleClass(index: number): string {
    return stepCircleVariants({ state: this.stateOf(index) });
  }

  protected connectorClass(index: number): string {
    return CONNECTOR_CLASS[index < this.activeIndex() ? 'complete' : 'incomplete'];
  }

  protected verticalLabelClass(index: number): string {
    return index === this.activeIndex()
      ? 'text-sm font-medium text-surface-900 dark:text-surface-50'
      : 'text-sm text-surface-500 dark:text-surface-400';
  }

  constructor() {
    effect(() => {
      const panels = this.panels();
      const active = this.activeIndex();
      panels.forEach((panel, i) => panel.active.set(i === active));
    });
  }

  /** Goes back one step, like the Back button; does nothing on the first step. */
  back(): void {
    if (this.canGoBack()) {
      this.activeIndex.update((i) => i - 1);
    }
  }

  /** Advances one step, like the Next button; on the last step it emits `completed` instead. */
  next(): void {
    if (this.isLastStep()) {
      this.completed.emit();
      return;
    }
    this.activeIndex.update((i) => i + 1);
  }
}
