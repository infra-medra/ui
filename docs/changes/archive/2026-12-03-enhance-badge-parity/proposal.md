# Proposal: enhance-badge-parity

## Why

The Badge documentation page currently shows only a single basic example with no "On this page" section index. Users evaluating `med-badge` cannot see live examples of all severities, sizes (`sm`, `default`, `lg`, `xl`), `OverlayBadge` positioning, `Button` badge integration, `dot` mode with `ariaLabel`, or accessibility guidance.

## What Changes

- The `/docs/components/badge` documentation page is expanded with an "On this page" index and interactive demos for Basic, Severity, Size, Overlay, Button, Dot, and Accessibility.

## Scope

### In scope

- Expand `/docs/components/badge` with `EXAMPLES` ("On this page" TOC), section prose files, seven interactive demo components, and Playwright E2E coverage (`e2e/site/badge-docs.spec.ts`).

### Out of scope

- Changes to `BadgeComponent` or `OverlayBadgeComponent` library APIs — `BadgeComponent` already implements `value`, `severity`, `size`, `dot`, `ariaLabel`, and `badgeDisabled` (`FBK-004`).
- Standalone `OverlayBadge` documentation page parity (`/docs/components/overlay-badge`) — tracked separately as its own parity item (`overlay-badge`).
- Severity palette contrast adjustments — tracked separately in `roadmap/roadmap-execucao.md`.

## Track

**Track:** fast
**Rationale:** No track criteria fire — docs-only parity expansion on an existing capability (`feedback-and-status`), no public API changes, and 3 tasks total.
**Security:** not-relevant
**Security rationale:** Static documentation prose and interactive demos using existing UI components; no user input parsing, secrets, network requests, or dependencies.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `feedback-and-status` | modified | FBK-022 |

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/badge.page.ts`, `demos/badge-*.demo.*`, `projects/site/src/content/docs/badge-*.txt`, `e2e/site/badge-docs.spec.ts`
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
