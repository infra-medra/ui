---
"@medra.dev/ui": minor
---

PickList: add `showCheckbox` with a select-all checkbox per list (`selectAllLabel`), `metaKeySelection` (plain click replaces, Ctrl/Meta click toggles, Shift click adds a range), and named templates — `#item`, `#sourceItem`, `#targetItem` (with `index`, `selected` and `disabled`), `#sourceHeader`, `#targetHeader`, `#sourceFilter`, `#targetFilter` (with `filter` and `reset` callbacks), `#emptySource`, `#emptyTarget`, `#emptyFilterSource`, `#emptyFilterTarget` and the eight move-button icon templates — with the exported `PickListItemTemplateContext`, `PickListFilterTemplateContext` and `PickListFilterOptions` types. The unnamed item template keeps working and is now optional; without one, rows render the item as text.
