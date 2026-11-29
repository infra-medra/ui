---
"@medra.dev/ui": patch
---

Server rendering: Carousel and Galleria autoplay and the Message `life` timer now start only in the browser, so no timer runs while a page is rendered on the server. Every library access to `document`, `window` and window-only APIs now goes through Angular's injected `DOCUMENT` (and its `defaultView`); browser behavior is unchanged.
