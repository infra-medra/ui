import { FOUNDATIONS_GROUPS, isFoundationsSlug } from './site-nav';

const EXPECTED_GROUPS = [
  { label: 'Foundations', slugs: ['overview'] },
  { label: 'Brand', slugs: ['brand-identity'] },
  {
    label: 'Design language',
    slugs: ['color', 'typography', 'spacing', 'shape-elevation', 'motion', 'iconography'],
  },
  { label: 'Theming', slugs: ['design-tokens', 'theming'] },
  { label: 'Principles', slugs: ['accessibility', 'forms', 'overlays', 'i18n'] },
];

const EXPECTED_SLUGS = EXPECTED_GROUPS.flatMap((g) => g.slugs);

describe('site-nav FOUNDATIONS_GROUPS', () => {
  it('FND-001.S1: organizes Foundations into the 5 expected groups and 14 slugs', () => {
    expect(FOUNDATIONS_GROUPS.map((g) => ({ label: g.label, slugs: g.items.map((i) => i.slug) }))).toEqual(
      EXPECTED_GROUPS,
    );
  });

  it('FND-001.S1: marks overview, shape-elevation, and motion with badge NEW', () => {
    const items = FOUNDATIONS_GROUPS.flatMap((g) => g.items);
    const badged = items.filter((i) => i.badge).map((i) => [i.slug, i.badge]);
    expect(badged).toEqual([
      ['overview', 'NEW'],
      ['shape-elevation', 'NEW'],
      ['motion', 'NEW'],
    ]);
  });

  it('FND-001.S1: isFoundationsSlug accepts all 14 slugs and rejects unknown or prototype keys', () => {
    for (const slug of EXPECTED_SLUGS) {
      expect(isFoundationsSlug(slug)).toBe(true);
    }
    expect(isFoundationsSlug('unknown-slug')).toBe(false);
    expect(isFoundationsSlug('__proto__')).toBe(false);
    expect(isFoundationsSlug('constructor')).toBe(false);
  });
});
