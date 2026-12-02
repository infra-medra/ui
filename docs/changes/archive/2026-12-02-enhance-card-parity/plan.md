# Plan: enhance-card-parity

## Summary

**Regions.** `card.component.ts` wraps the `medCardHeader` projection in a header `div`, rendered with `@if (hasHeader())` from a new `contentChild(CardHeaderDirective)`; it has no padding of its own, so a banner stays full-bleed. The footer `div` moves under `@if (hasFooter())`, so a card without footer content renders no footer element (CNT-001.S3). The body `div` keeps `p-4`.

**Region classes.** New `headerClass`, `bodyClass` and `footerClass` inputs (`string`, default `''`). Three computeds merge each into its region's default classes through `mergeClasses`: header `''`, body `p-4`, footer `border-t border-surface-200 px-4 py-3 dark:border-surface-700`. So `pt-12` overrides only the body's top padding and `py-4` the footer's vertical padding (CNT-001.S5).

**Title level.** New exported `CardTitleLevel = 2 | 3 | 4 | 5 | 6` and `titleLevel = input<CardTitleLevel>(3)`. The `title` heading becomes an `@switch` over the level, each case an `h2`–`h6` with the same classes (CNT-001.S1, S6). A level outside the type is not accepted by the compiler; no runtime clamp is added.

The TSDoc is rewritten: regions and when they render, region classes, the title level, and how to name a card as a region with attributes on `med-card`. Each new input gets its own TSDoc.

**Docs.** `card.page.ts` is rewritten with `EXAMPLES` and five sections; new demos and prose replace the old ones:

- Basic: `title`, `subtitle`, a short paragraph and a footer note.
- Footer: a plan card with a price and an "Upgrade" `medButton` in the footer; a status line (`data-testid="card-status"`, `aria-live="polite"`) reports the upgrade.
- Form: a sign-in form in the body with labelled email and password `medInputText` fields, and "Sign in" and "Create account" buttons in the footer; signing in reports the entered email in a status line.
- Advanced: a gradient banner in `medCardHeader` with `headerClass="relative"` and a `med-avatar` positioned over its bottom edge, a rich `medCardTitle`, two `med-tag`s as `medCardSubtitle`, `bodyClass="pt-12"` to clear the avatar, a rating and a location with icons, and two footer buttons. The icons it needs are registered in `app.config.ts`.
- Accessibility: a card with `role="region"` and `aria-labelledby` pointing at a rich `h3` title with an `id`, and a card with `titleLevel` `4` nested under it, with prose on roles, names and heading levels.

A `minor` changeset records the API (CNT-103).

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | New members are `input()`, `contentChild()` and `computed()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Region classes go through `mergeClasses`; demo classes use tokens with `dark:` pairs. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | No overlay; demo icons use `med-icon`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field is added; the Form demo uses the existing `medInputText`. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | CNT-001 maps to the red task T001 before T003; CNT-103.S1, which checks the avatar overlap and the body padding in a browser, maps to the red Playwright task T002 before T004. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; CNT-001.S6 and CNT-103.S1 check the heading level and the named region. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No built-in string. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/card-parity.md` is `minor`; the new header wrapper and the hidden empty footer are recorded in it. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | CNT-001.S1 renders with `titleLevel` unset; CNT-001.S3 uses a host without header or footer content. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/card`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/card-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed for unit tests; Playwright against the built site for E2E.
- **Existing tests:** `card.component.spec.ts` keeps its assertions; it has no scenario tags, so CNT-001.S1–S4 are repeated as tagged cases in the new `card-layout.spec.ts`, next to S5–S6.
- **Task checks:** each task's verify command runs only the spec files that task writes or turns green, so a later requirement's locked red test does not block an earlier task.
- **Layout:** jsdom does not lay out, so the unit tests check the region structure and classes; the E2E checks in a browser that the Advanced avatar overlaps the header's bottom edge and that the body's top padding is 48px.
- **Defaults:** tests that rely on a default use a host or fixture that does not bind that input, then bind it.
- **Review cases** (verify r1):
  - T005 writes, in the new `projects/medra/ui/src/lib/card/card-review.spec.ts`, untagged cases: a card holding a nested card that has header and footer content renders no header or footer region of its own, and slot content inside an `@if` block is still detected.
  - T006 limits the four slot queries to the card's own children (`descendants: false`); gives the Advanced demo's avatar dark initials and its tags `-700` backgrounds, for at least 4.5:1 text contrast in light and dark; states in the changeset that `medCardHeader` and `medCardFooter` content is not shown without its directive imported; updates the `card.directives.ts` comment; and records the library-wide palette contrast as a backlog item under `roadmap/`.
  - T007 (verify r2) adds `rounded-md` and matching `hover:` and `dark:hover:` `-700` backgrounds to the Advanced demo's tags, and adds to the `roadmap/` contrast item that Tag's `class` also lands on the host element and that its hover colors ignore a background override.
  - T008 (verify r3) adds matching `active:` and `dark:active:` `-700` backgrounds to the Advanced demo's tags, and widens the `roadmap/` item from hover colors to hover and active colors.
- **Public surface checklist:** `headerClass`, `bodyClass`, `footerClass`, `titleLevel`, `CardTitleLevel`, the conditional header and footer regions.

| Scenario | Level | Test location |
|---|---|---|
| `CNT-001.S1` | unit | `projects/medra/ui/src/lib/card/card-layout.spec.ts` |
| `CNT-001.S2` | unit | `projects/medra/ui/src/lib/card/card-layout.spec.ts` |
| `CNT-001.S3` | unit | `projects/medra/ui/src/lib/card/card-layout.spec.ts` |
| `CNT-001.S4` | unit | `projects/medra/ui/src/lib/card/card-layout.spec.ts` |
| `CNT-001.S5` | unit | `projects/medra/ui/src/lib/card/card-layout.spec.ts` |
| `CNT-001.S6` | unit | `projects/medra/ui/src/lib/card/card-layout.spec.ts` |
| `CNT-103.S1` | e2e | `e2e/site/card-docs.spec.ts` |

## Accessibility

- **Roles:** the card enforces no role, as in PrimeNG; attributes on `med-card` such as `role="region"` and `aria-labelledby` reach the host element, and the Accessibility demo shows that. The `title` heading's level follows `titleLevel`.
- **Keyboard:** the card adds no key handling; projected controls keep their own Tab order and keys.
- **Focus visibility:** demo buttons and fields use `medButton` and `medInputText`, which have their own focus rings.
- **Contrast:** the card's colors are unchanged; the Advanced demo's text sits on the card surface, not on the gradient banner, and the avatar and tags use their components' colors.

## Decisions

### D-01: Keep attribute projection, no templates

**Choice:** Fill the regions only through `medCardHeader`, `medCardTitle`, `medCardSubtitle`, `medCardFooter` and default content.
**Alternatives:** Also accept `#header`, `#title`, `#subtitle`, `#content` and `#footer` templates, like PrimeNG.
**Rationale:** Content projection is the idiomatic Angular way and fills the same regions; two ways to do one thing would only grow the API.

### D-02: A heading-level input instead of a generic element

**Choice:** `titleLevel` from 2 to 6 for the `title` heading.
**Alternatives:** A plain `div` title like PrimeNG, or a free tag name.
**Rationale:** A real heading keeps the card navigable by headings; a bounded level keeps the markup valid, and the rich `medCardTitle` slot covers anything else.
