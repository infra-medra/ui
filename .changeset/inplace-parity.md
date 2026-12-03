---
"@medra.dev/ui": minor
---

Inplace: new public `open()` and `close()` methods open and close it from code, emitting `activate` and `deactivate` only when the state changes (`open()` respects `disabled` but not `preventClick`). A `#content` template is now rendered on the first activation and kept afterwards, so it can load its content lazily, and its `closeCallback(event)` passes the event to `deactivate` (new `InplaceContentTemplateContext` type). New `displayAriaLabel` input names the display button (include the displayed value in it), which no longer has `aria-expanded`. With `closable`, Escape inside the content closes it without also closing an enclosing dialog or drawer. New `displayClass` and `contentClass` inputs style the two regions, and the display button's focus ring is no longer dropped.
