# Plan: enhance-image-parity

## Summary

**Host and image classes.** The host binds `[class]` to `mergeClasses('inline-block', class())`, so `class` sizes and places the host, as in Inplace. The `<img>` uses `mergeClasses('block max-w-full rounded-[inherit]', imageClass())` and `[style]="imageStyle()"`; the fallback panel uses `mergeClasses('flex size-full min-h-32 min-w-32 items-center justify-center rounded-[inherit] bg-surface-100 dark:bg-surface-800', imageClass())`, so a sized image keeps its shape when it fails. The `<img>`, the preview button and the fallback inherit the host's rounding, so one `class="rounded-lg"` rounds the image, the focus ring and the indicator together (CNT-019.S6, review F-01). `loading` is bound as `attr.loading` (CNT-019.S4). The showcase keeps `class="rounded-lg"`, which now rounds the image too; the changeset tells consumers to keep rounding on `class` and move other classes meant for the image to `imageClass`.

**Image template.** A `contentChild('image')` template, when given, replaces the `<img>` (inside the preview button too) with the context `ImageTemplateContext` `{ $implicit: src, src, alt, errorCallback }`; `errorCallback(event)` runs the same handler as the native `error`, so the fallback and `imageError` still work (CNT-019.S5).

**Preview button.** Its `aria-label` is `previewLabel` plus `', ' + alt` when `alt` is set. Its classes add `rounded-[inherit]`, `focus-visible:outline-none`, the typed `focus-visible:ring-(length:--focus-ring-width)` and brand ring colors, without an offset. The indicator overlay shows on `group-hover` and `group-focus-visible` (`group-focus-visible:opacity-100` and the same dimmed background); `#indicator` replaces the magnifier (CNT-020.S5).

**Preview overlay.** `openPreview()` passes to `ImagePreviewComponent`: `src` as `previewImageSrc() ?? src()`, `srcSet` and `sizes` from `previewImageSrcSet` and `previewImageSizes`, `alt`, the six labels, the `#preview` template and the five icon templates. The preview component gains `srcSet`, `sizes`, `dialogLabel` (default "Image preview", used when `alt` is empty), `previewTemplate` and the icon template inputs; each toolbar button renders its template when given and the current icon otherwise. With `#preview`, the overlay renders it with `ImagePreviewTemplateContext` `{ $implicit: src, src, alt, transform }`, where `transform` is the current `rotate(...) scale(...)` string, instead of its own `<img>` (CNT-020.S7–S9).

**Focus.** The close button carries the `cdkFocusInitial` attribute, which the CDK focus trap that `OverlayService` already creates uses as its initial element, and the preview component also focuses it in `afterNextRender` (D-03), so the overlay opens with focus on close; `OverlayService` already restores focus to the preview button on close (CNT-020.S6).

The TSDoc of both components is rewritten. CNT-019.S1–S3 and CNT-020.S1–S4 keep their behavior.

**Docs.** `image.page.ts` is rewritten with `EXAMPLES` and seven sections; new demos and prose replace the two old ones. The demos use original inline SVG scenes, so nothing depends on an external host:

- Basic: an image with `width` and `height`.
- Preview: `preview` with the zoom and rotate toolbar.
- Preview source: a small thumbnail and a larger, different `previewImageSrc`.
- Lazy loading: `loading="lazy"`.
- Fallback: a missing image with `alt` and `imageError`.
- Template: `#indicator` and custom toolbar icons.
- Accessibility: `alt`, the composed preview button name with a custom `previewLabel`, a custom `closeLabel` and keyboard prose.

A `minor` changeset records the API and the `class` migration (CNT-110).

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | New members are `input()`s, `contentChild()`s and `computed()`s. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | `class` and `imageClass` go through `mergeClasses`; the fallback keeps its `dark:` surface. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | The preview keeps `OverlayService.openGlobal()` and its focus trap; icons stay `med-icon`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | Not a form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | CNT-019 maps to the red task T001 before T004 and CNT-020 to the red task T002 before T005; CNT-110.S1, which checks focus rings, real focus movement and image loading, maps to the red Playwright task T003 before T006. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; CNT-020.S5, S6, S8 and CNT-110.S1 check them. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo scenes and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | The six preview labels become `med-image` inputs with the current English defaults. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/image-parity.md` is `minor`. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | CNT-020.S5 leaves `previewLabel` unbound. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/image`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/image-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed and `OverlayModule`, reading the overlay from `.cdk-overlay-container` as the existing spec does; Playwright against the built site for focus rings, focus movement and real image loading.
- **Existing tests:** `image.component.spec.ts` keeps its assertions; if an outcome one of them asserts changes, that case is reported to the user before any edit. It has no scenario tags, so CNT-019.S1–S3 and CNT-020.S1–S4 are repeated as tagged cases in the new spec files next to the new scenarios.
- **Task checks:** each task's verify command runs only the spec files that task writes or turns green, plus the existing image spec.
- **Defaults:** CNT-020.S5 leaves `previewLabel` unbound.
- **Public surface checklist:** `class` on the host, `imageClass`, `imageStyle`, `loading`, `previewImageSrc`, `previewImageSrcSet`, `previewImageSizes`, the six labels, the eight templates, `ImageTemplateContext`, `ImagePreviewTemplateContext`, initial focus.

| Scenario | Level | Test location |
|---|---|---|
| `CNT-019.S1` | unit | `projects/medra/ui/src/lib/image/image-display.spec.ts` |
| `CNT-019.S2` | unit | `projects/medra/ui/src/lib/image/image-display.spec.ts` |
| `CNT-019.S3` | unit | `projects/medra/ui/src/lib/image/image-display.spec.ts` |
| `CNT-019.S4` | unit | `projects/medra/ui/src/lib/image/image-display.spec.ts` |
| `CNT-019.S5` | unit | `projects/medra/ui/src/lib/image/image-display.spec.ts` |
| `CNT-019.S6` | unit | `projects/medra/ui/src/lib/image/image-review.spec.ts` |
| `CNT-020.S1` | unit | `projects/medra/ui/src/lib/image/image-preview.spec.ts` |
| `CNT-020.S2` | unit | `projects/medra/ui/src/lib/image/image-preview.spec.ts` |
| `CNT-020.S3` | unit | `projects/medra/ui/src/lib/image/image-preview.spec.ts` |
| `CNT-020.S4` | unit | `projects/medra/ui/src/lib/image/image-preview.spec.ts` |
| `CNT-020.S5` | unit | `projects/medra/ui/src/lib/image/image-preview.spec.ts` |
| `CNT-020.S6` | unit | `projects/medra/ui/src/lib/image/image-preview.spec.ts` |
| `CNT-020.S7` | unit | `projects/medra/ui/src/lib/image/image-preview.spec.ts` |
| `CNT-020.S8` | unit | `projects/medra/ui/src/lib/image/image-preview.spec.ts` |
| `CNT-020.S9` | unit | `projects/medra/ui/src/lib/image/image-preview.spec.ts` |
| `CNT-110.S1` | e2e | `e2e/site/image-docs.spec.ts` |

## Accessibility

- **Roles:** the image keeps its `alt`; the preview trigger is a native `button` named by `previewLabel` and the `alt`; the overlay is a `dialog` with `aria-modal`, named by `alt` or `previewDialogLabel`; its toolbar buttons are native buttons with label inputs; the fallback icon is labeled from `alt` or hidden.
- **Keyboard:** Tab reaches the preview button; Enter and Space open it; focus moves to the close button, Tab cycles through the toolbar inside the focus trap, Escape closes, and focus returns to the preview button.
- **Focus visibility:** the preview button shows the library's typed focus ring and its indicator on keyboard focus; the toolbar buttons keep `medButton`'s ring.
- **Contrast:** the indicator icon stays white over the 40% dark overlay, as today.

## Decisions

### D-01: `class` on the host, `imageClass` on the image

**Choice:** Move `class` to the host only and add `imageClass` and `imageStyle` for the `<img>`.
**Alternatives:** Keep `class` on the `<img>` and add `imageClass` as an alias.
**Rationale:** Angular keeps a static `class` attribute on the host even when an input is aliased to `class`, so today the classes land on both elements; making `class` the host's, as in Inplace and Divider, ends that duplication and matches PrimeNG's `imageClass`. The changeset explains the migration.

### D-02: Preview template context without a callback

**Choice:** `#preview` receives `src`, `alt` and `transform`.
**Alternatives:** PrimeNG's `style` and `previewCallback`.
**Rationale:** The overlay's backdrop sits outside the panel, so a click on the image never closes it and needs no callback to stop that; `transform` is the one style the toolbar changes.

### D-03: Focus the close button explicitly as well

**Choice:** Besides `cdkFocusInitial`, the preview component focuses its close button in `afterNextRender`.
**Alternatives:** Rely on the CDK focus trap alone.
**Rationale:** The trap skips elements it cannot measure, so in jsdom it focuses nothing and CNT-020.S6 could not be tested at unit level. In a browser both target the same button, so whichever runs second changes nothing; the trap still cycles Tab, and `OverlayService` records the trigger before either runs, so focus still returns to it (review F-02). The trap logs a "not focusable" warning in jsdom, which is expected.
