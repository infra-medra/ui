# Delta: Form Selection Lists

**Capability:** `form-selection-lists`

## ADDED Requirements

### REQ SEL-037: Order-list field filter, filter events and reset

When `filterBy` names one or more properties (an array, or a comma-separated string), `med-order-list` SHALL show a filter box and keep only the items where at least one listed property, converted to text (`''` when unset), satisfies `filterMatchMode` (`'contains'` default, `'startsWith'`, `'endsWith'`, `'equals'`) against the trimmed query, or, for `'notContains'` and `'notEquals'`, where every listed property does, both sides lowered with `toLocaleLowerCase(filterLocale)` (the runtime default locale when `filterLocale` is unset), as Select and PickList already match. An empty query SHALL keep every item. The filter box SHALL be named by `filterAriaLabel`, falling back to `filterPlaceholder`. Each time the user edits the filter box, the `filter` output SHALL emit `{ query, value }`, where `query` is the trimmed text and `value` the items now visible. While a query hides every item, the list SHALL show `emptyFilterLabel` (default "No results found") instead of `emptyLabel`. Calling `resetFilter()` SHALL clear the query and the filter box and show every item again. While a query is active, dragging an option onto another SHALL move the dragged item to the drop target's position in `value`.

#### Scenario SEL-037.S1: Match mode on listed fields

- **Given** items `{ name: 'Avocado', group: 'Fruit' }`, `{ name: 'Carrot', group: 'Root' }` and `{ name: 'Cabbage', group: 'Leaf' }`, `filterBy` `'name,group'` and `filterMatchMode` `'startsWith'`
- **When** the user types "CA" in the filter box
- **Then** only "Carrot" and "Cabbage" render
- **And** `filter` emits `{ query: 'CA', value: [Carrot, Cabbage] }`

#### Scenario SEL-037.S2: Negative mode on every field

- **Given** items `{ name: 'Avocado', group: 'Fruit' }`, `{ name: 'Carrot', group: 'Root' }` and `{ name: 'Fig', group: 'Fruit' }`, `filterBy` `['name', 'group']` and `filterMatchMode` `'notContains'`
- **When** the user types "fruit" in the filter box
- **Then** only "Carrot" renders

#### Scenario SEL-037.S3: Locale-aware case folding and filter name

- **Given** an item `{ name: 'İzmir' }`, `filterBy` `['name']`, `filterLocale` `'tr'` and `filterAriaLabel` "Search cities"
- **When** the user types "İZMİR" in the filter box
- **Then** the item renders
- **And** the filter box is named "Search cities"

#### Scenario SEL-037.S4: No filter results

- **Given** a list filtered by `filterBy` `['name']`
- **When** the user types a query no item matches
- **Then** the list shows "No results found"
- **And** it does not show "No items"

#### Scenario SEL-037.S5: Reset from code

- **Given** a list filtered by `filterBy` `['name']` showing one of three items after the user typed a query
- **When** the consumer calls `resetFilter()`
- **Then** all three items render
- **And** the filter box is empty

#### Scenario SEL-037.S6: Drag while filtered

- **Given** items "Apple", "Banana", "Blueberry" and "Cherry" with `filterBy` `['name']` and the query "b"
- **When** the user drags "Blueberry" onto "Banana"
- **Then** `value` becomes "Apple", "Blueberry", "Banana", "Cherry"

### REQ SEL-038: Order-list disabled items, data key, sizing and controls position

`itemDisabled` SHALL decide which items are disabled: a disabled item SHALL have `aria-disabled="true"`, SHALL ignore click, Enter and Space selection, SHALL not be draggable and SHALL be skipped by range and select-all keys, while staying focusable. When `dataKey` names a property, selection membership and the move buttons SHALL compare items by that property, so a selected item stays selected when the consumer replaces it with a new object carrying the same key, and the list SHALL track items by it. `scrollHeight` (default `'18rem'`) SHALL set the maximum height of the listbox, and `listClass` SHALL be merged into the list container. `controlsPosition` SHALL render the move buttons before the list when `'left'` (default) and after it when `'right'`.

#### Scenario SEL-038.S1: Disabled item

- **Given** items "Apple", "Banana" and "Cherry" with `itemDisabled` true for "Banana"
- **When** the user clicks "Banana", then focuses it and presses Enter
- **Then** "Banana" has `aria-disabled="true"`, stays unselected and is not draggable
- **And** "Apple" and "Cherry" have no `aria-disabled` and are draggable

#### Scenario SEL-038.S2: Selection by data key

- **Given** items `{ id: 1, name: 'Apple' }`, `{ id: 2, name: 'Banana' }` and `{ id: 3, name: 'Cherry' }` with `dataKey` `'id'`, and "Cherry" selected
- **When** the consumer replaces `value` with new objects carrying the same `id`s and the user activates Move to top
- **Then** "Cherry" was still selected before the move
- **And** `value` becomes the new "Cherry", "Apple" and "Banana" objects

#### Scenario SEL-038.S3: List sizing and class

- **Given** an order-list with `scrollHeight` `'10rem'` and `listClass` `'w-60'`
- **When** it renders
- **Then** the listbox has a maximum height of `10rem`
- **And** the list container has the class `w-60`

#### Scenario SEL-038.S4: Controls position

- **Given** an order-list with `controlsPosition` `'right'`
- **When** it renders
- **Then** the move buttons come after the list container in document order

### REQ SEL-039: Order-list accessible names and range keyboard selection

`med-order-list` SHALL name its listbox with `ariaLabel`, falling back to `header`; when `ariaLabelledBy` is set it SHALL set `aria-labelledby` on the listbox and drop the `header` fallback. With focus on an option, ArrowUp/ArrowDown, Home and End SHALL move across the visible options only. Shift+ArrowDown and Shift+ArrowUp SHALL move focus to the next or previous option and toggle its selection; Shift+Space SHALL select every option between the most recently toggled option and the focused one, inclusive; Ctrl+Shift+Home and Ctrl+Shift+End (or Meta instead of Ctrl) SHALL select the focused option and every option up to the first or last and move focus there; Ctrl+A (or Meta+A) SHALL select every visible option, or clear the selection when all are already selected.

#### Scenario SEL-039.S1: Accessible names

- **Given** an order-list with `header` "Steps" and `ariaLabel` "Deployment steps", and a second one with `header` "Steps" and `ariaLabelledBy` "steps-title"
- **When** they render
- **Then** the first listbox is named "Deployment steps"
- **And** the second listbox has `aria-labelledby="steps-title"` and no `aria-label`

#### Scenario SEL-039.S2: Shift and arrow keys

- **Given** four items, none selected, with focus on the first
- **When** the user presses Shift+ArrowDown twice, then Shift+ArrowUp
- **Then** focus is on the second item
- **And** the third item is selected and the first, second and fourth are not

#### Scenario SEL-039.S3: Shift and Space range

- **Given** four items and the user has clicked the first
- **When** the user presses ArrowDown twice and then Shift+Space
- **Then** the first three items are selected and the fourth is not

#### Scenario SEL-039.S4: Ctrl, Shift and End

- **Given** four items, none selected, with focus on the second
- **When** the user presses Ctrl+Shift+End
- **Then** the second, third and fourth items are selected
- **And** focus is on the fourth item

#### Scenario SEL-039.S5: Meta, Shift and Home

- **Given** four items, none selected, with focus on the third
- **When** the user presses Meta+Shift+Home
- **Then** the first three items are selected
- **And** focus is on the first item

#### Scenario SEL-039.S6: Select all from the keyboard

- **Given** four items of which the second is disabled, with focus on the first
- **When** the user presses Ctrl+A
- **Then** the first, third and fourth items are selected and the second is not
- **And** pressing Meta+A again clears the selection

#### Scenario SEL-039.S7: Keys stay on the visible options

- **Given** items "Apple", "Banana", "Blueberry" and "Cherry" with `filterBy` `['name']` and the query "b", and focus on "Blueberry"
- **When** the user presses ArrowDown, then End
- **Then** focus is on "Banana" after ArrowDown
- **And** focus is on "Blueberry" after End

### REQ SEL-040: Order-list reorder and focus events

`med-order-list` SHALL emit `reorder` with the moved items whenever a move button or a drag changes the order of `value`, and SHALL not emit it when the order does not change. It SHALL emit `listFocus` with the `FocusEvent` when focus enters the listbox from outside it, and `listBlur` when focus leaves the listbox for outside it; moving between options SHALL emit neither.

#### Scenario SEL-040.S1: Reorder events from the buttons

- **Given** items "A", "B", "C" and "D" with "C" selected
- **When** the user activates Move up, Move to top, Move down and Move to bottom in turn
- **Then** `reorder` emits `['C']` four times
- **And** `value` ends as "A", "B", "D", "C"

#### Scenario SEL-040.S2: Reorder event from a drag

- **Given** items "A", "B" and "C"
- **When** the user drags "A" onto "C", then drags "B" onto itself
- **Then** `reorder` emits `['A']` once

#### Scenario SEL-040.S3: Focus and blur events

- **Given** an order-list with items and a button outside it
- **When** focus moves from the outside button to the first option, then to the second, then back to the outside button
- **Then** `listFocus` emits once and `listBlur` emits once

### REQ SEL-041: Order-list documentation page

The `/docs/components/order-list` page SHALL list its examples in an `EXAMPLES` index and render, for each of Basic, Drag drop, Filter, Disabled and Accessibility, a section with an `example-*` heading reachable from "On this page", English prose, a live demo and its code block, without console or hydration errors.

#### Scenario SEL-041.S1: Every example section works

- **Given** the built docs site
- **When** a visitor opens `/docs/components/order-list` and follows each "On this page" link
- **Then** each of the five sections scrolls into view with its prose, demo and code block
- **And** moving a selected item, dragging an item, filtering, the disabled state and the labelled list with range keys behave as each section describes, with no console or hydration error

## MODIFIED Requirements

### REQ SEL-022: Order-list drag, keyboard and disabled

Order-list SHALL support ArrowUp/ArrowDown (wrapping), Home/End and Enter/Space on options, SHALL allow dragging one enabled item to a new position when `dragdrop` is on (default) regardless of selection, and when `disabled` SHALL block selection, disable all move buttons and the filter box, remove options from the tab order and set `aria-disabled`. `filterBy` SHALL filter as SEL-037 describes.

#### Scenario SEL-022.S1: Drag

- **Given** dragdrop is on
- **When** an item is dragged onto another
- **Then** only the dragged item moves to that position

#### Scenario SEL-022.S2: Disabled

- **Given** `disabled` is on
- **When** the user clicks an item
- **Then** it is not selected

#### Scenario SEL-022.S3: Disabled filter box

- **Given** an order-list with `disabled` and `filterBy` `['name']`
- **When** it renders
- **Then** the filter box is disabled
