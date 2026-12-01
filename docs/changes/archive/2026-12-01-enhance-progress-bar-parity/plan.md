# Plan: enhance-progress-bar-parity

## Summary

`progress-bar.styles.ts` gains `ProgressBarValuePosition = 'below' | 'inside'`, `PROGRESS_BAR_INSIDE_TRACK_SIZE_CLASS` (`sm` `h-4`, `default` `h-5`, `lg` `h-6`), used in place of the normal track height when the value is shown inside, and an exported `PROGRESS_BAR_INSIDE_TEXT_CLASS`: `text-surface-950` for every severity in both modes, except `secondary` and `contrast`, which take `text-white dark:text-surface-950` because their light-mode fills are dark (`surface-500`, `surface-950`). Computed from the theme tokens, every pair meets WCAG AA 4.5:1; the lowest is `help-500` at 4.8:1 (FBK-011.S4).

`ProgressBarComponent` gains `valuePosition = input<ProgressBarValuePosition>('below')`, `valueClass = input('')`, `color = input<string | null>(null)` and `ariaLabelledBy = input<string | null>(null)`. The `#content` query becomes `contentChild<string, TemplateRef<{ $implicit: number }>>('content', { read: TemplateRef })`. A computed `labelShown` is `showValue() && mode() === 'determinate'`; the label markup moves into an `ng-template` rendered either below the bar (as today) or inside the fill, which then becomes `flex items-center justify-end overflow-hidden`; the label span carries `px-2`, `truncate`, `text-xs font-medium` and the text color from `PROGRESS_BAR_INSIDE_TEXT_CLASS`, so the fill itself has no padding and stays proportional to the value down to 0, and the label is clipped away when the fill is too narrow for it (FBK-011.S4). The label element merges `valueClass` through `mergeClasses` in both positions (FBK-011.S5). When `color` is set the fill drops the severity class and binds `[style.background-color]` (FBK-011.S6). `aria-label` is `null` when `ariaLabelledBy` is set, and `aria-labelledby` is bound (FBK-011.S7). The fill stays the first child of the track, which the existing width test relies on. The class TSDoc is rewritten.

On the site, `progress-bar.page.ts` is rewritten with `EXAMPLES` and nine sections, new demos and prose; the `progress-bar-content` and `progress-bar-unit` demos and prose are replaced by `progress-bar-template` (custom label with `#content` and `unit`). Dynamic uses a signal and an interval started in `afterNextRender` and cleared on destroy, restarting at 100; Steps advances a value by 25 per click; Accessibility names the bar with a visible heading through `ariaLabelledBy` (FBK-018). A `minor` changeset records the API.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only a standalone component changes; new state uses `input()` and `computed()`; the Dynamic demo uses a signal and a timer cleared on destroy. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | The inside-label heights are literal Tailwind classes in a map; `valueClass` and `class` go through `mergeClasses`; `color` is an explicit consumer override of the token color. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | n/a | No overlay or icon. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | FBK-011.S4–S7 map to the red task T001 before T003; FBK-018.S1 maps to the red Playwright task T002 before T004, which also checks the inside label and the custom color in a real browser. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; FBK-011.S7 and the E2E spec check the naming. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No new strings; `ariaLabel` keeps its English default. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/progress-bar-parity.md` is `minor`; all inputs are additive with defaults that keep today's output. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | FBK-011.S4 checks both the inside label and the missing label below; FBK-011.S6 checks both the color and the missing severity class. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/progress-bar` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/progress-bar-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)
- **Existing tests:** `progress-bar.component.spec.ts` keeps its assertions, including the fill as the track's first child and the label below by default. FBK-011.S1–S3, untagged there today, are repeated as tagged cases in the new `progress-bar-parity.spec.ts`, with S4–S7.
- **Untagged cases** that T001 also writes: the `#content` template renders inside the fill with `valuePosition="inside"`; `indeterminate` with `valuePosition="inside"` shows no label; `color` with `indeterminate` colors the sweeping segment.
- **Public surface checklist:** `valuePosition`, `valueClass`, `color`, `ariaLabelledBy`, `ProgressBarValuePosition`, `PROGRESS_BAR_INSIDE_TEXT_CLASS`.
- **Review fixes (T005):** the new `progress-bar-inside.spec.ts` asserts that the inside fill has no padding class while its label carries `px-2`, and that each severity's label uses its `PROGRESS_BAR_INSIDE_TEXT_CLASS` entry, with dark text on the light fills.

| Scenario | Level | Test location |
|---|---|---|
| `FBK-011.S1` | unit | `projects/medra/ui/src/lib/progress-bar/progress-bar-parity.spec.ts` |
| `FBK-011.S2` | unit | `projects/medra/ui/src/lib/progress-bar/progress-bar-parity.spec.ts` |
| `FBK-011.S3` | unit | `projects/medra/ui/src/lib/progress-bar/progress-bar-parity.spec.ts` |
| `FBK-011.S4` | unit | `projects/medra/ui/src/lib/progress-bar/progress-bar-parity.spec.ts` |
| `FBK-011.S5` | unit | `projects/medra/ui/src/lib/progress-bar/progress-bar-parity.spec.ts` |
| `FBK-011.S6` | unit | `projects/medra/ui/src/lib/progress-bar/progress-bar-parity.spec.ts` |
| `FBK-011.S7` | unit | `projects/medra/ui/src/lib/progress-bar/progress-bar-parity.spec.ts` |
| `FBK-018.S1` | e2e | `e2e/site/progress-bar-docs.spec.ts` |

## Accessibility

- **Role and value:** unchanged: `role="progressbar"` with `aria-valuemin`, `aria-valuemax` and, when determinate, `aria-valuenow`.
- **Name:** `ariaLabel` (default "Progress") or `ariaLabelledBy`, never both; the Accessibility demo names the bar after a visible heading.
- **Inside label contrast:** the label is dark (`surface-950`) on every built-in fill except the dark `secondary` and `contrast` light-mode fills, where it is white; every pair meets WCAG AA 4.5:1 (lowest `help-500`, 4.8:1). With `color`, the label keeps its severity's text color, so the Color prose says to pick a color that contrasts with it or to set the label color through `valueClass`, as its demo does. The label is clipped away when the fill is too narrow, so the Basic and Accessibility prose recommend the default `below` position when the value must always be visible; in determinate mode `aria-valuenow` exposes the value either way.
- **Motion:** the indeterminate sweep is unchanged.

## Decisions

### D-01: Inside label grows the track

**Choice:** With `valuePosition="inside"`, swap the track height for a taller one per size (`h-4`, `h-5`, `h-6`) so the text fits.
**Alternatives:** Keep the size heights and let the text overflow (unreadable at `sm` and `default`); require consumers to set a height through `class` (easy to forget).
**Rationale:** The label is only useful if it fits; the size still scales the bar.

### D-02: `valueClass` instead of `valueStyleClass`

**Choice:** Name the input `valueClass`, merged through `mergeClasses`.
**Alternatives:** PrimeNG's `valueStyleClass`.
**Rationale:** MedraUi inputs use `class` naming (`class`, `panelClass`) and Tailwind merging, so a conflicting consumer class wins over the default.
