# Proposal: enhance-avatar-group-parity

## Why

The AvatarGroup documentation page currently shows only a single basic example with no "On this page" section index, and its demo relies on external `pravatar.cc` URLs. Users evaluating `med-avatar-group` cannot browse dedicated live examples for sizes/shapes, `+N` overflow tiles, ring separator vs overlap-only styling, or accessibility guidance.

## What Changes

- The `/docs/components/avatar-group` documentation page is expanded with an "On this page" index and interactive demos for Basic, Size, Overflow, Ring, and Accessibility, using local `avatar-demo-images` data URIs instead of external image URLs.

## Scope

### In scope

- Expand `/docs/components/avatar-group` with `EXAMPLES` ("On this page" TOC), section prose files, five interactive demo components, and Playwright E2E coverage (`e2e/site/avatar-group-docs.spec.ts`).

### Out of scope

- Adding new inputs (such as `max`) or forced ring styles to `AvatarGroupComponent` (`projects/medra/ui/src/lib/avatar/avatar-group.component.ts`), which is intentionally a thin `<ng-content />` flex wrapper.

## Track

**Track:** fast
**Rationale:** No track criteria fire — docs-only parity expansion on an existing capability (`feedback-and-status`), no public API changes, and 3 tasks total.
**Security:** not-relevant
**Security rationale:** Static documentation prose and interactive demos using existing UI components and local data-URI images; no user input parsing, secrets, network requests, or dependencies.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `feedback-and-status` | modified | FBK-024 |

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/avatar-group.page.ts`, `demos/avatar-group-*.demo.*`, `projects/site/src/content/docs/avatar-group-*.txt`, `e2e/site/avatar-group-docs.spec.ts`
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
