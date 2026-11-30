# Plan: enhance-drawer-parity

## Summary

Library work stays in `projects/medra/ui/src/lib/drawer/drawer.component.ts`. `dismissible` (boolean, default `true`) is passed to `OverlayService.openGlobalTemplate()` as both `closeOnBackdropClick` and `closeOnOutsideClick`; the service already supports both and only applies the one matching `hasBackdrop` (OVL-013). A `closeIconTemplate` `contentChild('closeIcon')` renders inside the existing close button in place of `<med-icon name="x-mark" />`; the button keeps `aria-label` from `closeLabel` (OVL-023). The `#headless` outlet gets `ngTemplateOutletContext` built once as `{ $implicit: close, close }`, where `close` sets `visible` to false, so the existing `afterRenderEffect` closes the overlay through `handle.close()` and the exit transition plays (OVL-023). `DrawerHeadlessContext` is exported from the drawer file. `maskClass` (string, default `''`) is passed as `backdropClass` when set, merged with the default backdrop classes, which move to the internal `overlay/overlay-defaults.ts` as `DEFAULT_BACKDROP_CLASS` (see D-04); without it the option is left out and the service default applies (OVL-024). `ariaLabel` (`string | null`, default `null`) binds `[attr.aria-label]` on the panel (OVL-025). All new inputs get TSDoc, and the class doc is trimmed of the stray "API" fragment. The docs page is rebuilt on the current pattern with nine sections and a new E2E spec (OVL-026). A `minor` changeset records the new API.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only the standalone `DrawerComponent` and standalone demos change; new state uses `input()` and `contentChild()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Panel styling is unchanged; `maskClass` is merged through `mergeClasses`; demos use surface tokens with `dark:` variants. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | `dismissible` and `maskClass` are passed to `OverlayService`; the default close icon stays `med-icon`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | Drawer is not a form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | OVL-013.S4 and OVL-023–OVL-025 map to the red task T001 before T003–T005; OVL-026.S1 maps to the red Playwright task T002 before T006. Edge placement, full-screen coverage and responsive width are checked in the browser by the E2E spec. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; the close button label and `aria-label` are asserted in OVL-023.S1 and OVL-025.S1. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content (filters, a cart, an account menu, a sign-in form) and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No new internal strings; `closeLabel` stays the close button's label. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/drawer-parity.md` is `minor`; every new input defaults to today's behavior. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | OVL-023.S1 leaves `closeLabel` unset to assert "Close"; OVL-025.S1 leaves `header` unset. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/drawer` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/drawer-docs.spec.ts`
- **Framework:** Jest + Angular TestBed with the existing fake-timer helpers (unit); Playwright (E2E against the built site)
- **Existing tests:** all keep passing unchanged; new cases go in a new `describe` block of `drawer.component.spec.ts` with its own host component. `e2e/site/drawer.spec.ts` (mobile navigation) is not touched.
- **Public surface checklist:** inputs `dismissible`, `maskClass`, `ariaLabel`; template `#closeIcon`; `#headless` context and `DrawerHeadlessContext`.
- **Beyond the tagged scenarios**, T001 also writes untagged tests for: a non-modal drawer with `dismissible` false staying open on an outside click; `dismissible` false still closing from the close button; the headless context's `$implicit` closing the drawer too; and the backdrop keeping only the default classes without `maskClass`.

| Scenario | Level | Test location |
|---|---|---|
| `OVL-013.S1` | unit | `projects/medra/ui/src/lib/drawer/drawer.component.spec.ts` |
| `OVL-013.S2` | unit | `projects/medra/ui/src/lib/drawer/drawer.component.spec.ts` |
| `OVL-013.S3` | unit | `projects/medra/ui/src/lib/drawer/drawer.component.spec.ts` |
| `OVL-013.S4` | unit | `projects/medra/ui/src/lib/drawer/drawer.component.spec.ts` |
| `OVL-023.S1` | unit | `projects/medra/ui/src/lib/drawer/drawer.component.spec.ts` |
| `OVL-023.S2` | unit | `projects/medra/ui/src/lib/drawer/drawer.component.spec.ts` |
| `OVL-024.S1` | unit | `projects/medra/ui/src/lib/drawer/drawer.component.spec.ts` |
| `OVL-025.S1` | unit | `projects/medra/ui/src/lib/drawer/drawer.component.spec.ts` |
| `OVL-026.S1` | e2e | `e2e/site/drawer-docs.spec.ts` |

OVL-013.S1–S3 are already covered by existing tests; T001 tags them with their scenario IDs without changing their assertions.

## Accessibility

- **Name:** the panel is a `dialog` named by its `header` (`aria-labelledby`) or by `ariaLabel`; the docs' Accessibility section shows a headerless drawer with `ariaLabel` and a trigger with `aria-expanded` and `aria-controls`.
- **Close button:** a custom `#closeIcon` is decorative; the button keeps its `closeLabel` name, Enter and Space activate it, and its focus ring is the button's.
- **Keyboard:** Tab and Shift+Tab stay inside a modal drawer (focus trap); Escape closes it unless `closeOnEscape` is false, also when `dismissible` is false, so a non-dismissible drawer is never a keyboard trap. Focus returns to the trigger on close.
- **Contrast:** panel and backdrop tokens are unchanged; `maskClass` is the consumer's choice and the docs example keeps the page behind it legible.

## Decisions

### D-01: One `dismissible` for backdrop and outside clicks

**Choice:** `dismissible` drives both `closeOnBackdropClick` (modal) and `closeOnOutsideClick` (non-modal).
**Alternatives:** Backdrop only, as PrimeNG (whose non-modal drawer never closes on an outside click); two separate inputs.
**Rationale:** A MedraUi non-modal drawer closes on an outside click today, so a drawer that must not be dismissed by accident needs the same switch in both modes; one input keeps the API small.

### D-02: Headless close through `visible`

**Choice:** The headless `close` sets `visible` to false and lets the existing effect close the overlay.
**Alternatives:** Calling the overlay handle's `close()` directly; exposing a public `close()` method.
**Rationale:** One closing path keeps the exit transition, the two-way binding and the `hidden` event consistent with the close button.

### D-03: Mask class merged with the defaults

**Choice:** `maskClass` is merged with the default backdrop classes through `mergeClasses`, so a consumer color replaces the default color but keeps the blur.
**Alternatives:** Replacing the defaults entirely (a consumer adding one class would lose the dimming).
**Rationale:** Matches how the consumer `class` input is merged everywhere else in the library.

### D-04: Default backdrop classes in an internal file

**Choice:** Move `DEFAULT_BACKDROP_CLASS` to `projects/medra/ui/src/lib/overlay/overlay-defaults.ts`, imported by `overlay.service.ts` and `drawer.component.ts` and not exported from `public-api.ts`.
**Alternatives:** Exporting it from `overlay.service.ts` (`public-api.ts` re-exports that file with `export *`, so it would become public API); duplicating the classes in the drawer.
**Rationale:** One source for the default backdrop classes without growing the public API.
