---
"@medra.dev/ui": minor
---

OrderList: add multi-field filtering (`filterBy` as an array or comma-separated string, `filterMatchMode`, `filterLocale`, `emptyFilterLabel`, `filterAriaLabel`, the `filter` output and a public `resetFilter()` method), `itemDisabled`, `dataKey`, `scrollHeight`, `listClass`, `controlsPosition`, `ariaLabel`/`ariaLabelledBy`, range and select-all keyboard selection (Shift+Arrow, Shift+Space, Ctrl/Meta+Shift+Home/End, Ctrl/Meta+A), and the `reorder` and `listFocus`/`listBlur` outputs, with the exported `OrderListFilterEvent` type. `disabled` now also disables the filter box. Fix: while a filter query is active, a drag moves the dragged item and the arrow, Home and End keys stay on the visible options.
