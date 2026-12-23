---
'@medra.dev/ui': patch
---

Fix the subpath-imports codemod doing nothing when run through `npx`: the CLI guard compared `process.argv[1]` with the script path without resolving symlinks, and `node_modules/.bin` entries are symlinks, so it exited with code 0 and no output. The guard now uses `realpathSync`. The codemod also processes every path given (not only the first) and exits with an error when a path does not exist.
