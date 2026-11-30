# Proposal: enhance-pick-list-templates

## Why

After `enhance-pick-list-parity`, PickList still lacks the PrimeNG Checkbox and Template scenarios. Users cannot see a checkbox per row or select a whole list from its header, and desktop users cannot get the familiar click-replaces, Ctrl-click-toggles, Shift-click-extends selection. Consumers can only customize rows through one anonymous template that is required and shared by both lists, with no row index or selected state, and cannot replace the headers, filter boxes, empty messages or button icons. This change closes those gaps and adds the matching docs sections.

## What Changes

- `showCheckbox` renders a decorative checkbox per option and a select-all checkbox (with `mixed` state) in each list header; `selectAllLabel` ("Select all") names it together with the list header.
- `metaKeySelection` (default `false`): plain click replaces the selection, Ctrl/Meta click toggles, Shift click adds a range.
- Named templates: `#item`, `#sourceItem` and `#targetItem` with `{ $implicit, index, selected, disabled }`; `#sourceHeader`/`#targetHeader`; `#sourceFilter`/`#targetFilter` with `{ $implicit: query, options: { filter, reset } }`; `#emptySource`, `#emptyTarget`, `#emptyFilterSource`, `#emptyFilterTarget`; and the eight move-button icon templates. The unnamed item template keeps working and is no longer required: without any item template, rows render the item as text.
- The docs page gains Checkbox, Meta key and Template sections (nine in total), and its E2E spec covers them.

## Scope

### In scope

- `PickListComponent` changes above, with Jest tests first, TSDoc, the exported `PickListItemTemplateContext` and `PickListFilterTemplateContext` types, and `.changeset/pick-list-templates.md` (`minor`, `@medra.dev/ui`).
- `pick-list.page.ts` with three new demos and prose, and `e2e/site/pick-list-docs.spec.ts` extended to nine sections.

### Out of scope

- `sourcefiltericon`/`targetfiltericon` templates — MedraUi's filter box has no built-in icon to replace; a `#sourceFilter`/`#targetFilter` template can include one.
- The `viewChanged` context of PrimeNG's move icon templates — the buttons do not swap icons between breakpoints, so the icon templates take no context.
- A two-way selection model — selection stays internal and is reported by `sourceSelect`/`targetSelect`.
- Shift-click ranges without `metaKeySelection` — the default click keeps toggling, so existing screens behave as before; Shift+Space covers ranges from the keyboard in both modes.

## Track

**Track:** full
**Rationale:** Adds public inputs, content templates and template context types to `PickListComponent` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** UI-only rendering and selection of consumer-provided data and templates in memory; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `form-selection-lists` | modified | SEL-032, SEL-033, SEL-034, SEL-035, SEL-036 |

## Impact

- **Code:** `projects/medra/ui/src/lib/pick-list/**`, `projects/medra/ui/src/public-api.ts` (unchanged export line; new types land in `pick-list.types.ts`), `.changeset/pick-list-templates.md`, `projects/site/src/app/pages/docs/components/pick-list.page.ts`, `demos/pick-list-{checkbox,meta-key,template}.demo.*`, `content/docs/pick-list-{checkbox,meta-key,template}.txt`, `e2e/site/pick-list-docs.spec.ts`.
- **Interfaces:** New inputs `showCheckbox`, `selectAllLabel`, `metaKeySelection`; new content templates listed above; the unnamed item template becomes optional; new exported context types.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
