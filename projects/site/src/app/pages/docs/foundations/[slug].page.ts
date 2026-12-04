import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import type { RouteMeta } from '@analogjs/router';
import { isFoundationsSlug } from '../../../nav/site-nav';
import { FoundationsOverviewComponent } from './foundations-overview.component';
import { FoundationsColorComponent } from './foundations-color.component';
import { FoundationsShapeElevationComponent } from './foundations-shape-elevation.component';
import { FoundationsThemingComponent } from './foundations-theming.component';
import { FoundationsAccessibilityComponent } from './foundations-accessibility.component';
import { FoundationsVisualPagesComponent } from './foundations-visual-pages.component';

export const routeMeta: RouteMeta = {
  title: 'Foundations — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Foundations of MedraUi: overview, brand identity, color, typography, spacing, shape & elevation, motion, iconography, design tokens, theming, accessibility, forms, overlays and internationalization.',
    },
  ],
};

/** Every Foundations prose page, keyed by file path. */
const PAGES: Record<string, string> = import.meta.glob('../../../../content/docs/foundations-*.txt', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const CONTENT_BY_SLUG = new Map<string, string>(
  Object.entries(PAGES).map(([path, text]) => [
    path.replace(/^.*\/foundations-/, '').replace(/\.txt$/, ''),
    text.replace(/^#\s+[^\n]+\n+/, ''),
  ]),
);

@Component({
  selector: 'app-docs-foundations',
  imports: [
    RouterLink,
    FoundationsOverviewComponent,
    FoundationsColorComponent,
    FoundationsShapeElevationComponent,
    FoundationsThemingComponent,
    FoundationsAccessibilityComponent,
    FoundationsVisualPagesComponent,
  ],
  template: `
    @if (validSlug(); as current) {
      @switch (current) {
        @case ('overview') {
          <app-foundations-overview />
        }
        @case ('color') {
          <app-foundations-color />
        }
        @case ('shape-elevation') {
          <app-foundations-shape-elevation />
        }
        @case ('theming') {
          <app-foundations-theming />
        }
        @case ('accessibility') {
          <app-foundations-accessibility />
        }
        @default {
          <app-foundations-visual-pages [slug]="current" [prose]="prose()" />
        }
      }
    } @else {
      <div>
        <h1 class="font-display text-3xl font-medium text-surface-900 dark:text-surface-50">Page not found</h1>
        <p class="mt-4 text-surface-600 dark:text-surface-400">
          There is no Foundations page at this address.
          <a routerLink="/docs/foundations/overview" class="text-brand-700 underline dark:text-brand-300"
            >Go to Foundations</a
          >.
        </p>
      </div>
    }
  `,
})
export default class FoundationsPage {
  private readonly route = inject(ActivatedRoute);
  private readonly slug = toSignal(this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')), {
    initialValue: this.route.snapshot.paramMap.get('slug') ?? '',
  });

  protected readonly validSlug = computed(() => {
    const slug = this.slug();
    return isFoundationsSlug(slug) ? slug : null;
  });

  protected readonly prose = computed(() => {
    const slug = this.validSlug();
    return slug ? (CONTENT_BY_SLUG.get(slug) ?? null) : null;
  });
}
