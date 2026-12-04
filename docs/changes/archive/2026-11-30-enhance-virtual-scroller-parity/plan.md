# Plan: enhance-virtual-scroller-parity

## Summary

Library work stays in `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.ts`, plus a new `virtual-scroller.types.ts` exported from `public-api.ts`. The `cdk-virtual-scroll-viewport` gets `role="list"`, `[attr.tabindex]`, `[attr.aria-label]` and `[attr.aria-labelledby]`; each `*cdkVirtualFor` row wrapper gets `role="listitem"`, `aria-setsize` (`items().length`) and `aria-posinset` (`index + 1`); the loading row becomes a `listitem` and passes `loadingLabel` to the spinner's `ariaLabel` (DAT-087). The row context is built from `CdkVirtualForOf`'s own context (`index`, `count`, `first`, `last`, `even`, `odd`), whose `count` is the full data length, and typed `VirtualScrollerItemContext<T>`. Template lookup follows the PickList pattern: a named `#item` wins, else the first projected `TemplateRef` (`contentChildren` with `descendants: true`) whose anchor is neither a named template nor inside the host's rendered rows; templates are compared by `elementRef.nativeElement`. Each row picks `#loadingItem` when the item is `null`/`undefined` and that template exists (DAT-088). The existing `renderedRangeStream` subscription branches on `lazy`: off, the append-style path of DAT-018 keeps its rule, and a new item count re-checks the last rendered range on both paths (D-04); on, a private `requested` set (cleared when `items().length` changes, tracked by the last seen length) yields the unrequested indices in the capped range, grouped into `step` blocks or one span, and emits `lazyLoad` per group (DAT-089). The docs page is rebuilt to the `EXAMPLES` pattern with seven sections and an E2E spec (DAT-090). A `minor` changeset records the new public API.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only the standalone `VirtualScrollerComponent` and standalone demos change; new state uses `input()`, `computed()`, `contentChild()` and `contentChildren()`. The lazy request set is private, non-rendered bookkeeping like today's `lastRequestedFirst`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | The only new library classes are layout: in horizontal mode the viewport adds `[&_.cdk-virtual-scroll-content-wrapper]:flex` and `:h-full`, and rows add `h-full shrink-0` (D-05), all merged with `class` through `mergeClasses`; no color is added. Demos use surface/brand tokens with `dark:` variants and the Skeleton component for placeholders. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | No overlay or icon; the loading row keeps `med-progress-spinner`, virtualization stays on the CDK. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | VirtualScroller is not a form field. Placeholder detection treats only `null` and `undefined` as unloaded, so `0`, `''` and `false` items render with the item template (tested). |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | DAT-018 and DAT-087–DAT-089 map to the red task T001 before T003–T005; DAT-090.S1 maps to the red Playwright task T002 before T006. Range-driven scenarios set the CDK rendered range with `CdkVirtualScrollViewport.setRenderedRange()` in Jest; real scrolling, placeholders filling in and `scrollToIndex` are exercised in the browser by the E2E spec. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; roles, positions, naming and tab index are asserted in DAT-087.S1–S3 and in DAT-090.S1. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Datasets (build logs, a product catalog, a color palette), demos and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | The loading row's spinner label, previously the spinner's fixed default, becomes `loadingLabel` (default `'Loading'`). |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/virtual-scroller-parity.md` is `minor`; all new inputs default to today's behavior and the context only gains fields. The roles change accessibility semantics, not the TypeScript API. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | DAT-087.S1 leaves the ARIA inputs and `tabindex` unset, DAT-087.S3's second scroller leaves `loadingLabel` unset, DAT-089.S2 leaves `step` unset, DAT-018.S2 leaves `lazy` and `lazyLoadThreshold` unset. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/virtual-scroller` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/virtual-scroller-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)
- **Range control in Jest:** jsdom has no layout, so the CDK settles on a small initial range; tests that need a specific range get the `CdkVirtualScrollViewport` from the debug element and call `setRenderedRange({ start, end })`, then run change detection and `whenStable()`.
- **Existing tests:** all keep passing unchanged; the existing "never fires more than once for the same items().length" test is tagged `DAT-018.S1` and the append tests stay as they are. DAT-018.S2 gets a new tagged test.
- **Public surface checklist:** inputs `items`, `itemSize`, `orientation`, `trackBy`, `lazyLoadThreshold`, `loading`, `class`, `ariaLabel`, `ariaLabelledBy`, `tabindex`, `loadingLabel`, `lazy`, `step`; outputs `lazyLoad`, `scrollIndexChange`; method `scrollToIndex()`; templates unnamed/`#item` and `#loadingItem` with `$implicit`, `index`, `count`, `first`, `last`, `even`, `odd`; the empty-items state.
- **Beyond the tagged scenarios**, T001 also writes untagged tests for: an item template nested in a wrapper element still being found; `#item` winning over an unnamed template; falsy items `0`, `''` and `false` rendering with the item template, not `#loadingItem`; `ariaLabel` cleared to `undefined` removing the attribute; an empty `items` with `lazy` emitting no `lazyLoad`; `lazy` with `step` set and a range that crosses two unrequested blocks emitting both in ascending order; the `step` block at the end capped at the item count; `lazy` switched off mid-way resuming the append-style path; `scrollIndexChange` still emitting in lazy mode; and the item context `count` matching the full length in a mid-list range.

| Scenario | Level | Test location |
|---|---|---|
| `DAT-018.S1` | unit | `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` |
| `DAT-018.S2` | unit | `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` |
| `DAT-087.S1` | unit | `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` |
| `DAT-087.S2` | unit | `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` |
| `DAT-087.S3` | unit | `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` |
| `DAT-088.S1` | unit | `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` |
| `DAT-088.S2` | unit | `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` |
| `DAT-089.S1` | unit | `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` |
| `DAT-089.S2` | unit | `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` |
| `DAT-089.S3` | unit | `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` |
| `DAT-090.S1` | e2e | `e2e/site/virtual-scroller-docs.spec.ts` |

## Accessibility

- **List:** the scrolling viewport is `role="list"`; every rendered row is a `listitem` with `aria-setsize` (all items, not just the rendered ones) and `aria-posinset`, so a screen reader announces "item 501 of 1000" although only a few rows exist in the DOM. `ariaLabel` or `ariaLabelledBy` names the list.
- **Keyboard and focus:** the viewport is focusable (`tabindex`, default `0`), so keyboard users can scroll it with the arrow, Page and Home/End keys natively; consumers who put focusable content in every row can set `-1`. The focus ring follows the site's focus-visible styles; contrast is unchanged.
- **Loading:** the trailing loading row is a `listitem` holding the spinner's `status`, labelled by `loadingLabel`. Placeholder rows rendered by `#loadingItem` are ordinary list items; the Lazy demo labels its skeleton rows "Loading row N".

## Decisions

### D-01: Rendered-range requests instead of a load window

**Choice:** In `lazy` mode, request exactly the unrequested indices of the rendered range (grouped by `step` when set) and remember them until the item count changes.
**Alternatives:** Re-emitting the whole range on every change (consumers would re-fetch rows they already have); asking the consumer to report loaded indices (more API for the same result).
**Rationale:** Each row is requested once per dataset, and the CDK's own buffer already makes the range a little larger than the visible area, so data arrives before it scrolls into view.

### D-02: Placeholders by value

**Choice:** `#loadingItem` renders for `null`/`undefined` items.
**Alternatives:** A separate `loadedIndices` input or a per-index loading map (duplicates what the array already says).
**Rationale:** The placeholder array the consumer already keeps is the single source of truth, as in PrimeNG's lazy example.

### D-03: The viewport is the list

**Choice:** Put `role="list"` on the viewport element and `role="listitem"` on the row wrappers; the CDK's content wrapper between them is a generic element that does not break the list.
**Alternatives:** A list element inside the CDK wrapper (the CDK owns that wrapper and its children).
**Rationale:** No change to the CDK structure, and the focusable scrolling region is the named list itself.

### D-04: Re-render and re-check on range and count changes

**Choice:** Mark the component view for check on every rendered-range emission, and re-run the lazy check with the last rendered range whenever the item count changes.
**Alternatives:** Relying on the CDK viewport's own change detection (in a zoneless OnPush view `CdkVirtualForOf` was not re-checked, so rows did not render); waiting for the CDK to emit a new range after a count change (it does not when the range stays the same, so neither lazy flavor would ask for rows).
**Rationale:** Rows render for every range, and both lazy flavors react to a new item count as DAT-018.S2 and DAT-089.S3 require.

### D-05: Horizontal rows on one line

**Choice:** In horizontal mode, lay the CDK content wrapper out as a flex row and keep rows at full height without shrinking.
**Alternatives:** Asking consumers to style the CDK wrapper (it is internal to the component).
**Rationale:** Without it the rows stack vertically inside a horizontally scrolling viewport, which breaks DAT-018's horizontal scrolling; the E2E checks the row in a real browser.
