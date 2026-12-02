# Delta: Buttons and Actions

**Capability:** `buttons-and-actions`

## ADDED Requirements

### REQ BTN-016: Toolbar docs page

The Toolbar docs page SHALL list, in its "On this page" index, the sections Basic, Custom and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario BTN-016.S1: Every section works

- **Given** the Toolbar docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows icon buttons at the start, a search field at the visual centre of the toolbar and Cancel and Save at the end, and reports the clicked action; Custom shows a styled bar with only start and end regions, whose start region carries its own class; Accessibility shows a toolbar named by a visible heading whose items are reached with Tab and not with the arrow keys

## MODIFIED Requirements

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
