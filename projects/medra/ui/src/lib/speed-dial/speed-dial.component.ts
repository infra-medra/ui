import { DOCUMENT, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Renderer2,
  TemplateRef,
  afterRenderEffect,
  booleanAttribute,
  computed,
  contentChild,
  effect,
  inject,
  input,
  model,
  output,
  viewChild,
  viewChildren,
} from '@angular/core';
import { ButtonSeverity, buttonVariants } from '../button/button.styles';
import { IconComponent } from '../icon/icon.component';
import { InactiveLinkScopeDirective } from '../menu/inactive-link-scope.directive';
import { MenuRouterLinkDirective } from '../menu/menu-router-link.directive';
import { MenuItem } from '../menu/menu.types';
import { RippleDirective } from '../ripple/ripple.directive';
import { TooltipDirective, TooltipPosition } from '../tooltip/tooltip.directive';
import { mergeClasses } from '../utils/merge-classes';
import {
  DIRECTION_CLOSED_OFFSET_CLASS,
  DIRECTION_CONTAINER_CLASS,
  QUARTER_CIRCLE_START_ANGLE,
  SpeedDialDirection,
  SpeedDialStraightDirection,
  verticalDirection,
} from './speed-dial.styles';

export type SpeedDialType = 'linear' | 'circle' | 'semi-circle' | 'quarter-circle';

/** Context of the `#button` template, which replaces the main button's icon. */
export interface SpeedDialButtonContext {
  /** Whether the dial is open. */
  $implicit: boolean;
}

/** Context of the `#item` template, which replaces an action's icon. */
export interface SpeedDialItemContext {
  /** The action's item. */
  $implicit: MenuItem;
  /** Position of the action among the rendered ones. */
  index: number;
}

/** Start angle of a semi circle for each straight direction; it spans half a turn clockwise from it. */
const SEMI_CIRCLE_START_ANGLE: Record<SpeedDialStraightDirection, number> = {
  up: -Math.PI,
  down: 0,
  left: Math.PI / 2,
  right: -Math.PI / 2,
};

let nextSpeedDialId = 0;

/**
 * SpeedDial primitive (Tier 3): a round main button that reveals a set of smaller actions. `items`
 * reuses the flat `MenuItem` shape, without nested `items`.
 *
 * **Layouts.** `type` is `'linear'` (default), `'circle'`, `'semi-circle'` or `'quarter-circle'`,
 * with `radius` in pixels for the radial ones. `direction` is `up`, `down`, `left`, `right`, or a
 * diagonal (`up-left`, `up-right`, `down-left`, `down-right`): a diagonal places a quarter circle
 * between its two sides, a linear or semi-circle layout uses its vertical part, and a full circle
 * ignores the direction. Actions are always in the DOM and toggle between two transform/opacity
 * states, so opening and closing animate; `transitionDelay` staggers them by index.
 *
 * **Menu semantics.** The main button has `aria-haspopup="menu"`, `aria-expanded` and
 * `aria-controls` pointing at the actions' own `role="menu"` element, which the main button labels;
 * each action is a `menuitem` named by its label. The main button's name is `toggleLabel`, or the
 * element `ariaLabelledBy` points at. While open, every enabled action is a Tab stop, and
 * ArrowDown/ArrowRight and ArrowUp/ArrowLeft move between them with wrap, Home/End jump to the ends
 * and Escape closes. Opening focuses the first enabled action; closing returns focus to the main
 * button, except after an outside press.
 *
 * **Closing.** The dial closes from its main button, an action, Escape, the `mask` backdrop, and, with
 * `hideOnClickOutside` (default `true`), a pointer press anywhere outside it, which leaves focus where
 * the user pressed.
 *
 * **Actions.** An item with `routerLink` is a Router link through `provideMedraMenuRouterLinks()`
 * from `@medra.dev/ui/router`, never marked as the current page; an item with `url` is a plain link
 * with its `target`. Both still run `command`, emit `itemSelect` and close the dial. An item with
 * `visible: false` is not rendered. With `tooltipPosition`, each action shows its label in a tooltip.
 *
 * **Templates and classes.** A `#button` template replaces the main button's icon, with `open` as its
 * context; an `#item` template replaces each action's icon, with the item and its `index`. The
 * buttons and links stay the component's. `buttonClass` and `maskClass` are merged onto the main
 * button and the backdrop. Without `hideIcon`, the icon turns 45 degrees while open unless
 * `rotateAnimation` is `false`.
 */
@Component({
  selector: 'med-speed-dial',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-block' },
  imports: [
    IconComponent,
    RippleDirective,
    NgTemplateOutlet,
    TooltipDirective,
    MenuRouterLinkDirective,
    InactiveLinkScopeDirective,
  ],
  template: `
    @if (open() && mask()) {
      <div [class]="maskClasses()" (click)="closeFromMask()"></div>
    }
    <div
      class="relative z-50 inline-flex items-center gap-2"
      [class]="containerDirectionClass()"
      (keydown)="onKeydown($event)"
    >
      <button
        #mainButton
        type="button"
        [id]="buttonId"
        [class]="mainButtonClass()"
        medRipple
        [medRippleDisabled]="effectiveDisabled()"
        [attr.aria-label]="ariaLabelledBy() ? null : toggleLabel()"
        [attr.aria-labelledby]="ariaLabelledBy() ?? null"
        aria-haspopup="menu"
        [attr.aria-expanded]="open()"
        [attr.aria-controls]="menuId"
        (click)="toggle()"
      >
        @if (buttonTemplate(); as template) {
          <ng-container *ngTemplateOutlet="template; context: { $implicit: open() }" />
        } @else {
          <med-icon [name]="activeIcon()" variant="mini" [class]="mainIconClass()" />
        }
      </button>
      <div [id]="menuId" role="menu" [attr.aria-labelledby]="buttonId" [class]="menuClass()">
        @for (item of visibleItems(); track $index; let i = $index) {
          @if (item.routerLink !== undefined && !item.disabled) {
            <a
              #itemButton
              role="menuitem"
              medInactiveLinkScope
              [medMenuRouterLink]="item"
              [attr.target]="item.target ?? null"
              [tabIndex]="open() ? 0 : -1"
              [attr.aria-label]="item.label"
              [class]="itemButtonClass()"
              [style.transform]="itemTransform(i)"
              [style.transition-delay.ms]="i * transitionDelay()"
              [medTooltip]="tooltipText(item)"
              [tooltipPosition]="tooltipPosition() ?? 'top'"
              [tooltipDisabled]="!tooltipPosition()"
              medRipple
              (click)="activate(item)"
            >
              <ng-container
                *ngTemplateOutlet="itemContent; context: { $implicit: item, index: i }"
              />
            </a>
          } @else if (item.url && !item.disabled) {
            <a
              #itemButton
              role="menuitem"
              [href]="item.url"
              [attr.target]="item.target ?? null"
              [tabIndex]="open() ? 0 : -1"
              [attr.aria-label]="item.label"
              [class]="itemButtonClass()"
              [style.transform]="itemTransform(i)"
              [style.transition-delay.ms]="i * transitionDelay()"
              [medTooltip]="tooltipText(item)"
              [tooltipPosition]="tooltipPosition() ?? 'top'"
              [tooltipDisabled]="!tooltipPosition()"
              medRipple
              (click)="activate(item)"
            >
              <ng-container
                *ngTemplateOutlet="itemContent; context: { $implicit: item, index: i }"
              />
            </a>
          } @else {
            <button
              #itemButton
              type="button"
              role="menuitem"
              [disabled]="item.disabled"
              [tabIndex]="open() ? 0 : -1"
              [attr.aria-label]="item.label"
              [class]="itemButtonClass()"
              [style.transform]="itemTransform(i)"
              [style.transition-delay.ms]="i * transitionDelay()"
              [medTooltip]="tooltipText(item)"
              [tooltipPosition]="tooltipPosition() ?? 'top'"
              [tooltipDisabled]="!tooltipPosition()"
              medRipple
              [medRippleDisabled]="!!item.disabled"
              (click)="activate(item)"
            >
              <ng-container
                *ngTemplateOutlet="itemContent; context: { $implicit: item, index: i }"
              />
            </button>
          }
        }
      </div>
    </div>
    <ng-template #itemContent let-item let-index="index">
      @if (itemTemplate(); as template) {
        <ng-container *ngTemplateOutlet="template; context: { $implicit: item, index }" />
      } @else if (item.icon) {
        <med-icon [name]="item.icon" variant="mini" class="size-4" />
      }
    </ng-template>
  `,
})
export class SpeedDialComponent {
  private readonly document = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);

  readonly items = input<readonly MenuItem[]>([]);
  readonly direction = input<SpeedDialDirection>('up');
  readonly severity = input<ButtonSeverity>('primary');
  readonly icon = input('fa-solid fa-plus');
  readonly disabled = input(false, { transform: booleanAttribute });
  /** A dark backdrop behind the open dial, closing it on click. */
  readonly mask = input(false, { transform: booleanAttribute });
  /** Classes merged onto the backdrop. Default: `''`. */
  readonly maskClass = input('');
  /** Classes merged onto the main button. Default: `''`. */
  readonly buttonClass = input('');
  /** Stagger, in ms, between each item's transition start (item `i` gets `i * transitionDelay`ms) — `0` (default) keeps every item animating in lockstep. */
  readonly transitionDelay = input(0);
  /** Layout geometry: `'linear'` (default) or radial (`'circle'`, `'semi-circle'`, `'quarter-circle'`). */
  readonly type = input<SpeedDialType>('linear');
  /** Radius in pixels for radial layouts (`circle`, `semi-circle`, `quarter-circle`). */
  readonly radius = input(80);
  /** Optional icon when closed (falls back to `icon`). */
  readonly showIcon = input<string | undefined>(undefined);
  /** Optional icon when open (falls back to `showIcon` / `icon`). */
  readonly hideIcon = input<string | undefined>(undefined);
  /** Without `hideIcon`, turns the icon 45 degrees while open. `false` keeps it still. Default: `true`. */
  readonly rotateAnimation = input(true, { transform: booleanAttribute });
  /** Closes an open dial on a pointer press outside it, leaving focus where the user pressed. Default: `true`. */
  readonly hideOnClickOutside = input(true, { transform: booleanAttribute });
  /** Shows each action's label in a tooltip at this side. Default: `null`, no tooltip. */
  readonly tooltipPosition = input<TooltipPosition | null>(null);
  /** Two-way bound open state. */
  readonly visible = model(false);
  protected readonly effectiveDisabled = computed(() => this.disabled());

  /** The main button's accessible name, unless `ariaLabelledBy` is set. Defaults are English — see roadmap/decisoes-produto.md, Phase 2, "i18n support". */
  readonly toggleLabel = input('Toggle actions');
  /** Id of an element that names the main button, used instead of `toggleLabel`. Default: `undefined`. */
  readonly ariaLabelledBy = input<string | undefined>(undefined);

  readonly itemSelect = output<MenuItem>();

  /** Replaces the main button's icon; the context is whether the dial is open. */
  readonly buttonTemplate = contentChild<TemplateRef<SpeedDialButtonContext>>('button');
  /** Replaces each action's icon; the context is the item and its index. */
  readonly itemTemplate = contentChild<TemplateRef<SpeedDialItemContext>>('item');

  protected readonly buttonId = `med-speed-dial-${nextSpeedDialId}-button`;
  protected readonly menuId = `med-speed-dial-${nextSpeedDialId++}-menu`;

  protected readonly open = this.visible;
  protected readonly isRadial = computed(() => this.type() !== 'linear');
  protected readonly visibleItems = computed(() =>
    this.items().filter((item) => item.visible !== false),
  );
  protected readonly activeIcon = computed(() =>
    this.open()
      ? (this.hideIcon() ?? this.showIcon() ?? this.icon())
      : (this.showIcon() ?? this.icon()),
  );

  private readonly mainButtonRef = viewChild.required<ElementRef<HTMLButtonElement>>('mainButton');
  private readonly itemButtonRefs = viewChildren<ElementRef<HTMLElement>>('itemButton');
  private wasOpen = false;
  /** `false` while a close came from an outside press, so focus stays where the user pressed. */
  private restoreFocus = true;

  constructor() {
    // `afterRenderEffect`, not a plain `effect()`, so the DOM has caught up with `open()` before a
    // `.focus()` call.
    afterRenderEffect(() => {
      const isOpen = this.open();
      if (isOpen === this.wasOpen) {
        return;
      }
      this.wasOpen = isOpen;
      if (isOpen) {
        this.focusItem(this.firstEnabledIndex());
      } else if (this.restoreFocus) {
        this.mainButtonRef().nativeElement.focus();
      }
      this.restoreFocus = true;
    });

    // Outside press: a capture listener, so a target that stops propagation still closes the dial.
    let removeListener: (() => void) | null = null;
    effect(() => {
      removeListener?.();
      removeListener = null;
      if (!this.open() || !this.hideOnClickOutside()) {
        return;
      }
      removeListener = this.renderer.listen(
        this.document,
        'pointerdown',
        (event: Event) => this.onDocumentPointerDown(event),
        { capture: true },
      );
    });
    inject(DestroyRef).onDestroy(() => removeListener?.());
  }

  protected readonly containerDirectionClass = computed(() =>
    this.isRadial()
      ? 'justify-center'
      : DIRECTION_CONTAINER_CLASS[verticalDirection(this.direction())],
  );

  /** The actions repeat the container's linear flow, or, radially, sit centred on the main button for their transforms. */
  protected readonly menuClass = computed(() =>
    this.isRadial()
      ? 'pointer-events-none absolute inset-0 flex items-center justify-center'
      : mergeClasses(
          'flex items-center gap-2',
          DIRECTION_CONTAINER_CLASS[verticalDirection(this.direction())],
        ),
  );

  protected readonly maskClasses = computed(() =>
    mergeClasses('fixed inset-0 z-40 bg-surface-950/50', this.maskClass()),
  );

  protected readonly mainButtonClass = computed(() =>
    mergeClasses(
      buttonVariants({
        severity: this.severity(),
        variant: 'filled',
        size: 'lg',
        pill: true,
        iconOnly: true,
      }),
      this.effectiveDisabled() ? 'pointer-events-none opacity-(--opacity-disabled)' : '',
      this.buttonClass(),
    ),
  );

  protected readonly mainIconClass = computed(() =>
    mergeClasses(
      'size-5 transition-transform duration-(--transition-duration-base)',
      this.open() && !this.hideIcon() && this.rotateAnimation() ? 'rotate-45' : '',
    ),
  );

  /**
   * `disabled:opacity-0` alongside the plain `opacity-0`, not just the latter alone: `buttonVariants`'
   * own base already carries `disabled:opacity-(--opacity-disabled)`, a `:disabled`-qualified rule
   * that beats a bare `opacity-0` on CSS specificity for an actually-disabled item button — closed
   * would otherwise still show a disabled item faintly. Matching the same `disabled:` prefix puts both
   * rules in the same tailwind-merge conflict group, so this one replaces the base's. Radial actions
   * take pointer events back from their `pointer-events-none` menu while open.
   */
  protected readonly itemButtonClass = computed(() => {
    const base = buttonVariants({
      severity: 'secondary',
      variant: 'filled',
      size: 'default',
      pill: true,
      iconOnly: true,
    });
    const radialClass = this.isRadial() ? 'absolute' : '';
    const closedOffset = this.isRadial()
      ? ''
      : DIRECTION_CLOSED_OFFSET_CLASS[verticalDirection(this.direction())];
    const visibility = this.open()
      ? 'pointer-events-auto scale-100 opacity-100'
      : `pointer-events-none scale-75 opacity-0 disabled:opacity-0 ${closedOffset}`;
    return mergeClasses(
      base,
      radialClass,
      'shadow-overlay-md transition-all duration-(--transition-duration-base)',
      visibility,
    );
  });

  protected tooltipText(item: MenuItem): string {
    return this.tooltipPosition() ? (item.label ?? '') : '';
  }

  protected itemTransform(index: number): string | null {
    const mode = this.type();
    if (mode === 'linear') {
      return null;
    }
    if (!this.open()) {
      return 'translate(0px, 0px) scale(0.75)';
    }
    const count = this.visibleItems().length;
    if (count === 0) {
      return null;
    }

    const r = this.radius();
    let angle: number;
    if (mode === 'circle') {
      angle = -Math.PI / 2 + (2 * Math.PI * index) / count;
    } else if (mode === 'semi-circle') {
      const step = count > 1 ? Math.PI / (count - 1) : 0;
      angle = SEMI_CIRCLE_START_ANGLE[verticalDirection(this.direction())] + step * index;
    } else {
      const step = count > 1 ? Math.PI / 2 / (count - 1) : 0;
      angle = QUARTER_CIRCLE_START_ANGLE[this.direction()] + step * index;
    }

    // `+ 0` turns a `-0` from rounding into `0`, so the transform never reads `-0px`.
    const x = Math.round(r * Math.cos(angle)) + 0;
    const y = Math.round(r * Math.sin(angle)) + 0;
    return `translate(${x}px, ${y}px)`;
  }

  protected toggle(): void {
    if (this.effectiveDisabled()) {
      return;
    }
    this.open.update((value) => !value);
  }

  protected closeFromMask(): void {
    this.open.set(false);
  }

  protected activate(item: MenuItem): void {
    if (item.disabled) {
      return;
    }
    item.command?.();
    this.itemSelect.emit(item);
    this.open.set(false);
  }

  private onDocumentPointerDown(event: Event): void {
    const target = event.target as Node | null;
    if (target && this.host.nativeElement.contains(target)) {
      return;
    }
    this.restoreFocus = false;
    this.open.set(false);
  }

  /**
   * Escape-to-close and arrow-key navigation between the actions, wrapping and skipping disabled
   * ones, the same roving model `SelectButtonComponent`/`TabsComponent` use.
   */
  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      if (this.open()) {
        event.preventDefault();
        this.open.set(false);
      }
      return;
    }
    if (!this.open()) {
      return;
    }

    const buttons = this.itemButtonRefs();
    const currentIndex = buttons.findIndex(
      (ref) => ref.nativeElement === this.document.activeElement,
    );
    if (currentIndex === -1) {
      return;
    }

    let targetIndex: number | null = null;
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault();
        targetIndex = this.nextEnabledIndex(currentIndex, 1);
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault();
        targetIndex = this.nextEnabledIndex(currentIndex, -1);
        break;
      case 'Home':
        event.preventDefault();
        targetIndex = this.firstEnabledIndex();
        break;
      case 'End':
        event.preventDefault();
        targetIndex = this.lastEnabledIndex();
        break;
    }

    if (targetIndex !== null) {
      this.focusItem(targetIndex);
    }
  }

  private focusItem(index: number): void {
    this.itemButtonRefs()[index]?.nativeElement.focus();
  }

  private enabledIndexes(): number[] {
    return this.visibleItems()
      .map((item, index) => (item.disabled ? -1 : index))
      .filter((index) => index !== -1);
  }

  private firstEnabledIndex(): number {
    return this.enabledIndexes()[0] ?? -1;
  }

  private lastEnabledIndex(): number {
    const enabled = this.enabledIndexes();
    return enabled[enabled.length - 1] ?? -1;
  }

  private nextEnabledIndex(fromIndex: number, step: 1 | -1): number | null {
    const enabled = this.enabledIndexes();
    if (enabled.length === 0) {
      return null;
    }
    const position = enabled.indexOf(fromIndex);
    const nextPosition =
      position === -1
        ? step === 1
          ? 0
          : enabled.length - 1
        : (position + step + enabled.length) % enabled.length;
    return enabled[nextPosition];
  }
}
