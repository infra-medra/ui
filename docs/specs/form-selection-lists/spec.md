# Form Selection Lists

**Capability:** `form-selection-lists`
**ID prefix:** `SEL`
**Paths:** `projects/medra/ui/src/lib/select/**`, `projects/medra/ui/src/lib/multi-select/**`, `projects/medra/ui/src/lib/autocomplete/**`, `projects/medra/ui/src/lib/cascade-select/**`, `projects/medra/ui/src/lib/tree-select/**`, `projects/medra/ui/src/lib/listbox/**`, `projects/medra/ui/src/lib/order-list/**`, `projects/medra/ui/src/lib/pick-list/**`

## Purpose

Lets users choose one or several values from option lists, trees and paired lists in forms. Covers Select, Multi-select, Autocomplete, Cascade-select, Tree-select, Listbox, Order-list and Pick-list, all usable with forms.

## Requirements

### REQ SEL-001: Select opens a listbox panel and commits one option

A `med-select` SHALL open a listbox panel when its trigger is clicked, or when ArrowDown or ArrowUp is pressed on the closed trigger, and SHALL commit the chosen option's value and close the panel when an option is picked. A disabled Select SHALL NOT open.

#### Scenario SEL-001.S1: Pick an option by keyboard

- **Given** a Select with three options and nothing selected
- **When** the user opens it with ArrowDown, moves with ArrowDown and presses Enter
- **Then** the value of the highlighted option is committed and the panel closes
- **And** the trigger shows the option label

#### Scenario SEL-001.S2: Disabled Select

- **Given** a disabled Select
- **When** the user clicks the trigger
- **Then** the panel does not open and no panel events are emitted

#### Scenario SEL-001.S3: Placeholder

- **Given** a Select with no value, including after the form writes null
- **When** the Select renders
- **Then** the placeholder is shown and no stray label appears

### REQ SEL-002: Select skips disabled options and closes on Escape

A Select panel SHALL skip disabled options during keyboard navigation and SHALL close on Escape without changing the value.

#### Scenario SEL-002.S1: Skip disabled

- **Given** a panel whose second option is disabled
- **When** the user presses ArrowDown twice from the first option
- **Then** the active option is the third one

#### Scenario SEL-002.S2: Escape

- **Given** an open panel with a highlighted option
- **When** the user presses Escape
- **Then** the panel closes and the value is unchanged

### REQ SEL-003: Option mapping, groups and dataKey

The option-based components (`med-select`, `med-multi-select`, `med-listbox`) SHALL read labels, values, disabled state and group children from the fields named by `optionLabel`, `optionValue`, `optionDisabled`, `optionGroupLabel` and `optionGroupChildren`, SHALL render groups as non-interactive headers followed by their options, and SHALL match object values by the `dataKey` field instead of by reference when `dataKey` is set.

#### Scenario SEL-003.S1: Custom field names

- **Given** options whose label is stored under a custom field and `optionLabel` set to that field
- **When** the list renders
- **Then** each row shows the value of that field

#### Scenario SEL-003.S2: Grouped options

- **Given** options with nested groups
- **When** the panel renders
- **Then** each group appears as a header that cannot be selected, followed by its options

#### Scenario SEL-003.S3: dataKey matching

- **Given** a form value that is an equal object but not the same reference, and `dataKey` set
- **When** the value is written
- **Then** the matching option is shown as selected

### REQ SEL-004: Select filtering

When `filter` is on, the Select panel SHALL show a search box that narrows the options by label containing the text, SHALL match the fields listed in `filterBy` when set, SHALL use prefix matching when `filterMatchMode` is `startsWith`, and SHALL emit `filtered` with the typed text.

#### Scenario SEL-004.S1: Default match

- **Given** a filtering Select
- **When** the user types text that appears in the middle of a label
- **Then** that option stays visible

#### Scenario SEL-004.S2: Starts with

- **Given** `filterMatchMode` is `startsWith`
- **When** the user types text that only appears in the middle of a label
- **Then** that option is hidden

#### Scenario SEL-004.S3: Filter reset

- **Given** `resetFilterOnHide` is on and filter text is entered
- **When** the panel closes and reopens
- **Then** the filter text is empty

### REQ SEL-005: Select clear, loading and editable modes

A Select SHALL show a clear button only when `showClear` is on and a value exists, SHALL clear without reopening the panel, and SHALL show a loading indicator instead of the options while `loading` is on. When `editable` is on it SHALL render a typeable input that commits the typed text as the value on every keystroke and commits null when emptied.

#### Scenario SEL-005.S1: Clear

- **Given** `showClear` is on and a value is selected
- **When** the user clicks the clear button
- **Then** the value becomes null, `cleared` is emitted and the panel stays closed

#### Scenario SEL-005.S2: Loading

- **Given** `loading` is on
- **When** the panel is open
- **Then** a spinner is shown instead of the option list

#### Scenario SEL-005.S3: Editable typing

- **Given** an editable Select
- **When** the user types text
- **Then** the typed text is committed live as the value
- **But** picking a real option from the panel takes priority and shows its label

### REQ SEL-006: Select events and field attributes

The Select and Multi-select SHALL emit panel events in the order before-show, show, before-hide, hide, SHALL emit `fieldClick`, `inputFocus` and `inputBlur`, and SHALL NOT emit `inputBlur` when focus moves into the open panel. They SHALL expose `ariaLabel`, `ariaLabelledBy`, `required` (as `aria-required`, without validating), `invalid` (as `aria-invalid`), `inputId` and `name` on the field.

#### Scenario SEL-006.S1: Panel event order

- **Given** a closed Select
- **When** the user opens and then closes it
- **Then** the four panel events fire in the documented order

#### Scenario SEL-006.S2: Invalid state

- **Given** `invalid` is on
- **When** the field renders
- **Then** `aria-invalid` is true

#### Scenario SEL-006.S3: Blur into panel

- **Given** the panel is open and the field is focused
- **When** focus moves into the panel
- **Then** `inputBlur` is not emitted

### REQ SEL-007: Multi-select toggles several options

A `med-multi-select` SHALL keep its panel open while options are toggled, SHALL add or remove an option each time it is picked, SHALL emit `selectionChanged` with the new list and the toggled value, and SHALL NOT toggle a disabled option.

#### Scenario SEL-007.S1: Toggle

- **Given** an open multi-select
- **When** the user picks an option twice
- **Then** it is added and then removed, and the panel stays open

#### Scenario SEL-007.S2: Escape keeps picks

- **Given** two options are picked
- **When** the user presses Escape
- **Then** the panel closes and both values remain

### REQ SEL-008: Multi-select summary and chips

A Multi-select SHALL summarize the choice as comma-joined labels up to `maxSelectedLabels` (default 2) and then as `selectedItemsLabel` (default "{0} selected"), and with `display="chip"` SHALL render removable chips whose removal emits `chipRemoved` followed by `selectionChanged`.

#### Scenario SEL-008.S1: Collapse

- **Given** three options are picked and the default limit
- **When** the field renders
- **Then** it shows "3 selected"

#### Scenario SEL-008.S2: Chip removal

- **Given** chip display with two chips
- **When** the user removes one chip
- **Then** `chipRemoved` emits its value and the remaining value stays selected

### REQ SEL-009: Multi-select select-all, limit and clear

A Multi-select SHALL show a select-all control by default (hidden when `showToggleAll` is off) that selects every enabled option and emits `selectAllChanged`, SHALL respect `selectionLimit`, and SHALL clear the whole selection without reopening the panel when the clear button is used.

#### Scenario SEL-009.S1: Select all

- **Given** a multi-select with a disabled option
- **When** the user activates select-all
- **Then** every enabled option is selected and the disabled one is not
- **And** `selectAllChanged` emits checked

#### Scenario SEL-009.S2: Clear all

- **Given** `showClear` is on and values are selected
- **When** the user clicks clear
- **Then** the selection is empty, `cleared` is emitted and then `selectionChanged` with an empty list

### REQ SEL-010: Autocomplete search flow

A `med-autocomplete` SHALL emit `search` with the typed text only after `minLength` characters have been typed and `searchDelay` ms (default 300) have elapsed without a further keystroke, and SHALL open its panel once suggestions arrive. With `completeOnFocus` it SHALL emit an empty search on focus; the dropdown button SHALL search with an empty string immediately.

#### Scenario SEL-010.S1: Below minLength

- **Given** `minLength` is 2
- **When** the user types one character
- **Then** no search is emitted

#### Scenario SEL-010.S2: Debounce

- **Given** the default delay
- **When** the user types three characters in quick succession
- **Then** one search is emitted after the pause

#### Scenario SEL-010.S3: Dropdown button

- **Given** `dropdown` is on
- **When** the user clicks the dropdown button
- **Then** `dropdownClick` emits and a search with an empty string fires immediately

### REQ SEL-011: Autocomplete selection and keyboard

Autocomplete SHALL commit a suggestion on click or Enter, fill the input with its label, close the panel and emit `optionSelected`, SHALL skip disabled suggestions, SHALL highlight the first enabled suggestion when `autoHighlight` is on (default), and SHALL close on Escape without changing the value. Home and End SHALL jump to the first and last suggestion.

#### Scenario SEL-011.S1: Keyboard pick

- **Given** open suggestions with autoHighlight
- **When** the user presses Enter
- **Then** the first enabled suggestion is committed

#### Scenario SEL-011.S2: No autoHighlight

- **Given** `autoHighlight` is off
- **When** the panel opens and Enter is pressed
- **Then** nothing is picked

#### Scenario SEL-011.S3: Editing after pick

- **Given** a suggestion was committed
- **When** the user edits the text
- **Then** the committed value is cleared

### REQ SEL-012: Autocomplete multiple and forced selection

With `multiple`, Autocomplete SHALL collect picks as removable chips and emit `optionRemoved` on removal, SHALL ignore a duplicate pick while `unique` is on (default) and allow it when off. With `forceSelection`, free text not picked SHALL be discarded on blur, otherwise free text SHALL stay while the control value is unchanged.

#### Scenario SEL-012.S1: Unique

- **Given** `multiple` and `unique` are on and a value is chosen
- **When** the user picks the same suggestion again
- **Then** the values are unchanged

#### Scenario SEL-012.S2: Force selection

- **Given** `forceSelection` is on and free text is typed
- **When** the user leaves the field
- **Then** the text is discarded

### REQ SEL-013: Autocomplete read-only, clear and loading

Autocomplete SHALL keep its text, never open the panel and hide the clear button and chip remove buttons when `readonly`, SHALL show the clear button only with `showClear` and a value, and SHALL defer opening while `loading` is on so stale suggestions are not shown.

#### Scenario SEL-013.S1: Read-only

- **Given** a readonly Autocomplete
- **When** the user focuses and types
- **Then** no search is emitted and the panel does not open

#### Scenario SEL-013.S2: Loading deferral

- **Given** `loading` is on after a search
- **When** the debounce fires
- **Then** the panel does not open until loading ends

### REQ SEL-014: Cascade-select drilldown

A `med-cascade-select` SHALL open a root panel on trigger click, open a submenu for each group row, resolve a value only when a leaf is chosen and then close the whole chain, and show the breadcrumb of the chosen path joined by `separator` (default " / "). It SHALL emit `optionSelected` with value and path, and `groupOpened` for each opened group.

#### Scenario SEL-014.S1: Pick a leaf at depth three

- **Given** a three-level tree
- **When** the user drills down and picks a leaf
- **Then** the value is set, the whole tree closes and the trigger shows the path

#### Scenario SEL-014.S2: Disabled leaf

- **Given** a disabled leaf
- **When** the user activates it
- **Then** no value is resolved

#### Scenario SEL-014.S3: Seeded value

- **Given** a form value matching a leaf
- **When** it is written
- **Then** the breadcrumb of that leaf is displayed

### REQ SEL-015: Cascade-select keyboard and layout

Cascade-select SHALL close only the deepest level on ArrowLeft and on Escape, SHALL close the entire chain on Tab, SHALL jump to the first and last enabled row on Home and End, and SHALL stack submenus below `breakpoint` (default 960px) instead of beside the parent.

#### Scenario SEL-015.S1: Escape at depth

- **Given** two levels are open
- **When** the user presses Escape
- **Then** only the deepest level closes

#### Scenario SEL-015.S2: Tab

- **Given** two levels are open
- **When** the user presses Tab
- **Then** every level closes

#### Scenario SEL-015.S3: Loading

- **Given** `loading` is on
- **When** the field renders
- **Then** a spinner replaces the open icon and the field is aria-busy

### REQ SEL-016: Tree-select picks a node from a tree

A `med-tree-select` SHALL open a panel containing a tree when its trigger is clicked or ArrowDown pressed, SHALL commit a node on click or Enter, show its label and close, SHALL NOT commit a node marked `selectable: false`, and SHALL return focus to the trigger on Escape or an outside click.

#### Scenario SEL-016.S1: Pick a node

- **Given** an open tree
- **When** the user presses Enter on a focused row
- **Then** the node is committed and the panel closes

#### Scenario SEL-016.S2: Non-selectable

- **Given** a node with `selectable: false`
- **When** the user clicks it
- **Then** the value does not change

### REQ SEL-017: Tree-select options

Tree-select SHALL show a search box only when `filterable` is on, a clear button only when `showClear` is on, a value exists and the field is enabled, and a loading row instead of the tree while `loading` is on (text from `loadingLabel`). ArrowRight on a collapsed node SHALL expand it.

#### Scenario SEL-017.S1: Filterable

- **Given** `filterable` is on
- **When** the user types in the search box
- **Then** only matching nodes remain visible

#### Scenario SEL-017.S2: Loading

- **Given** `loading` is on
- **When** the panel is open
- **Then** a loading row replaces the tree

### REQ SEL-018: Listbox inline selection

A `med-listbox` SHALL render its options inline without an overlay, SHALL select one option at a time by default, and with `multiple` SHALL toggle options and expose `aria-multiselectable`. Keyboard ArrowDown and Enter SHALL select the next enabled option, skipping disabled ones, and `selectionChanged` SHALL carry the new values and the toggled option.

#### Scenario SEL-018.S1: Single

- **Given** a single listbox
- **When** the user presses ArrowDown then Enter
- **Then** the next enabled option is selected

#### Scenario SEL-018.S2: Multiple

- **Given** `multiple` is on
- **When** the user toggles an option twice
- **Then** it is added and then removed

### REQ SEL-019: Listbox filter, select-all and read-only

Listbox SHALL show a filter box with `filter`, SHALL offer select-all in multiple mode that selects only enabled options currently visible, and when `readonly` SHALL keep its value, emit no change and block select-all. With `metaKeySelection`, a plain press SHALL select only the pressed option while Ctrl or Meta toggles.

#### Scenario SEL-019.S1: Filtered select-all

- **Given** a filter narrows the list
- **When** the user activates select-all
- **Then** only the visible enabled options are selected

#### Scenario SEL-019.S2: Meta key

- **Given** `metaKeySelection` is on with two selected
- **When** the user presses an option without Ctrl
- **Then** only that option remains selected

### REQ SEL-020: Listbox drag-and-drop and events

With `dragdrop`, Listbox SHALL let options be reordered by dragging and emit `reorder` with previous and current index. It SHALL emit `optionClicked` and `optionDoubleClicked`, `listFocus` and `listBlur`, and a disabled listbox SHALL emit no change or click.

#### Scenario SEL-020.S1: Click events

- **Given** an enabled listbox
- **When** the user double-clicks an option
- **Then** `optionDoubleClicked` carries the value and the event

#### Scenario SEL-020.S2: Disabled

- **Given** a disabled listbox
- **When** the user clicks an option
- **Then** no change and no click event are emitted

### REQ SEL-021: Order-list reorders items

A `med-order-list` SHALL render `value` in order and expose click selection (aria-selected, multi-select) with a roving tab stop. Move up, down, top and bottom controls SHALL move the whole selection as a block keeping its relative order, SHALL be disabled when nothing is selected, and Move up/top SHALL be disabled when the selection already touches the start (and Move down/bottom the end).

#### Scenario SEL-021.S1: Move up

- **Given** a selected item that has a predecessor
- **When** the user activates Move up
- **Then** it swaps with its predecessor and `value` updates

#### Scenario SEL-021.S2: Edge

- **Given** the first item is selected
- **When** the view renders
- **Then** Move up is disabled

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

### REQ SEL-023: Pick-list transfers between lists

A `med-pick-list` SHALL render `source` and `target` lists and move selected items with the move buttons and all items with the move-all buttons, SHALL move a double-clicked item immediately, SHALL clear the origin selection after a move, and SHALL emit `moveToTarget`, `moveAllToTarget`, `moveToSource` or `moveAllToSource` accordingly (a double-click emits the non-all event).

#### Scenario SEL-023.S1: Move selected

- **Given** two selected source items
- **When** the user activates Move selected to target
- **Then** only those items move and the source selection clears

#### Scenario SEL-023.S2: Double click

- **Given** a source item
- **When** it is double-clicked
- **Then** it moves to the target alone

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

### REQ SEL-025: Tree-select filled variant, fluid layout, and multiple/checkbox selection

A `med-tree-select` SHALL support `variant="filled"`, `fluid` (`med-tree-select-fluid` host class), and `selectionMode` (`'single' | 'multiple' | 'checkbox'`, default `'single'`). In `'multiple'` and `'checkbox'` modes, `med-tree-select` SHALL keep the panel open while toggling nodes, accept and emit `readonly TreeNode[] | null` via `ControlValueAccessor`, and render selected node labels as comma-separated text by default or chips when `display="chip"`.

#### Scenario SEL-025.S1: Filled variant and fluid host class

- **Given** a `med-tree-select` with `variant="filled"` and `fluid`
- **When** it renders
- **Then** the trigger includes filled background styling (`bg-surface-100`) and the host includes `med-tree-select-fluid`

#### Scenario SEL-025.S2: Multiple and checkbox selection with chip display

- **Given** a `med-tree-select` with `selectionMode="checkbox"` and `display="chip"`
- **When** the user opens the panel and clicks two treeitems
- **Then** the panel stays open, both nodes are selected in the `ControlValueAccessor` array value, and both labels render as chips in the trigger

### REQ SEL-026: Tree-select custom templates and virtual scrolling

A `med-tree-select` SHALL project `#value`, `#header`, `#footer`, and `#empty` `<ng-template>` slots into the trigger and panel, and SHALL forward `virtualScroll` and `virtualScrollItemSize` to the inner `med-tree`.

#### Scenario SEL-026.S1: Custom templates in trigger and panel

- **Given** a `med-tree-select` with `#value`, `#header`, `#footer`, and `#empty` templates
- **When** the panel opens with empty options and when a node is selected
- **Then** the header, footer, empty, and custom value templates render in place of the defaults

#### Scenario SEL-026.S2: Virtual scroll forwarding

- **Given** a `med-tree-select` with `virtualScroll` and `virtualScrollItemSize="40"`
- **When** the panel opens
- **Then** the inner `med-tree` renders a `cdk-virtual-scroll-viewport` with item size `40`

### REQ SEL-027: Tree and tree-select lazy node expansion

`TreeNode` SHALL accept an optional `leaf?: boolean` flag so nodes with `leaf: false` render an expand toggle even before `children` are populated, `TreeComponent` SHALL emit `nodeExpand` when a node transitions to expanded, and `TreeSelectComponent` SHALL forward `nodeExpand` while syncing live `options` and `loading` updates into an open panel.

#### Scenario SEL-027.S1: Lazy expand and reactive options sync

- **Given** a `med-tree-select` with a collapsed node having `leaf: false` and no `children`
- **When** the user expands that node
- **Then** `nodeExpand` emits that node, and updating `options` populates the newly loaded children inside the open panel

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

The `/docs/components/pick-list` page SHALL list its examples in an `EXAMPLES` index and render, for each of Basic, Drag drop, Checkbox, Meta key, Filter, Reorder, Disabled, Template and Accessibility, a section with an `example-*` heading reachable from "On this page", English prose, a live demo and its code block, without console or hydration errors.

#### Scenario SEL-032.S1: Every example section works

- **Given** the built docs site
- **When** a visitor opens `/docs/components/pick-list` and follows each "On this page" link
- **Then** each of the nine sections scrolls into view with its prose, demo and code block
- **And** moving an item, the select-all checkbox, meta key clicks, filtering, reordering, the disabled state, the custom templates and the labelled lists behave as each section describes, with no console or hydration error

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

The `/docs/components/order-list` page SHALL list its examples in an `EXAMPLES` index and render, for each of Basic, Drag drop, Checkbox, Meta key, Filter, Disabled, Template and Accessibility, a section with an `example-*` heading reachable from "On this page", English prose, a live demo and its code block, without console or hydration errors.

#### Scenario SEL-041.S1: Every example section works

- **Given** the built docs site
- **When** a visitor opens `/docs/components/order-list` and follows each "On this page" link
- **Then** each of the eight sections scrolls into view with its prose, demo and code block
- **And** moving a selected item, dragging an item, the select-all checkbox (select, clear and mixed), meta key clicks (plain, Ctrl and Shift), filtering, the disabled state, the custom templates and the labelled list with range keys behave as each section describes, with no console or hydration error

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
