# Proposal: enhance-avatar-parity

## Why

The Avatar documentation page currently shows only a single basic example with no "On this page" section index, and `AvatarComponent` hardcodes the `'user'` fallback icon with no way to specify a custom icon or custom content template. Users evaluating or adopting `med-avatar` cannot see how to combine it with `OverlayBadge`, `AvatarGroup`, shapes, sizes, severities, custom icons, or custom templates.

## What Changes

- `med-avatar` gains an optional `icon` input (default `'user'`) to customize the fallback icon when no image or label is shown.
- `med-avatar` gains custom content template support so consumers can project custom markup inside the avatar container.
- The `/docs/components/avatar` documentation page is expanded with an "On this page" index and interactive demos for Basic, Icon, Image, Badge, Shape, Sizes, AvatarGroup, Template, and Accessibility.

## Scope

### In scope

- Add `icon` input and custom template projection (`#content` / `ng-content`) to `AvatarComponent` with unit tests.
- Expand `/docs/components/avatar` with `EXAMPLES` ("On this page" TOC), prose files, interactive demos, regenerated API JSON, and Playwright E2E coverage.
- Add a `@medra.dev/ui` changeset for the `AvatarComponent` API additions.

### Out of scope

- Standalone `AvatarGroup` documentation page parity (`/docs/components/avatar-group`) — tracked separately as its own parity item (`avatar-group`).
- Severity palette contrast adjustments across `Avatar`/`Button`/`Tag` — tracked separately in `roadmap/roadmap-execucao.md` as a cross-component contrast audit.

## Track

**Track:** full
**Rationale:** Interface criterion fired — adding `icon` input and custom template support changes the public API of `AvatarComponent`.
**Security:** not-relevant
**Security rationale:** Component styling, icon name selection, and documentation demos; no authentication, secrets, network requests, or untrusted HTML injection.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `feedback-and-status` | modified | FBK-009, FBK-021 |

## Impact

- **Code:** `projects/medra/ui/src/lib/avatar/avatar.component.ts`, `avatar.component.spec.ts`, `projects/site/src/app/pages/docs/components/avatar.page.ts`, `demos/avatar-*.demo.*`, `projects/site/src/content/docs/avatar-*.txt`, `projects/site/src/content/api/avatar.json`, `e2e/site/avatar-docs.spec.ts`
- **Interfaces:** New `icon` input and `#content` template / content projection on `AvatarComponent`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
