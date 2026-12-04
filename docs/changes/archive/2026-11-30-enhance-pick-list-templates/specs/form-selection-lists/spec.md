# Delta: Form Selection Lists

**Capability:** `form-selection-lists`

## ADDED Requirements

### REQ SEL-033: Pick-list checkbox selection

When `showCheckbox` is true, `med-pick-list` SHALL render a decorative checkbox indicator (hidden from assistive technology) in every option, checked when the option is selected, and a select-all control in each list header with `role="checkbox"`, named `"<selectAllLabel> — <header>"` (`selectAllLabel` default "Select all"), whose `aria-checked` is `"true"` when every visible enabled option of that list is selected, `"mixed"` when some are, and `"false"` otherwise. Activating the select-all control by click, Enter or Space SHALL clear the visible enabled options of that list when all are selected, and select them otherwise. The control SHALL have `aria-disabled="true"` and ignore activation when the pick-list is `disabled` or the list has no visible enabled option.

#### Scenario SEL-033.S1: Select all and clear

- **Given** a pick-list with `showCheckbox`, source `['Apple', 'Banana', 'Cherry']` and "Banana" disabled
- **When** the user clicks the "Select all — Available" checkbox, then clicks it again
- **Then** after the first click "Apple" and "Cherry" are selected, their indicators are checked and the control has `aria-checked="true"`
- **And** after the second click no option is selected and the control has `aria-checked="false"`

#### Scenario SEL-033.S2: Partial selection

- **Given** a pick-list with `showCheckbox` and target `['Date', 'Fig']`
- **When** the user clicks "Date", then presses Space on the "Select all — Selected" checkbox
- **Then** after the click the control has `aria-checked="mixed"`
- **And** after Space both target options are selected

#### Scenario SEL-033.S3: Unavailable select-all

- **Given** a pick-list with `showCheckbox` and an empty target list
- **When** the user clicks the "Select all — Selected" checkbox
- **Then** it has `aria-disabled="true"` and `aria-checked="false"`

### REQ SEL-034: Pick-list meta key selection

When `metaKeySelection` is true, a plain click on an enabled option SHALL replace that list's selection with the option, a Ctrl or Meta click SHALL toggle the option, and a Shift click SHALL add every enabled option between the most recently toggled option and the clicked one, inclusive. When `metaKeySelection` is false (default), a click SHALL toggle the option, as before.

#### Scenario SEL-034.S1: Plain and modifier clicks

- **Given** a pick-list with `metaKeySelection` and source `['A', 'B', 'C']`
- **When** the user clicks "A", then "B", then Ctrl-clicks "C", then Ctrl-clicks "B"
- **Then** after the plain clicks only "B" is selected
- **And** after the first Ctrl click "B" and "C" are selected, and after the second only "C"

#### Scenario SEL-034.S2: Shift click range

- **Given** a pick-list with `metaKeySelection` and source `['A', 'B', 'C', 'D']`
- **When** the user clicks "A", then Shift-clicks "C"
- **Then** "A", "B" and "C" are selected and "D" is not

#### Scenario SEL-034.S3: Default toggling

- **Given** a pick-list with source `['A', 'B']` and `metaKeySelection` unset
- **When** the user clicks "A", then "B"
- **Then** both are selected

### REQ SEL-035: Pick-list item and header templates

`med-pick-list` SHALL render each source option through a projected `#sourceItem` template, else `#item`, else the first projected template without a reference name that this component reads, else the item as text; target options SHALL use `#targetItem` in the same order. Item templates SHALL receive the item as `$implicit` and its visible `index`, `selected` and `disabled`. Projected `#sourceHeader` and `#targetHeader` templates SHALL replace the header text of their list.

#### Scenario SEL-035.S1: Per-list item templates

- **Given** source `['Apple']` rendered by a `#sourceItem` template showing `index`, the item and `selected`, and target `['Date']` rendered by a `#targetItem` template
- **When** the user clicks "Apple"
- **Then** the source option shows "0 Apple selected"
- **And** the target option renders through the `#targetItem` template

#### Scenario SEL-035.S2: Shared item template and a header template

- **Given** an `#item` template and a `#sourceHeader` template
- **When** it renders
- **Then** both lists render their options through `#item`
- **And** the source header shows the template and the target header shows `targetHeader`

#### Scenario SEL-035.S3: No item template

- **Given** a pick-list with source `['Apple']` and no projected template
- **When** it renders
- **Then** the source option shows "Apple"

#### Scenario SEL-035.S4: Unnamed template next to a named one

- **Given** an unnamed item template projected after a `#targetHeader` template
- **When** it renders
- **Then** the options render through the unnamed template
- **And** the target header shows the `#targetHeader` template

### REQ SEL-036: Pick-list filter, empty and icon templates

Projected `#sourceFilter` and `#targetFilter` templates SHALL replace the filter box of their list when the filter is shown, receiving the current query as `$implicit` and `options` with `filter(value)`, which applies `value` as the query and emits the list's filter event as typing does, and `reset()`, which clears the query. Projected `#emptySource` and `#emptyTarget` templates SHALL replace `emptyLabel` in their list, and `#emptyFilterSource` and `#emptyFilterTarget` SHALL replace `emptyFilterLabel`. Projected `#moveUpIcon`, `#moveTopIcon`, `#moveDownIcon`, `#moveBottomIcon`, `#moveToTargetIcon`, `#moveAllToTargetIcon`, `#moveToSourceIcon` and `#moveAllToSourceIcon` templates SHALL replace the icon of the matching buttons, which keep their accessible names.

#### Scenario SEL-036.S1: Custom filter

- **Given** `filterBy` `['name']`, source items "Banana" and "Cherry", and a `#sourceFilter` template with buttons calling `options.filter('ban')` and `options.reset()`
- **When** the user activates the filter button, then the reset button
- **Then** after the filter button only "Banana" renders in the source list and `sourceFilter` emits `{ query: 'ban', value: [Banana] }`
- **And** after the reset button both items render
- **And** the source list shows no built-in filter box while the target list still does

#### Scenario SEL-036.S2: Empty templates

- **Given** an empty source list with an `#emptySource` template, target `['Date']` with `filterBy` and an `#emptyFilterTarget` template
- **When** the user types a query no target item matches
- **Then** the source list shows the `#emptySource` template instead of "No items"
- **And** the target list shows the `#emptyFilterTarget` template instead of "No results found"

#### Scenario SEL-036.S3: Icon template

- **Given** a `#moveToTargetIcon` template
- **When** it renders
- **Then** the "Move selected to target" button shows the template instead of its built-in icon and keeps its accessible name
- **And** the "Move all to target" button keeps its built-in icon

## MODIFIED Requirements

### REQ SEL-032: Pick-list documentation page

The `/docs/components/pick-list` page SHALL list its examples in an `EXAMPLES` index and render, for each of Basic, Drag drop, Checkbox, Meta key, Filter, Reorder, Disabled, Template and Accessibility, a section with an `example-*` heading reachable from "On this page", English prose, a live demo and its code block, without console or hydration errors.

#### Scenario SEL-032.S1: Every example section works

- **Given** the built docs site
- **When** a visitor opens `/docs/components/pick-list` and follows each "On this page" link
- **Then** each of the nine sections scrolls into view with its prose, demo and code block
- **And** moving an item, the select-all checkbox, meta key clicks, filtering, reordering, the disabled state, the custom templates and the labelled lists behave as each section describes, with no console or hydration error
