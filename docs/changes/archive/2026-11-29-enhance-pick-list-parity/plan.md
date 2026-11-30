# Plan: enhance-pick-list-parity

## Summary

All library work stays in `projects/medra/ui/src/lib/pick-list/pick-list.component.ts`, which keeps its standalone, OnPush, signal-first shape, plus a small `pick-list.types.ts` for `PickListFilterEvent`. The per-list filter gains a `filterBy`/`filterMatchMode`/`filterLocale` branch behind `filterPredicate`, an empty-filter label and filter events (SEL-028, SEL-024). Disabled checks go through one `isItemDisabled(listKey, item)` helper that applies `disabled`, then the list-specific predicate, then `itemDisabled` (SEL-029, SEL-024). Selection membership and `@for` tracking go through a `dataKey`-aware key helper; every selection write goes through one `setSelection(listKey, next)` helper that emits `sourceSelect`/`targetSelect` (SEL-029, SEL-031). The keyboard handler gains the Shift, Ctrl/Meta range and select-all keys with a per-list anchor (SEL-030). Reorder buttons and same-list drops emit the reorder outputs; `focusin`/`focusout` on each listbox emit `listFocus`/`listBlur` (SEL-031). The docs page is rebuilt to the `EXAMPLES` pattern with six sections and an E2E spec (SEL-032). A `minor` changeset records the new public API.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only `PickListComponent` and standalone demo components change. They use `input()`, `model()`, `output()`, `computed()`, `signal()` and `viewChildren()`; no NgModule. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | `sourceListClass`/`targetListClass` are merged through `mergeClasses`; the disabled and empty-filter states reuse the existing surface tokens and `opacity-(--opacity-disabled)` with `dark:` variants; no raw colors. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | No overlay is added; icons stay `med-icon` and buttons stay `medButton`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | PickList is not a form field; its values are the `source`/`target` models, unchanged. The filter boxes are internal search inputs without a form binding. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | Every SEL-024 and SEL-028–SEL-031 scenario maps to Jest in the red task T001, before T003–T006. SEL-032.S1 maps to the red Playwright task T002 before T007. The verify review r1 follow-ups (second-field match, negative match mode across fields, `disabled` over selection-enabled buttons) are untagged regression tests added in T008. `scrollHeight` is asserted as an inline style in Jest; the real list layout of each docs demo is exercised by the Playwright spec. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility". Listbox and filter names are asserted in SEL-030.S1, every new key in SEL-030.S2–S6, the disabled listbox state in SEL-029.S1, and the labelled lists in the E2E. Focus rings and contrast reuse the existing option and button styles. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Datasets (reviewers, fruits), demos and prose are written from scratch in English; icons are Heroicons names already in the catalog. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | The only new visible string is `emptyFilterLabel` ("No results found"), an input. The new accessible names are inputs whose fallbacks are the existing overridable header and placeholder inputs. No service is added. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/pick-list-parity.md` is `minor`; every change is additive. `scrollHeight` defaults to today's `18rem`. Peer ranges are untouched. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | Each scenario test sets exactly its Given inputs and asserts every Then/And line; SEL-028.S1 and SEL-028.S3 rely on the unset `filterLocale` and the default `emptyFilterLabel`, SEL-030.S1 on the default target placeholder. SEL-024.S1 and SEL-024.S2 get new tests that follow their Given lines exactly (five items), replacing the two older untagged tests that covered the same behavior with different data. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/pick-list` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/pick-list-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)

| Scenario | Level | Test location |
|---|---|---|
| `SEL-024.S1` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` (new test for the scenario; the older duplicate removed) |
| `SEL-024.S2` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` (new test for the scenario; the older duplicate removed) |
| `SEL-028.S1` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-028.S2` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-028.S3` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-028.S4` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-029.S1` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-029.S2` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-029.S3` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-029.S4` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-030.S1` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-030.S2` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-030.S3` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-030.S4` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-030.S5` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-030.S6` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-031.S1` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-031.S2` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-031.S3` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-031.S4` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-032.S1` | e2e | `e2e/site/pick-list-docs.spec.ts` |

## Accessibility

- **Listboxes:** `role="listbox"` with `aria-multiselectable="true"`, named by `sourceAriaLabel`/`targetAriaLabel` or the header; `aria-disabled="true"` on both when `disabled`. Options keep `role="option"`, `aria-selected` and `aria-disabled`.
- **Keyboard:** roving tabindex per list, unchanged for ArrowUp/Down, Home/End and Enter/Space; new Shift+ArrowUp/Down (move and toggle), Shift+Space (range from the anchor), Ctrl/Meta+Shift+Home/End (range to the edge, focus moves there) and Ctrl/Meta+A (select all visible enabled options, or clear). The anchor is the most recently toggled option of that list. Disabled options are skipped by range and select-all keys and stay focusable.
- **Filter boxes:** native text inputs named by `sourceFilterAriaLabel`/`targetFilterAriaLabel` or the placeholder; disabled with the pick-list.
- **Buttons:** the transfer and reorder buttons keep their overridable `aria-label`s and are disabled with the pick-list.
- **Drag and drop:** stays a mouse/touch layer on top of the buttons; disabled with the pick-list.

## Decisions

### D-01: One disabled-check helper

**Choice:** `isItemDisabled(listKey, item)` returns true when `disabled` is set, otherwise asks `sourceItemDisabled`/`targetItemDisabled` for that list, otherwise `itemDisabled`. Every click, keyboard, transfer, drag and `aria-disabled` path calls it with the item's current list.
**Alternatives:** Combining the list predicate with `itemDisabled` (an item could never be re-enabled per list, which the fallback wording rules out).
**Rationale:** One rule for every path, and "falls back when unset" stays literal (SEL-029.S2).

### D-02: Selection by key and one selection writer

**Choice:** A `keyOf(item)` helper returns `item[dataKey]` when `dataKey` is set and the item is an object, else the item itself. Selection membership compares keys, `@for` tracks `keyOf(item)`, and transfers resolve the selection to the items currently in the list before moving them. Every selection write goes through `setSelection(listKey, next)`, which skips no-op writes and emits `sourceSelect`/`targetSelect`.
**Alternatives:** Emitting from an `effect()` on the selection signals (emits asynchronously and on initial state); a consumer-facing selection model (not in PrimeNG; can come with checkbox mode).
**Rationale:** Keeps SEL-029.S3 and SEL-031.S3 synchronous and exact.

### D-03: Shared match helper

**Choice:** Move the existing `matchesFilter(candidate, text, mode)` from `select-panel.component.ts` into `select-options.ts` as an internal export and use it from both components; the filter lowers both sides with `toLocaleLowerCase(filterLocale)` before calling it.
**Alternatives:** A private copy in PickList (two rules that can drift).
**Rationale:** The six text modes behave the same in Select, Listbox and PickList; the helper stays out of `public-api.ts`.

### D-04: Focus events per listbox

**Choice:** `focusin`/`focusout` on each `ul[role=listbox]` emit `listFocus`/`listBlur` only when `relatedTarget` is outside that listbox.
**Alternatives:** Host-level focus tracking (moving from the source list to a button inside the pick-list would emit nothing, unlike PrimeNG's per-list focus).
**Rationale:** Mirrors `ListboxComponent.listFocus`/`listBlur` naming and per-list behavior (SEL-031.S4).
