---
"@medra.dev/ui": minor
---

ScrollPanel: new `step` input makes the arrow keys scroll by that many pixels (unset keeps the browser's own key scrolling), and new `ariaLabelledBy` input names the region by another element instead of `ariaLabel`. The scrollbar's thumb color and thickness now come from the `--med-scrollbar-thumb` and `--med-scrollbar-size` custom properties, which `style` or a class pair covering light and dark mode (e.g. `[--med-scrollbar-thumb:…] dark:[--med-scrollbar-thumb:…]`) can override. Arrow keys typed in an editable element, held with Alt, Ctrl or Meta, or already handled by a nested element are left alone, and a `step` that is not a positive number keeps the native key scrolling. The focused panel now shows the library's focus ring.
