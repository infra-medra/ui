# Plan: fix-context-menu-ssr

## Summary

`ContextMenuDirective` keeps its `effect()` for the global listener but registers it only when `isPlatformBrowser(inject(PLATFORM_ID))` is true, and through the injected `DOCUMENT` instead of the global `document` (NAV-010). On the server the effect returns before touching any browser global, so a global context menu renders without errors and adds no listener (NAV-010.S2). Browser behavior is unchanged and is still covered by the existing global-mode tests (NAV-010). The same platform-guard pattern already ships in `StyleClassDirective`. A `patch` changeset records the fix.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | The directive stays standalone and signal-based; only `inject(PLATFORM_ID)` and `inject(DOCUMENT)` are added inside the existing `effect()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | n/a | No styling changes. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | Opening still goes through the existing `OverlayService` path; no new overlay or icon. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | Not a form control. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | NAV-010.S2 maps to a red Jest task (T001) before the fix (T002). It is not layout-dependent; the docs-site prerender (`npm run build:site`) is the real server check. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | No interaction changes in the browser; the existing ContextMenu keyboard and ARIA tests keep running unchanged in `context-menu.directive.spec.ts`. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Original code; TSDoc, tests and changeset in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | n/a | No UI strings added. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/context-menu-ssr.md` is `patch`; peer ranges untouched. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | The NAV-010.S2 test sets `global` on a server platform, asserts rendering does not throw and that no `contextmenu` listener is added. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/context-menu` (full: `npm test`); real server check: `npm run build:site` prerender log
- **Framework:** Jest + Angular TestBed

| Scenario | Level | Test location |
|---|---|---|
| `NAV-010.S1` | unit | `projects/medra/ui/src/lib/context-menu/context-menu.directive.spec.ts` (existing, unchanged) |
| `NAV-010.S2` | unit | `projects/medra/ui/src/lib/context-menu/context-menu.directive.spec.ts` |

The server platform is simulated with `{ provide: PLATFORM_ID, useValue: 'server' }` and a spy on `document.addEventListener`; the existing global-mode tests keep covering the browser path through the injected `DOCUMENT`.

## Decisions

### D-01: Guard by platform and use the injected DOCUMENT

**Choice:** Return early from the global-listener `effect()` unless `isPlatformBrowser(PLATFORM_ID)`, and register on `inject(DOCUMENT)`.
**Alternatives:** Only swap to `inject(DOCUMENT)` (the server DOM would receive a listener that never fires); move the registration into `afterNextRender` (it would no longer follow later changes of the `global` input).
**Rationale:** The guard keeps server rendering free of listeners, and the effect still reacts to `global` toggling in the browser. It matches the existing `StyleClassDirective` pattern.
