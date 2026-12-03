# Content Containers

**Capability:** `content-containers`
**ID prefix:** `CNT`
**Paths:** `projects/medra/ui/src/lib/card/**`, `projects/medra/ui/src/lib/panel/**`, `projects/medra/ui/src/lib/fieldset/**`, `projects/medra/ui/src/lib/accordion/**`, `projects/medra/ui/src/lib/divider/**`, `projects/medra/ui/src/lib/splitter/**`, `projects/medra/ui/src/lib/inplace/**`, `projects/medra/ui/src/lib/carousel/**`, `projects/medra/ui/src/lib/galleria/**`, `projects/medra/ui/src/lib/image/**`, `projects/medra/ui/src/lib/image-compare/**`

## Purpose

Groups the components that organize, reveal and present content: cards, panels, fieldsets, accordions, dividers, splitters, inplace editors, carousels, galleries, images and image comparison. Each one projects consumer content and manages its own expand, size, position or preview state.

## Requirements

### REQ CNT-001: Card content slots

`med-card` SHALL render its optional `title` input as a heading of level `titleLevel` (`2`–`6`, default `3`) and its optional `subtitle` input as a paragraph, SHALL project default content into a padded body, and SHALL project `medCardHeader`, `medCardFooter`, `medCardTitle` and `medCardSubtitle` content into their own slots. It SHALL NOT render title, subtitle, a header region or a footer region when none is provided. `headerClass`, `bodyClass` and `footerClass` SHALL each be merged into the classes of the header, body and footer region.

#### Scenario CNT-001.S1: Title and subtitle inputs

- **Given** a card with `title="Hello"`, `subtitle="World"` and `titleLevel` unset
- **When** it renders
- **Then** the title is shown as an `h3` and the subtitle as a paragraph

#### Scenario CNT-001.S2: Omitted headings

- **Given** a card without `title` and `subtitle`
- **When** it renders
- **Then** no heading element and no subtitle paragraph is rendered

#### Scenario CNT-001.S3: Header and footer only when projected

- **Given** a card with body content and no `medCardHeader` or `medCardFooter` content
- **When** it renders
- **Then** the card contains only its body region, with no footer divider or footer padding
- **And** a card with `medCardHeader` and `medCardFooter` content renders the header region before the body and the footer region, with its divider and padding, after it

#### Scenario CNT-001.S4: Projected title replaces input

- **Given** a card with `title` set and a projected `medCardTitle` element
- **When** it renders
- **Then** the projected element is shown instead of the plain `title` heading

#### Scenario CNT-001.S5: Region classes

- **Given** a card with header, body and footer content, `headerClass` set to `relative`, `bodyClass` set to `pt-12` and `footerClass` set to `py-4`
- **When** it renders
- **Then** the header region carries `relative`, the body region carries `pt-12` and keeps its horizontal padding, and the footer region carries `py-4` instead of its default vertical padding and keeps its divider

#### Scenario CNT-001.S6: Title level

- **Given** a card with `title="Hello"` and `titleLevel` set to `2`
- **When** it renders, then `titleLevel` is set to `5`
- **Then** the title is an `h2`, then an `h5`, and no other heading element is rendered

### REQ CNT-002: Panel collapse

`med-panel` SHALL render its `header` text and projected content. When `toggleable` is true it SHALL expose a toggle button with `aria-expanded` and `aria-controls` and SHALL toggle the two-way bindable `collapsed` state exactly once per activation. When `toggleable` is false it SHALL NOT render a toggle button and SHALL NOT collapse on header click. On a user toggle it SHALL emit `beforeToggle` with the pre-toggle value strictly before the state changes and `afterToggle` with the post-toggle value, and SHALL NOT emit either for a programmatic write to `collapsed`. When it is toggleable and its header is shown, its content SHALL have `role="region"` and `aria-labelledby` referencing the header's title; otherwise the content SHALL have no `role`.

#### Scenario CNT-002.S1: Header click toggles

- **Given** a toggleable panel that is expanded
- **When** the user clicks the header
- **Then** `collapsed` becomes true and the toggle button reports `aria-expanded="false"`

#### Scenario CNT-002.S2: Not toggleable

- **Given** a panel with `toggleable` false
- **When** the user clicks the header
- **Then** the state does not change and no toggle button exists

#### Scenario CNT-002.S3: Button click toggles once

- **Given** a toggleable panel
- **When** the user clicks the toggle button
- **Then** `collapsed` changes exactly once

#### Scenario CNT-002.S4: Custom labels

- **Given** a toggleable panel with custom `expandLabel` and `collapseLabel`
- **When** it is collapsed or expanded
- **Then** the toggle button's `aria-label` uses the matching custom label

#### Scenario CNT-002.S5: Toggle events

- **Given** a toggleable, expanded panel listening to `beforeToggle`, `afterToggle` and `collapsedChange`
- **When** the user clicks the header, then the host sets `collapsed` to false
- **Then** the click emits `beforeToggle` with `false` while `collapsed` is still false, then `afterToggle` with `true`
- **And** the host's write emits neither `beforeToggle` nor `afterToggle`

#### Scenario CNT-002.S6: Content region

- **Given** a toggleable panel with `header="Billing"`, and a panel with `toggleable` unset
- **When** they render
- **Then** the toggleable panel's content has `role="region"` and `aria-labelledby` set to the `id` of the heading that shows "Billing"
- **And** the other panel's content has no `role` and no `aria-labelledby`

### REQ CNT-003: Panel toggler and header layout

`med-panel` SHALL honor `toggler` (`header` by default, or `icon`), `iconPos` (`end` by default, `start`, `center`) and `showHeader`. With `toggler="icon"` only the button SHALL toggle; with `showHeader` false the header row SHALL be hidden while the body content stays rendered. It SHALL render the `header` text as a heading of level `headerLevel` (`2`–`6`, default `3`). `medPanelHeader` content SHALL replace the `header` heading and carry the title `id`; `medPanelIcons` content SHALL render in the header before the toggle button, and a click inside it SHALL NOT toggle the panel; a `#toggleIcon` template SHALL replace the default chevron, receiving `collapsed`; `medPanelFooter` content SHALL render in a footer region after the content, which SHALL NOT be rendered without it and SHALL be hidden while the panel is collapsed. `headerClass`, `contentClass` and `footerClass` SHALL each be merged into the classes of the header row, the content and the footer.

#### Scenario CNT-003.S1: Icon-only toggler

- **Given** a toggleable panel with `toggler="icon"`
- **When** the user clicks the header row outside the button
- **Then** the panel does not toggle
- **But** clicking the button toggles it once

#### Scenario CNT-003.S2: Icon at start

- **Given** a toggleable panel with `iconPos="start"`
- **When** it renders
- **Then** the toggle button is placed before the header text

#### Scenario CNT-003.S3: Hidden header

- **Given** a panel with `showHeader` false
- **When** it renders
- **Then** the header row is absent and the projected content is still visible

#### Scenario CNT-003.S4: Rich header and header actions

- **Given** a toggleable panel with `header` set, `medPanelHeader` content and a `medPanelIcons` button
- **When** it renders and the user clicks the `medPanelIcons` button
- **Then** the projected header is shown instead of the `header` heading and carries the title `id` the content's `aria-labelledby` references
- **And** the `medPanelIcons` button sits in the header row before the toggle button, and its click leaves `collapsed` unchanged

#### Scenario CNT-003.S5: Toggle icon template

- **Given** a toggleable panel with a `#toggleIcon` template printing `collapsed`
- **When** it renders, then the user clicks the toggle button
- **Then** the toggle button shows the template's output for `false` and no default chevron, then the output for `true`

#### Scenario CNT-003.S6: Footer and region classes

- **Given** a panel with `medPanelFooter` content, `headerClass` set to `py-4`, `contentClass` set to `pt-0` and `footerClass` set to `justify-end`, and a panel without footer content
- **When** they render, then the first panel is collapsed
- **Then** the first panel's header row carries `py-4` instead of its default vertical padding, its content carries `pt-0` and keeps its other padding, and its footer region follows the content with a top divider and `justify-end`
- **And** the second panel has no footer region, and the first panel's footer is hidden once it is collapsed

#### Scenario CNT-003.S7: Header level

- **Given** a panel with `header="Hello"` and `headerLevel` unset
- **When** it renders, then `headerLevel` is set to `4`
- **Then** the header text is an `h3`, then an `h4`, and no other heading element is rendered

### REQ CNT-004: Fieldset legend and collapse

`med-fieldset` SHALL render a native `<fieldset>` with a `<legend>` showing the `legend` text, or the projected `medFieldsetLegend` content when the fieldset itself has it, inside a label element with an `id`; the `<fieldset>` SHALL be named by that label through `aria-labelledby`. When `toggleable` is true it SHALL expose a toggle button (with `aria-expanded`, `aria-controls` and the expand/collapse labels), toggle `collapsed` once per activation, including on legend click, and give its content `role="region"` and `aria-labelledby` referencing the label; a `#toggleIcon` template SHALL replace the default chevron, receiving `collapsed`. When not toggleable, clicking the legend SHALL NOT toggle and the content SHALL have no `role`. `legendClass` and `contentClass` SHALL each be merged into the classes of the legend and the content.

#### Scenario CNT-004.S1: Legend click toggles

- **Given** a toggleable fieldset
- **When** the user clicks the legend
- **Then** `collapsed` becomes true and the content is hidden

#### Scenario CNT-004.S2: Rich legend

- **Given** a fieldset with projected `medFieldsetLegend` content and a `legend` string
- **When** it renders
- **Then** the projected legend is shown instead of the string, inside the label that names the `<fieldset>`

#### Scenario CNT-004.S3: Not toggleable

- **Given** a fieldset with `toggleable` unset
- **When** the user clicks the legend
- **Then** nothing changes, no toggle button exists and the content has no `role` and no `aria-labelledby`

#### Scenario CNT-004.S4: Group name and region

- **Given** a toggleable fieldset with `legend="Invoice"`
- **When** it renders
- **Then** the `<fieldset>` has `aria-labelledby` referencing an element inside the legend whose text is exactly "Invoice", which does not contain the toggle button
- **And** the content has `role="region"` and `aria-labelledby` referencing the same element

#### Scenario CNT-004.S5: Toggle icon template

- **Given** a toggleable fieldset with a `#toggleIcon` template printing `collapsed`
- **When** it renders, then the user clicks the toggle button
- **Then** the toggle button shows the template's output for `false` and no default chevron, then the output for `true`

#### Scenario CNT-004.S6: Legend and content classes

- **Given** a fieldset with `legendClass` set to `px-3` and `contentClass` set to `pt-4`
- **When** it renders
- **Then** the legend carries `px-3` instead of its default horizontal padding and the content carries `pt-4` instead of its default top padding

#### Scenario CNT-004.S7: Nested rich legend

- **Given** a fieldset with a `legend` string holding a nested fieldset that has `medFieldsetLegend` content
- **When** it renders
- **Then** the outer fieldset shows its own `legend` string, and the nested fieldset shows its rich legend

### REQ CNT-005: Fieldset disabled and toggle events

`med-fieldset` SHALL set the native `disabled` property on its `<fieldset>` only when `disabled` is true. It SHALL emit `beforeToggle` with the pre-toggle value strictly before the state changes and `afterToggle` with the post-toggle value, and SHALL NOT emit either for a programmatic write to `collapsed`.

#### Scenario CNT-005.S1: Disabled propagates

- **Given** a fieldset with `disabled` true containing an input
- **When** it renders
- **Then** the native fieldset is disabled and so is the input

#### Scenario CNT-005.S2: Before and after events

- **Given** a toggleable, expanded fieldset
- **When** the user toggles it
- **Then** `beforeToggle` emits `false` before the change and `afterToggle` emits `true` after

#### Scenario CNT-005.S3: Programmatic write

- **Given** a fieldset bound with `[(collapsed)]`
- **When** the parent sets `collapsed` programmatically
- **Then** `collapsedChange` fires but neither `beforeToggle` nor `afterToggle` emits

### REQ CNT-006: Accordion expansion modes

`med-accordion` SHALL keep all `med-accordion-tab` panels collapsed by default and SHALL toggle a panel when its header is clicked. In single mode it SHALL collapse the previously open panel when another opens; with `multiple` it SHALL leave other panels open. `activeIndex` SHALL be two-way bindable (a number, an array in multiple mode, or null).

#### Scenario CNT-006.S1: Single mode

- **Given** an accordion with tab 0 open
- **When** the user clicks tab 1's header
- **Then** tab 1 is open and tab 0 is closed

#### Scenario CNT-006.S2: Multiple mode

- **Given** an accordion with `multiple` and tab 0 open
- **When** the user clicks tab 1's header
- **Then** both tabs are open

#### Scenario CNT-006.S3: Collapse the open tab

- **Given** a single-mode accordion with tab 0 open
- **When** the user clicks tab 0's header
- **Then** all tabs are collapsed

#### Scenario CNT-006.S4: External binding

- **Given** an accordion bound with `[(activeIndex)]`
- **When** the parent sets the index to 1
- **Then** tab 1 is expanded

### REQ CNT-007: Accordion headers, ARIA and keyboard

Each accordion header SHALL be a button exposing `aria-expanded`, linked to its panel through `aria-controls` and the panel's `aria-labelledby`. A disabled tab SHALL expose `aria-disabled` and SHALL NOT respond to clicks. ArrowDown/ArrowUp SHALL move focus between headers with wrapping and skipping disabled ones, and Home/End SHALL focus the first/last enabled header. Every header SHALL stay in the normal tab order. A projected `medAccordionTabHeader` SHALL replace the `header` string, and `expandIcon`/`collapseIcon` SHALL choose the chevron icons.

#### Scenario CNT-007.S1: Arrow navigation

- **Given** focus on the last header
- **When** the user presses ArrowDown
- **Then** focus moves to the first header

#### Scenario CNT-007.S2: Skip disabled

- **Given** the middle tab is disabled
- **When** the user presses ArrowDown on the first header
- **Then** focus lands on the third header

#### Scenario CNT-007.S3: Disabled click

- **Given** a disabled tab
- **When** the user clicks its header
- **Then** the panel does not open

#### Scenario CNT-007.S4: Default icon rotation

- **Given** the default `expandIcon` and `collapseIcon`
- **When** a panel is collapsed versus expanded
- **Then** the same chevron is shown and rotated for the collapsed state

### REQ CNT-008: Accordion events

`med-accordion` SHALL emit `opened` with the tab index when a panel expands and `closed` with the index when a panel collapses by user action. It SHALL NOT emit for a disabled header click or for a programmatic `activeIndex` write, and in single mode switching panels SHALL emit only `opened` for the new panel.

#### Scenario CNT-008.S1: Opened

- **Given** a collapsed tab
- **When** the user clicks its header
- **Then** `opened` emits that index

#### Scenario CNT-008.S2: Switching in single mode

- **Given** tab 0 open in single mode
- **When** the user opens tab 1
- **Then** only `opened(1)` emits and no `closed` event fires

#### Scenario CNT-008.S3: Programmatic change

- **Given** an accordion
- **When** the parent writes `activeIndex`
- **Then** neither `opened` nor `closed` emits

### REQ CNT-009: Divider

`med-divider` SHALL render with `role="separator"` and `aria-orientation` matching `orientation` (`horizontal` by default, or `vertical`). It SHALL render two line segments around a content wrapper that projects its content; without content the wrapper and the trailing segment SHALL be hidden and the leading segment SHALL span the divider as one unbroken line. `type` `solid` SHALL render the segments as filled lines and `dashed`/`dotted` as border-based lines, with or without content. `align` (`start`, `center` by default, `end`) SHALL place the content in both orientations: `center` lets both segments grow equally, `start` keeps the leading segment short and fixed, and `end` keeps the trailing segment short and fixed. The segments' color SHALL come from the `--med-divider-color` custom property, falling back to the surface tokens in light and dark mode. A consumer `class` SHALL be merged onto the host and `contentClass` onto the content wrapper.

#### Scenario CNT-009.S1: Defaults

- **Given** a divider with no inputs and no content
- **When** it renders
- **Then** it is a full-width horizontal divider with `role="separator"` and `aria-orientation="horizontal"`
- **And** its segments are solid filled lines, its content wrapper is empty and hidden, its leading segment grows to span the divider and its trailing segment is hidden

#### Scenario CNT-009.S2: Vertical

- **Given** a divider with `orientation="vertical"`
- **When** it renders
- **Then** it is a full-height column with `aria-orientation="vertical"` and both segments are vertical lines

#### Scenario CNT-009.S3: Aligned content

- **Given** a divider with projected text "OR"
- **When** `align` is `start`, then `center`, then `end`
- **Then** the text sits in the content wrapper between the two segments
- **And** with `start` the leading segment is short and fixed and the trailing one grows; with `center` both grow; with `end` the trailing segment is short and fixed and the leading one grows

#### Scenario CNT-009.S4: Content centered by default

- **Given** a divider with projected text and `align` unset
- **When** it renders
- **Then** both segments grow, so the text is centered

#### Scenario CNT-009.S5: Type with content

- **Given** a divider with projected text and `type="dashed"`, then `type="dotted"`, and `orientation` horizontal, then vertical
- **When** it renders
- **Then** both segments are dashed, then dotted, border-based lines on the side matching the orientation

#### Scenario CNT-009.S6: Line color property

- **Given** a divider with `class="[--med-divider-color:var(--color-brand-500)]"`
- **When** it renders
- **Then** the host carries that class and both segments read `--med-divider-color`, with `--color-surface-200` as the light fallback and `--color-surface-700` as the dark fallback

#### Scenario CNT-009.S7: Content class

- **Given** a divider with projected text and `contentClass="font-semibold"`
- **When** it renders
- **Then** the content wrapper carries `font-semibold` and keeps its default padding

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

### REQ CNT-013: Inplace

`med-inplace` SHALL show the `medInplaceDisplay` view as a native button, named by `displayAriaLabel` when set and with no `aria-expanded`, and hide the content view until activated, or show it at start when `active` is true. Clicking the display button SHALL activate it unless `disabled` or `preventClick`. Activating SHALL emit `activate` and move focus to the first focusable element in the content. The public `open(event?)` SHALL activate unless `disabled` or already active, and `close(event?)` SHALL deactivate unless already inactive; each SHALL emit `activate` or `deactivate` only when it changes the state, and `preventClick` SHALL NOT block `open()`. When `closable` it SHALL render a close button (labeled by `closeLabel`) that deactivates, and Escape inside the content SHALL deactivate unless the key event is already default-prevented. Deactivating through the close button, Escape, `close()` or `closeCallback` SHALL emit `deactivate` and return focus to the display button. Projected `medInplaceContent` SHALL stay in the DOM between close and reopen; a `#content` template SHALL NOT be rendered before the first activation and SHALL stay rendered afterwards, and its `closeCallback(event)` SHALL deactivate, passing the event to `deactivate`. `active` SHALL be two-way bindable. `displayClass` and `contentClass` SHALL each be merged into the classes of the display button and the content region, and the display button SHALL show the library's focus ring when focused from the keyboard.

#### Scenario CNT-013.S1: Activate

- **Given** an inplace with a content input
- **When** the user clicks the display button
- **Then** the content view is shown and the input is focused

#### Scenario CNT-013.S2: Close

- **Given** an active, closable inplace
- **When** the user clicks the close button
- **Then** the display view returns and the display button has focus

#### Scenario CNT-013.S3: Preserved value

- **Given** a value typed into the content input
- **When** the inplace is closed and reopened
- **Then** the input still holds the value

#### Scenario CNT-013.S4: Disabled

- **Given** a disabled inplace
- **When** the user clicks the display button
- **Then** the content view does not open

#### Scenario CNT-013.S5: Open and close from code

- **Given** an inplace with `preventClick` set
- **When** `open()` is called twice, then `close()` twice
- **Then** it becomes active after the first `open()` and inactive after the first `close()`, `activate` and `deactivate` are each emitted once, and focus returns to the display button
- **And** `open()` on a disabled inplace leaves it inactive and emits nothing

#### Scenario CNT-013.S6: Lazy content template

- **Given** an inplace with a `#content` template holding an input
- **When** it renders, then is activated, a value is typed, and it is closed and reopened
- **Then** the template's input is not in the DOM before the first activation, is present after it, and still holds the typed value after reopening

#### Scenario CNT-013.S7: closeCallback passes its event

- **Given** an active inplace whose `#content` template calls `closeCallback($event)` from a button
- **When** the button is clicked
- **Then** the inplace is inactive and `deactivate` is emitted with that click event

#### Scenario CNT-013.S8: Display button name

- **Given** an inplace with `displayAriaLabel` unset, then set to "Edit name"
- **When** it renders
- **Then** the display button has no `aria-label`, then `aria-label="Edit name"`, and never has `aria-expanded`

#### Scenario CNT-013.S9: Escape closes

- **Given** an active, closable inplace with a focused content input
- **When** the user presses Escape in the input
- **Then** the key event is default-prevented, the inplace is inactive, `deactivate` is emitted and the display button has focus
- **And** an Escape that is already default-prevented, or pressed in an inplace that is not closable, leaves it active

#### Scenario CNT-013.S10: Region classes and focus ring

- **Given** an inplace with `displayClass="w-full px-0"` and `contentClass="gap-3"`
- **When** it renders
- **Then** the display button carries `w-full` and `px-0` instead of its default horizontal padding, and keeps `focus-visible:ring-(length:--focus-ring-width)`
- **And** the content region carries `gap-3` instead of its default gap

### REQ CNT-014: Carousel navigation and paging

`med-carousel` SHALL render all `value` items in a track and show `numVisible` at a time. Previous/next buttons SHALL move by one page of `numScroll` items (default `numVisible`), clamped so the last page is always full; the last page SHALL be current whenever the last item is visible. At the first page previous SHALL be hidden, and at the last next SHALL be hidden unless `circular` is true, in which case navigation wraps; when navigation, an indicator, a swipe or autoplay hides the focused button, focus SHALL move to the other navigation button. One indicator per page SHALL render with `aria-current` on the current one, hidden when `showIndicators` is false or only one page exists; only the current page's indicator SHALL be in the tab order, and ArrowLeft, ArrowRight, Home and End on an indicator SHALL move focus to the previous, next, first and last indicator. `showNavigators` false SHALL hide the buttons. `page` SHALL be two-way bindable: setting it SHALL show that page, clamped to the existing pages, and `pageChange` SHALL emit the new page only when the page actually changes through navigation, indicators, swiping or autoplay. A swipe of at least 50 pixels along the carousel's axis, and longer along it than across it, SHALL go to the next page (toward the start) or the previous page (toward the end), and the click that ends a swipe SHALL be suppressed. `orientation="vertical"` SHALL slide vertically within `verticalViewPortHeight`, keeping the visible items inside the viewport.

#### Scenario CNT-014.S1: Next

- **Given** a carousel with 6 items and `numVisible` 2 on page 0
- **When** the user clicks next
- **Then** the track moves by two items and `pageChange` emits 1

#### Scenario CNT-014.S2: Edge no-op

- **Given** a carousel on the first page
- **When** previous is invoked
- **Then** the position is unchanged and `pageChange` does not emit

#### Scenario CNT-014.S3: Circular wrap

- **Given** a circular carousel on the last page
- **When** the user clicks next
- **Then** it shows the first page

#### Scenario CNT-014.S4: Hidden indicators

- **Given** a carousel whose items all fit in `numVisible`
- **When** it renders
- **Then** no indicators are shown

#### Scenario CNT-014.S5: Clamped last page

- **Given** a carousel with 7 items and `numVisible` 3
- **When** the user clicks next twice, then previous once
- **Then** the third indicator is current after the second click, with the last item visible, and `pageChange` emitted 1 and then 2
- **And** previous returns to the second page and `pageChange` emits 1

#### Scenario CNT-014.S6: Controlled page

- **Given** a carousel with 6 items, `numVisible` 2 and `[(page)]` bound to a host value of 0
- **When** the host sets the value to 2, then the user clicks previous
- **Then** the third page is shown and its indicator is current, with no `pageChange` for the host's write
- **And** after previous, the host value is 1

#### Scenario CNT-014.S7: Swipe

- **Given** a horizontal carousel with 6 items and `numVisible` 2 on page 0
- **When** the pointer goes down, moves 80 pixels to the left and goes up, then moves 20 pixels to the left on a second swipe
- **Then** the first swipe shows page 1, emits `pageChange` 1 and suppresses the click that follows it
- **And** the 20-pixel swipe changes nothing

#### Scenario CNT-014.S8: Indicator keyboard

- **Given** a carousel with three pages on page 0, with focus on the first indicator
- **When** the user presses ArrowRight, then End, then Home, then ArrowLeft
- **Then** focus moves to the second, the third, the first and stays on the first indicator, and the page does not change
- **And** only the current page's indicator has `tabindex="0"`; the others have `tabindex="-1"`

#### Scenario CNT-014.S9: Focus at an edge

- **Given** a carousel with 6 items and `numVisible` 2 on page 1, with focus on the next button
- **When** the user activates next
- **Then** the last page is shown, the next button is removed and focus is on the previous button

#### Scenario CNT-014.S10: Diagonal pointer move

- **Given** a horizontal carousel with 6 items and `numVisible` 2 on page 0
- **When** the pointer goes down, moves 60 pixels to the left and 90 pixels down, and goes up
- **Then** the page does not change and the click that follows is not suppressed

#### Scenario CNT-014.S11: Vertical window

- **Given** the docs page's vertical carousel
- **When** the user activates next
- **Then** the slides that are not inert lie inside the viewport, and the inert ones outside it

### REQ CNT-015: Carousel autoplay, accessibility and responsiveness

`med-carousel` SHALL be a region with `aria-roledescription="carousel"` and an `aria-label` (default "Carousel"). Each item SHALL be a `group` with `aria-roledescription="slide"` and an `aria-label` from `slideLabel` (default `'{index} of {total}'`), and items outside the visible window SHALL be `inert` and `aria-hidden="true"`. It SHALL announce the current page through a live region whose text comes from `pageStatusLabel` (default `'Page {page} of {total}'`), with `aria-live="off"` while autoplay is running and `polite` otherwise. When `autoplayInterval` is set it SHALL advance automatically, wrap to the first page at the end, and render a pause/play toggle; focus moving into the carousel, other than onto the toggle, SHALL pause it until the toggle is pressed; without it no toggle SHALL render. With `responsiveOptions` it SHALL apply `numVisible`/`numScroll` of the narrowest tier whose breakpoint fits the viewport, update on resize, and fall back to its own inputs when the viewport is wider than all tiers. When rendered on the server, an autoplaying carousel SHALL render its first page and SHALL NOT start the autoplay timer. The `#item` template SHALL receive the item as `$implicit` and its position as `index`. `contentClass`, `indicatorsClass` and `indicatorClass` SHALL each be merged into the viewport, the indicator list and each indicator, and its buttons SHALL show the library's focus ring when focused from the keyboard.

#### Scenario CNT-015.S1: Autoplay pause

- **Given** an autoplaying carousel
- **When** the user clicks the pause toggle
- **Then** it stops advancing until the toggle is clicked again

#### Scenario CNT-015.S2: No autoplay control

- **Given** a carousel with `autoplayInterval` null
- **When** it renders
- **Then** no play/pause button exists

#### Scenario CNT-015.S3: Responsive tier

- **Given** `responsiveOptions` with a 768px tier of `numVisible` 1
- **When** the viewport is 700px wide
- **Then** one item is visible

#### Scenario CNT-015.S4: Autoplay on the server

- **Given** a carousel with `autoplayInterval` set, rendered on the server platform
- **When** change detection runs
- **Then** no interval timer is started
- **And** the first page is shown

#### Scenario CNT-015.S5: Slides

- **Given** a carousel with 6 items, `numVisible` 2 and `slideLabel` unset
- **When** it renders, then the user clicks next
- **Then** each item is a `group` with `aria-roledescription="slide"` and labels "1 of 6" to "6 of 6"
- **And** items 1 and 2 are not `inert` or `aria-hidden` and items 3 to 6 are, then items 3 and 4 are not and the others are

#### Scenario CNT-015.S6: Live region

- **Given** a carousel with 6 items and `numVisible` 2, without autoplay and with `pageStatusLabel` unset, and an autoplaying one with `pageStatusLabel` set to `'Slide group {page} / {total}'`
- **When** they render, then the autoplaying one is paused
- **Then** the first live region is `polite` and reads "Page 1 of 3"
- **And** the second is `off` and reads "Slide group 1 / 3", then `polite` once paused

#### Scenario CNT-015.S7: Item context

- **Given** an `#item` template that renders `let-item` and `let-i="index"`
- **When** a carousel with three items renders
- **Then** each item shows its value and its position 0, 1 and 2

#### Scenario CNT-015.S8: Region classes and focus rings

- **Given** a carousel with `contentClass="rounded-xl"`, `indicatorsClass="gap-3"` and `indicatorClass="size-3"`
- **When** it renders
- **Then** the viewport carries `rounded-xl`, the indicator list carries `gap-3` instead of its default gap, and each indicator carries `size-3` instead of its default size
- **And** the navigation buttons, indicators and pause toggle carry `focus-visible:ring-(length:--focus-ring-width)`

#### Scenario CNT-015.S9: Focus pauses autoplay

- **Given** an autoplaying carousel
- **When** focus moves to its next button, then the pause/play toggle is pressed
- **Then** autoplay stops and the toggle reads "Play" until it is pressed, after which it advances again
- **And** focusing the toggle alone does not pause it

### REQ CNT-016: Galleria main image and navigation

`med-galleria` SHALL show the item at the two-way `activeIndex` as the main image and previous/next buttons that hide when there is only one item (or `showItemNavigators` is false). Without `circular` the buttons SHALL hide at the ends; with `circular` they SHALL wrap. With `showIndicators` it SHALL render one dot per item, with `aria-current` on the active one, that navigates on click. With `autoPlay` it SHALL advance every `transitionInterval` ms, loop at the end regardless of `circular`, and offer a pause/play toggle. When rendered on the server, a galleria with `autoPlay` SHALL render the item at `activeIndex` and SHALL NOT start the autoplay timer.

#### Scenario CNT-016.S1: End of list

- **Given** a non-circular galleria on its last item
- **When** it renders
- **Then** the next button is hidden

#### Scenario CNT-016.S2: Wrap

- **Given** a circular galleria on its last item
- **When** the user clicks next
- **Then** the first item is active

#### Scenario CNT-016.S3: Autoplay toggle

- **Given** a galleria with `autoPlay`
- **When** the user clicks the pause button
- **Then** auto-advance stops

#### Scenario CNT-016.S4: Autoplay on the server

- **Given** a galleria with `autoPlay` and several items, rendered on the server platform
- **When** change detection runs
- **Then** no interval timer is started
- **And** the item at `activeIndex` is shown

### REQ CNT-017: Galleria thumbnails

`med-galleria` SHALL render a thumbnail tablist (one `role="tab"` per item, using `thumbnailSrc` or falling back to `src`) unless `showThumbnails` is false. Clicking a thumbnail SHALL set `activeIndex`, and `aria-selected` SHALL mark the active one. Only the active thumbnail SHALL be in the tab order; ArrowLeft/ArrowRight SHALL move focus and activation with wrapping, and Home/End SHALL jump to the first/last. A thumbnail that fails to load SHALL show a placeholder icon. `thumbnailsPosition` SHALL place the strip at `bottom`, `top`, `left` or `right`.

#### Scenario CNT-017.S1: Click thumbnail

- **Given** a galleria with three items
- **When** the user clicks the third thumbnail
- **Then** it becomes active and the main image changes

#### Scenario CNT-017.S2: Arrow wrap

- **Given** focus on the last thumbnail
- **When** the user presses ArrowRight
- **Then** the first thumbnail is focused and active

#### Scenario CNT-017.S3: Broken thumbnail

- **Given** a thumbnail whose image fails to load
- **When** the error occurs
- **Then** a placeholder icon replaces it

### REQ CNT-018: Galleria full-screen mode

`med-galleria` with `fullScreen` SHALL render its overlay only while the two-way `visible` is true, with a close control.

#### Scenario CNT-018.S1: Visibility

- **Given** a galleria with `fullScreen` true
- **When** `visible` is false and then set to true
- **Then** the overlay is absent and then present

### REQ CNT-019: Image display

`med-image` SHALL render an `<img>` with `src`, `alt`, optional `width`/`height` (attributes omitted when not provided), optional `srcSet`/`sizes` and optional `loading`. `class` SHALL apply to the host only, and the `<img>`, the preview button and the fallback panel SHALL inherit the host's corner rounding; `imageClass` and `imageStyle` SHALL apply to the `<img>`, and `imageClass` also to the fallback panel. An `#image` template SHALL replace the `<img>`, receiving `src`, `alt` and an `errorCallback` that triggers the fallback. When loading fails it SHALL emit `imageError` and show a placeholder icon, labeled from `alt` or hidden from assistive technology when there is no `alt`, and SHALL retry when `src` changes.

#### Scenario CNT-019.S1: Dimensions

- **Given** an image with `width` 200 and `height` 100
- **When** it renders
- **Then** the `<img>` carries those attributes

#### Scenario CNT-019.S2: Load failure

- **Given** an image with `alt="Logo"`
- **When** the image fails to load
- **Then** `imageError` emits and a placeholder icon labeled "Logo" is shown

#### Scenario CNT-019.S3: Recovery

- **Given** an image in the failed state
- **When** `src` changes
- **Then** the `<img>` is shown again

#### Scenario CNT-019.S4: Classes, style and loading

- **Given** an image with `class="w-64"`, `imageClass="rounded-lg"`, `imageStyle` `{ objectFit: 'cover' }` and `loading="lazy"`
- **When** it renders, and then fails to load
- **Then** the host carries `w-64` and the `<img>` does not, the `<img>` carries `rounded-lg`, `object-fit: cover` and `loading="lazy"`, and the host does not carry `rounded-lg`
- **And** after the failure the fallback panel carries `rounded-lg`

#### Scenario CNT-019.S5: Image template

- **Given** an image whose `#image` template renders its own `<img>` with the context's `src` and `alt` and calls `errorCallback` on error
- **When** it renders, and then that `<img>` fails to load
- **Then** the template's `<img>` shows the context's `src` and `alt` and the default `<img>` is absent
- **And** after the failure `imageError` emits and the fallback icon is shown

#### Scenario CNT-019.S6: Rounding from the host

- **Given** an image with `class="rounded-lg"` and `preview`, and another with `class="rounded-lg"` whose image fails to load
- **When** they render
- **Then** the first one's preview button and `<img>` carry `rounded-[inherit]`
- **And** the second one's fallback panel carries `rounded-[inherit]`

### REQ CNT-020: Image preview

When `preview` is true `med-image` SHALL wrap the image in a button that opens a single full-screen overlay (`role="dialog"`, `aria-modal`, labeled from `alt` or `previewDialogLabel`) and emits `opened`. The button's name SHALL be `previewLabel` followed by a comma and the `alt`, or `previewLabel` alone when there is no `alt`; it SHALL show the library's focus ring and its indicator (the `#indicator` template or a magnifier) on hover and on keyboard focus. The overlay SHALL show `previewImageSrc` (with `previewImageSrcSet` and `previewImageSizes`) when set and `src` otherwise, or the `#preview` template with `src`, `alt` and the current `transform`. It SHALL offer zoom in/out (disabled at their bounds), rotate left/right by 90 degrees, and close via its button or Escape, emitting `closed`; its buttons SHALL be named by `zoomInLabel`, `zoomOutLabel`, `rotateLeftLabel`, `rotateRightLabel` and `closeLabel` and show the `#zoominicon`, `#zoomouticon`, `#rotatelefticon`, `#rotaterighticon` and `#closeicon` templates when given. Focus SHALL move to the close button when the overlay opens and return to the preview button when it closes. Destroying the host SHALL close an open overlay, and the broken-image fallback SHALL NOT be wrapped in the button.

#### Scenario CNT-020.S1: Open

- **Given** an image with `preview` true
- **When** the user clicks the preview button
- **Then** a dialog with the same image appears and `opened` emits

#### Scenario CNT-020.S2: Escape

- **Given** an open preview
- **When** the user presses Escape
- **Then** the overlay closes and `closed` emits

#### Scenario CNT-020.S3: Zoom bounds

- **Given** an open preview zoomed to its maximum
- **When** the overlay renders
- **Then** the zoom-in button is disabled

#### Scenario CNT-020.S4: No double open

- **Given** an open preview
- **When** the trigger is activated again
- **Then** no second overlay opens

#### Scenario CNT-020.S5: Preview button name and focus ring

- **Given** an image with `preview`, `alt="Sunset over the bay"` and `previewLabel` unset, and another with `preview` and no `alt`
- **When** they render
- **Then** the first button is named "View larger image, Sunset over the bay" and the second "View larger image"
- **And** the button carries `focus-visible:ring-(length:--focus-ring-width)` and its indicator carries `group-focus-visible:opacity-100`

#### Scenario CNT-020.S6: Focus on open and close

- **Given** an image with `preview`, with focus on its preview button
- **When** the user activates it, then activates the close button
- **Then** focus is on the close button while the overlay is open
- **And** after closing, focus is back on the preview button

#### Scenario CNT-020.S7: Preview source

- **Given** an image with `src="thumb.jpg"`, `previewImageSrc="large.jpg"`, `previewImageSrcSet="large.jpg 1x, large-2x.jpg 2x"` and `previewImageSizes="100vw"`
- **When** the preview opens
- **Then** the inline `<img>` shows `thumb.jpg` and the overlay `<img>` shows `large.jpg` with that `srcset` and `sizes`

#### Scenario CNT-020.S8: Preview labels

- **Given** an image with `preview`, no `alt`, and `zoomInLabel`, `zoomOutLabel`, `rotateLeftLabel`, `rotateRightLabel`, `closeLabel` and `previewDialogLabel` set to Portuguese text
- **When** the preview opens
- **Then** the five toolbar buttons and the dialog carry those names

#### Scenario CNT-020.S9: Preview templates

- **Given** an image with `preview` and `#indicator`, `#preview`, `#zoominicon`, `#zoomouticon`, `#rotatelefticon`, `#rotaterighticon` and `#closeicon` templates
- **When** it renders and the preview opens, then zoom in is pressed
- **Then** the indicator template replaces the magnifier and each icon template is inside its toolbar button
- **And** the preview template renders with the `src` and `alt`, and its `transform` changes after zoom in

### REQ CNT-021: Image compare

`med-image-compare` SHALL overlay `beforeSrc` and `afterSrc`, or the `#before` and `#after` templates (also accepted as `#left` and `#right`) instead of them, clipping the top one at the two-way `position` (default 50, clamped to 0-100). Clicking the container SHALL jump the divider there, focus the handle and keep updating while dragging until pointer release; the container SHALL leave vertical touch scrolling to the page. A touch SHALL move the divider and focus the handle only once it moves more horizontally than vertically, or lifts without moving, so a vertical swipe leaves the position and focus unchanged; the mouse events a browser emulates after a tap SHALL NOT move focus off the handle. The handle SHALL be `role="slider"` with `aria-valuemin` 0, `aria-valuemax` 100, `aria-valuenow`, `aria-label` (default "Comparison position") or `aria-labelledby` from `ariaLabelledby`, `aria-valuetext` from `valueText` with `{value}` replaced when set, and `aria-describedby` pointing to text naming the before and after alts, introduced by `beforeLabel` (default "Before") and `afterLabel` (default "After"), when at least one alt is set; it SHALL take `tabindex` (default 0) and `handleClass`, and show the library's focus ring. ArrowLeft/ArrowRight SHALL change position by `step`, PageDown/PageUp by 10 steps, and Home/End SHALL jump to 0/100. When `disabled` it SHALL ignore pointer and keyboard input and the handle SHALL NOT be tabbable. Images SHALL be `aria-hidden` and non-draggable, and each failing image SHALL be replaced by a placeholder independently.

#### Scenario CNT-021.S1: Default position

- **Given** an image compare with no `position`
- **When** it renders
- **Then** the handle reports `aria-valuenow` 50

#### Scenario CNT-021.S2: Keyboard

- **Given** a focused handle
- **When** the user presses End
- **Then** position becomes 100

#### Scenario CNT-021.S3: Clamped drag

- **Given** a drag in progress
- **When** the pointer moves beyond the container edge
- **Then** position stays within 0 to 100

#### Scenario CNT-021.S4: Disabled

- **Given** a disabled compare
- **When** the user clicks or presses keys
- **Then** the position does not change

#### Scenario CNT-021.S5: Focus ring and touch scrolling

- **Given** an image compare
- **When** it renders
- **Then** the handle carries `focus-visible:ring-(length:--focus-ring-width)` and no `ring-offset` class
- **And** the host carries `touch-pan-y` and not `touch-none`

#### Scenario CNT-021.S6: Pointer focuses the handle

- **Given** an image compare, and a disabled one
- **When** the pointer goes down on each container
- **Then** the first one's handle is focused
- **And** the disabled one's handle is not

#### Scenario CNT-021.S7: Description from the alts

- **Given** an image compare with `beforeAlt="Empty room"` and `afterAlt="Furnished room"`, and one with no alts
- **When** they render
- **Then** the first handle's `aria-describedby` points to an element reading "Before: Empty room. After: Furnished room."
- **And** the second handle has no `aria-describedby`

#### Scenario CNT-021.S8: Templates

- **Given** an image compare with `#before` and `#after` templates and no sources, and one with `#left` and `#right` templates
- **When** they render
- **Then** each shows its two templates' content, the before (or left) one inside the clipped layer, and no `<img>` of its own

#### Scenario CNT-021.S9: Handle inputs

- **Given** an image compare with `ariaLabelledby="caption"`, `tabindex` 3, `handleClass="size-10"` and `valueText="{value}% before"`, and one with none of them
- **When** they render, then the first is disabled
- **Then** the first handle has `aria-labelledby="caption"`, `tabindex` 3, the `size-10` class instead of `size-8`, and `aria-valuetext` "50% before", and `tabindex` -1 once disabled
- **And** the second handle has `tabindex` 0, no `aria-labelledby` and no `aria-valuetext`
- **And** neither host element carries a `tabindex` attribute

#### Scenario CNT-021.S10: Page keys

- **Given** a focused handle at position 50 with `step` 1
- **When** the user presses PageUp, then PageDown twice, then PageUp six times
- **Then** the position becomes 60, then 40, then 100

#### Scenario CNT-021.S11: Touch waits for a horizontal move

- **Given** an image compare at position 50
- **When** a touch goes down and moves vertically, then another goes down and moves horizontally, then a third goes down and lifts without moving
- **Then** the vertical touch leaves the position at 50 and the handle unfocused
- **And** the horizontal touch moves the position to where it is and focuses the handle
- **And** the touch that lifts without moving jumps the position to where it lifted and leaves the handle focused, in a real browser too

### REQ CNT-099: Accordion custom toggleicon template

`AccordionTabComponent` SHALL support an optional `<ng-template #toggleicon let-active="active">` content child that replaces the default chevron `<med-icon>` indicator with `{ $implicit: boolean, active: boolean }` context.

#### Scenario CNT-099.S1: Custom toggleicon template renders and updates on expand/collapse

- **Given** an `<med-accordion-tab>` with `<ng-template #toggleicon let-active="active">`
- **When** the tab is collapsed and then clicked to expand
- **Then** the custom toggleicon template renders inside the header button with `active` equal to `false` initially and `true` when expanded

### REQ CNT-100: Galleria glassmorphic navigator relayout and hover visibility

`GalleriaComponent` SHALL render centered circular glassmorphic prev/next navigator buttons (`top-1/2 -translate-y-1/2`, `rounded-full`, `backdrop-blur-md`) with `outline` chevron icons, and SHALL hide them until hover/focus-within when `showItemNavigatorsOnHover` is `true`.

#### Scenario CNT-100.S1: Centered circular navigators and hover-only mode

- **Given** a `med-galleria` with multiple items and `showItemNavigatorsOnHover="true"`
- **When** it renders
- **Then** prev/next buttons use centered circular glassmorphic styling with `outline` icons and `group-hover` / `group-focus-within` visibility classes

### REQ CNT-101: Galleria indicator hover, caption, and itemClick

`GalleriaComponent` SHALL support `changeItemOnIndicatorHover` (switching `activeIndex` on indicator `mouseenter`), `showIndicatorsOnItem`, `GalleriaItem.title` caption overlay, and `(itemClick)` emission when clicking the main item.

#### Scenario CNT-101.S1: Indicator hover, caption scrim, and itemClick

- **Given** a `med-galleria` with `showIndicators="true"`, `changeItemOnIndicatorHover="true"`, and items with `title`
- **When** the user hovers the second indicator and clicks the main item container
- **Then** `activeIndex` updates to `1`, the second item's `title` renders in the caption overlay, and `itemClick` emits that item

### REQ CNT-102: Galleria custom templates

`GalleriaComponent` SHALL support projected `#item`, `#thumbnail`, `#caption`, `#header`, and `#footer` `<ng-template>` slots.

#### Scenario CNT-102.S1: Custom item, thumbnail, caption, header, and footer templates

- **Given** a `med-galleria` with `#item`, `#thumbnail`, `#caption`, `#header`, and `#footer` templates
- **When** it renders
- **Then** all five projected templates render in their respective slots

### REQ CNT-103: Card docs page

The Card docs page SHALL list, in its "On this page" index, the sections Basic, Footer, Form, Advanced and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario CNT-103.S1: Every section works

- **Given** the Card docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a titled card with a footer note; Footer reports the plan upgrade when its button is clicked; Form signs in with the entered email; Advanced shows an avatar overlapping the header image, two tags as the subtitle and a body whose `bodyClass` sets its top padding; Accessibility shows a card exposed as a region named by its title and a card whose `title` heading is level 4

### REQ CNT-104: Panel docs page

The Panel docs page SHALL list, in its "On this page" index, the sections Basic, Toggleable, Controlled, Indicator, Template and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario CNT-104.S1: Every section works

- **Given** the Panel docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a panel without a toggle button; Toggleable collapses and expands its content from the header; Controlled opens and closes its panel from outside buttons; Indicator shows a plus icon while collapsed and a minus icon while expanded; Template shows a rich header, a header action that does not toggle the panel and a footer; Accessibility shows a region named by the panel's header and a level-4 panel heading

### REQ CNT-105: Fieldset docs page

The Fieldset docs page SHALL list, in its "On this page" index, the sections Basic, Toggleable, Controlled, Indicator, Template, Disabled and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario CNT-105.S1: Every section works

- **Given** the Fieldset docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a group named by its legend with no toggle button; Toggleable collapses and expands its content from the legend; Controlled opens and closes its fieldset from outside buttons; Indicator shows a plus icon while collapsed and a minus icon while expanded; Template shows a rich legend that names the group; Disabled disables every field in the group at once; Accessibility shows a group whose name is its legend alone and whose content is a region named by the legend

### REQ CNT-106: Splitter docs page

The Splitter docs page SHALL list, in its "On this page" index, the sections Basic, Vertical, Size, Min and max, Nested, Collapsible, Stateful, Events and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario CNT-106.S1: Every section works

- **Given** the Splitter docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic grows its first panel when the gutter is dragged; Vertical stacks its panels with a gutter whose `aria-orientation` is `horizontal`; Size starts its first panel at a quarter of the width; Min and max keeps its first panel within its limits when dragged past them; Nested resizes an inner panel from the keyboard without moving the outer gutter; Collapsible collapses and restores its side panel on double-click and reports it; Stateful keeps a dragged size after a reload; Events reports the sizes while and after a drag; Accessibility moves its gutter by its `step` with the arrow keys and to the limits with Home and End

### REQ CNT-107: Divider docs page

The Divider docs page SHALL list, in its "On this page" index, the sections Basic, Vertical, Type, Content, Custom and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario CNT-107.S1: Every section works

- **Given** the Divider docs page
- **When** a visitor views each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows horizontal lines spanning their container; Vertical shows vertical lines with a visible height between items; Type shows a solid, a dashed and a dotted line; Content shows each label with a visible line on both sides, its first label near the start, its second centered and its third near the end, and its dashed divider drawn dashed on both sides; Custom shows a line whose color differs from Basic's; Accessibility shows dividers with `role="separator"` and the `aria-orientation` of their orientation

### REQ CNT-108: Inplace docs page

The Inplace docs page SHALL list, in its "On this page" index, the sections Basic, Controlled, Image, Input, Lazy and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario CNT-108.S1: Every section works

- **Given** the Inplace docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic opens an input from its display button, which shows a visible focus ring when reached with Tab, and shows the edited value after closing; Controlled opens and closes its content from an outside button and shows a Save button only while open; Image shows an image after its display button is clicked; Input closes from its own Done button; Lazy has no loaded items before the first activation and shows them after it; Accessibility has a display button named by `displayAriaLabel`, opens with Enter and closes with Escape, returning focus to the display button

### REQ CNT-109: Carousel docs page

The Carousel docs page SHALL list, in its "On this page" index, the sections Basic, Circular, Autoplay, Responsive, Vertical, Templates, Controlled and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario CNT-109.S1: Every section works

- **Given** the Carousel docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic moves to its second page with the next button and with a leftward mouse swipe, and a navigation button shows a visible focus ring when reached with Tab; Circular wraps from its first page to its last with the previous button; Autoplay advances on its own, stops after its pause button is pressed, and keeps its live region off while playing; Responsive shows one item on a 600px-wide viewport; Vertical moves its track vertically; Templates shows its header, footer and custom navigation icons; Controlled goes to the page chosen by an outside button and reports page changes; Accessibility moves focus between indicators with the arrow keys and exposes its slides as labelled groups, with hidden slides not focusable

### REQ CNT-110: Image docs page

The Image docs page SHALL list, in its "On this page" index, the sections Basic, Preview, Preview source, Lazy loading, Fallback, Template and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario CNT-110.S1: Every section works

- **Given** the Image docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a loaded image; Preview opens a dialog from a preview button that shows a visible focus ring and its indicator when reached with Tab, puts focus on the close button, zooms and rotates, and returns focus to the preview button after Escape; Preview source shows a different image in the dialog than inline; Lazy loading renders an image with `loading="lazy"`; Fallback shows the placeholder labeled from `alt` for a missing image; Template shows a custom indicator and custom toolbar icons; Accessibility names its preview button with the image's `alt`

### REQ CNT-111: Image compare docs page

The Image compare docs page SHALL list, in its "On this page" index, the sections Basic, Templates, Responsive, Controlled, Disabled and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario CNT-111.S1: Every section works

- **Given** the Image compare docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic moves its divider when dragged with the mouse, focuses its handle, which shows a visible focus ring, and then moves with the arrow keys; Templates shows its "Before" and "After" labels over the images; Responsive is narrower on a 600px-wide viewport than on a wide one; Controlled sets its position from outside buttons and shows the current position; Disabled ignores a drag and its handle is not in the tab order; Accessibility describes its handle with both images' alts
