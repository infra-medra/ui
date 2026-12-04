import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface GettingStartedTocItem {
  readonly id: string;
  readonly label: string;
}

interface GettingStartedNavNode {
  readonly slug: string;
  readonly label: string;
  readonly route: readonly string[];
}

const GETTING_STARTED_FLOW: readonly GettingStartedNavNode[] = [
  { slug: 'introduction', label: 'Introduction', route: ['/docs/getting-started/introduction'] },
  { slug: 'installation', label: 'Installation', route: ['/docs/getting-started/installation'] },
  { slug: 'quick-start', label: 'Quick start', route: ['/docs/getting-started/quick-start'] },
  { slug: 'icons', label: 'Icons', route: ['/docs/getting-started/icons'] },
  { slug: 'foundations-overview', label: 'Foundations Overview', route: ['/docs/foundations/overview'] },
];

@Component({
  selector: 'app-getting-started-layout',
  imports: [RouterLink],
  template: `
    <div [class]="toc().length > 0 ? 'xl:grid xl:grid-cols-[minmax(0,1fr)_13rem] xl:gap-10' : ''">
      <article class="min-w-0 max-w-4xl">
        <nav
          aria-label="Breadcrumb"
          class="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-surface-500 dark:text-surface-400"
        >
          <a routerLink="/docs/getting-started/introduction" class="hover:text-surface-900 dark:hover:text-surface-100">
            Getting started
          </a>
          <span aria-hidden="true">/</span>
          <span class="font-medium text-surface-900 dark:text-surface-100">{{ title() }}</span>
        </nav>

        <header class="mb-8 border-b border-surface-200 pb-6 dark:border-surface-800">
          <h1 class="font-display text-4xl font-medium tracking-tight text-surface-900 dark:text-surface-50">
            {{ title() }}
          </h1>
          <p class="mt-3 text-base leading-relaxed text-surface-600 dark:text-surface-400">
            {{ lead() }}
          </p>
          @if (chips().length > 0) {
            <div class="mt-4 flex flex-wrap gap-2">
              @for (chip of chips(); track chip) {
                <span
                  class="rounded-full border border-surface-200 bg-surface-50 px-2.5 py-0.5 text-xs font-medium text-surface-700 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-300"
                >
                  {{ chip }}
                </span>
              }
            </div>
          }
        </header>

        <div class="space-y-10">
          <ng-content />
        </div>

        <nav
          aria-label="Getting started pagination"
          class="mt-14 grid grid-cols-1 gap-4 border-t border-surface-200 pt-8 sm:grid-cols-2 dark:border-surface-800"
        >
          @if (prevItem(); as prev) {
            <a
              [routerLink]="prev.route"
              class="group flex flex-col rounded-xl border border-surface-200 bg-surface-0 p-4 transition-colors hover:border-brand-300 hover:bg-surface-50 dark:border-surface-800 dark:bg-surface-900 dark:hover:border-brand-700 dark:hover:bg-surface-800/70"
            >
              <span class="text-xs font-medium text-surface-500 dark:text-surface-400">← Previous</span>
              <span class="mt-1 font-display text-base font-medium text-surface-900 group-hover:text-brand-700 dark:text-surface-50 dark:group-hover:text-brand-300">
                {{ prev.label }}
              </span>
            </a>
          } @else {
            <div></div>
          }

          @if (nextItem(); as next) {
            <a
              [routerLink]="next.route"
              class="group flex flex-col items-end rounded-xl border border-surface-200 bg-surface-0 p-4 text-right transition-colors hover:border-brand-300 hover:bg-surface-50 dark:border-surface-800 dark:bg-surface-900 dark:hover:border-brand-700 dark:hover:bg-surface-800/70"
            >
              <span class="text-xs font-medium text-surface-500 dark:text-surface-400">Next →</span>
              <span class="mt-1 font-display text-base font-medium text-surface-900 group-hover:text-brand-700 dark:text-surface-50 dark:group-hover:text-brand-300">
                {{ next.label }}
              </span>
            </a>
          }
        </nav>
      </article>

      @if (toc().length > 0) {
        <aside class="hidden xl:block">
          <div class="sticky top-24 self-start border-l border-surface-200 pl-4 dark:border-surface-800">
            <p class="mb-3 text-xs font-semibold tracking-wider text-surface-500 uppercase dark:text-surface-400">
              On this page
            </p>
            <ul class="space-y-2 text-xs">
              @for (item of toc(); track item.id) {
                <li>
                  <a
                    [href]="'#' + item.id"
                    class="block text-surface-600 transition-colors hover:text-brand-700 dark:text-surface-400 dark:hover:text-brand-300"
                  >
                    {{ item.label }}
                  </a>
                </li>
              }
            </ul>
          </div>
        </aside>
      }
    </div>
  `,
})
export class GettingStartedLayoutComponent {
  readonly slug = input.required<string>();
  readonly title = input.required<string>();
  readonly lead = input.required<string>();
  readonly chips = input<readonly string[]>([]);
  readonly toc = input<readonly GettingStartedTocItem[]>([]);

  private readonly currentIndex = computed(() => GETTING_STARTED_FLOW.findIndex((i) => i.slug === this.slug()));
  protected readonly prevItem = computed(() => {
    const idx = this.currentIndex();
    return idx > 0 ? GETTING_STARTED_FLOW[idx - 1] : null;
  });
  protected readonly nextItem = computed(() => {
    const idx = this.currentIndex();
    return idx >= 0 && idx < GETTING_STARTED_FLOW.length - 1 ? GETTING_STARTED_FLOW[idx + 1] : null;
  });
}
