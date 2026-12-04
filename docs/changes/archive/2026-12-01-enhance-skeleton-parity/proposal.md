# Proposal: enhance-skeleton-parity

## Why

`med-skeleton` already matches PrimeNG's Skeleton API: `shape`, `animation`, `width`, `height`, `size` and `borderRadius`, always `aria-hidden`, with the color changeable through `class`. Two gaps remain. The `wave` shimmer keeps sweeping when the user asks the system for reduced motion. The docs page has a single demo, no "On this page" index, no E2E coverage, and does not show the loading-container pattern PrimeNG recommends for accessibility (`aria-busy` on the container). This change closes both.

## What Changes

- Under `prefers-reduced-motion`, a `wave` skeleton hides its shimmer and keeps its placeholder color, so the box still reads as loading without motion.
- The class TSDoc mentions the reduced-motion behavior and the `aria-busy` container pattern.
- The docs page moves to the current pattern: an `EXAMPLES` index and eight sections (Basic, Shapes, Color, Card, List, DataTable, Grid, Accessibility), each with prose, a demo and a code block, and a new E2E spec. The Accessibility demo marks its container `aria-busy="true"` while loading and gives it visually hidden "Loading" text.

## Scope

### In scope

- `skeleton.styles.ts` and `skeleton.component.ts` changes above, with Jest tests first in a new spec file; existing tests keep their assertions.
- `.changeset/skeleton-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/skeleton.page.ts`, demos `demos/skeleton-{basic,shapes,color,card,list,data-table,grid,accessibility}.demo.{ts,html}`, prose `content/docs/skeleton-*.txt`.
- New `e2e/site/skeleton-docs.spec.ts`.

### Out of scope

- New inputs: the API already matches PrimeNG's.
- Managing `aria-busy` inside the component: it belongs on the consumer's container, which knows when loading ends.
- Pass-through, design-token and unstyled modes.

## Track

**Track:** full
**Rationale:** Changes the animation behavior of `med-skeleton` in `@medra.dev/ui`, which needs a delta requirement, unit tests and a changeset, and rewrites its docs page.
**Security:** not-relevant
**Security rationale:** A CSS animation change and documentation; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `feedback-and-status` | modified | FBK-015, FBK-020 |

## Impact

- **Code:** `projects/medra/ui/src/lib/skeleton/**`, `.changeset/skeleton-parity.md`, `projects/site/src/app/pages/docs/components/skeleton.page.ts`, `demos/skeleton-*`, `content/docs/skeleton-*.txt`, `e2e/site/skeleton-docs.spec.ts`.
- **Interfaces:** no API change; the `wave` shimmer is hidden under reduced motion.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
