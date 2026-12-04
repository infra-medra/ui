# Plan: enhance-confirm-dialog-parity

## Summary

In the dialog, `DialogOptions` gains `role?: 'dialog' | 'alertdialog'` and `ariaDescribedBy?: string`, which `DialogService.open()` copies into `DialogShellOptions`. `DialogShellComponent` swaps its static `role: 'dialog'` host attribute for `'[attr.role]': 'options.role ?? "dialog"'` and adds `'[attr.aria-describedby]': 'options.ariaDescribedBy ?? null'` (DLD-008). The declarative `med-dialog` is unchanged.

In the confirm dialog, `ConfirmDialogOptions` and `ConfirmDialogComponent` gain `closeOnEscape`, `dismissableMask`, `modal`, `breakpoints`, `acceptIcon` and `rejectIcon`. The host inputs default to `undefined`, so that an unset input leaves the dialog default in place. `confirm()` resolves each option as the call's value, then the host's, then the dialog default, and forwards the first four to `DialogService.open()`. It always passes `role: 'alertdialog'`. Unless the body is headless, it also passes `ariaDescribedBy` with an id built from a module counter (`med-confirm-dialog-message-<n>`), which it hands to the content through `ConfirmDialogData.messageId`. `ConfirmDialogContentComponent` sets that id on the `<p>` that holds the message, or on the `<div>` that wraps a `messageTemplate`. It also renders `<med-icon [name]="data.acceptIcon" variant="mini" [attr.data-icon]="...">` before the label in each button whose icon is set (OVL-010).

The host's three `contentChild` queries add `{ read: TemplateRef }`, and its inputs are read as defaults (OVL-011). The class and options get TSDoc, and the service's long doc comment is trimmed of the history notes the new options make stale. The docs page is rebuilt on the current pattern with eight sections and a new E2E spec (OVL-029). A `minor` changeset records the new API and the role change.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only standalone components and services change; new host state uses `input()` and `contentChild()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | The only new markup is an icon inside existing `medButton` buttons; demos use surface tokens with `dark:` variants. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | Confirm keeps opening through `DialogService` and therefore `OverlayService`; the button icons use `med-icon`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. The boolean options resolve with `??`, so an explicit `false` is kept apart from `undefined`. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | DLD-008.S1–S2, OVL-010.S1–S5 and OVL-011.S1–S3 map to the red task T001 before T003–T005. OVL-029.S1 maps to the red Playwright task T002 before T006. Position, dragging and the backdrop click are checked in the browser by the E2E spec. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; the role and description are asserted in DLD-008, OVL-010.S4 and the E2E spec. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content (deleting a file, publishing a release, leaving a workspace, an unsaved-changes prompt) and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No new internal strings. The icons are decorative (`aria-hidden`), so the button names stay their labels. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/confirm-dialog-parity.md` is `minor`. The role change is additive ARIA semantics on the same element, and no API is removed. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | DLD-008.S2 and OVL-011.S1 leave their options unset. OVL-010.S3 asserts the dialog is still open after both Escape and the backdrop click. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/confirm-dialog projects/medra/ui/src/lib/dialog` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/confirm-dialog-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)
- **Existing tests:**
  - **Kept unchanged:** the dialog tests that assert `role="dialog"`, which still hold because the default role is unchanged.
  - **New file:** the new confirm and dialog cases go in new spec files (`confirm-dialog-parity.spec.ts`, `dialog-role.spec.ts`), so no locked baseline file is edited.
  - **Tagging:** the existing confirm tests "resolves closed$ with true on accept", "resolves closed$ with false on reject", "resolves closed$ with undefined when dismissed via Escape", the default-focus test and the "does not intercept calls for a different or prefix-similar key" test already cover OVL-010.S1, S2, OVL-011.S1 and S2. T001 repeats them as tagged cases in the new file rather than editing the baselines.
  - All other tests keep passing unchanged.
- **Public surface checklist:**
  - `ConfirmDialogOptions` and `med-confirm-dialog`: `closeOnEscape`, `dismissableMask`, `modal`, `breakpoints`, `acceptIcon`, `rejectIcon`;
  - `DialogOptions`: `role`, `ariaDescribedBy`;
  - confirm dialog role `alertdialog` and `aria-describedby`;
  - `med-confirm-dialog` template queries reading `TemplateRef`.
- **Trap focus:** jsdom does not run the CDK focus trap's deferred initial focus, which is how the browser broke OVL-011.S1. T007 adds `projects/medra/ui/src/lib/confirm-dialog/confirm-dialog-focus.spec.ts`, which builds a `FocusTrap` over the open dialog with a stub `InteractivityChecker` and calls `focusInitialElement()`, asserting the reject button (default) and the accept button (`defaultFocus: 'accept'`) keep focus. The docs E2E checks the same in a browser.
- **Beyond the tagged scenarios**, T001 also writes untagged tests for:
  - `aria-describedby` pointing at the `messageTemplate` wrapper;
  - no `aria-describedby` on a headless confirmation;
  - `modal: false` opening without a backdrop;
  - `breakpoints` adding a media rule;
  - an element named `#message` on the host being ignored, so the plain message shows;
  - two open confirmations getting distinct message ids.

| Scenario | Level | Test location |
|---|---|---|
| `DLD-008.S1` | unit | `projects/medra/ui/src/lib/dialog/dialog-role.spec.ts` |
| `DLD-008.S2` | unit | `projects/medra/ui/src/lib/dialog/dialog-role.spec.ts` |
| `OVL-010.S1` | unit | `projects/medra/ui/src/lib/confirm-dialog/confirm-dialog-parity.spec.ts` |
| `OVL-010.S2` | unit | `projects/medra/ui/src/lib/confirm-dialog/confirm-dialog-parity.spec.ts` |
| `OVL-010.S3` | unit | `projects/medra/ui/src/lib/confirm-dialog/confirm-dialog-parity.spec.ts` |
| `OVL-010.S4` | unit | `projects/medra/ui/src/lib/confirm-dialog/confirm-dialog-parity.spec.ts` |
| `OVL-010.S5` | unit | `projects/medra/ui/src/lib/confirm-dialog/confirm-dialog-parity.spec.ts` |
| `OVL-011.S1` | unit | `projects/medra/ui/src/lib/confirm-dialog/confirm-dialog-parity.spec.ts` |
| `OVL-011.S2` | unit | `projects/medra/ui/src/lib/confirm-dialog/confirm-dialog-parity.spec.ts` |
| `OVL-011.S3` | unit | `projects/medra/ui/src/lib/confirm-dialog/confirm-dialog-parity.spec.ts` |
| `OVL-029.S1` | e2e | `e2e/site/confirm-dialog-docs.spec.ts` |

## Accessibility

- **Role and name:**
  - the confirm dialog is an `alertdialog`, which tells assistive technology that it interrupts the user and expects a decision;
  - it is named by its header through `aria-labelledby`;
  - it is described by its message through `aria-describedby`, so the question is read when the dialog opens;
  - a headless body has no built-in message, so it gets no description; the Headless prose tells consumers to pass `ariaDescribedBy` through their own content if needed. This is out of scope here, so the prose only notes it.
- **Keyboard:**
  - focus starts on the reject button, so Enter right after opening dismisses;
  - Tab and Shift+Tab stay inside the modal dialog;
  - Escape closes it unless `closeOnEscape` is false;
  - focus returns to the trigger on close.
- **Icons:** the button icons are decorative (`aria-hidden="true"` from `med-icon`), so the buttons are still named by their labels.
- **Contrast and focus rings:** unchanged; the demos use the library's buttons.

## Decisions

### D-01: ARIA role through a `DialogOptions` field

**Choice:** Add `role` and `ariaDescribedBy` to the public `DialogOptions`.
**Alternatives:** Setting the attributes from the confirm content component through a DOM query on `med-dialog-shell` (fragile, and the shell's binding and the content could disagree); an internal-only token (hides a capability other dialog callers can use).
**Rationale:** The shell owns the dialog element, so it owns its ARIA attributes. Two optional fields are a small, additive API.

### D-02: Message id from a module counter

**Choice:** `confirm()` builds `med-confirm-dialog-message-<n>` from a module-level counter and passes it both to the dialog and to the content.
**Alternatives:** Reading the shell's `headerId` scheme; generating the id inside the content component (created after the shell's `aria-describedby` is bound).
**Rationale:** The service knows the id before either component exists, so both sides agree from the first render without a second change detection pass.

### D-03: Host inputs default to `undefined`

**Choice:** The new `med-confirm-dialog` inputs default to `undefined`, and `confirm()` applies the dialog defaults last.
**Alternatives:** Boolean inputs defaulting to `true` (for `closeOnEscape`, `dismissableMask`, `modal`).
**Rationale:** An unset host input must not override the dialog's own defaults, and the call must be able to override the host in both directions (OVL-011.S3).

### D-04: Initial focus through `cdkFocusInitial`

**Choice:** Mark the `defaultFocus` target with the `cdkFocusInitial` attribute (the reject or accept button in the content, or the shell's close button for `'close'`), keeping the explicit `focus()` call; `'none'` marks nothing.
**Alternatives:** Deferring the content's `focus()` until after the trap runs (depends on scheduling order between two components); disabling the trap's initial focus in `OverlayService` (changes every overlay).
**Rationale:** In a browser the modal's CDK focus trap runs `focusInitialElementWhenReady()` after the content's `ngAfterViewInit` and focuses the first tabbable element, the header close button, which breaks OVL-011.S1. The trap honors `cdkFocusInitial`, so both paths agree on the same element.
