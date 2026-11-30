---
"@medra.dev/ui": minor
---

Popover: on open, focus now moves to the first focusable element of the content (or the pane when there is none); set the new `focusOnShow` input to `false` to keep focus on the trigger. Add a `#content` template whose context closes the popover (`PopoverContentContext`).
