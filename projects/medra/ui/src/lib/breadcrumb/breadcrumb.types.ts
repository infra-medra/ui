import { MenuItemRouterLink } from '@medra.dev/ui/menu';

export interface BreadcrumbItem {
  readonly label: string;
  readonly url?: string;
  /**
   * An in-app route, as a path (`'/reports'`) or router commands (`['/reports', id]`), resolved
   * from the app root. Wins over `url`. The link's `href` comes from the Router, a plain left click
   * navigates without a page reload, and modified clicks are left to the browser. Needs
   * `provideMedraMenuRouterLinks()` from `@medra.dev/ui/router`, the same integration the menus
   * use; without it, rendering the item throws.
   */
  readonly routerLink?: MenuItemRouterLink;
  readonly icon?: string;
  readonly disabled?: boolean;
  readonly target?: string;
  /** Default `true` — `false` hides the item (and its separator) entirely. */
  readonly visible?: boolean;
  /** Classes merged onto the item's link or text, replacing conflicting defaults. */
  readonly class?: string;
}

/** `home()`'s own item shape — same fields as `BreadcrumbItem` but `label` is optional, since a home item is commonly icon-only. */
export interface BreadcrumbHomeItem extends Omit<BreadcrumbItem, 'label'> {
  readonly label?: string;
}

/** Context of the `#item` template. */
export interface BreadcrumbItemContext {
  /** The item being rendered. */
  readonly $implicit: BreadcrumbItem | BreadcrumbHomeItem;
  /** `true` only for the last visible item, the current page. */
  readonly current: boolean;
  /** `true` only for the `home` item. */
  readonly home: boolean;
}
