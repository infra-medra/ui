---
"@medra.dev/ui": minor
---

Tooltip: new `medTooltip` inputs `autoHide` (set `false` to keep the tooltip open while the pointer is over it), `tooltipClass` (merged onto the panel) and `tooltipOffsetX`/`tooltipOffsetY`. The tooltip now appends its id to the host's own `aria-describedby` and restores the original value on close, instead of replacing it. An open tooltip follows changes to its content and closes when it becomes disabled or empty.
