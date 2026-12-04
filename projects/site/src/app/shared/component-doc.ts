import { Component, DestroyRef, PLATFORM_ID, afterNextRender, computed, inject, input, signal } from '@angular/core';
import { LocationStrategy, ViewportScroller, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { resolveStatus } from '../nav/component-status';
import { COMPONENT_GROUPS } from '../nav/site-nav';

export interface DocPart {
  readonly id: string;
  readonly label: string;
}

/** The parts every component page shows, in order. */
export const COMPONENT_DOC_PARTS: readonly DocPart[] = [
  { id: 'examples', label: 'Examples' },
  { id: 'api-reference', label: 'API reference' },
  { id: 'accessibility', label: 'Accessibility' },
  { id: 'theming', label: 'Theming' },
];

/** Fraction of the viewport height below which a section top no longer counts as "reached". */
const SPY_LINE = 0.6;
/** Vertical clearance below the sticky site header, matching `scroll-mt-24` (6rem). */
const SCROLL_OFFSET_PX = 96;
const BOTTOM_THRESHOLD_PX = 2;
const AUTO_SCROLL_IDLE_MS = 150;

/**
 * Common layout for `/docs/components/<slug>` pages: title with status badge,
 * anchored sections (Examples, API reference, Accessibility, Theming) and an
 * "On this page" index that follows the reading position. A page can pass its own
 * `examples` (anchor id and label each); they are listed nested under Examples.
 *
 * Projection: default content is the Examples part; `[api]` content is the
 * API reference part. Accessibility and Theming show shared library-wide text.
 */
@Component({
  selector: 'app-component-doc',
  imports: [RouterLink],
  template: `
    <div class="lg:grid lg:grid-cols-[minmax(0,1fr)_13.5rem] lg:gap-10">
      <article class="min-w-0 max-w-4xl">
        <nav aria-label="Breadcrumb" class="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-surface-500 dark:text-surface-400">
          <a routerLink="/docs/components/button" class="hover:text-surface-900 dark:hover:text-surface-100">Components</a>
          @if (groupLabel(); as group) {
            <span aria-hidden="true">/</span>
            <span>{{ group }}</span>
          }
          <span aria-hidden="true">/</span>
          <span class="font-medium text-surface-900 dark:text-surface-100">{{ title() }}</span>
        </nav>

        <div class="flex flex-wrap items-center gap-3">
          <h1 class="font-display text-3xl font-medium text-surface-900 dark:text-surface-50">{{ title() }}</h1>
          <span
            data-testid="status-badge"
            class="rounded-full border border-surface-300 px-2 py-0.5 text-xs font-medium text-surface-700 dark:border-surface-600 dark:text-surface-200"
            >{{ status() }}</span
          >
        </div>

        <nav
          aria-label="Section navigation"
          class="mt-5 mb-8 flex flex-wrap gap-6 border-b border-surface-200 text-sm dark:border-surface-800"
        >
          @for (part of parts; track part.id) {
            <a
              [href]="fragmentHref(part.id)"
              [attr.aria-current]="activeTab() === part.id ? 'true' : null"
              (click)="scrollTo(part.id, $event)"
              class="-mb-px border-b-2 border-transparent pb-2.5 font-medium text-surface-500 transition-colors hover:text-surface-900 aria-[current=true]:border-brand-700 aria-[current=true]:text-brand-700 dark:text-surface-400 dark:hover:text-surface-100 dark:aria-[current=true]:border-brand-400 dark:aria-[current=true]:text-brand-400"
              >{{ part.label }}</a
            >
          }
        </nav>

        <section id="examples" class="scroll-mt-24">
          <h2 class="sr-only">Examples</h2>
          <ng-content />
        </section>

        <section id="api-reference" class="scroll-mt-24">
          <h2 class="mt-16 mb-3 font-display text-xl font-medium text-surface-900 dark:text-surface-50">API reference</h2>
          <ng-content select="[api]" />
        </section>

        <section id="accessibility" class="scroll-mt-24">
          <h2 class="mt-16 mb-3 font-display text-xl font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
          <p class="text-surface-700 dark:text-surface-200">
            MedraUi components follow WAI-ARIA authoring practices for keyboard operation, focus management and
            accessible names. See the
            <a class="underline" href="/docs/foundations/accessibility">Accessibility foundations</a> for the shared
            guidance.
          </p>
        </section>

        <section id="theming" class="scroll-mt-24">
          <h2 class="mt-16 mb-3 font-display text-xl font-medium text-surface-900 dark:text-surface-50">Theming</h2>
          <p class="text-surface-700 dark:text-surface-200">
            Components read their colors, spacing and radii from design tokens, so one theme change restyles the whole
            library. See the <a class="underline" href="/docs/foundations/theming">Theming foundations</a> for how to
            customize them.
          </p>
        </section>
      </article>

      <nav
        aria-label="On this page"
        class="sticky top-20 hidden max-h-[calc(100dvh-6.5rem)] flex-col self-start lg:flex"
      >
        <p class="mb-2.5 text-xs font-semibold tracking-wide text-surface-500 uppercase dark:text-surface-400">
          On this page
        </p>
        <ul class="min-h-0 flex-1 space-y-1.5 overflow-y-auto border-l border-surface-200 pr-2 text-sm dark:border-surface-800">
          @for (part of parts; track part.id) {
            <li>
              <a
                [href]="fragmentHref(part.id)"
                [attr.aria-current]="current() === part.id ? 'true' : null"
                class="-ml-px block border-l-2 border-transparent py-0.5 pl-3 text-surface-600 hover:text-surface-900 aria-[current=true]:border-brand-700 aria-[current=true]:font-medium aria-[current=true]:text-brand-700 dark:text-surface-300 dark:hover:text-surface-50 dark:aria-[current=true]:border-brand-400 dark:aria-[current=true]:text-brand-400"
                (click)="scrollTo(part.id, $event)"
                >{{ part.label }}</a
              >
              @if (part.id === 'examples' && examples().length > 0) {
                <ul class="mt-1 ml-3 space-y-1 border-l border-surface-200 dark:border-surface-800">
                  @for (example of examples(); track example.id) {
                    <li>
                      <a
                        [href]="fragmentHref(example.id)"
                        [attr.aria-current]="current() === example.id ? 'true' : null"
                        class="-ml-px block border-l-2 border-transparent py-0.5 pl-3 text-surface-600 hover:text-surface-900 aria-[current=true]:border-brand-700 aria-[current=true]:font-medium aria-[current=true]:text-brand-700 dark:text-surface-300 dark:hover:text-surface-50 dark:aria-[current=true]:border-brand-400 dark:aria-[current=true]:text-brand-400"
                        (click)="scrollTo(example.id, $event)"
                        >{{ example.label }}</a
                      >
                    </li>
                  }
                </ul>
              }
            </li>
          }
        </ul>
        <div class="mt-3 border-t border-surface-200 pt-2.5 dark:border-surface-800">
          <button
            type="button"
            (click)="scrollToTop()"
            class="flex items-center gap-1.5 text-xs font-medium text-surface-500 transition-colors hover:text-surface-900 dark:text-surface-400 dark:hover:text-surface-100"
          >
            <span aria-hidden="true">↑</span>
            <span>Back to top</span>
          </button>
        </div>
      </nav>
    </div>
  `,
})
export class ComponentDocComponent {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly locationStrategy = inject(LocationStrategy);
  private readonly viewportScroller = inject(ViewportScroller);
  private readonly destroyRef = inject(DestroyRef);

  private isAutoScrolling = false;
  private pinnedTarget: { id: string; scrollY: number } | null = null;
  private autoScrollTimer: ReturnType<typeof setTimeout> | null = null;
  private cleanupAutoScrollListeners: (() => void) | null = null;

  /** Page title shown in the single `<h1>`. */
  readonly title = input.required<string>();
  /** Component slug, used to look up the status badge. */
  readonly slug = input.required<string>();
  /** Optional examples of the page, listed nested under Examples. Each `id` is the anchor id of the example's block. */
  readonly examples = input<readonly DocPart[]>([]);

  protected readonly parts = COMPONENT_DOC_PARTS;
  protected readonly status = computed(() => resolveStatus(this.slug()));
  protected readonly groupLabel = computed(() => {
    const slug = this.slug();
    return COMPONENT_GROUPS.find((g) => g.items.some((i) => i.slug === slug))?.label ?? null;
  });
  protected readonly current = signal<string>(COMPONENT_DOC_PARTS[0].id);
  protected readonly activeTab = computed(() => {
    const cur = this.current();
    return COMPONENT_DOC_PARTS.some((p) => p.id === cur) ? cur : 'examples';
  });
  /** Every anchor the reading position can match, in page order: Examples, its examples, then the other parts. */
  private readonly anchorIds = computed(() => [
    COMPONENT_DOC_PARTS[0].id,
    ...this.examples().map((example) => example.id),
    ...COMPONENT_DOC_PARTS.slice(1).map((part) => part.id),
  ]);

  constructor() {
    if (this.isBrowser) {
      this.viewportScroller.setOffset([0, SCROLL_OFFSET_PX]);
      afterNextRender(() => this.setupScrollSpy());
    }
  }

  protected fragmentHref(id: string): string {
    return this.locationStrategy.prepareExternalUrl(
      this.router.serializeUrl(this.router.createUrlTree([], { relativeTo: this.route, fragment: id })),
    );
  }

  protected scrollTo(id: string, event?: MouseEvent): void {
    if (event && (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) {
      return;
    }
    event?.preventDefault();
    this.current.set(id);
    if (!this.isBrowser) return;

    if (this.router.parseUrl(this.router.url).fragment !== id) {
      void this.router.navigate([], { relativeTo: this.route, fragment: id, scroll: 'manual' });
    }

    const el = document.getElementById(id);
    if (!el) return;

    this.cancelAutoScroll();
    const marginTop = parseFloat(getComputedStyle(el).scrollMarginTop) || SCROLL_OFFSET_PX;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const expectedScrollY = Math.min(maxScroll, Math.max(0, el.getBoundingClientRect().top + window.scrollY - marginTop));

    if (Math.abs(expectedScrollY - window.scrollY) < 1) {
      this.pinnedTarget = { id, scrollY: window.scrollY };
      return;
    }

    this.beginAutoScroll(id, el, marginTop, expectedScrollY);
    const behavior: ScrollBehavior = this.prefersReducedMotion() ? 'auto' : 'smooth';
    el.scrollIntoView({ behavior, block: 'start' });
  }

  protected scrollToTop(): void {
    if (!this.isBrowser) return;
    this.cancelAutoScroll();
    this.pinnedTarget = null;
    const behavior: ScrollBehavior = this.prefersReducedMotion() ? 'auto' : 'smooth';
    window.scrollTo({ top: 0, behavior });
  }

  private setupScrollSpy(): void {
    const onScroll = () => {
      if (this.isAutoScrolling) return;
      if (this.pinnedTarget) {
        if (Math.abs(window.scrollY - this.pinnedTarget.scrollY) <= BOTTOM_THRESHOLD_PX) return;
        this.pinnedTarget = null;
      }
      this.updateActive();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    this.destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', onScroll);
      this.cancelAutoScroll();
    });
    if (window.scrollY > 0) this.updateActive();
  }

  private updateActive(): void {
    const anchors = this.anchorIds();
    if (this.isAtBottom()) {
      this.current.set(anchors[anchors.length - 1]);
      return;
    }
    const line = window.innerHeight * SPY_LINE;
    let active = COMPONENT_DOC_PARTS[0].id;
    for (const id of anchors) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= line) active = id;
    }
    this.current.set(active);
  }

  private isAtBottom(): boolean {
    return (
      window.scrollY > 0 &&
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - BOTTOM_THRESHOLD_PX
    );
  }

  private prefersReducedMotion(): boolean {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  private beginAutoScroll(id: string, el: HTMLElement, marginTop: number, expectedScrollY: number): void {
    this.isAutoScrolling = true;
    const startScrollY = window.scrollY;
    let hasMoved = false;
    const finish = () => {
      if (!this.isAutoScrolling) return;
      this.cancelAutoScroll();
      const atTarget =
        Math.abs(window.scrollY - expectedScrollY) <= 16 ||
        Math.abs(el.getBoundingClientRect().top - marginTop) <= 16;
      if (atTarget) {
        this.pinnedTarget = { id, scrollY: window.scrollY };
        this.current.set(id);
      } else {
        this.pinnedTarget = null;
        this.updateActive();
      }
    };
    const scheduleIdle = () => {
      if (this.autoScrollTimer) clearTimeout(this.autoScrollTimer);
      this.autoScrollTimer = setTimeout(finish, AUTO_SCROLL_IDLE_MS);
    };
    const onUserInterrupt = () => {
      this.cancelAutoScroll();
      this.pinnedTarget = null;
      this.updateActive();
    };
    const onScroll = () => {
      if (Math.abs(window.scrollY - startScrollY) > 16) hasMoved = true;
      scheduleIdle();
    };
    const onScrollEnd = () => {
      // Ignore a delayed `scrollend` left over from a scroll right before this click.
      if (!hasMoved && Math.abs(window.scrollY - expectedScrollY) > 16) return;
      finish();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scrollend', onScrollEnd);
    window.addEventListener('wheel', onUserInterrupt, { passive: true, once: true });
    window.addEventListener('touchstart', onUserInterrupt, { passive: true, once: true });

    this.cleanupAutoScrollListeners = () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scrollend', onScrollEnd);
      window.removeEventListener('wheel', onUserInterrupt);
      window.removeEventListener('touchstart', onUserInterrupt);
    };
    scheduleIdle();
  }

  private cancelAutoScroll(): void {
    this.isAutoScrolling = false;
    if (this.autoScrollTimer) {
      clearTimeout(this.autoScrollTimer);
      this.autoScrollTimer = null;
    }
    this.cleanupAutoScrollListeners?.();
    this.cleanupAutoScrollListeners = null;
  }
}
