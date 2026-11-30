# Plan: enhance-organization-chart-parity

## Summary

Library work stays in `projects/medra/ui/src/lib/organization-chart/`: `organization-chart.component.ts` (the coordinator), `org-chart-node.component.ts` (the recursive node), `organization-chart.tokens.ts` (the `OrgChartHost` contract the node reads) and `organization-chart.types.ts`. The coordinator normalizes `value` to a list of roots and renders them in a `<ul role="tree">` whose `<li role="none">` items hold root nodes, so roots become siblings for the existing DOM-scoped arrow keys (DAT-075). `gap` is resolved once to `[x, y]` and exposed through `OrgChartHost`; each node renders its child columns with `padding-inline: x/2` and its two connector segments with `height: y/2` as inline styles, which match today's `px-4`/`h-4` at the default `32` (DAT-075). `collapsible`, `selectable`, the collapsed-key lookup and the key write-back go through `OrgChartHost`; the node's `expanded` `linkedSignal` is re-seeded from the host's answer, so a consumer change of `collapsedKeys` flows down while unkeyed nodes keep local state (DAT-076). `toggleSelect` compares membership before and after and emits `nodeSelect`/`nodeUnselect` for the activated node only (DAT-077). The node box becomes a `treeitem` with `aria-level` (a `level` input incremented per recursion), `aria-expanded`, `aria-owns` pointing at its children `<ul role="group">` (a per-node id) and `aria-selected`/`aria-checked`; DOM navigation queries switch from `[role="button"]` to focusable treeitems (DAT-078, DAT-020). The docs page is rebuilt to the `EXAMPLES` pattern with seven sections and an E2E spec (DAT-079). A `minor` changeset records the new public API.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only the two standalone chart components and standalone demos change; new state uses `input()`, `model()`, `output()`, `computed()` and `linkedSignal()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Node and connector colors keep their surface/brand tokens with `dark:` variants; `gap` only sets spacing as inline pixel styles derived from the input, and `class` stays merged through `mergeClasses`. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | No overlay; icons stay `med-icon`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | OrganizationChart is not a form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | DAT-020 and DAT-075–DAT-078 map to the red task T001 before T003–T006; DAT-079.S1 maps to the red Playwright task T002 before T007. The gap scenarios assert inline styles in Jest; the real connector layout of each docs demo is exercised in the browser by the E2E spec. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; roles, levels, ownership and states are asserted in DAT-078.S1–S4, the keys in DAT-075.S1 and the existing DAT-021 tests, focusability in DAT-077.S1 and DAT-078.S4. Focus rings and contrast are unchanged. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Datasets (a product company, a support org), demos and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No new visible string; the toggle labels stay `expandLabel`/`collapseLabel`. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/organization-chart-parity.md` is `minor`; the API changes are additive (`value` widens, `OrgChartNode` gains optional fields and a defaulted type parameter, `collapsible`/`selectable`/`gap` default to today's behavior). The role change alters accessibility semantics, not the TypeScript API. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | Each scenario test sets exactly its Given inputs; DAT-075.S3 leaves `gap` unset on its second chart, DAT-076.S2–S4 leave `collapsible` unset, DAT-078.S1 leaves `selectionMode` unset. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/organization-chart` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/organization-chart-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)
- **Existing tests:** two untagged tests assert the old button semantics and are updated in T001, before the red checkpoint, to the tree semantics this change requires: "clicking a selectable node selects it" checks `aria-selected="true"` instead of `aria-pressed="true"`, and "a node marked selectable: false cannot be selected" checks that the node is a `treeitem` without `tabindex` instead of having no role. Their other assertions are unchanged. The test named "renders no role=\"button\" anywhere when selectionMode is null" keeps passing and is kept. DAT-020.S1 gets a new tagged test.
- **Beyond the tagged scenarios**, T001 also writes untagged tests for: an empty `value` array rendering no node; `collapsedKeys` naming a key no node has (no effect); a node without a `key` toggling locally while `collapsedKeys` is set; ArrowDown expanding a keyed collapsed node writing `collapsedKeys` and emitting `nodeExpand`; `selectable` `false` in checkbox mode leaving every `aria-checked` off; `nodeUnselect` for a node unchecked by cascade not emitting; `collapsible` `false` leaving `aria-expanded="true"` on parents; and Home/End across three roots.

| Scenario | Level | Test location |
|---|---|---|
| `DAT-020.S1` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-075.S1` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-075.S2` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-075.S3` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-076.S1` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-076.S2` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-076.S3` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-076.S4` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-077.S1` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-077.S2` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-077.S3` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-077.S4` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-078.S1` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-078.S2` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-078.S3` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-078.S4` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-079.S1` | e2e | `e2e/site/organization-chart-docs.spec.ts` |

## Accessibility

- **Tree:** `<ul role="tree">` around the roots, `aria-multiselectable="true"` in multiple and checkbox modes. List items that only hold a node have `role="none"`.
- **Treeitems:** each node box is `role="treeitem"` with `aria-level`; parents carry `aria-expanded` and `aria-owns` pointing at their `<ul role="group">` of children (the box and its children row are siblings in the DOM, so ownership is explicit). Selection is `aria-selected` in single/multiple mode and `aria-checked` (`true`/`false`/`mixed`) in checkbox mode, only while selection is on.
- **Keyboard and focus:** only selectable nodes are focusable (`tabindex="0"`), each a tab stop as today; ArrowUp/ArrowDown/ArrowLeft/ArrowRight/Home/End keep their 2-D meaning, now with roots as siblings; Enter and Space select. The collapse toggle stays a native `<button>` with `aria-expanded` and its label; focus rings and contrast are unchanged.

## Decisions

### D-01: Box as treeitem, children owned by id

**Choice:** Make the visible node box the `treeitem` and link its children row with `aria-owns`, since the box and the row are DOM siblings inside the node's column.
**Alternatives:** Making the whole column (box plus children) the `treeitem` (the focus ring would wrap the whole subtree); restructuring the DOM so the row sits inside the box (breaks the connector layout).
**Rationale:** Screen readers get the hierarchy while focus and layout stay on the box.

### D-02: Collapsed keys through the host

**Choice:** `OrgChartHost` answers "is this node expanded?" (from `collapsedKeys` for keyed nodes when it is set, else from `expanded`) and receives every toggle; the node's `linkedSignal` re-seeds from that answer, and the host writes keyed toggles back into a new `collapsedKeys` object.
**Alternatives:** Moving all expand state to the coordinator (a map keyed by node identity, which the current design explicitly avoids); keeping state local and only reporting it (cannot be driven from outside).
**Rationale:** Controlled and uncontrolled nodes coexist with the smallest change to the recursive component.
