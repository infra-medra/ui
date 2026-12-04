# Plan: enhance-panel-parity

## Summary

**Events.** New `beforeToggle = output<boolean>()` and `afterToggle = output<boolean>()`, named and timed like Fieldset's. `toggle()` emits `beforeToggle` with the current value, updates `collapsed`, then emits `afterToggle` with the new value. A host writing `[(collapsed)]` bypasses `toggle()`, so it emits neither (CNT-002.S5).

**Title and region.** Each panel gets a `titleId` next to its `contentId`. The `header` text renders as a heading of level `headerLevel` through an `@switch` (`PanelHeaderLevel = 2 | 3 | 4 | 5 | 6`, default `3`), carrying `[id]="titleId"`, as a direct child of the header row (CNT-003.S7). With `medPanelHeader` content, detected by `contentChild(PanelHeaderDirective, { descendants: false })`, the heading is not rendered and a `div` with `[id]="titleId"` wraps the projected header instead. The content binds `role="region"` and `aria-labelledby` to `titleId` only while `toggleable()` and `showHeader()` are both true; otherwise both are null (CNT-002.S6).

**Header actions.** `<div #icons>` holds `<ng-content select="[medPanelIcons]">`, placed in the header row right before the toggle button, rendered only with `medPanelIcons` content. The header row's click handler ignores clicks whose target is inside that element, so an action never toggles the panel (CNT-003.S4).

**Toggle icon.** `contentChild<TemplateRef<PanelToggleIconContext>>('toggleIcon')`; when present, the toggle button renders it with `{ $implicit: collapsed, collapsed }` instead of the chevron. `PanelToggleIconContext { $implicit: boolean; collapsed: boolean }` is exported (CNT-003.S5).

**Footer.** `medPanelFooter` content, detected by `contentChild(PanelFooterDirective, { descendants: false })`, goes in a footer `div` after the content, with `border-t px-4 py-3 flex items-center gap-2` and the content's `hidden` state, rendered only with footer content (CNT-003.S6).

**Region classes.** New `headerClass`, `contentClass` and `footerClass` inputs (`string`, default `''`) merged through `mergeClasses` into the header row, the content and the footer; the existing internal `headerClass` computed is renamed `headerRowClass` (CNT-003.S6).

The three marker directives live in a new `panel.directives.ts`, exported from `public-api.ts`. The TSDoc is rewritten: events, region semantics, slots, toggle icon, footer, region classes and heading level, keeping the toggler, iconPos and no-animation notes.

**Docs.** `panel.page.ts` is rewritten with `EXAMPLES` and six sections; new demos and prose replace `panel-basic` and `panel-toggler` (the `panel-menu-*` files are untouched):

- Basic: an order summary panel, not toggleable.
- Toggleable: a toggleable panel, plus one with `toggler="icon"` and `iconPos="start"`.
- Controlled: "Open" and "Close" `medButton`s bound to `[(collapsed)]`, with a status line fed by `afterToggle`.
- Indicator: a `#toggleIcon` template showing a plus icon while collapsed and a minus icon while expanded (`data-testid="panel-indicator-plus"` / `-minus`).
- Template: a `medPanelHeader` with a `med-avatar` and a name, a `medPanelIcons` settings button that opens a status message without toggling, and a `medPanelFooter` with two icon buttons and "Updated 2 hours ago".
- Accessibility: a toggleable panel whose content is a region named by its header, and a panel with `headerLevel` `4`.

The icons the demos need are registered in `app.config.ts`. A `minor` changeset records the API (CNT-104).

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | New members are `input()`, `output()`, `contentChild()`, `viewChild()` and `computed()`; directives are standalone. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Region classes go through `mergeClasses`; the footer divider has a `dark:` pair; demo classes use tokens with `dark:` pairs. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | No overlay; icons use `med-icon`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | CNT-002 and CNT-003 map to the red tasks T001–T002 before T004–T005; CNT-104.S1 maps to the red Playwright task T003 before T006. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; CNT-002.S6 and CNT-003.S4 check the region and its name. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No new built-in string; `expandLabel` and `collapseLabel` stay inputs. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/panel-parity.md` is `minor`; the new region role is recorded in it. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | CNT-002.S6 uses a panel with `toggleable` unset; CNT-003.S7 renders with `headerLevel` unset. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/panel`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/panel-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed for unit tests; Playwright against the built site for E2E.
- **Existing tests:** `panel.component.spec.ts` keeps its assertions. It finds the header row as the `h3`'s parent, so the heading stays a direct child of the header row. It has no scenario tags, so CNT-002.S1–S4 and CNT-003.S1–S3 are repeated as tagged cases in the new `panel-collapse.spec.ts` (CNT-002) and `panel-layout.spec.ts` (CNT-003).
- **Task checks:** each task's verify command runs only the spec files that task writes or turns green, so a later requirement's locked red test does not block an earlier task.
- **Layout:** jsdom does not lay out, so unit tests check structure, classes and attributes; the E2E checks the demos in a browser.
- **Defaults:** tests that rely on a default use a host or fixture that does not bind that input, then bind it.
- **Review cases** (verify r1):
  - T007 writes, in the new `projects/medra/ui/src/lib/panel/panel-review.spec.ts`, an untagged case: a panel holding a nested panel that has a `#toggleIcon` template keeps its own default chevron.
  - T008 limits the `#toggleIcon` query to the panel's own children; makes the Template demo's `medPanelFooter` a flex row (`flex flex-1 items-center justify-between`) and corrects its prose; hides the Template demo's avatar from assistive technology so the region's name is not repeated; adds to the Controlled demo a second status line fed by `afterToggle`; and adds the `secondary` Avatar's dark-mode initials to the palette contrast item under `roadmap/`.
- **Public surface checklist:** `beforeToggle`, `afterToggle`, `headerClass`, `contentClass`, `footerClass`, `headerLevel`, `#toggleIcon`, `PanelHeaderDirective`, `PanelIconsDirective`, `PanelFooterDirective`, `PanelHeaderLevel`, `PanelToggleIconContext`, the content region.

| Scenario | Level | Test location |
|---|---|---|
| `CNT-002.S1` | unit | `projects/medra/ui/src/lib/panel/panel-collapse.spec.ts` |
| `CNT-002.S2` | unit | `projects/medra/ui/src/lib/panel/panel-collapse.spec.ts` |
| `CNT-002.S3` | unit | `projects/medra/ui/src/lib/panel/panel-collapse.spec.ts` |
| `CNT-002.S4` | unit | `projects/medra/ui/src/lib/panel/panel-collapse.spec.ts` |
| `CNT-002.S5` | unit | `projects/medra/ui/src/lib/panel/panel-collapse.spec.ts` |
| `CNT-002.S6` | unit | `projects/medra/ui/src/lib/panel/panel-collapse.spec.ts` |
| `CNT-003.S1` | unit | `projects/medra/ui/src/lib/panel/panel-layout.spec.ts` |
| `CNT-003.S2` | unit | `projects/medra/ui/src/lib/panel/panel-layout.spec.ts` |
| `CNT-003.S3` | unit | `projects/medra/ui/src/lib/panel/panel-layout.spec.ts` |
| `CNT-003.S4` | unit | `projects/medra/ui/src/lib/panel/panel-layout.spec.ts` |
| `CNT-003.S5` | unit | `projects/medra/ui/src/lib/panel/panel-layout.spec.ts` |
| `CNT-003.S6` | unit | `projects/medra/ui/src/lib/panel/panel-layout.spec.ts` |
| `CNT-003.S7` | unit | `projects/medra/ui/src/lib/panel/panel-layout.spec.ts` |
| `CNT-104.S1` | e2e | `e2e/site/panel-docs.spec.ts` |

## Accessibility

- **Roles:** the toggle button keeps `aria-expanded`, `aria-controls` and its labels. A toggleable panel with a visible header gives its content `role="region"` named by the header's title through `aria-labelledby`; a static panel's content has no role, since it is not disclosed by a control. The header text is a real heading of level `headerLevel`.
- **Keyboard:** the toggle button is a native button: Tab reaches it, Enter and Space toggle. `medPanelIcons` controls are their own Tab stops and never toggle the panel.
- **Focus visibility:** the toggle button and demo controls use `medButton`, which has its own focus ring.
- **Contrast:** the panel's colors are unchanged; the footer divider reuses the header border tokens; demo text uses surface tokens with `dark:` pairs.

## Decisions

### D-01: Projection slots for header, actions and footer; a template only for the toggle icon

**Choice:** `medPanelHeader`, `medPanelIcons` and `medPanelFooter` are attribute slots; the toggle indicator is a `#toggleIcon` template.
**Alternatives:** `#header`, `#icons` and `#footer` templates, like PrimeNG.
**Rationale:** Projection is the library's convention for static regions (Card, Toolbar); the indicator depends on `collapsed`, which only a template context can pass.

### D-02: Region only for a toggleable panel with a header

**Choice:** `role="region"` and `aria-labelledby` only while `toggleable` and `showHeader` are both true.
**Alternatives:** Always a region, as PrimeNG renders it.
**Rationale:** A region is a landmark; giving every static panel one would flood the landmark list, and without a visible header it would have no name.

### D-03: Header actions never toggle

**Choice:** A click inside `medPanelIcons` does not toggle the panel, even with `toggler="header"`.
**Alternatives:** Let the click bubble and toggle, or require consumers to stop propagation.
**Rationale:** An action button in the header has its own purpose; toggling as a side effect would surprise users, and asking every consumer to stop propagation is easy to forget.
