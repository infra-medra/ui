# Proposal: enhance-order-list-templates

## Why

After `enhance-order-list-parity`, OrderList still lacks the PrimeNG Checkbox and Template scenarios. Users cannot see a checkbox per row or select the whole list from its header, and desktop users cannot get the familiar click-replaces, Ctrl-click-toggles, Shift-click-extends selection. Consumers can only customize rows through one anonymous template that is required, with no row index, selected or disabled state, and cannot replace the header, filter box, empty messages or button icons. PickList closed the same gaps in `enhance-pick-list-templates`; this change brings OrderList to the same API and adds the matching docs sections.

## What Changes

- `showCheckbox` renders a decorative checkbox per option and a select-all checkbox (with `mixed` state) above the list; `selectAllLabel` ("Select all") names it, together with `header` when set.
- `metaKeySelection` (default `false`): plain click replaces the selection, Ctrl/Meta click toggles, Shift click adds a range.
- Named templates: `#item` with `{ $implicit, index, selected, disabled }`; `#header`; `#filter` with `{ $implicit: query, options: { filter, reset } }`; `#empty` and `#emptyFilter`; and the four move-button icon templates `#moveUpIcon`, `#moveTopIcon`, `#moveDownIcon` and `#moveBottomIcon`. The unnamed item template keeps working and is no longer required: without any item template, rows render the item as text.
- The docs page gains Checkbox, Meta key and Template sections (eight in total), and its E2E spec covers them.

## Scope

### In scope

- `OrderListComponent` changes above, with Jest tests first, TSDoc, the exported `OrderListItemTemplateContext`, `OrderListFilterOptions` and `OrderListFilterTemplateContext` types in `order-list.types.ts`, and `.changeset/order-list-templates.md` (`minor`, `@medra.dev/ui`).
- `order-list.page.ts` with three new demos and prose, and `e2e/site/order-list-docs.spec.ts` extended to eight sections.

### Out of scope

- The `filtericon` template — the filter box has no built-in icon; a `#filter` template can include one.
- A context for the icon templates — the buttons do not swap icons between breakpoints, so the icon templates take no context, as in PickList.
- Shift-click ranges without `metaKeySelection` — the default click keeps toggling, so existing screens behave as before; Shift+Space covers ranges from the keyboard in both modes.

## Track

**Track:** full
**Rationale:** Adds public inputs, content templates and template context types to `OrderListComponent` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** UI-only rendering and selection of consumer-provided data and templates in memory; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `form-selection-lists` | modified | SEL-041, SEL-042, SEL-043, SEL-044, SEL-045 |

## Impact

- **Code:** `projects/medra/ui/src/lib/order-list/**`, `.changeset/order-list-templates.md`, `projects/site/src/app/pages/docs/components/order-list.page.ts`, `demos/order-list-{checkbox,meta-key,template}.demo.*`, `content/docs/order-list-{checkbox,meta-key,template}.txt`, `e2e/site/order-list-docs.spec.ts`. `public-api.ts` keeps its existing export lines; the new types land in `order-list.types.ts`.
- **Interfaces:** New inputs `showCheckbox`, `selectAllLabel`, `metaKeySelection`; new content templates listed above; the unnamed item template becomes optional; new exported context types.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
