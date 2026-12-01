# Proposal: enhance-breadcrumb-parity

## Why

`med-breadcrumb` already covers PrimeNG Breadcrumb's model, home item, item and separator templates and item click event. Four gaps remain:

- A custom separator, such as a `/` character, is read aloud by screen readers; PrimeNG hides every separator from assistive technology.
- Links have no visible focus indicator.
- An item template cannot tell whether it renders the current page or the home item, and a single item cannot carry its own classes (PrimeNG's `MenuItem.styleClass`).
- Items cannot use `routerLink`, although the menus already support it through the optional `@medra.dev/ui/router` entry point without a library dependency on `@angular/router`.

The docs page has two demos, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- Every separator, default or from `#separator`, is wrapped in an `aria-hidden="true"` element.
- Item links get a `focus-visible` ring using the shared focus tokens.
- The `#item` template context gains `current` (the item is the last visible one, the current page) and `home` (the item is the home item), next to `$implicit`.
- `BreadcrumbItem` (and so `BreadcrumbHomeItem`) gains `class`, merged onto the item's link or text through `mergeClasses`.
- `BreadcrumbItem` gains `routerLink`, which wins over `url`. The link reuses the menus' internal `medMenuRouterLink` directive and the `MED_MENU_LINK_STRATEGY` that `provideMedraMenuRouterLinks()` provides: the Router builds the `href`, a plain click navigates without a page reload, and modified clicks are left to the browser. Without the provider, rendering such an item throws the menus' configuration error. `itemSelect` still fires.
- The class TSDoc is updated.
- The docs page moves to the current pattern: an `EXAMPLES` index and seven sections (Basic, Home, Separator, Template, Router, Collapsed, Accessibility), each with prose, a demo and a code block, and a new E2E spec.

## Scope

### In scope

- `breadcrumb.component.ts` and `breadcrumb.types.ts` changes above, with Jest tests first in a new spec file; existing tests keep their assertions.
- `.changeset/breadcrumb-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/breadcrumb.page.ts`, demos `demos/breadcrumb-{basic,home,separator,template,router,collapsed,accessibility}.demo.{ts,html}`, prose `content/docs/breadcrumb-*.txt`, replacing the old demos and prose.
- New `e2e/site/breadcrumb-docs.spec.ts`.

### Out of scope

- A per-item `current` flag: the last visible item is always the current page, which keeps exactly one `aria-current="page"`.
- `routerLinkActiveOptions`, `queryParams` and `fragment` on items: an ancestor link's route is always a prefix of the current one, so breadcrumb links never use the menus' active state, and the menus' `routerLink` does not take query parameters or fragments either.
- Pass-through, design-token, unstyled and inline `style` options.

## Track

**Track:** full
**Rationale:** Adds public item fields and template context members to `med-breadcrumb` in `@medra.dev/ui` and changes its accessibility output, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Presentation and ARIA attributes of navigation links; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `menus-and-navigation` | modified | NAV-013, NAV-014, NAV-034 |

## Impact

- **Code:** `projects/medra/ui/src/lib/breadcrumb/**`, `.changeset/breadcrumb-parity.md`, `projects/site/src/app/pages/docs/components/breadcrumb.page.ts`, `demos/breadcrumb-*`, `content/docs/breadcrumb-*.txt`, `e2e/site/breadcrumb-docs.spec.ts`.
- **Interfaces:** new `BreadcrumbItem.class` and `BreadcrumbItem.routerLink`; `#item` context members `current` and `home`; separators are `aria-hidden`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
