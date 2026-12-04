# Proposal: enhance-image-compare-parity

## Why

`med-image-compare` covers PrimeNG ImageCompare's core: two stacked images with a draggable divider, a keyboard slider handle and a disabled state, plus `[(position)]`, `step`, alts and a per-image fallback. These problems and gaps remain:

- The handle's focus ring uses the untyped `ring-(--focus-ring-width)` with an offset, which draws no ring.
- The host is `touch-none`, so on a touch screen the page cannot scroll while a finger is on the image.
- A click or drag never focuses the handle, because `pointerdown` prevents the default, so a user cannot continue with the arrow keys after clicking.
- Both images are `aria-hidden`, so `beforeAlt` and `afterAlt` never reach assistive technology and the handle is only named "Comparison position".
- The images cannot be replaced by other content (PrimeNG's `left` and `right` templates).
- The handle takes no `aria-labelledby`, `tabindex` or class (PrimeNG `ariaLabelledby`, `tabindex`).
- PageUp and PageDown do nothing; PrimeNG moves 10 steps.
- The handle has no `aria-valuetext`.

The docs page has one demo, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- The handle uses the typed `ring-(length:--focus-ring-width)` without an offset.
- The host uses `touch-action: pan-y`, so vertical page scrolling works over the image and horizontal drags still move the divider.
- `pointerdown` focuses the handle without scrolling, unless disabled.
- A touch moves the divider and focuses the handle only after it moves horizontally or lifts without moving, so a vertical swipe leaves both alone.
- The handle gets `aria-describedby` pointing to visually hidden text "Before: {beforeAlt}. After: {afterAlt}.", present only when at least one alt is set; the "Before" and "After" words come from new `beforeLabel` and `afterLabel` inputs.
- New `#before` and `#after` templates, with `#left` and `#right` accepted as synonyms, replace the images; `beforeSrc` and `afterSrc` become optional.
- New `ariaLabelledby`, `tabindex` (default 0, still -1 when disabled) and `handleClass` inputs.
- PageUp and PageDown move the position by 10 steps, clamped to 0–100.
- New `valueText` input sets `aria-valuetext` with `{value}` replaced; unset by default.
- The TSDoc is rewritten.
- The docs page moves to the current pattern with six sections (Basic, Templates, Responsive, Controlled, Disabled, Accessibility) and a new E2E spec.

## Scope

### In scope

- `projects/medra/ui/src/lib/image-compare/image-compare.component.ts`, with Jest tests first in a new spec file; `image-compare.component.spec.ts` keeps its assertions.
- `.changeset/image-compare-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/image-compare.page.ts`, demos `demos/image-compare-*.demo.{ts,html}`, prose `content/docs/image-compare-*.txt`, replacing the old demo and prose.
- New `e2e/site/image-compare-docs.spec.ts`.

### Out of scope

- Pass-through, design-token and unstyled options; `handleClass` covers styling the handle.

## Track

**Track:** full
**Rationale:** Changes inputs, templates, keyboard and accessibility of `med-image-compare` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Displays consumer-provided image URLs through Angular's sanitized `src` binding, as today; no user data, authentication, secret or dependency is involved.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `content-containers` | modified | CNT-021, CNT-111 |

## Impact

- **Code:** `projects/medra/ui/src/lib/image-compare/**`, `.changeset/image-compare-parity.md`, `projects/site/src/app/pages/docs/components/image-compare.page.ts`, `demos/image-compare-*`, `content/docs/image-compare-*.txt`, `e2e/site/image-compare-docs.spec.ts`.
- **Interfaces:** `ImageCompareComponent` gains the `before`/`after` (and `left`/`right`) templates, `ariaLabelledby`, `tabindex`, `handleClass`, `valueText`, `beforeLabel` and `afterLabel`; `beforeSrc` and `afterSrc` become optional.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
