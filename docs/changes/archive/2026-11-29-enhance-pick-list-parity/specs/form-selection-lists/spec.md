# Delta: Form Selection Lists

**Capability:** `form-selection-lists`

## ADDED Requirements

### REQ SEL-028: Pick-list field filter and filter events

When `filterBy` names one or more properties (an array, or a comma-separated string) and `filterPredicate` is null, `med-pick-list` SHALL keep, in the list being searched, only the items where at least one listed property, converted to text (`''` when unset), satisfies `filterMatchMode` (`'contains'` default, `'startsWith'`, `'endsWith'`, `'equals'`) against the trimmed query, or, for `'notContains'` and `'notEquals'`, where every listed property does, as Select and Listbox already match, both sides lowered with `toLocaleLowerCase(filterLocale)` (the runtime default locale when `filterLocale` is unset). An empty query SHALL keep every item. When `filterPredicate` is set it SHALL take priority over `filterBy`. Each time the user edits a filter box, the list's `sourceFilter` or `targetFilter` output SHALL emit `{ query, value }`, where `query` is the trimmed text and `value` the items now visible in that list. While a query hides every item of a list, that list SHALL show `emptyFilterLabel` (default "No results found") instead of `emptyLabel`.

#### Scenario SEL-028.S1: Match mode on listed fields

- **Given** source items `{ name: 'Avocado', group: 'Fruit' }`, `{ name: 'Carrot', group: 'Root' }` and `{ name: 'Cabbage', group: 'Leaf' }`, `filterBy` `'name,group'` and `filterMatchMode` `'startsWith'`
- **When** the user types "CA" in the source filter box
- **Then** only "Carrot" and "Cabbage" render in the source list
- **And** `sourceFilter` emits `{ query: 'CA', value: [Carrot, Cabbage] }`

#### Scenario SEL-028.S2: Locale-aware case folding

- **Given** a target item `{ name: 'İzmir' }`, `filterBy` `['name']` and `filterLocale` `'tr'`
- **When** the user types "İZMİR" in the target filter box
- **Then** the item renders in the target list
- **And** `targetFilter` emits `{ query: 'İZMİR', value: [İzmir] }`

#### Scenario SEL-028.S3: No filter results

- **Given** a source list filtered by `filterBy` `['name']`
- **When** the user types a query no item matches
- **Then** the source list shows "No results found"
- **And** it does not show "No items"

#### Scenario SEL-028.S4: Predicate priority

- **Given** a pick-list with both a `filterPredicate` and `filterBy`
- **When** the user types in the source filter box
- **Then** the visible items are the ones the predicate keeps

### REQ SEL-029: Pick-list disabled state, per-list item disabling, data key and list sizing

When `disabled` is true, `med-pick-list` SHALL disable every transfer and reorder button and both filter boxes, SHALL set `aria-disabled="true"` on both listboxes, and SHALL ignore click, double-click, keyboard selection and drag on every item. `sourceItemDisabled` and `targetItemDisabled` SHALL decide which items are disabled in the source and target list respectively, each falling back to `itemDisabled` when unset. When `dataKey` names a property, selection membership SHALL compare items by that property, so a selected item stays selected when the consumer replaces it with a new object carrying the same key, and the lists SHALL track items by it. `scrollHeight` (default `'18rem'`) SHALL set the maximum height of both listboxes, and `sourceListClass` and `targetListClass` SHALL be merged into the source and target list containers.

#### Scenario SEL-029.S1: Disabled pick-list

- **Given** a pick-list with `disabled`, `filterBy` `['name']`, two source items and one target item
- **When** it renders
- **Then** every button and both filter boxes are disabled, both listboxes have `aria-disabled="true"` and no item is draggable
- **And** clicking, double-clicking or pressing Enter on a source item leaves it unselected and in the source list

#### Scenario SEL-029.S2: Per-list disabled items

- **Given** source `['Apple', 'Banana']`, target `['Cherry', 'Date']`, `itemDisabled` true for "Banana" and "Date", and `sourceItemDisabled` true for "Apple" only
- **When** it renders
- **Then** "Apple" has `aria-disabled="true"` and "Banana" does not
- **And** "Date" has `aria-disabled="true"` and "Cherry" does not

#### Scenario SEL-029.S3: Selection by data key

- **Given** source items `{ id: 1, name: 'Apple' }` and `{ id: 2, name: 'Banana' }` with `dataKey` `'id'`, and "Apple" selected
- **When** the consumer replaces `source` with new objects carrying the same `id`s and the user activates Move selected to target
- **Then** "Apple" was still selected before the move
- **And** the target holds the new "Apple" object and the source holds only "Banana"

#### Scenario SEL-029.S4: List sizing and classes

- **Given** a pick-list with `scrollHeight` `'10rem'` and `sourceListClass` `'w-60'`
- **When** it renders
- **Then** both listboxes have a maximum height of `10rem`
- **And** the source list container has the class `w-60` and the target list container does not

### REQ SEL-030: Pick-list accessible names and range keyboard selection

`med-pick-list` SHALL name the source and target listboxes with `sourceAriaLabel` and `targetAriaLabel`, each falling back to its header, and the source and target filter boxes with `sourceFilterAriaLabel` and `targetFilterAriaLabel`, each falling back to its placeholder. In each list, with focus on an option: Shift+ArrowDown and Shift+ArrowUp SHALL move focus to the next or previous option and toggle its selection; Shift+Space SHALL select every option between the most recently toggled option and the focused one, inclusive; Ctrl+Shift+Home and Ctrl+Shift+End (or Meta instead of Ctrl) SHALL select the focused option and every option up to the first or last and move focus there; Ctrl+A (or Meta+A) SHALL select every visible option of that list, or clear the selection when all are already selected. Range and select-all keys SHALL skip disabled options.

#### Scenario SEL-030.S1: Accessible names with fallbacks

- **Given** `sourceAriaLabel` "Available fruits", `targetAriaLabel` "Chosen fruits", `sourceFilterAriaLabel` "Search available fruits" and `filterBy` `['name']`
- **When** it renders
- **Then** the listboxes are named "Available fruits" and "Chosen fruits"
- **And** the source filter box is named "Search available fruits" and the target one "Search"

#### Scenario SEL-030.S2: Shift and arrow keys

- **Given** four source items, none selected, with focus on the first
- **When** the user presses Shift+ArrowDown twice
- **Then** focus is on the third item
- **And** the second and third items are selected and the first and fourth are not

#### Scenario SEL-030.S3: Shift and Space range

- **Given** four source items and the user has clicked the first
- **When** the user presses ArrowDown twice and then Shift+Space
- **Then** the first three items are selected and the fourth is not

#### Scenario SEL-030.S4: Ctrl, Shift and End

- **Given** four source items, none selected, with focus on the second
- **When** the user presses Ctrl+Shift+End
- **Then** the second, third and fourth items are selected
- **And** focus is on the fourth item

#### Scenario SEL-030.S5: Ctrl, Shift and Home

- **Given** four target items, none selected, with focus on the third
- **When** the user presses Ctrl+Shift+Home
- **Then** the first three items are selected
- **And** focus is on the first item

#### Scenario SEL-030.S6: Select all from the keyboard

- **Given** four source items of which the second is disabled, with focus on the first
- **When** the user presses Ctrl+A
- **Then** the first, third and fourth items are selected and the second is not
- **And** pressing Ctrl+A again clears the selection

### REQ SEL-031: Pick-list reorder, selection and focus events

`med-pick-list` SHALL emit `sourceReorder` or `targetReorder` with the moved items whenever the reorder buttons or a drag within the same list change that list's order. It SHALL emit `sourceSelect` or `targetSelect` with the list's whole selection whenever that selection changes, including when a transfer clears it. It SHALL emit `listFocus` with the `FocusEvent` when focus enters a listbox from outside it, and `listBlur` when focus leaves a listbox for outside it; moving between options of the same list SHALL emit neither.

#### Scenario SEL-031.S1: Reorder event from the buttons

- **Given** target `['A', 'B', 'C']` with "C" selected
- **When** the user activates the target's Move up button
- **Then** the target becomes `['A', 'C', 'B']`
- **And** `targetReorder` emits `['C']`

#### Scenario SEL-031.S2: Reorder event from a drag

- **Given** source `['A', 'B', 'C']`
- **When** the user drags "A" onto "C" in the source list
- **Then** `sourceReorder` emits `['A']`
- **And** no transfer event emits

#### Scenario SEL-031.S3: Selection events

- **Given** source `['Apple', 'Banana']`
- **When** the user clicks "Apple", then "Banana", then activates Move selected to target
- **Then** `sourceSelect` emits `['Apple']`, then `['Apple', 'Banana']`, then `[]`

#### Scenario SEL-031.S4: Focus and blur events

- **Given** a pick-list with source items and a button outside it
- **When** focus moves from the outside button to the first source option, then to the second, then back to the outside button
- **Then** `listFocus` emits once and `listBlur` emits once

### REQ SEL-032: Pick-list documentation page

The `/docs/components/pick-list` page SHALL list its examples in an `EXAMPLES` index and render, for each of Basic, Drag drop, Filter, Reorder, Disabled and Accessibility, a section with an `example-*` heading reachable from "On this page", English prose, a live demo and its code block, without console or hydration errors.

#### Scenario SEL-032.S1: Every example section works

- **Given** the built docs site
- **When** a visitor opens `/docs/components/pick-list` and follows each "On this page" link
- **Then** each of the six sections scrolls into view with its prose, demo and code block
- **And** moving an item, filtering, reordering, the disabled state and the labelled lists behave as each section describes, with no console or hydration error

## MODIFIED Requirements

### REQ SEL-024: Pick-list filtering, disabled items and reordering

Pick-list SHALL show a filter box per list only when `filterPredicate` or `filterBy` is set and that list's `showSourceFilter` or `showTargetFilter` is on, SHALL apply move-all only to currently visible items, SHALL exclude items disabled in their current list (`sourceItemDisabled` or `targetItemDisabled`, else `itemDisabled`) from selection, move-all, double-click and drag, and SHALL offer reorder buttons per list unless `showSourceControls` or `showTargetControls` is off. With `keepSelection`, moved items SHALL arrive selected.

#### Scenario SEL-024.S1: Filtered move-all

- **Given** a filter shows two of five source items
- **When** the user activates Move all
- **Then** only those two move

#### Scenario SEL-024.S2: Disabled item

- **Given** an item flagged disabled
- **When** the user clicks it
- **Then** it is not selected and has aria-disabled
