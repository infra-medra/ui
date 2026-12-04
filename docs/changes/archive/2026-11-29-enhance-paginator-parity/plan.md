# Plan: enhance-paginator-parity

## Summary

All library work stays in `projects/medra/ui/src/lib/paginator/paginator.component.ts`, which keeps its standalone, OnPush, signal-first shape. New signal inputs cover page-link visibility (NAV-026), navigation icons (NAV-028), the jump-to-page dropdown (NAV-029), show-all page size (NAV-030), locale formatting (NAV-031) and dropdown forwarding (NAV-033). New `contentChild` templates cover `#start`/`#end` (NAV-027) and the two option templates (NAV-033). The native page-size `<select>` is replaced by `med-select`, driven by `FormControl`s through `ReactiveFormsModule`, which is the same embedding pattern `DataTable` already uses for its filter menus. The docs page is rebuilt to the `EXAMPLES` pattern with ten sections and an E2E spec (NAV-032). Consumer tests that drove the old native select are moved to `med-select` without behavior changes. A `minor` changeset records the new public API.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only `PaginatorComponent` and standalone demo components change. They use `input()`, `model()`, `computed()`, `contentChild()` and `effect()`. `ReactiveFormsModule` is imported as a dependency, as `DataTable` already does; no NgModule is declared. Tests run zoneless-compatible `fixture.detectChanges()`/`whenStable()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | The new dropdowns reuse `med-select` styling (`size="sm"`), and the icons reuse `medButton` + `med-icon`. The jump input keeps its existing surface tokens with `dark:` variants. No new raw colors. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | Both dropdowns are `med-select`, which already uses the shared OverlayService. Every icon, including `dropdownIcon` through `#triggerIcon`, renders via `med-icon`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | `med-paginator` is a navigation control, not a form field. It consumes `med-select` through its existing CVA, so `rows`/`first` stay `model()`s. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | Test Strategy maps every scenario to Jest. Tasks will order the red `[TEST]` tasks T001/T002 first. NAV-032.S1 gets a Playwright check of every docs demo; NAV-033.S2 (scroll height and dropdown icon) is covered only in Jest, where `dropdownScrollHeight` is asserted on the forwarded `med-select` list height with a faked jsdom layout, because the pixel height is computed from `med-select`'s own row-height math rather than from CSS layout. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility". The toolbar roving order without page links is tested in NAV-026.S1. The summary gets `aria-live="polite"` (NAV-026.S2). The dropdowns keep combobox semantics and labels from `med-select` (NAV-029.S1, NAV-033.S1). The E2E checks focus and keyboard on the docs demos. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demos, datasets and prose are written from scratch in English. The icons are Heroicons names already in the catalog. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | The show-all label comes from the `{ showAll: label }` entry. The dropdowns reuse `rowsPerPageLabel`/`jumpToPageLabel`. `locale` only drives `Intl.NumberFormat`. No service is added. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/paginator-parity.md` is `minor`. Peer ranges are untouched. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | Each scenario test sets exactly its Given inputs and asserts every Then/And line. NAV-026.S2 and NAV-031 leave the other defaults unset. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/paginator` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/paginator-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)

| Scenario | Level | Test location |
|---|---|---|
| `NAV-026.S1` | unit | `projects/medra/ui/src/lib/paginator/paginator.component.spec.ts` |
| `NAV-026.S2` | unit | `projects/medra/ui/src/lib/paginator/paginator.component.spec.ts` |
| `NAV-027.S1` | unit | `projects/medra/ui/src/lib/paginator/paginator.component.spec.ts` |
| `NAV-028.S1` | unit | `projects/medra/ui/src/lib/paginator/paginator.component.spec.ts` |
| `NAV-029.S1` | unit | `projects/medra/ui/src/lib/paginator/paginator.component.spec.ts` |
| `NAV-030.S1` | unit | `projects/medra/ui/src/lib/paginator/paginator.component.spec.ts` |
| `NAV-031.S1` | unit | `projects/medra/ui/src/lib/paginator/paginator.component.spec.ts` |
| `NAV-033.S1` | unit | `projects/medra/ui/src/lib/paginator/paginator.component.spec.ts` |
| `NAV-033.S2` | unit | `projects/medra/ui/src/lib/paginator/paginator.component.spec.ts` |
| `NAV-032.S1` | e2e | `e2e/site/paginator-docs.spec.ts` |

Regression: existing NAV-021/NAV-022 tests in the same spec (page-size change, jump clamp, roving toolbar) are kept and adapted to `med-select`. Paginator-select tests in `data-table.component.spec.ts`, `data-table-persisted-state.spec.ts`, `data-view.component.spec.ts`, `tree-table.component.spec.ts` and `e2e/site/data-table-{pagination,state}.spec.ts` are adapted to open the `med-select` and pick an option. The sort-bar `<select>` in the responsive-stack specs is unrelated and stays.

## Architecture

- **Page-size dropdown:** `<med-select size="sm" [options]="rowsPerPageSelectOptions()" [formControl]="rowsControl" [ariaLabel]="rowsPerPageLabel()" [scrollHeight]="dropdownScrollHeight()" [appendTo]="appendTo()">`. Options are normalized to `SelectOption<number | 'all'>`, with the show-all entry valued `'all'`. An `effect()` writes `rows()` into the control with `emitEvent: false`, as `'all'` while `rows() === totalRecords()`, which satisfies the NAV-030 sticky selection. `valueChanges` routes to the existing page-size handler, which resolves `'all'` to `totalRecords()`.
- **Jump dropdown:** a second `med-select` over `pageOptions()` (`{ label: formatted page + 1, value: page }`) with a `jumpControl` that is kept in sync with `currentPage()` the same way and navigates through `goToPage()`.
- **Templates through `med-select`:** inside each `med-select` the paginator renders its own `#option`/`#value` and `#triggerIcon` templates. These delegate to the consumer's `rowsPerPageOption`/`jumpToPageOption` template via `NgTemplateOutlet` with `{ $implicit: { label, value } }`, or fall back to the label, and render `<med-icon [name]="dropdownIcon()">`.
- **Page links:** with `showPageLinks` false, `visiblePages` stays computed but the template skips it, and `pageSlotOffset`/`nextButtonSlot` use a zero-length page slot range, so the roving logic stays unchanged.
- **Start/end:** `contentChild('start'|'end', { read: TemplateRef })` render first and last inside `<nav>` with a `computed` state context.
- **Locale:** a `computed` `Intl.NumberFormat` (null when `locale` is unset). A single `formatNumber()` is used by page buttons, the summary placeholders, the default summary label and the jump options; without a locale it returns `String(n)`.

## Accessibility

- The toolbar keeps `role="toolbar"` with a roving tabindex. Without page links it holds only First/Prev/Next/Last, with ArrowLeft/Right/Home/End unchanged.
- The summary `<span>` gets `aria-live="polite"`, and its text only changes on navigation.
- The dropdowns are `med-select` comboboxes named by `rowsPerPageLabel`/`jumpToPageLabel`, and use its existing keyboard and focus ring. They sit outside the toolbar like the jump input.
- Custom icons do not change `aria-label`s. Icons stay decorative inside labelled buttons.

## Decisions

### D-01: Embed `med-select` through `FormControl`

**Choice:** Each dropdown binds a private `FormControl` with `ReactiveFormsModule`. `effect()` pushes signal state in, and `valueChanges` pushes user choices out.
**Alternatives:** Keep the native `<select>` (rejected at the proposal gate); `FormsModule`/`ngModel`; add a public `value` model to `med-select`.
**Rationale:** `med-select` exposes its value only through its CVA. `DataTable` already embeds it with `[formControl]`, so this adds no new pattern, and changing `med-select`'s public API is outside this change's scope.

### D-02: Reverse "no jump-to-page dropdown variant"

**Choice:** Add `showJumpToPageDropdown` as opt-in (default false), next to the number input. The TSDoc is updated to say the input is preferred for large page counts.
**Alternatives:** Keep the input only, as the previous TSDoc decided.
**Rationale:** Approved at the proposal gate for PrimeNG parity and for the one-item-per-page (Images) layout. `med-select` virtualization and filter make long lists usable, which removes the original scaling objection.

### D-03: Show-all as a sentinel option value

**Choice:** A `{ showAll: label }` entry maps to option value `'all'`, which resolves to `totalRecords()` when chosen and is shown as selected while `rows() === totalRecords()`.
**Alternatives:** Store `rows = Infinity`; add a separate `showAll` boolean input.
**Rationale:** `rows` stays a finite number for every consumer (DataTable/DataView slice with it), and the entry shape matches the approved delta.

### D-04: Icons as name inputs, not templates

**Choice:** `firstPageIcon`/`previousPageIcon`/`nextPageIcon`/`lastPageIcon`/`dropdownIcon` are Heroicons name strings with chevron defaults.
**Alternatives:** PrimeNG-style `ng-template` slots per icon.
**Rationale:** This is the established MedraUi pattern (`SplitButton.dropdownIcon`, `DataView.loadingIcon`), and it keeps every icon on the shared wrapper (Article III).
