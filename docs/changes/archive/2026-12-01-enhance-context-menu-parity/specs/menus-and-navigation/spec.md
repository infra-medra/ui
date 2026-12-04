# Delta: Menus and Navigation

**Capability:** `menus-and-navigation`

## ADDED Requirements

### REQ NAV-035: ContextMenu docs page

The ContextMenu docs page SHALL list, in its "On this page" index, the sections Basic, Submenu, Global, Command, Template, Router and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario NAV-035.S1: Every section works

- **Given** the ContextMenu docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic opens a menu at the pointer on right-click, Submenu opens a nested level, Global, once switched on, opens from anywhere on the page, Command highlights the right-clicked row and clears it when the menu closes, Template shows custom item content, Router navigates through a `routerLink` item, and Accessibility opens with Shift+F10 on a named menu

## MODIFIED Requirements

### REQ NAV-009: Context menu

`[medContextMenu]` SHALL open its panel at the pointer on right-click while suppressing the native context menu, and also on the ContextMenu key and Shift+F10 (not plain F10). It SHALL do nothing (letting the native menu through) when there are no items or `contextMenuDisabled` is true. A new right-click SHALL close the previous panel and open exactly one fresh one. Selecting an item SHALL run its command, emit `itemSelect` and close; Escape and `close()` SHALL close it, as does host destruction. Nested items SHALL work like the tiered menu, and a flat item array SHALL work unchanged. It SHALL emit `shown` once each time a panel opens and `hidden` once each time it closes. `contextMenuItemTemplate` SHALL replace each item's content, in submenus too, receiving the item and `hasSubmenu`, while the row keeps `role="menuitem"`. `contextMenuAriaLabel` SHALL name the root panel, or `contextMenuAriaLabelledBy` SHALL reference its label instead. An item's `class` SHALL be merged onto its row.

#### Scenario NAV-009.S1: Keyboard opening

- **Given** a focused element with a context menu
- **When** the user presses Shift+F10
- **Then** the context menu opens

#### Scenario NAV-009.S2: No items

- **Given** a context menu directive with an empty item list
- **When** the user right-clicks
- **Then** the native menu appears

#### Scenario NAV-009.S3: Open and close events

- **Given** a context menu with items
- **When** the user right-clicks and then presses Escape
- **Then** `shown` is emitted once when the panel opens and `hidden` once when it closes

#### Scenario NAV-009.S4: Item template

- **Given** a context menu with a `contextMenuItemTemplate` and an item with a submenu
- **When** it opens and the submenu opens
- **Then** every row, in the root panel and the submenu, shows the template content with `role="menuitem"`, and the template receives `hasSubmenu` true only for the item with a submenu

#### Scenario NAV-009.S5: Accessible name

- **Given** a context menu with `contextMenuAriaLabel="File actions"`
- **When** it opens
- **Then** the root `role="menu"` panel has `aria-label="File actions"`
- **And** with `contextMenuAriaLabelledBy` set instead, it has that `aria-labelledby` and no `aria-label`

#### Scenario NAV-009.S6: Item class

- **Given** a context menu whose "Delete" item has `class: 'text-danger-600'`
- **When** it opens
- **Then** the "Delete" row has `text-danger-600` and the other rows do not
