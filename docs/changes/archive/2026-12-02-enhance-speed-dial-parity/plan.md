# Plan: enhance-speed-dial-parity

## Summary

**Structure.** The template keeps the main button and the items as siblings in one container, but the items move into their own element:

- `<div [id]="menuId" role="menu" [attr.aria-labelledby]="buttonId">`, where `menuId` and `buttonId` come from a module counter (`med-speed-dial-N-menu`, `med-speed-dial-N-button`).
- In linear layouts the menu repeats the container's flex direction (`DIRECTION_CONTAINER_CLASS`) and gap, so the items keep their order and spacing; in radial layouts it is `absolute inset-0 flex items-center justify-center`, so the absolutely placed items start from the main button's centre as before.
- The main button binds `aria-haspopup="menu"`, `aria-controls`, `[id]`, `aria-label` from `toggleLabel` unless `ariaLabelledBy` is set, then `aria-labelledby` instead, and merges `buttonClass` into `mainButtonClass` (BTN-009.S3).

**Items.** A `visibleItems` computed drops items with `visible: false`, and the item loop, keyboard and focus helpers read it. Each item renders by kind, all with `#itemButton`, `role="menuitem"`, the same classes, `tabIndex`, transform, transition delay and `aria-label`:

- `routerLink` → `<a medInactiveLinkScope [medMenuRouterLink]="item" [attr.target]>`; a click goes through the Router and then runs `activate(item)`.
- `url` → `<a [href]="item.url" [attr.target]>`, whose click also runs `activate(item)`.
- otherwise the current `<button>`.

The helpers' `viewChildren` become `ElementRef<HTMLElement>`, so links join the arrow, Home and End navigation (BTN-010.S3). `medInactiveLinkScope` keeps a router action from being marked as the current page.

**Tooltip.** New `tooltipPosition = input<TooltipPosition | null>(null)`. Each item carries `medTooltip` with `[medTooltip]="tooltipPosition() ? item.label ?? '' : ''"`, `[tooltipPosition]="tooltipPosition() ?? 'top'"` and `[tooltipDisabled]="!tooltipPosition()"`, so no tooltip shows without it (BTN-010.S4).

**Outside click.** New `hideOnClickOutside = input(true, { transform: booleanAttribute })`. An `effect` registers, while the dial is open and the input is on, a capture `pointerdown` listener on the document through `Renderer2.listen`, removed on close or destroy. A press whose target is outside the host closes the dial with `restoreFocus = false`. The focus `afterRenderEffect` reads and resets that flag, so the main button is focused on every other close but not on an outside one (BTN-009.S4).

**Diagonals.** `SpeedDialDirection` gains `up-left`, `up-right`, `down-left` and `down-right`. `speed-dial.styles.ts` adds an exported `verticalDirection()` that maps a diagonal to `up` or `down`, used for linear and semi-circle layouts. The quarter-circle start angles become a full map: `up`/`up-left` start at -π, `up-right`/`right` at -π/2, `down`/`down-right` at 0, `down-left`/`left` at π/2, each spanning π/2 (BTN-012.S4). The existing straight-direction results are unchanged.

**Templates.** `buttonTemplate = contentChild<TemplateRef<SpeedDialButtonContext>>('button')` replaces the main `med-icon` with `{ $implicit: open }`; `itemTemplate = contentChild<TemplateRef<SpeedDialItemContext>>('item')` replaces each item's `med-icon` with `{ $implicit: item, index }`. Both context types are exported (BTN-012.S5).

**Classes and rotation.** New `maskClass` merges onto the backdrop; new `rotateAnimation = input(true, { transform: booleanAttribute })` gates the `rotate-45` class (BTN-012.S6).

The TSDoc is rewritten: layouts and directions, the menu roles, tooltips, outside click, link items, templates and classes, replacing the "Scope cut for v1" paragraph.

**Docs.** `speed-dial.page.ts` is rewritten with `EXAMPLES` and ten sections; new demos and prose replace the old ones:

- Basic picks an action and reports it.
- Linear shows the four straight directions.
- Circle, Semi circle and Quarter circle show the radial layouts; Quarter circle uses the four diagonals.
- Mask shows the backdrop with `maskClass`.
- Tooltip shows labels on the left.
- Template shows a `#button` with a label and `#item` with a custom icon chip.
- Router links one action to another docs page.
- Accessibility explains the roles, names, keys and outside click.

A `minor` changeset records the API (BTN-015).

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | New members are `input()`, `contentChild()`, `computed()` and `effect()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Buttons keep `buttonVariants`; `buttonClass` and `maskClass` go through `mergeClasses`; demo classes use tokens with `dark:` pairs. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | Tooltips use `medTooltip`, which uses the OverlayService; router links reuse `medMenuRouterLink`; icons use `med-icon`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | BTN-009, BTN-010 and BTN-012 map to the red tasks T001–T003 before T005–T007; BTN-015.S1, which checks the layouts open in a browser, maps to the red Playwright task T004 before T008. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; BTN-009.S3 asserts the roles and names, BTN-010.S3 the keys over links. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No new built-in string; `toggleLabel` stays an input. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/speed-dial-parity.md` is `minor`. `hideOnClickOutside` defaults to `true`, a behavior change consumers can turn off, recorded in the changeset. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | BTN-009.S4 relies on the default `true` and then sets `false`; BTN-012.S6 leaves `rotateAnimation` unset first. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/speed-dial`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/speed-dial-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed for unit tests, with a fake `MED_MENU_LINK_STRATEGY` that records navigations; Playwright against the built site for E2E.
- **Existing tests:** `speed-dial.component.spec.ts` keeps its assertions; it has no scenario tags, so BTN-009.S1–S2, BTN-010.S1–S2 and BTN-012.S1–S3 are repeated as tagged cases in the new files `speed-dial-menu.spec.ts` (BTN-009), `speed-dial-items.spec.ts` (BTN-010) and `speed-dial-layout.spec.ts` (BTN-012).
- **Untagged cases** that the red tasks also write:
  - T001: an Escape close still returns focus to the main button after an outside close happened earlier;
  - T003: the straight `up` quarter circle keeps its current positions (-100, 0) and (0, -100).
- **Review cases** (verify r1):
  - T009 writes, in the new `projects/medra/ui/src/lib/speed-dial/speed-dial-review.spec.ts`, an untagged case: `url` and `routerLink` items without `target` render no `target` attribute, and a `url` item with one keeps it.
  - T010 changes the locked BTN-009.S4 and BTN-012.S6 tests, with the user's authorization, so their first step renders a host that does not bind `hideOnClickOutside` or `rotateAnimation` and relies on the default, then binds `false`; no assertion changes.
  - T010 adds the new `e2e/site/speed-dial-review.spec.ts` as a characterization test: each linear direction places the actions along its axis away from the main button, and the circle, semi-circle and quarter-circle demos place them at their radius from the main button's centre.
- **Public surface checklist:** `ariaLabelledBy`, `tooltipPosition`, `hideOnClickOutside`, `buttonClass`, `maskClass`, `rotateAnimation`, the `#button` and `#item` templates, `SpeedDialButtonContext`, `SpeedDialItemContext`, the four diagonal `SpeedDialDirection` values.

| Scenario | Level | Test location |
|---|---|---|
| `BTN-009.S1` | unit | `projects/medra/ui/src/lib/speed-dial/speed-dial-menu.spec.ts` |
| `BTN-009.S2` | unit | `projects/medra/ui/src/lib/speed-dial/speed-dial-menu.spec.ts` |
| `BTN-009.S3` | unit | `projects/medra/ui/src/lib/speed-dial/speed-dial-menu.spec.ts` |
| `BTN-009.S4` | unit | `projects/medra/ui/src/lib/speed-dial/speed-dial-menu.spec.ts` |
| `BTN-010.S1` | unit | `projects/medra/ui/src/lib/speed-dial/speed-dial-items.spec.ts` |
| `BTN-010.S2` | unit | `projects/medra/ui/src/lib/speed-dial/speed-dial-items.spec.ts` |
| `BTN-010.S3` | unit | `projects/medra/ui/src/lib/speed-dial/speed-dial-items.spec.ts` |
| `BTN-010.S4` | unit | `projects/medra/ui/src/lib/speed-dial/speed-dial-items.spec.ts` |
| `BTN-012.S1` | unit | `projects/medra/ui/src/lib/speed-dial/speed-dial-layout.spec.ts` |
| `BTN-012.S2` | unit | `projects/medra/ui/src/lib/speed-dial/speed-dial-layout.spec.ts` |
| `BTN-012.S3` | unit | `projects/medra/ui/src/lib/speed-dial/speed-dial-layout.spec.ts` |
| `BTN-012.S4` | unit | `projects/medra/ui/src/lib/speed-dial/speed-dial-layout.spec.ts` |
| `BTN-012.S5` | unit | `projects/medra/ui/src/lib/speed-dial/speed-dial-layout.spec.ts` |
| `BTN-012.S6` | unit | `projects/medra/ui/src/lib/speed-dial/speed-dial-layout.spec.ts` |
| `BTN-015.S1` | e2e | `e2e/site/speed-dial-docs.spec.ts` |

## Accessibility

- **Roles:** the main button is a native button with `aria-haspopup="menu"`, `aria-expanded` and `aria-controls`; its name is `toggleLabel` or the element named by `ariaLabelledBy`. The items sit in a `role="menu"` labelled by the main button; each item is a `menuitem` named by its label, as a button or a link. A template only changes the icon content.
- **Keyboard:** unchanged: Enter or Space on the main button toggles the dial and opening focuses the first enabled item; ArrowDown/ArrowRight and ArrowUp/ArrowLeft move between enabled items with wrap, Home/End jump to the ends, Escape closes and returns focus to the main button, and Enter activates an item. Links join the same order.
- **Focus visibility:** the main button and button items keep `buttonVariants`' focus ring; link items use the same classes, so they show it too.
- **Contrast:** colors are unchanged; tooltips use the Tooltip component's colors.

## Decisions

### D-01: Every item stays a Tab stop while open

**Choice:** Keep all enabled items in the Tab order while the dial is open, with the arrow keys as well, and add the `menu`/`menuitem` roles.
**Alternatives:** A single tab stop inside the menu, as in the APG menu pattern.
**Rationale:** The existing BTN-009 tests assert that every item is tabbable once open, and a dial is a small, always-visible set of actions that a Tab user should reach directly; the roles still tell a screen reader that the button opens a menu.

### D-02: A separate menu element

**Choice:** Move the items into their own `role="menu"` element next to the main button, repeating the layout classes.
**Alternatives:** Put the role on the shared container, or use `display: contents` on a wrapper.
**Rationale:** A menu must hold only menu items, and some browsers drop the role of a `display: contents` element from the accessibility tree.

### D-03: An outside close keeps focus where the user clicked

**Choice:** Close without moving focus on an outside press; every other close still focuses the main button.
**Alternatives:** Always return focus to the main button.
**Rationale:** The press targets another control, and pulling focus back would undo the user's choice.

### D-04: Diagonals on the other layouts

**Choice:** A diagonal direction places a quarter circle diagonally; linear and semi-circle layouts use its vertical part, and a full circle ignores direction as today.
**Alternatives:** Reject diagonal values outside the quarter circle.
**Rationale:** One `direction` type stays valid for every layout without a runtime error.
