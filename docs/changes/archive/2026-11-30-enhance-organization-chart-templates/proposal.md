# Proposal: enhance-organization-chart-templates

## Why

After `enhance-organization-chart-parity`, OrganizationChart still lacks PrimeNG's Content scenario: a node box can only show its plain `label`, so charts with photos, titles or badges cannot be built, and the collapse toggle and checkbox icons cannot be replaced. A keyboard defect also blocks the toggle: Enter or Space on the collapse button bubbles to the node box, which selects the node and cancels the button's click, so keyboard users cannot collapse a node from its button while selection is on. This change adds the templates, fixes the toggle keys and adds the Content docs section.

## What Changes

- `#node` renders the content of every node box in place of the label, receiving `{ $implicit: node, level, expanded, selected }`; the toggle and the checkbox stay built in, and the treeitem is labelled by the rendered content.
- `#togglerIcon` replaces the chevron inside the built-in toggle, receiving `expanded` as `$implicit`; the button keeps its name and `aria-expanded`.
- `#collapseButton` replaces the whole toggle, receiving `{ $implicit: node, expanded, toggle }`, where `toggle()` collapses or expands the node exactly as the built-in button does.
- `#checkboxIcon` replaces the check and partial icons inside the built-in checkbox in checkbox mode, receiving `{ $implicit: checked, partial }`.
- Clicks and keys inside the toggle area (built in or `#collapseButton`) no longer reach the node box, so Enter and Space on the toggle collapse or expand without selecting.
- The docs page gains a Content section (eight in total), and its E2E spec covers it.

## Scope

### In scope

- `OrganizationChartComponent` and `OrgChartNodeComponent` changes above, with Jest tests first, TSDoc, the exported `OrgChartNodeTemplateContext`, `OrgChartTogglerIconContext`, `OrgChartCollapseButtonContext` and `OrgChartCheckboxIconContext` types in `organization-chart.types.ts`, and `.changeset/organization-chart-templates.md` (`minor`, `@medra.dev/ui`).
- `organization-chart.page.ts` with a Content demo and prose, and `e2e/site/organization-chart-docs.spec.ts` extended to eight sections.

### Out of scope

- Per-node templates chosen by a node `type` — PrimeNG's current OrganizationChart has none; a `#node` template can branch on `node.data`.
- Replacing the checkbox box itself — `#checkboxIcon` replaces its icons, as in PrimeNG, and the box keeps its states and tokens.

## Track

**Track:** full
**Rationale:** Adds content templates and exported context types to `OrganizationChartComponent` in `@medra.dev/ui` and fixes a keyboard defect, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** UI-only rendering of consumer-provided templates and data in memory; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `data-display` | modified | DAT-079, DAT-080, DAT-081, DAT-082 |

## Impact

- **Code:** `projects/medra/ui/src/lib/organization-chart/**`, `.changeset/organization-chart-templates.md`, `projects/site/src/app/pages/docs/components/organization-chart.page.ts`, `demos/organization-chart-content.demo.*`, `content/docs/organization-chart-content.txt`, `e2e/site/organization-chart-docs.spec.ts`.
- **Interfaces:** New content templates `#node`, `#togglerIcon`, `#collapseButton` and `#checkboxIcon`; new exported context types. Existing inputs and outputs keep their behavior.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
