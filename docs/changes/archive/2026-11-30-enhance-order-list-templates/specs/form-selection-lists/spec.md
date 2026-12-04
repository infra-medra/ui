# Delta: Form Selection Lists

**Capability:** `form-selection-lists`

## ADDED Requirements

### REQ SEL-042: Order-list checkbox selection

When `showCheckbox` is true, `med-order-list` SHALL render a decorative checkbox indicator (hidden from assistive technology) in every option, checked when the option is selected, and a select-all control above the list with `role="checkbox"`, named `"<selectAllLabel> — <header>"` when `header` is set and `selectAllLabel` otherwise (`selectAllLabel` default "Select all"), whose `aria-checked` is `"true"` when every visible enabled option is selected, `"mixed"` when some are, and `"false"` otherwise. Activating the select-all control by click, Enter or Space SHALL clear the visible enabled options when all are selected, and select them otherwise. The control SHALL have `aria-disabled="true"`, leave the tab order and ignore activation when the order-list is `disabled` or has no visible enabled option.

#### Scenario SEL-042.S1: Select all and clear

- **Given** an order-list with `showCheckbox`, `header` "Fruits", items `['Apple', 'Banana', 'Cherry']` and "Banana" disabled
- **When** the user clicks the "Select all — Fruits" checkbox, then clicks it again
- **Then** after the first click "Apple" and "Cherry" are selected, their indicators are checked, the "Banana" indicator is not, and the control has `aria-checked="true"`
- **And** after the second click no option is selected and the control has `aria-checked="false"`

#### Scenario SEL-042.S2: Partial selection and keys

- **Given** an order-list with `showCheckbox`, no `header` and items `['Date', 'Fig', 'Kiwi']`
- **When** the user clicks "Date", then presses Space on the "Select all" checkbox, then presses Enter on it
- **Then** after the click the control has `aria-checked="mixed"`
- **And** after Space all three options are selected, and after Enter none is

#### Scenario SEL-042.S3: Unavailable when empty or disabled

- **Given** an order-list with `showCheckbox` and no items, and a second one with `showCheckbox`, `disabled` and items `['Apple']`
- **When** the user clicks and presses Space on each "Select all" checkbox
- **Then** each has `aria-disabled="true"`, `aria-checked="false"` and `tabindex="-1"`
- **And** no option of the second order-list is selected

#### Scenario SEL-042.S4: Unavailable when every option is disabled

- **Given** an order-list with `showCheckbox` and items "Apple" and "Banana", both disabled by `itemDisabled`
- **When** the user clicks the "Select all" checkbox
- **Then** it has `aria-disabled="true"` and `aria-checked="false"`
- **And** no option is selected

#### Scenario SEL-042.S5: Unavailable when the filter hides every option

- **Given** an order-list with `showCheckbox`, `filterBy` `['name']` and items "Apple" and "Banana"
- **When** the user types "zzz" in the filter box and clicks the "Select all" checkbox
- **Then** it has `aria-disabled="true"` and `aria-checked="false"`
- **And** after clearing the filter no option is selected

### REQ SEL-043: Order-list meta key selection

When `metaKeySelection` is true, a plain click on an enabled option SHALL replace the selection with the option, a Ctrl or Meta click SHALL toggle the option, and a Shift click SHALL add every enabled option between the most recently toggled option and the clicked one, inclusive. When `metaKeySelection` is false (default), a click SHALL toggle the option, as before.

#### Scenario SEL-043.S1: Plain and modifier clicks

- **Given** an order-list with `metaKeySelection` and items `['A', 'B', 'C']`
- **When** the user clicks "A", then "B", then Ctrl-clicks "C", then Meta-clicks "B"
- **Then** after the plain clicks only "B" is selected
- **And** after the Ctrl click "B" and "C" are selected, and after the Meta click only "C"

#### Scenario SEL-043.S2: Shift click range

- **Given** an order-list with `metaKeySelection`, items `['A', 'B', 'C', 'D', 'E']` and "C" disabled
- **When** the user clicks "A", then Shift-clicks "D"
- **Then** "A", "B" and "D" are selected
- **And** "C" and "E" are not

#### Scenario SEL-043.S3: Default toggling

- **Given** an order-list with items `['A', 'B']` and `metaKeySelection` unset
- **When** the user clicks "A", then "B"
- **Then** both are selected

### REQ SEL-044: Order-list item and header templates

`med-order-list` SHALL render each option through a projected `#item` template, else the first projected template without a reference name that this component reads, else the item as text. Item templates SHALL receive the item as `$implicit` and its visible `index`, `selected` and `disabled`. A projected `#header` template SHALL replace the header text, and SHALL render even when `header` is empty.

#### Scenario SEL-044.S1: Item template context

- **Given** items `['Apple', 'Banana']` with "Banana" disabled, rendered by an `#item` template showing `index`, the item, `selected` and `disabled`
- **When** the user clicks "Apple"
- **Then** the first option shows "0 Apple selected enabled"
- **And** the second option shows "1 Banana unselected disabled"

#### Scenario SEL-044.S2: Header template

- **Given** an order-list with `header` unset and a `#header` template
- **When** it renders
- **Then** the header area shows the template

#### Scenario SEL-044.S3: No item template

- **Given** an order-list with items `['Apple']` and no projected template
- **When** it renders
- **Then** the option shows "Apple"

#### Scenario SEL-044.S4: Unnamed template next to a named one

- **Given** an unnamed item template projected after a `#header` template
- **When** it renders
- **Then** the options render through the unnamed template
- **And** the header shows the `#header` template

### REQ SEL-045: Order-list filter, empty and icon templates

A projected `#filter` template SHALL replace the filter box when the filter is shown, receiving the current query as `$implicit` and `options` with `filter(value)`, which applies `value` as the query and emits `filter` as typing does, and `reset()`, which clears the query. A projected `#empty` template SHALL replace `emptyLabel` and `#emptyFilter` SHALL replace `emptyFilterLabel`. Projected `#moveUpIcon`, `#moveTopIcon`, `#moveDownIcon` and `#moveBottomIcon` templates SHALL replace the icon of the matching button, which keeps its accessible name.

#### Scenario SEL-045.S1: Custom filter

- **Given** `filterBy` `['name']`, items "Banana" and "Cherry", and a `#filter` template showing the query and buttons calling `options.filter('ban')` and `options.reset()`
- **When** the user activates the filter button, then the reset button
- **Then** after the filter button only "Banana" renders, the template shows "ban" and `filter` emits `{ query: 'ban', value: [Banana] }`
- **And** after the reset button both items render and the template shows an empty query
- **And** the order-list shows no built-in filter box

#### Scenario SEL-045.S2: Empty template

- **Given** an order-list with no items and an `#empty` template
- **When** it renders
- **Then** the list shows the template instead of "No items"

#### Scenario SEL-045.S3: Empty filter template

- **Given** items "Apple" with `filterBy` `['name']` and an `#emptyFilter` template
- **When** the user types a query no item matches
- **Then** the list shows the template instead of "No results found"

#### Scenario SEL-045.S4: Icon templates

- **Given** `#moveUpIcon`, `#moveTopIcon`, `#moveDownIcon` and `#moveBottomIcon` templates, each with distinct content
- **When** it renders
- **Then** the Move up, Move to top, Move down and Move to bottom buttons each show only their own template and no built-in icon
- **And** each button keeps its accessible name

## MODIFIED Requirements

### REQ SEL-041: Order-list documentation page

The `/docs/components/order-list` page SHALL list its examples in an `EXAMPLES` index and render, for each of Basic, Drag drop, Checkbox, Meta key, Filter, Disabled, Template and Accessibility, a section with an `example-*` heading reachable from "On this page", English prose, a live demo and its code block, without console or hydration errors.

#### Scenario SEL-041.S1: Every example section works

- **Given** the built docs site
- **When** a visitor opens `/docs/components/order-list` and follows each "On this page" link
- **Then** each of the eight sections scrolls into view with its prose, demo and code block
- **And** moving a selected item, dragging an item, the select-all checkbox (select, clear and mixed), meta key clicks (plain, Ctrl and Shift), filtering, the disabled state, the custom templates and the labelled list with range keys behave as each section describes, with no console or hydration error
