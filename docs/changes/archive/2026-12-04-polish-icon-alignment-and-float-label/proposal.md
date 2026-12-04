# Proposal: polish-icon-alignment-and-float-label

## Why

After switching the default icon library to Font Awesome 7 CSS classes, `<med-icon>` `<i>` elements render as `inline-block` (overridden by Font Awesome's `--fa-display` rule) and inherit parent font sizes, causing icons inside `Button`, `SplitButton`, `IconField`, `DatePicker`, `InputNumber`, and small `Checkbox` controls to look vertically misaligned or oversized; meanwhile `FloatLabel` `variant="over"` and `variant="in"` use disproportionate vertical offsets (`-top-6` / `pt-6 pb-2`). Fixing `IconComponent`'s `--fa-display: inline-flex` centering, `Checkbox` icon font sizing, and `FloatLabel` `over`/`in` spacing restores balanced, pixel-accurate alignment across the library.

## What Changes

- Update `IconComponent` (`projects/medra/ui/src/lib/icon/icon.component.ts`) to center the host (`inline-flex items-center justify-center shrink-0`), apply `[--fa-display:inline-flex]`, `[--fa-width:1em]`, and `leading-none` (after `text-*` so `tailwind-merge` retains it) on `<i>` font icons, and derive matching `text-[...]` font sizes from `size-*` overrides so Font Awesome glyphs scale and center cleanly inside their box.
- Update `CheckboxComponent` (`projects/medra/ui/src/lib/checkbox/checkbox.component.ts`) `ICON_SIZE_CLASS` (`sm: 'size-2.5 text-[10px]'`, `default: 'size-3 text-xs'`, `lg: 'size-3.5 text-sm'`) so the checkmark/indeterminate Font Awesome glyph scales proportionally inside `sm`, `default`, and `lg` checkboxes.
- Update `RatingComponent` (`projects/medra/ui/src/lib/rating/rating.component.ts`) half-star clipping `<span>` to `inline-flex items-center` so half-star overlays align with the outline star underneath.
- Update `FloatLabelComponent` (`projects/medra/ui/src/lib/float-label/float-label.component.ts`) and `FloatLabelTextDirective` (`projects/medra/ui/src/lib/float-label/float-label-text.directive.ts`) so `variant="over"` uses proportional `-top-4` / `mt-4` spacing above the border and `variant="in"` uses `pt-5 pb-1.5` with `top-1.5 translate-y-0` inside the field.
- Fix `DataTableComponent` (`projects/medra/ui/src/lib/data-table/data-table.component.ts`) top frozen rows (`frozenTopBody`) so scrolled body rows never bleed through a gap between `<thead>` and `#frozenTopBody` or behind frozen rows.
- Update unit tests (`icon.component.spec.ts`, `float-label.component.spec.ts`, `checkbox.component.spec.ts`, `rating.component.spec.ts`) and add real-browser Playwright layout assertions across `button-docs.spec.ts`, `split-button-docs.spec.ts`, `checkbox-docs.spec.ts`, `float-label-docs.spec.ts`, and `data-table-frozen.spec.ts`.

## Scope

### In scope

- `IconComponent` `<i>` flex display & `--icon-size` font sizing
- `CheckboxComponent` `sm`/`default`/`lg` icon font sizing
- `FloatLabel` `over` and `in` vertical spacing and padding
- Unit tests and real-browser Playwright verification

### Out of scope

- Changing `FloatLabel` `variant="on"` (already centered on the border)
- Changing SVG icon rendering (`<svg>` already uses `size-[var(--icon-size,1.5rem)]`)

## Track

**Track:** fast
**Rationale:** Localized styling/alignment polish to `IconComponent`, `CheckboxComponent`, and `FloatLabel` with no public API breaking changes.
**Security:** not-relevant
**Security rationale:** Pure CSS/template class adjustments on UI components.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `icon` | modified | `ICO-001` |

## Impact

- **Code:** `projects/medra/ui/src/lib/icon/icon.component.ts`, `projects/medra/ui/src/lib/checkbox/checkbox.component.ts`, `projects/medra/ui/src/lib/rating/rating.component.ts`, `projects/medra/ui/src/lib/float-label/float-label.component.ts`, `projects/medra/ui/src/lib/float-label/float-label-text.directive.ts`, `projects/medra/ui/src/lib/data-table/data-table.component.ts`, and their `.spec.ts` / `e2e/site/*.spec.ts` files.
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
