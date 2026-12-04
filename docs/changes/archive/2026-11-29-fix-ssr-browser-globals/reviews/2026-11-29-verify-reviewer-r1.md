# Review: fix-ssr-browser-globals — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-11-29

## Summary

All four touched requirements are implemented and every scenario is covered by a test that asserts its Given and Then clauses. The three "weakening" flags are renames only: an ID prefix was added and no assertion changed. I found no browser-behavior change and no `this`-binding problem in the replaced lines. Two minor issues remain. First, the plan's premise that `defaultView` is `null` off-browser does not hold under Angular SSR, where it is a domino `Window`. So the new `!view` branches never run on the server, and the server stays safe only because of the existing browser-only guards. Second, the static test's scanner misses global access through `globalThis`, `self` or destructuring.

## Findings

### F-01 [minor] `defaultView` null checks do not reproduce `typeof window` semantics under Angular SSR

**Where:** `projects/medra/ui/src/lib/drawer/drawer.component.ts:242-247`, `projects/medra/ui/src/lib/dialog/dialog-shell.component.ts:253-255`, `projects/medra/ui/src/lib/tree/tree.component.ts:547`, `projects/medra/ui/src/lib/tree-table/tree-table.component.ts:973`, `projects/medra/ui/src/lib/cascade-select/cascade-select.component.ts:381`, `projects/medra/ui/src/lib/date-picker/date-picker.component.ts:554` · UTL-018, plan D-02
**Problem:** The plan (Summary and D-02) says `this.document.defaultView` "is `null` on platforms without a window". Angular's server platform does not work that way. `node_modules/@angular/platform-server/fesm2022/_server-chunk.mjs:20` builds the document with `domino.createWindow(html, url)`, and domino's `Window` constructor sets `document.defaultView = this` (`third_party/domino/bundled-domino.mjs`, `function Window(document)`). That server `Window` has no `innerWidth`, `innerHeight`, `requestAnimationFrame`, `matchMedia`, `localStorage`, `sessionStorage` or `scrollTo`, and its `getComputedStyle` just returns `elt.style`. As a result, none of the `!view` fallbacks run on the server:
- the drawer's `else this.setTransformEntered(true)`
- `sizeStyle()` falling back to `customSize()` in dialog-shell
- the early `return` in tree and tree-table polling

If one of these paths ever ran on the server, it would get `TypeError: view.requestAnimationFrame is not a function` in drawer, tree and tree-table, or `NaN` sizes in dialog-shell `sizeStyle`. Before the change it would have hit a `ReferenceError`. Cascade-select and date-picker are safe either way, because `undefined ?? Number.POSITIVE_INFINITY` also covers a missing `innerWidth`.

I checked each call site, and none of them is reachable during server rendering today, so nothing regresses:
- Drawer opens from `afterRenderEffect`.
- Dialog `maximized` starts `false` and changes only on a click.
- Tree and tree-table polling starts from keyboard focus.
- Carousel and galleria resize run in `afterNextRender`.
- Data-table and splitter storage, data-table `breakpointPx` and `breakpointQuery`, and scroll-top are all behind `isPlatformBrowser` first.
- Ripple runs on `pointerdown`, and `view?.matchMedia?.(...)` short-circuits safely on domino.

The protection comes from those platform guards, not from the new null checks. The plan and the code read as if the null checks were the server safeguard, which misleads future edits.
**Fix:** Correct plan D-02 and the Summary to say that `defaultView` is a partial domino `Window` under Angular SSR, and that server safety rests on `isPlatformBrowser` or browser-only hooks. Optionally make the two server-shaped fallbacks honest: in drawer, guard with `typeof view?.requestAnimationFrame === 'function'`; in dialog-shell `sizeStyle`, use `typeof view?.innerWidth === 'number'`. Then the fallback branches cover the real server window and not just a missing view.

### F-02 [minor] The UTL-018 scanner does not catch global reads through `globalThis`, `self` or destructuring

**Where:** `tests/ui-library/no-browser-globals.test.ts:37-62` (`isNonReferenceName`) · UTL-018.S1
**Problem:** UTL-018 forbids reading "the global `document` or `window`" and calling the listed window-only functions "as a global". The scanner checks only identifier positions. It treats any property-access name and any binding-element name as a non-reference. These forms therefore pass even though each one reads a browser global:
- `globalThis.document.body`
- `self.requestAnimationFrame(cb)`
- `globalThis['localStorage']`
- `const { document } = globalThis;`

The reason is that `globalThis` and `self` are not in `BROWSER_GLOBALS`, the name after the dot is skipped, and `ts.isBindingElement` returns true when `name === node`. No current library file uses these forms (a grep for `globalThis` and `self` in non-spec lib sources found only comments and the `'self'` string literal), so this is a latent gap, not a current violation. The opposite side is harmless: `{ document: doc } = this` and type-position `typeof window` are flagged as false positives, which errs on the strict side.
**Fix:** In `browserGlobalUses`, also report a `PropertyAccessExpression` or `ElementAccessExpression` whose receiver is the identifier `globalThis` or `self` and whose member name (or string-literal argument) is in `BROWSER_GLOBALS`. Also report an `ObjectBindingPattern` whose initializer is `globalThis`, `self` or `window`. Add matching lines to the self-test sample, for example `'const i = globalThis.document;'` and `'const { matchMedia } = globalThis;'`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-015` | `carousel.component.spec.ts:132` (S2), `:159` (S1, pauses and resumes), `:358` (S3: host `numVisible` 4, tier 1 at 700px, flex-basis 100%), `:437` (S4: `PLATFORM_ID` server, `setInterval` spy not called, `translateX(-0%)` and first dot `aria-current`); `carousel.component.ts:239` platform guard; coverage 14/14; TDD red/green recorded | met |
| `CNT-016` | `galleria.component.spec.ts:78` (S1, default `circular`), `:88` (S2), `:253` (S3), `:210` (S4: server, `autoPlay`, `activeIndex` 1, `setInterval` not called, main image `b-full.jpg`); `galleria.component.ts:635` platform guard | met |
| `FBK-002` | `message.component.spec.ts:64` (S1), `:79` (S2), `:152` (S3), `:161` (S4), `:168` (S5: server, `life` 3000, renders text, fake timers advanced 3000 ms, `closedCount` 0); `message.component.ts:681` platform guard | met |
| `UTL-018` | `tests/ui-library/no-browser-globals.test.ts:97` (S1 scan of every non-spec lib `.ts`, AST-based so comments and strings are ignored) plus the scanner self-test; 18 lib files migrated to `inject(DOCUMENT)`/`defaultView`; suite green (6284 passed) | met |
