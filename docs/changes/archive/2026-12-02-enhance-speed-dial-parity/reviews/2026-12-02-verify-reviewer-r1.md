# Review: enhance-speed-dial-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 2 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

The implementation matches the deltas, and a Chromium run on the built site confirmed that radial layouts still place their actions around the main button now that the items live in their own `role="menu"` element. The verdict is `fail` because two tagged unit tests satisfy their scenario's default-value Given clause by binding the default from the host (BTN-009.S4 `hideOnClickOutside`, BTN-012.S6 `rotateAnimation`). Article XI forbids this, and the plan's Constitution Check says those tests leave the defaults unset. There is also a real bug: link items get `target="null"`, so a `url` action without a `target` opens in a new browsing context named "null".

## Findings

### F-01 [critical] BTN-009.S4 and BTN-012.S6 pass the defaults they rely on from the host (Article XI)

**Where:** `projects/medra/ui/src/lib/speed-dial/speed-dial-menu.spec.ts:19,29,120` · BTN-009.S4; `projects/medra/ui/src/lib/speed-dial/speed-dial-layout.spec.ts:30,42,192` · BTN-012.S6; also `speed-dial-menu.spec.ts:18,28,93` · BTN-009.S3
**Problem:** Article XI says a tagged test "MUST NOT satisfy a Given clause by passing the expected value in from its host" and must leave inputs unset where the scenario relies on the library's defaults. BTN-012.S6 says "with `rotateAnimation` at its default", but the host binds `[rotateAnimation]="rotateAnimation()"` with `signal(true)`. BTN-009.S4's first half relies on the default `hideOnClickOutside: true`, but the host binds `[hideOnClickOutside]="hideOnClickOutside()"` with `signal(true)`. Both tests would still pass if either default changed to `false` (component lines 247 and 249). BTN-009.S3's "`ariaLabelledBy` unset" is also met by binding `undefined` from the host. The plan's Constitution Check row XI claims "BTN-009.S4 relies on the default `true` … BTN-012.S6 leaves `rotateAnimation` unset first", and that is not what the locked tests do. The e2e Accessibility demo does exercise the `hideOnClickOutside` default in a browser. Nothing exercises the `rotateAnimation` default.
**Fix:** With the user's authorization for a locked-test edit (`medra task done … --allow-test-edit --reason`), make the default part of each scenario render a host that does not bind the input. For example, add a second host component without the `[rotateAnimation]` / `[hideOnClickOutside]` / `[ariaLabelledBy]` binding, or set the input through `fixture.componentRef.setInput` only for the `false` / `external-label` step. Then assert the default behavior first and the overridden behavior second.

### F-02 [major] Link items render `target="null"` when the item has no `target`

**Where:** `projects/medra/ui/src/lib/speed-dial/speed-dial.component.ts:148,169` · BTN-010
**Problem:** `[target]="item.target ?? null"` is a property binding, and `HTMLAnchorElement.target` is a non-nullable DOMString, so `null` becomes the string `"null"`. In Chromium on the built docs site, both router actions of the Router demo carry `target="null"`, and `document.createElement('a').target = null` yields `getAttribute('target') === "null"`. A `url` item without `target` therefore opens its URL in a new browsing context named "null" instead of the current one, which contradicts "an item with `url` SHALL render as a link to that URL with its `target`". Router items survive only because `MenuRouterLinkDirective` reads `item.target`, not the attribute. BTN-010.S3 tests only `target: '_blank'`, so it cannot see this.
**Fix:** Bind `[attr.target]="item.target ?? null"` on both anchors. Add a test (new untagged case or a new spec file, since `speed-dial-items.spec.ts` is locked) asserting that a `url` item and a `routerLink` item without `target` have no `target` attribute.

### F-03 [major] The e2e asserts that the layouts open, not where their actions go

**Where:** `e2e/site/speed-dial-docs.spec.ts:19-27,77-88` · BTN-015.S1, BTN-012 (Article V)
**Problem:** `openDial` only checks `aria-expanded` and the first action's opacity. The Linear check never asserts that the four dials open up, down, right and left. The Circle, Semi circle and Quarter circle checks never assert that the actions sit around the main button. BTN-012.S4's diagonal placement is checked only as inline `transform` strings in jsdom. Article V requires a real-browser check for layout- or CSS-dependent scenarios, and the plan's row V says BTN-015.S1 "checks the layouts open in a browser". The move to a separate `role="menu"` element (D-02) is exactly the kind of change that could break placement while these assertions stay green. I checked placement by hand in Chromium and it is correct: centre offsets from the main button were circle at radius 90 across six positions; semi-circle up at (-90,0), (0,-90), (90,0); quarter-circle down-right at (100,0), (71,71), (0,100), with the other three diagonals mirrored; linear up/down/right/left at 46/90/134 px along the expected axis. The main button stayed clickable under the `pointer-events-none` radial menu, and actions were clickable. None of this is locked in by a test.
**Fix:** In the e2e (with authorization, since it is locked, or in a new spec), measure each action's bounding-box centre against the main button's centre. Assert the sign of the offset per Linear direction (for example `dy < 0` for `up`) and, for the radial demos, a distance of about `radius` and the quadrant implied by each diagonal.

### F-04 [minor] The outside-press listener is not the capture listener its comment and the plan describe

**Where:** `projects/medra/ui/src/lib/speed-dial/speed-dial.component.ts:305,313` · BTN-009
**Problem:** The plan says "a capture `pointerdown` listener on the document", and the source comment says "a capture listener, so a target that stops propagation still closes the dial". But `this.renderer.listen(this.document, 'pointerdown', …)` passes no options, so it is a bubbling listener. An outside control that stops `pointerdown` propagation leaves the dial open, and the comment misleads the next reader.
**Fix:** Pass `{ capture: true }` as the fourth argument (`Renderer2.listen` takes `ListenerOptions` in Angular 21), or correct the comment and the plan to describe a bubbling listener.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `BTN-009` | `speed-dial-menu.spec.ts` BTN-009.S1–S4 (T001 red, T005 green); component lines 121–140 (ids, `aria-haspopup`, `aria-controls`, `aria-label`/`aria-labelledby`, `buttonClass`), the `role="menu"` element, outside-press effect; e2e Accessibility closes on an outside click with the default `hideOnClickOutside`; Chromium check: outside click closes without focusing the main button. Test-quality gap in F-01 | met |
| `BTN-010` | `speed-dial-items.spec.ts` BTN-010.S1–S4 (T002 red, T006 green); `visibleItems`, router and `url` anchors with `menuitem`, arrow order over links, tooltip gated by `tooltipPosition`; e2e Router and Tooltip sections. A `url` item without `target` gets `target="null"` (F-02) | partial |
| `BTN-012` | `speed-dial-layout.spec.ts` BTN-012.S1–S6 plus the straight-`up` quarter-circle case (T003 red, T007 green; the authorized test edit moved the `rotate-45` check to `med-icon`'s inner `svg`, where `med-icon` applies its `class` input, with no change in meaning); `QUARTER_CIRCLE_START_ANGLE` and `verticalDirection` in `speed-dial.styles.ts`; Chromium placement check (F-03). `rotateAnimation` defaults to `true` at component line 247 but no test exercises the default (F-01) | met |
| `BTN-015` | `e2e/site/speed-dial-docs.spec.ts` BTN-015.S1 (T004 red, T008 green): ten `example-*` sections in "On this page", prose/demo/code counts, and each section's behavior; `speed-dial.page.ts` `EXAMPLES`; API table generated with the new inputs. Placement depth in F-03 | met |
