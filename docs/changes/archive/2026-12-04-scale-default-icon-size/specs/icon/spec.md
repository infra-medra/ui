# Delta: Icon

**Capability:** `icon`
**ID prefix:** `ICO`
**Paths:** `projects/medra/ui/src/styles/tailwind-theme-medraui.css`, `projects/medra/ui/src/lib/icon/**`, `projects/medra/ui/src/lib/button/button.styles.ts`, `projects/medra/ui/src/lib/paginator/paginator.component.ts`

## Purpose

Adjusts the default `--icon-size` token to `1rem` (`16px`) for Font Awesome glyph proportions and scopes `--icon-size` automatically on `Button` size variants.

## ADDED Requirements

### REQ ICO-004: Proportional default icon size and button size scaling

The default `--icon-size` token in `tailwind-theme-medraui.css` and `IconComponent` fallback SHALL be `1rem` (`16px`), `buttonVariants` SHALL scope `--icon-size` per size (`sm`: `0.875rem`, `default`: `1rem`, `lg`: `1.25rem`), and `PaginatorComponent` navigation icons SHALL use `size-4`.

#### Scenario ICO-004.S1: Default icon size and button size icon scaling apply automatically

- **Given** a `<med-icon name="fa-regular fa-copy" />` with no explicit `size-*` class and buttons with `size="sm"`, `default`, and `size="lg"`
- **When** they are rendered
- **Then** the standalone icon uses `size-[var(--icon-size,1rem)]` and `text-[length:var(--icon-size,1rem)]`, and the buttons include `[--icon-size:0.875rem]`, `[--icon-size:1rem]`, and `[--icon-size:1.25rem]` respectively
