# Menus and Navigation

**Capability:** `menus-and-navigation`
**ID prefix:** `NAV`
**Paths:** `projects/medra/ui/src/lib/menu/**`, `projects/medra/ui/src/lib/menubar/**`, `projects/medra/ui/src/lib/mega-menu/**`, `projects/medra/ui/src/lib/tiered-menu/**`, `projects/medra/ui/src/lib/context-menu/**`, `projects/medra/ui/src/lib/panel-menu/**`, `projects/medra/ui/src/lib/tab-menu/**`, `projects/medra/ui/src/lib/breadcrumb/**`, `projects/medra/ui/src/lib/steps/**`, `projects/medra/ui/src/lib/stepper/**`, `projects/medra/ui/src/lib/dock/**`, `projects/medra/ui/src/lib/paginator/**`, `projects/medra/ui/router/**`

## Purpose

Lets users move through an application with menus, tabs, breadcrumbs, step indicators, docks and paginators. All menu components share one item model (label, icon, command, url, router link, badge, disabled, visible) and consistent keyboard behavior.

## Requirements

<!-- retired: NAV-018, NAV-018.S1, NAV-019, NAV-019.S1, NAV-019.S2 -->

### REQ NAV-001: Shared menu item behavior

Menu components (`med-menu`, `med-menubar`, `med-mega-menu`, `med-tiered-menu`, `med-panel-menu`, `med-tab-menu`, `med-dock`, context menu) SHALL treat an item with `visible: false` as absent, with an absent `visible` meaning visible. A hidden parent SHALL hide its children or columns, a group with no visible item SHALL disappear with its label, and keyboard navigation and typeahead SHALL skip hidden items. A disabled item SHALL NOT run its command or emit selection. Items with `url` and no children SHALL render as real links (with `target` when given), items with children SHALL never become links, disabled items with `url` SHALL render as disabled buttons, and an item `badge` SHALL be shown beside its label.

#### Scenario NAV-001.S1: Hidden item skipped

- **Given** a menu whose second item has `visible: false`
- **When** the user presses ArrowDown from the first item
- **Then** focus lands on the third item

#### Scenario NAV-001.S2: Visibility updates

- **Given** a menu whose items array is replaced by one where a hidden item is now visible
- **When** the new array is bound
- **Then** the item appears without recreating the component

#### Scenario NAV-001.S3: Disabled link

- **Given** a disabled item with a `url`
- **When** it is rendered and clicked
- **Then** it is a disabled button and navigates nowhere

### REQ NAV-002: Menu popup and inline modes

`med-menu` SHALL be closed initially in popup mode, open and close via `toggle()`, expose `isOpen`, move focus into the list on open and restore it to the trigger on close, and close on Escape, on selecting an item (which calls its `command()` and emits `itemSelect`), and when its host is destroyed. With `popup` false it SHALL render inline immediately without taking focus, and `open()`, `toggle()` and `close()` SHALL do nothing.

#### Scenario NAV-002.S1: Select closes

- **Given** an open popup menu
- **When** the user selects an item
- **Then** its command runs, `itemSelect` emits and the menu closes

#### Scenario NAV-002.S2: Inline mode

- **Given** a menu with `popup` false
- **When** it is created
- **Then** it is visible inline and does not steal page focus

### REQ NAV-003: Menu list keyboard and grouping

The menu list SHALL render separators as `role="separator"`, start with the first enabled item active, and move with ArrowDown/ArrowUp (skipping separators and disabled items, wrapping) and Home/End to the first/last enabled item. Enter SHALL activate the active item and Tab SHALL request closing. Items SHALL have `role="menuitem"`. Grouped items SHALL show a labeled header row per group (not a menuitem) while sharing one keyboard scope across groups; a flat array SHALL render no headers. `#start`, `#item` and `#end` templates SHALL be supported.

#### Scenario NAV-003.S1: Wrapping navigation

- **Given** a menu with the first enabled item active
- **When** the user presses ArrowUp
- **Then** the last enabled item becomes active

#### Scenario NAV-003.S2: Group headers

- **Given** two groups of items
- **When** the menu renders
- **Then** each group has a header row and every item has `role="menuitem"`

### REQ NAV-004: Menubar

`med-menubar` SHALL render one button per top-level item inside a `<nav>` labelled "Menu bar" by default (`ariaLabel` overrides). Clicking a leaf SHALL run its command and emit `itemSelect`; clicking an item with children SHALL toggle its dropdown, opening another closing the previous, selecting a dropdown item SHALL run it, emit and close the dropdown, and Escape SHALL close it. Items with children SHALL expose `aria-haspopup`/`aria-expanded`; leaves SHALL NOT. Disabled top-level items SHALL not open or run. The dropdown overlay SHALL close when the component is destroyed.

#### Scenario NAV-004.S1: Single open dropdown

- **Given** an open dropdown from one top-level item
- **When** the user clicks another item with children
- **Then** the first closes and the second opens

### REQ NAV-005: Menubar keyboard and responsive collapse

The menubar SHALL use a roving tabindex across top-level items (initially the first enabled one) moved by ArrowLeft/ArrowRight with wrap, skipping disabled items, and Home/End; arrow keys SHALL NOT open dropdowns. Its item list SHALL be hidden by default on small screens until a hamburger button, linked with `aria-controls`, toggles it, SHALL always be visible from the `sm` breakpoint up, and SHALL collapse after a leaf is selected. It SHALL support `#start`, `#end`, `#item` templates and a `breakpoint` input.

#### Scenario NAV-005.S1: Hamburger

- **Given** a menubar at a narrow width
- **When** the user activates the hamburger button
- **Then** the item list is revealed

### REQ NAV-006: Mega menu

`med-mega-menu` SHALL open a columns panel when a top item with columns is clicked and close it on the same click again, on Escape, on item selection (which runs the command and emits `itemSelect`), and on destroy. A top item without columns SHALL run its command directly. Each column SHALL be a `role="group"` labelled by its own header. Keyboard SHALL move ArrowUp/ArrowDown within a column with wrap, ArrowLeft/ArrowRight across columns landing near the same row, and Home/End to first/last enabled row; disabled items SHALL be skipped. It SHALL provide the same responsive collapse and `#item`, `#start`, `#end` templates as the menubar.

#### Scenario NAV-006.S1: Cross-column move

- **Given** an open panel with focus on row 2 of the first column
- **When** the user presses ArrowRight
- **Then** focus moves to the neighboring column near row 2

### REQ NAV-007: Tiered menu

`med-tiered-menu` SHALL open its root panel from a trigger and toggle on repeated trigger activation. Parent items SHALL expose `aria-haspopup`, `aria-expanded` and `aria-disabled`; ArrowRight, Enter, Space or hovering after a short delay SHALL open the submenu, ArrowLeft SHALL close only that submenu, and Escape SHALL close only the deepest level, while Tab and `close()` SHALL close the whole tree. Selecting a nested leaf SHALL run its command, emit `itemSelect` once and close everything. Space SHALL activate a leaf. Home/End SHALL jump to first/last enabled item. With `popup` false it SHALL render inline without taking focus and its imperative open/toggle/close SHALL be no-ops, while submenus still cascade as flyouts.

#### Scenario NAV-007.S1: Nested selection

- **Given** a tiered menu with a submenu open two levels deep
- **When** the user selects a leaf there
- **Then** the command runs once and all levels close

### REQ NAV-008: Tiered menu typeahead

Typing characters in a tiered menu panel SHALL move the active item to the first enabled item whose label matches the accumulated search text, never to a disabled item. The buffer SHALL clear after 500 ms of inactivity, and key combinations with Ctrl, Alt or Meta SHALL be ignored.

#### Scenario NAV-008.S1: Accumulated search

- **Given** items "Alpha", "Alps" and "Beta"
- **When** the user types "a", "l", "p", "s" in quick succession
- **Then** "Alps" becomes active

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

### REQ NAV-010: Context menu global scope and long press

With `global` set, a right-click anywhere in the document SHALL open the context menu once (no double open on the decorated element); without it, right-clicking elsewhere SHALL do nothing. Holding a touch for `pressDelay` milliseconds SHALL open the menu at the touch point, releasing earlier SHALL cancel it, and a custom `pressDelay` SHALL change the required duration. When rendered on the server, a context menu with `global` set SHALL render without errors and SHALL NOT register any document-level listener.

#### Scenario NAV-010.S1: Cancelled long press

- **Given** a touch has started on the host
- **When** the touch ends before the delay elapses
- **Then** no menu opens

#### Scenario NAV-010.S2: Global context menu on the server

- **Given** a context menu with `global` set, rendered on the server platform
- **When** change detection runs
- **Then** rendering completes without an error
- **And** no `contextmenu` listener is added to the document

### REQ NAV-011: Panel menu

`med-panel-menu` SHALL render only top-level items collapsed initially. Activating a parent (click, Enter or Space) SHALL toggle its children, to arbitrary depth; a disabled parent SHALL ignore activation; a leaf SHALL run its command and emit `itemSelect`. Separators SHALL appear between children. `ariaLabel` SHALL label the menu when provided. `expandedItems` (two-way, a set of item references) SHALL reflect and control which nodes are expanded; `expandAll()` SHALL expand every node with children at every depth and `collapseAll()` SHALL collapse all. A hidden parent SHALL stay hidden even if listed in `expandedItems`, and expanded items SHALL remain expanded when a sibling is hidden.

#### Scenario NAV-011.S1: Programmatic expansion

- **Given** a collapsed panel menu
- **When** `expandedItems` is set to contain a parent item
- **Then** that parent's children are shown

### REQ NAV-012: Tab menu

`med-tab-menu` SHALL render one tab per visible item in a `role="tablist"`, each `role="tab"` with `aria-selected` on the active one. Clicking a tab SHALL activate it and run its command; disabled tabs SHALL do nothing. Only the active tab SHALL be in the Tab order, with ArrowRight/ArrowLeft moving among enabled tabs with wrap and Home/End jumping to ends. `activeIndex` (two-way) SHALL index into the original items array even when earlier items are hidden. Tabs with `url` SHALL render as `<a role="tab">` and keep keyboard behavior.

#### Scenario NAV-012.S1: Index with hidden tab

- **Given** a tab menu whose first item is hidden and `activeIndex` of 1
- **When** it renders
- **Then** the item at original index 1 is marked selected

### REQ NAV-013: Breadcrumb items

`med-breadcrumb` SHALL render one list item per visible item in order inside a navigation landmark labelled "Breadcrumb" by default (`ariaLabel` overrides). Non-last enabled items SHALL be real links (with `target`) with a visible focus ring, disabled items SHALL be text with `aria-disabled`, and the last visible item SHALL always be text with `aria-current="page"`. A separator SHALL appear between items but never after the last visible one, including when the following item is hidden, and every separator SHALL be hidden from assistive technology. Clicking a link SHALL emit `itemSelect` with the item and the native event. Item icons SHALL render when provided, and an item's `class` SHALL be merged onto its link or text. A non-last enabled item with `routerLink` SHALL be a link whose `href` comes from the menu link strategy (`MED_MENU_LINK_STRATEGY`), taking precedence over `url`; a plain left click SHALL navigate through the strategy without a page reload and still emit `itemSelect`, and such a link SHALL never carry `aria-current`.

#### Scenario NAV-013.S1: Current page marker

- **Given** breadcrumb items where the last array entry has `visible: false`
- **When** it renders
- **Then** the last visible item carries `aria-current="page"`

#### Scenario NAV-013.S2: Hidden separators

- **Given** a breadcrumb with three items and a `#separator` template showing "/"
- **When** it renders
- **Then** both separators are inside elements with `aria-hidden="true"`

#### Scenario NAV-013.S3: Item class

- **Given** a breadcrumb whose first item has `class: 'font-semibold'` and whose last item has `class: 'italic'`
- **When** it renders
- **Then** the first item's link has `font-semibold` and the last item's text has `italic`

#### Scenario NAV-013.S4: Focus ring

- **Given** a breadcrumb with a link item
- **When** it renders
- **Then** the link has `focus-visible` ring classes

#### Scenario NAV-013.S5: Router link

- **Given** a menu link strategy and a breadcrumb whose first item has `routerLink: '/projects'` and `url: '/old'`
- **When** the user left-clicks the first item
- **Then** its `href` is the strategy's `href` for `/projects`, the strategy navigates to `/projects`, the click's default action is prevented and `itemSelect` is emitted
- **And** the link has no `aria-current`

### REQ NAV-014: Breadcrumb home and templates

`home` SHALL render a leading icon-only link (default icon "home", `homeAriaLabel` "Home" as accessible name; a custom icon and label allowed), followed by its own separator unless there are no items; a disabled home SHALL be non-link text; clicking it SHALL emit `itemSelect` with the home item. `itemTemplate` SHALL replace the inner content of every item including home while keeping the link and `aria-current` wrapper, and SHALL receive the item as `$implicit`, `current` (true only for the last visible item) and `home` (true only for the home item). `separatorTemplate` SHALL replace the default separator.

#### Scenario NAV-014.S1: Home only

- **Given** a breadcrumb with `home` and an empty items list
- **When** it renders
- **Then** only the home link is shown and no trailing separator appears

#### Scenario NAV-014.S2: Template context

- **Given** a breadcrumb with `home`, two items and an `#item` template that prints `current` and `home`
- **When** it renders
- **Then** the home item gets `home` true and `current` false, the first item gets both false, and the last item gets `current` true and `home` false

### REQ NAV-015: Steps indicator

`med-steps` SHALL render each step as a numbered circle with a label connected by a line, using an interactive element for each enabled step and a plain span for a disabled one. Completed steps SHALL show a check icon instead of a number, and the current step SHALL have `aria-current="step"`. Clicking a step SHALL set `activeIndex` (two-way). In `readonly` mode every step SHALL be non-interactive and the list SHALL lose its toolbar role. Interactive steps SHALL use a roving tabindex (starting at the first enabled step) moved by ArrowLeft/ArrowRight with wrap and Home/End, skipping disabled steps; arrow keys SHALL move focus without changing `activeIndex`. `ariaLabel` (default "Progress") SHALL label the nav. A `stepTemplate` SHALL replace each step's circle and label, interactive or not, receiving the item, its index, its state and whether it is disabled. An item's `controls` id SHALL be rendered as `aria-controls` on its interactive step. Interactive steps SHALL show the focus ring under `focus-visible`. While the list is a toolbar, each list item SHALL have `role="none"`; a read-only list's items SHALL have no role. An enabled, interactive item with `routerLink` SHALL render as a link whose `href` comes from the Router integration, keeping the roving tabindex and `aria-controls`; activating it with a click, Enter or Space SHALL navigate and set `activeIndex`, and it SHALL never be marked `aria-current="page"`. An item's `class` SHALL be merged onto its step's button, link or span.

#### Scenario NAV-015.S1: Arrows do not activate

- **Given** a steps list with step 0 active
- **When** the user presses ArrowRight
- **Then** focus moves to step 1 and `activeIndex` stays 0

#### Scenario NAV-015.S2: Step template

- **Given** a steps list with step 1 active, a disabled step 2 and a `stepTemplate`
- **When** it renders
- **Then** every step shows the template content instead of the default circle and label, and the template receives index 0 with state `completed`, index 1 with state `active` and index 2 with `disabled` true

#### Scenario NAV-015.S3: Controlled element

- **Given** a steps list whose first item has `controls: 'panel-a'`
- **When** it renders
- **Then** the first step has `aria-controls="panel-a"` and the other steps have no `aria-controls`

#### Scenario NAV-015.S4: List structure

- **Given** an interactive steps list and a read-only one
- **When** they render
- **Then** the interactive list has `role="toolbar"` and each of its items has `role="none"`
- **And** the read-only list has no role and its items have no role

#### Scenario NAV-015.S5: Router step

- **Given** a steps list on step 0 whose step 2 has `routerLink: '/payment'` and whose step 3 has `routerLink: '/confirm'` and is disabled, with the Router integration provided
- **When** it renders and the user clicks step 2, then focuses it and presses Space
- **Then** step 2 is a link with the Router's `href`, the disabled step 3 is not a link, the click navigates to `/payment` without the browser's own navigation and sets `activeIndex` to 2, step 2 then has `aria-current="step"` and never `aria-current="page"`, and Space navigates again

#### Scenario NAV-015.S6: Item class

- **Given** a steps list whose step 0 has `class: 'step-a'`, whose disabled step 1 has `class: 'step-b'` and whose router step 2 has `class: 'step-c'`
- **When** it renders
- **Then** the step 0 button has `step-a`, the step 1 span has `step-b` and the step 2 link has `step-c`

### REQ NAV-016: Stepper wizard

`med-stepper` SHALL show only the active step panel, each panel being a `role="group"` labelled with its own label. Next SHALL advance and Back SHALL return (disabled on the first step); on the last step Next SHALL read "Finish" and emit `completed` instead of advancing. Header steps SHALL jump directly to a step by default. With `linear`, header steps ahead of the current one SHALL be disabled while earlier ones remain clickable, and a panel's own `disabled` SHALL stay in force. `showNavigation` false SHALL hide the Back/Next row. Labels (`backLabel`, `nextLabel`, `completeLabel`) and `ariaLabel` SHALL be customizable. `activeIndex` SHALL be two-way. The stepper SHALL be exported as `medStepper` with public `next()` and `back()` that behave like the Next and Back buttons. A `#step` template projected into the stepper SHALL replace each header step's content in both orientations. Each panel SHALL have a unique id, and each interactive header step SHALL reference its panel with `aria-controls`.

#### Scenario NAV-016.S1: Finish

- **Given** a stepper on its last step
- **When** the user presses the final button
- **Then** `completed` is emitted and the step does not change

#### Scenario NAV-016.S2: Linear gating

- **Given** a linear stepper on step 1
- **When** it renders
- **Then** header steps after step 1 are disabled and steps before it are clickable

#### Scenario NAV-016.S3: Navigation from a panel

- **Given** a stepper with `showNavigation` false and three panels, each with its own button calling `next()` through a `medStepper` reference
- **When** the user presses the first and second panels' buttons, then the third panel's
- **Then** the stepper moves to step 2 and then emits `completed` without changing the step
- **And** a button calling `back()` returns to step 1

#### Scenario NAV-016.S4: Step template in both orientations

- **Given** a stepper with a `#step` template
- **When** it renders horizontally and then vertically
- **Then** in each orientation every header step shows the template content, and the active step keeps `aria-current="step"`

#### Scenario NAV-016.S5: Header points at its panel

- **Given** a stepper with three panels
- **When** it renders horizontally and then vertically
- **Then** in each orientation the panels have three distinct ids, and each interactive header step has `aria-controls` equal to its own panel's id

### REQ NAV-017: Stepper vertical orientation

With `orientation="vertical"`, `med-stepper` SHALL render its own vertical step list instead of `med-steps`, one header button per panel showing number and label together, with `aria-current="step"` on the active one, a single shared content area, and the same jump, linear and Next/Back semantics as horizontal mode. The vertical list SHALL be a `role="toolbar"` with `aria-orientation="vertical"` and a roving tabindex starting at the active step (or the first enabled one), moved by ArrowUp/ArrowDown with wrap and Home/End, skipping disabled steps; these keys SHALL move focus without changing `activeIndex`.

#### Scenario NAV-017.S1: Vertical jump

- **Given** a vertical non-linear stepper
- **When** the user clicks the third step header
- **Then** the third panel is shown

#### Scenario NAV-017.S2: Vertical keyboard

- **Given** a vertical stepper on step 0 whose step 1 is disabled
- **When** the user focuses step 0 and presses ArrowDown, then End, then ArrowDown
- **Then** focus moves to step 2, then to the last step, then wraps to step 0, only the focused step has tabindex 0, and `activeIndex` stays 0

### REQ NAV-020: Dock

`med-dock` SHALL render one button per item labelled from `item.label` within a `role="toolbar"`, at a `position` of `bottom` (default), `top`, `left` or `right`. `bottom` and `top` SHALL lay the items out in a row with `aria-orientation="horizontal"`; `left` and `right` SHALL stack them in a column with `aria-orientation="vertical"`. Hovering or keyboard-focusing an item SHALL magnify it with a smaller falloff on its neighbors, growing away from the dock's edge; leaving or blurring SHALL reset all to normal scale. Clicking SHALL run the command; disabled items SHALL be disabled buttons that never run. It SHALL use a roving tabindex starting at the first item moved by the arrow keys with wrap (skipping disabled) and Home/End. The toolbar SHALL be named by `ariaLabel`, or by the element `ariaLabelledBy` references, in which case it SHALL have no `aria-label`. `dockFocus` SHALL emit when focus enters the dock from outside and `dockBlur` when focus leaves it, neither when focus moves between items. An `#item` template SHALL replace the default icon, receiving the item and its index.

#### Scenario NAV-020.S1: Focus magnification

- **Given** a dock with no hover
- **When** an item receives keyboard focus
- **Then** it scales up as it would on hover and resets when it loses focus

#### Scenario NAV-020.S2: Vertical positions

- **Given** a dock with `position` unset
- **When** it renders, then `position` is `left`, then `right`
- **Then** it is a row with `aria-orientation="horizontal"` whose items grow from their bottom edge
- **And** at `left` it is a column with `aria-orientation="vertical"` whose items grow from their left edge, and at `right` from their right edge

#### Scenario NAV-020.S3: Accessible name

- **Given** a dock with `ariaLabelledBy` unset and `ariaLabel` set to `Apps`
- **When** it renders, then `ariaLabelledBy` is set to `dock-title`
- **Then** the toolbar has `aria-label="Apps"` and no `aria-labelledby`
- **And** then it has `aria-labelledby="dock-title"` and no `aria-label`

#### Scenario NAV-020.S4: Focus events

- **Given** a dock with three items and a button outside it
- **When** focus moves from the outside button to the first item, then to the second item with ArrowRight, then back to the outside button
- **Then** `dockFocus` emits once when focus enters, nothing is emitted on the move between items, and `dockBlur` emits once when focus leaves

#### Scenario NAV-020.S5: Template index

- **Given** a dock with an `#item` template printing the item's label and index
- **When** it renders
- **Then** each item shows its label and index inside its own button, and no default icon

### REQ NAV-021: Paginator pages and summary

`med-paginator` SHALL render page buttons for `totalRecords` split by `rows`, showing a window of at most `pageLinkCount` links around the current page and clamped at the last page. The current page SHALL have `aria-current="page"`; Previous SHALL be disabled on the first page and Next on the last. Clicking a page, Previous or Next SHALL update `first` (two-way) and emit `pageChange`. A "Showing X-Y of Z" summary SHALL show by default with its upper bound capped at the total, hidden with `showSummary` false and customizable through `summaryLabelTemplate` or `currentPageReportTemplate`. Zero records SHALL be one empty page. With `alwaysShow` false it SHALL hide when there is a single page. All labels SHALL be customizable.

#### Scenario NAV-021.S1: Partial last page

- **Given** 25 records with 10 rows per page on page 3
- **When** it renders
- **Then** the summary reads showing 21 to 25 of 25

#### Scenario NAV-021.S2: Single page hidden

- **Given** `alwaysShow` false and one page
- **When** it renders
- **Then** the paginator is not shown

### REQ NAV-022: Paginator controls and keyboard

The paginator SHALL be a `role="toolbar"` with a roving tabindex (defaulting to the current page) moved by ArrowLeft/ArrowRight across enabled controls with wrap and Home/End. With `rowsPerPageOptions` it SHALL show a page-size select whose change updates `rows`, resets `first` to 0 and emits `pageChange`. With `showFirstLastIcon` it SHALL add First and Last buttons that join the toolbar so Home/End land on them. With `showJumpToPageInput` it SHALL show a 1-based page input that navigates on commit, clamping out-of-range values.

#### Scenario NAV-022.S1: Page size change

- **Given** a paginator on page 3 with page-size options
- **When** the user chooses a new page size
- **Then** `rows` updates, `first` resets to 0 and `pageChange` is emitted

#### Scenario NAV-022.S2: Jump clamp

- **Given** a jump-to-page input and 5 pages
- **When** the user commits 99
- **Then** the last page is shown

### REQ NAV-023: Router link integration for menu items

Menu items with `routerLink` SHALL work only when the router integration (`provideMedraMenuRouterLinks()` from the router entry point) is registered; without it an item with `routerLink` SHALL raise a clear error, while items without `routerLink` render normally. With it, the item SHALL render as a real link whose `href` is the app-root route, and a plain click SHALL navigate via the Router while cancelling native navigation. Ctrl, Cmd, Shift, Alt and middle clicks and `target="_blank"` items SHALL be left to the browser. `command` SHALL still run when navigating, `routerLink` SHALL win over `url`, and a disabled item SHALL have no `href` and not navigate. Enter on an active routerLink item in menu, tiered menu and mega menu SHALL navigate.

#### Scenario NAV-023.S1: Plain click

- **Given** a menu item with a `routerLink` and the integration registered
- **When** the user clicks it without modifier keys
- **Then** the Router navigates and the browser's own navigation is cancelled

#### Scenario NAV-023.S2: Missing integration

- **Given** no integration registered
- **When** a menu renders an item with `routerLink`
- **Then** an error is thrown explaining the integration is required

### REQ NAV-024: Active route marking

With the router integration, an item whose route is active SHALL be marked with `aria-current="page"` and an active style; a prefix match SHALL mark it by default, `routerLinkActiveOptions` with `exact: true` SHALL require an exact match, the mark SHALL follow navigation, and a sibling whose route merely shares a text prefix (such as `/contas` vs `/contas-extras`) SHALL NOT be marked.

#### Scenario NAV-024.S1: Following navigation

- **Given** the current route matches item A
- **When** the app navigates to item B's route
- **Then** B has `aria-current="page"` and A loses it

### REQ NAV-025: Context menu programmatic opening

`[medContextMenu]` SHALL be exported as `medContextMenu` and SHALL expose `show(origin, preventDefault?)` to open the panel from code. With a `MouseEvent` it SHALL open at the event's pointer position and call the event's `preventDefault()` unless a `preventDefault` callback is given, in which case it SHALL call that callback instead. With an `HTMLElement` it SHALL open anchored to that element, and with an `{ x, y }` point it SHALL open at that viewport point. `show()` SHALL follow the same rules as a right-click: it SHALL open nothing when there are no items or `contextMenuDisabled` is true, and a new call SHALL close the previous panel and open exactly one fresh one.

#### Scenario NAV-025.S1: Open from a pointer event

- **Given** a context menu with items, referenced through `#cm="medContextMenu"`
- **When** code calls `cm.show(event)` with a `MouseEvent`
- **Then** the panel opens and the event's default action is prevented

#### Scenario NAV-025.S2: Custom preventDefault callback

- **Given** a context menu with items
- **When** code calls `show(event, callback)` with a `MouseEvent` and a callback
- **Then** the panel opens, the callback runs, and the event's own `preventDefault()` is not called

#### Scenario NAV-025.S3: Anchored to an element

- **Given** a context menu with items
- **When** code calls `show(element)` with an `HTMLElement`
- **Then** the panel opens

#### Scenario NAV-025.S4: Disabled or empty

- **Given** a context menu with `contextMenuDisabled` set to true, or with no items
- **When** code calls `show(event)`
- **Then** no panel opens and the event's default action is not prevented

#### Scenario NAV-025.S5: Repeated call

- **Given** a context menu opened with `show()`
- **When** code calls `show()` again
- **Then** exactly one panel is open

### REQ NAV-026: Paginator page links visibility and live report

With `showPageLinks` false, `med-paginator` SHALL NOT render page-number buttons, SHALL keep First, Previous, Next and Last (when enabled), the summary, the jump-to-page controls and the page-size select, and the roving toolbar SHALL contain only the remaining navigation buttons. `showPageLinks` SHALL default to true. The summary SHALL be a polite live region (`aria-live="polite"`) so a page change is announced.

#### Scenario NAV-026.S1: Report-only paginator

- **Given** 120 records, 10 rows, `showPageLinks` false and `currentPageReportTemplate` "{first} - {last} of {totalRecords}"
- **When** the user activates Next
- **Then** no page-number button is rendered
- **And** the summary reads "11 - 20 of 120"
- **And** ArrowRight from Previous moves focus to Next

#### Scenario NAV-026.S2: Report announced politely

- **Given** a paginator with the default summary
- **When** it renders
- **Then** the summary element has `aria-live="polite"`

### REQ NAV-027: Paginator start and end templates

`med-paginator` SHALL render a projected `<ng-template #start>` before its controls and `<ng-template #end>` after them, passing the current state `{ first, rows, page, pageCount }` as the template's implicit context and updating it on every page or page-size change. Without these templates nothing extra SHALL render.

#### Scenario NAV-027.S1: Template receives current state

- **Given** a paginator with 50 records, 10 rows and a `#start` template showing `page + 1` of `pageCount`
- **When** the user moves to page 3
- **Then** the start template shows "3 of 5"

### REQ NAV-028: Paginator navigation icons

`med-paginator` SHALL expose `firstPageIcon`, `previousPageIcon`, `nextPageIcon` and `lastPageIcon` inputs naming the icon rendered through the shared icon wrapper in each navigation button, defaulting to the current chevron icons; the buttons' accessible labels SHALL be unchanged.

#### Scenario NAV-028.S1: Custom next icon

- **Given** `nextPageIcon` set to "arrow-right"
- **When** the paginator renders
- **Then** the Next button renders the "arrow-right" icon
- **And** its accessible name is still "Next page"

### REQ NAV-029: Paginator jump-to-page dropdown

With `showJumpToPageDropdown`, `med-paginator` SHALL render a `med-select` with one option per page (1-based labels), labelled by `jumpToPageLabel`, whose value follows the current page and whose change navigates to the chosen page and emits `pageChange`. It SHALL default to false and SHALL be independent of `showJumpToPageInput`.

#### Scenario NAV-029.S1: Choose a page from the dropdown

- **Given** 12 records, 1 row and `showJumpToPageDropdown`
- **When** the user selects page 7
- **Then** `first` becomes 6 and `pageChange` is emitted with page 6

### REQ NAV-030: Paginator show-all page size

`rowsPerPageOptions` SHALL accept, besides numbers, an entry `{ showAll: label }` rendered as an option with that label. The page-size control SHALL be a `med-select` labelled by `rowsPerPageLabel`. Choosing the show-all entry SHALL set `rows` to `totalRecords`, reset `first` to 0 and emit `pageChange`, and the option SHALL stay selected while `rows` equals `totalRecords`.

#### Scenario NAV-030.S1: Show all records

- **Given** 97 records with options `[10, 20, { showAll: 'All' }]`
- **When** the user chooses "All"
- **Then** `rows` becomes 97, `first` becomes 0 and there is one page

### REQ NAV-031: Paginator locale number formatting

With `locale` set, `med-paginator` SHALL format page-button numbers and every number in the summary with `Intl.NumberFormat` for that locale; without it, numbers SHALL render exactly as today.

#### Scenario NAV-031.S1: Grouped numbers in the report

- **Given** 12500 records, 10 rows, `locale` "de-DE" and the default summary
- **When** the paginator is on its last page
- **Then** the summary reads "Showing 12.491-12.500 of 12.500"

### REQ NAV-032: Paginator documentation page

The Paginator documentation page SHALL declare an ordered `EXAMPLES` list feeding its "On this page" index, with entries Basic, Rows per page, First/last and jump to page, Page links, Current page report, Template, Icons, Images, Localization and Accessibility, each with an `example-` id resolving to a section that holds English prose, a live demo and a code block of that demo's template. A demo SHALL NOT use an input, output or template the component does not implement.

#### Scenario NAV-032.S1: Every example section is reachable

- **Given** the Paginator documentation page
- **When** the user follows each "On this page" link
- **Then** the matching section shows prose, a working demo and a code block
- **And** the page logs no console or hydration errors

### REQ NAV-033: Paginator dropdown customization

The page-size and jump-to-page dropdowns of `med-paginator` SHALL forward `dropdownScrollHeight`, a pixel length such as `'160px'` as `med-select` accepts, as the panel's largest list height, `appendTo` (default `'body'`) as the panel's attachment target and `dropdownIcon` (default `'chevron-down'`) as the trigger icon. A projected `<ng-template #rowsPerPageOption let-option>` SHALL render each page-size option and the selected value, and `<ng-template #jumpToPageOption let-option>` each page option, receiving `{ label, value }`; without them the default labels SHALL render.

#### Scenario NAV-033.S1: Custom page-size option template

- **Given** options `[10, 20]` and a `#rowsPerPageOption` template rendering "{value} per page"
- **When** the user opens the page-size dropdown
- **Then** the options read "10 per page" and "20 per page"
- **And** choosing "20 per page" sets `rows` to 20

#### Scenario NAV-033.S2: Dropdown icon and scroll height

- **Given** `dropdownIcon` "chevron-up-down" and `dropdownScrollHeight` "160px" and more options than fit in 160px
- **When** the paginator renders with page-size options
- **Then** the page-size trigger shows the "chevron-up-down" icon
- **And** its open panel's option list is 160px tall

### REQ NAV-034: Breadcrumb docs page

The Breadcrumb docs page SHALL list, in its "On this page" index, the sections Basic, Home, Separator, Template, Router, Collapsed and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario NAV-034.S1: Every section works

- **Given** the Breadcrumb docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic marks its last item as the current page, Home starts with an icon-only home link, Separator shows a hidden custom separator, Template shows a custom item, Router navigates through a `routerLink` item without a page reload, Collapsed expands its hidden levels, and Accessibility reaches each link with Tab and shows a focus ring

### REQ NAV-035: ContextMenu docs page

The ContextMenu docs page SHALL list, in its "On this page" index, the sections Basic, Submenu, Global, Command, Template, Router and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario NAV-035.S1: Every section works

- **Given** the ContextMenu docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic opens a menu at the pointer on right-click, Submenu opens a nested level, Global, once switched on, opens from anywhere on the page, Command highlights the right-clicked row and clears it when the menu closes, Template shows custom item content, Router navigates through a `routerLink` item, and Accessibility opens with Shift+F10 on a named menu

### REQ NAV-036: Stepper docs page

The Stepper docs page SHALL list, in its "On this page" index, the sections Basic, Linear, Custom navigation, Step template, Steps only, Vertical and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario NAV-036.S1: Every section works

- **Given** the Stepper docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic advances with Next and jumps from a header step, Linear keeps later steps disabled until they are reached, Custom navigation moves with buttons inside the panels and reports completion, Step template shows custom header content, Steps only changes the step without panels, Vertical moves between steps with ArrowDown and Enter, and Accessibility shows a header step that points at its panel with `aria-controls`

### REQ NAV-037: Steps docs page

The Steps docs page SHALL list, in its "On this page" index, the sections Basic, Read-only, Step template, Router, Item class and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario NAV-037.S1: Every section works

- **Given** the Steps docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic changes the step from a step and from Next, Read-only shows its steps without buttons, Step template shows custom step content, Item class shows a step with its own class, Accessibility moves focus with ArrowRight to a step that shows a focus ring, and Router navigates through a `routerLink` step without a page reload

### REQ NAV-038: Dock link items and tooltips

An item with `routerLink` SHALL render as a link whose `href` comes from the Router integration, and an item with `url` SHALL render as a link to that URL, carrying a `target` attribute only when the item has one; both SHALL keep the item's `aria-label`, the magnification, the roving tabindex and the command. A disabled item with `url` or `routerLink` SHALL render as a disabled button. An item with `visible: false` SHALL NOT be rendered. Each item's tooltip SHALL open on the side away from the dock's edge (`top` for `bottom`, `bottom` for `top`, `right` for `left`, `left` for `right`) unless `tooltipPosition` sets the side.

#### Scenario NAV-038.S1: Link items

- **Given** a dock whose items are a command item, a `url` item with `target: '_blank'`, a `url` item without a target, a `routerLink` item, a disabled `url` item and a hidden item, with the Router integration provided
- **When** it renders, the user presses ArrowRight from the first item, then clicks the `routerLink` item
- **Then** five items are rendered, the `url` items are links with their `href` and only the first has a `target`, the `routerLink` item is a link with the Router's `href`, the disabled `url` item is a disabled button, ArrowRight moves focus to the first `url` item, and the click navigates through the Router and runs the item's command

#### Scenario NAV-038.S2: Tooltip side

- **Given** a dock at each `position` with `tooltipPosition` unset
- **When** an item receives focus
- **Then** its tooltip shows the item's label on the side away from the dock's edge
- **And** with `tooltipPosition` set to `left` on a bottom dock, the tooltip opens on the left

### REQ NAV-039: Dock docs page

The Dock docs page SHALL list, in its "On this page" index, the sections Basic, Vertical, Template, Router and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario NAV-039.S1: Every section works

- **Given** the Dock docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic moves the dock to each of the four positions and reports the launched item, Vertical shows a column dock, Template shows custom item content, Router navigates through a `routerLink` item without a page reload, and Accessibility shows a named toolbar whose items are reached with the arrow keys
