# Proposal: enhance-steps-parity

## Why

`med-steps` already matches PrimeNG Steps on the core: a two-way `activeIndex`, `readonly`, `aria-current="step"`, a `nav` with an ordered list, an accessible name, disabled steps, a step template, and the keyboard model PrimeNG documents (one tab stop, ArrowLeft/ArrowRight, Home/End, Enter/Space). Four gaps remain:

- An interactive step shows no focus indicator, so a keyboard user cannot see which step has focus.
- The interactive `<ol>` carries `role="toolbar"`, which removes its list role and leaves each `<li>` as a list item without a list, a structure accessibility checkers reject.
- A step cannot be a Router link; PrimeNG's Routing example links each step to a route.
- A step cannot take its own classes; PrimeNG items accept `styleClass`.

The docs page has one demo, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- Interactive steps show the shared focus ring under `focus-visible`.
- While the list is a toolbar, each `<li>` gets `role="none"`, so the toolbar holds the step buttons directly; a read-only list keeps its list semantics.
- `StepItem` gains `routerLink` and `target`: an enabled, interactive step with `routerLink` renders as an `<a>` through the Router integration the menus and Breadcrumb use (`provideMedraMenuRouterLinks()`), keeps the roving tabindex, sets `activeIndex` on activation, keeps `aria-current="step"` on the active step and is never marked as the current page. Space activates a link step like a button step.
- `StepItem` gains `class`, merged onto the step's button, link or span.
- The docs page moves to the current pattern: an `EXAMPLES` index and six sections (Basic, Read-only, Step template, Router, Item class, Accessibility), each with prose, a demo and a code block, and a new E2E spec.

## Scope

### In scope

- `projects/medra/ui/src/lib/steps/steps.component.ts` and `steps.types.ts` changes above, with Jest tests first in a new spec file; existing tests keep their assertions.
- The link-scope directive Breadcrumb uses to keep router links from being marked active, moved to `projects/medra/ui/src/lib/menu/` so Breadcrumb and Steps share it.
- `.changeset/steps-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/steps.page.ts`, demos `demos/steps-{basic,readonly,template,router,item-class,accessibility}.demo.{ts,html}`, prose `content/docs/steps-*.txt`.
- New `e2e/site/steps-docs.spec.ts`.
- A pending item in `roadmap/` for the same list structure fix in the Stepper vertical column.

### Out of scope

- Deriving the active step from the current route: `activeIndex` stays the source of truth, and the app sets it from its route.
- Changing the `readonly` default to PrimeNG's `true`: it would break consumers and Stepper.
- The Stepper vertical column's `<li>` structure: its locked test asserts the current markup; recorded in the roadmap.
- Pass-through, design-token, unstyled and motion options.

## Track

**Track:** full
**Rationale:** Adds item fields and Router link rendering to `med-steps` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Presentation and ARIA of a step indicator; router links reuse the existing integration, whose `href` comes from the Router's own serialization, so no new URL handling, authentication, secret or dependency is added.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `menus-and-navigation` | modified | NAV-015, NAV-037 |

## Impact

- **Code:** `projects/medra/ui/src/lib/steps/**`, `projects/medra/ui/src/lib/breadcrumb/breadcrumb.component.ts`, a new file in `projects/medra/ui/src/lib/menu/`, `.changeset/steps-parity.md`, `projects/site/src/app/pages/docs/components/steps.page.ts`, `demos/steps-*`, `content/docs/steps-*.txt`, `e2e/site/steps-docs.spec.ts`, `roadmap/roadmap-execucao.md`.
- **Interfaces:** `StepItem.routerLink`, `StepItem.target`, `StepItem.class`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
