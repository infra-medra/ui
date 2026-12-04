# Delta: Data Display

**Capability:** `data-display`
**ID prefix:** `DAT`

## ADDED Requirements

### REQ DAT-067: TreeTable size, gridlines, and checkbox selection

`TreeTableComponent` SHALL support `size` (`'sm' | 'default' | 'lg'`), `showGridlines` (`boolean`), and `selectionMode="checkbox"` (with `propagateSelectionUp` and `propagateSelectionDown` defaulting to `true`, exposing `aria-checked` on rows).

#### Scenario DAT-067.S1: Size, gridlines, and checkbox selection

- **Given** a `med-tree-table` with `size="sm"`, `showGridlines="true"`, and `selectionMode="checkbox"`
- **When** it renders and the user clicks a parent row
- **Then** compact padding and vertical cell borders apply, and clicking the parent selects both the parent and its descendants with `aria-checked="true"`

### REQ DAT-068: TreeTable filtering and loading mask

`TreeTableComponent` SHALL support `filterable` / `filterPlaceholder` (filtering nodes across column fields while keeping matching ancestor paths visible) and `loading` / `loadingLabel` (rendering `data-slot="loading-mask"` with `role="status"` and `inert="true"` / `aria-busy="true"` on the table).

#### Scenario DAT-068.S1: Filterable rows and loading mask

- **Given** a `med-tree-table` with `filterable="true"` and `loading`
- **When** the user types a matching descendant query and when `loading` is toggled to `true`
- **Then** only matching rows and their ancestors remain visible, and toggling `loading` renders `data-slot="loading-mask"` with `role="status"`

### REQ DAT-069: TreeTable lazy expansion and context menu events

`TreeTableNode<T>` SHALL accept `leaf?: boolean` so nodes with `leaf: false` render an expand toggle before `children` are populated, and `TreeTableComponent` SHALL emit `nodeExpand`, `nodeCollapse`, and `nodeContextMenu` (`{ originalEvent, node }`).

#### Scenario DAT-069.S1: Lazy expand, collapse, and context menu

- **Given** a `med-tree-table` with a `leaf: false` collapsed node
- **When** the user expands it, collapses it, and right-clicks a row
- **Then** `nodeExpand`, `nodeCollapse`, and `nodeContextMenu` emit with the corresponding node
