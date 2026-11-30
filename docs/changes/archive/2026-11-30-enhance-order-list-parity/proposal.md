# Proposal: enhance-order-list-parity

## Why

Developers reading `/docs/components/order-list` see a single unindexed demo with no `EXAMPLES` list, no "On this page" index and no E2E coverage, and several common OrderList scenarios cannot be built. `OrderListComponent` filters by one property with a fixed "contains" match, cannot disable single items, loses the selection when the consumer replaces its items with fresh objects, has a fixed list height and a fixed controls side, and names its listbox only through the visible header. Keyboard users can only toggle one option at a time, with no range or select-all keys. Consumers cannot react to reordering, filtering or focus, nor clear the filter from code. Two defects also show up while a filter query is active: a drag moves the item at the filtered index of the full list instead of the dragged item, and ArrowUp/ArrowDown/End count hidden items, so focus can land past the last visible option. Closing these gaps brings the component and its page to the coverage of the other parity-reviewed components. Checkbox selection, `metaKeySelection` and the named templates follow in a separate change, `enhance-order-list-templates`.

## What Changes

- `filterBy` accepts property names as an array or a comma-separated string, with `filterMatchMode` (the six text modes of `SelectFilterMatchMode`, `'contains'` default) and `filterLocale`, matching as Select and PickList do. `emptyFilterLabel` ("No results found") replaces `emptyLabel` while a query hides every item. `filterAriaLabel` names the filter box, falling back to `filterPlaceholder`. New output `filter` (`{ query, value }`) and public method `resetFilter()`.
- While a query is active, a drag moves the dragged item to the drop target's position in `value`, and the roving keys move only across the visible options.
- `itemDisabled` disables single items. `disabled` also disables the filter box.
- `dataKey` compares and tracks items by a property. `scrollHeight` (default `'18rem'`, today's fixed height) sets the list height. `listClass` styles the list container. `controlsPosition` (`'left'` default, `'right'`) places the move buttons.
- `ariaLabel` (falls back to `header`) and `ariaLabelledBy` name the listbox.
- Keyboard: Shift+ArrowUp/Down, Shift+Space, Ctrl+Shift+Home/End and Ctrl+A (Meta on macOS) for range and select-all selection.
- New outputs `reorder` (moved items), `listFocus` and `listBlur` (`FocusEvent`). The existing `selection` model keeps reporting selection changes through `selectionChange`.
- The docs page gains `EXAMPLES` with Basic, Drag drop, Filter, Disabled and Accessibility sections, each with English prose, a live demo and a code block, and an E2E spec.

## Scope

### In scope

- `OrderListComponent` changes above, with Jest tests first, TSDoc, the exported `OrderListFilterEvent` type in a new `order-list.types.ts` from `public-api.ts`, and `.changeset/order-list-parity.md` (`minor`, `@medra.dev/ui`).
- `order-list.page.ts`, its `demos/order-list-*.demo.{ts,html}` and `content/docs/order-list-*.txt`, rewritten to the `EXAMPLES` pattern, with the existing basic demo re-homed under `example-basic` and its disable toggle moved to the Disabled section.
- `e2e/site/order-list-docs.spec.ts` covering every section, TOC links, interactions and zero console/hydration errors.

### Out of scope

- Checkbox selection, `metaKeySelection` and the named templates (`#item`, `#header`, `#filter`, `#empty`, `#emptyFilter`, move icons) — the follow-up change `enhance-order-list-templates`.
- `trackBy` — `dataKey` drives tracking; without it items are tracked by identity, as today.
- `buttonProps` and the four `*ButtonProps` inputs — PrimeNG button pass-through; the labels are inputs and, in the follow-up change, icon templates cover customization.
- `responsive` and `breakpoint` — the layout already stacks below Tailwind's `md` breakpoint; a runtime breakpoint would need `matchMedia` for no new capability.
- `autoOptionFocus` and `tabindex` — the list uses a roving tabindex whose tab stop is already the first (or last active) option.
- The `filtericon` template — the filter box has no built-in icon; a `#filter` template in the follow-up change can include one.
- The number and date match modes (`lt`, `between`, `dateIs`, …) and nested `filterBy` paths — the filter box takes free text and plain property names.
- Pass Through, `style`, `listStyle`, Styled/Unstyled and design-token (`dt`) inputs — not applicable by nature; `class` and `listClass` replace the style inputs.

## Track

**Track:** full
**Rationale:** Adds public inputs, outputs, a method and an event type to `OrderListComponent` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** UI-only filtering, selection and reordering of consumer-provided data in memory; no authentication, sensitive data, new external input beyond the existing filter box, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `form-selection-lists` | modified | SEL-022, SEL-037, SEL-038, SEL-039, SEL-040, SEL-041 |

## Impact

- **Code:** `projects/medra/ui/src/lib/order-list/**`, `projects/medra/ui/src/public-api.ts`, `.changeset/order-list-parity.md`, `projects/site/src/app/pages/docs/components/order-list.page.ts`, `demos/order-list-*`, `content/docs/order-list-*.txt`, `e2e/site/order-list-docs.spec.ts`.
- **Interfaces:** New `OrderListComponent` inputs (`filterMatchMode`, `filterLocale`, `emptyFilterLabel`, `filterAriaLabel`, `itemDisabled`, `dataKey`, `scrollHeight`, `listClass`, `controlsPosition`, `ariaLabel`, `ariaLabelledBy`), `filterBy` widened to `readonly string[] | string | null`, new outputs (`filter`, `reorder`, `listFocus`, `listBlur`), the public `resetFilter()` method and the `OrderListFilterEvent` type. Existing inputs and outputs keep their behavior.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
