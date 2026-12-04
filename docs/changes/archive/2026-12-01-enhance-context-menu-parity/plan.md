# Plan: enhance-context-menu-parity

## Summary

**Events.** `ContextMenuDirective` gains `shown = output<void>()` and `hidden = output<void>()`. `open()` emits `shown` after the panel is created. The `closed$` subscription of each handle emits `hidden`. A new right-click that replaces an open panel therefore emits `hidden` for the old one and `shown` for the new one (NAV-009.S3).

**Panel inputs.** `TieredMenuPanelComponent` gains three optional inputs:

- `itemTemplate = input<TemplateRef<TieredMenuItemContext> | null>(null)`;
- `ariaLabel = input<string | null>(null)`;
- `ariaLabelledBy = input<string | null>(null)`.

`ariaLabel` and `ariaLabelledBy` are bound on the root `<ul role="menu">`; `aria-label` is dropped when `ariaLabelledBy` is set. `openSubmenuAt()` passes `itemTemplate` down to every submenu panel, but not the labels: a submenu is named by its parent item.

With a template, each row renders it in place of the icon, label and badge, inside the same `<a>` or `<span>` wrapper, so links, `role="menuitem"` and keyboard handling are unchanged. The submenu chevron stays.

`TieredMenuItemContext` is exported from `tiered-menu.types.ts`, with:

- `$implicit`: the item;
- `hasSubmenu`: whether the item has child items, the same test that shows the submenu chevron.

**Directive inputs.** The directive gains `contextMenuItemTemplate`, `contextMenuAriaLabel` and `contextMenuAriaLabelledBy`, passed to the root panel with `setInput` (NAV-009.S4, NAV-009.S5).

**Item class.** `TieredMenuItem` gains `class?: string`. `rowClass()` merges it after the `selectOptionVariants` output through `mergeClasses` (NAV-009.S6). TieredMenu gets it too, since it renders the same panel.

The directive TSDoc covers the events, the template, the labels and `class`.

**Global right-click (D-03).** With `global`, a right-click outside the host must not close the panel it just opened. The right-click's trailing `auxclick` reaches the overlay's outside-click handling after the panel opens. `ConnectedOverlayOpenOptions` gains an optional `ignoreOutsideEvent?: (event: MouseEvent) => boolean` predicate, checked next to the exclusion element. In global mode the directive passes a predicate that ignores only an `auxclick` arriving before the next `pointerdown`; it registers a one-shot `pointerdown` capture listener on the document that disarms it, and removes that listener when the panel closes. The exclusion element stays the host, so later clicks anywhere outside the panel close it, whatever element was right-clicked (an SVG icon included). This keeps the NAV-010 behavior: a right-click anywhere opens the menu once.

On the site, `context-menu.page.ts` is rewritten with `EXAMPLES` and seven sections, and the new demos and prose replace the three old ones:

- Basic shows a target box with file actions and a red Delete through `class`.
- Submenu nests a "Share" level.
- Global turns on a page-wide menu with a switch that is off by default. While on, a right-click anywhere on the page opens it; while off, it cannot capture right-clicks meant for the other demos.
- Command uses one menu for a list through `show()`, highlighting the right-clicked row after `show()` and clearing it on `hidden`, so right-clicking the same row again keeps it highlighted. Rows are focusable, and Shift+F10 or the ContextMenu key opens the menu at the focused row.
- Template shows a badge and a keyboard shortcut per item.
- Router uses `routerLink` items to other docs pages.
- Accessibility names the menu and explains the keyboard model.

The page links to the DataTable and Tree context menu docs. A `minor` changeset records the API (NAV-035).

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | New members are `input()`/`output()`; demos use signals. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | The item `class` merges after `selectOptionVariants` through `mergeClasses`; demo colors use token classes with `dark:` pairs. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | The panel still opens through `OverlayService.openConnected()`; icons use `med-icon`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | NAV-009.S1–S6 map to the red task T001 before T003; NAV-035.S1 maps to the red Playwright task T002 before T004, which opens each menu in a real browser. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; NAV-009.S4 and S5 assert roles and the accessible name. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | The menu name comes from the consumer; no new built-in string. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/context-menu-parity.md` is `minor`; every addition is optional. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | NAV-009.S4 checks the root and submenu rows, the role and both `hasSubmenu` values. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/context-menu projects/medra/ui/src/lib/tiered-menu`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/context-menu-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed for unit tests; Playwright against the built site for E2E.
- **Existing tests:** `context-menu.directive.spec.ts` and the tiered menu specs keep their assertions. NAV-009.S1 and S2, untagged there today, are repeated as tagged cases in the new `context-menu-parity.spec.ts`, next to S3–S6.
- **Untagged cases** that T001 also writes:
  - a second right-click emits `hidden` for the old panel and `shown` for the new one;
  - `close()` emits `hidden`;
  - a submenu panel has no `aria-label`;
  - TieredMenu renders an item `class` too.
- **Review cases** that T005 writes in the new `context-menu-review.spec.ts`:
  - with `global`, a right-click on an element outside the host, followed by its trailing `auxclick`, leaves the panel open, also when that element is an SVG;
  - a later click on that same element closes the panel;
  - `hidden` is emitted after an item is chosen, after an outside click and when the host is destroyed.
- **Review E2E** that T005 writes in the new `e2e/site/context-menu-command.spec.ts`: right-clicking the same row twice keeps it highlighted and "Make admin" still applies to it; Shift+F10 on a focused row opens the menu for that row.
- **Public surface checklist:** `shown`, `hidden`, `contextMenuItemTemplate`, `contextMenuAriaLabel`, `contextMenuAriaLabelledBy`, `TieredMenuItem.class`, `TieredMenuItemContext`.

| Scenario | Level | Test location |
|---|---|---|
| `NAV-009.S1` | unit | `projects/medra/ui/src/lib/context-menu/context-menu-parity.spec.ts` |
| `NAV-009.S2` | unit | `projects/medra/ui/src/lib/context-menu/context-menu-parity.spec.ts` |
| `NAV-009.S3` | unit | `projects/medra/ui/src/lib/context-menu/context-menu-parity.spec.ts` |
| `NAV-009.S4` | unit | `projects/medra/ui/src/lib/context-menu/context-menu-parity.spec.ts` |
| `NAV-009.S5` | unit | `projects/medra/ui/src/lib/context-menu/context-menu-parity.spec.ts` |
| `NAV-009.S6` | unit | `projects/medra/ui/src/lib/context-menu/context-menu-parity.spec.ts` |
| `NAV-035.S1` | e2e | `e2e/site/context-menu-docs.spec.ts` |

## Accessibility

- **Roles:** the root panel is `role="menu"`, named by `contextMenuAriaLabel` or `contextMenuAriaLabelledBy`. Rows are `role="menuitem"` with `aria-haspopup` and `aria-expanded` for submenus, and `aria-disabled` when disabled. A template only changes the row's content.
- **Keyboard:**
  - Opening is unchanged: the ContextMenu key and Shift+F10 open the menu on a focused host.
  - Arrow keys, Home, End, Enter, Space, Escape and typeahead are unchanged in the shared panel.
  - The Accessibility section documents them.
- **Escape** closes the current level; on the root menu it also returns focus to where it was. ArrowLeft is the key that goes back from a submenu to its parent item, and the prose says so.
- **Focus visibility:** the active row keeps the panel's active style.
- **Contrast:** the Basic demo's red Delete uses `text-danger-600` with a `dark:` pair, checked against the panel background.

## Decisions

### D-01: Template, labels and class through the shared tiered panel

**Choice:** Add `itemTemplate`, `ariaLabel` and `ariaLabelledBy` as optional `TieredMenuPanelComponent` inputs and `class` to `TieredMenuItem`, with the directive forwarding its inputs.
**Alternatives:** A context-menu-only panel, or adding `class` to the shared `MenuItem` used by every menu.
**Rationale:** ContextMenu already renders the tiered panel; optional inputs keep TieredMenu unchanged, and `MenuItem` stays as it is for Menu and Menubar, whose panel is different.

### D-02: Directive inputs, not a content template

**Choice:** Take the item template as a `contextMenuItemTemplate` input, not a content query.
**Alternatives:** A `contentChild('item')` query on the directive.
**Rationale:** The directive sits on an arbitrary target, such as a table row or an image, whose content is the target's own; a content query would pick up templates meant for something else.

### D-03: Ignore only the opening right-click's trailing `auxclick` in global mode

**Choice:** An optional `ignoreOutsideEvent` predicate on `ConnectedOverlayOpenOptions`; in global mode the directive ignores an `auxclick` until the next `pointerdown`, and keeps the host as the exclusion element.
**Alternatives:** Excluding the right-clicked element, or stopping the `auxclick` from propagating.
**Rationale:** Excluding the clicked element lasts for the whole time the panel is open, so a right-click on `main` or `body` would keep later outside clicks from closing it, and an SVG target is not an `HTMLElement`. Stopping propagation would hide the event from the app's own listeners.
