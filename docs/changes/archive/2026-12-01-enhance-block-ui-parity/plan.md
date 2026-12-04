# Plan: enhance-block-ui-parity

## Summary

`BlockUiComponent` gains `fullScreen = input(false, { transform: booleanAttribute })` and `maskClass = input('')`. The mask's classes become a computed `maskClasses` that merges the default classes with `maskClass` through `mergeClasses`, so a consumer `z-*` or `bg-*` replaces the default (OVL-022.S6). The wrapper `<div>` binds `[attr.aria-busy]` to `'true'` while blocked (OVL-022.S4).

**Target.** The existing `afterRenderEffect` that re-parents the mask also records the target's `inert` state and `aria-busy` attribute when it attaches, sets `inert = true` and `aria-busy="true"`, and restores both values in `detachFromTarget()`, next to the `position` restore it already does on unblock and destroy (OVL-022.S3).

**Full screen.** With `fullScreen`, the component renders its projected content without a wrapper mask or `inert`, and an `effect` opens or closes a page-wide overlay as `blocked()` changes. It uses `OverlayService.openGlobalTemplate()` with a `#fullScreenMask` template and these options:

- `position: 'center'` and `hasBackdrop: true`, so the backdrop is the mask: the default backdrop color with `maskClass` merged in through `backdropClass`.
- `closeOnEscape: false`, `closeOnBackdropClick: false` and `closeOnOutsideClick: false`, so only `blocked` can end the block.
- `trapFocus: true`, `restoreFocus: true` and the block scroll strategy that `hasBackdrop` already selects.

The template is a `tabindex="-1"` `cdkFocusInitial` panel with `role="status"`, `aria-live="polite"` and `aria-label` from `blockedLabel`, holding the spinner or the projected template. Opening sets `aria-busy="true"` on `document.body`; closing, on unblock or destroy, removes it and calls the handle's `close()`, which restores focus (OVL-022.S5).

The class TSDoc is rewritten and explains the three modes, `aria-busy`, `maskClass`, and why there is no `autoZIndex`/`baseZIndex`.

On the site, `block-ui.page.ts` is rewritten with `EXAMPLES` and five sections, and the new demos and prose replace the two old ones:

- Basic toggles a panel.
- Target blocks an external card.
- Full Screen blocks the page for two seconds.
- Template shows custom mask content.
- Accessibility shows the busy region and the label.

A `minor` changeset records the API and the `target` behavior change (OVL-036).

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | New inputs use `input()`; the overlay is driven by an `effect` on `blocked()`; demos use signals. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Mask and backdrop keep their token colors with `dark:` pairs and merge `maskClass` through `mergeClasses`. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | Full-screen mode opens through `OverlayService.openGlobalTemplate()` with its focus trap and scroll blocking; no private overlay. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | OVL-022.S1–S6 map to the red task T001 before T003; OVL-036.S1 maps to the red Playwright task T002 before T004, which checks focus, the full-page mask and the inert target in a real browser. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; OVL-022.S3–S5 assert `inert`, `aria-busy` and focus handling. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | `blockedLabel` keeps its English default and labels both mask kinds. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/block-ui-parity.md` is `minor`; making a blocked target inert completes the existing blocking contract. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | OVL-022.S5 checks the mask, label, focus, `aria-busy`, Escape, the backdrop click and the restore. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/block-ui`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/block-ui-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed for unit tests; Playwright against the built site for E2E.
- **Existing tests:** `block-ui.component.spec.ts` keeps its assertions. OVL-022.S1 and S2, untagged there today, are repeated as tagged cases in the new `block-ui-parity.spec.ts`, next to S3–S6.
- **Focus in unit tests:** the S5 focus assertions use a stubbed `InteractivityChecker`, as earlier overlay tests do.
- **Untagged cases** that T001 also writes:
  - an already-inert target stays inert after unblock;
  - destroying a blocked full-screen block-ui removes the overlay and `aria-busy`;
  - `maskClass` reaches the full-screen backdrop.
- **Public surface checklist:** `fullScreen`, `maskClass`, `aria-busy`, and the inert target.

| Scenario | Level | Test location |
|---|---|---|
| `OVL-022.S1` | unit | `projects/medra/ui/src/lib/block-ui/block-ui-parity.spec.ts` |
| `OVL-022.S2` | unit | `projects/medra/ui/src/lib/block-ui/block-ui-parity.spec.ts` |
| `OVL-022.S3` | unit | `projects/medra/ui/src/lib/block-ui/block-ui-parity.spec.ts` |
| `OVL-022.S4` | unit | `projects/medra/ui/src/lib/block-ui/block-ui-parity.spec.ts` |
| `OVL-022.S5` | unit | `projects/medra/ui/src/lib/block-ui/block-ui-parity.spec.ts` |
| `OVL-022.S6` | unit | `projects/medra/ui/src/lib/block-ui/block-ui-parity.spec.ts` |
| `OVL-036.S1` | e2e | `e2e/site/block-ui-docs.spec.ts` |

## Accessibility

- **Roles:** the mask is `role="status"` with `aria-live="polite"`, labelled by `blockedLabel`, in all three modes.
- **Busy state:** `aria-busy="true"` goes on the blocked region (the wrapper, the target or the `body`) and is removed on unblock and on destroy.
- **Keyboard:**
  - Blocked wrapped content and a blocked target are `inert`, so they cannot be focused or clicked.
  - In full-screen mode focus moves into the mask panel and is trapped there. Escape does not unblock, because only the app knows when the work is done. Focus returns to where it was afterwards.
- **Contrast:** the mask keeps its 70% surface overlay; a `maskClass` color is the consumer's choice.

## Decisions

### D-01: Full screen through OverlayService

**Choice:** Implement full-screen blocking as an `OverlayService` global template overlay, using its backdrop, focus trap and scroll block.
**Alternatives:** A `position: fixed` mask in the component with `inert` on the body's other children (a private overlay that duplicates stacking, scroll locking and focus handling).
**Rationale:** Article III asks overlays to reuse the shared service. The CDK container also stacks the mask above earlier overlays without a z-index counter.

### D-02: No `autoZIndex`/`baseZIndex`

**Choice:** Offer `maskClass` instead of PrimeNG's z-index options.
**Alternatives:** Port `autoZIndex`/`baseZIndex` (a global counter MedraUi's other overlays do not use).
**Rationale:** The element mask only stacks within its own element, and `maskClass` can raise its z-index; the full-screen overlay follows the CDK container's order, like Dialog, Drawer, Popover and Toast.
