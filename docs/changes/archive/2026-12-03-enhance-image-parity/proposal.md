# Proposal: enhance-image-parity

## Why

`med-image` covers PrimeNG Image's core: `src`, `alt`, `width`, `height`, `srcSet`, `sizes`, `preview` with zoom, rotate and close, the `imageError`, `opened` and `closed` events, and a broken-image fallback. These problems and gaps remain:

- The preview button shows no focus ring, and its magnifier indicator appears only on hover, never on keyboard focus.
- The preview button's `aria-label` ("View larger image") replaces the image's `alt` as its name, so a screen reader never hears which image it opens.
- When the preview opens, focus lands on "Rotate left"; PrimeNG puts it on the close button.
- A `class` on `med-image` lands on both the host and the `<img>`, because the input is aliased to `class` and Angular also keeps the attribute on the host.
- The preview cannot use a different, larger source (PrimeNG `previewImageSrc`, `previewImageSrcSet`, `previewImageSizes`).
- The `<img>` takes no separate class or style (PrimeNG `imageClass`, `imageStyle`) and no `loading` attribute.
- There are no `indicator`, `image`, `preview`, `zoominicon`, `zoomouticon`, `rotatelefticon`, `rotaterighticon` or `closeicon` templates.
- The preview toolbar labels exist only on the internal preview component, so they cannot be translated.

The docs page has two demos, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- The preview button gets the library's typed focus ring, and its indicator also shows on keyboard focus.
- The preview button's name becomes `previewLabel` followed by the `alt` ("View larger image, Sunset over the bay"), or `previewLabel` alone without `alt`.
- The preview opens with focus on its close button; closing it still returns focus to the preview button.
- `class` now applies to the host only; new `imageClass` and `imageStyle` apply to the `<img>` (and `imageClass` to the fallback panel). The changeset says how to migrate.
- New `previewImageSrc`, `previewImageSrcSet` and `previewImageSizes`, used by the preview instead of `src`.
- New `loading` input (`'lazy' | 'eager'`), passed to the `<img>`.
- New templates: `#indicator`, `#image` (with `src`, `alt` and `errorCallback`), `#preview` (with `src`, `alt` and `transform`), and `#zoominicon`, `#zoomouticon`, `#rotatelefticon`, `#rotaterighticon` and `#closeicon`.
- New `zoomInLabel`, `zoomOutLabel`, `rotateLeftLabel`, `rotateRightLabel`, `closeLabel` and `previewDialogLabel` inputs, passed to the preview, with the current English defaults.
- The TSDoc is rewritten.
- The docs page moves to the current pattern with seven sections (Basic, Preview, Preview source, Lazy loading, Fallback, Template, Accessibility) and a new E2E spec.

## Scope

### In scope

- `projects/medra/ui/src/lib/image/image.component.ts` and `image-preview.component.ts`, with Jest tests first in new spec files; `image.component.spec.ts` keeps its assertions.
- `.changeset/image-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/showcase/src/app/app.html`, moving its `med-image` classes to `imageClass`.
- `projects/site/src/app/pages/docs/components/image.page.ts`, demos `demos/image-*.demo.{ts,html}`, prose `content/docs/image-*.txt`, replacing the old demos and prose.
- New `e2e/site/image-docs.spec.ts`.

### Out of scope

- `appendTo`, because the preview uses the library's global overlay.
- `modalEnterAnimation`, `modalLeaveAnimation`, `motionOptions` and `maskMotionOptions`, because `OverlayService` has no enter or leave lifecycle.
- `SafeUrl` sources, pass-through, design-token and unstyled options.
- Pan or wheel zoom, which PrimeNG does not offer either.

## Track

**Track:** full
**Rationale:** Changes the inputs, templates, class handling and accessibility of `med-image` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Displays consumer-provided image URLs through Angular's sanitized `src` binding, as today; no user data, authentication, secret or dependency is involved.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `content-containers` | modified | CNT-019, CNT-020, CNT-110 |

## Impact

- **Code:** `projects/medra/ui/src/lib/image/**`, `.changeset/image-parity.md`, `projects/showcase/src/app/app.html`, `projects/site/src/app/pages/docs/components/image.page.ts`, `demos/image-*`, `content/docs/image-*.txt`, `e2e/site/image-docs.spec.ts`.
- **Interfaces:** `ImageComponent` gains `imageClass`, `imageStyle`, `loading`, `previewImageSrc`, `previewImageSrcSet`, `previewImageSizes`, the preview label inputs, the templates and the `ImageTemplateContext` and `ImagePreviewTemplateContext` types; `class` moves to the host only.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
