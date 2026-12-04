# Plan: enhance-steps-parity

## Summary

**Shared link scope.** Breadcrumb's file-private `BreadcrumbLinkScopeDirective` and its `breadcrumbLinkStrategy()` move to a new internal `projects/medra/ui/src/lib/menu/inactive-link-scope.directive.ts` as `InactiveLinkScopeDirective` (`a[medInactiveLinkScope]`), unchanged in behavior: it provides, on the link element, the parent `MED_MENU_LINK_STRATEGY` with `isActive` always `false`, or `null` without a parent so the router-link directive throws its configuration error. Breadcrumb imports it instead of its own copy, and it is not exported from the public API.

**Item fields.** `StepItem` gains:

- `routerLink?: MenuItemRouterLink`, with TSDoc naming `provideMedraMenuRouterLinks()` and saying the step is never marked as the current page;
- `target?: string`, forwarded to the link;
- `class?: string`, merged onto the step's button, link or span.

**Rendering.** In `steps.component.ts`:

- Each `<li>` binds `[attr.role]="readonly() ? null : 'none'"` (NAV-015.S4).
- An enabled, interactive item with `routerLink` renders `<a #stepButton medInactiveLinkScope [medMenuRouterLink]="…" [target]="…">` with the same `aria-current`, `aria-controls`, `tabIndex`, `(focus)` and `(keydown)` bindings as the button. The `MenuItem` it passes is built once per item in a `computed`, so the directive input stays stable across change detection. Every other enabled, interactive item stays a `<button>` (NAV-015.S5).
- The link's `(click)` sets `activeIndex` only when the link navigates in place: a left click with no Ctrl/Cmd/Shift/Alt and no `target` other than `_self`, the same rule `medMenuRouterLink` uses. A click the browser opens elsewhere leaves the step unchanged.
- `onKeydown` also handles Space on a link step: it prevents the page scroll and clicks the link, so Space activates a link step like a button step. Enter is the link's native activation.
- The roving `viewChildren('stepButton')` becomes `ElementRef<HTMLElement>`, so links and buttons share one roving order.
- Buttons and links use one class, `flex items-center gap-2 rounded-md` plus the shared focus ring (`focus-visible:outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-offset-(--focus-ring-offset) focus-visible:ring-brand-500 dark:focus-visible:ring-brand-400`), merged with the item's `class`; plain spans merge it into `readonlyItemClass` (NAV-015.S6).

The component TSDoc gains a paragraph on the list structure, router steps and item classes.

**Docs.** `steps.page.ts` is rewritten with `EXAMPLES` and six sections:

- Basic keeps the current demo (steps with Back/Next).
- Read-only shows an order tracker with `readonly`.
- Step template shows an icon and a caption per step.
- Router links each step to a docs page through `routerLink`.
- Item class highlights one step with its own `class`.
- Accessibility explains the toolbar, `role="none"` items, `aria-current`, `aria-controls` and the keys, with a named list.

A `minor` changeset records the API (NAV-037). The roadmap gains a pending item for the same `role="none"` structure in the Stepper vertical column.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | The moved directive is standalone; new state is `computed()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | The focus ring uses the shared tokens with a `dark:` pair; item classes go through `mergeClasses`. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | No overlay; router links reuse the menu router-link directive; icons use `med-icon`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | NAV-015 maps to the red task T001 before T003; NAV-037.S1, which checks the focus ring, maps to the red Playwright task T002 before T004. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; NAV-015.S4 and S5 assert the roles and keys, NAV-037.S1 the focus ring. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English; the roadmap note is in Portuguese. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No new built-in string. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/steps-parity.md` is `minor`; every addition is optional. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | NAV-015.S5 checks the `href`, the disabled step, the navigation, `activeIndex`, both `aria-current` values and Space. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/steps projects/medra/ui/src/lib/breadcrumb`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/steps-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed for unit tests, with a fake `MED_MENU_LINK_STRATEGY` that records navigations; Playwright against the built site for E2E.
- **Existing tests:** `steps.component.spec.ts`, `steps-parity.spec.ts`, `steps.styles.spec.ts` and the Breadcrumb specs keep their assertions; the Breadcrumb specs cover the moved directive. New cases go in `projects/medra/ui/src/lib/steps/steps-links.spec.ts` (NAV-015.S4–S6).
- **Untagged case** that the red task also writes: a router step without the Router integration throws the configuration error.
- **Review cases** (verify r1):
  - T005 writes, in the new `projects/medra/ui/src/lib/steps/steps-review.spec.ts`, untagged cases: a Ctrl-click and a click on a step whose `target` is `_blank` navigate nothing in place and leave `activeIndex` unchanged, while a plain click still selects the step.
  - T006 adds the new `e2e/site/steps-review.spec.ts` as a characterization test: in the Accessibility demo, Shipping has a `none` `box-shadow` before focus and a non-`none` one after ArrowRight.
- **Public surface checklist:** `StepItem.routerLink`, `StepItem.target`, `StepItem.class`.

| Scenario | Level | Test location |
|---|---|---|
| `NAV-015.S1` | unit | `projects/medra/ui/src/lib/steps/steps-parity.spec.ts` (existing, unchanged) |
| `NAV-015.S2` | unit | `projects/medra/ui/src/lib/steps/steps-parity.spec.ts` (existing, unchanged) |
| `NAV-015.S3` | unit | `projects/medra/ui/src/lib/steps/steps-parity.spec.ts` (existing, unchanged) |
| `NAV-015.S4` | unit | `projects/medra/ui/src/lib/steps/steps-links.spec.ts` |
| `NAV-015.S5` | unit | `projects/medra/ui/src/lib/steps/steps-links.spec.ts` |
| `NAV-015.S6` | unit | `projects/medra/ui/src/lib/steps/steps-links.spec.ts` |
| `NAV-037.S1` | e2e | `e2e/site/steps-docs.spec.ts` |

## Accessibility

- **Roles:** a `nav` named by `ariaLabel` holds an `<ol>`. While interactive, the `<ol>` is a `role="toolbar"` with the same name and each `<li>` is `role="none"`, so the toolbar's children are the step buttons and links; read-only, the `<ol>` and `<li>` keep their list roles. The active step has `aria-current="step"`; a router step is never `aria-current="page"`.
- **Keyboard:** one tab stop; ArrowLeft/ArrowRight with wrap and Home/End, skipping disabled steps, move focus only; Enter and Space activate the focused step, button or link.
- **Focus visibility:** interactive steps show the shared focus ring under `focus-visible`, checked in a real browser by measuring the focused step's `box-shadow` (NAV-037.S1).
- **Contrast:** step colors are unchanged; demo classes use brand and surface tokens with `dark:` pairs.

## Decisions

### D-01: `role="none"` on the items instead of moving the toolbar role

**Choice:** Keep `role="toolbar"` on the `<ol>` and give each `<li>` `role="none"` while the list is interactive.
**Alternatives:** Move `role="toolbar"` to a wrapper `<div>` so the `<ol>` keeps its list role inside the toolbar.
**Rationale:** The existing test asserts the toolbar role on the `<ol>`, and the toolbar role already removes the list semantics; `role="none"` makes the structure valid without changing the toolbar or its tests.

### D-02: The active step stays `activeIndex`

**Choice:** A router step navigates and sets `activeIndex`, but the active step is never derived from the current route.
**Alternatives:** Mark the step whose route is active, as PrimeNG does.
**Rationale:** `activeIndex` stays the single source of truth shared with Stepper and with steps that have no route; the app sets it from its route where it needs to.

### D-03: One shared link scope

**Choice:** Move Breadcrumb's link-scope directive to `menu/` and use it in both components.
**Alternatives:** A second private copy in Steps.
**Rationale:** Both components need the same rule, a router link that is never marked active; one directive keeps that rule in one place.
