# Plan: fix-ssr-browser-globals

## Summary

Carousel, Galleria and Message keep their timer `effect()`s but return before scheduling anything unless `isPlatformBrowser(inject(PLATFORM_ID))` is true, so on the server they render their first page, active item or message and start no timer (CNT-015, CNT-016, FBK-002). The library then reaches the DOM only through `inject(DOCUMENT)`: window APIs (`innerWidth`, `matchMedia`, `getComputedStyle`, `requestAnimationFrame`, storage, `scrollTo`, resize listeners) go through `this.document.defaultView` (UTL-018). That view can be `null`, and under Angular's server platform it is a domino window without `innerWidth`, `matchMedia`, `requestAnimationFrame`, storage or `scrollTo`; so existing platform checks stay, and paths that are not behind one check the API itself (for example `typeof view?.requestAnimationFrame === 'function'`) rather than only the view. A static architecture test parses every non-spec library source with the TypeScript compiler API and fails on any reference to the global `document`, `window` or the listed window-only functions (UTL-018.S1). Browser behavior is unchanged and stays covered by the existing component specs. A `patch` changeset records the fix.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only `inject(PLATFORM_ID)` / `inject(DOCUMENT)` fields and early returns are added to existing standalone, signal-based classes. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | n/a | No styling changes. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | `OverlayService` only swaps `document.activeElement` for the injected document; no new overlay or icon. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | Form controls touched (Editor, DatePicker, CascadeSelect, Autocomplete) only change how they reach the document; their CVA contracts are untouched. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | CNT-015.S4, CNT-016.S4, FBK-002.S5 and UTL-018.S1 map to red Jest tasks (T001, T003, T005, T007) before their implementation tasks (T002, T004, T006, T008). None is layout-dependent; the existing site Playwright suite and `npm run build:site` prerender are the real-browser and real-server checks of the refactor. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | No ARIA, keyboard or focus behavior changes; the existing component specs (keyboard, focus and ARIA tests of every touched component) keep running unchanged. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Original code; TSDoc, tests and changeset in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | n/a | No UI strings added. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/ssr-browser-globals.md` is `patch`; peer ranges untouched. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | The three server tests set the timer input on a server platform, run change detection, assert that no interval/timeout was scheduled (spy on `setInterval`/`setTimeout`) and that the first page, active item or message is rendered; FBK-002.S5 also advances fake timers by 3000 ms and asserts `closed` never emits. The existing browser tests of S1–S3/S4 are tagged with their scenario IDs without changing their assertions. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/carousel projects/medra/ui/src/lib/galleria projects/medra/ui/src/lib/message tests/ui-library/no-browser-globals.test.ts` (full: `npm test`); real server check: `npm run build:site` prerender log; real browser check: `npx playwright test --project=site`
- **Framework:** Jest + Angular TestBed; TypeScript compiler API for the static test

| Scenario | Level | Test location |
|---|---|---|
| `CNT-015.S1` | unit | `projects/medra/ui/src/lib/carousel/carousel.component.spec.ts` (existing, tagged) |
| `CNT-015.S2` | unit | `projects/medra/ui/src/lib/carousel/carousel.component.spec.ts` (existing, tagged) |
| `CNT-015.S3` | unit | `projects/medra/ui/src/lib/carousel/carousel.component.spec.ts` (existing, tagged) |
| `CNT-015.S4` | unit | `projects/medra/ui/src/lib/carousel/carousel.component.spec.ts` |
| `CNT-016.S1` | unit | `projects/medra/ui/src/lib/galleria/galleria.component.spec.ts` (existing, tagged) |
| `CNT-016.S2` | unit | `projects/medra/ui/src/lib/galleria/galleria.component.spec.ts` (existing, tagged) |
| `CNT-016.S3` | unit | `projects/medra/ui/src/lib/galleria/galleria.component.spec.ts` (existing, tagged) |
| `CNT-016.S4` | unit | `projects/medra/ui/src/lib/galleria/galleria.component.spec.ts` |
| `FBK-002.S1` | unit | `projects/medra/ui/src/lib/message/message.component.spec.ts` (existing, tagged) |
| `FBK-002.S2` | unit | `projects/medra/ui/src/lib/message/message.component.spec.ts` (existing, tagged) |
| `FBK-002.S3` | unit | `projects/medra/ui/src/lib/message/message.component.spec.ts` (existing, tagged) |
| `FBK-002.S4` | unit | `projects/medra/ui/src/lib/message/message.component.spec.ts` (existing, tagged) |
| `FBK-002.S5` | unit | `projects/medra/ui/src/lib/message/message.component.spec.ts` |
| `UTL-018.S1` | unit | `tests/ui-library/no-browser-globals.test.ts` |

The server platform is simulated with `TestBed.overrideProvider(PLATFORM_ID, { useValue: 'server' })`, as in the ContextMenu server test. In jsdom, `document.defaultView` is the same `window` the existing specs spy on (`innerWidth`, `matchMedia`, `requestAnimationFrame`, storage), so those specs keep passing without edits.

## Decisions

### D-01: Guard the timer effects by platform

**Choice:** Return early from the Carousel, Galleria and Message timer `effect()`s unless `isPlatformBrowser(PLATFORM_ID)`.
**Alternatives:** Move the timers into `afterNextRender` (they would no longer follow later changes of `autoplayInterval`, `autoPlay`, `paused` or `life`); `afterRenderEffect` (reruns after every render, which is more work than needed for a timer).
**Rationale:** The effects keep reacting to their inputs in the browser, and the server starts nothing. Same pattern as `ContextMenuDirective` (NAV-010) and `StyleClassDirective`.

### D-02: Window APIs through `DOCUMENT.defaultView`

**Choice:** Inject `DOCUMENT` once per class and reach window APIs through `this.document.defaultView`, keeping each existing `isPlatformBrowser` check. Where a path has no platform check, it tests the API it calls (`typeof view?.requestAnimationFrame === 'function'`, `typeof view?.innerWidth === 'number'`), because a server `defaultView` is a domino window that exists but lacks those members; a bare `defaultView` null check would not detect it. The module-level `prefersReducedMotion()` helper in `ripple.directive.ts` takes the view as a parameter.
**Alternatives:** A shared `WINDOW` injection token (a new public or internal API for something Angular already provides); leaving `typeof window` guards in place (the static test would need exceptions).
**Rationale:** No new API, one rule the static test can enforce without exceptions, and both a missing view and a server view without browser APIs stay safe.

### D-03: Static test with the TypeScript compiler API

**Choice:** `tests/ui-library/no-browser-globals.test.ts` parses each non-spec file under `projects/medra/ui/src/lib/` with `ts.createSourceFile` and reports identifiers named `document`, `window`, `getComputedStyle`, `matchMedia`, `requestAnimationFrame`, `cancelAnimationFrame`, `localStorage` or `sessionStorage` that are value references, not property names, declaration names, or object-literal keys.
**Alternatives:** A regex over the source with comments stripped (fragile around strings, template literals and property names such as `this.document`).
**Rationale:** The AST ignores comments and strings by construction and tells `this.document` apart from the global, so the test has no allow-list. The `typescript` package is already a dev dependency.
