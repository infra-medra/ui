# Proposal: scale-default-icon-size

## Why

After migrating from Heroicons 24×24 padded SVGs to Font Awesome 7.3.1 glyphs, the `1.5rem` (`24px`) default `--icon-size` renders noticeably oversized in components and buttons that do not pass an explicit `size-*` class (such as `Paginator` navigation arrows and `CodeBlock` copy buttons). Lowering the global default `--icon-size` to `1rem` (`16px`), scoping `--icon-size` per `Button` size variant, and explicitly sizing `Paginator` navigation icons restores balanced proportions across the library.

## What Changes

- Update `:root { --icon-size: 1rem; }` in `tailwind-theme-medraui.css` and update `IconComponent` fallback classes from `1.5rem` to `1rem`.
- Add `--icon-size` scaling to `buttonVariants` in `button.styles.ts` (`sm`: `[--icon-size:0.875rem]`, `default`: `[--icon-size:1rem]`, `lg`: `[--icon-size:1.25rem]`).
- Add `class="size-4"` to `PaginatorComponent` navigation `<med-icon>` elements (`first`, `previous`, `next`, `last`).
- Update `--icon-size` documentation text on the site (`foundations-overview`, `foundations-visual-pages`, `foundations-design-tokens.txt`, `icons.page.ts`) to reflect `1rem`.

## Scope

### In scope

- `projects/medra/ui/src/styles/tailwind-theme-medraui.css`
- `projects/medra/ui/src/lib/icon/icon.component.ts` & `icon.component.spec.ts`
- `projects/medra/ui/src/lib/icon-field/icon-field.component.spec.ts`
- `projects/medra/ui/src/lib/button/button.styles.ts` & `button.styles.spec.ts`
- `projects/medra/ui/src/lib/paginator/paginator.component.ts` & `paginator.component.spec.ts`
- Site docs references to `--icon-size: 1.5rem`

### Out of scope

- Changing explicit `size-*` icon classes on components that already specify their own size (e.g., `Checkbox`, `IconField`, `DataTable`, `Editor`).

## Track

**Track:** fast
**Rationale:** Token default adjustment and CSS-variable scoping in `buttonVariants` + `PaginatorComponent`; no breaking component API changes.
**Security:** not-relevant
**Security rationale:** CSS custom property and Tailwind utility class updates only.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `icon` | modified | ICO-004 |

## Impact

- **Code:** `tailwind-theme-medraui.css`, `icon.component.ts`, `button.styles.ts`, `paginator.component.ts`, unit specs, and site docs strings.
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
