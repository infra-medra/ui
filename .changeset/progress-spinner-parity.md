---
"@medra.dev/ui": minor
---

ProgressSpinner: new determinate mode. Set `value` (with `min` and `max`, default 0 and 100) to draw a still arc that covers the value's share of the circle, as a `role="progressbar"` with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`; `showValue` and `unit` show the value in the center, in a neutral color, readable from `lg` up. Without `value` it stays a spinning `role="status"`. New `animationDuration`, `fill` and `ariaLabelledBy` inputs. Under `prefers-reduced-motion` the spinner now turns three times slower.
