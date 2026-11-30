# Proposal: fix-drawer-headless-template

## Why

`enhance-drawer-parity` typed the `#headless` query as `contentChild<TemplateRef<DrawerHeadlessContext>>('headless')` and dropped its `{ read: TemplateRef }` option. Without it, an ordinary element a consumer names `#headless` inside `<med-drawer>` (a `<div #headless>`, say) is returned as an `ElementRef` and handed to `ngTemplateOutlet`, which throws when the drawer opens. Before that change such markup rendered as plain projected content, and OVL-014 only gives the headless role to a `#headless` template. The same defect was found and fixed in Popover's `#content` query during `enhance-popover-parity`.

## What Changes

- The drawer's `#headless` query reads `TemplateRef` again, so an element named `#headless` is projected as plain content and only a `#headless` template replaces the drawer's content.

## Scope

### In scope

- `projects/medra/ui/src/lib/drawer/drawer.component.ts`, with an untagged regression test first in `projects/medra/ui/src/lib/drawer/drawer.component.spec.ts`, and `.changeset/drawer-headless-template.md` (`patch`, `@medra.dev/ui`).

### Out of scope

- The other drawer queries (`#header`, `#footer`, `#closeIcon`) already read `TemplateRef`.
- Docs changes: the Drawer page already documents the `#headless` template.

## Track

**Track:** fast
**Rationale:** Bug fix restoring behavior OVL-014 already requires; no public API or requirement change.
**Security:** not-relevant
**Security rationale:** Template lookup inside a UI component; no input, data, secret, permission or dependency change.

## Capabilities

None.

## Impact

- **Code:** `projects/medra/ui/src/lib/drawer/drawer.component.ts`, `projects/medra/ui/src/lib/drawer/drawer.component.spec.ts`, `.changeset/drawer-headless-template.md`.
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
