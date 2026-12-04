import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FoundationsLayoutComponent } from './foundations-layout.component';

interface OverviewCard {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly badge?: string;
}

interface OverviewGroup {
  readonly label: string;
  readonly cards: readonly OverviewCard[];
}

const OVERVIEW_GROUPS: readonly OverviewGroup[] = [
  {
    label: 'Brand',
    cards: [
      {
        slug: 'brand-identity',
        title: 'Brand identity',
        description: 'Neutral, disciplined visual voice with teal as the default accent and Space Grotesk + IBM Plex Sans for docs.',
      },
    ],
  },
  {
    label: 'Design language',
    cards: [
      {
        slug: 'color',
        title: 'Color',
        description: '11-step brand and severity ramps, light/dark surface scales, and AA/AAA contrast pairings.',
      },
      {
        slug: 'typography',
        title: 'Typography',
        description: 'Display, body, and monospace stacks with a clear type scale from captions to hero headings.',
      },
      {
        slug: 'spacing',
        title: 'Spacing',
        description: '4px base grid, component internal padding, and section rhythm across responsive breakpoints.',
      },
      {
        slug: 'shape-elevation',
        title: 'Shape & elevation',
        badge: 'NEW',
        description: 'Radius scale from 2px to pill, hairline borders, shadow tiers, and keyboard focus rings.',
      },
      {
        slug: 'motion',
        title: 'Motion',
        badge: 'NEW',
        description: 'Snappy micro-interaction durations, easing curves, and prefers-reduced-motion fallbacks.',
      },
      {
        slug: 'iconography',
        title: 'Iconography',
        description: 'Font Awesome 7.3.1 CSS classes sized by --icon-size: 1rem, plus custom glyphs via provideIcons().',
      },
    ],
  },
  {
    label: 'Theming',
    cards: [
      {
        slug: 'design-tokens',
        title: 'Design tokens',
        description: 'CSS custom properties for brand, severity, surface, radius, and focus tokens in one @theme file.',
      },
      {
        slug: 'theming',
        title: 'Theming & dark mode',
        description: 'Interactive brand-color generator, scoped themes, and .dark class switching with zero runtime overhead.',
      },
    ],
  },
  {
    label: 'Principles',
    cards: [
      {
        slug: 'accessibility',
        title: 'Accessibility',
        description: 'WCAG AA contrast targets, full keyboard navigation, focus trapping, and ARIA semantics.',
      },
      {
        slug: 'forms',
        title: 'Forms',
        description: 'ControlValueAccessor contract, validation states, and accessible field labeling.',
      },
      {
        slug: 'overlays',
        title: 'Overlays',
        description: 'Angular CDK overlay positioning, backdrop handling, Escape dismissal, and focus restoration.',
      },
      {
        slug: 'i18n',
        title: 'Internationalization',
        description: 'Per-component text inputs with English defaults — no mandatory translation service.',
      },
    ],
  },
];

@Component({
  selector: 'app-foundations-overview',
  imports: [FoundationsLayoutComponent, RouterLink],
  template: `
    <app-foundations-layout
      slug="overview"
      group="Foundations"
      title="Overview"
      lead="The decisions behind every component."
      [showHeader]="false"
    >
      <!-- Dark hero banner -->
      <section
        class="relative overflow-hidden rounded-2xl border border-surface-800 bg-[#1a1c1b] p-6 text-surface-50 sm:p-10"
      >
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full opacity-25 blur-3xl"
          style="background: radial-gradient(circle, var(--color-teal-500), transparent 70%);"
        ></div>
        <div class="relative">
          <span
            class="inline-flex items-center rounded-full border border-teal-500/30 bg-teal-500/10 px-2.5 py-0.5 text-xs font-medium text-teal-300"
          >
            MedraUi Foundations
          </span>
          <h1 class="mt-4 font-display text-3xl font-medium tracking-tight text-white sm:text-4xl">
            The decisions behind every component.
          </h1>
          <p class="mt-3 max-w-2xl text-sm leading-relaxed text-surface-300 sm:text-base">
            Every &#64;medra.dev/ui primitive shares one CSS-first token layer, predictable Tailwind v4 variants, and
            built-in accessibility — so theming, dark mode, and brand overrides work without runtime services.
          </p>

          <dl class="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4">
            <div>
              <dt class="text-xs text-surface-400">Theme file</dt>
              <dd class="mt-1 font-display text-2xl font-medium text-white">1</dd>
            </div>
            <div>
              <dt class="text-xs text-surface-400">Semantic color ramps</dt>
              <dd class="mt-1 font-display text-2xl font-medium text-white">6</dd>
            </div>
            <div>
              <dt class="text-xs text-surface-400">Color schemes from .dark</dt>
              <dd class="mt-1 font-display text-2xl font-medium text-white">2</dd>
            </div>
            <div>
              <dt class="text-xs text-surface-400">Runtime theme services</dt>
              <dd class="mt-1 font-display text-2xl font-medium text-white">0</dd>
            </div>
          </dl>
        </div>
      </section>

      <!-- 4-step token flow -->
      <section aria-labelledby="token-flow-heading">
        <h2 id="token-flow-heading" class="font-display text-xl font-medium text-surface-900 dark:text-surface-50">
          How a token becomes a component
        </h2>
        <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
            <span class="text-xs font-semibold text-brand-700 dark:text-brand-300">1 · Palette</span>
            <p class="mt-1.5 text-sm font-medium text-surface-900 dark:text-surface-50">Tailwind v4 scales</p>
            <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">
              Raw 50–950 color ramps (<code class="font-mono">teal</code>, <code class="font-mono">slate</code>,
              <code class="font-mono">zinc</code>, <code class="font-mono">sky</code>, <code class="font-mono">red</code>).
            </p>
          </div>
          <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
            <span class="text-xs font-semibold text-brand-700 dark:text-brand-300">2 · Semantic tokens</span>
            <p class="mt-1.5 text-sm font-medium text-surface-900 dark:text-surface-50">CSS variables</p>
            <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">
              <code class="font-mono">--color-brand-*</code>, <code class="font-mono">--color-surface-*</code>, and
              <code class="font-mono">--radius-*</code> in <code class="font-mono">&#64;theme</code>.
            </p>
          </div>
          <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
            <span class="text-xs font-semibold text-brand-700 dark:text-brand-300">3 · Variants</span>
            <p class="mt-1.5 text-sm font-medium text-surface-900 dark:text-surface-50">CVA recipes</p>
            <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">
              Components map <code class="font-mono">severity</code>, <code class="font-mono">variant</code>, and
              <code class="font-mono">size</code> to token utilities.
            </p>
          </div>
          <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
            <span class="text-xs font-semibold text-brand-700 dark:text-brand-300">4 · Your class</span>
            <p class="mt-1.5 text-sm font-medium text-surface-900 dark:text-surface-50">Merged overrides</p>
            <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">
              Consumer <code class="font-mono">class</code> inputs merge cleanly via
              <code class="font-mono">tailwind-merge</code>.
            </p>
          </div>
        </div>
      </section>

      <!-- Grouped preview cards -->
      @for (group of groups; track group.label) {
        <section>
          <h2 class="font-display text-lg font-medium text-surface-900 dark:text-surface-50">
            {{ group.label }}
          </h2>
          <div class="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
            @for (card of group.cards; track card.slug) {
              <a
                [routerLink]="['/docs/foundations', card.slug]"
                class="group flex flex-col justify-between rounded-xl border border-surface-200 bg-surface-0 p-5 transition-colors hover:border-brand-400 hover:bg-surface-50/70 dark:border-surface-800 dark:bg-surface-900 dark:hover:border-brand-700 dark:hover:bg-surface-800/60"
              >
                <div>
                  <div class="flex items-center justify-between gap-2">
                    <h3
                      class="font-display text-base font-medium text-surface-900 group-hover:text-brand-700 dark:text-surface-50 dark:group-hover:text-brand-300"
                    >
                      {{ card.title }}
                    </h3>
                    @if (card.badge) {
                      <span
                        class="rounded-full bg-brand-100 px-1.5 py-0.5 text-[10px] font-semibold text-brand-700 dark:bg-brand-950 dark:text-brand-300"
                      >
                        {{ card.badge }}
                      </span>
                    }
                  </div>
                  <p class="mt-2 text-sm leading-relaxed text-surface-600 dark:text-surface-400">
                    {{ card.description }}
                  </p>
                </div>
                <span class="mt-4 text-xs font-medium text-brand-700 dark:text-brand-300">
                  Explore {{ card.title }} →
                </span>
              </a>
            }
          </div>
        </section>
      }
    </app-foundations-layout>
  `,
})
export class FoundationsOverviewComponent {
  protected readonly groups = OVERVIEW_GROUPS;
}
