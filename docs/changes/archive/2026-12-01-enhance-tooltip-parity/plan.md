# Plan: enhance-tooltip-parity

## Summary

`TooltipDirective` gains `autoHide` (boolean, default `true`), `tooltipClass` (string, default `''`) and `tooltipOffsetX`/`tooltipOffsetY` (numbers, default `0`). The connected positions for the chosen side are built by a function that adds the two offsets to each position's `offsetX`/`offsetY`, fallback included, and are passed to `OverlayService.openConnected()` as before. `TooltipPanelComponent` gains a `panelClass` input merged with its base classes through `mergeClasses`, so a consumer width such as `w-60` replaces the default `max-w-xs` cap only where Tailwind classes conflict (OVL-017).

The `[attr.aria-describedby]` host binding is removed. On show the directive appends the panel id to the host's current `aria-describedby` (space separated), and on close removes only that id from the current value, removing the attribute when nothing is left (OVL-017).

With `autoHide` false and a pointer-opened tooltip, the directive listens for `mouseenter` and `mouseleave` on the overlay element: entering clears the pending hide, leaving schedules a hide after `hideDelay`. The listeners are removed when the overlay closes. Touch-opened tooltips keep their tap lifecycle (OVL-016).

An `effect()` watches the content, `tooltipClass` and `tooltipDisabled` while open: new content or class is set on the open panel's inputs, and disabled or empty content closes it (OVL-016, OVL-017). The class TSDoc is rewritten without the truncated sentences. The docs page is rebuilt on the current pattern with eight sections and a new E2E spec (OVL-031). A `minor` changeset records the new API.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only a standalone directive and component change; new state uses `input()` and `effect()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | `tooltipClass` is merged through `mergeClasses`; the panel keeps its token classes and `dark:` variant. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | The tooltip keeps opening through `OverlayService.openConnected()`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | OVL-016.S1–S5 and OVL-017.S1–S5 map to the red task T001 before T003–T005. OVL-031.S1 maps to the red Playwright task T002 before T006. Moving onto the tooltip, the offset and the class width are checked in a browser by the E2E spec. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; the description list is asserted in OVL-017.S3 and the E2E spec. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No new internal strings. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/tooltip-parity.md` is `minor`; the API change is additive. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | OVL-016.S3 and S4 leave `hideDelay` at its default, and S4 leaves `autoHide` unset. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/tooltip` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/tooltip-docs.spec.ts`
- **Framework:** Jest + Angular TestBed with fake timers (unit); Playwright (E2E against the built site)
- **Existing tests:**
  - **Kept unchanged:** `tooltip.directive.spec.ts`; its `aria-describedby` test (set only while open) still holds.
  - **New file:** the new cases go in `tooltip-parity.spec.ts`. OVL-016.S1, S2 and OVL-017.S1, S2 are repeated there as tagged cases.
- **Offsets:** jsdom has no layout, so OVL-017.S4 spies on `OverlayService.openConnected()` and asserts the positions it receives; the E2E checks the real placement.
- **Beyond the tagged scenarios**, T001 also writes untagged tests for:
  - no `aria-describedby` left behind when the host had none;
  - an open tooltip closing when its content becomes empty;
  - `autoHide` false not affecting a touch-opened tooltip;
  - `tooltipOffsetX` added to the fallback position too.
- **Public surface checklist:**
  - `medTooltip` inputs `autoHide`, `tooltipClass`, `tooltipOffsetX`, `tooltipOffsetY`;
  - `aria-describedby` keeping the host's own ids;
  - live content and closing on disable while open.

| Scenario | Level | Test location |
|---|---|---|
| `OVL-016.S1` | unit | `projects/medra/ui/src/lib/tooltip/tooltip-parity.spec.ts` |
| `OVL-016.S2` | unit | `projects/medra/ui/src/lib/tooltip/tooltip-parity.spec.ts` |
| `OVL-016.S3` | unit | `projects/medra/ui/src/lib/tooltip/tooltip-parity.spec.ts` |
| `OVL-016.S4` | unit | `projects/medra/ui/src/lib/tooltip/tooltip-parity.spec.ts` |
| `OVL-016.S5` | unit | `projects/medra/ui/src/lib/tooltip/tooltip-parity.spec.ts` |
| `OVL-017.S1` | unit | `projects/medra/ui/src/lib/tooltip/tooltip-parity.spec.ts` |
| `OVL-017.S2` | unit | `projects/medra/ui/src/lib/tooltip/tooltip-parity.spec.ts` |
| `OVL-017.S3` | unit | `projects/medra/ui/src/lib/tooltip/tooltip-parity.spec.ts` |
| `OVL-017.S4` | unit | `projects/medra/ui/src/lib/tooltip/tooltip-parity.spec.ts` |
| `OVL-017.S5` | unit | `projects/medra/ui/src/lib/tooltip/tooltip-parity.spec.ts` |
| `OVL-031.S1` | e2e | `e2e/site/tooltip-docs.spec.ts` |

## Accessibility

- **Role and description:** the panel keeps `role="tooltip"`; the host's `aria-describedby` lists its own ids followed by the tooltip id while open, so an existing hint is still read.
- **Keyboard:** focus shows the tooltip by default (`tooltipEvent: 'both'`), blur hides it, and Escape closes it unless `hideOnEscape` is false. Focus never moves into the tooltip.
- **Hover content (WCAG 1.4.13):** `autoHide: false` makes the tooltip hoverable, so the pointer can move onto it without it closing. The default stays `true` for parity, and the Auto Hide prose recommends `false` for longer text. Interactive content still belongs in a Popover, since a tooltip is not in the tab order.
- **Contrast:** unchanged; `tooltipClass` is the consumer's responsibility, and the Custom prose says so.

## Decisions

### D-01: Append to `aria-describedby` instead of binding it

**Choice:** Remove the host binding and edit the attribute directly: on show append the tooltip id to the current value, and on close remove only that id from the value the attribute has at that moment (removing the attribute when nothing is left).
**Alternatives:** A host binding that concatenates an `aria-describedby` input (requires consumers to move their attribute to an input); keeping the binding (overwrites and then removes the consumer's description); restoring the value saved on show (loses a description the host bound while the tooltip was open, review r1 F-01).
**Rationale:** A tooltip is often added to a control that already has a hint or error message; that description must survive both while the tooltip is open and after it closes.

### D-02: Hoverable tooltip through overlay element listeners

**Choice:** With `autoHide` false, the hide scheduled on the host's `mouseleave` is cancelled when the pointer enters the overlay element, and leaving the overlay element schedules it again.
**Alternatives:** Checking `relatedTarget` on `mouseleave` (fails across the 8-pixel gap between host and panel); adding a hover bridge element (extra markup in the panel).
**Rationale:** `hideDelay` already gives the pointer time to cross the gap, so cancelling the pending hide is enough and needs no new markup.

### D-03: Offsets added to every position

**Choice:** `tooltipOffsetX`/`tooltipOffsetY` are added to the `offsetX`/`offsetY` of both the primary and the fallback position for the chosen side.
**Alternatives:** Applying them only to the primary position (the panel jumps back when it flips).
**Rationale:** The reference shifts the panel by a fixed amount wherever it lands; adding to both keeps that true after a flip.

### D-04: Panel class merged, not appended

**Choice:** `tooltipClass` goes through `mergeClasses` with the panel's base classes.
**Alternatives:** Appending the string to the class list.
**Rationale:** A consumer `max-w-sm` or `bg-*` must replace the base value, not compete with it in source order.
