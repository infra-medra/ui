# Plan: enhance-timeline-parity

## Summary

Library work stays in `projects/medra/ui/src/lib/timeline/timeline.component.ts`. The list element becomes `<ol>` with `[attr.aria-label]` and `[attr.aria-labelledby]` bound to the new `ariaLabel` and `ariaLabelledBy` inputs (`null` default, so no attribute renders) (DAT-083). Each event's three columns gain stable hooks — `data-timeline-opposite`, `data-timeline-separator`, `data-timeline-content` — so tests and consumers can find them. A `showOpposite` computed is true when an `#opposite` template is projected or `align` is `alternate`; the opposite column renders on that condition and holds the template only when it exists (DAT-084, DAT-019). A single `isReversed(index)` helper resolves the effective alignment per layout (`right`, or odd rows of `alternate`, in vertical; `bottom`, or odd rows of `alternate`, in horizontal; `top`/`bottom` act as `left` in vertical, `left`/`right` as `top` in horizontal) and drives `flex-row-reverse`/`flex-col-reverse`; in the vertical layout the same answer picks `text-left`/`text-right` for the content and opposite columns (DAT-084). One `contextFor(item, index, count)` builds `{ $implicit, index, first, last }`, typed `TimelineTemplateContext<T>` and exported, and all three outlets use it (DAT-085). The TSDoc is rewritten. The docs page is rebuilt to the `EXAMPLES` pattern with six sections and an E2E spec (DAT-086). A `minor` changeset records the new public API.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only the standalone `TimelineComponent` and standalone demos change; new state uses `input()` and `computed()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Marker and connector keep their surface/brand tokens with `dark:` variants; the new classes are layout and text alignment only; `class` stays merged through `mergeClasses`. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | No overlay; demo icons use `med-icon`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | Timeline is not a form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | DAT-019 and DAT-083–DAT-085 map to the red task T001 before T003–T005; DAT-086.S1 maps to the red Playwright task T002 before T006. The alignment scenarios assert DOM order and classes in Jest; the real layouts of the Alignment and Horizontal demos are checked in the browser by the E2E spec (marker column x positions). |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; the list semantics and naming are asserted in DAT-083.S1–S2 and in DAT-086.S1. The component has no interactive element. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Datasets (a shipment, a release process, a product history, an onboarding checklist), demos and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | The component renders no internal string; the accessible name comes from `ariaLabel`/`ariaLabelledBy`. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/timeline-parity.md` is `minor`; the new inputs default to no attribute, the context only gains fields, and the `<ol>` and alternate-column changes alter markup, not the TypeScript API. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | DAT-083.S1 leaves both ARIA inputs unset, DAT-084.S4 leaves `align` unset, and each other test sets exactly its Given inputs. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/timeline` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/timeline-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)
- **Existing tests:** "renders horizontal flex-row list when layout is horizontal" queries `ul`; T001 updates that selector to `ol` before the red checkpoint, with its assertion unchanged. The other existing tests keep passing unchanged. DAT-019.S1 gets a new tagged test.
- **Public surface checklist:** inputs `value`, `layout`, `align`, `class`, `ariaLabel`, `ariaLabelledBy`; templates `#content`, `#marker`, `#opposite`, each with `$implicit`, `index`, `first`, `last`; the empty-value state; no outputs.
- **Beyond the tagged scenarios**, T001 also writes untagged tests for: `top` and `bottom` in the vertical layout behaving as `left` (no reversal, content text-left); `left` and `right` in the horizontal layout behaving as `top` and `bottom` reversing every event; horizontal content and opposite columns carrying no `text-right`; `alternate` with an `#opposite` template rendering it on every event; `left` with an `#opposite` template giving the opposite column `text-right` and the content `text-left`; `alternate` text alignment per row (even: opposite right, content left; odd: the reverse); `ariaLabel` set then cleared to `undefined` removing the attribute; the `class` input merged on the host; the marker template's context on a single-event timeline (`first` and `last` both `true`); and no connector after the last event with `alternate`.

| Scenario | Level | Test location |
|---|---|---|
| `DAT-019.S1` | unit | `projects/medra/ui/src/lib/timeline/timeline.component.spec.ts` |
| `DAT-083.S1` | unit | `projects/medra/ui/src/lib/timeline/timeline.component.spec.ts` |
| `DAT-083.S2` | unit | `projects/medra/ui/src/lib/timeline/timeline.component.spec.ts` |
| `DAT-084.S1` | unit | `projects/medra/ui/src/lib/timeline/timeline.component.spec.ts` |
| `DAT-084.S2` | unit | `projects/medra/ui/src/lib/timeline/timeline.component.spec.ts` |
| `DAT-084.S3` | unit | `projects/medra/ui/src/lib/timeline/timeline.component.spec.ts` |
| `DAT-084.S4` | unit | `projects/medra/ui/src/lib/timeline/timeline.component.spec.ts` |
| `DAT-085.S1` | unit | `projects/medra/ui/src/lib/timeline/timeline.component.spec.ts` |
| `DAT-086.S1` | e2e | `e2e/site/timeline-docs.spec.ts` |

## Accessibility

- **List:** an `<ol>` without an extra role, so screen readers announce an ordered list with its item count; each event is an `<li>`. `ariaLabel` or `ariaLabelledBy` names the list; the docs recommend naming it when a page has more than one timeline.
- **Markers and connectors:** decorative spans with no text; a custom `#marker` that conveys state (an icon for "done") must carry that state in the content too, which the Custom demo does.
- **Keyboard, focus and contrast:** the component has no focusable or interactive element; focusable content inside templates keeps its own semantics. Colors are unchanged.

## Decisions

### D-01: Opposite column for alternate only

**Choice:** Render the empty opposite column when `align` is `alternate` (or a template is projected), not for every alignment.
**Alternatives:** Always render it, as PrimeNG does (every left-aligned timeline without opposite content would lose half its width to an empty column); keep today's rule (alternate cannot center its marker).
**Rationale:** `alternate` needs the two halves to center the line; `left` and `right` without opposite content keep the compact layout consumers use today.

### D-02: Text alignment follows the marker in the vertical layout only

**Choice:** Pick `text-left`/`text-right` from the same reversal answer that orders the columns, in the vertical layout; the horizontal layout keeps the default start alignment.
**Alternatives:** Leave text alignment to consumers (right-aligned events read away from the line); align horizontal columns too (horizontal columns stack above and below the line, so left and right have no meaning there).
**Rationale:** Text reads toward the line on either side, as in the alternate and right layouts consumers expect.

### D-03: Explicit ARIA inputs

**Choice:** `ariaLabel` and `ariaLabelledBy` inputs on the component, bound to the `<ol>`.
**Alternatives:** Passing arbitrary host attributes through to the list (no Angular idiom for it without a directive).
**Rationale:** Same naming pattern as OrderList and PickList.
