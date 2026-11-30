---
"@medra.dev/ui": minor
---

OrderList: add checkbox selection (`showCheckbox`, `selectAllLabel`) with a select-all checkbox, `metaKeySelection` click semantics, and named templates (`#item` with index, selected and disabled, `#header`, `#filter` with `filter`/`reset` options, `#empty`, `#emptyFilter`, and the four move-button icons), with the exported `OrderListItemTemplateContext`, `OrderListFilterOptions` and `OrderListFilterTemplateContext` types. The unnamed item template is now optional; without any item template, rows render the item as text.
