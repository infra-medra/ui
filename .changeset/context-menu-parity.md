---
"@medra.dev/ui": minor
---

ContextMenu: new `shown` and `hidden` outputs, emitted each time the menu opens and closes; `contextMenuItemTemplate`, which replaces each item's content in the menu and its submenus (context `TieredMenuItemContext`: the item and `hasSubmenu`); and `contextMenuAriaLabel`/`contextMenuAriaLabelledBy`, which name the menu. `TieredMenuItem` gains `class`, merged onto the item's row in ContextMenu and TieredMenu.
