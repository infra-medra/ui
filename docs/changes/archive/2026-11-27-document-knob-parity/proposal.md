# Proposal: document-knob-parity

## Why

Knob documentation (`projects/site/src/app/pages/docs/components/knob.page.ts`) currently has only Basic and Custom colors/value formatting without `EXAMPLES` ("On this page"), while `KnobComponent` already supports all 14 PrimeNG parity sections (`Basic`, `Min/Max`, `Step`, `Template`, `Stroke`, `Size`, `Color`, `Reactive`, `ReadOnly`, `Disabled`, `Template Driven`, `Reactive Forms`, `Signal Forms`, `Accessibility`).

## What Changes

Add `EXAMPLES` ("On this page") with `example-*` IDs and all 14 documented sections (`Basic`, `Min/Max`, `Step`, `Template`, `Stroke`, `Size`, `Color`, `Reactive`, `ReadOnly`, `Disabled`, `Template Driven`, `Reactive Forms`, `Signal Forms`, `Accessibility`) to `knob.page.ts` with `.txt` prose, interactive demos, and Playwright E2E coverage (`e2e/site/knob-docs.spec.ts`).

## Scope

### In scope

- Update `projects/site/src/app/pages/docs/components/knob.page.ts` with `EXAMPLES` ("On this page") and all 14 sections.
- Add `.txt` prose files in `projects/site/src/content/docs/knob-*.txt` and demo components in `projects/site/src/app/pages/docs/components/demos/knob-*.demo.{ts,html}`.
- Add Playwright E2E spec `e2e/site/knob-docs.spec.ts`.

### Out of scope

- Library changes in `projects/medra/ui/` (`KnobComponent` already supports every PrimeNG feature).
- Non-applicable PrimeNG sections (`Pass Through`, `Styled`/`Unstyled`, `Document` — MedraUi uses Tailwind/CVA tokens and dedicated API docs).

## Track

**Track:** fast
**Rationale:** Documentation-only change with zero library API changes.

## Capabilities

None. (Documentation-only change; `KnobComponent` API unchanged.)

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/knob.page.ts`, `projects/site/src/app/pages/docs/components/demos/knob-*.demo.{ts,html}`, `projects/site/src/content/docs/knob-*.txt`, `e2e/site/knob-docs.spec.ts`
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
