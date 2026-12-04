# Plan: enhance-order-list-templates

## Summary

All library work stays in `projects/medra/ui/src/lib/order-list/order-list.component.ts` and `order-list.types.ts`, mirroring what `enhance-pick-list-templates` did for PickList. Checkbox mode adds an indicator span per option and a select-all row above the list, styled with the shared `selectCheckboxIndicatorVariants` and driven by the existing `selection` model, so `selectionChange` keeps firing (SEL-042). `metaKeySelection` branches the click handler on the modifier keys and reuses the anchor of the keyboard ranges (SEL-043). Named templates are read with `contentChild('<name>')`; the unnamed item template is found with `contentChildren(TemplateRef)` minus the named ones, comparing each template's anchor node, so it no longer needs to be required (SEL-044, SEL-045). The filter template context exposes `filter`/`reset` callbacks bound to the same handler the built-in box uses (SEL-045). The docs page grows to eight sections and its E2E spec is extended (SEL-041).

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only `OrderListComponent` and standalone demos change; new templates use `contentChild()`/`contentChildren()` signals and `computed()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | The indicators reuse `selectCheckboxIndicatorVariants` (CVA, with `dark:` variants); the select-all row reuses the header tokens. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | No overlay; built-in icons stay `med-icon` (`check`, `minus`, chevrons); consumer icon templates replace them only when projected. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | OrderList is not a form field; the checkboxes are indicators of the listbox selection, not form controls. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | SEL-042–SEL-045 map to the red task T001 before T003–T005; SEL-041.S1 maps to the red Playwright task T002 before T006. No scenario depends on computed layout. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; the select-all role, name, states, tab order and keys are asserted in SEL-042.S1–S5, meta clicks in SEL-043, and the docs demos in the E2E. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demos, datasets and prose are written from scratch in English; icons are existing Heroicons. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | The only new string is `selectAllLabel` ("Select all"), an input; the header part of the name is the existing `header` input. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/order-list-templates.md` is `minor`; all changes are additive and the unnamed template keeps working. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | Each scenario test sets exactly its Given inputs and templates; SEL-042 relies on the default `selectAllLabel`, SEL-042.S2 on an unset `header`, SEL-043.S3 on the unset `metaKeySelection`, SEL-044.S2 on an unset `header`, SEL-045.S2 and S3 on the default labels being absent. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/order-list` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/order-list-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)
- **Surface checklist:** every new input (`showCheckbox`, `selectAllLabel`, `metaKeySelection`), every context field (`$implicit`, `index`, `selected`, `disabled`, `options.filter`, `options.reset`), every named template (`#item`, `#header`, `#filter`, `#empty`, `#emptyFilter`, the four icons) and every unavailable state of the select-all control has a tagged scenario test. T001 also writes untagged tests, before the red checkpoint, for: a custom `selectAllLabel`; the select-all `tabindex` when available; Shift click with `metaKeySelection` when no option was toggled yet (selects only the clicked one); a plain click with `metaKeySelection` on a disabled option (no change); the indicator markup absent without `showCheckbox`; and the move buttons still working after a select-all.

| Scenario | Level | Test location |
|---|---|---|
| `SEL-042.S1` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-042.S2` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-042.S3` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-042.S4` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-042.S5` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-043.S1` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-043.S2` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-043.S3` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-044.S1` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-044.S2` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-044.S3` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-044.S4` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-045.S1` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-045.S2` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-045.S3` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-045.S4` | unit | `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` |
| `SEL-041.S1` | e2e | `e2e/site/order-list-docs.spec.ts` |

## Accessibility

- **Option indicators:** `aria-hidden` spans; the selection stays conveyed by each option's `aria-selected`.
- **Select-all:** a focusable `role="checkbox"` row above the list with `tabindex="0"` (`-1` when unavailable), `aria-checked` `true`/`mixed`/`false`, `aria-disabled` when unavailable, named "Select all — <header>" (or "Select all" without a header); Enter and Space activate it; it uses the same focus ring as the filter box.
- **Meta key:** only changes pointer semantics; the keyboard keeps its key map, including Shift+Space ranges.
- **Templates:** consumer templates own their content's semantics; the option row keeps `role="option"`, `aria-selected` and `aria-disabled`, and icon templates never change a button's `aria-label`.

## Decisions

### D-01: Finding the unnamed item template

**Choice:** Read every projected `TemplateRef` with `contentChildren(TemplateRef, { descendants: true })`, so a template nested in a wrapper element is found as the replaced `contentChild` query found it, and use the first one whose anchor node (`elementRef.nativeElement`) is neither the anchor of a named template this component reads nor inside the component's host element. Templates declared inside views the component renders (an `*ngIf` in a `#header`) anchor inside the host; projected content does not.
**Alternatives:** Keeping `contentChild.required(TemplateRef)` (it would pick the `#header` template when that comes first, SEL-044.S4); comparing `TemplateRef` instances (each query builds its own wrapper, so they never match); direct children only (loses a template nested in a wrapper element, found in verify review r1); no host exclusion (picks a template rendered inside `#header`, found in verify review r2).
**Rationale:** Existing `<ng-template let-item>` markup keeps working next to the new named templates, as in PickList.

### D-02: Select-all scope

**Choice:** The select-all control acts on the visible (filtered) enabled options, mirroring Ctrl+A, and adds to or removes from the `selection` model.
**Alternatives:** Acting on the whole list (would select hidden items a filter excluded).
**Rationale:** What the user sees is what the control changes.
