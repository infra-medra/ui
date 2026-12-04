# Plan: enhance-image-compare-parity

## Summary

**Ring and touch.** The handle's ring classes become `focus-visible:outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-brand-500 dark:focus-visible:ring-brand-400`, without the offset. The host's `touch-none` becomes `touch-pan-y`: the browser keeps vertical scrolling, cancelling the pointer (which ends the drag through the existing `pointercancel` handler), while horizontal drags reach the component (CNT-021.S5).

**Pointer focus.** `onPointerDown` keeps `preventDefault()` (no text selection or native image drag) and, unless disabled, calls `handle.focus({ preventScroll: true })` on a `viewChild` of the handle, so a click leaves the keyboard ready on the slider (CNT-021.S6).

**Description.** A visually hidden `<span>` with a per-instance id (`med-image-compare-desc-<n>`), placed after the handle, reads "Before: {beforeAlt}. After: {afterAlt}.", leaving out a missing part; it renders, and the handle's `aria-describedby` points to it, only when at least one alt is set (CNT-021.S7).

**Templates.** `contentChild('before')` falls back to `contentChild('left')`, and `contentChild('after')` to `contentChild('right')`. When the before template exists it renders inside the clipped layer instead of the before `<img>`; the after template replaces the after `<img>` the same way. `beforeSrc` and `afterSrc` become optional `input<string | null>(null)`; with neither a source nor a template, that side renders nothing (CNT-021.S8).

**Handle inputs.** `ariaLabelledby` binds `aria-labelledby`; `tabindex` (`numberAttribute`, default 0) binds the handle's `tabIndex`, -1 while disabled, and the host binds `[attr.tabindex]` to `null` so a static `tabindex` attribute does not make the host focusable; `handleClass` is merged into the handle's classes (default size `size-8`); `valueText` (default `null`) binds `aria-valuetext` with `{value}` replaced (CNT-021.S9).

**Touch.** A `pointerdown` whose `pointerType` is `touch` neither prevents the default nor commits a position: it records the start point. The first `pointermove` past an 8px slop decides the gesture: more horizontal than vertical starts the drag (commit, then focus the handle); otherwise the touch is ignored until it ends, and the browser's `pointercancel` for the page scroll ends it. A touch that lifts within the slop is a tap: it commits where it lifted and focuses the handle. `pointercancel` gets its own handler that ends the drag or pending touch without committing. Mouse and pen keep the current behavior. The host's `(mousedown)` calls `preventDefault()` unless disabled, so the compatibility `mousedown` a browser fires after a tap does not move focus off the handle to the body (CNT-021.S11).

**Page keys.** `onKeydown` adds PageUp (`+10 * step`) and PageDown (`-10 * step`), clamped like the arrows (CNT-021.S10).

The TSDoc is rewritten. CNT-021.S1–S4 keep their behavior.

**Docs.** `image-compare.page.ts` is rewritten with `EXAMPLES` and six sections; new demos and prose replace the old one. The demos use original inline SVG scenes:

- Basic: a room before and after, with alts.
- Templates: `#before` and `#after` with a "Before" and an "After" label over each image.
- Responsive: a fixed width (`w-64`) on small screens and full width from the `md` breakpoint, so the compare is narrower on a 600px-wide viewport than on a wide one, as CNT-111.S1 checks.
- Controlled: `[(position)]` with buttons for 0, 50 and 100 and the current value.
- Disabled: `disabled`.
- Accessibility: `ariaLabelledby` pointing to a visible caption, `valueText` and keyboard prose.

A `minor` changeset records the API (CNT-111).

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | New members are `input()`s, `contentChild()`s, `viewChild()` and `computed()`s. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | `class` and `handleClass` go through `mergeClasses`; the ring has its `dark:` color. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | Icons stay `med-icon`; no overlay. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | Not a form field; `position` stays a model. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | CNT-021 maps to the red task T001 before T003; CNT-111.S1, which checks real dragging, focus rings and responsive width, maps to the red Playwright task T002 before T004. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; CNT-021.S5–S7, S9, S10 and CNT-111.S1 check them. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo scenes and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | The description's "Before" and "After" words come from new `beforeLabel` and `afterLabel` inputs with English defaults. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/image-compare-parity.md` is `minor`. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | CNT-021.S9's second compare leaves `tabindex`, `ariaLabelledby` and `valueText` unbound. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/image-compare`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/image-compare-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed, plain `Event`s cast to `PointerEvent` and a stubbed `getBoundingClientRect`, as the existing spec does; Playwright against the built site for mouse drags, focus rings and responsive width.
- **Existing tests:** `image-compare.component.spec.ts` keeps its assertions; if an outcome one of them asserts changes, that case is reported to the user before any edit. It has no scenario tags, so CNT-021.S1–S4 are repeated as tagged cases in the new spec file next to the new scenarios.
- **Task checks:** each task's verify command runs only the spec files that task writes or turns green, plus the existing spec.
- **Defaults:** CNT-021.S1 leaves `position` unbound; CNT-021.S9's second compare leaves the new inputs unbound.
- **Public surface checklist:** `before`/`after`/`left`/`right` templates, optional sources, `ariaLabelledby`, `tabindex`, `handleClass`, `valueText`, `beforeLabel`, `afterLabel`, PageUp/PageDown, pointer focus, touch scrolling, touch gesture detection.

| Scenario | Level | Test location |
|---|---|---|
| `CNT-021.S1` | unit | `projects/medra/ui/src/lib/image-compare/image-compare-parity.spec.ts` |
| `CNT-021.S2` | unit | `projects/medra/ui/src/lib/image-compare/image-compare-parity.spec.ts` |
| `CNT-021.S3` | unit | `projects/medra/ui/src/lib/image-compare/image-compare-parity.spec.ts` |
| `CNT-021.S4` | unit | `projects/medra/ui/src/lib/image-compare/image-compare-parity.spec.ts` |
| `CNT-021.S5` | unit | `projects/medra/ui/src/lib/image-compare/image-compare-parity.spec.ts` |
| `CNT-021.S6` | unit | `projects/medra/ui/src/lib/image-compare/image-compare-parity.spec.ts` |
| `CNT-021.S7` | unit | `projects/medra/ui/src/lib/image-compare/image-compare-parity.spec.ts` |
| `CNT-021.S8` | unit | `projects/medra/ui/src/lib/image-compare/image-compare-parity.spec.ts` |
| `CNT-021.S9` | unit | `projects/medra/ui/src/lib/image-compare/image-compare-parity.spec.ts` |
| `CNT-021.S10` | unit | `projects/medra/ui/src/lib/image-compare/image-compare-parity.spec.ts` |
| `CNT-021.S11` | unit | `projects/medra/ui/src/lib/image-compare/image-compare-touch.spec.ts` |
| `CNT-021.S11` | e2e | `e2e/site/image-compare-touch.spec.ts` |
| `CNT-111.S1` | e2e | `e2e/site/image-compare-docs.spec.ts` |

## Accessibility

- **Roles:** the handle is a `slider` named by `handleAriaLabel` or `ariaLabelledby`, with value 0–100, optional `aria-valuetext`, and a description naming both images; the images stay `aria-hidden`, since the description carries their alts.
- **Keyboard:** Tab reaches the handle; ArrowLeft/ArrowDown and ArrowRight/ArrowUp move by `step`, PageDown and PageUp by 10 steps, Home and End to 0 and 100; a click focuses the handle.
- **Focus visibility:** the handle shows the library's typed focus ring.
- **Touch:** vertical scrolling over the component scrolls the page and leaves the position and focus alone; horizontal drags and taps move the divider and focus the handle.
- **Contrast:** the handle stays a white circle with a shadow over the images, as today.

## Decisions

### D-01: `#before` and `#after`, with `#left` and `#right` as synonyms

**Choice:** Name the templates after the existing `beforeSrc` and `afterSrc`, and accept PrimeNG's names too.
**Alternatives:** Only PrimeNG's `#left` and `#right`; only `#before` and `#after`.
**Rationale:** The library already speaks of before and after; the synonyms let PrimeNG markup work unchanged, as the user asked.

### D-02: Describe the handle with the alts

**Choice:** Hidden text referenced by `aria-describedby`, built from the alts and the `beforeLabel` and `afterLabel` words.
**Alternatives:** Making the images visible to assistive technology.
**Rationale:** Two overlapping images read in sequence say nothing about the comparison; a description on the control the user operates names what is being compared.

### D-03: Decide a touch gesture by its first move

**Choice:** For touch pointers, wait for the first move past an 8px slop (or a lift within it) before moving the divider or focusing the handle. A tap focuses the handle on release, and the host prevents the default of `mousedown`, since the compatibility mouse events a browser fires after a tap would otherwise move focus to the body (review r2, F-01).
**Alternatives:** Commit on `pointerdown` for every pointer type and rely on `pointercancel`.
**Rationale:** With `touch-pan-y` the browser only cancels the pointer after the page starts scrolling, so committing on `pointerdown` makes every vertical swipe that starts on the image jump the divider and move focus (review r1, F-02).
