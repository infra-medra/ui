# Plan: enhance-order-list-parity

## Summary

All library work stays in `projects/medra/ui/src/lib/order-list/order-list.component.ts`, which keeps its standalone, OnPush, signal-first shape, plus a small `order-list.types.ts` for `OrderListFilterEvent`. The filter moves to the shared `matchesFilter` helper from `select/select-options.ts` (already used by PickList) over the parsed `filterBy` fields, with `filterMatchMode`, `filterLocale`, an empty-filter label, a filter event and a public `resetFilter()` (SEL-037). A `dataKey`-aware key helper drives selection membership, the move buttons and `@for` tracking; one `isItemDisabled(item)` helper applies `disabled`, then `itemDisabled` (SEL-038). Drag and the roving keys work on indices of the visible (filtered) options and map back to `value` positions through the item, which also fixes the drag and End defects under an active query (SEL-037.S6, SEL-039.S7). The keyboard handler gains the Shift, Ctrl/Meta range and select-all keys with an anchor, mirroring PickList (SEL-039). Every order change goes through one `applyReorder(next, moved)` helper that sets `value` and emits `reorder` only when the order changed; `focusin`/`focusout` on the listbox emit `listFocus`/`listBlur` (SEL-040). The controls column renders before or after the list by `controlsPosition` (SEL-038). The docs page is rebuilt to the `EXAMPLES` pattern with five sections and an E2E spec (SEL-041). A `minor` changeset records the new public API.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only `OrderListComponent` and standalone demo components change. They use `input()`, `model()`, `output()`, `computed()`, `signal()` and `viewChildren()`; no NgModule. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | `listClass` is merged through `mergeClasses`; disabled items and the empty-filter state reuse the existing surface tokens and `opacity-(--opacity-disabled)` with `dark:` variants; no raw colors. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | No overlay is added; icons stay `med-icon` and buttons stay `medButton`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | OrderList is not a form field; its value is the `value` model, unchanged. The filter box is an internal search input without a form binding. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | Every SEL-022 and SEL-037–SEL-040 scenario maps to Jest in the red task T001, before T003–T006. SEL-041.S1 maps to the red Playwright task T002 before T007. `scrollHeight` is asserted as an inline style and `controlsPosition` as document order in Jest; the real layout of each docs demo is exercised by the Playwright spec. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility". Listbox and filter names are asserted in SEL-037.S3 and SEL-039.S1, every new key in SEL-039.S2–S7, disabled items in SEL-038.S1, the disabled filter box in SEL-022.S3 and the labelled list in the E2E. Focus rings and contrast reuse the existing option and button styles. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Datasets (deployment steps, release tasks, cities), demos and prose are written from scratch in English; icons are Heroicons names already in the catalog. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | The only new visible string is `emptyFilterLabel` ("No results found"), an input. The new accessible names are inputs whose fallbacks are the existing overridable `header` and `filterPlaceholder`. No service is added. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/order-list-parity.md` is `minor`; every change is additive, `filterBy` only widens its type and `scrollHeight` defaults to today's `18rem`. Peer ranges are untouched. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | Each scenario test sets exactly its Given inputs and asserts every Then/And line; SEL-037.S1 and SEL-037.S4 rely on the unset `filterLocale` and the default `emptyFilterLabel`, SEL-038.S3 sets only `scrollHeight` and `listClass`, SEL-038.S4 relies on nothing else. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/order-list` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/order-list-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)
- **Beyond the tagged scenarios**, T001 also writes untagged tests for every new public input, output and method before the red checkpoint: the comma-string and array forms of `filterBy`, each remaining match mode (`contains`, `endsWith`, `equals`, `notEquals`), an empty query keeping every item, a custom `emptyFilterLabel`, the `filterPlaceholder` fallback of the filter name, the `header` fallback of the listbox name, the default `scrollHeight` and `controlsPosition`, `dataKey` with the other three move buttons, a disabled item skipped by Shift+Space and Ctrl+Shift+End, ArrowUp and Home under a filter, `reorder` silent on a move that cannot change the order, and `listFocus`/`listBlur` payloads being `FocusEvent`s.

| Scenario | Level | Test location |
|---|---|---|
| `SEL-022.S1` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-022.S2` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-022.S3` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-037.S1` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-037.S2` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-037.S3` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-037.S4` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-037.S5` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-037.S6` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-038.S1` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-038.S2` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-038.S3` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-038.S4` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-039.S1` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-039.S2` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-039.S3` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-039.S4` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-039.S5` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-039.S6` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-039.S7` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-040.S1` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-040.S2` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-040.S3` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-041.S1` | e2e | `e2e/site/order-list-docs.spec.ts` |

## Accessibility

- **Listbox:** `role="listbox"` with `aria-multiselectable="true"`, named by `ariaLabel` or `header`, or labelled by `ariaLabelledBy`; `aria-disabled="true"` when `disabled`. Options keep `role="option"` and `aria-selected`, and gain `aria-disabled` from `itemDisabled`.
- **Keyboard:** roving tabindex over the visible options, unchanged for ArrowUp/Down (wrapping), Home/End and Enter/Space; new Shift+ArrowUp/Down (move and toggle), Shift+Space (range from the anchor), Ctrl/Meta+Shift+Home/End (range to the edge, focus moves there) and Ctrl/Meta+A (select all visible enabled options, or clear). The anchor is the most recently toggled option. Disabled items are skipped by range and select-all keys and stay focusable.
- **Filter box:** native search input named by `filterAriaLabel` or the placeholder; disabled with the order-list.
- **Controls:** the four `medButton` buttons keep their `aria-label` inputs and focus ring wherever `controlsPosition` places them; document order follows the visual order, so the tab order matches what is seen.

## Decisions

### D-01: Index mapping under a filter

**Choice:** The filter keeps each visible item together with its position in `value`. Drag handlers receive the index of the visible option and move the row from its own `value` position to the drop target's `value` position; keyboard handlers work on the visible options.
**Alternatives:** Disabling drag while a query is active (removes a working gesture); keeping full-list indices (the current defect); finding positions by key or equality (moves the wrong row when `value` holds duplicate values, found in verify review r1).
**Rationale:** The dragged row always lands at its drop target, whatever is hidden and whatever the values are.

### D-02: Filter matching reuse

**Choice:** Reuse the internal `matchesFilter(candidate, text, mode)` from `select/select-options.ts`, with the any-field rule for positive modes and the every-field rule for negative modes, as PickList does.
**Alternatives:** A private matcher in OrderList (a third copy of the same rules).
**Rationale:** Select, PickList and OrderList filter identically.
