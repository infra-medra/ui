# Archive

| # | Date | Change | Capabilities | Requirements | Why |
|---|---|---|---|---|---|
| 1 | 2026-11-19 | automate-medra-ui-versioning-and-release | release-versioning | +REL-001 +REL-002 +REL-003 +REL-004 +REL-005 +REL-006 +REL-007 +REL-008 +REL-009 | Maintainers of `@medra/ui` have no automated way to version and publish it, and the package sits at `0.1.0` while it ... |
| 2 | 2026-11-20 | document-existing-data-table-features | data-display | +DAT-024 | People adopting `@medra.dev/ui` can read about only 5 of the DataTable features on its docs page, although the compon... |
| 3 | 2026-11-20 | extend-data-table-appearance-and-selection | data-display | +DAT-025 +DAT-026 ~DAT-006 ~DAT-024 | People building tables with `med-data-table` cannot change its density, draw grid lines, stripe rows, offer radio-but... |
| 4 | 2026-11-20 | extend-data-table-keyboard-navigation-to-multiple-selection | data-display | ~DAT-026 | Keyboard users of a `med-data-table` with `selectionMode="multiple"` can only reach a row through its checkbox, so th... |
| 5 | 2026-11-20 | extend-data-table-sorting-and-pagination | data-display | ~DAT-002 ~DAT-005 | People building a `med-data-table` cannot tell from the docs that a table can start sorted or that its page can be se... |
| 6 | 2026-11-20 | document-row-identity-and-row-labels | data-display | +DAT-027 ~DAT-024 | Developers building a `med-data-table` cannot learn from the docs or the spec that rows can be named for screen reade... |
| 7 | 2026-11-20 | add-data-table-frozen-columns-rows-and-scroll | data-display | +DAT-028 +DAT-029 +DAT-030 ~DAT-024 | People building wide or tall tables with `med-data-table` cannot keep a key column or a summary row in view while the... |
| 8 | 2026-11-20 | add-data-table-resize-modes-visibility-groups | data-display | +DAT-031 +DAT-032 +DAT-033 ~DAT-001 ~DAT-009 ~DAT-010 ~DAT-024 | People building tables with `med-data-table` cannot choose how a column resize affects the rest of the table, cannot ... |
| 9 | 2026-11-20 | add-data-table-column-reorder | data-display | +DAT-034 ~DAT-024 | People building tables with `med-data-table` cannot let their users rearrange columns: the order is fixed by the temp... |
| 10 | 2026-11-20 | add-data-table-row-editing-and-group-modes | data-display | +DAT-035 +DAT-036 +DAT-037 ~DAT-008 ~DAT-010 ~DAT-024 | People building tables with `med-data-table` can edit only one cell at a time, only by double-clicking it, and can gr... |
| 11 | 2026-11-21 | add-data-table-column-filters | data-display | +DAT-038 +DAT-039 ~DAT-004 ~DAT-007 ~DAT-009 ~DAT-010 ~DAT-024 | People building tables with `med-data-table` can search only across all columns at once, so they cannot narrow a tabl... |
| 12 | 2026-11-22 | add-data-table-slots-and-skeleton | data-display | +DAT-040 +DAT-041 +DAT-042 ~DAT-007 ~DAT-024 | Applications using `<med-data-table>` currently have no way to render a table-level caption bar, a bottom summary bar... |
| 13 | 2026-11-22 | add-data-table-cell-selection-and-context-menu | data-display | +DAT-043 +DAT-044 +DAT-045 ~DAT-024 | Applications using `<med-data-table>` currently can only select entire rows, apply conditional classes at the row lev... |
| 14 | 2026-11-23 | add-data-table-virtual-scroll | data-display | +DAT-046 +DAT-047 +DAT-048 ~DAT-007 ~DAT-024 | Applications that show thousands of rows in `<med-data-table>` must either page them or render one DOM row per item, ... |
| 15 | 2026-11-23 | add-data-table-pagination-options | data-display | +DAT-049 ~DAT-024 | Applications that paginate a `<med-data-table>` cannot place the paginator above the table, change its "Showing X-Y o... |
| 16 | 2026-11-23 | add-data-table-responsive-stack | data-display | +DAT-050 +DAT-051 +DAT-052 ~DAT-024 | Applications that show a `<med-data-table>` on phones and narrow panes can only let it scroll sideways, so a user mus... |
| 17 | 2026-11-23 | add-data-table-column-templates-and-custom-sort | data-display | +DAT-053 +DAT-054 +DAT-055 ~DAT-033 ~DAT-024 | Applications using `<med-data-table>` cannot put anything but plain text in a column header, cannot show a per-column... |
| 18 | 2026-11-23 | persist-data-table-extended-state | data-display | +DAT-056 ~DAT-010 ~DAT-024 | Users of a `med-data-table` with a `stateKey` lose their column order, column widths, hidden columns, collapsed row g... |
| 19 | 2026-11-24 | data-table-keyboard-selection | data-display | ~DAT-026 ~DAT-043 | Users working with `<med-data-table>` in keyboard-heavy or spreadsheet-like workflows cannot select row or cell range... |
| 20 | 2026-11-24 | data-table-advanced-filters | data-display | +DAT-057 ~DAT-038 ~DAT-039 | `<med-data-table>` currently limits each column filter to a single rule in a header popover menu and lacks range (`be... |
| 21 | 2026-11-24 | data-table-sorting-columns-csv | data-display | +DAT-058 +DAT-059 ~DAT-003 ~DAT-009 ~DAT-034 ~DAT-055 | `<med-data-table>` currently ignores `removableSort="false"` in `sortMode="multiple"`, blocks reordering columns acro... |
| 22 | 2026-11-24 | data-table-responsive-stack-enhancements | data-display | +DAT-060 ~DAT-050 | When `<med-data-table>` is in `responsiveLayout="stack"`, column headers are visually hidden (`sr-only`) and non-inte... |
| 23 | 2026-11-24 | data-table-virtual-variable-height | data-display | +DAT-061 | `<med-data-table>` in `virtualScroll` mode currently enforces a uniform `virtualScrollItemSize` pixel height on every... |
| 24 | 2026-11-24 | data-table-virtual-features | data-display | +DAT-062 | `<med-data-table>` currently disables `#rowexpansion`, `rowGroupMode` (`'subheader'` and `'rowspan'`), `expandableRow... |
| 25 | 2026-11-24 | data-table-virtual-horizontal-columns | data-display | +DAT-063 | `<med-data-table>` currently renders every visible column in `<thead>`, `<tbody>`, and `<tfoot>`, which degrades DOM ... |
| 26 | 2026-11-24 | document-date-picker-parity | date-picker | +DTP-016 | The `/docs/components/date-picker` documentation page currently exposes only 3 examples (`Basic`, `Time selection`, a... |
| 27 | 2026-11-24 | enhance-date-picker-parity | date-picker | +DTP-017 +DTP-018 +DTP-019 +DTP-020 +DTP-021 +DTP-022 +DTP-023 | After documenting the 19 already-implemented DatePicker features in `document-date-picker-parity`, 7 PrimeNG DatePick... |
| 28 | 2026-11-25 | document-input-number-parity | input-number | +INN-001 +INN-002 | `InputNumberComponent` (`projects/medra/ui/src/lib/input-number/input-number.component.ts`) already implements full f... |
| 29 | 2026-11-25 | document-button-parity | button | +BTD-001 | `ButtonDirective` (`projects/medra/ui/src/lib/button/button.directive.ts`) already implements nearly all PrimeNG Butt... |
| 30 | 2026-11-25 | add-button-group | button | +BTD-002 +BTD-003 | In `document-button-parity`, all existing `ButtonDirective` features were documented on `/docs/components/button`, le... |
| 31 | 2026-11-25 | document-input-text-parity | input-text | +ITX-001 | `InputTextDirective` (`projects/medra/ui/src/lib/input-text/input-text.directive.ts`) already supports all core Prime... |
| 32 | 2026-11-25 | document-textarea-parity | textarea | +TXA-001 | `TextareaDirective` (`projects/medra/ui/src/lib/textarea/textarea.directive.ts`) already implements all core PrimeNG ... |
| 33 | 2026-11-25 | document-checkbox-parity | checkbox | +CKB-001 | `CheckboxComponent` (`projects/medra/ui/src/lib/checkbox/checkbox.component.ts`) already implements binary and array-... |
| 34 | 2026-11-25 | document-dialog-parity | dialog | +DLD-001 | `DialogComponent` (`<med-dialog>`) and `DialogService` (`projects/medra/ui/src/lib/dialog/`) already implement declar... |
| 35 | 2026-11-25 | add-dialog-modal | dialog | +DLD-002 +DLD-003 | In `document-dialog-parity`, all existing Dialog capabilities were documented on `/docs/components/dialog`, leaving n... |
| 36 | 2026-11-25 | document-tabs-parity | tabs | +TBD-001 | `TabsComponent` (`<med-tabs>`) and `TabComponent` (`<med-tab>`) (`projects/medra/ui/src/lib/tabs/`) already implement... |
| 37 | 2026-11-25 | add-tab-header-template | tabs | +TBD-002 +TBD-003 | In `document-tabs-parity`, all existing `TabsComponent` and `TabComponent` features were documented on `/docs/compone... |
| 38 | 2026-11-25 | document-radio-button-parity | radio-button | +RDB-001 | `RadioButtonComponent` (`projects/medra/ui/src/lib/radio-button/radio-button.component.ts`) already implements every ... |
| 39 | 2026-11-25 | document-select-button-parity | select-button | +SLB-001 | `SelectButtonComponent` (`projects/medra/ui/src/lib/select-button/select-button.component.ts`) already implements mos... |
| 40 | 2026-11-25 | add-select-button-item-template | select-button | +SLB-002 +SLB-003 +SLB-004 | In `document-select-button-parity`, all existing `SelectButtonComponent` features were documented on `/docs/component... |
| 41 | 2026-11-25 | document-slider-parity | form-choice-inputs, slider | -CHO-012 -CHO-013 -CHO-014 +SLD-001 +SLD-002 +SLD-003 +SLD-004 +SLD-005 | The `/docs/components/slider` page documents only an intro, the basic example and a `Range constraints` block, with n... |
| 41 | 2026-11-26 | document-toggle-switch-parity |  |  | ToggleSwitch documentation (`projects/site/src/app/pages/docs/components/toggle-switch.page.ts`) currently has only t... |
| 42 | 2026-11-26 | add-toggle-switch-handle-template | form-choice-inputs | +CHO-099 | PrimeNG ToggleSwitch supports a `#handle` template (`<ng-template #handle let-checked="checked">`) to customize the t... |
| 43 | 2026-11-26 | document-accordion-parity |  |  | Accordion documentation (`projects/site/src/app/pages/docs/components/accordion.page.ts`) currently has only 4 uninde... |
| 44 | 2026-11-26 | add-accordion-toggleicon-template | content-containers | +CNT-099 | PrimeNG Accordion supports a `#toggleicon` template (`<ng-template #toggleicon let-active="active">`) to customize th... |
| 45 | 2026-11-27 | document-input-otp-parity |  |  | InputOtp documentation (`projects/site/src/app/pages/docs/components/input-otp.page.ts`) currently has only the intro... |
| 46 | 2026-11-27 | document-split-button-parity |  |  | SplitButton documentation (`projects/site/src/app/pages/docs/components/split-button.page.ts`) currently has only Bas... |
| 47 | 2026-11-27 | document-rating-parity |  |  | Rating documentation (`projects/site/src/app/pages/docs/components/rating.page.ts`) currently has only Basic and Half... |
| 48 | 2026-11-27 | document-tree-select-parity |  |  | TreeSelect documentation (`projects/site/src/app/pages/docs/components/tree-select.page.ts`) currently has only Basic... |
| 49 | 2026-11-27 | enhance-tree-select-parity | form-selection-lists | +SEL-025 +SEL-026 +SEL-027 | Change 1 (`document-tree-select-parity`) documented the 12 already-supported PrimeNG sections for `TreeSelect`, leavi... |
| 50 | 2026-11-27 | document-knob-parity |  |  | Knob documentation (`projects/site/src/app/pages/docs/components/knob.page.ts`) currently has only Basic and Custom c... |
| 51 | 2026-11-27 | document-tree-parity |  |  | Tree documentation (`projects/site/src/app/pages/docs/components/tree.page.ts`) currently has only Basic, Filtering a... |
| 52 | 2026-11-27 | enhance-tree-parity | data-display | +DAT-064 +DAT-065 +DAT-066 | Change 1 (`document-tree-parity`) documented the 12 already-supported PrimeNG sections for `Tree`, leaving four Prime... |
| 53 | 2026-11-28 | document-tree-table-parity |  |  | TreeTable documentation (`projects/site/src/app/pages/docs/components/tree-table.page.ts`) currently has only Basic, ... |
| 54 | 2026-11-28 | enhance-galleria-parity | content-containers | +CNT-100 +CNT-101 +CNT-102 | `GalleriaComponent` (`projects/medra/ui/src/lib/galleria/galleria.component.ts`) currently renders full-height `inset... |
| 55 | 2026-11-28 | enhance-tree-table-parity | data-display | +DAT-067 +DAT-068 +DAT-069 | Change 1 (`document-tree-table-parity`) documented the 13 already-supported PrimeNG sections for `TreeTable`, leaving... |
| 57 | 2026-11-29 | enhance-password-parity | form-text-inputs | +TXT-020 +TXT-021 | `/docs/components/password` currently shows only the intro, `Import`, a single unindexed `Basic` demo, and the API ta... |
| 58 | 2026-11-29 | enhance-color-picker-parity | form-choice-inputs | +CHO-100 | `/docs/components/color-picker` currently renders only `Basic` and an unindexed `Format & inline` block without `EXAM... |
| 59 | 2026-11-29 | enhance-file-upload-parity | utilities-and-misc | +UTL-015 | `/docs/components/file-upload` currently renders only `Basic` and an unindexed `Real upload` block without `EXAMPLES`... |
| 60 | 2026-11-29 | enhance-input-chips-parity | form-text-inputs | +TXT-022 | `/docs/components/input-chips` currently renders only `Basic` without `EXAMPLES` or an "On this page" TOC. |
| 61 | 2026-11-29 | enhance-editor-parity | utilities-and-misc | +UTL-016 +UTL-017 | `/docs/components/editor` currently renders only `Basic` without `EXAMPLES` or an "On this page" TOC. |
| 62 | 2026-11-29 | enhance-toggle-button-parity | form-choice-inputs | +CHO-101 | `/docs/components/toggle-button` currently renders only `Basic` without `EXAMPLES` or an "On this page" TOC. |
| 63 | 2026-11-29 | document-input-group-parity |  |  | `/docs/components/input-group` currently renders only an unindexed `Basic` demo without `EXAMPLES` or an "On this pag... |
| 64 | 2026-11-29 | document-float-label-parity |  |  | `/docs/components/float-label` currently renders only an unindexed `Basic` demo without `EXAMPLES` or an "On this pag... |
| 65 | 2026-11-29 | document-ifta-label-parity |  |  | `/docs/components/ifta-label` currently renders only an unindexed `Basic` demo without `EXAMPLES` or an "On this page... |
| 66 | 2026-11-29 | document-icon-field-parity |  |  | `/docs/components/icon-field` currently renders only an unindexed `Basic` demo without `EXAMPLES` or an "On this page... |
| 67 | 2026-11-29 | enhance-paginator-parity | menus-and-navigation | +NAV-026 +NAV-027 +NAV-028 +NAV-029 +NAV-030 +NAV-031 +NAV-032 +NAV-033 | Developers reading `/docs/components/paginator` see three unindexed demos with no `EXAMPLES` list, no "On this page" ... |
| 68 | 2026-11-29 | fix-site-ssr-server-mode |  |  | The docs site's prerender logs `ReferenceError: ResizeObserver is not defined` because its server bundle is built as ... |
| 69 | 2026-11-29 | fix-tree-table-spec-types |  |  | Type-checking the library's specs (`npx tsc -p projects/medra/ui/tsconfig.spec.json --noEmit`) fails with six errors ... |
| 70 | 2026-11-29 | fix-context-menu-ssr | menus-and-navigation | ~NAV-010 | Apps that server-render a page with a global context menu (`[medContextMenu]` with `global`) get `ReferenceError: doc... |
| 71 | 2026-11-29 | fix-ssr-browser-globals | content-containers, feedback-and-status, utilities-and-misc | ~CNT-015 ~CNT-016 ~FBK-002 +UTL-018 | Effects run on the server too. |
| 72 | 2026-11-29 | enhance-data-view-parity | data-display | +DAT-070 +DAT-071 +DAT-072 +DAT-073 +DAT-074 ~DAT-011 ~DAT-012 | Developers reading `/docs/components/data-view` see three unindexed demos with no `EXAMPLES` list, no "On this page" ... |
