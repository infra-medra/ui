# Plan: enhance-dock-parity

## Summary

**Positions.** A new exported `DockPosition = 'bottom' | 'top' | 'left' | 'right'` types `position`. `dock.component.ts` gets three small maps, keyed by position:

- the host layout: `inline-flex` plus `items-end` (bottom), `items-start` (top), `flex-col items-start` (left) or `flex-col items-end` (right), so the items stay aligned to the dock's edge while they grow;
- the item transform origin: `origin-bottom`, `origin-top`, `origin-left` or `origin-right`;
- the default tooltip side: `top`, `bottom`, `right` or `left`.

The host binds `[attr.aria-orientation]`, `horizontal` for `bottom` and `top`, `vertical` for `left` and `right` (NAV-020.S2). The arrow keys stay as today: ArrowRight/ArrowDown move forward and ArrowLeft/ArrowUp move back in every orientation, so the existing tests keep their meaning.

**Name.** New `ariaLabelledBy = input<string | null>(null)`. The host binds `aria-labelledby` to it and `aria-label` to `ariaLabel()` only while `ariaLabelledBy` is unset (NAV-020.S3).

**Focus events.** New `dockFocus` and `dockBlur` outputs (`FocusEvent`), named like Listbox's `listFocus`. Host `(focusin)` emits `dockFocus` when the event's `relatedTarget` is not inside the host; host `(focusout)` emits `dockBlur` when the new `relatedTarget` is not inside the host. A move between items has both ends inside, so nothing is emitted (NAV-020.S4).

**Items.** A `visibleItems` computed drops items with `visible: false`; the loop, `tabIndexFor`, `effectiveRovingIndex`, `onKeydown` and `scaleFor` read it. Each item renders by kind, all with `#itemButton`, the item classes, the scale transform, `tabIndex`, `aria-label`, `medTooltip` and the same pointer, focus, blur, click and keydown handlers:

- `routerLink` and not disabled → `<a medInactiveLinkScope [medMenuRouterLink]="item" [attr.target]="item.target ?? null">`; a click goes through the Router, then runs the command;
- `url` and not disabled → `<a [href]="item.url" [attr.target]="item.target ?? null">`, whose click also runs the command;
- otherwise the current `<button>`, disabled when the item is.

`viewChildren` becomes `ElementRef<HTMLElement>`, so links join the roving tabindex (NAV-038.S1). `medInactiveLinkScope` keeps a launcher from being marked as the current page. Link items get Space activation, like the Steps router links, since a native link only reacts to Enter.

**Tooltips.** New `tooltipPosition = input<TooltipPosition | null>(null)`. A `tooltipSide` computed returns it, or the position's default side; each item binds `[tooltipPosition]="tooltipSide()"` (NAV-038.S2).

**Template.** The `#item` slot becomes `contentChild<TemplateRef<DockItemTemplateContext>>('item')`, with the context `{ $implicit: item, index }`; `DockItemTemplateContext { $implicit: MenuItem; index: number }` is exported (NAV-020.S5). A template that uses only `let-menuItem` keeps working.

The TSDoc is rewritten: positions and orientation, link and hidden items, tooltip sides, name, focus events and the template context, replacing the "Scope cut for v1" paragraph.

**Docs.** `dock.page.ts` is rewritten with `EXAMPLES` and five sections; new demos and prose replace the old ones:

- Basic switches the position between the four sides with a group of `medButton` toggle buttons (`aria-pressed`), since the E2E finds them by the `button` role that `med-select-button`'s radios do not have, and reports the launched item.
- Vertical shows a left and a right dock side by side.
- Template shows custom item content with a notification dot, using the index.
- Router links two launchers to other docs pages.
- Accessibility explains the toolbar role, name, orientation, keys and focus events, with a dock named by a visible heading through `ariaLabelledBy`.

A `minor` changeset records the API (NAV-039).

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | New members are `input()`, `output()`, `contentChild()` and `computed()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Layout classes go through `mergeClasses` with the consumer `class`; link items reuse the item classes, which have `dark:` pairs; demo classes use tokens with `dark:` pairs. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | Tooltips stay `medTooltip`, router links reuse `medMenuRouterLink`, icons use `med-icon`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | NAV-020 and NAV-038 map to the red tasks T001–T002 before T004–T005; NAV-039.S1, which checks the four positions in a browser, maps to the red Playwright task T003 before T006. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; NAV-020.S2–S3 assert orientation and name, NAV-038.S1 the keys over links. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No new built-in string; `ariaLabel` stays an input. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/dock-parity.md` is `minor`. The default tooltip side of a top dock moves from `top` to `bottom`, recorded in the changeset. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | NAV-020.S2 first renders with `position` unset, NAV-020.S3 with `ariaLabelledBy` unset, NAV-038.S2 with `tooltipPosition` unset, each on a host that does not bind the input. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/dock`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/dock-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed for unit tests, with a fake `MED_MENU_LINK_STRATEGY` that records navigations; Playwright against the built site for E2E.
- **Existing tests:** `dock.component.spec.ts` keeps its assertions; it has no scenario tags, so NAV-020.S1 is repeated as a tagged case in the new `dock-layout.spec.ts` (NAV-020). NAV-038 goes in the new `dock-links.spec.ts`.
- **Tooltip side:** jsdom does not lay out the overlay, so NAV-038.S2 checks the shown tooltip's text and reads the side from each item's `TooltipDirective.tooltipPosition()` through `By.directive`; the E2E checks a real tooltip in the Basic demo.
- **Defaults:** tests that rely on a default use a host that does not bind that input, then a second host that does.
- **Review cases** (verify r1):
  - T007 writes, in the new `projects/medra/ui/src/lib/dock/dock-review.spec.ts`, untagged cases: Space on a `url` link item clicks it; clicking a `url` item runs its command; a `top` dock's items grow from their top edge (`origin-top`). To see it red, T007 temporarily drops the Space handling for links in `dock.component.ts`; T008 restores it.
  - T008 gives the Template demo's tiles token colors with enough contrast and `dark:` pairs, and adds TSDoc to `position`.
- **Public surface checklist:** `position` values `left` and `right`, `DockPosition`, `ariaLabelledBy`, `tooltipPosition`, `dockFocus`, `dockBlur`, `DockItemTemplateContext`.

| Scenario | Level | Test location |
|---|---|---|
| `NAV-020.S1` | unit | `projects/medra/ui/src/lib/dock/dock-layout.spec.ts` |
| `NAV-020.S2` | unit | `projects/medra/ui/src/lib/dock/dock-layout.spec.ts` |
| `NAV-020.S3` | unit | `projects/medra/ui/src/lib/dock/dock-layout.spec.ts` |
| `NAV-020.S4` | unit | `projects/medra/ui/src/lib/dock/dock-layout.spec.ts` |
| `NAV-020.S5` | unit | `projects/medra/ui/src/lib/dock/dock-layout.spec.ts` |
| `NAV-038.S1` | unit | `projects/medra/ui/src/lib/dock/dock-links.spec.ts` |
| `NAV-038.S2` | unit | `projects/medra/ui/src/lib/dock/dock-links.spec.ts` |
| `NAV-039.S1` | e2e | `e2e/site/dock-docs.spec.ts` |

## Accessibility

- **Roles:** the host stays `role="toolbar"`, named by `ariaLabel` or by `ariaLabelledBy`, with `aria-orientation` from `position`. Each item is a native button or link named by its label; a disabled link item becomes a disabled button. A template only changes the item's content.
- **Keyboard:** one Tab stop for the toolbar; ArrowRight/ArrowDown and ArrowLeft/ArrowUp move between enabled items with wrap, Home/End jump to the ends, Enter and Space activate. Links join the same order and also activate on Space.
- **Focus visibility:** link items use the same classes as button items, so they show the same focus ring.
- **Contrast:** colors are unchanged; tooltips use the Tooltip component's colors.

## Decisions

### D-01: Keep the toolbar pattern

**Choice:** Keep `role="toolbar"` with native buttons and links, adding `aria-orientation`.
**Alternatives:** PrimeNG's `menu` role, with `presentation` list items and `menuitem` anchors.
**Rationale:** A toolbar of launchers is a valid APG pattern with the same roving keyboard model; changing the role would break consumers and tests that rely on it and gain nothing a screen reader user needs.

### D-02: A disabled link item is a disabled button

**Choice:** Render a disabled `url` or `routerLink` item as a disabled `<button>`.
**Alternatives:** An `<a>` without `href`, with `aria-disabled`.
**Rationale:** It matches SpeedDial and the existing disabled-button behavior and tests, and the item has nowhere to go while disabled.

### D-03: Arrow keys work in every orientation

**Choice:** All four arrow keys move focus whatever the position.
**Alternatives:** Only Left/Right in a row and only Up/Down in a column.
**Rationale:** The existing tests already pin both pairs, and accepting both keeps a user who guesses the other axis moving.
