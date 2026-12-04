# Proposal: fix-ui-visual-polish

## Why

Visual inspection of the documentation site revealed seven layout, alignment, and interaction polish issues across existing components:
1. **Steps:** `StepsComponent` merges `class` onto `<ol class="flex items-center">`, so demos passing `class="block ..."` clobber `flex` into `block` and stack steps vertically with zero spacing; strip standalone `block` from `listClass`.
2. **Paginator:** Page-number buttons use `ButtonDirective`'s `transition-colors`, causing a jarring cross-fade when `variant` switches between `filled` and `text` on click.
3. **AvatarGroup:** `AvatarComponent` uses `host: { class: 'inline-block' }`, causing CSS text-baseline misalignment between image avatars and initials avatars inside `<med-avatar-group>`.
4. **Carousel:** Prev/next navigator buttons sit `absolute` over the slide cards with minimal styling instead of styled circular outlined buttons flanking `#viewport`, `carousel-templates.demo.html` uses `arrow-left`/`arrow-right` icons not yet registered in `projects/site/src/app/app.config.ts`, and `carousel-vertical.demo.html` lacks vertical card spacing.
5. **Galleria:** `ImageComponent`'s `previewButtonClass` lacks `size-full` and `GalleriaComponent` passes `object-cover` in `class` rather than `imageClass`, leaving the main image half-width in the stage; the thumbnail strip also shows a scrollbar on 3 visible thumbnails due to missing ring/padding clearance.
6. **Image Preview:** `ImagePreviewComponent` shrinks to the initial image's small dimensions (`max-w-[90vw] max-h-[90vh]`), causing zoom-in to immediately show scrollbars inside a tiny box instead of utilizing the available viewport.
7. **OrderList:** Option rows (`<li>`) lack `flex items-center gap-2.5`, leaving 0px gap between the checkbox indicator and the label text, and `hostClass` uses `gap-2` instead of `gap-3`.
8. **Tree:** `TreeComponent` and `TreeNodeComponent` lack tri-state indeterminate (`partialSelected` / `aria-checked="mixed"`) checkbox styling when some descendants are selected in `selectionMode="checkbox"` (unlike `TreeTableComponent`).
9. **ProgressBar:** Determinate fill transition (`duration-(--transition-duration-base)`, 150ms without explicit easing) is too abrupt when `value` increments; use a smoother `duration-500 ease-out motion-reduce:transition-none` width transition.

## What Changes

- Fix host/inner layout, spacing, transition, tri-state checkbox, and icon issues across `StepsComponent`, `PaginatorComponent`, `AvatarComponent`, `CarouselComponent`, `GalleriaComponent`, `ImageComponent`, `ImagePreviewComponent`, `OrderListComponent`, `TreeComponent`, `TreeNodeComponent`, `ProgressBarComponent`, `projects/site/src/app/app.config.ts`, and affected site demos (`carousel-vertical.demo.html`, `tree-checkbox.demo.html`).

## Scope

### In scope

- Component template/class fixes in `projects/medra/ui/src/lib/{steps,paginator,avatar,carousel,galleria,image,order-list,tree,progress-bar}/`.
- Site icon registration in `projects/site/src/app/app.config.ts` and demo fixes in `projects/site/src/app/pages/docs/components/demos/carousel-vertical.demo.html` and `tree-checkbox.demo.html`.
- Unit and Playwright E2E regression tests covering these fixes.

### Out of scope

- Public API signature changes or breaking changes.

## Track

**Track:** fast
**Rationale:** Bug-fix and visual polish on existing components with no public API changes and 3 tasks total.
**Security:** not-relevant
**Security rationale:** CSS layout, flex/alignment, and icon-name fixes only; no user input parsing, auth, network, or dependencies.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|

## Impact

- **Code:** `steps.component.ts`, `paginator.component.ts`, `avatar.component.ts`, `carousel.component.ts`, `galleria.component.ts`, `image.component.ts`, `image-preview.component.ts`, `order-list.component.ts`, `tree.tokens.ts`, `tree.component.ts`, `tree-node.component.ts`, `progress-bar.component.ts`, `projects/site/src/app/app.config.ts`, `carousel-vertical.demo.html`, `tree-checkbox.demo.html`, and corresponding `.spec.ts` / `e2e/site/*.spec.ts`.
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
