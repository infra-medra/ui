# Plan: enhance-stepper-parity

## Summary

**Steps template and controls.** `StepItem` gains `controls?: string`. `steps.types.ts` exports `StepTemplateContext`:

- `$implicit`: the item;
- `index`: its position;
- `state`: `StepState` (`completed`, `active` or `upcoming`);
- `disabled`: whether the step is disabled.

`StepsComponent` gains `stepTemplate = input<TemplateRef<StepTemplateContext> | null>(null)`. When set, it renders through `NgTemplateOutlet` in place of the circle and label, both inside the interactive `<button>` and inside the plain `<span>` of a disabled or read-only step; the connector stays. The button binds `[attr.aria-controls]="item.controls ?? null"` (NAV-015.S2, NAV-015.S3).

**Panel ids.** `StepPanelComponent` gets `panelId`, a counter-based `med-step-panel-N`, bound as the host `id`.

**Stepper.** `StepperComponent`:

- adds `exportAs: 'medStepper'` and makes `next()` and `back()` public, unchanged in behavior (NAV-016.S3);
- reads the template with `contentChild<TemplateRef<StepTemplateContext>>('step', { descendants: false })`, so a `#step` reference inside a panel is not picked up; its TSDoc says what the template replaces and lists its context;
- passes it to `med-steps` as `stepTemplate`, and renders it in the vertical column's button and span with the same context (NAV-016.S4);
- adds `controls: panel.panelId` to each step item; the vertical buttons bind `aria-controls` too (NAV-016.S5).

**Vertical keyboard.** The vertical `<ol>` becomes `role="toolbar"` with `aria-orientation="vertical"` and `aria-label`. The stepper keeps a `verticalRovingIndex` signal and an `effectiveRovingIndex()` that falls back to the active step, then to the first enabled one. Each button's `tabIndex` is `0` only for that index. `(focus)` sets the index, and `(keydown)` moves focus among enabled steps with ArrowUp/ArrowDown (wrapping) and Home/End through `viewChildren('verticalStep')`, without changing `activeIndex` (NAV-017.S2). Enter and Space stay the native button activation.

The TSDoc of both components describes the template, `aria-controls`, the export name and the vertical keyboard, replacing the "No roving-tabindex" note.

**Docs.** `stepper.page.ts` is rewritten with `EXAMPLES` and seven sections, and the new demos and prose replace the old ones:

- Basic shows a three-step wizard with free header navigation.
- Linear shows the same wizard with `linear`.
- Custom navigation hides the built-in row; each panel has its own buttons calling `next()`/`back()` through `#stepper="medStepper"`, and the last one shows a completion message on `completed`.
- Step template shows an icon and a caption per step through `#step`.
- Steps only uses `med-steps` without panels, with Previous/Next buttons and the Steps page linked.
- Vertical uses `orientation="vertical"`, and its prose describes the side rail and the keyboard.
- Accessibility explains the roles, `aria-current`, `aria-controls` and the keys, with a demo whose panels carry a form field.

A `minor` changeset records the API (NAV-036). The roadmap gains a pending item for a vertical layout with each panel under its own step.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | New members are `input()`, `contentChild()`, `viewChildren()` and signals. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Header styles keep `stepCircleVariants` and `CONNECTOR_CLASS`; demo classes use tokens with `dark:` pairs. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | No overlay; icons use `med-icon`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | NAV-015, NAV-016 and NAV-017 map to the red tasks T001, T002 and T003 before their green tasks T005, T006 and T007; NAV-036.S1 maps to the red Playwright task T004 before T008. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; NAV-016.S5 and NAV-017.S2 assert `aria-controls`, the toolbar and the keys. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English; the roadmap note is in Portuguese. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No new built-in string; the existing labels stay inputs. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/stepper-parity.md` is `minor`; every addition is optional. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | NAV-016.S4 and S5 check both orientations; NAV-017.S2 checks focus, tabindex and `activeIndex` after each key. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/stepper projects/medra/ui/src/lib/steps`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/stepper-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed for unit tests; Playwright against the built site for E2E.
- **Existing tests:** `stepper.component.spec.ts`, `steps.component.spec.ts` and `steps.styles.spec.ts` keep their assertions. New cases go in `projects/medra/ui/src/lib/steps/steps-parity.spec.ts` (NAV-015), `projects/medra/ui/src/lib/stepper/stepper-parity.spec.ts` (NAV-016) and `projects/medra/ui/src/lib/stepper/stepper-vertical-parity.spec.ts` (NAV-017). NAV-015.S1, NAV-016.S1–S2 and NAV-017.S1, untagged in the existing specs today, are repeated there as tagged cases.
- **Untagged cases** that the red tasks also write:
  - T001: a read-only `med-steps` renders the template too;
  - T002: a `#step` template inside a panel's content is not used as the header template;
  - T003: Home moves focus to the first enabled vertical step, and a disabled vertical step stays a plain span outside the Tab order.
- **Review cases** (verify r1) that T009 adds as characterization tests, since the behavior already works:
  - in the new `projects/medra/ui/src/lib/stepper/stepper-review.spec.ts`, a back button inside the last panel, clicked, returns the stepper to the previous step;
  - in the new `e2e/site/stepper-review.spec.ts`, the focused vertical step has a non-`none` `box-shadow` after keyboard focus, and in the Linear demo the Review header step becomes clickable once reached.
- **Public surface checklist:** `exportAs: 'medStepper'`, `next()`, `back()`, the `#step` template, `StepsComponent.stepTemplate`, `StepItem.controls`, `StepTemplateContext`, `StepPanelComponent.panelId`.

| Scenario | Level | Test location |
|---|---|---|
| `NAV-015.S1` | unit | `projects/medra/ui/src/lib/steps/steps-parity.spec.ts` |
| `NAV-015.S2` | unit | `projects/medra/ui/src/lib/steps/steps-parity.spec.ts` |
| `NAV-015.S3` | unit | `projects/medra/ui/src/lib/steps/steps-parity.spec.ts` |
| `NAV-016.S1` | unit | `projects/medra/ui/src/lib/stepper/stepper-parity.spec.ts` |
| `NAV-016.S2` | unit | `projects/medra/ui/src/lib/stepper/stepper-parity.spec.ts` |
| `NAV-016.S3` | unit | `projects/medra/ui/src/lib/stepper/stepper-parity.spec.ts` |
| `NAV-016.S4` | unit | `projects/medra/ui/src/lib/stepper/stepper-parity.spec.ts` |
| `NAV-016.S5` | unit | `projects/medra/ui/src/lib/stepper/stepper-parity.spec.ts` |
| `NAV-017.S1` | unit | `projects/medra/ui/src/lib/stepper/stepper-vertical-parity.spec.ts` |
| `NAV-017.S2` | unit | `projects/medra/ui/src/lib/stepper/stepper-vertical-parity.spec.ts` |
| `NAV-036.S1` | e2e | `e2e/site/stepper-docs.spec.ts` |

## Accessibility

- **Roles:** the horizontal header stays `med-steps`' `role="toolbar"`; the vertical column becomes `role="toolbar"` with `aria-orientation="vertical"`, both named by `ariaLabel`. The active step has `aria-current="step"`, each interactive step has `aria-controls` pointing at its panel, and each panel stays `role="group"` named by its label. A template only changes a step's content.
- **Keyboard:**
  - Horizontal: ArrowLeft/ArrowRight with wrap and Home/End, unchanged.
  - Vertical: ArrowUp/ArrowDown with wrap and Home/End, skipping disabled steps; one tab stop.
  - Enter and Space activate the focused step; Tab leaves the header for the panel and the Back/Next row.
- **Focus visibility:** `med-steps` buttons keep the browser's default focus outline, unchanged here. The vertical buttons get an explicit ring, `focus-visible:ring-(length:--focus-ring-width)` with `ring-brand-500` and a `dark:` pair, checked in a real browser by measuring the focused step's `box-shadow`. An explicit ring for the horizontal steps belongs to the Steps parity change.
- **Contrast:** step colors are unchanged; demo captions use `text-surface-500`/`dark:text-surface-400` on the page background.

## Decisions

### D-01: Header template through `med-steps`

**Choice:** Add `stepTemplate` to `med-steps` and pass the stepper's `#step` template to it, rendering the same template in the vertical column.
**Alternatives:** A stepper-only header that stops reusing `med-steps` horizontally.
**Rationale:** The horizontal header keeps one implementation of the steps toolbar and its keyboard; `med-steps` gains the same customization on its own.

### D-02: `aria-controls` on the existing roles

**Choice:** Keep the step toolbar with `aria-current="step"` and `role="group"` panels, adding panel ids and `aria-controls`.
**Alternatives:** PrimeNG's `tablist`/`tab`/`tabpanel` model.
**Rationale:** Tab roles promise that arrow keys switch panels, while a wizard's arrow keys only move focus and a linear wizard blocks later steps; `aria-controls` adds the link PrimeNG provides without changing the interaction model.

### D-03: Public `next()`/`back()` instead of a panel callback

**Choice:** Export the stepper as `medStepper` and make `next()` and `back()` public.
**Alternatives:** A panel `ng-template` with an `activateCallback` context, as in PrimeNG.
**Rationale:** Panels are projected content, so a template reference variable reaches the stepper without changing how panels are authored.
