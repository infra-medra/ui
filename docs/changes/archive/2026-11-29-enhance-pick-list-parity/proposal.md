# Proposal: enhance-pick-list-parity

## Why

Developers reading `/docs/components/pick-list` see two unindexed demos with no `EXAMPLES` list, no "On this page" index and no E2E coverage, and several common PickList scenarios cannot be built. `PickListComponent` can only filter through a hand-written predicate, cannot be disabled as a whole, cannot disable items differently per list, loses the selection when the consumer replaces its items with fresh objects, has a fixed list height, and gives the listboxes and filter boxes no names other than their visible header and placeholder. Keyboard users can only toggle one option at a time, with no range or select-all keys. Consumers cannot react to reordering, selection, filtering or focus. Closing these gaps brings the component and its page to the coverage of the other parity-reviewed components. Checkbox selection, `metaKeySelection` and the named templates follow in a separate change, `enhance-pick-list-templates`.

## What Changes

- `filterBy` (property names, array or comma-separated) with `filterMatchMode` (the six text modes of `SelectFilterMatchMode`, `'contains'` default) and `filterLocale` shows the filter boxes and filters by field; `filterPredicate` keeps priority. `emptyFilterLabel` ("No results found") replaces `emptyLabel` while a query hides every item.
- New outputs `sourceFilter` and `targetFilter` (`{ query, value }`), `sourceReorder` and `targetReorder` (moved items), `sourceSelect` and `targetSelect` (the list's selection), `listFocus` and `listBlur` (`FocusEvent`).
- `disabled` turns the whole pick-list off. `sourceItemDisabled` and `targetItemDisabled` decide disabled items per list, falling back to `itemDisabled`.
- `dataKey` compares and tracks items by a property. `scrollHeight` (default `'18rem'`, today's fixed height) sets the list height. `sourceListClass` and `targetListClass` style each list container.
- `sourceAriaLabel`, `targetAriaLabel`, `sourceFilterAriaLabel` and `targetFilterAriaLabel` name the listboxes and filter boxes, falling back to the header and placeholder.
- Keyboard: Shift+ArrowUp/Down, Shift+Space, Ctrl+Shift+Home/End and Ctrl+A (Meta on macOS) for range and select-all selection.
- The docs page gains `EXAMPLES` with Basic, Drag drop, Filter, Reorder, Disabled and Accessibility sections, each with English prose, a live demo and a code block, and an E2E spec.

## Scope

### In scope

- `PickListComponent` changes above, with Jest tests first, TSDoc (the "predicate, not a field-name `filterBy`" note is rewritten), exported event types in a new `pick-list.types.ts` from `public-api.ts`, and `.changeset/pick-list-parity.md` (`minor`, `@medra.dev/ui`).
- `pick-list.page.ts`, its `demos/pick-list-*.demo.{ts,html}` and `content/docs/pick-list-*.txt`, rewritten to the `EXAMPLES` pattern, with the existing demos re-homed under `example-*` IDs.
- `e2e/site/pick-list-docs.spec.ts` covering every section, TOC links, interactions and zero console/hydration errors.

### Out of scope

- Checkbox selection, `metaKeySelection` and the named templates (`#item`, `#sourceItem`, `#targetItem`, headers, filters, empty messages, move icons) — the follow-up change `enhance-pick-list-templates`.
- `trackBy`, `sourceTrackBy` and `targetTrackBy` — `dataKey` drives tracking; without it items are tracked by identity, as today.
- `buttonProps` and the eight `*ButtonProps` inputs — PrimeNG button pass-through; the labels and, in the follow-up change, icon templates cover customization.
- `responsive` and `breakpoint` — the layout already stacks below Tailwind's `md` breakpoint; a runtime breakpoint would need `matchMedia` for no new capability.
- `autoOptionFocus` and `tabindex` — the lists use a roving tabindex whose tab stop is already the first (or last active) option.
- The number and date match modes (`lt`, `between`, `dateIs`, …) — the filter box takes free text.
- `filterBy` nested paths (such as `'team.name'`) — plain property names only; `filterPredicate` covers the rest.
- Pass Through, `style`, `sourceStyle`, `targetStyle`, Styled/Unstyled and design-token (`dt`) inputs — not applicable by nature; `class`, `sourceListClass` and `targetListClass` replace the style inputs.

## Track

**Track:** full
**Rationale:** Adds public inputs, outputs and event types to `PickListComponent` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** UI-only filtering, selection and reordering of consumer-provided data in memory; no authentication, sensitive data, new external input beyond the existing filter boxes, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `form-selection-lists` | modified | SEL-024, SEL-028, SEL-029, SEL-030, SEL-031, SEL-032 |

## Impact

- **Code:** `projects/medra/ui/src/lib/pick-list/**`, `projects/medra/ui/src/public-api.ts`, `.changeset/pick-list-parity.md`, `projects/site/src/app/pages/docs/components/pick-list.page.ts`, `demos/pick-list-*`, `content/docs/pick-list-*.txt`, `e2e/site/pick-list-docs.spec.ts`.
- **Interfaces:** New `PickListComponent` inputs (`filterBy`, `filterMatchMode`, `filterLocale`, `emptyFilterLabel`, `disabled`, `sourceItemDisabled`, `targetItemDisabled`, `dataKey`, `scrollHeight`, `sourceListClass`, `targetListClass`, `sourceAriaLabel`, `targetAriaLabel`, `sourceFilterAriaLabel`, `targetFilterAriaLabel`), new outputs (`sourceFilter`, `targetFilter`, `sourceReorder`, `targetReorder`, `sourceSelect`, `targetSelect`, `listFocus`, `listBlur`) and the `PickListFilterEvent` type. Existing inputs and outputs keep their behavior.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
