import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { RouteMeta } from '@analogjs/router';
import { GettingStartedLayoutComponent, GettingStartedTocItem } from './getting-started-layout.component';

export const routeMeta: RouteMeta = {
  title: 'Introduction — MedraUi',
  meta: [{ name: 'description', content: 'What MedraUi is and where to go next.' }],
};

const TOC: readonly GettingStartedTocItem[] = [
  { id: 'what-is-medraui', label: 'What MedraUi is' },
  { id: 'why-medraui', label: 'Why MedraUi?' },
  { id: 'next-steps', label: 'Next steps' },
];

const HIGHLIGHTS = [
  {
    title: '86 standalone components',
    description: 'Every control, overlay, and data widget is standalone with zero NgModule boilerplate.',
  },
  {
    title: 'Signals-first architecture',
    description: 'Built on Angular 21+ signal inputs, model bindings, and zoneless-friendly change detection.',
  },
  {
    title: 'Tailwind v4 CSS-first tokens',
    description: 'Customize brand ramps, surface scales, and radii in one @theme CSS file with zero runtime overhead.',
  },
  {
    title: 'Angular CDK overlays & MIT license',
    description: 'Accessible portals, focus traps, keyboard navigation, and permissive open-source licensing.',
  },
];

const NEXT_LINKS = [
  { title: 'Installation', description: 'Install @medra.dev/ui and load the stylesheet.', route: '/docs/getting-started/installation' },
  { title: 'Quick start', description: 'Build and test your first interactive form.', route: '/docs/getting-started/quick-start' },
  { title: 'Foundations', description: 'Explore color, typography, tokens, and dark mode.', route: '/docs/foundations/overview' },
  { title: 'Components', description: 'Browse all 86 UI components with live demos.', route: '/docs/components/button' },
];

@Component({
  selector: 'app-docs-introduction',
  imports: [RouterLink, GettingStartedLayoutComponent],
  template: `
    <app-getting-started-layout
      slug="introduction"
      title="Introduction"
      lead="An original, Signals-first Angular 21+ UI component library styled with Tailwind CSS v4 tokens and powered by Angular CDK."
      [chips]="['86 components', 'Angular 21+', 'Tailwind v4', 'MIT license']"
      [toc]="toc"
    >
      <section id="what-is-medraui" class="scroll-mt-24 space-y-3">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">What MedraUi is</h2>
        <p class="text-sm leading-relaxed text-surface-600 dark:text-surface-400">
          MedraUi (<code class="font-mono text-xs">&#64;medra.dev/ui</code>) is a cohesive suite of 86 standalone Angular
          components designed for production web applications. Every component exposes clean signal APIs, implements
          <code class="font-mono text-xs">ControlValueAccessor</code> where applicable, supports dark mode under the
          <code class="font-mono text-xs">.dark</code> class, and ships under the MIT license.
        </p>
      </section>

      <section id="why-medraui" class="scroll-mt-24 space-y-4">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Why MedraUi?</h2>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          @for (item of highlights; track item.title) {
            <div class="rounded-xl border border-surface-200 bg-surface-0 p-5 dark:border-surface-800 dark:bg-surface-900">
              <p class="font-display text-base font-medium text-surface-900 dark:text-surface-50">{{ item.title }}</p>
              <p class="mt-2 text-xs leading-relaxed text-surface-600 dark:text-surface-400">{{ item.description }}</p>
            </div>
          }
        </div>
      </section>

      <section id="next-steps" class="scroll-mt-24 space-y-4">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Next steps</h2>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          @for (link of nextLinks; track link.route) {
            <a
              [routerLink]="link.route"
              class="group rounded-xl border border-surface-200 bg-surface-0 p-5 transition-colors hover:border-brand-300 hover:bg-surface-50 dark:border-surface-800 dark:bg-surface-900 dark:hover:border-brand-700 dark:hover:bg-surface-800/70"
            >
              <p class="font-display text-base font-medium text-surface-900 group-hover:text-brand-700 dark:text-surface-50 dark:group-hover:text-brand-300">
                {{ link.title }} →
              </p>
              <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">{{ link.description }}</p>
            </a>
          }
        </div>
      </section>
    </app-getting-started-layout>
  `,
})
export default class DocsIntroduction {
  protected readonly toc = TOC;
  protected readonly highlights = HIGHLIGHTS;
  protected readonly nextLinks = NEXT_LINKS;
}
