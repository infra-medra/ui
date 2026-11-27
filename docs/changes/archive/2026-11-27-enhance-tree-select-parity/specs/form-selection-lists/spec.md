# Delta: Form Selection Lists

**Capability:** `form-selection-lists`
**ID prefix:** `SEL`

## ADDED Requirements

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
