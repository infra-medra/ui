# Plan: enhance-divider-parity

## Summary

**Structure.** The template becomes three spans: a leading segment, a content wrapper with `<ng-content />`, and a trailing segment. The segments are `aria-hidden="true"`. The host is `flex w-full items-center` when horizontal and `inline-flex h-full flex-col items-center` when vertical. The content wrapper has `empty:hidden`, and its spacing is its own padding (`px-3` or `py-3`) rather than a host `gap`; without content the trailing segment is hidden too and the leading one spans the divider (CNT-009.S1). Angular drops whitespace-only text between a component's tags by default, so an empty divider leaves the wrapper `:empty`.

**Segments.** Each segment is `flex-1` unless `align` pins it: with `start` the leading segment is `flex-none` with `w-4` (horizontal) or `h-4` (vertical), and with `end` the trailing one is (CNT-009.S3). `align` becomes `input<DividerAlign, DividerAlign | undefined>('center', { transform })`, mapping `undefined` to `center` (CNT-009.S4). `type` `solid` gives each segment `h-px` (or `w-px`) and a background; `dashed` and `dotted` give `h-0 border-t` (or `w-0 border-l`) with `border-dashed` or `border-dotted`, whether or not there is content (CNT-009.S2, S5).

**Color.** Segment backgrounds or borders read `var(--med-divider-color,var(--color-surface-200))`, with `dark:` reading `var(--med-divider-color,var(--color-surface-700))`. The host never sets the property, so a consumer setting only `--med-divider-color` (class or `style`) wins in both modes (CNT-009.S6).

**Content.** The wrapper's default classes are its padding, `text-sm text-surface-500 dark:text-surface-400` and `empty:hidden`; `contentClass` is merged into them with `mergeClasses` (CNT-009.S7). A consumer `class` keeps being merged onto the host.

The TSDoc is rewritten: structure, `type`, `align`, `--med-divider-color`, `contentClass` and the accessibility note. It drops the "no inline label" text.

**Docs.** `divider.page.ts` is rewritten with `EXAMPLES` and six sections; new demos and prose replace `divider-basic` and `divider-type`:

- Basic: horizontal dividers between paragraphs of a short article.
- Vertical: vertical dividers between items in a row of account details.
- Type: solid, dashed and dotted dividers.
- Content: labels "Overview" (`start`, solid), "Details" (`center`, dotted) and "Contact" (`end`, dashed) between paragraphs.
- Custom: a divider recolored with `--med-divider-color` and a styled label through `contentClass`.
- Accessibility: a labelled divider between two sign-in options and a vertical divider, with prose on the separator role and its presentational content.

A `minor` changeset records the API (CNT-107).

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | New members are `input()`s and `computed()`s. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Segment colors fall back to surface tokens with `dark:` values; host and content classes go through `mergeClasses`. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | n/a | No overlay or icon. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | CNT-009 maps to the red task T001 before T003; CNT-107.S1, which checks rendered lengths, dash styles and colors, maps to the red Playwright task T002 before T004. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | The divider is not interactive; see "Accessibility". CNT-009.S1–S2 and CNT-107.S1 check the role and orientation. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No built-in string. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/divider-parity.md` is `minor`. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | CNT-009.S1 binds no input; CNT-009.S4 leaves `align` unset. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/divider`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/divider-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed, asserting the host attributes and the classes of the segments and the content wrapper; Playwright against the built site for rendered segment sizes, computed border styles and colors.
- **Existing tests:** `divider.component.spec.ts` keeps all its cases. Its assertions on the host's `h-px`, `w-px`, `bg-surface-200`, `border-*` and `justify-*` classes move to the equivalent classes on the segments, since the host is no longer the line; no case is removed. It has no scenario tags, so CNT-009.S1–S3 are repeated as tagged cases in the new `divider-parity.spec.ts`, next to S4–S7.
- **Task checks:** each task's verify command runs only the spec files that task writes or turns green, plus the existing divider spec.
- **E2E locators:** a locator is never held across a state change that would stop it matching.
- **Defaults:** CNT-009.S1 binds no input and CNT-009.S4 leaves `align` unset.
- **Review cases** (verify r1):
  - T005 writes, in the new `e2e/site/divider-review.spec.ts`, untagged cases: the Type demo's dashed and dotted dividers, which have no content, show only their leading segment, spanning the whole divider, with the trailing segment hidden, so the dash pattern has no seam; each Content demo segment is at least 8px long; the Accessibility demo's horizontal divider is wider than it is tall and its vertical divider taller than it is wide.
  - T006 hides the trailing segment when the content wrapper is empty (`[[data-content]:empty+&]:hidden`) and lets the leading segment grow in that case (`[&:has(+[data-content]:empty)]:flex-1`), updates the TSDoc, adds a migration sentence to `.changeset/divider-parity.md` pointing host `bg-*`, `border-*` and size overrides to `--med-divider-color`, and changes the override class of the existing case `merges a consumer class override` in `divider.component.spec.ts` to `my-4`.
  - T007 (verify r2) updates CNT-009 and CNT-009.S1 to say that without content the trailing segment is hidden and the leading one spans the divider; with the user's authorization adds to the locked `divider-parity.spec.ts` S1 case an assertion that the trailing segment carries the class hiding it next to an empty wrapper and the leading one the class letting it grow; and says "thickness classes" instead of "size classes" in `.changeset/divider-parity.md`.
- **Public surface checklist:** `contentClass`, `--med-divider-color`, `align` default `center`, segment rendering with content.

| Scenario | Level | Test location |
|---|---|---|
| `CNT-009.S1` | unit | `projects/medra/ui/src/lib/divider/divider-parity.spec.ts` |
| `CNT-009.S2` | unit | `projects/medra/ui/src/lib/divider/divider-parity.spec.ts` |
| `CNT-009.S3` | unit | `projects/medra/ui/src/lib/divider/divider-parity.spec.ts` |
| `CNT-009.S4` | unit | `projects/medra/ui/src/lib/divider/divider-parity.spec.ts` |
| `CNT-009.S5` | unit | `projects/medra/ui/src/lib/divider/divider-parity.spec.ts` |
| `CNT-009.S6` | unit | `projects/medra/ui/src/lib/divider/divider-parity.spec.ts` |
| `CNT-009.S7` | unit | `projects/medra/ui/src/lib/divider/divider-parity.spec.ts` |
| `CNT-107.S1` | e2e | `e2e/site/divider-docs.spec.ts` |

## Accessibility

- **Roles:** the host keeps `role="separator"` and `aria-orientation`; the segments are `aria-hidden="true"`. A separator's children are presentational, so the content is decorative; the TSDoc and the Accessibility prose say information a user needs belongs outside the divider.
- **Keyboard:** none; the divider is not focusable.
- **Focus visibility:** not applicable.
- **Contrast:** the default label color is `surface-500` on light and `surface-400` on dark backgrounds, at least 4.5:1; the default line colors are unchanged.

## Decisions

### D-01: Real segment elements instead of pseudo-elements

**Choice:** Two `aria-hidden` spans as segments.
**Alternatives:** `::before` and `::after` on the host.
**Rationale:** Spans take `type`, `align` and color classes from `computed()`s like every other element and can be asserted in unit tests; pseudo-element variants would multiply the host's class list.

### D-02: Keep `orientation` and `start`/`center`/`end`

**Choice:** No `layout` alias and no `left`/`right`/`top`/`bottom` values.
**Alternatives:** PrimeNG's names.
**Rationale:** The current names cover both orientations and match the rest of the library.
