# Proposal: enhance-chip-parity

## Why

The Chip documentation page currently lacks an "On this page" section index and `h2` section anchors, mixes its demos without dedicated sections for Icon, Image, Template, or Accessibility, and uses an external `pravatar.cc` image URL in `chip-basic.demo.html`. Users evaluating `med-chip` cannot browse dedicated PrimeNG-parity examples for labels, leading icons, images with broken-image fallback, custom `#removeicon` templates, or `removeLabel` accessibility.

## What Changes

- The `/docs/components/chip` documentation page is expanded with an "On this page" index and interactive demos for Basic, Icon, Image, Template, and Accessibility, using local `avatar-demo-images` data URIs instead of external image URLs.

## Scope

### In scope

- Expand `/docs/components/chip` with `EXAMPLES` ("On this page" TOC), section prose files, five interactive demo components, and Playwright E2E coverage (`e2e/site/chip-docs.spec.ts`).

### Out of scope

- Changes to `ChipComponent` library APIs (`projects/medra/ui/src/lib/chip/chip.component.ts`).

## Track

**Track:** fast
**Rationale:** No track criteria fire — docs-only parity expansion on an existing capability (`feedback-and-status`), no public API changes, and 3 tasks total.
**Security:** not-relevant
**Security rationale:** Static documentation prose and interactive demos using existing UI components and local data-URI images; no user input parsing, secrets, network requests, or dependencies.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `feedback-and-status` | modified | FBK-026 |

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/chip.page.ts`, `demos/chip-*.demo.*`, `projects/site/src/content/docs/chip-*.txt`, `e2e/site/chip-docs.spec.ts`
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
