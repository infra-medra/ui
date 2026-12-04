---
"@medra.dev/ui": minor
---

Timeline: render the events as an ordered list (`<ol>`) and add `ariaLabel` and `ariaLabelledBy` to name it. With `align="alternate"` the opposite column now always renders, empty without an `#opposite` template, so the marker line runs down the middle in both layouts; in the vertical layout text aligns toward the line. The `#content`, `#marker` and `#opposite` templates now also receive `index`, `first` and `last` (typed as `TimelineTemplateContext<T>`).
