# Plan: enhance-pick-list-templates

## Summary

All library work stays in `projects/medra/ui/src/lib/pick-list/pick-list.component.ts` and `pick-list.types.ts`. Checkbox mode adds an indicator span per option and a select-all row per list header, styled with the shared `selectCheckboxIndicatorVariants` and driven by the existing selection writer, so `sourceSelect`/`targetSelect` keep firing (SEL-033). `metaKeySelection` branches the existing click handler on the modifier keys and reuses the per-list anchor of the keyboard ranges (SEL-034). Named templates are read with `contentChild('<name>')`; the unnamed item template is found with `contentChildren(TemplateRef)` minus the named ones, so it no longer needs to be required (SEL-035, SEL-036). The filter template context exposes `filter`/`reset` callbacks bound to the same handler the built-in box uses (SEL-036). The docs page grows to nine sections and its E2E spec is extended (SEL-032).

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only `PickListComponent` and standalone demos change; new templates use `contentChild()`/`contentChildren()` signals and `computed()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | The indicators reuse `selectCheckboxIndicatorVariants` (CVA, with `dark:` variants); the select-all row reuses the header tokens. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | No overlay; built-in icons stay `med-icon` (`check`, `minus`, chevrons); consumer icon templates replace them only when projected. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | PickList is not a form field; the checkboxes are indicators of the listbox selection, not form controls. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | SEL-033–SEL-036 map to the red task T001 before T003–T005; SEL-032.S1 maps to the red Playwright task T002 before T006. No scenario depends on computed layout. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; the select-all role, name, states and keys are asserted in SEL-033.S1–S3, meta clicks in SEL-034, and the docs demos in the E2E. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demos, datasets and prose are written from scratch in English; icons are existing Heroicons. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | The only new string is `selectAllLabel` ("Select all"), an input; the header part of the name is the existing `sourceHeader`/`targetHeader`. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/pick-list-templates.md` is `minor`; all changes are additive and the unnamed template keeps working. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | Each scenario test sets exactly its Given inputs and templates; SEL-033 relies on the default `selectAllLabel` and headers, SEL-034.S3 on the unset `metaKeySelection`, SEL-035.S2 on the default `targetHeader`. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/pick-list` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/pick-list-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)

| Scenario | Level | Test location |
|---|---|---|
| `SEL-033.S1` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-033.S2` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-033.S3` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-034.S1` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-034.S2` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-034.S3` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-035.S1` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-035.S2` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-035.S3` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-035.S4` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-036.S1` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-036.S2` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-036.S3` | unit | `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` |
| `SEL-032.S1` | e2e | `e2e/site/pick-list-docs.spec.ts` |

## Accessibility

- **Option indicators:** `aria-hidden` spans; the selection stays conveyed by each option's `aria-selected`.
- **Select-all:** a focusable `role="checkbox"` row in the list header with `tabindex="0"` (`-1` when unavailable), `aria-checked` `true`/`mixed`/`false`, `aria-disabled` when unavailable, named "Select all — <header>" so the two controls read apart; Enter and Space activate it; it uses the same focus ring as the filter box.
- **Meta key:** only changes pointer semantics; the keyboard keeps its key map, including Shift+Space ranges.
- **Templates:** consumer templates own their content's semantics; the option row keeps `role="option"`, `aria-selected` and `aria-disabled`, and icon templates never change a button's `aria-label`.

## Decisions

### D-01: Finding the unnamed item template

**Choice:** Read every projected `TemplateRef` with `contentChildren(TemplateRef)` and use the first one that is not any of the named templates this component reads.
**Alternatives:** Keeping `contentChild.required(TemplateRef)` (it would pick a named header template when that comes first, SEL-035.S4); a marker directive (a breaking change for existing markup).
**Rationale:** Existing `<ng-template let-item>` markup keeps working next to the new named templates.

### D-02: Select-all scope

**Choice:** The select-all control acts on the visible (filtered) enabled options of its list, mirroring Move All, and adds to or removes from the selection through the existing selection writer.
**Alternatives:** Acting on the whole list (would select hidden items a filter excluded).
**Rationale:** What the user sees is what the control changes; `sourceSelect`/`targetSelect` stay accurate.
