# Review: enhance-inplace-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 4 · minor 3
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

The `med-inplace` rewrite does what the CNT-013 delta asks: `open()`/`close()` guards, `preventClick` limited to the click, the lazy and monotonic `#content` rendering, `closeCallback(event)`, `displayAriaLabel` with no `aria-expanded`, Escape, region classes and the typed focus ring all match the delta. The docs page meets CNT-108. The verdict is `fail` because the CNT-013.S8 test sets its own "unset" Given from the host, which breaks Article XI; the S9 not-closable clause has the same problem. Four major issues also need fixing before archive: Escape also closes an enclosing Dialog or Drawer, the demos tell authors to use labels that hide the visible value, the Image demo's logo is nearly invisible in dark mode, and the new focus-ring offset draws a white band in dark mode.

## Findings

### F-01 [critical] CNT-013.S8 (and S9's not-closable clause) satisfy a default-reliant Given by binding it from the host

**Where:** `projects/medra/ui/src/lib/inplace/inplace-parity.spec.ts:12-17`, `:32`, `:207-210`, `:243` · CNT-013.S8, CNT-013.S9, Article XI
**Problem:** S8's Given is "`displayAriaLabel` unset". The plan's Test Strategy also says "CNT-013.S8 starts with `displayAriaLabel` unset". The only host, `ProjectedHostComponent`, always binds `[displayAriaLabel]="displayAriaLabel()"` with `signal<string | null>(null)`, so the test hands in the expected value. It never leaves the input unset. Suppose the library default changed to `''`. `[attr.aria-label]` would then render `aria-label=""` for real consumers, and this test would still pass. The not-closable half of S9 (`setup((h) => (h.active = true))`, line 243) relies on `closable`'s default but binds `[closable]="false"`. S1 likewise binds `[disabled]` and `[preventClick]` to `false`. Article XI: "including the library's own defaults when the scenario relies on them, with the inputs left unset. A test MUST NOT satisfy a Given clause by passing the expected value in from its host." The plan's Constitution Check marks Article XI `pass` on exactly this point, and Complexity Tracking is "None".
**Fix:** Add a host that binds nothing except the projected views: `<med-inplace><span medInplaceDisplay>Jane Doe</span><input medInplaceContent aria-label="Name" /></med-inplace>`, plus a variant with only `[(active)]`. Use it for the unset half of S8 (no `aria-label`, no `aria-expanded`), for the not-closable Escape clause of S9, and for S1. The parity spec is locked by T001. Either get the user's authorization (`medra task done T001 --allow-test-edit --reason …`), or put these cases in a new spec file tagged with the same scenario IDs.

### F-02 [major] Escape in the content also closes an enclosing Dialog or Drawer

**Where:** `projects/medra/ui/src/lib/inplace/inplace.component.ts:213-219`; `projects/medra/ui/src/lib/overlay/overlay.service.ts:377-380` · CNT-013
**Problem:** `onContentKeydown` calls `preventDefault()` and `close(event)`, but lets the event keep bubbling. `OverlayService` closes overlays through the CDK `keydownEvents()` stream, which takes body-level keydowns, and filters only on `event.key === 'Escape'`. It does not check `defaultPrevented`. A closable inplace inside a `med-dialog` or `med-drawer` (both default `closeOnEscape: true`) therefore closes itself and the whole dialog on a single Escape. The user meant to cancel one field edit and loses the dialog. The Accessibility prose describes Escape as handled locally by the inplace, and this behavior contradicts that.
**Fix:** After handling the key, call `event.stopPropagation()` in `onContentKeydown`, so an Escape the inplace consumed never reaches an outer overlay. Keep the `defaultPrevented` check for nested controls. Add a unit case that dispatches Escape inside the content and asserts that a listener on an ancestor does not receive it (or an E2E case with an inplace in a dialog).

### F-03 [major] The recommended `displayAriaLabel` usage removes the visible value from the accessible name

**Where:** `projects/site/src/app/pages/docs/components/demos/inplace-basic.demo.html:1`, `demos/inplace-accessibility.demo.html:1`, `projects/site/src/content/docs/inplace-accessibility.txt:1-3`, `projects/medra/ui/src/lib/inplace/inplace.component.ts:48-49` · CNT-108, CNT-013, Article VI
**Problem:** `aria-label` replaces the button's content as its name. In Basic the button shows "Jane Doe" (after editing, "Ana Silva"), but its name is just "Edit name". In Accessibility it shows "jane@example.com" with the name "Edit email address". Screen-reader users therefore never hear the current value, which is the whole point of the display view. Speech-input users who say the visible text ("click Jane Doe") cannot reach the button, which fails WCAG 2.5.3 Label in Name (Level A). The prose and the TSDoc example ("e.g. "Edit name"") teach consumers this pattern.
**Fix:** Bind a name that contains the visible text. For example, use `[displayAriaLabel]="'Edit name, ' + name()"` in Basic and `displayAriaLabel="Edit email address, jane@example.com"` in Accessibility. Then reword the Accessibility prose and the `displayAriaLabel`/class TSDoc to say the label should include the displayed value. The E2E locators (`name: 'Edit name'`, `'Edit email address'`) are substring matches and still match.

### F-04 [major] Image demo shows the light-theme logo in dark mode

**Where:** `projects/site/src/app/pages/docs/components/demos/inplace-image.demo.html:3` · CNT-108, Article II
**Problem:** The demo always loads `/brand/lockup.svg`. Its wordmark paths are `fill="#1a1c1b"` (8 of 9 fills), so in dark mode the logo text is near-black on a dark surface and almost unreadable. The site header already handles this case by pairing `lockup.svg` (`dark:hidden`) with `lockup-inverted.svg` (`hidden dark:block`) at `projects/site/src/app/shell/site-header.ts:35-36`.
**Fix:** Render both images inside the content, as the header does: `<img src="/brand/lockup.svg" alt="MedraUi logo" class="h-12 w-auto dark:hidden" />` and `<img src="/brand/lockup-inverted.svg" alt="MedraUi logo" class="hidden h-12 w-auto dark:block" />`, wrapped in a `medInplaceContent` element. The E2E `getByRole('img')` ignores the `display:none` copy.

### F-05 [major] The now-effective ring offset paints a white band around the focused display button in dark mode

**Where:** `projects/medra/ui/src/lib/inplace/inplace.component.ts:148` · CNT-013, Article II
**Problem:** The typed `focus-visible:ring-offset-(length:--focus-ring-offset)` now compiles to a real 2px `--tw-ring-offset-width`. I checked `dist/showcase/styles.css`. That stylesheet declares `@property --tw-ring-offset-color { initial-value: #fff }`, and the class list sets no offset color. In dark mode the focused display button therefore gets a 2px white band inside its `dark:focus-visible:ring-brand-400` ring. It shows the same light band on any non-white light surface. No other library component shows this today. The 22 other `focus-visible:ring-offset-(--focus-ring-offset)` uses are untyped, which Tailwind compiles to `--tw-ring-offset-color: var(--focus-ring-offset)`, so their offset width stays 0. Article II requires the dark-mode appearance to be defined under `dark`.
**Fix:** Add an offset color that matches the surface in both themes, for example `focus-visible:ring-offset-surface-0 dark:focus-visible:ring-offset-surface-950`, or whichever token the site's page surface uses. Alternatively, drop the offset. Extend the S10 assertion or the E2E focus check so the chosen classes are pinned.

### F-06 [minor] The CNT-013.S7 assertion cannot tell "that click event" from any other MouseEvent

**Where:** `projects/medra/ui/src/lib/inplace/inplace-parity.spec.ts:202` · CNT-013.S7, Article XI
**Problem:** The Then clause is "`deactivate` is emitted with that click event". `toEqual([clickEvent])` compares structurally. I ran the check against the repo's `jsdom` and `expect`: `expect([new MouseEvent('click', { bubbles: true })]).toEqual([new MouseEvent('click')])` passes. An implementation that emitted a fresh event would still pass this test.
**Fix:** Assert identity: `expect(deactivated.length).toBe(1); expect(deactivated[0]).toBe(clickEvent);`. The file is locked, so this needs the same authorization path as F-01.

### F-07 [minor] Controlled demo: Save and Cancel do the same thing, and the display button is an inert tab stop

**Where:** `projects/site/src/app/pages/docs/components/demos/inplace-controlled.demo.html:3-18`, `projects/site/src/content/docs/inplace-controlled.txt` · CNT-108
**Problem:** Save and Cancel both just call `ip.close()`. The input is a static `value="Jane Doe"` that is never committed or reverted, and the display always shows "Jane Doe". A reader copying the example gets a "Save" that saves nothing and a "Cancel" that cancels nothing. Under `preventClick`, the "Jane Doe" display stays a focusable, enabled button that does nothing when activated. Keyboard and screen-reader users reach a dead control, and the prose does not mention it.
**Fix:** Bind the value through a signal: Save commits the draft and closes, Cancel restores it and closes. Add one sentence to the prose saying that with `preventClick` the display button stays focusable, so the outside control should be the obvious way in. A short `displayAriaLabel` hint would also help.

### F-08 [minor] Lazy demo's loading and loaded states are not announced

**Where:** `projects/site/src/app/pages/docs/components/demos/inplace-lazy.demo.html:5-15` · CNT-108, Article VI
**Problem:** The template has no focusable element, so opening it focuses the unnamed `tabindex="-1"` wrapper. "Loading orders…" and the list that replaces it 500 ms later go unannounced. Screen-reader users get no signal that anything loaded. D-02 rejects `aria-live` on the component root, not inside the demo's own content.
**Fix:** Wrap the `@if`/`@else` in `<div role="status" aria-live="polite">`, or put `role="status"` on the loading paragraph and give the list a heading or `aria-label`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-013` | `inplace.component.ts` implements every clause of the delta. Tagged tests: `inplace-parity.spec.ts:94-265` (S1–S10). T001 evidence is red, T003 is green, and `medra suite` is green. `mergeClasses` keeps `focus-visible:ring-(length:--focus-ring-width)`, `focus-visible:ring-offset-(length:--focus-ring-offset)` and `w-full px-0` (drops `px-2`), and keeps `gap-3` (drops `gap-1`); I checked this with the repo's tailwind-merge 3.6.0. Both typed classes compile to ring-width and offset-width in `dist/showcase/styles.css`. The S8 unset Given and the S9 not-closable clause are not tested with the inputs left unset (F-01), and S7 does not prove event identity (F-06). | partial |
| `CNT-108` | `inplace.page.ts` has `EXAMPLES` with the six ids, each `h2` followed by prose, demo and code block, then the API table (the generated `content/api/inplace.json` lists `open`, `close`, `displayAriaLabel`, `displayClass` and `contentClass`). `e2e/site/inplace-docs.spec.ts:15-120` asserts every clause of S1. T002 evidence is red, T004 is green. | met |

Notes outside the findings:

- `contentRendered` is impure but monotonic, and it is sound here. It is read only from the template, and it depends on `active()`. An `open(); close()` sequence that never reaches change detection defers rendering to the next activation, which still meets the delta.
- SSR is safe: the lazy demo's `setTimeout` runs only from `(activate)`, and `afterRenderEffect` does not run on the server.
- The `med-inplace` uses in `projects/showcase/src/app/app.html:1763-1780` need no change. The new Escape close of the closable textarea, the lazy `#content` and the removed `aria-expanded` are called out in `.changeset/inplace-parity.md` (`minor`, Article X ok).
- Out of scope, existed before this change: the library-wide untyped `ring-offset-(--focus-ring-offset)` compiles to an offset color, not a width (see F-05).
- Out of scope, existed before this change: an inplace whose `active` starts `true` moves focus into its content on first render.
