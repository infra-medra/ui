# Plan: enhance-splitter-parity

## Summary

**Separator semantics.** `SplitterGutterComponent` keeps its `orientation` signal (the splitter's layout, which picks the arrow keys and the cursor) and binds `aria-orientation` to a new `separatorOrientation` computed: `vertical` when the layout is `horizontal`, `horizontal` when it is `vertical` (CNT-011.S2, S4). Each `SplitterPanelComponent` gets a unique `panelId` bound to its host `id`; the splitter's existing effect that pushes `orientation` and `valueNow` into each gutter also pushes `controls`, the `id` of the panel before it, bound to `aria-controls` (CNT-011.S4, CNT-010.S5).

**Keys.** New `step = input(1, { transform: numberAttribute })` on the splitter replaces the `KEYBOARD_STEP` constant in `stepResize`. The gutter handles Home and End by calling a new `SplitterHost.jumpResize(gutter, 'min' | 'max')`; the splitter applies a delta of `-100` or `+100` through the existing `applyDelta`, whose clamping stops at the panels' limits (CNT-011.S5).

**Disabled splitter.** New `disabled = input(false, { transform: booleanAttribute })` on the splitter, pushed into each gutter's new `hostDisabled` signal; the gutter's existing checks, `tabindex` and classes read `isDisabled = disabled() || hostDisabled()` (CNT-011.S6).

**Events.** New `resizeMove = output<SplitterResizeMoveEvent>()` (`{ sizes }`), emitted from `applyDelta` after it sets new sizes, which covers drag moves and arrow, Home and End keys (CNT-012.S4). New `panelCollapse = output<SplitterPanelCollapseEvent>()` (`{ index, collapsed }`), emitted from `togglePanelCollapse` for both directions (CNT-012.S5). The output is not called `resize` to avoid the native event name.

**Nested splitters.** Gutters already reach their splitter through `inject(SplitterHost)`, which resolves to the nearest one, and `contentChildren()` only sees direct content, so a nested splitter works on its own; a test pins it and the TSDoc scope-cut note is removed (CNT-010.S5).

**Existing tests.** The two `aria-orientation` expectations in `splitter.component.spec.ts` flip (`horizontal` → `vertical` and `vertical` → `horizontal`), as the user decided; no other line of that file changes.

The TSDoc of the splitter, panel and gutter is rewritten: layout, sizes, nesting, keys, separator semantics, disabled, events and persistence.

**Docs.** `splitter.page.ts` is rewritten with `EXAMPLES` and nine sections; new demos and prose replace `splitter-basic` and `splitter-collapsible`:

- Basic: two panels.
- Vertical: two stacked panels.
- Size: `[sizes]="[25, 75]"`.
- Min and max: a first panel with `minSize` 20 and `maxSize` 60.
- Nested: a horizontal splitter whose second panel holds a vertical splitter.
- Collapsible: a collapsible sidebar with a status line fed by `panelCollapse`.
- Stateful: `stateKey` with `stateStorage="local"`.
- Events: status lines fed by `resizeStart`, `resizeMove` and `resizeEnd`.
- Accessibility: `step` 5 and a named gutter, with prose on the keys and the separator attributes.

A `minor` changeset records the API and the flipped `aria-orientation` (CNT-106).

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | New members are `input()`, `output()`, `signal()` and `computed()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Gutter classes keep `mergeClasses`; demo classes use tokens with `dark:` pairs. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | n/a | No overlay or icon. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | CNT-010, CNT-011 and CNT-012 map to the red tasks T001–T003 before T005–T007; CNT-106.S1, which drags gutters and measures panels in a browser, maps to the red Playwright task T004 before T008. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; CNT-011.S2–S6 check the attributes and keys. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No new built-in string; the gutter's `ariaLabel` stays an input. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/splitter-parity.md` is `minor` and records the flipped `aria-orientation`. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | CNT-011.S1 leaves `step` unset. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/splitter`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/splitter-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed, stubbing the splitter's `getBoundingClientRect` and dispatching plain events for pointers, as the existing spec does; Playwright against the built site, dragging with the mouse and measuring panels.
- **Existing tests:** `splitter.component.spec.ts` keeps its assertions except the two `aria-orientation` expectations. It has no scenario tags, so CNT-010.S1–S4, CNT-011.S1–S3 and CNT-012.S1–S3 are repeated as tagged cases in the new `splitter-layout.spec.ts` (CNT-010), `splitter-keyboard.spec.ts` (CNT-011) and `splitter-events.spec.ts` (CNT-012).
- **Task checks:** each task's verify command runs only the spec files that task writes or turns green, plus the existing splitter specs.
- **E2E locators:** a locator is never held across a state change that would stop it matching.
- **Defaults:** CNT-011.S1 uses a splitter that does not bind `step`.
- **Review cases** (verify r1):
  - T009 writes, in the new `projects/medra/ui/src/lib/splitter/splitter-review.spec.ts`, untagged cases: moves held past a limit emit no further `resizeMove`; a drag back to its start pixel restores the start sizes; restoring a collapsed panel with no room emits nothing and keeps it collapsed; a consumer `id` on a panel is kept and referenced by `aria-controls`; a `step` of 0, a negative number or NaN falls back to 1; Home next to a collapsed panel does not grow it.
  - T010 makes `applyDelta` compare the new sizes with the current ones and drop the zero-delta early return, keeps the clamp from pushing a panel already outside its limits, skips the restore event when nothing is restored, turns the panel `id` into an input defaulting to the generated one, sanitizes `step`, and, with the user's authorization to edit the locked `e2e/site/splitter-docs.spec.ts`, makes its Stateful check assert that the drag changed the size before the reload and moves the console-error check after the reload.
  - T011 (verify r2) updates `.changeset/splitter-parity.md` to mention the panel `id` input and that `resizeMove` fires only when the sizes change, and corrects the `applyDelta` TSDoc for a panel already outside its limits.
- **Public surface checklist:** `step`, `disabled`, `resizeMove`, `panelCollapse`, `SplitterResizeMoveEvent`, `SplitterPanelCollapseEvent`, Home/End, `aria-controls`, panel ids, the flipped `aria-orientation`.

| Scenario | Level | Test location |
|---|---|---|
| `CNT-010.S1` | unit | `projects/medra/ui/src/lib/splitter/splitter-layout.spec.ts` |
| `CNT-010.S2` | unit | `projects/medra/ui/src/lib/splitter/splitter-layout.spec.ts` |
| `CNT-010.S3` | unit | `projects/medra/ui/src/lib/splitter/splitter-layout.spec.ts` |
| `CNT-010.S4` | unit | `projects/medra/ui/src/lib/splitter/splitter-layout.spec.ts` |
| `CNT-010.S5` | unit | `projects/medra/ui/src/lib/splitter/splitter-layout.spec.ts` |
| `CNT-011.S1` | unit | `projects/medra/ui/src/lib/splitter/splitter-keyboard.spec.ts` |
| `CNT-011.S2` | unit | `projects/medra/ui/src/lib/splitter/splitter-keyboard.spec.ts` |
| `CNT-011.S3` | unit | `projects/medra/ui/src/lib/splitter/splitter-keyboard.spec.ts` |
| `CNT-011.S4` | unit | `projects/medra/ui/src/lib/splitter/splitter-keyboard.spec.ts` |
| `CNT-011.S5` | unit | `projects/medra/ui/src/lib/splitter/splitter-keyboard.spec.ts` |
| `CNT-011.S6` | unit | `projects/medra/ui/src/lib/splitter/splitter-keyboard.spec.ts` |
| `CNT-012.S1` | unit | `projects/medra/ui/src/lib/splitter/splitter-events.spec.ts` |
| `CNT-012.S2` | unit | `projects/medra/ui/src/lib/splitter/splitter-events.spec.ts` |
| `CNT-012.S3` | unit | `projects/medra/ui/src/lib/splitter/splitter-events.spec.ts` |
| `CNT-012.S4` | unit | `projects/medra/ui/src/lib/splitter/splitter-events.spec.ts` |
| `CNT-012.S5` | unit | `projects/medra/ui/src/lib/splitter/splitter-events.spec.ts` |
| `CNT-106.S1` | e2e | `e2e/site/splitter-docs.spec.ts` |

## Accessibility

- **Roles:** each gutter is a `separator` whose `aria-orientation` is the orientation of its line, with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, `aria-controls` pointing at the panel it resizes, and an `aria-label` from its `ariaLabel` input, following the WAI-ARIA Window Splitter pattern.
- **Keyboard:** Tab reaches each enabled gutter; the arrow keys of the layout's axis move it by `step`; Home and End move it to the preceding panel's limits; double-click collapses a collapsible neighbor. A disabled gutter or splitter is out of the Tab order and ignores input.
- **Focus visibility:** the gutter keeps its inset focus ring.
- **Contrast:** gutter colors are unchanged; demo text uses surface tokens with `dark:` pairs.

## Decisions

### D-01: `aria-orientation` follows the separator line

**Choice:** `vertical` in a horizontal splitter, `horizontal` in a vertical one.
**Alternatives:** Keep mirroring the splitter's layout, as before and as PrimeNG's docs describe it.
**Rationale:** The ARIA `separator` role's orientation is that of the separator itself, and the Window Splitter pattern calls the splitter between side-by-side panes vertical; screen readers announce it, so a mirrored value points users to the wrong arrow keys. The user chose to correct it.

### D-02: `resizeMove` also fires for keys

**Choice:** Emit `resizeMove` whenever a user action changes the sizes, by pointer or key.
**Alternatives:** Only during a pointer drag, like PrimeNG's `onResize`.
**Rationale:** Consumers who follow live sizes, such as a compact layout below a threshold, need the keyboard changes too.

### D-03: Keep consumer-placed gutters

**Choice:** Gutters stay explicit `med-splitter-gutter` elements.
**Alternatives:** Insert gutters between panels automatically, like PrimeNG.
**Rationale:** It is the existing API; changing it would break every consumer for no capability gain.
