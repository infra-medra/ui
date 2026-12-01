import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  TemplateRef,
  computed,
  contentChild,
  inject,
  input,
  output,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { IconComponent } from '../icon/icon.component';
import { MED_MENU_LINK_STRATEGY, MenuLinkStrategy } from '../menu/menu-link';
import { MenuRouterLinkDirective } from '../menu/menu-router-link.directive';
import { MenuItem } from '../menu/menu.types';
import { mergeClasses } from '../utils/merge-classes';
import { BreadcrumbHomeItem, BreadcrumbItem, BreadcrumbItemContext } from './breadcrumb.types';

// `length:` tells tailwind-merge the variable is a ring width, so it is not dropped as a conflict with the ring color.
const FOCUS_RING_CLASS =
  'rounded-sm focus-visible:outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-offset-(--focus-ring-offset) focus-visible:ring-brand-500 dark:focus-visible:ring-brand-400';
const LINK_CLASS = `flex items-center gap-1 text-surface-500 hover:text-surface-700 hover:underline dark:text-surface-400 dark:hover:text-surface-200 ${FOCUS_RING_CLASS}`;
const CURRENT_CLASS = 'flex items-center gap-1 font-medium text-surface-900 dark:text-surface-50';
const DISABLED_CLASS = 'flex items-center gap-1 text-surface-400 dark:text-surface-500';

/** How a row renders: a Router link, a plain `href` link, or text (current page or disabled). */
type RowKind = 'router' | 'href' | 'text';

interface BreadcrumbRow {
  readonly item: BreadcrumbItem | BreadcrumbHomeItem;
  readonly kind: RowKind;
  readonly classes: string;
  readonly context: BreadcrumbItemContext;
  /** What `medMenuRouterLink` reads; only set for `'router'` rows. */
  readonly menuItem: MenuItem | null;
  readonly separator: boolean;
}

/**
 * The parent `MED_MENU_LINK_STRATEGY`, if any, with `isActive` always `false`: every breadcrumb link
 * is an ancestor of the current page, which only the last item, as text, marks with
 * `aria-current`, so `medMenuRouterLink` must never add its own `aria-current` or active colors.
 * Without a parent strategy it stays `null`, so the directive throws its configuration error.
 */
function breadcrumbLinkStrategy(): MenuLinkStrategy | null {
  const parent = inject(MED_MENU_LINK_STRATEGY, { optional: true, skipSelf: true });
  return parent
    ? {
        href: (link) => parent.href(link),
        navigate: (link) => parent.navigate(link),
        isActive: () => false,
      }
    : null;
}

/**
 * Internal: gives the `medMenuRouterLink` on the same `<a>` the breadcrumb's link strategy. It is
 * provided on the link element itself, not on the component, because a consumer's `#item` or
 * `#separator` template resolves its dependencies through `<med-breadcrumb>`, where even
 * `viewProviders` are visible to it, but never through this `<a>`.
 */
@Directive({
  selector: 'a[medBreadcrumbLinkScope]',
  standalone: true,
  providers: [{ provide: MED_MENU_LINK_STRATEGY, useFactory: breadcrumbLinkStrategy }],
})
class BreadcrumbLinkScopeDirective {}

/**
 * Breadcrumb primitive (Tier 1). Navigable items are real links, which work even without
 * JavaScript, and every enabled, non-last item's click emits `itemSelect` with `{ item, event }`.
 *
 * **Links.** An item with `url` renders `<a [href]>`; `target` forwards to the `<a target>`. An item
 * with `routerLink` (which wins over `url`) is a Router link through the same integration the menus
 * use, `provideMedraMenuRouterLinks()` from `@medra.dev/ui/router`: the Router builds the `href`, a
 * plain left click navigates without a page reload, Ctrl/Cmd/Shift/Alt clicks and an explicit
 * `target` are left to the browser, and rendering such an item without the provider throws. The
 * library itself does not depend on `@angular/router`. On a `routerLink` item, `itemSelect` is
 * emitted after the navigation has started, so calling `preventDefault()` in its handler does not
 * cancel it; on a `url` item it does. Links show the shared focus ring under `focus-visible`.
 *
 * **Current page.** The last visible item is always plain text with `aria-current="page"`, never a
 * link, whatever `url` or `routerLink` it has: it is the page the user is on. No link is ever marked
 * current, even when its route is active. Disabled items are text with `aria-disabled="true"`.
 *
 * **`home`** is a separate leading item (`BreadcrumbHomeItem`, the same shape as `BreadcrumbItem`
 * with an optional `label`, since a home item is usually icon-only). It gets the `'home'` icon when
 * it sets none and `homeAriaLabel` (default `'Home'`) as the link's accessible name. Its separator
 * only renders when at least one visible item follows.
 *
 * **`class`** on an item is merged onto its link or text through `mergeClasses`, so a plain class
 * replaces the matching default, such as the text color or font weight. Variant defaults such as
 * `hover:` and `dark:` colors stay unless the class sets those variants too.
 *
 * **`itemTemplate` (`<ng-template #item let-item let-current="current" let-home="home">`)**
 * replaces the icon and label *inside* each item, home included, while the component keeps the
 * `<a>`/`<span>` wrapper and its link, `aria-current` and `aria-disabled` semantics. The context is
 * `BreadcrumbItemContext`: the item, `current` (the last visible item) and `home` (the home item).
 *
 * **Separators.** `separatorTemplate` (`<ng-template #separator>`, no context) replaces the default
 * `chevron-right` icon between adjacent visible items. Every separator, default or custom, sits in
 * an `aria-hidden="true"` wrapper, so a text separator such as "/" is not read aloud.
 *
 * **`visible: false`** hides an item, and the separator before it, entirely.
 */
@Component({
  selector: 'med-breadcrumb',
  standalone: true,
  imports: [IconComponent, NgTemplateOutlet, MenuRouterLinkDirective, BreadcrumbLinkScopeDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <nav [attr.aria-label]="ariaLabel()">
      <ol [class]="listClass()">
        @for (row of rows(); track row.item) {
          <li class="flex items-center gap-1">
            @switch (row.kind) {
              @case ('router') {
                <a
                  medBreadcrumbLinkScope
                  [medMenuRouterLink]="row.menuItem!"
                  [target]="row.item.target ?? null"
                  [attr.aria-label]="row.context.home ? homeAriaLabel() : null"
                  [class]="row.classes"
                  (click)="itemSelect.emit({ item: row.item, event: $event })"
                >
                  <ng-container
                    [ngTemplateOutlet]="content"
                    [ngTemplateOutletContext]="{ $implicit: row }"
                  />
                </a>
              }
              @case ('href') {
                <a
                  [href]="row.item.url ?? null"
                  [target]="row.item.target ?? null"
                  [attr.aria-label]="row.context.home ? homeAriaLabel() : null"
                  [class]="row.classes"
                  (click)="itemSelect.emit({ item: row.item, event: $event })"
                >
                  <ng-container
                    [ngTemplateOutlet]="content"
                    [ngTemplateOutletContext]="{ $implicit: row }"
                  />
                </a>
              }
              @default {
                <span
                  [class]="row.classes"
                  [attr.aria-current]="row.context.current ? 'page' : null"
                  [attr.aria-disabled]="row.context.current ? null : 'true'"
                >
                  <ng-container
                    [ngTemplateOutlet]="content"
                    [ngTemplateOutletContext]="{ $implicit: row }"
                  />
                </span>
              }
            }
            @if (row.separator) {
              <span aria-hidden="true" class="flex items-center">
                @if (separatorTemplate(); as t) {
                  <ng-container [ngTemplateOutlet]="t" />
                } @else {
                  <med-icon
                    name="chevron-right"
                    variant="mini"
                    class="size-4 text-surface-300 dark:text-surface-600"
                  />
                }
              </span>
            }
          </li>
        }
      </ol>
    </nav>

    <ng-template #content let-row>
      @if (itemTemplate(); as t) {
        <ng-container [ngTemplateOutlet]="t" [ngTemplateOutletContext]="row.context" />
      } @else {
        @if (row.context.home ? (row.item.icon ?? 'home') : row.item.icon; as icon) {
          <med-icon [name]="icon" variant="mini" class="size-4" />
        }
        @if (row.item.label) {
          {{ row.item.label }}
        }
      }
    </ng-template>
  `,
})
export class BreadcrumbComponent {
  readonly items = input<readonly BreadcrumbItem[]>([]);
  readonly home = input<BreadcrumbHomeItem | null>(null);
  /** Default is English — see roadmap/decisoes-produto.md, Phase 2, "i18n support". */
  readonly ariaLabel = input('Breadcrumb');
  /** Accessible name for `home()` — needed since it's commonly icon-only. Default is English, see above. */
  readonly homeAriaLabel = input('Home');
  readonly class = input('', { alias: 'class' });

  readonly itemSelect = output<{ item: BreadcrumbItem | BreadcrumbHomeItem; event: MouseEvent }>();

  protected readonly itemTemplate = contentChild<string, TemplateRef<BreadcrumbItemContext>>(
    'item',
    {
      read: TemplateRef,
    },
  );
  protected readonly separatorTemplate = contentChild('separator', { read: TemplateRef });

  protected readonly listClass = computed(() =>
    mergeClasses('flex flex-wrap items-center gap-1 text-sm', this.class()),
  );
  /** `visible: false` items are filtered out before rendering, so "last" means the last *visible* item. */
  protected readonly visibleItems = computed(() =>
    this.items().filter((item) => item.visible ?? true),
  );

  protected readonly rows = computed<BreadcrumbRow[]>(() => {
    const items = this.visibleItems();
    const home = this.home();
    const rows: BreadcrumbRow[] = [];
    if (home) {
      rows.push(toRow(home, { home: true, current: false, separator: items.length > 0 }));
    }
    items.forEach((item, index) => {
      const last = index === items.length - 1;
      rows.push(toRow(item, { home: false, current: last, separator: !last }));
    });
    return rows;
  });
}

function toRow(
  item: BreadcrumbItem | BreadcrumbHomeItem,
  flags: { home: boolean; current: boolean; separator: boolean },
): BreadcrumbRow {
  const kind: RowKind =
    flags.current || item.disabled ? 'text' : item.routerLink !== undefined ? 'router' : 'href';
  const base = kind === 'text' ? (flags.current ? CURRENT_CLASS : DISABLED_CLASS) : LINK_CLASS;
  return {
    item,
    kind,
    classes: mergeClasses(base, item.class ?? ''),
    context: { $implicit: item, current: flags.current, home: flags.home },
    menuItem:
      kind === 'router'
        ? {
            label: item.label,
            routerLink: item.routerLink,
            target: item.target,
            disabled: item.disabled,
          }
        : null,
    separator: flags.separator,
  };
}
