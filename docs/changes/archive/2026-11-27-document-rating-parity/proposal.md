# Proposal: document-rating-parity

## Why

Rating documentation (`projects/site/src/app/pages/docs/components/rating.page.ts`) currently has only Basic and Half-star selection without `EXAMPLES` ("On this page"), while `RatingComponent` already supports every PrimeNG parity feature (`Controlled`, `Number of Stars`, `Vertical` via `class="flex-col"`, `Template` via `#onicon`/`#officon`/`#cancelicon`, `Emoji`, `ReadOnly`, `Disabled`, `Template Driven`, `Reactive Forms`, `Signal Forms`, `Accessibility`).

## What Changes

Add `EXAMPLES` ("On this page") with `example-*` IDs and 14 documented sections (`Basic`, `Controlled`, `Number of Stars`, `Half Star`, `Vertical`, `Template`, `Emoji`, `ReadOnly`, `Disabled`, `Template Driven`, `Reactive Forms`, `Signal Forms`, `Accessibility`) to `rating.page.ts` with `.txt` prose, interactive demos, and Playwright E2E coverage (`e2e/site/rating-docs.spec.ts`).

## Scope

### In scope

- Update `projects/site/src/app/pages/docs/components/rating.page.ts` with `EXAMPLES` ("On this page") and all 13 sections (`Basic`, `Controlled`, `Number of Stars`, `Half Star`, `Vertical`, `Template`, `Emoji`, `ReadOnly`, `Disabled`, `Template Driven`, `Reactive Forms`, `Signal Forms`, `Accessibility`).
- Add `.txt` prose files in `projects/site/src/content/docs/rating-*.txt` and demo components in `projects/site/src/app/pages/docs/components/demos/rating-*.demo.{ts,html}`.
- Add Playwright E2E spec `e2e/site/rating-docs.spec.ts`.

### Out of scope

- Library changes in `projects/medra/ui/` (all PrimeNG features are already supported by `RatingComponent`).

## Track

**Track:** fast
**Rationale:** Documentation-only change with zero library API changes.

## Capabilities

None. (Documentation-only change; `form-choice-inputs` spec unchanged.)

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/rating.page.ts`, `projects/site/src/app/pages/docs/components/demos/rating-*.demo.{ts,html}`, `projects/site/src/content/docs/rating-*.txt`, `e2e/site/rating-docs.spec.ts`
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
