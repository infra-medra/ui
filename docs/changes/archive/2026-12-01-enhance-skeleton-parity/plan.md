# Plan: enhance-skeleton-parity

## Summary

The `wave` variant in `skeletonVariants` gains `motion-reduce:after:hidden`, which hides the shimmer pseudo-element under `prefers-reduced-motion`; the base `bg-surface-200 dark:bg-surface-700` stays, so the box still shows (FBK-015.S3). `animation="none"` is unchanged. The class TSDoc mentions the reduced-motion behavior and the `aria-busy` container pattern.

On the site, `skeleton.page.ts` is rewritten with `EXAMPLES` and eight sections, with new demos and prose. Color passes a background class through `class`; DataTable lays out placeholder cells in a plain table; Accessibility wraps its skeletons in a container with `aria-busy="true"` and an `sr-only` "Loading" text (FBK-020). A `minor` changeset records the behavior change.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | No new state; demos are standalone. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | The change is one CVA class; the Color demo uses token classes with `dark:` pairs through `mergeClasses`. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | n/a | No overlay or icon. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | FBK-015.S1–S3 map to the red task T001 before T003; FBK-015.S3 (CSS) and FBK-020.S1 map to the red Playwright task T002 before T004, which emulates reduced motion in Chromium. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; the E2E spec checks `aria-hidden`, `aria-busy` and the hidden text. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | n/a | No internal strings. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/skeleton-parity.md` is `minor`. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | FBK-015.S3 leaves `animation` unset and checks both the hidden shimmer and the kept color. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/skeleton` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/skeleton-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)
- **Existing tests:** `skeleton.component.spec.ts` keeps its assertions. FBK-015.S1 and S2, untagged there, are repeated as tagged cases in the new `skeleton-parity.spec.ts` with S3 (class level); S3 is also checked in Chromium by the E2E spec with `emulateMedia({ reducedMotion: 'reduce' })`.
- **Untagged cases** that T001 also writes: `animation="none"` carries no reduced-motion class either.
- **Review fixes (r1):** T005 adds `e2e/site/skeleton-layouts.spec.ts`, also tagged FBK-020.S1, which checks the clauses the first E2E only counted: no shimmer under reduced motion, a Grid laid out with `display: grid` over three distinct columns, and a bordered Card frame. It is a regression check, so it passes on the current code.
- **Public surface checklist:** none new; the `wave` reduced-motion behavior.

| Scenario | Level | Test location |
|---|---|---|
| `FBK-015.S1` | unit | `projects/medra/ui/src/lib/skeleton/skeleton-parity.spec.ts` |
| `FBK-015.S2` | unit | `projects/medra/ui/src/lib/skeleton/skeleton-parity.spec.ts` |
| `FBK-015.S3` | unit | `projects/medra/ui/src/lib/skeleton/skeleton-parity.spec.ts` |
| `FBK-015.S3` | e2e | `e2e/site/skeleton-docs.spec.ts` |
| `FBK-020.S1` | e2e | `e2e/site/skeleton-docs.spec.ts` |
| `FBK-020.S1` | e2e | `e2e/site/skeleton-layouts.spec.ts` |

## Accessibility

- **Hidden placeholders:** every skeleton stays `aria-hidden="true"`.
- **Loading state:** the Accessibility demo and prose show the container pattern: `aria-busy="true"` while loading and an `sr-only` "Loading" text, removed when the content arrives.
- **Motion:** under `prefers-reduced-motion` the shimmer is hidden; the static placeholder still signals loading.

## Decisions

### D-01: Hide the shimmer under reduced motion

**Choice:** Hide the `after:` shimmer with `motion-reduce:after:hidden`.
**Alternatives:** Slow it down as ProgressSpinner does (a sweeping band across many placeholders is large-area motion, which reduced motion is meant to remove); leave it running.
**Rationale:** Unlike a spinner, a skeleton signals loading by its shape alone, so the motion carries no information that is lost.
