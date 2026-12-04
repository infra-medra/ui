---
"@medra.dev/ui": minor
---

Divider: content projected into the divider now has a line on both sides, in both orientations, and `type` applies to those lines; before, a divider with `align` showed the content with no line. `align` now defaults to `center`, so content is centered without setting it. The line color comes from the `--med-divider-color` custom property, which recolors the line in light and dark mode when set once, and the new `contentClass` input is merged into the content wrapper. Migration: the line is now drawn inside the divider, so `bg-*`, `border-*` or thickness classes on `med-divider` no longer restyle it; set `--med-divider-color` to recolor it.
