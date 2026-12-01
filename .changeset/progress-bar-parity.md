---
"@medra.dev/ui": minor
---

ProgressBar: new `valuePosition` input (`below`, the default, or `inside`, which shows the value inside the fill and makes the bar tall enough for it), `valueClass` for the value label, `color` for a custom fill color, and `ariaLabelledBy` to name the bar after a visible element. New `ProgressBarValuePosition` type and `PROGRESS_BAR_INSIDE_TEXT_CLASS`, the inside label color per severity, which meets WCAG AA on every built-in fill with the default palette. The `#content` template is now typed as `TemplateRef<{ $implicit: number }>`.
