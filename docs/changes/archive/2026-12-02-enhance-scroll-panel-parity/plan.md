# Plan: enhance-scroll-panel-parity

## Summary

**Name.** New `ariaLabelledBy = input<string | null>(null)`. The host binds `aria-labelledby` to it and `aria-label` to `ariaLabel()` only while `ariaLabelledBy` is unset (DAT-023.S2).

**Step.** New `step = input<number | null>(null)`. A host `(keydown)` handler returns early when `step()` is null, so native scrolling is untouched (DAT-023.S4). Otherwise ArrowDown and ArrowUp add or subtract `step` from `scrollTop`, ArrowRight and ArrowLeft from `scrollLeft`, clamped by the browser, and the event is default-prevented (DAT-023.S3). Keys from an editable element inside the panel (`input`, `textarea`, `select`, `contenteditable`) are ignored, so typing and caret movement keep working.

**Scrollbar properties.** The host classes set `[--med-scrollbar-thumb:var(--color-surface-300)]`, `dark:[--med-scrollbar-thumb:var(--color-surface-600)]` and `[--med-scrollbar-size:0.5rem]`; `scrollbar-color` and the WebKit thumb background read `var(--med-scrollbar-thumb)`, and the WebKit scrollbar width and height read `var(--med-scrollbar-size)` (DAT-023.S5). Firefox only supports `thin` and `auto` widths, so the size applies to Chromium and WebKit; the TSDoc says so. A consumer overrides them with a class such as `[--med-scrollbar-thumb:var(--color-brand-500)]` (merged by `mergeClasses`) or with `style`.

The TSDoc is rewritten: native scrollbar and why, keyboard focus and naming, `step`, the custom properties, `scrollTop()` and `refresh()`, removing the contradiction about `refresh()`.

**Docs.** `scroll-panel.page.ts` is rewritten with `EXAMPLES` and six sections; new demos and prose replace `scroll-panel-basic` and `scroll-panel-scroll-to`:

- Basic: a "Changelog" panel with entries.
- Horizontal: a panel with a wide row of cards.
- Custom: a panel whose scrollbar uses the brand color and a thicker size.
- Scroll to: "Scroll to top" and "Scroll to bottom" buttons calling `scrollTop()`.
- Keyboard step: a panel with `step` 80.
- Accessibility: a panel named by a visible heading through `ariaLabelledBy`, with prose on focus, keys and naming.

A `minor` changeset records the API (DAT-094).

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | New members are `input()`s and a host listener. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | The custom properties default to surface tokens with a `dark:` value; classes go through `mergeClasses`. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | n/a | No overlay or icon. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | DAT-023 maps to the red task T001 before T003; DAT-094.S1, which checks real scrolling and scrollbar colors, maps to the red Playwright task T002 before T004. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; DAT-023.S2–S4 check the name and keys. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No built-in string. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/scroll-panel-parity.md` is `minor`. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | DAT-023.S2 starts with `ariaLabelledBy` unset; DAT-023.S4 leaves `step` unset. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/scroll-panel`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/scroll-panel-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed, stubbing `scrollHeight`, `clientHeight`, `scrollWidth` and `clientWidth` as the existing spec does; Playwright against the built site for real scrolling and computed scrollbar colors.
- **Existing tests:** `scroll-panel.component.spec.ts` keeps its assertions; it has no scenario tags, so DAT-023.S1 is repeated as a tagged case in the new `scroll-panel-parity.spec.ts`, next to S2–S5.
- **Task checks:** each task's verify command runs only the spec files that task writes or turns green.
- **E2E locators:** a locator is never held across a state change that would stop it matching.
- **Defaults:** DAT-023.S2 and S4 rely on unset inputs and do not bind them.
- **Review cases** (verify r1):
  - T005 writes, in the new `projects/medra/ui/src/lib/scroll-panel/scroll-panel-review.spec.ts`, untagged cases: with `step` set, an arrow key typed in an `<input>` inside the panel is not prevented and does not scroll it; an arrow key held with Alt, Ctrl or Meta is not intercepted; an arrow key whose event is already default-prevented does not scroll the panel; a `step` of 0, a negative number or NaN leaves the arrow keys to the browser; a consumer class pair `[--med-scrollbar-thumb:…]` and `dark:[--med-scrollbar-thumb:…]` replaces both default thumb classes.
  - T006 makes the key handler skip default-prevented events and keys held with Alt, Ctrl or Meta, treats a `step` that is not a positive finite number as unset, and corrects the TSDoc, `.changeset/scroll-panel-parity.md` and the Custom prose to say a thumb override needs both a light and a `dark:` class, or `style`.
    It also adds, in the new `e2e/site/scroll-panel-focus.spec.ts`, an untagged regression guard: the Basic demo's panel, focused with Tab, has a non-`none` computed `box-shadow`. The ring already works, so this case cannot be checkpointed red and is not a `[TEST]` task.
- **Public surface checklist:** `step`, `ariaLabelledBy`, `--med-scrollbar-thumb`, `--med-scrollbar-size`.

| Scenario | Level | Test location |
|---|---|---|
| `DAT-023.S1` | unit | `projects/medra/ui/src/lib/scroll-panel/scroll-panel-parity.spec.ts` |
| `DAT-023.S2` | unit | `projects/medra/ui/src/lib/scroll-panel/scroll-panel-parity.spec.ts` |
| `DAT-023.S3` | unit | `projects/medra/ui/src/lib/scroll-panel/scroll-panel-parity.spec.ts` |
| `DAT-023.S4` | unit | `projects/medra/ui/src/lib/scroll-panel/scroll-panel-parity.spec.ts` |
| `DAT-023.S5` | unit | `projects/medra/ui/src/lib/scroll-panel/scroll-panel-parity.spec.ts` |
| `DAT-094.S1` | e2e | `e2e/site/scroll-panel-docs.spec.ts` |

## Accessibility

- **Roles:** the host is a `region` with `tabindex="0"`, named by `ariaLabel` or `ariaLabelledBy`; the scrollbar is the native one, exposed by the browser.
- **Keyboard:** Tab reaches the panel; the arrow keys, Page Up/Down, Home and End scroll it natively, or the arrow keys scroll by `step` when it is set; keys inside editable content are left alone.
- **Focus visibility:** the host gets a visible `focus-visible` ring from tokens, since a bare focusable div otherwise shows only the browser default.
- **Contrast:** the default thumb colors are unchanged; the Custom demo's brand thumb has at least 3:1 against the panel background in light and dark.

## Decisions

### D-01: Keep the native scrollbar

**Choice:** Theme the browser's scrollbar through custom properties.
**Alternatives:** Synthetic scrollbars with `role="scrollbar"`, like PrimeNG.
**Rationale:** The native scrollbar already handles wheel, touch, momentum, dragging and assistive technology correctly; synthetic bars would add a layer that can drift from them.

### D-02: `step` is opt-in

**Choice:** Without `step`, the panel does not handle keys.
**Alternatives:** A default step, like PrimeNG.
**Rationale:** Native key scrolling already matches the user's platform settings; overriding it only makes sense when the consumer asks for a specific step.
