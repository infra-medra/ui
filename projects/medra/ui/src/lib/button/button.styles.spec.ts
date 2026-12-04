import { FILLED_SEVERITY_CLASSES, SOLID_SEVERITY_LABEL_CLASSES, buttonVariants } from './button.styles';

describe('buttonVariants', () => {
  it('applies filled/primary/default-size defaults with no arguments', () => {
    const classes = buttonVariants();

    expect(classes).toContain('bg-brand-700');
    expect(classes).toContain('text-white');
    expect(classes).toContain('px-4 py-2.5');
    expect(classes).toContain('focus-visible:ring-brand-500');
  });

  it.each([
    ['primary', 'bg-brand-700'],
    ['secondary', 'bg-surface-100'],
    ['info', 'bg-info-700'],
    ['success', 'bg-success-700'],
    ['warn', 'bg-warn-700'],
    ['help', 'bg-help-700'],
    ['danger', 'bg-danger-700'],
    ['contrast', 'bg-surface-950'],
  ] as const)('filled + severity=%s includes %s', (severity, expectedClass) => {
    expect(buttonVariants({ severity, variant: 'filled' })).toContain(expectedClass);
  });

  it('outlined variant uses a border and no solid background', () => {
    const classes = buttonVariants({ variant: 'outlined', severity: 'danger' });

    expect(classes).toContain('border');
    expect(classes).toContain('border-danger-500');
    expect(classes).toContain('text-danger-700');
    expect(classes).not.toContain('bg-danger-700');
  });

  it('text variant has no border and no solid background', () => {
    const classes = buttonVariants({ variant: 'text', severity: 'success' });

    expect(classes).toContain('text-success-700');
    expect(classes).not.toContain('border-success-500');
    expect(classes).not.toContain('bg-success-700');
  });

  it('link variant is underlined on hover and has no background or border', () => {
    const classes = buttonVariants({ variant: 'link', severity: 'info' });

    expect(classes).toContain('hover:underline');
    expect(classes).not.toContain('bg-info-700');
    expect(classes).not.toContain('border-info-500');
  });

  it('includes the severity focus ring color regardless of style variant', () => {
    expect(buttonVariants({ severity: 'help', variant: 'text' })).toContain('focus-visible:ring-help-500');
  });

  it.each([
    ['sm', 'px-3 py-1.5'],
    ['default', 'px-4 py-2.5'],
    ['lg', 'px-5 py-2.5'],
  ] as const)('size=%s sets padding %s', (size, expectedClass) => {
    expect(buttonVariants({ size })).toContain(expectedClass);
  });

  it.each([
    ['sm', '[--icon-size:0.875rem]'],
    ['default', '[--icon-size:1rem]'],
    ['lg', '[--icon-size:1.25rem]'],
  ] as const)('size=%s scopes --icon-size via %s [ICO-004.S1]', (size, expectedClass) => {
    expect(buttonVariants({ size })).toContain(expectedClass);
  });

  it('pill sets fully rounded corners', () => {
    expect(buttonVariants({ pill: true })).toContain('rounded-full');
  });

  it.each([
    ['sm', 'p-1.5'],
    ['default', 'p-2.5'],
    ['lg', 'p-2.5'],
  ] as const)('iconOnly + size=%s sets square padding %s', (size, expectedClass) => {
    const classes = buttonVariants({ iconOnly: true, size });
    expect(classes).toContain('aspect-square');
    expect(classes).toContain(expectedClass);
  });

  it('carries the shared disabled-state classes', () => {
    expect(buttonVariants()).toContain('disabled:pointer-events-none');
  });
});

/**
 * White text only meets WCAG AA (4.5:1) on the `700` step or darker of every severity ramp; the
 * `500` and `600` steps fall to 2.2–4.8:1. These checks keep a lighter fill from coming back.
 */
describe('severity fill contrast', () => {
  const COLORED = ['primary', 'info', 'success', 'warn', 'help', 'danger'] as const;
  const fillSteps = (classes: string): number[] =>
    [...classes.matchAll(/(?:^|\s)(?:[\w-]+:)*bg-(?:brand|info|success|warn|help|danger)-(\d+)/g)].map((m) => Number(m[1]));

  it.each(COLORED)('filled %s pairs white text with a 700+ fill in every state and scheme', (severity) => {
    const classes = FILLED_SEVERITY_CLASSES[severity];
    expect(classes).toContain('text-white');
    const steps = fillSteps(classes);
    expect(steps.length).toBeGreaterThan(0);
    expect(steps.every((step) => step >= 700)).toBe(true);
  });

  it.each(COLORED)('solid %s label pairs white text with a 700+ fill', (severity) => {
    const classes = SOLID_SEVERITY_LABEL_CLASSES[severity];
    expect(classes).toContain('text-white');
    expect(fillSteps(classes).every((step) => step >= 700)).toBe(true);
  });

  it.each(COLORED)('outlined, text and link %s labels use the 700 step on light surfaces', (severity) => {
    for (const variant of ['outlined', 'text', 'link'] as const) {
      expect(buttonVariants({ variant, severity })).toMatch(new RegExp(`(^|\\s)text-(brand|${severity})-700(\\s|$)`));
    }
  });
});
