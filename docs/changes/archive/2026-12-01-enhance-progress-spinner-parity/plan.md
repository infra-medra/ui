# Plan: enhance-progress-spinner-parity

## Summary

`ProgressSpinnerComponent` gains `value = input<number | null>(null)`, `min = input(0)`, `max = input(100)`, `showValue = input(false)`, `unit = input('%')`, `animationDuration = input<string | null>(null)`, `fill = input<string | null>(null)` and `ariaLabelledBy = input<string | null>(null)`. A computed `determinate` is `value() !== null`. `clamped` clamps the value to `min`-`max`, and `fraction` is `(clamped - min) / (max - min)`, or 1 when `max` equals `min`.

The SVG keeps its two circles (track at `opacity-20`, then the arc), so the existing two-circle and stroke-width tests hold. Indeterminate: the arc keeps `stroke-dasharray="85 40"`, and the SVG keeps `animate-spin`, `role="status"` and no value attributes (FBK-012.S1, S2). Determinate: the SVG drops `animate-spin` and becomes `role="progressbar"` with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`, and the arc gets `stroke-dasharray="{fraction * C} {C}"` (C = 2π·20) with `transform="rotate(-90 25 25)"`, so it starts at the top, and `stroke-linecap="butt"`, so 0 paints nothing and the arc only closes at 100; the indeterminate ring keeps its round caps (FBK-012.S3, S4). `showValue` adds a centered `<text>` in a neutral `fill-surface-900 dark:fill-surface-0`, which meets WCAG AA on the page background whatever the severity, in determinate mode only; it is sized to the view box, so it is readable from `lg` up (FBK-012.S5).

The spin speed lives in a CSS variable: the SVG binds `[style.--med-progress-spinner-duration]` from `animationDuration` and carries `[animation-duration:var(--med-progress-spinner-duration,1s)]` plus `motion-reduce:[animation-duration:calc(var(--med-progress-spinner-duration,1s)*3)]` (FBK-012.S6, S8). Because the track's `opacity-20` would also dim a fill, `fill` draws a separate background circle first, at full opacity and with no stroke, only when it is set. `aria-label` is `null` when `ariaLabelledBy` is set (FBK-012.S7). The class TSDoc is rewritten.

On the site, `progress-spinner.page.ts` is rewritten with `EXAMPLES` and seven sections, with new demos and prose. Dynamic uses a signal and an interval started in `afterNextRender`, cleared on destroy and restartable; Accessibility names a spinner after visible text through `ariaLabelledBy` (FBK-019). A `minor` changeset records the API.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only a standalone component changes; new state uses `input()` and `computed()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Color keeps the severity token classes; `fill` is an explicit consumer override; the consumer `class` still goes through `mergeClasses`. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | n/a | No overlay or icon. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field; `value` 0 is determinate, distinct from `null`. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | FBK-012.S1–S8 map to the red task T001 before T003; FBK-019.S1 maps to the red Playwright task T002 before T004, which checks the spin, the still arc and the custom duration in a real browser; FBK-012.S6 and S8 (CSS durations) are also checked in Chromium by `e2e/site/progress-spinner-motion.spec.ts` (T006). |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; FBK-012.S1, S3 and S7 assert the roles and names. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | `unit` and `ariaLabel` have English defaults and are inputs. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/progress-spinner-parity.md` is `minor`; with `value` unset the output matches today's except the reduced-motion speed. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | FBK-012.S3 leaves `min` and `max` unset; FBK-012.S5 also checks the indeterminate case. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/progress-spinner` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/progress-spinner-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)
- **Existing tests:** `progress-spinner.component.spec.ts` keeps its assertions (role, label, `animate-spin`, size, severity, class merge, two circles with the stroke width); the `fill` background circle has no `stroke-width`, so it is drawn as a separate `circle` only when `fill` is set, keeping the count at two by default. FBK-012.S1 and S2 are repeated as tagged cases in the new `progress-spinner-parity.spec.ts`, with S3–S8.
- **Untagged cases** that T001 also writes: `value` 0 is determinate with an empty arc; `max` equal to `min` draws a full arc.
- **Review fixes (r1):** T005 writes `progress-spinner-render.spec.ts` (determinate arc uses `butt` caps, indeterminate keeps `round`; the centered value uses the neutral fill classes, not `currentColor`). T006 adds `e2e/site/progress-spinner-motion.spec.ts`, which emulates `reducedMotion: 'reduce'` and expects 3s and 1.5s turns for the Basic and Custom demos, and 1s and 0.5s without the preference.
- **Public surface checklist:** `value`, `min`, `max`, `showValue`, `unit`, `animationDuration`, `fill`, `ariaLabelledBy`.

| Scenario | Level | Test location |
|---|---|---|
| `FBK-012.S1` | unit | `projects/medra/ui/src/lib/progress-spinner/progress-spinner-parity.spec.ts` |
| `FBK-012.S2` | unit | `projects/medra/ui/src/lib/progress-spinner/progress-spinner-parity.spec.ts` |
| `FBK-012.S3` | unit | `projects/medra/ui/src/lib/progress-spinner/progress-spinner-parity.spec.ts` |
| `FBK-012.S4` | unit | `projects/medra/ui/src/lib/progress-spinner/progress-spinner-parity.spec.ts` |
| `FBK-012.S5` | unit | `projects/medra/ui/src/lib/progress-spinner/progress-spinner-parity.spec.ts` |
| `FBK-012.S6` | unit | `projects/medra/ui/src/lib/progress-spinner/progress-spinner-parity.spec.ts` |
| `FBK-012.S7` | unit | `projects/medra/ui/src/lib/progress-spinner/progress-spinner-parity.spec.ts` |
| `FBK-012.S8` | unit | `projects/medra/ui/src/lib/progress-spinner/progress-spinner-parity.spec.ts` |
| `FBK-012.S8` | e2e | `e2e/site/progress-spinner-motion.spec.ts` |
| `FBK-019.S1` | e2e | `e2e/site/progress-spinner-docs.spec.ts` |

## Accessibility

- **Roles:** indeterminate is `role="status"` (a loading notice, announced politely); determinate is `role="progressbar"` with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`.
- **Name:** `ariaLabel` (default "Loading") or `ariaLabelledBy`, never both; the Accessibility demo names a spinner after visible text.
- **Motion:** under `prefers-reduced-motion` the spin is three times slower rather than stopped, so the indicator still reads as active; a determinate spinner does not move.
- **Value text:** the centered number uses a neutral `surface-900` (`surface-0` in dark mode) rather than the severity color, whose 500 shades fall below 4.5:1 on white; it scales with the view box, so the Determinate prose and TSDoc say it needs `lg` or a larger size.
- **Announcements:** a `role="status"` element whose only content is its name is not reliably announced, so the prose does not promise an announcement; pair the spinner with visible text where the loading state must be noticed.

## Decisions

### D-01: Indeterminate stays `role="status"`

**Choice:** Use `role="progressbar"` only with a value; keep `role="status"` without one.
**Alternatives:** PrimeNG's `progressbar` for both modes (an indeterminate progressbar has no value to report, and FBK-012.S1 and the existing tests require `status`).
**Rationale:** A spinner without a value is a loading notice; a determinate one reports progress.

### D-02: Slow the spin under reduced motion

**Choice:** Triple the spin duration under `prefers-reduced-motion`.
**Alternatives:** Stop the animation (the spinner then looks frozen and stops signalling activity); ignore the preference.
**Rationale:** A slow, steady turn keeps the "still working" signal while removing most of the motion.
