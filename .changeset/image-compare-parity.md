---
"@medra.dev/ui": minor
---

ImageCompare: new `#before` and `#after` templates (also accepted as `#left` and `#right`) replace the images with any content, so `beforeSrc` and `afterSrc` are now optional. A click or drag now focuses the handle, so the arrow keys can take over, and PageUp and PageDown move by 10 steps. The handle is described by the images' alts ("Before: … After: …", words from the new `beforeLabel` and `afterLabel`), and takes the new `ariaLabelledby`, `tabindex`, `handleClass` and `valueText` (for `aria-valuetext`). The handle now shows the library's focus ring, and on touch screens a vertical swipe over the component scrolls the page, while a horizontal drag or a tap moves the divider.
