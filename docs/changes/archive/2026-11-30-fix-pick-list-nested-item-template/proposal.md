# Proposal: fix-pick-list-nested-item-template

## Why

Since `enhance-pick-list-templates`, PickList finds its unnamed item template with `contentChildren(TemplateRef)`, which only sees direct children. The `contentChild.required(TemplateRef)` query it replaced also searched nested content, so an unnamed `<ng-template let-item>` nested in a wrapper element (a `<div>`, say) is now skipped and the rows silently render the item as text. The same defect was found and fixed in OrderList during `enhance-order-list-templates`, together with a second one the fix exposes: a descendant query also sees templates declared inside views the component renders (an `*ngIf` in a `#sourceHeader`), which must not be taken for the item template. SEL-035 already requires the unnamed template to render the options, so this restores it.

## What Changes

- PickList queries projected templates with `{ descendants: true }` and skips templates whose anchor is inside its own host element, as OrderList does, so an unnamed item template nested in a wrapper element renders the options and a template rendered inside a header template is never taken for the item template.

## Scope

### In scope

- `projects/medra/ui/src/lib/pick-list/pick-list.component.ts`, with untagged regression tests first in `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts`, and `.changeset/pick-list-nested-item-template.md` (`patch`, `@medra.dev/ui`).

### Out of scope

- Any other template lookup in the library — Select, Listbox and the other components read their templates by name.
- Docs changes — the PickList page already documents the unnamed template, which works again.

## Track

**Track:** fast
**Rationale:** Bug fix restoring behavior SEL-035 already requires; no public API or requirement change.
**Security:** not-relevant
**Security rationale:** Template lookup inside a UI component; no input, data, secret, permission or dependency change.

## Capabilities

None.

## Impact

- **Code:** `projects/medra/ui/src/lib/pick-list/pick-list.component.ts`, `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts`, `.changeset/pick-list-nested-item-template.md`.
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
