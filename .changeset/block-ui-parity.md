---
"@medra.dev/ui": minor
---

BlockUI: new `fullScreen` input that blocks the whole page with a page-wide mask (backdrop, focus trap, locked scrolling; Escape and backdrop clicks do not unblock; focus is restored afterwards), and `maskClass`, merged onto the mask or the full-screen backdrop. While blocked, the wrapped content or `target` now gets `aria-busy="true"`, and a `target` is made `inert` so it can no longer be focused and is positioned if it was static; all of these are restored on unblock or destroy. While any full-screen block is open the `body` gets `aria-busy="true"`, and its earlier value comes back when the last one closes; closing one of several full-screen blocks moves focus to the mask still open.
