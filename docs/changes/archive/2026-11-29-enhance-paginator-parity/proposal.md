# Proposal: enhance-paginator-parity

## Why

Developers reading `/docs/components/paginator` see three unindexed demos with no `EXAMPLES` list, no "On this page" index and no E2E coverage, and several common paginator scenarios cannot be built at all. `PaginatorComponent` cannot hide the page-number buttons, host custom content around its controls, swap its icons, jump to a page from a list, show all rows, format numbers for a locale, or customize its page-size dropdown, and it does not announce the page report to screen readers. Closing these gaps brings the component and its page to the same coverage as the other parity-reviewed components.

## What Changes

- `showPageLinks` (default `true`) hides the page-number buttons while keeping the other controls.
- The page report becomes a polite live region, so assistive technology announces page changes.
- `<ng-template #start let-state>` and `<ng-template #end let-state>` render consumer content before and after the controls, with the current `{ first, rows, page, pageCount }` as context.
- `firstPageIcon`, `previousPageIcon`, `nextPageIcon` and `lastPageIcon` inputs replace the default navigation icons.
- The page-size select becomes a `med-select`, and a new opt-in `showJumpToPageDropdown` adds a `med-select` listing every page. Both accept `dropdownScrollHeight`, `appendTo` and `dropdownIcon`, plus option templates `#rowsPerPageOption` and `#jumpToPageOption`.
- `rowsPerPageOptions` accepts a `{ showAll: label }` entry that sets `rows` to `totalRecords`.
- `locale` formats page numbers and report numbers with `Intl.NumberFormat`; unset, output is unchanged.
- The docs page gains `EXAMPLES` with Basic, Rows per page, First/last and jump to page, Page links, Current page report, Template, Icons, Images, Localization and Accessibility sections, each with English prose, a live demo and a code block.

## Scope

### In scope

- `PaginatorComponent` changes above, with Jest tests first, TSDoc, `public-api.ts` exports and `.changeset/paginator-parity.md` (`minor`, `@medra.dev/ui`); the TSDoc "no dropdown variant" and "plain native select" notes are rewritten.
- Updating DataTable, DataView and TreeTable unit tests and the site E2E specs that drive the paginator's native `<select>`, so they operate the `med-select` instead; no behavior change in those components.
- `paginator.page.ts`, its `demos/paginator-*.demo.{ts,html}` and `content/docs/paginator-*.txt`, rewritten to the `EXAMPLES` pattern, with the existing demos re-homed under `example-*` IDs.
- `e2e/site/paginator-docs.spec.ts` covering every section, TOC links, interactions and zero console/hydration errors.

### Out of scope

- Pinned first/last page plus ellipsis window — not a PrimeNG feature; stays the documented v1 reduction.
- Changing the roving-tabindex toolbar into PrimeNG's Tab-per-button model — the toolbar pattern is an existing, specified accessibility decision (NAV-022).
- Pass Through, Styled/Unstyled and design-token (`dt`) inputs — not applicable by nature.
- DataTable, TreeTable and DataView forwarding of the new inputs — they keep working unchanged; forwarding belongs to their own parity changes.

## Track

**Track:** full
**Rationale:** Adds public inputs and content templates to `PaginatorComponent` and swaps its page-size control for `med-select` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** UI-only rendering and navigation state; no authentication, sensitive data, new external input beyond existing numeric and select controls, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `menus-and-navigation` | modified | NAV-026, NAV-027, NAV-028, NAV-029, NAV-030, NAV-031, NAV-032, NAV-033 |

## Impact

- **Code:** `projects/medra/ui/src/lib/paginator/**`, `projects/medra/ui/src/public-api.ts`, `.changeset/paginator-parity.md`, paginator-related specs in `data-table/`, `data-view/`, `tree-table/`, `e2e/site/data-table-*.spec.ts`, `projects/site/src/app/pages/docs/components/paginator.page.ts`, `demos/paginator-*`, `content/docs/paginator-*.txt`, `e2e/site/paginator-docs.spec.ts`.
- **Interfaces:** New `PaginatorComponent` inputs (`showPageLinks`, four icon inputs, `showJumpToPageDropdown`, `dropdownScrollHeight`, `appendTo`, `dropdownIcon`, `locale`), widened `rowsPerPageOptions` type, `#start`/`#end`/`#rowsPerPageOption`/`#jumpToPageOption` templates; the page-size control's DOM changes from a native `<select>` to `med-select` (same accessible name).
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
