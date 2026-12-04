import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  TemplateRef,
  booleanAttribute,
  computed,
  input,
  model,
  signal,
  viewChildren,
} from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { InactiveLinkScopeDirective } from '../menu/inactive-link-scope.directive';
import { MenuRouterLinkDirective } from '../menu/menu-router-link.directive';
import { MenuItem } from '../menu/menu.types';
import { mergeClasses } from '../utils/merge-classes';
import { CONNECTOR_CLASS, StepState, stepCircleVariants } from './steps.styles';
import { StepItem, StepTemplateContext } from './steps.types';

// `length:` tells tailwind-merge the variable is a ring width, so it is not dropped as a conflict with the ring color.
const INTERACTIVE_STEP_CLASS =
  'flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-offset-(--focus-ring-offset) focus-visible:ring-brand-500 dark:focus-visible:ring-brand-400';

/**
 * Steps primitive (Tier 3): a horizontal progress/nav indicator — numbered
 * circles connected by a line, each labeled, `activeIndex` a `model()` for
 * `[(activeIndex)]` (same two-way-bindable convention Tabs already uses).
 *
 * **Roving-tabindex toolbar (Wave 2 fix — 2026-08-19):** every enabled step
 * used to be its own individually-tabbable button in plain document Tab
 * order (reasoned then as "more like independent breadcrumb links than a
 * composite control"). The Wave 2 audit flagged the total absence of
 * Arrow-key navigation against the ARIA APG expectation for a set of
 * focusable stops sharing a `role="toolbar"` container, so this now follows
 * the same roving-tabindex pattern `Dock`/`SelectButton` already use: one
 * step is the single Tab stop at a time, ArrowLeft/Right move the roving
 * stop between enabled steps with wraparound (Steps is horizontal-only, no
 * `orientation` input, so no ArrowUp/Down), Home/End jump to the first/last
 * enabled step, and a `disabled` step (rendered as a plain `<span>`, never a
 * `<button>`) is skipped automatically since it never enters the enabled
 * index list. Arrow keys only move focus, same as Dock — they don't
 * auto-activate a step the way a radiogroup's Arrow keys do; clicking (or
 * Enter/Space activating the focused button) is still what navigates
 * `activeIndex` there.
 *
 * `readonly` (default `false`) turns every step into a plain non-interactive
 * indicator — for read-only progress display (a shipping-status tracker) as
 * opposed to free navigation between already-known steps. Stepper reuses
 * this component unchanged for its own header row (`readonly` there tracks
 * its own `linear` input) rather than a second parallel step-indicator.
 *
 * **`stepTemplate`** replaces each step's circle and label, in interactive and plain steps alike,
 * with the item, its `index`, its `state` and `disabled` in the context; the step's button or span,
 * `aria-current`, the roving tabindex and the connector stay. An item's **`controls`** id is rendered
 * as `aria-controls` on its interactive step, which Stepper uses to point each step at its panel.
 *
 * **List structure.** While the list is a toolbar, each `<li>` has `role="none"`, so the toolbar's
 * children are the steps themselves; a read-only list keeps its list and list-item roles. Interactive
 * steps show the shared focus ring under `focus-visible`.
 *
 * **Router steps.** An enabled, interactive item with `routerLink` renders as an `<a>` through the
 * Router integration the menus use (`provideMedraMenuRouterLinks()` from `@medra.dev/ui/router`):
 * the Router builds the `href`, a plain click navigates without a page reload, and Ctrl/Cmd/Shift/Alt
 * clicks and an explicit `target` are left to the browser. A click that navigates in place also sets
 * `activeIndex`; one the browser opens elsewhere does not. Space activates it like a button step. It keeps the roving tabindex and `aria-controls`, and it is
 * never marked `aria-current="page"`: the active step comes from `activeIndex` alone, which the app
 * sets from its route where it needs to.
 *
 * **Item `class`** is merged onto the step's button, link or span through `mergeClasses`, so a plain
 * class replaces the matching default.
 */
@Component({
  selector: 'med-steps',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  imports: [IconComponent, NgTemplateOutlet, MenuRouterLinkDirective, InactiveLinkScopeDirective],
  template: `
    <nav [attr.aria-label]="ariaLabel()">
      <ol
        [class]="listClass()"
        [attr.role]="readonly() ? null : 'toolbar'"
        [attr.aria-label]="readonly() ? null : ariaLabel()"
      >
        @for (item of items(); track item.label + '-' + $index; let i = $index; let last = $last) {
          <li
            class="flex flex-1 items-center"
            [class.flex-none]="last"
            [attr.role]="readonly() ? null : 'none'"
          >
            @if (!readonly() && !item.disabled && item.routerLink !== undefined) {
              <a
                #stepButton
                medInactiveLinkScope
                [medMenuRouterLink]="routerItems()[i]!"
                [target]="item.target ?? null"
                [class]="interactiveClass(item)"
                [attr.aria-current]="i === activeIndex() ? 'step' : null"
                [attr.aria-controls]="item.controls ?? null"
                [tabIndex]="tabIndexFor(i)"
                (click)="onLinkClick($event, item, i)"
                (focus)="onFocus(i)"
                (keydown)="onKeydown($event, i)"
              >
                <ng-container *ngTemplateOutlet="stepContent; context: { item, i }" />
              </a>
            } @else if (!readonly() && !item.disabled) {
              <button
                #stepButton
                type="button"
                [class]="interactiveClass(item)"
                [attr.aria-current]="i === activeIndex() ? 'step' : null"
                [attr.aria-controls]="item.controls ?? null"
                [tabIndex]="tabIndexFor(i)"
                (click)="activeIndex.set(i)"
                (focus)="onFocus(i)"
                (keydown)="onKeydown($event, i)"
              >
                <ng-container *ngTemplateOutlet="stepContent; context: { item, i }" />
              </button>
            } @else {
              <span
                [class]="readonlyItemClass(item)"
                [attr.aria-current]="i === activeIndex() ? 'step' : null"
              >
                <ng-container *ngTemplateOutlet="stepContent; context: { item, i }" />
              </span>
            }
            @if (!last) {
              <span class="mx-3 h-0.5 flex-1" [class]="connectorClass(i)"></span>
            }
          </li>
        }
      </ol>
    </nav>
    <ng-template #stepContent let-item="item" let-i="i">
      @if (stepTemplate(); as template) {
        <ng-container *ngTemplateOutlet="template; context: templateContext(item, i)" />
      } @else {
        <span [class]="circleClass(i)">
          @if (stateOf(i) === 'completed') {
            <med-icon name="fa-solid fa-check" class="size-4" />
          } @else {
            {{ i + 1 }}
          }
        </span>
        <span [class]="labelClass(i)">{{ item.label }}</span>
      }
    </ng-template>
  `,
})
export class StepsComponent {
  readonly items = input<readonly StepItem[]>([]);
  readonly activeIndex = model(0);
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly ariaLabel = input('Progress');
  readonly class = input('', { alias: 'class' });
  /** Replaces each step's circle and label; the step's button or span, `aria-current` and connector stay. Default: `null`. */
  readonly stepTemplate = input<TemplateRef<StepTemplateContext> | null>(null);

  /** ARIA APG toolbar pattern: one tab stop for the whole `role="toolbar"`, Arrow keys roving-focus between enabled steps (Wave 2 fix — previously every enabled step was independently tabbable). */
  private readonly rovingIndex = signal(0);

  private readonly stepButtons = viewChildren<ElementRef<HTMLElement>>('stepButton');

  /** The `MenuItem` each router step's `medMenuRouterLink` reads, built once per item so the directive input stays stable; `null` for other steps. */
  protected readonly routerItems = computed<(MenuItem | null)[]>(() =>
    this.items().map((item) =>
      item.routerLink === undefined
        ? null
        : {
            label: item.label,
            routerLink: item.routerLink,
            target: item.target,
            disabled: item.disabled,
          },
    ),
  );

  protected readonly listClass = computed(() =>
    mergeClasses(
      'flex items-center',
      this.class()
        .split(/\s+/)
        .filter((token) => token && token !== 'block')
        .join(' '),
    ),
  );

  protected templateContext(item: StepItem, index: number): StepTemplateContext {
    return { $implicit: item, index, state: this.stateOf(index), disabled: !!item.disabled };
  }

  private enabledIndexes(): number[] {
    return this.items()
      .map((item, i) => (item.disabled ? -1 : i))
      .filter((i) => i !== -1);
  }

  /** Falls back to the active step (if enabled) or the first enabled step, e.g. after `items` changes under the toolbar. */
  private effectiveRovingIndex(): number {
    const enabled = this.enabledIndexes();
    if (enabled.length === 0) {
      return 0;
    }
    const current = this.rovingIndex();
    if (enabled.includes(current)) {
      return current;
    }
    const active = this.activeIndex();
    return enabled.includes(active) ? active : enabled[0];
  }

  /** Roving tabindex: only the current roving step is in the Tab order (`0`); every other enabled step is `-1` and reachable via Arrow keys instead. */
  protected tabIndexFor(index: number): number {
    return this.effectiveRovingIndex() === index ? 0 : -1;
  }

  /** Focusing a step (Tab, or a roving-tabindex Arrow move) makes it the toolbar's single tab stop. */
  protected onFocus(index: number): void {
    this.rovingIndex.set(index);
  }

  /** Selects a router step only when its link navigates in place, the same rule `medMenuRouterLink` follows; a click the browser opens elsewhere leaves the step unchanged. */
  protected onLinkClick(event: MouseEvent, item: StepItem, index: number): void {
    const modified =
      event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
    const elsewhere = !!item.target && item.target !== '_self';
    if (!modified && !elsewhere) {
      this.activeIndex.set(index);
    }
  }

  protected onKeydown(event: KeyboardEvent, currentIndex: number): void {
    const enabled = this.enabledIndexes();
    if (enabled.length === 0) {
      return;
    }

    if (event.key === ' ' && event.currentTarget instanceof HTMLAnchorElement) {
      // A link has no native Space activation; give a link step the same keys as a button step.
      event.preventDefault();
      event.currentTarget.click();
      return;
    }

    const position = enabled.indexOf(currentIndex);
    let targetIndex: number | null = null;
    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault();
        targetIndex = enabled[(position + 1 + enabled.length) % enabled.length];
        break;
      case 'ArrowLeft':
        event.preventDefault();
        targetIndex = enabled[(position - 1 + enabled.length) % enabled.length];
        break;
      case 'Home':
        event.preventDefault();
        targetIndex = enabled[0];
        break;
      case 'End':
        event.preventDefault();
        targetIndex = enabled[enabled.length - 1];
        break;
    }

    if (targetIndex !== null) {
      this.rovingIndex.set(targetIndex);
      const buttonPosition = enabled.indexOf(targetIndex);
      this.stepButtons()[buttonPosition]?.nativeElement.focus();
    }
  }

  protected stateOf(index: number): StepState {
    const active = this.activeIndex();
    return index < active ? 'completed' : index === active ? 'active' : 'upcoming';
  }

  protected circleClass(index: number): string {
    return stepCircleVariants({ state: this.stateOf(index) });
  }

  protected labelClass(index: number): string {
    return index === this.activeIndex()
      ? 'text-sm font-medium text-surface-900 dark:text-surface-50'
      : 'text-sm text-surface-500 dark:text-surface-400';
  }

  protected connectorClass(index: number): string {
    return CONNECTOR_CLASS[index < this.activeIndex() ? 'complete' : 'incomplete'];
  }

  protected interactiveClass(item: StepItem): string {
    return mergeClasses(INTERACTIVE_STEP_CLASS, item.class ?? '');
  }

  protected readonlyItemClass(item: StepItem): string {
    return mergeClasses(
      'flex items-center gap-2',
      item.disabled ? 'opacity-(--opacity-disabled)' : '',
      item.class ?? '',
    );
  }
}
