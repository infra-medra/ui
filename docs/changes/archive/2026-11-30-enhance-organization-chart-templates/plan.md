# Plan: enhance-organization-chart-templates

## Summary

The coordinator reads the four templates with `contentChild('node' | 'togglerIcon' | 'collapseButton' | 'checkboxIcon')` (descendant queries by default, so a template nested in a wrapper element is found) and exposes them through `OrgChartHost`, so every recursive node reads them without new inputs. In `OrgChartNodeComponent` the label span becomes a holder (keeping the `aria-labelledby` id) that renders `#node` with `{ $implicit, level, expanded, selected }` or the label (DAT-080). The toggle area becomes a `<span>` that stops `click` and `keydown` propagation and renders `#collapseButton` with `{ $implicit, expanded, toggle }` or the built-in button, whose icon is `#togglerIcon` or the chevron (DAT-081). Stopping propagation at that span fixes the Enter/Space defect: the box's keydown handler no longer sees the toggle's keys, so the native button click runs. The checkbox box renders `#checkboxIcon` with `{ $implicit, partial }` or the built-in icons (DAT-082). The docs page gains a Content section and its E2E spec is extended (DAT-079).

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only the two standalone chart components and a standalone demo change; templates are `contentChild()` signals. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | The box, toggle and checkbox keep their token classes with `dark:` variants; templates only replace inner content. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | No overlay; built-in icons stay `med-icon` and are replaced only when a template is projected. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | OrganizationChart is not a form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | DAT-080–DAT-082 map to the red task T001 before T003–T005; DAT-079.S1 maps to the red Playwright task T002 before T006. No scenario depends on computed layout. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; the label holder is asserted in DAT-080.S2, the toggle name and state in DAT-081.S1, the toggle keys in DAT-081.S4, `aria-checked` in DAT-082.S1. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | The Content demo dataset, prose and markup are written from scratch in English; icons are Heroicons in the site's registry. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No new built-in string. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/organization-chart-templates.md` is `minor`; all changes are additive or fix a defect. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | Each scenario test sets exactly its Given inputs and templates; DAT-081.S1 and DAT-081.S4 rely on the default toggle labels, DAT-081.S1 on an unset `selectionMode`. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/organization-chart` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/organization-chart-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)
- **Surface checklist:** every template (`#node`, `#togglerIcon`, `#collapseButton`, `#checkboxIcon`), every context field (`$implicit`, `level`, `expanded`, `selected`, `toggle`, `partial`) and the toggle-key fix have a tagged scenario test. T001 also writes untagged tests, before the red checkpoint, for: a `#node` template without `selectionMode` (`selected` false); `toggle()` expanding again and emitting `nodeExpand`; a click on a `#collapseButton` area outside its button not selecting; ArrowDown on a collapsed node still expanding with `#collapseButton` projected; templates nested in a wrapper element; and Space on the built-in toggle not scrolling or selecting with `selectionMode` `'checkbox'`. Verify review r1 follow-ups (T007) add the `defaultPrevented` checks on the toggle's Enter and Space keys, the toggle templates absent on a leaf with `collapsible` on, and an E2E keyboard step on a real toggle.

| Scenario | Level | Test location |
|---|---|---|
| `DAT-080.S1` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-080.S2` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-081.S1` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-081.S2` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-081.S3` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-081.S4` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-082.S1` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-082.S2` | unit | `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts` |
| `DAT-079.S1` | e2e | `e2e/site/organization-chart-docs.spec.ts` |

## Accessibility

- **Node content:** the `#node` output sits in the element the treeitem's `aria-labelledby` points at, so its text becomes the node's name; consumers keep images decorative or give them alt text.
- **Toggle:** the built-in toggle keeps `aria-label` and `aria-expanded` with `#togglerIcon`; Enter and Space on it now collapse or expand, because its keys no longer reach the box. A `#collapseButton` template owns its own control's semantics and receives `expanded` to set `aria-expanded`; the Content prose tells consumers so. The docs demo shows `#togglerIcon` on the built-in toggle.
- **Checkbox:** `#checkboxIcon` only changes the decorative icon; the treeitem keeps `aria-checked`.

## Decisions

### D-01: Stop toggle events at a wrapper

**Choice:** Wrap the toggle area (built-in button or `#collapseButton` output) in a `<span>` that stops `click` and `keydown` propagation.
**Alternatives:** Checking `event.target` in the box's handlers (every new control would need the same check); stopping propagation only on the built-in button (a templated button would still select the node).
**Rationale:** One boundary covers the built-in and templated toggles and fixes the keyboard defect.
