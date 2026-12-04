# Plan: enhance-toolbar-parity

## Summary

**Regions.** `toolbar.component.ts` keeps its three region `div`s inside the `role="toolbar"` container. A `contentChild(ToolbarCenterDirective)` query backs a `hasCenter` computed; the centre region is wrapped in `@if (hasCenter())`, so it is rendered only when the toolbar has `medToolbarCenter` content (BTN-013.S2–S3). The start and end regions stay unconditional: they are the equal `flex-1` siblings that keep the centre centred and push end content to the end.

**Region classes.** New `startClass`, `centerClass` and `endClass` inputs (`string`, default `''`). Three computeds merge each into its region's default classes through `mergeClasses`, so a consumer `gap-6` replaces the default `gap-2` (BTN-013.S4). The toolbar `class` keeps its current behaviour.

**Name.** New `ariaLabelledBy = input<string | null>(null)`. The container binds `aria-labelledby` to it and `aria-label` to `ariaLabel()` only while `ariaLabelledBy` is unset (BTN-014.S3). Nothing changes in focus handling: no `tabindex` is set and no key is handled (BTN-014.S4).

The TSDoc is rewritten: regions and the hidden centre, region classes, naming, and why there is no roving tabindex (PrimeNG has none either), replacing the "Scope cut" paragraph. Each new input gets its own TSDoc.

**Docs.** `toolbar.page.ts` is rewritten with `EXAMPLES` and three sections; new demos and prose replace the old ones:

- Basic: icon-only `medButton`s New, Open and Upload, each with an `aria-label`, at the start, a `med-icon-field` search field in the centre, Cancel and Save at the end; a status line (`data-testid="toolbar-status"`) reports the clicked action.
- Custom: a rounded, brand-coloured bar with only start and end regions: a brand name and navigation buttons at the start with `startClass="gap-6"`, and a "Get started" button and a `med-avatar` at the end, using token colors with `dark:` pairs.
- Accessibility: a toolbar named by a visible heading through `ariaLabelledBy`, with prose on the role, the name and the Tab order.

A `minor` changeset records the API (BTN-016).

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | New members are `input()`, `contentChild()` and `computed()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Region classes go through `mergeClasses`; demo classes use tokens with `dark:` pairs. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | No overlay; demo icons use `med-icon`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field; the demo search field is the existing `medInputText`. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | BTN-013 and BTN-014 map to the red tasks T001–T002 before T004–T005; BTN-016.S1, which checks the centring and the region gap in a browser, maps to the red Playwright task T003 before T006. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; BTN-014.S2–S4 assert the name and the Tab order. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No built-in string. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/toolbar-parity.md` is `minor`; the hidden empty centre is recorded in it. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | BTN-014.S2 and S3 render first without binding `ariaLabelledBy`; BTN-013.S2–S3 use hosts without centre content. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/toolbar`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/toolbar-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed for unit tests; Playwright against the built site for E2E.
- **Existing tests:** `toolbar.component.spec.ts` keeps its assertions; it has no scenario tags, so BTN-013.S1–S2 and BTN-014.S1–S2 are repeated as tagged cases in the new `toolbar-layout.spec.ts` (BTN-013) and `toolbar-semantics.spec.ts` (BTN-014).
- **Layout:** jsdom does not lay out, so the unit tests check the region structure and classes; the E2E checks in a browser that the Basic search field sits at the toolbar's centre and that the Custom start region's gap is 24px.
- **Defaults:** tests that rely on a default use a host or fixture that does not bind that input, then bind it.
- **Review cases** (verify r1):
  - T007 writes, in the new `projects/medra/ui/src/lib/toolbar/toolbar-review.spec.ts`, an untagged case: an empty `ariaLabelledBy` renders no `aria-labelledby` and keeps the `ariaLabel`.
  - T008 binds `ariaLabelledBy() || null`; documents in the `medToolbarCenter` TSDoc and the changeset that the directive must be imported for the centre region to render; puts `medToolbarStart`/`medToolbarEnd` on each Custom item so the region classes do the spacing, and replaces its `nav` with a plain group; shows the pressed state in the Accessibility demo with `variant="filled"`; makes the Basic status line `aria-live="polite"`.
  - T009 (verify r2) gives the Accessibility demo's pressed buttons `severity="contrast"` with `variant="filled"`, so the pressed state has at least 3:1 contrast against the toolbar in light and dark, and rewraps the component TSDoc to the 100-column print width.
- **Public surface checklist:** `ariaLabelledBy`, `startClass`, `centerClass`, `endClass`, the conditional centre region.

| Scenario | Level | Test location |
|---|---|---|
| `BTN-013.S1` | unit | `projects/medra/ui/src/lib/toolbar/toolbar-layout.spec.ts` |
| `BTN-013.S2` | unit | `projects/medra/ui/src/lib/toolbar/toolbar-layout.spec.ts` |
| `BTN-013.S3` | unit | `projects/medra/ui/src/lib/toolbar/toolbar-layout.spec.ts` |
| `BTN-013.S4` | unit | `projects/medra/ui/src/lib/toolbar/toolbar-layout.spec.ts` |
| `BTN-014.S1` | unit | `projects/medra/ui/src/lib/toolbar/toolbar-semantics.spec.ts` |
| `BTN-014.S2` | unit | `projects/medra/ui/src/lib/toolbar/toolbar-semantics.spec.ts` |
| `BTN-014.S3` | unit | `projects/medra/ui/src/lib/toolbar/toolbar-semantics.spec.ts` |
| `BTN-014.S4` | unit | `projects/medra/ui/src/lib/toolbar/toolbar-semantics.spec.ts` |
| `BTN-016.S1` | e2e | `e2e/site/toolbar-docs.spec.ts` |

## Accessibility

- **Roles:** the container stays `role="toolbar"`, named by `ariaLabel` or by `ariaLabelledBy`, without `aria-orientation`, as in PrimeNG. Icon-only demo buttons carry an `aria-label`; the search field has an accessible name.
- **Keyboard:** no key handling; every projected control is its own Tab stop in document order (BTN-014.S4, checked again in the E2E).
- **Focus visibility:** projected controls keep their own focus rings; the Custom demo's buttons get a visible `focus-visible` outline against the brand background.
- **Contrast:** the toolbar's colors are unchanged; the Custom demo uses light text on a dark brand token and a light button with dark brand text, with `dark:` pairs.

## Decisions

### D-01: Keep attribute projection, no templates

**Choice:** Fill the regions only through `medToolbarStart`, `medToolbarCenter` and `medToolbarEnd`.
**Alternatives:** Also accept `#start`, `#center` and `#end` templates, like PrimeNG.
**Rationale:** Content projection is the idiomatic Angular way and produces the same regions; two ways to do one thing would only grow the API.

### D-02: Hide only the centre region

**Choice:** Render the centre region only with centre content; always render start and end.
**Alternatives:** Hide every empty region.
**Rationale:** The start and end regions are the equal `flex-1` siblings that keep the centre centred and push end content to the end; removing them would move content. An empty centre only adds a gap.
