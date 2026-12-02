# Delta: Content Containers

**Capability:** `content-containers`

## ADDED Requirements

### REQ CNT-106: Splitter docs page

The Splitter docs page SHALL list, in its "On this page" index, the sections Basic, Vertical, Size, Min and max, Nested, Collapsible, Stateful, Events and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario CNT-106.S1: Every section works

- **Given** the Splitter docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic grows its first panel when the gutter is dragged; Vertical stacks its panels with a gutter whose `aria-orientation` is `horizontal`; Size starts its first panel at a quarter of the width; Min and max keeps its first panel within its limits when dragged past them; Nested resizes an inner panel from the keyboard without moving the outer gutter; Collapsible collapses and restores its side panel on double-click and reports it; Stateful keeps a dragged size after a reload; Events reports the sizes while and after a drag; Accessibility moves its gutter by its `step` with the arrow keys and to the limits with Home and End

## MODIFIED Requirements

### REQ CNT-010: Splitter sizing and dragging

`med-splitter` SHALL lay out its `med-splitter-panel` children with equal sizes by default, or with the percentages in `sizes`; when `sizes` has the wrong length it SHALL fall back to equal sizes. Dragging a gutter SHALL resize both neighboring panels and update the two-way `sizes` model, clamped by each panel's `minSize` (default 5) and `maxSize` (default 100), and SHALL stop on pointer release. A disabled gutter SHALL ignore pointer input. A splitter nested in a panel of another SHALL size and resize only its own panels.

#### Scenario CNT-010.S1: Default split

- **Given** a splitter with two panels and no `sizes`
- **When** it renders
- **Then** each panel is 50%

#### Scenario CNT-010.S2: Drag resize

- **Given** a two-panel splitter
- **When** the user drags the gutter
- **Then** both panels resize and `sizes` is updated

#### Scenario CNT-010.S3: Min size clamp

- **Given** a panel with `minSize` 20
- **When** the user drags the gutter past 20%
- **Then** the panel stays at 20%

#### Scenario CNT-010.S4: Release ends the drag

- **Given** a drag in progress
- **When** the pointer is released and then moved
- **Then** the sizes do not change

#### Scenario CNT-010.S5: Nested splitters

- **Given** a horizontal splitter with `sizes` `[30, 70]` whose second panel holds a vertical splitter with `sizes` `[40, 60]`
- **When** it renders and the user presses ArrowDown on the inner gutter
- **Then** the outer panels are 30% and 70% and the inner panels 40% and 60%, and each gutter's `aria-controls` references the first panel of its own splitter
- **And** after the key the inner sizes are `[41, 59]` and the outer sizes are unchanged

### REQ CNT-011: Splitter gutter accessibility

Each splitter gutter SHALL expose `role="separator"` with `aria-orientation` set to the orientation of the separator line (`vertical` in a horizontal splitter, `horizontal` in a vertical one), `aria-valuenow` (the size of the preceding panel), `aria-valuemin` 0, `aria-valuemax` 100, `aria-controls` referencing the preceding panel's `id`, and an `aria-label` (default "Resize"). It SHALL be focusable and SHALL step-resize by `step` percent (default 1) with ArrowLeft/ArrowRight (horizontal) or ArrowUp/ArrowDown (vertical), and Home and End SHALL move it so the preceding panel reaches its smallest and largest allowed size, always respecting both panels' min and max sizes. When the gutter or its splitter is disabled it SHALL NOT be focusable and SHALL ignore keys, pointer input and double-click.

#### Scenario CNT-011.S1: Horizontal keys

- **Given** a focused gutter in a horizontal splitter with `step` unset
- **When** the user presses ArrowRight
- **Then** the preceding panel grows by 1%

#### Scenario CNT-011.S2: Vertical orientation

- **Given** a splitter with `orientation="vertical"`
- **When** the user presses ArrowDown on the gutter
- **Then** the preceding panel grows and the gutter's `aria-orientation` is `horizontal`

#### Scenario CNT-011.S3: Disabled gutter

- **Given** a disabled gutter
- **When** the user tabs and presses arrow keys
- **Then** it receives no focus and sizes do not change

#### Scenario CNT-011.S4: Separator semantics

- **Given** a horizontal splitter with `sizes` `[30, 70]`
- **When** it renders
- **Then** the gutter has `aria-orientation="vertical"`, `aria-valuenow="30"` and `aria-controls` equal to the first panel's `id`

#### Scenario CNT-011.S5: Step, Home and End

- **Given** a horizontal splitter with `step` 5, `sizes` `[50, 50]`, a first panel with `minSize` 20 and a second panel with `minSize` 10
- **When** the user presses ArrowRight, then Home, then End
- **Then** the sizes become `[55, 45]`, then `[20, 80]`, then `[90, 10]`

#### Scenario CNT-011.S6: Disabled splitter

- **Given** a splitter with `disabled` set and a collapsible first panel
- **When** the user presses ArrowRight on its gutter, drags it and double-clicks it
- **Then** the gutter is not focusable and the sizes do not change

### REQ CNT-012: Splitter collapse, persistence and events

When an adjacent panel is `collapsible`, double-clicking the gutter SHALL collapse that panel to 0% (preferring the preceding panel) and give its space to the neighbor, and a second double-click SHALL restore its earlier size; each SHALL emit `panelCollapse` with the panel's index and whether it is now collapsed. Double-click SHALL do nothing when neither adjacent panel is collapsible or the gutter is disabled. The splitter SHALL emit `resizeStart` when a drag starts, `resizeMove` with the current sizes on every drag move and arrow-key step that changes them, and `resizeEnd` when a drag ends, and when `stateKey` is set SHALL persist sizes in `sessionStorage` (default) or `localStorage` (`stateStorage="local"`) and restore them on creation.

#### Scenario CNT-012.S1: Collapse and restore

- **Given** a collapsible first panel at 50%
- **When** the user double-clicks the gutter twice
- **Then** the panel goes to 0% and then returns to 50%

#### Scenario CNT-012.S2: Not collapsible

- **Given** two non-collapsible panels
- **When** the user double-clicks the gutter
- **Then** sizes do not change

#### Scenario CNT-012.S3: Restored state

- **Given** a stored size set under `stateKey` in `localStorage` and `stateStorage="local"`
- **When** the splitter is created
- **Then** the panels use the stored sizes

#### Scenario CNT-012.S4: Resize events

- **Given** a two-panel splitter listening to `resizeStart`, `resizeMove` and `resizeEnd`
- **When** the user drags the gutter in two moves, releases it, then presses ArrowLeft
- **Then** `resizeStart` emits once, `resizeMove` emits the sizes after each move, `resizeEnd` emits once with the final sizes, and the key emits one more `resizeMove` with the stepped sizes

#### Scenario CNT-012.S5: Collapse event

- **Given** a collapsible first panel listening to `panelCollapse`
- **When** the user double-clicks the gutter twice
- **Then** `panelCollapse` emits `{ index: 0, collapsed: true }`, then `{ index: 0, collapsed: false }`
