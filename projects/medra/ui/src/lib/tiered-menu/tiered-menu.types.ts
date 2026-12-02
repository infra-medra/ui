import { MenuItem } from '../menu/menu.types';

/** Same shape as `MenuItem`, but `items` can nest arbitrarily deep — unlike `MenubarItem`, which is deliberately capped at one dropdown level. */
export interface TieredMenuItem extends MenuItem {
  readonly items?: readonly TieredMenuItem[];
  /** Classes merged onto the item's row, replacing conflicting defaults (for example `text-danger-600` for a destructive action). */
  readonly class?: string;
}

/** Context of an item template rendered by the tiered menu panel (`ContextMenu`'s `contextMenuItemTemplate`). */
export interface TieredMenuItemContext {
  /** The item being rendered. */
  readonly $implicit: TieredMenuItem;
  /** Whether the item opens a submenu (it has child items). */
  readonly hasSubmenu: boolean;
}
