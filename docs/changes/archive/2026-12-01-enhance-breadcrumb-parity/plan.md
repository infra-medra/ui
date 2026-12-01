# Plan: enhance-breadcrumb-parity

## Summary

`BreadcrumbItem` gains an optional `class?: string`, which `BreadcrumbHomeItem` inherits. `BreadcrumbComponent` builds each item's classes in a computed list of view rows, merging the base link, current-page or disabled classes with the item's `class` through `mergeClasses` (NAV-013.S3). The link base classes gain the shared focus ring: `rounded-sm focus-visible:outline-none focus-visible:ring-(--focus-ring-width) focus-visible:ring-offset-(--focus-ring-offset) focus-visible:ring-brand-500 dark:focus-visible:ring-brand-400` (NAV-013.S4).

Every separator, the default chevron or the `#separator` template, renders inside `<span aria-hidden="true" class="flex items-center">`, so a text separator such as "/" is skipped by screen readers (NAV-013.S2).

`BreadcrumbItem` also gains `routerLink?: MenuItemRouterLink`. A non-last enabled item with `routerLink` renders `<a [medMenuRouterLink]>`, reusing the menus' internal directive and `MED_MENU_LINK_STRATEGY` (NAV-013.S5):

- The directive gets a `MenuItem` built from the breadcrumb item, cached in the view row.
- An internal directive on each router `<a>` provides a `MED_MENU_LINK_STRATEGY` that wraps the app's strategy with `isActive` always `false`, or is `null` without one so the directive still throws its configuration error. The directive therefore never adds `aria-current` or its active colors, even on a link to the current route, and the last item stays the only current page (D-01). Providing it on the link element, not on the component, keeps it away from the consumer's `#item` and `#separator` templates, which resolve dependencies through `<med-breadcrumb>`, where even `viewProviders` are visible to them.
- The directive handles the click before the template's `(click)`, so for a `routerLink` item `itemSelect` is emitted after navigation has started, and its `preventDefault()` does not cancel it; the TSDoc and the Router prose say so.
- The directive provides the `href`, the Router navigation on a plain left click and the missing-provider error. The template's own `(click)` still emits `itemSelect`.

The `#item` template context becomes a typed `BreadcrumbItemContext` exported from `breadcrumb.types.ts`:

- `$implicit`: the item;
- `current`: `true` only for the last visible item;
- `home`: `true` only for the home item.

The `contentChild` query is typed with it (NAV-014.S2). The class TSDoc covers `class`, the context and hidden separators.

On the site, `breadcrumb.page.ts` is rewritten with `EXAMPLES` and seven sections, and the new demos and prose replace the two old ones:

- Basic shows a trail ending at the current page.
- Home adds an icon-only home link.
- Separator uses a "/" template.
- Template renders items with an icon and a count badge, and styles the current item through `current`.
- Router uses `routerLink` items that lead to other docs pages through the site's `provideMedraMenuRouterLinks()`, without a page reload.
- Collapsed shows a "…" item that expands the hidden middle levels.
- Accessibility labels the landmark and shows the focus ring.

A `minor` changeset records the API (NAV-034).

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | View rows are a `computed`; demos use signals. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Item `class` merges through `mergeClasses`; the focus ring uses the shared focus tokens with a `dark:` pair. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | Icons stay on `med-icon`; no overlay; router links reuse the menus' `medMenuRouterLink` directive. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | NAV-013.S1–S5 and NAV-014.S1–S2 map to the red task T001 before T003; NAV-034.S1 maps to the red Playwright task T002 before T004, which checks Tab order and the focus ring in a real browser. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; NAV-013.S2 and S4 assert hidden separators and the focus ring. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | `ariaLabel` and `homeAriaLabel` keep their English defaults; no new string. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/breadcrumb-parity.md` is `minor`; the new field and context members are additive. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | NAV-014.S2 checks both flags on the home, middle and last items. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/breadcrumb`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/breadcrumb-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed for unit tests; Playwright against the built site for E2E.
- **Existing tests:** `breadcrumb.component.spec.ts` keeps its assertions. NAV-013.S1 and NAV-014.S1, untagged there today, are repeated as tagged cases in the new `breadcrumb-parity.spec.ts`, next to the new scenarios.
- **Untagged cases** that T001 also writes:
  - a disabled item's `class` reaches its text;
  - the home item's `class` reaches its link;
  - the default chevron separator is inside an `aria-hidden` element;
  - a `routerLink` item without the strategy throws the menus' configuration error;
  - a `routerLink` item whose route is the current URL still has no `aria-current`.
- **Public surface checklist:** `BreadcrumbItem.class`, `BreadcrumbItem.routerLink`, `BreadcrumbItemContext` (`current`, `home`), hidden separators and the focus ring.

| Scenario | Level | Test location |
|---|---|---|
| `NAV-013.S1` | unit | `projects/medra/ui/src/lib/breadcrumb/breadcrumb-parity.spec.ts` |
| `NAV-013.S2` | unit | `projects/medra/ui/src/lib/breadcrumb/breadcrumb-parity.spec.ts` |
| `NAV-013.S3` | unit | `projects/medra/ui/src/lib/breadcrumb/breadcrumb-parity.spec.ts` |
| `NAV-013.S4` | unit | `projects/medra/ui/src/lib/breadcrumb/breadcrumb-parity.spec.ts` |
| `NAV-013.S5` | unit | `projects/medra/ui/src/lib/breadcrumb/breadcrumb-parity.spec.ts` |
| `NAV-014.S1` | unit | `projects/medra/ui/src/lib/breadcrumb/breadcrumb-parity.spec.ts` |
| `NAV-014.S2` | unit | `projects/medra/ui/src/lib/breadcrumb/breadcrumb-parity.spec.ts` |
| `NAV-034.S1` | e2e | `e2e/site/breadcrumb-docs.spec.ts` |

## Accessibility

- **Roles:** a `nav` landmark labelled by `ariaLabel` holds an ordered list; the last visible item has `aria-current="page"`, disabled items `aria-disabled="true"`.
- **Separators:** every separator is inside an `aria-hidden="true"` element, including custom templates.
- **Keyboard:** each enabled, non-last link is in the normal Tab order; there is no other key handling, as in PrimeNG.
- **Focus visibility:** links show the shared `brand` focus ring under `focus-visible`, with a dark-mode pair.
- **Contrast:** link and current-page colors are unchanged; an item `class` color is the consumer's choice.

## Decisions

### D-01: Last visible item stays the current page

**Choice:** Keep "the last visible item is the current page" and expose it to templates as `current`, without a per-item `current` field.
**Alternatives:** Port PrimeNG's `MenuItem.current`, letting any item, or none, be marked current.
**Rationale:** A trail has exactly one current page and it is the last level; a free flag allows zero or several `aria-current` items, and the Collapsed and Template demos only need to read the state.

### D-02: Router links through the menu link strategy

**Choice:** Add `routerLink` to `BreadcrumbItem` and render it with the menus' `medMenuRouterLink` directive and `MED_MENU_LINK_STRATEGY`, through a link-level strategy whose `isActive` is always `false`, so no link is ever marked current.
**Alternatives:** Keep plain `href` links and document `itemSelect` with `Router.navigateByUrl()`; force `routerLinkActiveOptions: { exact: true }`, which still marks a link to the current route; or write a breadcrumb-only router integration.
**Rationale:** The menus already solve router links, safe `href` serialization and the missing-provider error without a library dependency on `@angular/router`; reusing them keeps one behavior across navigation components.
