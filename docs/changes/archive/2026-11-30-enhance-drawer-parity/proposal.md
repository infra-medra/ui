# Proposal: enhance-drawer-parity

## Why

`med-drawer` already covers PrimeNG's core Drawer behavior (positions, full screen, modal and non-modal, header, footer and headless templates, Escape and scroll locking), but a few common needs still cannot be met. A modal drawer always closes on a backdrop click, so a form that must not be dismissed by accident cannot opt out. The close icon cannot be swapped. A `#headless` template has no way to close the drawer it lives in other than reaching back to the host's `visible` signal. The backdrop cannot be styled. And a drawer without a `header` has no accessible name. The docs page is also the old four-block layout with no "On this page" index and does not show positions, responsive sizing or headless use. This change closes those gaps and rebuilds the page in the current docs pattern.

## What Changes

- `dismissible` (default `true`): when `false`, neither a backdrop click (modal) nor an outside click (non-modal) closes the drawer; Escape, the close button and `visible` still do.
- `#closeIcon` template: replaces the icon inside the header close button, which keeps its `closeLabel`.
- `#headless` context: the template receives a function that closes the drawer, as `$implicit` and as `close`, exported as `DrawerHeadlessContext`.
- `maskClass`: extra classes for the modal backdrop, merged with the default backdrop classes.
- `ariaLabel`: accessible name of the drawer panel, for drawers without a `header`.
- The docs page is rebuilt with an `EXAMPLES` index and nine sections (Basic, Position, Full Screen, Responsive, Non-modal, Template, Headless, Behavior, Accessibility), and a new E2E spec covers it.

## Scope

### In scope

- `DrawerComponent` changes above, with Jest tests first, TSDoc, the `DrawerHeadlessContext` type, and `.changeset/drawer-parity.md` (`minor`, `@medra.dev/ui`).
- `drawer.page.ts` rebuilt, with demos `demos/drawer-{basic,position,full-screen,responsive,non-modal,template,headless,behavior,accessibility}.demo.{ts,html}`, prose `content/docs/drawer-*.txt`, and shared demo data where needed; the old `modal`, `templates` and `behavior` demos and prose are replaced.
- New `e2e/site/drawer-docs.spec.ts`.

### Out of scope

- PrimeNG's `#content` template: content is already projected directly into `<med-drawer>`.
- `position="full"`: the same as the existing `fullScreen`.
- `closeButtonProps`: covered by `closeLabel` and `#closeIcon`.
- `appendTo`, `autoZIndex`, `baseZIndex`, `motionOptions` (handled by `OverlayService`), `style` (the `class` input covers it), pass-through and unstyled modes.
- The panel keeps `role="dialog"` rather than PrimeNG's default `complementary`, since it traps focus when modal.
- The site's mobile navigation drawer and its E2E (`e2e/site/drawer.spec.ts`) are unchanged.

## Track

**Track:** full
**Rationale:** Adds public inputs, a template, a template context and a type to `DrawerComponent` in `@medra.dev/ui` and changes when a backdrop or outside click closes it, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** UI-only overlay behavior and styling over consumer content; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `overlays` | modified | OVL-013, OVL-023, OVL-024, OVL-025, OVL-026 |

## Impact

- **Code:** `projects/medra/ui/src/lib/drawer/**`, `projects/medra/ui/src/lib/overlay/overlay.service.ts` (export of the default backdrop classes only), `.changeset/drawer-parity.md`, `projects/site/src/app/pages/docs/components/drawer.page.ts`, `demos/drawer-*`, `content/docs/drawer-*.txt`, `e2e/site/drawer-docs.spec.ts`.
- **Interfaces:** new inputs `dismissible`, `maskClass`, `ariaLabel`; new template `#closeIcon`; `#headless` gains a context; new type `DrawerHeadlessContext`. Existing usage keeps its behavior.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
