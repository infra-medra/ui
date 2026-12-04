---
"@medra.dev/ui": minor
---

Extend `PaginatorComponent` for PrimeNG parity: `showPageLinks`, a polite live-region summary, `#start`/`#end` templates (`PaginatorTemplateContext`), `firstPageIcon`/`previousPageIcon`/`nextPageIcon`/`lastPageIcon`, an opt-in `showJumpToPageDropdown`, a `{ showAll: label }` entry in `rowsPerPageOptions` (`PaginatorRowsPerPageOption`, `PaginatorShowAllOption`), `locale` number formatting, and `dropdownScrollHeight`/`appendTo`/`dropdownIcon` plus `#rowsPerPageOption`/`#jumpToPageOption` templates (`PaginatorDropdownOptionContext`). The page-size control is now a `med-select` instead of a native `<select>`, keeping the same accessible name.
