---
'@medra.dev/ui': minor
---

Ship a codemod and a symbol map to move from barrel imports to secondary entry points. `npx @medra.dev/ui [--write] <path>` rewrites `import { ButtonDirective, DataTableComponent } from '@medra.dev/ui'` into one import per entry point (`@medra.dev/ui/button`, `@medra.dev/ui/data-table`), keeping aliases and `type` modifiers; it is a dry run unless `--write` is passed. `@medra.dev/ui/subpath-map.json` exposes the symbol -> entry point map for custom tooling. The README explains why importing from the barrel cannot split chunks.
