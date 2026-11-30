# Plan: enhance-popover-parity

## Summary

Library work stays in `projects/medra/ui/src/lib/popover/popover.component.ts`. After the pane is attached and labelled, `open()` no longer always focuses the pane: when `focusOnShow` (boolean, default `true`) is set it focuses the first element matching the focusable selector inside the pane (the same selector `AutoFocusDirective` uses, kept as a private constant), and the pane (still `tabIndex = -1`) when there is none; with `focusOnShow` false it moves no focus (OVL-015). The panel template renders a `#content` template (`contentChild<TemplateRef<PopoverContentContext>>('content')`) through `ngTemplateOutlet` with a context built once as `{ $implicit: close, close }`, where `close` calls `this.close()`, and falls back to `<ng-content />` otherwise (OVL-027). `PopoverContentContext` is exported from the popover file. New input and type get TSDoc, and the class doc is trimmed of its stray "Scope cut" and "API" fragments. The docs page is rebuilt on the current pattern with seven sections and a new E2E spec (OVL-028). A `minor` changeset records the new API and the focus change.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only the standalone `PopoverComponent` and standalone demos change; new state uses `input()` and `contentChild()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Pane styling is unchanged; demos use surface tokens with `dark:` variants. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | The popover keeps opening through `OverlayService.openConnectedTemplate`; focus on show is a single `focus()` call, not a trap, and the service still restores focus on close. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | Popover is not a form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | OVL-015.S3–S5 and OVL-027.S1 map to the red task T001 before T003–T004; OVL-028.S1 maps to the red Playwright task T002 before T005. Anchoring to the target and the side position are checked in the browser by the E2E spec. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; focus placement is asserted in OVL-015.S3–S5 and in the E2E spec. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content (a new folder form, a flight tracker, a team picker, filters) and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No new internal strings. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/popover-parity.md` is `minor`; the focus target moves inside the same dialog, which `focusOnShow` false can undo, and no API is removed. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | OVL-015.S3 and S4 leave `focusOnShow` unset. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/popover` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/popover-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)
- **Existing tests:** the existing test "moves real focus onto the pane on open" opens content that holds a button, so under OVL-015.S3 focus now lands on that button; T001 replaces it with OVL-015.S3 and covers the pane case as OVL-015.S4 with text-only content. This baseline test is locked, so T001 needs the user's authorization (`--allow-test-edit`). The existing tests for toggle and non-dismissable are tagged OVL-015.S1 and OVL-015.S2 without changing their assertions. All other tests keep passing unchanged.
- **Public surface checklist:** input `focusOnShow`; template `#content`; type `PopoverContentContext`; focus target on open.
- **Beyond the tagged scenarios**, T001 also writes untagged tests for: the context's `$implicit` closing the popover too; a disabled button being skipped when choosing the first focusable element; and focus returning to the trigger on Escape.

| Scenario | Level | Test location |
|---|---|---|
| `OVL-015.S1` | unit | `projects/medra/ui/src/lib/popover/popover.component.spec.ts` |
| `OVL-015.S2` | unit | `projects/medra/ui/src/lib/popover/popover.component.spec.ts` |
| `OVL-015.S3` | unit | `projects/medra/ui/src/lib/popover/popover.component.spec.ts` |
| `OVL-015.S4` | unit | `projects/medra/ui/src/lib/popover/popover.component.spec.ts` |
| `OVL-015.S5` | unit | `projects/medra/ui/src/lib/popover/popover.component.spec.ts` |
| `OVL-027.S1` | unit | `projects/medra/ui/src/lib/popover/popover.component.spec.ts` |
| `OVL-028.S1` | e2e | `e2e/site/popover-docs.spec.ts` |

## Accessibility

- **Role and name:** the pane is a non-modal `dialog`, named by `ariaLabel` or `ariaLabelledBy`; the docs' Accessibility section shows a trigger with `aria-expanded` and `aria-haspopup="dialog"`.
- **Focus:** on open, focus goes to the first control so keyboard users can act at once; with `focusOnShow` false it stays on the trigger, for popovers that only show information. Escape closes the popover and focus returns to the trigger; Tab moves through the content without a trap, since the popover is non-modal.
- **Contrast and focus rings:** unchanged; demo controls use the library's buttons and inputs.

## Decisions

### D-01: First focusable element through a local selector

**Choice:** Find the first focusable element with the same selector `AutoFocusDirective` uses, kept as a private constant in the popover.
**Alternatives:** CDK's `InteractivityChecker` walk (its visibility checks depend on layout, which jsdom does not provide); a CDK focus trap's `focusInitialElement` (a trap does not fit a non-modal panel); exporting the selector from the auto-focus file (it would become public API through `public-api.ts`).
**Rationale:** Predictable in tests and browsers, and no new public API.

### D-02: Content template closes through `close()`

**Choice:** The `#content` context's `close` calls the component's `close()`.
**Alternatives:** Exposing the overlay handle to the template.
**Rationale:** One closing path keeps focus restoration and the `hidden` event consistent with Escape and `hide()`.
