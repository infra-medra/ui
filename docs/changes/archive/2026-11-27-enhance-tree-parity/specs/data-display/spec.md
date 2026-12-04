# Delta: Data Display

**Capability:** `data-display`
**ID prefix:** `DAT`

## ADDED Requirements

### REQ DAT-064: Tree toggle indicator and empty templates

`TreeComponent` SHALL support `#togglericon` (`TemplateRef<{ $implicit: boolean }>`) to customize the expand/collapse toggle icon in both recursive and `virtualScroll` modes, and SHALL render `#empty` (`TemplateRef<void>`) or `emptyMessage` (default `'No records found'`) when no visible nodes exist.

#### Scenario DAT-064.S1: Custom togglericon and empty template

- **Given** a `med-tree` with a `#togglericon` template and an `#empty` template
- **When** the tree has nodes and when its visible nodes are empty
- **Then** the custom `#togglericon` renders in place of the default chevron and `#empty` renders when empty

### REQ DAT-065: Tree loading mask and per-node loading icon

`TreeComponent` SHALL support `loading` (`boolean`, default `false`) and `loadingMode` (`'mask' | 'icon'`, default `'mask'`), and `TreeNode` SHALL support optional `loading?: boolean`. When `loading` is true in `'mask'` mode, `med-tree` SHALL render a loading mask overlay (`data-slot="loading-mask"`); when `node.loading` is true (or `loading` is true in `'icon'` mode), the node toggle SHALL render a spinning loading icon.

#### Scenario DAT-065.S1: Loading mask and node loading icon

- **Given** a `med-tree` with `loading="true"` (`loadingMode="mask"`) and a node with `loading: true`
- **When** it renders
- **Then** the `data-slot="loading-mask"` overlay renders in mask mode and a spinning icon renders on the loading node

### REQ DAT-066: Tree nodeCollapse, nodeSelect, nodeUnselect, and nodeContextMenu events

`TreeComponent` SHALL emit `nodeCollapse` when an expanded node collapses, `nodeSelect` and `nodeUnselect` when a node is selected or unselected, and `nodeContextMenu` with `{ originalEvent, node }` on row `contextmenu`.

#### Scenario DAT-066.S1: Collapse, select, unselect, and contextmenu events

- **Given** a `med-tree` in `multiple` selection mode
- **When** the user selects a node, unselects it, collapses a parent node, and right-clicks a row
- **Then** `nodeSelect`, `nodeUnselect`, `nodeCollapse`, and `nodeContextMenu` emit with the corresponding node
