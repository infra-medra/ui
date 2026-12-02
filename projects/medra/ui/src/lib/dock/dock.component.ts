import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  TemplateRef,
  computed,
  contentChild,
  inject,
  input,
  output,
  signal,
  viewChildren,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { IconComponent } from '../icon/icon.component';
import { InactiveLinkScopeDirective } from '../menu/inactive-link-scope.directive';
import { MenuRouterLinkDirective } from '../menu/menu-router-link.directive';
import { MenuItem } from '../menu/menu.types';
import { TooltipDirective, TooltipPosition } from '../tooltip/tooltip.directive';
import { mergeClasses } from '../utils/merge-classes';

/** The screen edge a dock stands against: `bottom` and `top` lay the items out in a row, `left` and `right` in a column. */
export type DockPosition = 'bottom' | 'top' | 'left' | 'right';

/** Context of the `#item` template: the item (`let-menuItem`) and its index among the rendered items (`let-i="index"`). */
export interface DockItemTemplateContext {
  $implicit: MenuItem;
  index: number;
}

/** Discrete magnify falloff by index-distance from the hovered item — center item largest, immediate neighbors smaller, then back to rest-scale. */
function scaleForDistance(distance: number): number {
  if (distance === 0) {
    return 1.5;
  }
  if (distance === 1) {
    return 1.25;
  }
  if (distance === 2) {
    return 1.1;
  }
  return 1;
}

/** Row or column layout, with the items aligned to the edge the dock stands against so they grow away from it. */
const POSITION_LAYOUT_CLASS: Record<DockPosition, string> = {
  bottom: 'items-end',
  top: 'items-start',
  left: 'flex-col items-start',
  right: 'flex-col items-end',
};

/** Transform origin of each item: magnification grows away from the dock's edge. */
const POSITION_ORIGIN_CLASS: Record<DockPosition, string> = {
  bottom: 'origin-bottom',
  top: 'origin-top',
  left: 'origin-left',
  right: 'origin-right',
};

/** Default tooltip side: away from the dock's edge, so the label is never hidden behind it. */
const POSITION_TOOLTIP_SIDE: Record<DockPosition, TooltipPosition> = {
  bottom: 'top',
  top: 'bottom',
  left: 'right',
  right: 'left',
};

/**
 * Dock primitive (Tier 4): a macOS-style bar of launchers that magnify near
 * the pointer. `items` reuses `MenuItem` — the same label/icon/command/disabled
 * shape Menu, SplitButton and ContextMenu share.
 *
 * **Positions.** `position` names the screen edge the dock stands against:
 * `bottom` (default) and `top` lay the items out in a row
 * (`aria-orientation="horizontal"`), `left` and `right` stack them in a column
 * (`aria-orientation="vertical"`). Items stay aligned to that edge and grow
 * away from it.
 *
 * **Magnification is index-distance-based, not pixel-distance/Gaussian**:
 * each item reports its index as "hovered" on `pointerenter` (or keyboard
 * focus), and every item scales off `|its index - hoveredIndex|` through a
 * small discrete falloff table. The classic macOS effect follows the real
 * cursor distance for a continuous wave — this approximation needs no
 * `getBoundingClientRect()` calls or container-wide `pointermove` listener,
 * and reads just as "a dock" at normal icon counts and spacing.
 *
 * **Items.** An item with `routerLink` renders as a Router link (through
 * `provideMedraMenuRouterLinks()`, never marked as the current page), an item
 * with `url` as an `<a href>`; both carry `target` only when the item has one
 * and run the item's `command` on click. Any other item, and a disabled link
 * item, is a `<button>` (disabled when the item is). Items with
 * `visible: false` are not rendered.
 *
 * **Tooltips.** Each item shows its label in a `medTooltip`, on the side away
 * from the dock's edge (`top` for a bottom dock, `bottom` for a top dock,
 * `right` for a left dock, `left` for a right dock); `tooltipPosition`
 * overrides that side.
 *
 * **Accessibility.** The host is a `role="toolbar"` named by `ariaLabel`, or by
 * the element `ariaLabelledBy` references (then without `aria-label`). It has a
 * single Tab stop (APG roving tabindex): the arrow keys move between enabled
 * items with wrap in any orientation, Home/End jump to the ends, Enter and
 * Space activate an item, links included. `dockFocus` emits when focus enters
 * the dock from outside and `dockBlur` when it leaves, not on moves between
 * items.
 *
 * **The host itself is the dock pill** (no separate wrapper `<div>`):
 * Angular applies a consumer's *static* `class="..."` attribute to a
 * component's host natively, in addition to whatever the component does
 * with its own aliased `class` input — see `ScrollPanel`'s own doc for the
 * full reasoning, and why folding the visible box into the host is the fix.
 *
 * **`#item`**: a named `TemplateRef<DockItemTemplateContext>` slot that
 * replaces each item's default icon, receiving the item (`let-menuItem`) and
 * its index (`let-i="index"`). The button or link around it stays the dock's.
 */
@Component({
  selector: 'med-dock',
  standalone: true,
  imports: [
    IconComponent,
    TooltipDirective,
    NgTemplateOutlet,
    InactiveLinkScopeDirective,
    MenuRouterLinkDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'listClass()',
    role: 'toolbar',
    '[attr.aria-orientation]': 'orientation()',
    '[attr.aria-label]': 'ariaLabelledBy() ? null : ariaLabel()',
    '[attr.aria-labelledby]': 'ariaLabelledBy()',
    '(pointerleave)': 'onLeave()',
    '(focusin)': 'onFocusIn($event)',
    '(focusout)': 'onFocusOut($event)',
  },
  template: `
    @for (item of visibleItems(); track $index; let i = $index) {
      @if (item.routerLink !== undefined && !item.disabled) {
        <a
          #itemButton
          medInactiveLinkScope
          [medMenuRouterLink]="item"
          [attr.target]="item.target ?? null"
          [class]="itemClass()"
          [style.transform]="'scale(' + scaleFor(i) + ')'"
          [tabIndex]="tabIndexFor(item, i)"
          [attr.aria-label]="item.label"
          [medTooltip]="item.label ?? ''"
          [tooltipPosition]="tooltipSide()"
          [tooltipDisabled]="!item.label"
          (pointerenter)="hoveredIndex.set(i)"
          (focus)="onFocus(i)"
          (blur)="onBlur()"
          (click)="onActivate(item)"
          (keydown)="onKeydown($event, i)"
        >
          <ng-container *ngTemplateOutlet="itemContent; context: { $implicit: item, index: i }" />
        </a>
      } @else if (item.url && !item.disabled) {
        <a
          #itemButton
          [href]="item.url"
          [attr.target]="item.target ?? null"
          [class]="itemClass()"
          [style.transform]="'scale(' + scaleFor(i) + ')'"
          [tabIndex]="tabIndexFor(item, i)"
          [attr.aria-label]="item.label"
          [medTooltip]="item.label ?? ''"
          [tooltipPosition]="tooltipSide()"
          [tooltipDisabled]="!item.label"
          (pointerenter)="hoveredIndex.set(i)"
          (focus)="onFocus(i)"
          (blur)="onBlur()"
          (click)="onActivate(item)"
          (keydown)="onKeydown($event, i)"
        >
          <ng-container *ngTemplateOutlet="itemContent; context: { $implicit: item, index: i }" />
        </a>
      } @else {
        <button
          #itemButton
          type="button"
          [class]="itemClass()"
          [style.transform]="'scale(' + scaleFor(i) + ')'"
          [disabled]="item.disabled ?? false"
          [tabIndex]="tabIndexFor(item, i)"
          [attr.aria-label]="item.label"
          [medTooltip]="item.label ?? ''"
          [tooltipPosition]="tooltipSide()"
          [tooltipDisabled]="!item.label"
          (pointerenter)="hoveredIndex.set(i)"
          (focus)="onFocus(i)"
          (blur)="onBlur()"
          (click)="onActivate(item)"
          (keydown)="onKeydown($event, i)"
        >
          <ng-container *ngTemplateOutlet="itemContent; context: { $implicit: item, index: i }" />
        </button>
      }
    }
    <ng-template #itemContent let-item let-index="index">
      @if (itemTemplate(); as tpl) {
        <ng-container *ngTemplateOutlet="tpl; context: { $implicit: item, index }" />
      } @else {
        <med-icon [name]="item.icon ?? ''" class="size-6" />
      }
    </ng-template>
  `,
})
export class DockComponent {
  readonly items = input<readonly MenuItem[]>([]);
  /** Screen edge the dock stands against: `bottom` (default) and `top` lay the items out in a row, `left` and `right` in a column. */
  readonly position = input<DockPosition>('bottom');
  /** Defaults are English — see roadmap/decisoes-produto.md, Phase 2, "i18n support". */
  readonly ariaLabel = input('Dock');
  /** Id of an element that names the toolbar; when set, it replaces `ariaLabel`. */
  readonly ariaLabelledBy = input<string | null>(null);
  /** Side of each item's tooltip; `null` (default) opens it away from the dock's edge. */
  readonly tooltipPosition = input<TooltipPosition | null>(null);
  readonly class = input('', { alias: 'class' });

  /** Emits when focus enters the dock from outside it. */
  readonly dockFocus = output<FocusEvent>();
  /** Emits when focus leaves the dock. */
  readonly dockBlur = output<FocusEvent>();

  protected readonly itemTemplate = contentChild<TemplateRef<DockItemTemplateContext>>('item');

  protected readonly hoveredIndex = signal<number | null>(null);

  /** ARIA APG toolbar pattern: one tab stop for the whole `role="toolbar"`, Arrow keys roving-focus between items. */
  private readonly rovingIndex = signal(0);

  private readonly itemButtons = viewChildren<ElementRef<HTMLElement>>('itemButton');

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected readonly visibleItems = computed(() =>
    this.items().filter((item) => item.visible !== false),
  );

  protected readonly orientation = computed(() =>
    this.position() === 'left' || this.position() === 'right' ? 'vertical' : 'horizontal',
  );

  protected readonly tooltipSide = computed(
    () => this.tooltipPosition() ?? POSITION_TOOLTIP_SIDE[this.position()],
  );

  protected readonly listClass = computed(() =>
    mergeClasses(
      'inline-flex gap-1 rounded-2xl border border-surface-200 bg-surface-0/80 p-2 shadow-overlay-lg backdrop-blur-sm dark:border-surface-700 dark:bg-surface-800/80',
      POSITION_LAYOUT_CLASS[this.position()],
      this.class(),
    ),
  );

  protected readonly itemClass = computed(() =>
    mergeClasses(
      'flex items-center justify-center rounded-xl p-2 text-surface-700 transition-transform duration-(--transition-duration-fast) ease-out dark:text-surface-200',
      'hover:bg-surface-100 dark:hover:bg-surface-700',
      'focus-visible:outline-none focus-visible:ring-(--focus-ring-width) focus-visible:ring-offset-(--focus-ring-offset) focus-visible:ring-brand-500 dark:focus-visible:ring-brand-400',
      'disabled:pointer-events-none disabled:opacity-(--opacity-disabled)',
      POSITION_ORIGIN_CLASS[this.position()],
    ),
  );

  protected scaleFor(index: number): number {
    const hovered = this.hoveredIndex();
    return hovered === null ? 1 : scaleForDistance(Math.abs(index - hovered));
  }

  protected onLeave(): void {
    this.hoveredIndex.set(null);
  }

  /** Focusing an item (Tab, or a roving-tabindex Arrow move) both magnifies it and makes it the toolbar's single tab stop. */
  protected onFocus(index: number): void {
    this.hoveredIndex.set(index);
    this.rovingIndex.set(index);
  }

  /** Same magnify-reset as pointer leave, but for keyboard focus moving off an item — keeps the two input modalities visually consistent. */
  protected onBlur(): void {
    this.hoveredIndex.set(null);
  }

  /** `focusin` bubbles from every item; only a focus coming from outside the dock is a `dockFocus`. */
  protected onFocusIn(event: FocusEvent): void {
    if (!this.contains(event.relatedTarget)) {
      this.dockFocus.emit(event);
    }
  }

  /** `focusout` bubbles from every item; only a focus going outside the dock is a `dockBlur`. */
  protected onFocusOut(event: FocusEvent): void {
    if (!this.contains(event.relatedTarget)) {
      this.dockBlur.emit(event);
    }
  }

  protected onActivate(item: MenuItem): void {
    if (item.disabled) {
      return;
    }
    item.command?.();
  }

  /** ARIA APG toolbar roving tabindex: only the current roving item is in the Tab order (`0`); every other enabled item is `-1` and reachable via Arrow keys instead. */
  protected tabIndexFor(item: MenuItem, index: number): number {
    if (item.disabled) {
      return -1;
    }
    return this.effectiveRovingIndex() === index ? 0 : -1;
  }

  /** Falls back to the first enabled item if the last-focused one became disabled (e.g. `items` changed under the toolbar). */
  private effectiveRovingIndex(): number {
    const items = this.visibleItems();
    const current = this.rovingIndex();
    if (items[current] && !items[current].disabled) {
      return current;
    }
    const firstEnabled = items.findIndex((it) => !it.disabled);
    return firstEnabled === -1 ? 0 : firstEnabled;
  }

  protected onKeydown(event: KeyboardEvent, currentIndex: number): void {
    if (event.key === ' ' && event.currentTarget instanceof HTMLAnchorElement) {
      // A link has no native Space activation; give link items the same keys as button items.
      event.preventDefault();
      event.currentTarget.click();
      return;
    }

    const items = this.visibleItems();
    const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i !== -1);
    if (enabled.length === 0) {
      return;
    }

    const position = enabled.indexOf(currentIndex);
    let targetIndex: number | null = null;
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault();
        targetIndex = enabled[(position + 1 + enabled.length) % enabled.length];
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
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
      this.itemButtons()[targetIndex]?.nativeElement.focus();
    }
  }

  private contains(target: EventTarget | null): boolean {
    return target instanceof Node && this.host.contains(target);
  }
}
