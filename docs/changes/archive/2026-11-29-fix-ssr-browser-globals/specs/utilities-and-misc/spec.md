# Delta: Utilities and Miscellaneous

**Capability:** `utilities-and-misc`

## ADDED Requirements

### REQ UTL-018: Library DOM access through the injected document

Source files of `@medra.dev/ui` (excluding specs) SHALL reach the document only through Angular's injected `DOCUMENT`, and window APIs only through that document's `defaultView`. They SHALL NOT read the global `document` or `window`, nor call the global `getComputedStyle`, `matchMedia`, `requestAnimationFrame`, `cancelAnimationFrame`, `localStorage` or `sessionStorage`. Comments, string literals and property names that merely share those names are not global accesses.

#### Scenario UTL-018.S1: Library sources use no browser globals

- **Given** every non-spec TypeScript source file under `projects/medra/ui/src/lib/`
- **When** the static architecture test scans them, ignoring comments and string literals
- **Then** no file reads the global `document` or `window`
- **And** no file calls one of the listed window-only functions as a global
