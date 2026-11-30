# Delta: Data Display

**Capability:** `data-display`

## ADDED Requirements

### REQ DAT-075: Organization chart roots and spacing

`med-organization-chart` SHALL render every node of `value` as a root, side by side in array order, when `value` is an array, and SHALL render a single node `value` as the only root, as before. Roots SHALL be siblings for ArrowLeft, ArrowRight, Home and End, and ArrowUp on a root SHALL keep focus. `gap` SHALL set, in pixels, the horizontal space between sibling subtrees and the vertical space between a node and its row of children: a number sets both, `[horizontal, vertical]` sets each, and the default is `32` for both.

#### Scenario DAT-075.S1: Several roots

- **Given** `value` `[{ label: 'Sales' }, { label: 'Support' }]` and `selectionMode` `'single'`
- **When** the user focuses "Sales" and presses ArrowRight, then ArrowUp
- **Then** both roots render, "Sales" before "Support"
- **And** focus is on "Support" after ArrowRight and stays there after ArrowUp

#### Scenario DAT-075.S2: Gap pair

- **Given** a root with two children and `gap` `[40, 24]`
- **When** it renders
- **Then** each child column has 20px of horizontal padding on each side
- **And** the connector above the children row and the one above each child are each 12px tall

#### Scenario DAT-075.S3: Gap number and default

- **Given** one chart with `gap` `10` and another with `gap` unset, each a root with two children
- **When** they render
- **Then** the first chart's child columns have 5px of horizontal padding on each side and its connectors are 5px tall
- **And** the second chart's child columns have 16px of horizontal padding on each side and its connectors are 16px tall

### REQ DAT-076: Organization chart collapsible and collapsed keys

When `collapsible` is `false`, `med-organization-chart` SHALL render no collapse toggle and SHALL show the children of every node, whatever its `expanded`. When `collapsible` is `true` (default) and `collapsedKeys` is not `null`, a node with a `key` SHALL be collapsed exactly when `collapsedKeys[key]` is `true`, SHALL follow later changes of `collapsedKeys`, and toggling it (button or ArrowDown) SHALL write a new `collapsedKeys` object with that key set to `true` when collapsing and removed when expanding, besides emitting `nodeCollapse`/`nodeExpand`. Nodes without a `key`, and every node while `collapsedKeys` is `null` (default), SHALL keep their own state seeded from `expanded`.

#### Scenario DAT-076.S1: Not collapsible

- **Given** `collapsible` `false` and a root whose child "Ops" has `expanded` `false` and a child "Infra"
- **When** it renders
- **Then** no collapse toggle renders
- **And** "Infra" renders

#### Scenario DAT-076.S2: Controlled collapse

- **Given** a root `{ key: 'ceo', label: 'CEO' }` with children `{ key: 'cto', label: 'CTO' }` (with a child labelled "Engineer") and `{ key: 'cfo', label: 'CFO' }`, and `[(collapsedKeys)]` bound to `{ cto: true }`
- **When** it renders and the user activates the root's collapse toggle
- **Then** before the toggle "Engineer" is hidden while "CTO" and "CFO" render
- **And** after it the bound `collapsedKeys` is `{ cto: true, ceo: true }` and `nodeCollapse` emitted the root

#### Scenario DAT-076.S3: Expanding writes the key out

- **Given** the chart of DAT-076.S2 with `collapsedKeys` `{ cto: true }`
- **When** the user activates the "CTO" expand toggle
- **Then** "Engineer" renders
- **And** the bound `collapsedKeys` is `{}` and `nodeExpand` emitted "CTO"

#### Scenario DAT-076.S4: Consumer changes the keys

- **Given** the chart of DAT-076.S2 with `collapsedKeys` `{ cto: true }`
- **When** the consumer sets `collapsedKeys` to `{}`, then to `{ ceo: true }`
- **Then** after `{}` "Engineer" renders
- **And** after `{ ceo: true }` only the root renders

### REQ DAT-077: Organization chart selectable switch and select events

When `selectable` is `false`, no node SHALL be focusable or selectable, whatever `selectionMode`. When a user click, Enter or Space changes whether the activated node is in the selection, `med-organization-chart` SHALL emit `nodeSelect` with that node when it becomes selected and `nodeUnselect` when it stops being selected; activating the already-selected node in single mode SHALL emit nothing.

#### Scenario DAT-077.S1: Selection switched off

- **Given** `selectionMode` `'single'` and `selectable` `false`
- **When** the user clicks the root
- **Then** no node has a `tabindex` and the selection stays `null`
- **And** `nodeSelect` does not emit

#### Scenario DAT-077.S2: Single mode events

- **Given** `selectionMode` `'single'`
- **When** the user clicks "CTO", presses Enter on the root, then clicks the root again
- **Then** `nodeSelect` emitted "CTO", then the root, and nothing more
- **And** `nodeUnselect` never emitted

#### Scenario DAT-077.S3: Multiple mode events

- **Given** `selectionMode` `'multiple'`
- **When** the user clicks "CTO", then presses Space on "CTO"
- **Then** `nodeSelect` emitted "CTO" once
- **And** `nodeUnselect` emitted "CTO" once

#### Scenario DAT-077.S4: Checkbox mode events

- **Given** `selectionMode` `'checkbox'` and "CTO" with children "Engineer A" and "Engineer B"
- **When** the user clicks "CTO" twice
- **Then** `nodeSelect` emitted "CTO" once and `nodeUnselect` emitted "CTO" once
- **And** neither emitted any other node

### REQ DAT-078: Organization chart tree semantics

`med-organization-chart` SHALL render its roots inside an element with `role="tree"`, which SHALL have `aria-multiselectable="true"` in `'multiple'` and `'checkbox'` modes and no `aria-multiselectable` otherwise. Each node box SHALL have `role="treeitem"` and `aria-level` (1 for roots, plus one per level); a node with children SHALL have `aria-expanded` matching its state and `aria-owns` naming the `role="group"` element that holds its children; a leaf SHALL have neither. With selection on, a selectable node SHALL have `aria-selected` (`'single'`/`'multiple'`) or `aria-checked` (`'checkbox'`, `mixed` when partly checked); without selection no node SHALL have either. The list items that hold nodes SHALL have `role="none"`.

#### Scenario DAT-078.S1: Roles and levels

- **Given** a root "CEO" with a child "CTO" that has a child "Engineer", and no `selectionMode`
- **When** it renders
- **Then** the tree has no `aria-multiselectable`, the three node boxes are treeitems with `aria-level` 1, 2 and 3, and every node-holding list item has `role="none"`
- **And** "CEO" and "CTO" own a `group` that holds their children, "Engineer" has no `aria-owns` or `aria-expanded`, and no node has `aria-selected` or `aria-checked`

#### Scenario DAT-078.S2: Expanded state

- **Given** the chart of DAT-078.S1
- **When** the user collapses "CTO"
- **Then** "CTO" has `aria-expanded="false"` and "CEO" `aria-expanded="true"`

#### Scenario DAT-078.S3: Selection attributes

- **Given** the chart of DAT-078.S1 with `selectionMode` `'multiple'`, and the same chart with `selectionMode` `'checkbox'`
- **When** the user selects "Engineer" in each
- **Then** in the first, the tree has `aria-multiselectable="true"`, "Engineer" has `aria-selected="true"` and "CEO" `aria-selected="false"`
- **And** in the second, the tree has `aria-multiselectable="true"`, "Engineer", "CTO" and "CEO" have `aria-checked="true"`, and none has `aria-selected`

#### Scenario DAT-078.S4: Single mode tree

- **Given** the chart of DAT-078.S1 with `selectionMode` `'single'`
- **When** it renders
- **Then** the tree has no `aria-multiselectable`
- **And** every node has `aria-selected="false"` and `tabindex="0"`

### REQ DAT-079: Organization chart documentation page

The `/docs/components/organization-chart` page SHALL list its examples in an `EXAMPLES` index and render, for each of Basic, Collapsible, Controlled, Single selection, Multiple selection, Checkbox selection and Accessibility, a section with an `example-*` heading reachable from "On this page", English prose, a live demo and its code block, without console or hydration errors.

#### Scenario DAT-079.S1: Every example section works

- **Given** the built docs site
- **When** a visitor opens `/docs/components/organization-chart` and follows each "On this page" link
- **Then** each of the seven sections scrolls into view with its prose, demo and code block
- **And** collapsing a node, the expand-all and collapse-all buttons, single, multiple and checkbox selection with their event logs, and the keyboard path of the accessibility demo behave as each section describes, with no console or hydration error

## MODIFIED Requirements

### REQ DAT-020: Organization chart

`med-organization-chart` SHALL render the roots and expanded descendants of `value` and nothing when `value` is null. Parents SHALL have a toggle (labels "Expand"/"Collapse" customizable), unless `collapsible` is `false`, that hides or shows descendants while keeping the node, and SHALL emit `nodeExpand`/`nodeCollapse`; leaves SHALL have none. With no `selectionMode` no node SHALL be focusable or selectable. In single mode clicking or pressing Enter SHALL select a selectable node, re-selecting SHALL be a no-op and `selectable: false` nodes SHALL NOT select. In multiple mode nodes toggle in the selection array. Checkbox mode SHALL cascade downward to selectable descendants and upward to parents (leaving partially checked parents indeterminate), skipping `selectable: false` branches.

#### Scenario DAT-020.S1: Cascade up

- **Given** a checkbox chart where all but one child of a parent are checked
- **When** the user checks the last child
- **Then** the parent becomes checked
