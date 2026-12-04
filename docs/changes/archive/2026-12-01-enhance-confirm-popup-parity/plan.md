# Plan: enhance-confirm-popup-parity

## Summary

`ConfirmPopupOptions` and `ConfirmPopupComponent` gain `acceptIcon`, `rejectIcon` and `closeOnEscape`. The host inputs default to `undefined`, so an unset input leaves the popup default in place, and `confirm()` resolves each as the call's value, then the host's, then the default. `closeOnEscape` is forwarded to `OverlayService.openConnected()`. `ConfirmPopupData` gains `acceptIcon?`, `rejectIcon?`, `popupId` and `messageId`, both ids built by `confirm()` from a module counter (`med-confirm-popup-<n>`, `med-confirm-popup-message-<n>`).

`confirm()` opens the connected overlay with `trapFocus: true`. `ConfirmPopupContentComponent` binds `id`, `aria-modal="true"`, `tabindex="-1"` and `aria-describedby` on its host. The description id is `null` for a headless popup, and it is set on the `<p>` of a plain message or on a new `<div>` that wraps the `contentTemplate`. Each button renders `<med-icon [name] variant="mini" [attr.data-icon]>` before its label when its icon is set. The resolved initial focus target (the `defaultFocus` button with the visible-button fallback, the host for `none`, nothing for headless) is marked with `cdkFocusInitial` and focused in `ngAfterViewInit` (OVL-012).

`confirm()` saves the origin's `aria-expanded` and `aria-controls`, sets them to `true` and the popup id, and restores the saved values (or removes the attributes) when `closed$` completes. The host's two `contentChild` queries add `{ read: TemplateRef }`. The TSDoc of the service, types and content is rewritten without the stale `key` note and the truncated sentences. The docs page is rebuilt on the current pattern with seven sections and a new E2E spec (OVL-030). A `minor` changeset records the new API and the focus trap.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only standalone components and a service change; new host state uses `input()` and `contentChild()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | The only new markup is an icon inside existing `medButton` buttons and a layout `div`; demos use surface tokens with `dark:` variants. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | The popup keeps opening through `OverlayService.openConnected()` and uses its `trapFocus` option; the button icons use `med-icon`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. `closeOnEscape` resolves with `??`, so an explicit `false` is kept apart from `undefined`. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | OVL-012.S1–S8 map to the red task T001 before T003–T005. OVL-030.S1 maps to the red Playwright task T002 before T006. Anchoring, the focus trap and Tab containment are checked in a browser by the E2E spec. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; the role, modal state, description, trigger state and focus are asserted in OVL-012.S1, S5–S7 and the E2E spec. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content (deleting a row, publishing a draft, archiving, discarding a comment, an export notice) and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No new internal strings. The icons are decorative (`aria-hidden`), so the button names stay their labels. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/confirm-popup-parity.md` is `minor`; the API change is additive. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | OVL-012.S6 leaves `defaultFocus` unset for its first clause; OVL-012.S5 starts from a button with no `aria-expanded`; OVL-012.S4 asserts the popup is still open before pressing reject. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/confirm-popup` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/confirm-popup-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)
- **Existing tests:**
  - **Kept unchanged:** `confirm-popup.service.spec.ts` and `confirm-popup.component.spec.ts`. Their focus tests call `focus()` directly from `ngAfterViewInit`, which still happens.
  - **New files:** the new cases go in `confirm-popup-parity.spec.ts` and `confirm-popup-focus.spec.ts`, so no locked baseline file is edited. OVL-012.S1 and S2 are repeated there as tagged cases.
- **Trap focus:** jsdom does not run the CDK focus trap's deferred initial focus. `confirm-popup-focus.spec.ts` builds a `FocusTrap` over the open pane with a stub `InteractivityChecker` and calls `focusInitialElement()` (OVL-012.S6, plus `none` focusing the popup host), the same technique as `confirm-dialog-focus.spec.ts`. The docs E2E checks the real trap in a browser.
- **Beyond the tagged scenarios**, T001 also writes untagged tests for:
  - the trigger's previous `aria-expanded="false"` being restored on close;
  - plain elements named `#content` and `#headless` on a host being ignored;
  - two open popups getting distinct popup and message ids;
  - `closeOnEscape` unset still closing on Escape.
- **Public surface checklist:**
  - `ConfirmPopupOptions` and `med-confirm-popup`: `acceptIcon`, `rejectIcon`, `closeOnEscape`;
  - popup `aria-modal`, focus trap and `aria-describedby` rules;
  - trigger `aria-expanded` and `aria-controls`;
  - `med-confirm-popup` template queries reading `TemplateRef`.

| Scenario | Level | Test location |
|---|---|---|
| `OVL-012.S1` | unit | `projects/medra/ui/src/lib/confirm-popup/confirm-popup-parity.spec.ts` |
| `OVL-012.S2` | unit | `projects/medra/ui/src/lib/confirm-popup/confirm-popup-parity.spec.ts` |
| `OVL-012.S3` | unit | `projects/medra/ui/src/lib/confirm-popup/confirm-popup-parity.spec.ts` |
| `OVL-012.S4` | unit | `projects/medra/ui/src/lib/confirm-popup/confirm-popup-parity.spec.ts` |
| `OVL-012.S5` | unit | `projects/medra/ui/src/lib/confirm-popup/confirm-popup-parity.spec.ts` |
| `OVL-012.S6` | unit | `projects/medra/ui/src/lib/confirm-popup/confirm-popup-focus.spec.ts` |
| `OVL-012.S7` | unit | `projects/medra/ui/src/lib/confirm-popup/confirm-popup-parity.spec.ts` |
| `OVL-012.S8` | unit | `projects/medra/ui/src/lib/confirm-popup/confirm-popup-parity.spec.ts` |
| `OVL-030.S1` | e2e | `e2e/site/confirm-popup-docs.spec.ts` |

## Accessibility

- **Role and name:**
  - the popup is an `alertdialog` with `aria-modal="true"`, since focus stays inside it while it is open;
  - it is described by its message through `aria-describedby` (the plain message or the content template wrapper);
  - a headless body has no built-in message, so it gets no description; the Headless prose tells consumers to give their own content an accessible name.
- **Trigger:** `aria-expanded="true"` and `aria-controls` while open; previous values back on close.
- **Keyboard:**
  - focus starts on the reject button, so Enter right after opening dismisses; `defaultFocus` moves it to accept, or to the popup itself with `none`;
  - Tab and Shift+Tab stay inside the popup;
  - Escape closes it unless `closeOnEscape` is false; a click outside still closes it;
  - focus returns to the trigger on close.
- **Icons:** the button icons are decorative (`aria-hidden="true"` from `med-icon`), so the buttons are still named by their labels.
- **Contrast and focus rings:** unchanged; the popup host's own focus with `none` uses `focus-visible:outline-none`, since it is a container, not a control.

## Decisions

### D-01: Trap focus inside the connected popup

**Choice:** Open the popup with `trapFocus: true` and `aria-modal="true"`, keeping outside click and Escape dismissal.
**Alternatives:** Leaving focus free, as today (Tab walks out of an open `alertdialog` while it stays visible); adding a backdrop (changes the popup into a dialog).
**Rationale:** An `alertdialog` expects a decision, and the reference keeps focus inside the popup and marks it modal; the shared `OverlayService` already supports a trap without a backdrop.

### D-02: Initial focus through `cdkFocusInitial`

**Choice:** Mark the resolved focus target with the `cdkFocusInitial` attribute, keeping the explicit `focus()` call, and give the host `tabindex="-1"` so `none` can focus the popup itself.
**Alternatives:** Letting the trap focus the first tabbable element (always the reject button, which breaks `defaultFocus: 'accept'`); leaving focus on the trigger for `none` (outside a trapped popup).
**Rationale:** The trap's deferred initial focus runs after the content's `ngAfterViewInit`; the confirm dialog showed that it overrides a direct `focus()` unless the target is marked.

### D-03: Trigger attributes set by the service

**Choice:** `confirm()` sets `aria-expanded` and `aria-controls` on the origin it already receives and restores the previous values when `closed$` completes.
**Alternatives:** A trigger directive consumers add (an extra step most will skip); removing the attributes on close (drops a consumer's own `aria-expanded="false"`).
**Rationale:** The service is the only place that knows both the trigger and the popup's lifetime, and restoring keeps the trigger exactly as the consumer left it.

### D-04: Host inputs default to `undefined`

**Choice:** The new `med-confirm-popup` inputs default to `undefined`, and `confirm()` applies the popup defaults last.
**Alternatives:** A boolean `closeOnEscape` input defaulting to `true`.
**Rationale:** An unset host input must not override the popup's own default, and the call must be able to override the host in both directions (OVL-012.S8).

### D-05: One popup per trigger

**Choice:** A `confirm()` call on a trigger that already has an open popup closes that popup (resolving `undefined`) before opening the new one.
**Alternatives:** Allowing several popups per trigger and restoring the trigger's attributes only when the last one closes (several stacked popups on one control, and `aria-controls` can name only one); returning the existing handle (ignores the new call's options).
**Rationale:** Clicks on the trigger are not outside clicks, so a second click reopens rather than dismisses; closing the old popup first keeps the trigger's `aria-expanded` and `aria-controls` tied to the one popup that is open (review r1 F-01).
