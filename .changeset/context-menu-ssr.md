---
"@medra.dev/ui": patch
---

Fix `ContextMenuDirective` in `global` mode during server rendering: the document-level `contextmenu` listener is now registered only in the browser, on the injected `DOCUMENT`, so SSR and prerender no longer throw `document is not defined`.
