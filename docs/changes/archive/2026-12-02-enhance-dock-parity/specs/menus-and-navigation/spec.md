# Delta: Menus and Navigation

**Capability:** `menus-and-navigation`

## ADDED Requirements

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

## MODIFIED Requirements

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
