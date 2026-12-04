# Proposal: enhance-overlay-badge-parity

## Why

The OverlayBadge documentation page currently shows only a single basic example with no "On this page" section index. Users evaluating `med-overlay-badge` cannot browse dedicated live examples for severities, sizes, corner positions, dot mode, conditional hiding (`hidden`), or `badgeAriaLabel` accessibility guidance.

## What Changes

- The `/docs/components/overlay-badge` documentation page is expanded with an "On this page" index and interactive demos for Basic, Severity, Size, Position, Dot, Hidden, and Accessibility.

## Scope

### In scope

- Expand `/docs/components/overlay-badge` with `EXAMPLES` ("On this page" TOC), section prose files, seven interactive demo components, and Playwright E2E coverage (`e2e/site/overlay-badge-docs.spec.ts`).

### Out of scope

- Changes to `OverlayBadgeComponent` library APIs (`projects/medra/ui/src/lib/overlay-badge/overlay-badge.component.ts`).

## Track

**Track:** fast
**Rationale:** No track criteria fire — docs-only parity expansion on an existing capability (`feedback-and-status`), no public API changes, and 3 tasks total.
**Security:** not-relevant
**Security rationale:** Static documentation prose and interactive demos using existing UI components; no user input parsing, secrets, network requests, or dependencies.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `feedback-and-status` | modified | FBK-025 |

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/overlay-badge.page.ts`, `demos/overlay-badge-*.demo.*`, `projects/site/src/content/docs/overlay-badge-*.txt`, `e2e/site/overlay-badge-docs.spec.ts`
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
