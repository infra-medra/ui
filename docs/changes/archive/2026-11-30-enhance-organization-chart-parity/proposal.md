# Proposal: enhance-organization-chart-parity

## Why

Developers reading `/docs/components/organization-chart` see two unindexed demos with no `EXAMPLES` list, no "On this page" index and no E2E coverage, and several common OrganizationChart scenarios cannot be built. The chart takes only one root, always shows a collapse toggle, keeps each node's collapsed state private so a screen cannot offer "Expand all" or restore a saved layout, has fixed spacing, cannot switch selection off for the whole chart, and reports no event when the user selects or unselects a node. Assistive technology hears a flat set of buttons instead of a hierarchy: nodes have no tree roles, levels or expanded state. Closing these gaps brings the component and its page to the coverage of the other parity-reviewed components. The node, toggle, collapse-button and checkbox templates follow in a separate change, `enhance-organization-chart-templates`.

## What Changes

- `value` also accepts an array of root nodes, rendered side by side; a single node keeps working. `OrgChartNode` gains `key` and a typed `data` field (`OrgChartNode<T>`).
- `gap` (a number, or `[horizontal, vertical]`, in pixels; default `32`, today's spacing) sets the space between sibling subtrees and between a node and its children.
- `collapsible` (default `true`, today's behavior) shows the collapse toggles; when `false`, no toggle renders and every node shows its children.
- `collapsedKeys` (`[(collapsedKeys)]`, a `Record<string, boolean>` keyed by node `key`, `true` meaning collapsed) controls and reports the collapsed state of keyed nodes; while it is `null` (default) nodes keep their own state seeded from `expanded`, as today.
- `selectable` (default `true`) switches selection off for the whole chart while `selectionMode` is set.
- New outputs `nodeSelect` and `nodeUnselect` (the activated node) when a user action selects or unselects a node.
- Tree semantics: the chart is a `tree` (with `aria-multiselectable` in multiple and checkbox modes), each node box a `treeitem` with `aria-level`, `aria-expanded` on parents and `aria-selected` (single/multiple) or `aria-checked` (checkbox) when selection is on, and each children row a `group` owned by its parent. Only selectable nodes are focusable, as today; the 2-D arrow keys, Enter and Space are unchanged.
- The docs page gains `EXAMPLES` with Basic, Collapsible, Controlled, Single selection, Multiple selection, Checkbox selection and Accessibility sections, each with English prose, a live demo and a code block, and an E2E spec.

## Scope

### In scope

- `OrganizationChartComponent` and `OrgChartNodeComponent` changes above, with Jest tests first, TSDoc, the `OrgChartCollapsedKeys` type and the extended `OrgChartNode` in `organization-chart.types.ts`, and `.changeset/organization-chart-parity.md` (`minor`, `@medra.dev/ui`).
- `organization-chart.page.ts`, its `demos/organization-chart-*.demo.{ts,html}` and `content/docs/organization-chart-*.txt`, rewritten to the `EXAMPLES` pattern, with the existing basic and checkbox demos re-homed under `example-basic` and `example-checkbox-selection`.
- `e2e/site/organization-chart-docs.spec.ts` covering every section, TOC links, interactions and zero console/hydration errors.

### Out of scope

- The `node`, `togglericon`, `collapsebutton` and `checkboxicon` templates and the Content docs section — the follow-up change `enhance-organization-chart-templates`.
- `selectionKeys`, `selectedByDefault` and `collapsedByDefault` — `[(selection)]` already binds selection both ways and a second keyed shape would duplicate the state; a node's `expanded` already seeds its collapsed state.
- Pass Through, Styled/Unstyled and design-token (`dt`) inputs — not applicable by nature; `class` and the node `class` cover styling.

## Track

**Track:** full
**Rationale:** Adds public inputs, outputs and types to `OrganizationChartComponent` in `@medra.dev/ui` and changes its accessibility semantics, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** UI-only rendering, expansion and selection of consumer-provided data in memory; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `data-display` | modified | DAT-020, DAT-075, DAT-076, DAT-077, DAT-078, DAT-079 |

## Impact

- **Code:** `projects/medra/ui/src/lib/organization-chart/**`, `.changeset/organization-chart-parity.md`, `projects/site/src/app/pages/docs/components/organization-chart.page.ts`, `demos/organization-chart-*`, `content/docs/organization-chart-*.txt`, `e2e/site/organization-chart-docs.spec.ts`.
- **Interfaces:** `value` widened to `OrgChartNode | readonly OrgChartNode[] | null`; `OrgChartNode` gains `key` and `data` and a type parameter defaulting to `unknown`; new inputs `gap`, `collapsible`, `selectable`; new model `collapsedKeys`; new outputs `nodeSelect`, `nodeUnselect`; new type `OrgChartCollapsedKeys`. Node boxes change from `role="button"` with `aria-pressed` to `role="treeitem"` with `aria-selected`. Existing inputs and outputs keep their behavior.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
