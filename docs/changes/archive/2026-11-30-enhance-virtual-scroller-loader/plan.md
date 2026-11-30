# Plan: enhance-virtual-scroller-loader

## Summary

Library work stays in `projects/medra/ui/src/lib/virtual-scroller/` (`virtual-scroller.component.ts`, `virtual-scroller.types.ts`). The host gains `relative` so a loader overlay can cover the viewport without scrolling with it. A `loaderActive` signal is `loading() || pending()`, where `pending` is a signal set while a delayed check waits. The viewport binds `aria-busy` to `loading()`. With `showLoader` and `loaderActive`, each row's template choice returns `#loader` when projected; otherwise an overlay (`data-virtual-scroller-loader`, `absolute inset-0`, translucent surface with `dark:` variant) renders after the viewport with the `#loaderIcon` template or a `med-progress-spinner` labelled `loadingLabel`; the trailing row renders only while `loading()` and not `showLoader()` (DAT-091). The range subscription keeps emitting `scrollIndexChange` at once; when `delay() > 0` it clears any pending timeout, sets `pending`, and schedules the existing `requestRows` on the latest range after `delay` ms, then clears `pending`; `DestroyRef` clears the timeout (DAT-092). `itemSize` becomes `number | readonly [number, number]` with a transform that keeps numeric strings working; `rowSize` and `cellWidth` computeds derive the row height and the context's `cellWidth` (only in `both`). In `both` the CDK still scrolls vertically, rows get `w-max min-w-full` and the CDK content wrapper `min-w-full`, so wide rows scroll the viewport sideways (DAT-093). Three docs sections and their E2E assertions are added (DAT-090). A `minor` changeset records the new public API.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only the standalone `VirtualScrollerComponent` and standalone demos change; new state uses `input()`, `signal()`, `computed()` and `contentChild()`; the delay uses a plain timeout cleaned up through `DestroyRef`, and the view is marked for check when `pending` changes. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | The overlay uses `bg-surface-0/70` with `dark:bg-surface-900/70`; grid rows use layout classes only; the consumer `class` still merges on the viewport through `mergeClasses`. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | The loader "overlay" is an in-flow absolutely positioned layer inside the host, not a floating overlay, so OverlayService does not apply; the spinner stays `med-progress-spinner`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | VirtualScroller is not a form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | DAT-091–DAT-093 map to the red task T001 before T003–T005; DAT-090.S1 maps to the red Playwright task T002 before T006. Grid horizontal scrolling and the overlay's coverage are layout-dependent and are checked in the browser by the E2E spec. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; `aria-busy` and the spinner label are asserted in DAT-091.S1 and S4. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Datasets (a seat map, sensor readings, an inventory) and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | The overlay spinner reuses `loadingLabel`. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/virtual-scroller-loader.md` is `minor`; `showLoader` and `delay` default to today's behavior, `itemSize` only widens and the context only gains a field. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | DAT-091.S4 leaves `showLoader` unset, DAT-092.S2 leaves `delay` unset and DAT-093.S2's second scroller leaves `orientation` unset. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/virtual-scroller` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/virtual-scroller-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)
- **Ranges and time in Jest:** ranges are set with `CdkVirtualScrollViewport.setRenderedRange()` as in the previous change; the delay tests use real timers with short waits and margins (for example a `150` ms delay checked after 100 ms and after 250 ms), because the CDK and zoneless stability rely on real scheduling.
- **Existing tests:** all keep passing unchanged. The existing E2E `e2e/site/virtual-scroller-docs.spec.ts` (archived change) is extended in T002: three ids are added to `SECTION_IDS` and the Grid, Delay and Loading assertions are appended; nothing existing is removed.
- **Public surface checklist:** new inputs `showLoader`, `delay`; widened `itemSize`; templates `#loader` (item context) and `#loaderIcon`; context field `cellWidth`; `aria-busy`; the destroyed-while-pending state.
- **Beyond the tagged scenarios**, T001 also writes untagged tests for: `#loader` taking precedence over `#loadingItem` while active; `delay` with the append-style flavor emitting once after the wait; `scrollIndexChange` not delayed; destroying the component while a check is pending emitting nothing afterwards; `pending` without `showLoader` showing no loader; `itemSize` as a numeric string still working; and `showLoader` with `loading` `false` rendering no overlay.

| Scenario | Level | Test location |
|---|---|---|
| `DAT-091.S1` | unit | `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` |
| `DAT-091.S2` | unit | `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` |
| `DAT-091.S3` | unit | `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` |
| `DAT-091.S4` | unit | `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` |
| `DAT-092.S1` | unit | `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` |
| `DAT-092.S2` | unit | `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` |
| `DAT-093.S1` | unit | `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` |
| `DAT-093.S2` | unit | `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` |
| `DAT-090.S1` | e2e | `e2e/site/virtual-scroller-docs.spec.ts` |

## Accessibility

- **Busy state:** the list has `aria-busy="true"` while `loading` is true, so assistive technology can defer announcing rows that are about to change. The overlay spinner is a `status` labelled by `loadingLabel`; a `#loaderIcon` template is responsible for its own label, which the docs point out.
- **Loader rows:** `#loader` rows stay `listitem`s with their positions, so the list keeps its size and order while skeletons show.
- **Grid:** rows stay `listitem`s; cells are the consumer's markup. The viewport stays focusable, so arrow keys scroll both axes natively. Focus rings and contrast are unchanged; the overlay does not take focus.

## Decisions

### D-01: Loader as a layer inside the host

**Choice:** Render the overlay as an absolutely positioned sibling of the viewport inside a `relative` host.
**Alternatives:** BlockUI around the scroller (a separate component the consumer can already compose; `showLoader` exists so they do not have to); an overlay inside the viewport (it would scroll away with the content).
**Rationale:** The loader stays over the visible area whatever the scroll position.

### D-02: Delay debounces the lazy check, not rendering

**Choice:** `delay` postpones only the `lazyLoad` check; rows keep rendering as the CDK scrolls, showing `#loader` while waiting when `showLoader` is set.
**Alternatives:** Freezing row rendering during the wait (blank areas while scrolling).
**Rationale:** Requests stop flooding a service during fast scrolling while the list stays responsive.

### D-03: Grid as wide rows

**Choice:** Virtualize rows only and let rows be wider than the viewport, passing `cellWidth` to templates.
**Alternatives:** A two-axis virtualizer of our own (outside the CDK, as agreed in the parity review).
**Rationale:** Covers grids with many rows and tens of columns with the CDK the component already relies on.

### D-04: Consumer `class` styles the host only

**Choice:** Bind the consumer `class` to the host (merged with `relative block`) and stop merging it into the viewport, which keeps `h-full w-full` and inherits the host's corner radius; the overlay inherits it too.
**Alternatives:** Keep applying `class` to both elements (Angular keeps the static attribute on the host, so a border is drawn twice and the viewport overflows the host, leaving the `inset-0` overlay shorter than the viewport); wrap the viewport and overlay in an inner positioned element (it would still overflow the bordered host).
**Rationale:** The overlay must cover exactly the viewport (DAT-091). The behavior on `main` already drew borders twice, so this ships as a `patch` changeset; a `class` meant for the viewport now lands on the host, which the viewport fills.
