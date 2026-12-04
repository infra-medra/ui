# Plan: enhance-data-view-parity

## Summary

All library work stays in `projects/medra/ui/src/lib/data-view/data-view.component.ts`, which keeps its standalone, OnPush, signal-first shape, plus a small `data-view.types.ts` for the exported event and context types. The pipeline stays `value → filteredItems → sortedItems → pagedItems`: `filteredItems` gains the `filterBy`/`filterLocale` branch (DAT-071) behind `filterPredicate`, and `sortedItems` gains a `sortField`/`sortOrder` comparator (DAT-070) behind `sortComparator`; both are skipped in lazy mode (DAT-012). The embedded paginator is rendered from one `ng-template` used at the top, the bottom or both (DAT-072), so both instances share the same `first`/`rows` models and forward the new inputs and templates. `layout` becomes a `model()` and the header/footer context gains `layout` and `changeLayout` (DAT-011). `#list`/`#grid` page templates and `#loadingIcon` are new named `contentChild`s; `#item` becomes optional (DAT-011, DAT-012). The lazy effect builds one `DataViewLazyLoadEvent` from page, size, sort and search text, resetting `first` to 0 when sort or search changes so a single event is emitted per change (DAT-074). The docs page is rebuilt to the `EXAMPLES` pattern with nine sections and an E2E spec (DAT-073). A `minor` changeset records the new public API.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only `DataViewComponent` and standalone demo components change. They use `input()`, `model()`, `output()`, `computed()`, `contentChild()`, `linkedSignal()` and `effect()`; no NgModule. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | `gridClass` and `paginatorClass` are merged through `mergeClasses`; no new raw colors. Demo markup uses surface/brand tokens with `dark:` variants. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | The paginator dropdowns stay `med-select` (shared OverlayService); icons render through `med-icon`; the Layout demo uses `med-select-button`; the Loading demo uses `med-skeleton`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | DataView is not a form field; its search box is an internal `medInputText` without a form binding, as today. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | Every DataView scenario maps to Jest in the red task T001, before T003–T006; the scenarios added after verify review r1 (DAT-011.S4, DAT-072.S4–S6, DAT-074.S2) map to the red task T008, before T009. DAT-073.S1 maps to the red Playwright task T002 before T007. Grid/list classes are asserted as classes in Jest; the real layout of each docs demo is exercised by the Playwright spec. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility". The search box keeps its `aria-label` (asserted in DAT-071 tests); both paginators keep the toolbar semantics of NAV-022 and get distinct accessible names when `paginatorPosition` is `'both'` (asserted in DAT-072.S1); the Layout demo's `med-select-button` has an accessible group label and per-option labels (asserted in the E2E). |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Datasets (recipes), demos and prose are written from scratch in English; icons are Heroicons names already in the catalog. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | New strings are the paginator accessible names `paginatorAriaLabel` ("Pagination"), `topPaginatorAriaLabel` ("Pagination, top") and `bottomPaginatorAriaLabel` ("Pagination, bottom"), each an input. The paginator's own strings, newly reachable through DataView, are overridable through the forwarded `paginatorPreviousLabel`, `paginatorNextLabel`, `paginatorFirstPageLabel`, `paginatorLastPageLabel`, `paginatorPageLabel`, `paginatorRowsPerPageLabel`, `paginatorJumpToPageLabel` and `paginatorSummaryLabelTemplate` inputs, which keep the paginator's English defaults (asserted in DAT-072.S5); existing `emptyLabel`, `loadingLabel` and `filterPlaceholder` stay. No service is added. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/data-view-parity.md` is `minor`; every change is additive or widening. Peer ranges are untouched. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | Each scenario test sets exactly its Given inputs and asserts every Then/And line; DAT-072.S1 relies on the default `alwaysShowPaginator`, DAT-071.S1 on the unset `filterLocale`. The two existing scenario tests (DAT-011.S1, DAT-012.S1) are tagged without changing their assertions. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/data-view` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/data-view-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)

| Scenario | Level | Test location |
|---|---|---|
| `DAT-011.S1` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` (existing, tagged) |
| `DAT-011.S2` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` |
| `DAT-011.S3` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` |
| `DAT-012.S1` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` (existing, tagged) |
| `DAT-012.S2` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` |
| `DAT-012.S3` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` |
| `DAT-070.S1` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` |
| `DAT-070.S2` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` |
| `DAT-070.S3` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` |
| `DAT-071.S1` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` |
| `DAT-071.S2` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` |
| `DAT-072.S1` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` |
| `DAT-072.S2` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` |
| `DAT-072.S3` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` |
| `DAT-073.S1` | e2e | `e2e/site/data-view-docs.spec.ts` |
| `DAT-074.S1` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` |
| `DAT-011.S4` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` |
| `DAT-072.S4` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` |
| `DAT-072.S5` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` |
| `DAT-072.S6` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` |
| `DAT-074.S2` | unit | `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts` |

## Accessibility

- **Search box:** native `type="search"` input with `aria-label` from `filterPlaceholder`, unchanged; it is shown for `filterBy` too.
- **Paginator:** each embedded paginator keeps NAV-022's labelled navigation and roving-tabindex toolbar. A single paginator is named by `paginatorAriaLabel` (default "Pagination"); with `paginatorPosition` `'both'` the two are named by `topPaginatorAriaLabel` and `bottomPaginatorAriaLabel` (defaults "Pagination, top"/"Pagination, bottom"), so the landmarks stay distinguishable.
- **Layout switcher (docs):** a `med-select-button` with an accessible group name and one labelled option per layout, operated with Tab and Space/Enter as that component already specifies; the Accessibility section documents that DataView itself adds no roles and that the switcher's labels are the consumer's.
- **Loading:** the loading row keeps its visible `loadingLabel`; a `#loadingIcon` replaces only the decorative icon.

## Decisions

### D-01: `sortField` as a plain property name with a built-in comparator

**Choice:** `sortField: string | null` reads `item[sortField]`; the comparator orders strings with `localeCompare`, numbers and `Date`s numerically, and puts `null`/`undefined` last regardless of `sortOrder`. `sortComparator`, when set, wins.
**Alternatives:** `keyof T` typing (breaks for consumers whose `T` is `unknown` or a union, and cannot be checked through a template binding); nested paths (out of scope).
**Rationale:** Matches the PrimeNG Sorting scenario while keeping the existing type-safe comparator for anything more specific.

### D-02: One paginator template rendered in up to two places

**Choice:** The paginator markup lives in a local `<ng-template #paginatorTpl let-position>` rendered above and/or below the items; both instances bind the same `first`/`pageSize` models.
**Alternatives:** Two independent paginator blocks (duplicated bindings that drift); a wrapper component (new internal API for markup reuse).
**Rationale:** One source of bindings, so both paginators always agree (DAT-072.S1).

### D-03: Forwarding consumer templates into the embedded paginator

**Choice:** Inside the embedded `<med-paginator>`, declare `<ng-template #start>`/`#end`/`#rowsPerPageOption` only when the consumer projected `#paginatorStart`/`#paginatorEnd`/`#paginatorDropdownItem` (`@if`), each rendering the consumer template with the paginator's context.
**Alternatives:** Always declaring the forwarding templates (the paginator would render empty start/end wrappers).
**Rationale:** The paginator's own `contentChild` queries see templates declared in its content, including inside `@if` blocks, so consumer templates reach it without a new paginator API.

### D-04: Lazy events without duplicates

**Choice:** One effect tracks `first`, `pageSize`, `sortField`, `sortOrder` and the search text. When sort or search changes and `first` is not 0, it resets `first` to 0 and returns; the rerun caused by that reset emits the single event.
**Alternatives:** Separate effects per source (two events for one user action).
**Rationale:** Meets DAT-074.S1 and keeps one network request per user action.

### D-05: Page templates inside a class-carrying wrapper

**Choice:** `#list`/`#grid` output renders inside a `div` carrying only `class` and, in grid layout, `gridClass`; the built-in list/grid classes are left out because the page template owns its layout.
**Alternatives:** Rendering the page template inside the built-in grid container (the consumer's single root would fill one grid cell); dropping both classes (verify review r1 F-01: the inputs were silently ignored).
**Rationale:** Keeps `class` and `gridClass` meaningful in every rendering path without fighting the consumer's own layout.

### D-06: Paginator visibility with a larger chosen page size

**Choice:** With `alwaysShowPaginator` false, the paginator hides only when the total fits within both `rows` and the page size in effect.
**Alternatives:** Comparing with the page size in effect only (choosing "All" unmounts the paginator and the user cannot return, verify review r1 F-04); comparing with `rows` only (a smaller chosen page size would still hide a multi-page paginator).
**Rationale:** The paginator stays reachable whenever paging is meaningful at either size.
