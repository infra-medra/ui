---
'@medra.dev/ui': minor
---

Publish one secondary entry point per component folder (`@medra.dev/ui/button`, `@medra.dev/ui/data-table`, `@medra.dev/ui/date-picker`, ...) so bundlers can code-split the library across lazy routes. `@medra.dev/ui` stays a barrel that re-exports exactly the same symbols, so existing imports keep working; import by subpath to keep heavy components out of the initial bundle. In a measured Angular 22 production build, an app with a Button/Icon shell and one lazy data-table route dropped from a 716 kB to a 308 kB initial bundle. Entry points share code (no duplication) and keep `sideEffects: false`. `@medra.dev/ui/router` now imports from `@medra.dev/ui/menu` instead of the barrel.
