# Buttons and Actions

**Capability:** `buttons-and-actions`
**ID prefix:** `BTN`
**Paths:** `projects/medra/ui/src/lib/split-button/**`, `projects/medra/ui/src/lib/speed-dial/**`, `projects/medra/ui/src/lib/toolbar/**`

## Purpose

Gives users buttons and grouped action controls to trigger commands. Covers the button directive, split-button with a menu, speed-dial and toolbar layout.

## Requirements

<!-- retired: BTN-001, BTN-001.S1, BTN-001.S2, BTN-001.S3, BTN-002, BTN-002.S1, BTN-002.S2, BTN-003, BTN-003.S1, BTN-003.S2, BTN-003.S3, BTN-004, BTN-004.S1, BTN-004.S2, BTN-005, BTN-005.S1, BTN-005.S2 -->

### REQ BTN-006: Split-button primary action

A `med-split-button` SHALL render a primary button (with `label`, optional leading `icon` or a `#content` template) next to a toggle button, and clicking the primary button SHALL emit `buttonClick` and SHALL NOT open the menu.

#### Scenario BTN-006.S1: Primary click

- **Given** a closed split-button
- **When** the user clicks the primary button
- **Then** `buttonClick` emits and the menu stays closed

#### Scenario BTN-006.S2: Icon

- **Given** `icon` is set
- **When** it renders
- **Then** a leading icon appears before the label

### REQ BTN-007: Split-button menu

The toggle button SHALL open and close the menu of `items` on each click, with `aria-haspopup="menu"`, `aria-expanded` reflecting state and an `aria-label` from `toggleLabel` (default "More options"), SHALL emit `dropdownClick`, and selecting an item SHALL run its command, emit `itemSelect` and close the menu. Escape SHALL close the menu.

#### Scenario BTN-007.S1: Toggle

- **Given** a closed menu
- **When** the user clicks the toggle twice
- **Then** it opens then closes

#### Scenario BTN-007.S2: Select item

- **Given** an open menu
- **When** the user picks an item
- **Then** its command runs, `itemSelect` emits and the menu closes

### REQ BTN-008: Split-button disabled and appearance

`disabled` SHALL disable both buttons and prevent opening, `buttonDisabled` only the primary and `menuButtonDisabled` only the toggle. `severity`, `variant`, `size` SHALL apply to both buttons and `rounded` SHALL round the outer edges.

#### Scenario BTN-008.S1: Primary only

- **Given** `buttonDisabled` is on
- **When** the user views it
- **Then** the toggle can still open the menu

#### Scenario BTN-008.S2: Toggle only

- **Given** `menuButtonDisabled` is on
- **When** the user views it
- **Then** the primary button still works

### REQ BTN-009: Speed-dial opening and items

A `med-speed-dial` SHALL render a main button (label `toggleLabel`, `aria-expanded`) and one button per item, closed by default with items out of the tab order. Clicking the main button SHALL toggle it, opening SHALL focus the first enabled item, and the `visible` model SHALL track the open state. A disabled speed dial SHALL NOT open. The main button SHALL have `aria-haspopup="menu"` and `aria-controls` referencing the item container, which SHALL have `role="menu"` and be labelled by the main button; each item SHALL have `role="menuitem"`. `ariaLabelledBy` SHALL label the main button instead of `toggleLabel`. With `hideOnClickOutside` (default `true`), a pointer press outside an open dial SHALL close it without moving focus; with it `false` the dial SHALL stay open. `buttonClass` SHALL be merged onto the main button.

#### Scenario BTN-009.S1: Open

- **Given** a closed dial
- **When** the user clicks the main button
- **Then** `aria-expanded` is true and the first enabled item has focus

#### Scenario BTN-009.S2: Disabled

- **Given** `disabled` is on
- **When** the user clicks the main button
- **Then** it stays closed

#### Scenario BTN-009.S3: Menu semantics

- **Given** a dial with two items, `ariaLabelledBy` unset and `buttonClass` set to `fab-main`
- **When** it renders
- **Then** the main button has `aria-haspopup="menu"`, `aria-label` equal to `toggleLabel`, the class `fab-main`, and `aria-controls` equal to the id of an element with `role="menu"` whose `aria-labelledby` is the main button's id
- **And** each item has `role="menuitem"`
- **And** when `ariaLabelledBy` is set to `external-label`, the main button has `aria-labelledby="external-label"` and no `aria-label`

#### Scenario BTN-009.S4: Outside click

- **Given** an open dial and a button outside it
- **When** the user presses the pointer on the outside button
- **Then** the dial closes and focus does not move to the main button
- **And** with `hideOnClickOutside` false, the same press leaves the dial open

### REQ BTN-010: Speed-dial item activation

Clicking an item SHALL run its command, emit `itemSelect`, close the dial and return focus to the main button. A disabled item SHALL be a real disabled button that never activates, and each item button SHALL have an `aria-label` from its label. An item with `routerLink` SHALL render as a link whose `href` comes from the Router integration, an item with `url` SHALL render as a link to that URL with its `target`; both SHALL keep the `menuitem` role, the keyboard navigation, the command, `itemSelect` and closing. An item with `visible: false` SHALL NOT be rendered. With `tooltipPosition` set, each item SHALL show its label in a tooltip at that position; without it, no tooltip SHALL be attached.

#### Scenario BTN-010.S1: Activate

- **Given** an open dial
- **When** the user clicks an item
- **Then** the command runs, the dial closes and focus returns to the main button

#### Scenario BTN-010.S2: Disabled item

- **Given** an item marked disabled
- **When** the user clicks it
- **Then** nothing happens

#### Scenario BTN-010.S3: Link items

- **Given** an open dial whose items are a command item, a `url` item with `target: '_blank'`, a `routerLink` item and a hidden item, with the Router integration provided
- **When** it renders and the user presses ArrowDown from the first item, then clicks the `routerLink` item
- **Then** three items are rendered, the `url` item is a link with that `href` and `target`, the `routerLink` item is a link with the Router's `href`, ArrowDown moves focus to the `url` item, and the click navigates through the Router, emits `itemSelect` and closes the dial

#### Scenario BTN-010.S4: Tooltip

- **Given** an open dial with `tooltipPosition` set to `left`
- **When** an item receives focus
- **Then** a tooltip with the item's label is shown
- **And** with `tooltipPosition` unset, focusing an item shows no tooltip

### REQ BTN-011: Speed-dial keyboard

In an open dial, ArrowRight and ArrowDown SHALL move focus to the next enabled item and ArrowLeft and ArrowUp to the previous (wrapping and skipping disabled items), Home and End SHALL jump to the first and last enabled item, and Escape SHALL close the dial and focus the main button.

#### Scenario BTN-011.S1: Wrap

- **Given** focus is on the last enabled item
- **When** the user presses ArrowDown
- **Then** focus moves to the first enabled item

#### Scenario BTN-011.S2: Escape

- **Given** the dial is open
- **When** the user presses Escape
- **Then** it closes and the main button has focus

### REQ BTN-012: Speed-dial layout, mask and icons

`direction` (`up`, `down`, `left`, `right`, `up-left`, `up-right`, `down-left`, `down-right`) and `type` (`linear`, `circle`, `semi-circle`, `quarter-circle`, with `radius`) SHALL position items; a diagonal direction SHALL place a quarter circle between its two sides and SHALL make the other layouts use its vertical part. `transitionDelay` SHALL stagger items by index, `mask` SHALL render a backdrop only while open and clicking it SHALL close the dial, and `showIcon`/`hideIcon` SHALL replace the main icon depending on state. Without `hideIcon`, the open icon SHALL rotate unless `rotateAnimation` is `false`. A `#button` template SHALL replace the main button's icon, receiving whether the dial is open; an `#item` template SHALL replace each item's icon, receiving the item and its index. `maskClass` SHALL be merged onto the backdrop.

#### Scenario BTN-012.S1: Mask

- **Given** `mask` is on
- **When** the dial opens and the backdrop is clicked
- **Then** the dial closes

#### Scenario BTN-012.S2: Stagger

- **Given** `transitionDelay` is 50
- **When** the dial renders
- **Then** item N has a delay of 50 times its index

#### Scenario BTN-012.S3: Icon swap

- **Given** `showIcon` and `hideIcon` are set
- **When** the dial opens
- **Then** the main button shows the hide icon

#### Scenario BTN-012.S4: Diagonal quarter circle

- **Given** an open quarter-circle dial with two items and `radius` 100
- **When** `direction` is `up-left`, then `up-right`, then `down-left`, then `down-right`
- **Then** the items are translated to (-100, 0) and (0, -100), then (0, -100) and (100, 0), then (0, 100) and (-100, 0), then (100, 0) and (0, 100)

#### Scenario BTN-012.S5: Templates

- **Given** a dial with a `#button` template printing `open` and an `#item` template printing the item's label and index
- **When** it renders and opens
- **Then** the main button shows the template with `false`, then `true`, and no default icon, and each item shows its label and index inside its own button

#### Scenario BTN-012.S6: Rotation and mask class

- **Given** an open dial with `mask` on, `maskClass` set to `fab-mask` and no `hideIcon`
- **When** it renders with `rotateAnimation` at its default, then `false`
- **Then** the backdrop has the class `fab-mask`, and the main icon is rotated by default and not rotated with `rotateAnimation` false

### REQ BTN-013: Toolbar slots

A `med-toolbar` SHALL render content marked `medToolbarStart`, `medToolbarCenter` and `medToolbarEnd` into its start, centre and end regions, in that order. The start and end regions SHALL always be rendered; the centre region SHALL be rendered only when the toolbar has `medToolbarCenter` content. It SHALL accept a consumer `class` for the toolbar and `startClass`, `centerClass` and `endClass`, each merged into its region's classes.

#### Scenario BTN-013.S1: Slots

- **Given** content in all three slots
- **When** the toolbar renders
- **Then** it has three regions, and each content appears in its own region, in start, centre, end order

#### Scenario BTN-013.S2: Start only

- **Given** only a start slot
- **When** the toolbar renders
- **Then** the content appears in the start region, followed by an empty end region, and there is no centre region

#### Scenario BTN-013.S3: No centre

- **Given** content in the start and end slots and none in the centre slot
- **When** the toolbar renders
- **Then** it has two regions, the start content in the first and the end content in the second, which aligns its content to the end

#### Scenario BTN-013.S4: Region classes

- **Given** content in all three slots, a toolbar `class`, `startClass` set to `gap-6`, `centerClass` set to `font-semibold` and `endClass` set to `gap-1`
- **When** the toolbar renders
- **Then** the toolbar carries its `class`, the start region carries `gap-6` instead of its default gap, the centre region carries `font-semibold` next to its default classes, and the end region carries `gap-1` instead of its default gap

### REQ BTN-014: Toolbar semantics

The toolbar container SHALL have `role="toolbar"`. It SHALL be named by `ariaLabel`, or by the element `ariaLabelledBy` references, in which case it SHALL have no `aria-label`; with neither, it SHALL have no `aria-label` and no `aria-labelledby`. It SHALL NOT provide roving-tabindex arrow-key navigation between its items; each item stays in the normal Tab order.

#### Scenario BTN-014.S1: Label

- **Given** `ariaLabel` is "Actions"
- **When** it renders
- **Then** the toolbar has that aria-label

#### Scenario BTN-014.S2: No label

- **Given** no `ariaLabel` and no `ariaLabelledBy`
- **When** it renders
- **Then** no aria-label or aria-labelledby attribute is present

#### Scenario BTN-014.S3: Labelled by

- **Given** a toolbar with `ariaLabel` set to "Actions" and `ariaLabelledBy` unset
- **When** it renders, then `ariaLabelledBy` is set to `toolbar-title`
- **Then** the toolbar has `aria-label="Actions"` and no `aria-labelledby`
- **And** then it has `aria-labelledby="toolbar-title"` and no `aria-label`

#### Scenario BTN-014.S4: Normal Tab order

- **Given** a toolbar with two buttons in its start region
- **When** the first button has focus and the user presses ArrowRight
- **Then** focus stays on the first button, and neither button has a `tabindex` attribute

### REQ BTN-015: SpeedDial docs page

The SpeedDial docs page SHALL list, in its "On this page" index, the sections Basic, Linear, Circle, Semi circle, Quarter circle, Mask, Tooltip, Template, Router and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario BTN-015.S1: Every section works

- **Given** the SpeedDial docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic reports the picked action, Linear opens in each of the four directions, Circle, Semi circle and Quarter circle open their actions, Mask shows a backdrop that closes the dial, Tooltip shows an action's label on hover, Template shows custom button and action content, Router navigates through a `routerLink` action without a page reload, and Accessibility opens with the keyboard into a named menu of `menuitem` actions and closes on an outside click

### REQ BTN-016: Toolbar docs page

The Toolbar docs page SHALL list, in its "On this page" index, the sections Basic, Custom and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario BTN-016.S1: Every section works

- **Given** the Toolbar docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows icon buttons at the start, a search field at the visual centre of the toolbar and Cancel and Save at the end, and reports the clicked action; Custom shows a styled bar with only start and end regions, whose start region carries its own class; Accessibility shows a toolbar named by a visible heading whose items are reached with Tab and not with the arrow keys
