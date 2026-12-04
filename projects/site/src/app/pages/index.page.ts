import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, PLATFORM_ID, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import type { RouteMeta } from '@analogjs/router';
import {
  AvatarComponent,
  AvatarGroupComponent,
  BadgeComponent,
  ButtonDirective,
  CheckboxComponent,
  IconComponent,
  InlineMessageComponent,
  InputTextDirective,
  ProgressBarComponent,
  RatingComponent,
  SelectButtonComponent,
  SelectComponent,
  SliderComponent,
  TagComponent,
  ToggleSwitchComponent,
} from '@medra.dev/ui';
import { COMPONENT_GROUPS } from '../nav/site-nav';
import { ColorSchemeService } from '../shell/color-scheme.service';

const INSTALL_COMMAND = 'npm install @medra.dev/ui @angular/cdk';

export const routeMeta: RouteMeta = {
  title: 'MedraUi — The Angular design system that ships with you',
  meta: [
    {
      name: 'description',
      content:
        'Signals-first, 100% standalone Angular components styled natively in Tailwind v4. Accessible by default, zoneless-ready, and free forever under MIT.',
    },
  ],
};

interface CategoryCard {
  readonly title: string;
  readonly count: number;
  readonly description: string;
  readonly slug: string;
}

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    FormsModule,
    AvatarComponent,
    AvatarGroupComponent,
    BadgeComponent,
    ButtonDirective,
    CheckboxComponent,
    IconComponent,
    InlineMessageComponent,
    InputTextDirective,
    ProgressBarComponent,
    RatingComponent,
    SelectButtonComponent,
    SelectComponent,
    SliderComponent,
    TagComponent,
    ToggleSwitchComponent,
  ],
  template: `
    <!-- 1. Split Hero -->
    <section
      class="relative overflow-hidden border-b border-surface-200 bg-surface-0 dark:border-surface-800 dark:bg-surface-950"
    >
      <!-- Subtle grid + radial emerald glow -->
      <div
        class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:40px_40px] dark:bg-[linear-gradient(to_right,rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.05)_1px,transparent_1px)]"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute -top-24 right-0 h-[460px] w-[560px] rounded-full bg-brand-400/15 blur-3xl dark:bg-brand-500/10"
        aria-hidden="true"
      ></div>

      <div class="relative mx-auto max-w-7xl px-6 pt-14 pb-20 lg:pt-20 lg:pb-24">
        <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <!-- Left: Value Proposition + CTAs + Install -->
          <div class="min-w-0 lg:col-span-6">
            <div
              class="inline-flex flex-wrap items-center gap-2 rounded-full border border-brand-200 bg-brand-50/80 px-3 py-1 text-xs font-medium text-brand-700 dark:border-brand-800/70 dark:bg-brand-950/60 dark:text-brand-300"
            >
              <span class="rounded-full bg-brand-700 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white uppercase">
                New
              </span>
              <span>{{ totalComponents }} components · Angular 21+ · Accessible · MIT</span>
            </div>

            <h1
              class="font-display mt-5 text-4xl font-semibold tracking-tight text-surface-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] dark:text-surface-50"
            >
              The Angular design system that
              <span class="text-brand-700 dark:text-brand-400">ships with you</span>, not against you.
            </h1>

            <p class="mt-5 max-w-xl text-base leading-relaxed text-surface-600 sm:text-lg dark:text-surface-300">
              Signals-first, 100% standalone components styled in Tailwind. Accessible by default, themable with one
              class, and free forever under MIT.
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-3">
              <a medButton size="lg" routerLink="/docs">
                <span>Get started</span>
                <med-icon name="fa-solid fa-arrow-right" class="size-4" />
              </a>
              <a medButton size="lg" variant="outlined" severity="secondary" routerLink="/docs/components/button">
                Browse components
              </a>
            </div>

            <!-- Copyable install bar -->
            <div
              class="mt-6 flex max-w-md items-center justify-between gap-3 rounded-lg border border-surface-800 bg-surface-950 px-4 py-2.5 text-sm text-surface-100 shadow-sm dark:border-surface-700 dark:bg-surface-900"
            >
              <code class="truncate font-mono text-xs sm:text-sm">
                <span class="mr-2 text-brand-400 select-none">$</span>{{ installCommand }}
              </code>
              <button
                type="button"
                aria-label="Copy install command"
                (click)="copyInstall()"
                class="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-surface-700 bg-surface-800 px-2.5 py-1 text-xs font-medium text-surface-100 transition-colors hover:bg-surface-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
              >
                <med-icon
                  [name]="copied() ? 'fa-solid fa-check' : 'fa-regular fa-copy'"
                  class="size-3.5 text-brand-400"
                />
                <span>{{ copied() ? 'Copied' : 'Copy' }}</span>
              </button>
            </div>

            <!-- 4 check highlights -->
            <ul class="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 text-xs font-medium text-surface-600 sm:grid-cols-4 dark:text-surface-400">
              <li class="flex items-center gap-1.5">
                <med-icon name="fa-solid fa-check" class="size-3.5 text-brand-700 dark:text-brand-400" />
                <span>Tailwind v4 native</span>
              </li>
              <li class="flex items-center gap-1.5">
                <med-icon name="fa-solid fa-check" class="size-3.5 text-brand-700 dark:text-brand-400" />
                <span>Zoneless-ready</span>
              </li>
              <li class="flex items-center gap-1.5">
                <med-icon name="fa-solid fa-check" class="size-3.5 text-brand-700 dark:text-brand-400" />
                <span>Dark mode built in</span>
              </li>
              <li class="flex items-center gap-1.5">
                <med-icon name="fa-solid fa-check" class="size-3.5 text-brand-700 dark:text-brand-400" />
                <span>WCAG 2.1 AA target</span>
              </li>
            </ul>
          </div>

          <!-- Right: Live Interactive Workspace Card -->
          <div class="relative min-w-0 lg:col-span-6 lg:pl-4">
            <!-- Floating Rating pill (top-right) -->
            <div
              class="relative z-10 mb-3 ml-auto flex w-fit items-center gap-2.5 rounded-xl border border-surface-200 bg-surface-0 px-3.5 py-2 shadow-md sm:-mb-4 sm:mr-4 dark:border-surface-700 dark:bg-surface-900"
            >
              <med-rating
                [ngModel]="ratingValue()"
                (ngModelChange)="ratingValue.set($event)"
                [cancel]="false"
                size="sm"
                ariaLabel="Rating"
              />
              <span class="text-xs font-medium text-surface-600 dark:text-surface-300">Rating</span>
            </div>

            <!-- Main Workspace Settings card -->
            <div
              class="relative rounded-2xl border border-surface-200 bg-surface-0 p-5 shadow-xl sm:p-6 dark:border-surface-800 dark:bg-surface-900"
            >
              <div class="flex items-start justify-between gap-4 border-b border-surface-100 pb-4 dark:border-surface-800">
                <div>
                  <h2 class="font-display text-base font-semibold text-surface-900 dark:text-surface-50">
                    Workspace settings
                  </h2>
                  <p class="mt-0.5 text-xs text-surface-500 dark:text-surface-400">
                    Built entirely with &#64;medra.dev/ui
                  </p>
                </div>
                <span
                  class="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-2.5 py-1 text-[11px] font-medium text-brand-700 dark:border-brand-800 dark:bg-brand-950/70 dark:text-brand-300"
                >
                  <span class="size-1.5 rounded-full bg-brand-500"></span>
                  Live components
                </span>
              </div>

              <div class="mt-4 space-y-4">
                <div>
                  <label
                    for="home-project-name"
                    class="mb-1.5 block text-xs font-medium text-surface-700 dark:text-surface-300"
                  >
                    Project name
                  </label>
                  <input
                    id="home-project-name"
                    medInputText
                    fluid
                    [ngModel]="projectName()"
                    (ngModelChange)="projectName.set($event)"
                  />
                </div>

                <div class="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <span class="mb-1.5 block text-xs font-medium text-surface-700 dark:text-surface-300">Plan</span>
                    <med-select-button
                      size="sm"
                      [options]="planOptions"
                      [ngModel]="selectedPlan()"
                      (ngModelChange)="selectedPlan.set($event)"
                      ariaLabel="Plan"
                    />
                  </div>
                  <div>
                    <span class="mb-1.5 block text-xs font-medium text-surface-700 dark:text-surface-300">Members</span>
                    <med-avatar-group>
                      <med-avatar label="AL" size="sm" severity="info" class="ring-2 ring-surface-0 dark:ring-surface-900" />
                      <med-avatar label="RK" size="sm" severity="primary" class="ring-2 ring-surface-0 dark:ring-surface-900" />
                      <med-avatar label="JS" size="sm" severity="warn" class="ring-2 ring-surface-0 dark:ring-surface-900" />
                      <med-avatar label="+4" size="sm" severity="secondary" class="ring-2 ring-surface-0 dark:ring-surface-900" />
                    </med-avatar-group>
                  </div>
                </div>

                <div>
                  <div class="mb-2 flex items-center justify-between text-xs">
                    <span class="font-medium text-surface-700 dark:text-surface-300">
                      Storage limit · <strong class="text-surface-900 dark:text-surface-100">{{ storageGb() }} GB</strong>
                    </span>
                  </div>
                  <med-slider
                    [min]="8"
                    [max]="128"
                    [ngModel]="storageGb()"
                    (ngModelChange)="storageGb.set($event)"
                    ariaLabel="Storage limit in gigabytes"
                  />
                </div>

                <div class="flex flex-wrap items-center gap-5 pt-1">
                  <label class="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-surface-700 dark:text-surface-300">
                    <med-toggle-switch
                      [ngModel]="emailAlerts()"
                      (ngModelChange)="emailAlerts.set($event)"
                    />
                    <span>Email alerts</span>
                  </label>
                  <label class="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-surface-700 dark:text-surface-300">
                    <med-checkbox
                      size="sm"
                      [binary]="true"
                      [ngModel]="weeklyReport()"
                      (ngModelChange)="weeklyReport.set($event)"
                    />
                    <span>Weekly report</span>
                  </label>
                  <label class="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-surface-700 dark:text-surface-300">
                    <med-checkbox
                      size="sm"
                      [binary]="true"
                      [ngModel]="betaAccess()"
                      (ngModelChange)="betaAccess.set($event)"
                    />
                    <span>Beta</span>
                  </label>
                </div>

                <med-inline-message severity="info" class="w-full">
                  {{ savedMessage() }}
                </med-inline-message>

                <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <med-tag value="Active" severity="success" />
                    <med-tag [value]="selectedPlan()" severity="info" />
                    <med-tag value="2 invites" severity="warn" />
                  </div>
                  <div class="flex items-center gap-2">
                    <button medButton type="button" size="sm" variant="outlined" severity="secondary" (click)="resetWorkspace()">
                      Cancel
                    </button>
                    <button medButton type="button" size="sm" (click)="saveWorkspace()">Save changes</button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Floating bottom cards (Upload progress + Dark mode switcher) -->
            <div class="relative z-10 mt-3 grid gap-3 sm:mt-0 sm:flex sm:items-end sm:justify-between sm:px-2">
              <div
                class="rounded-xl border border-surface-200 bg-surface-0 px-4 py-3 shadow-md sm:-mt-5 sm:w-48 dark:border-surface-700 dark:bg-surface-900"
              >
                <div class="mb-2 flex items-center justify-between text-xs">
                  <span class="font-medium text-surface-600 dark:text-surface-300">Upload</span>
                  <span class="font-semibold text-surface-900 dark:text-surface-50">72%</span>
                </div>
                <med-progress-bar [value]="72" [showValue]="false" class="h-1.5" />
              </div>

              <div
                class="flex items-center justify-between gap-4 rounded-xl border border-surface-800 bg-surface-950 px-4 py-3 text-white shadow-lg sm:-mt-6 sm:w-56 dark:border-surface-700"
              >
                <div>
                  <label for="home-dark-mode" class="cursor-pointer text-xs font-semibold">Dark mode</label>
                  <p class="mt-0.5 text-[11px] text-surface-400">
                    One <code class="text-brand-400">.dark</code> class. Every component follows.
                  </p>
                </div>
                <med-toggle-switch
                  inputId="home-dark-mode"
                  [ngModel]="isDark()"
                  (ngModelChange)="toggleDarkMode($event)"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. 4-Stat Strip -->
    <section class="border-b border-surface-200 bg-surface-50/70 dark:border-surface-800 dark:bg-surface-900/50">
      <div class="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-surface-200 sm:grid-cols-4 sm:divide-y-0 dark:divide-surface-800">
        <div class="px-6 py-8">
          <p class="font-display text-3xl font-semibold tracking-tight text-surface-900 dark:text-surface-50">
            {{ totalComponents }}
          </p>
          <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">Standalone components, directives &amp; utilities</p>
        </div>
        <div class="px-6 py-8">
          <p class="font-display text-3xl font-semibold tracking-tight text-surface-900 dark:text-surface-50">
            100<span class="text-brand-700 dark:text-brand-400">%</span>
          </p>
          <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">Signals-first &amp; zoneless-ready</p>
        </div>
        <div class="px-6 py-8">
          <p class="font-display text-3xl font-semibold tracking-tight text-surface-900 dark:text-surface-50">AA</p>
          <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">WCAG 2.1 contrast across light &amp; dark</p>
        </div>
        <div class="px-6 py-8">
          <p class="font-display text-3xl font-semibold tracking-tight text-surface-900 dark:text-surface-50">MIT</p>
          <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">Free forever — no keys, no seats</p>
        </div>
      </div>
    </section>

    <!-- 3. Why MedraUi Bento Grid -->
    <section class="mx-auto max-w-7xl px-6 py-20">
      <div class="max-w-2xl">
        <p class="text-xs font-semibold tracking-wider text-brand-700 uppercase dark:text-brand-400">Why MedraUi</p>
        <h2 class="font-display mt-2 text-3xl font-semibold tracking-tight text-surface-900 sm:text-4xl dark:text-surface-50">
          Everything a design system should give you — and nothing you have to fight.
        </h2>
        <p class="mt-3 text-base text-surface-600 dark:text-surface-400">
          Built from the ground up for modern Angular teams who want speed, ownership, and predictable Tailwind styling.
        </p>
      </div>

      <div class="mt-10 grid gap-5 md:grid-cols-6">
        <!-- Wide Dark Card (4 cols) -->
        <div
          class="flex min-w-0 flex-col justify-between rounded-2xl border border-surface-800 bg-surface-950 p-6 text-surface-100 md:col-span-4 dark:border-surface-800"
        >
          <div>
            <span
              class="inline-flex size-9 items-center justify-center rounded-lg border border-brand-800/80 bg-brand-950 text-brand-400"
            >
              <med-icon name="fa-solid fa-bolt" class="size-4" />
            </span>
            <h3 class="font-display mt-4 text-xl font-semibold text-white">
              Built for Angular 21+, not ported from 2018
            </h3>
            <p class="mt-2 max-w-xl text-sm text-surface-300">
              Every component uses signal inputs, <code class="text-brand-300">model()</code>, <code class="text-brand-300">OnPush</code>,
              and standalone APIs — zero legacy <code class="text-brand-300">NgModule</code> wrappers or <code class="text-brand-300">zone.js</code> assumptions.
            </p>
          </div>
          <pre
            class="mt-6 overflow-x-auto rounded-xl border border-surface-800 bg-surface-900/90 p-4 font-mono text-xs leading-relaxed text-surface-300"
          ><code><span class="text-brand-400">import</span> &#123; DataTableComponent, TableColumnComponent &#125; <span class="text-brand-400">from</span> <span class="text-amber-300">'&#64;medra.dev/ui'</span>;
<span class="text-surface-400">// Standalone, tree-shakable, signal-reactive out of the box</span></code></pre>
        </div>

        <!-- Card 2 (2 cols) -->
        <div class="rounded-2xl border border-surface-200 bg-surface-0 p-6 dark:border-surface-800 dark:bg-surface-900 md:col-span-2">
          <span
            class="inline-flex size-9 items-center justify-center rounded-lg border border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-400"
          >
            <med-icon name="fa-solid fa-wand-magic-sparkles" class="size-4" />
          </span>
          <h3 class="font-display mt-4 text-lg font-semibold text-surface-900 dark:text-surface-50">
            Tailwind v4 + CVA + mergeClasses
          </h3>
          <p class="mt-2 text-sm text-surface-600 dark:text-surface-400">
            Pass any utility class on <code class="text-xs font-mono">class="..."</code>. Conflict resolution via
            <code class="text-xs font-mono">tailwind-merge</code> ensures your overrides win cleanly without <code class="text-xs font-mono">::ng-deep</code>.
          </p>
        </div>

        <!-- Card 3 (2 cols) -->
        <div class="rounded-2xl border border-surface-200 bg-surface-0 p-6 dark:border-surface-800 dark:bg-surface-900 md:col-span-2">
          <span
            class="inline-flex size-9 items-center justify-center rounded-lg border border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-400"
          >
            <med-icon name="fa-solid fa-palette" class="size-4" />
          </span>
          <h3 class="font-display mt-4 text-lg font-semibold text-surface-900 dark:text-surface-50">
            Zero proprietary theming
          </h3>
          <p class="mt-2 text-sm text-surface-600 dark:text-surface-400">
            Semantic CSS tokens (<code class="text-xs font-mono">--brand-*</code>, <code class="text-xs font-mono">--surface-*</code>)
            integrate straight into Tailwind CSS v4 <code class="text-xs font-mono">&#64;theme</code>. Rebrand your entire app in minutes.
          </p>
        </div>

        <!-- Card 4 (2 cols) -->
        <div class="rounded-2xl border border-surface-200 bg-surface-0 p-6 dark:border-surface-800 dark:bg-surface-900 md:col-span-2">
          <span
            class="inline-flex size-9 items-center justify-center rounded-lg border border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-400"
          >
            <med-icon name="fa-solid fa-moon" class="size-4" />
          </span>
          <h3 class="font-display mt-4 text-lg font-semibold text-surface-900 dark:text-surface-50">
            Light &amp; dark out of the box
          </h3>
          <p class="mt-2 text-sm text-surface-600 dark:text-surface-400">
            Every surface, ring, overlay, and severity palette adapts automatically under a single <code class="text-xs font-mono">.dark</code> class.
          </p>
        </div>

        <!-- Card 5 (2 cols) -->
        <div class="rounded-2xl border border-surface-200 bg-surface-0 p-6 dark:border-surface-800 dark:bg-surface-900 md:col-span-2">
          <span
            class="inline-flex size-9 items-center justify-center rounded-lg border border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-400"
          >
            <med-icon name="fa-solid fa-server" class="size-4" />
          </span>
          <h3 class="font-display mt-4 text-lg font-semibold text-surface-900 dark:text-surface-50">
            SSR &amp; SPA ready
          </h3>
          <p class="mt-2 text-sm text-surface-600 dark:text-surface-400">
            Hydration-safe by default with <code class="text-xs font-mono">isPlatformBrowser</code> guards, while working identically in classic client-side SPAs.
          </p>
        </div>

        <!-- Card 6 (3 cols) -->
        <div class="rounded-2xl border border-surface-200 bg-surface-0 p-6 dark:border-surface-800 dark:bg-surface-900 md:col-span-3">
          <span
            class="inline-flex size-9 items-center justify-center rounded-lg border border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-400"
          >
            <med-icon name="fa-solid fa-list-check" class="size-4" />
          </span>
          <h3 class="font-display mt-4 text-lg font-semibold text-surface-900 dark:text-surface-50">
            Form controls that actually work
          </h3>
          <p class="mt-2 text-sm text-surface-600 dark:text-surface-400">
            Full <code class="text-xs font-mono">ControlValueAccessor</code> contract across all inputs — falsy values, disabled, invalid, readonly, and fluid states included.
          </p>
          <div class="mt-4 flex flex-wrap gap-2">
            <med-tag value="Template-driven" severity="secondary" />
            <med-tag value="Reactive Forms" severity="secondary" />
            <med-tag value="Signal Forms" severity="secondary" />
          </div>
        </div>

        <!-- Card 7 (3 cols) -->
        <div class="rounded-2xl border border-surface-200 bg-surface-0 p-6 dark:border-surface-800 dark:bg-surface-900 md:col-span-3">
          <span
            class="inline-flex size-9 items-center justify-center rounded-lg border border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-400"
          >
            <med-icon name="fa-solid fa-icons" class="size-4" />
          </span>
          <h3 class="font-display mt-4 text-lg font-semibold text-surface-900 dark:text-surface-50">
            Font Awesome 7 + custom SVG
          </h3>
          <p class="mt-2 text-sm text-surface-600 dark:text-surface-400">
            Defaults to Font Awesome 7 CSS with 0 KB icon bundle overhead, while <code class="text-xs font-mono">provideIcons()</code> lets you plug in custom SVGs anytime.
          </p>
          <div class="mt-4 flex flex-wrap gap-2">
            <med-tag value="0 KB JS icons" severity="info" />
            <med-tag value="provideIcons()" severity="secondary" />
            <med-tag value="Custom SVG" severity="secondary" />
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Dark Accessibility Showcase Band -->
    <section class="relative overflow-hidden bg-[#061512] py-20 text-white">
      <div
        class="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-brand-500/15 blur-3xl"
        aria-hidden="true"
      ></div>
      <div class="relative mx-auto max-w-7xl px-6">
        <div class="max-w-2xl">
          <p class="text-xs font-semibold tracking-wider text-brand-400 uppercase">Accessibility</p>
          <h2 class="font-display mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Accessible by design — not patched in after an audit.
          </h2>
          <p class="mt-3 text-base text-surface-300">
            Accessibility is part of every component&apos;s definition of done. You get the hard parts — keyboard models,
            focus management, announcements — without writing them yourself.
          </p>
        </div>

        <div class="mt-12 grid items-center gap-10 lg:grid-cols-12">
          <!-- Left: 6 a11y pillars + pills -->
          <div class="min-w-0 lg:col-span-6">
            <div class="grid gap-6 sm:grid-cols-2">
              <div>
                <div class="flex items-center gap-2 text-sm font-semibold text-white">
                  <med-icon name="fa-solid fa-keyboard" class="size-4 text-brand-400" />
                  <span>100% keyboard</span>
                </div>
                <p class="mt-1.5 text-xs leading-relaxed text-surface-300">
                  Every interaction reachable without a mouse, following WAI-ARIA keyboard patterns and a logical tab order.
                </p>
              </div>
              <div>
                <div class="flex items-center gap-2 text-sm font-semibold text-white">
                  <med-icon name="fa-solid fa-bullseye" class="size-4 text-brand-400" />
                  <span>Visible focus, always</span>
                </div>
                <p class="mt-1.5 text-xs leading-relaxed text-surface-300">
                  A consistent focus ring from the theme&apos;s focus token — on every interactive element, in both themes.
                </p>
              </div>
              <div>
                <div class="flex items-center gap-2 text-sm font-semibold text-white">
                  <med-icon name="fa-solid fa-circle-half-stroke" class="size-4 text-brand-400" />
                  <span>Contrast checked</span>
                </div>
                <p class="mt-1.5 text-xs leading-relaxed text-surface-300">
                  Colors verified across every severity and state, in light and dark mode, targeting WCAG 2.1 AA.
                </p>
              </div>
              <div>
                <div class="flex items-center gap-2 text-sm font-semibold text-white">
                  <med-icon name="fa-solid fa-ear-listen" class="size-4 text-brand-400" />
                  <span>ARIA roles &amp; states</span>
                </div>
                <p class="mt-1.5 text-xs leading-relaxed text-surface-300">
                  Semantic roles, <code class="text-brand-300">aria-expanded</code>, <code class="text-brand-300">aria-invalid</code>,
                  and polite live regions wired into every control.
                </p>
              </div>
              <div>
                <div class="flex items-center gap-2 text-sm font-semibold text-white">
                  <med-icon name="fa-solid fa-window-restore" class="size-4 text-brand-400" />
                  <span>Focus that behaves</span>
                </div>
                <p class="mt-1.5 text-xs leading-relaxed text-surface-300">
                  Dialogs and drawers trap focus, close on <kbd class="rounded bg-white/10 px-1 py-0.5 text-[10px]">Esc</kbd>,
                  and return focus to whatever opened them.
                </p>
              </div>
              <div>
                <div class="flex items-center gap-2 text-sm font-semibold text-white">
                  <med-icon name="fa-solid fa-hand-pointer" class="size-4 text-brand-400" />
                  <span>Touch-friendly</span>
                </div>
                <p class="mt-1.5 text-xs leading-relaxed text-surface-300">
                  Interactive targets sized for fingers (~44px) and overlays with explicit mobile positioning.
                </p>
              </div>
            </div>

            <div class="mt-8 flex flex-wrap gap-2">
              <span class="rounded-full border border-brand-700/60 bg-brand-950/80 px-3 py-1 text-xs font-medium text-brand-300">
                WCAG 2.1 AA target
              </span>
              <span class="rounded-full border border-brand-700/60 bg-brand-950/80 px-3 py-1 text-xs font-medium text-brand-300">
                WAI-ARIA patterns
              </span>
              <span class="rounded-full border border-brand-700/60 bg-brand-950/80 px-3 py-1 text-xs font-medium text-brand-300">
                Overridable aria-labels
              </span>
              <span class="rounded-full border border-brand-700/60 bg-brand-950/80 px-3 py-1 text-xs font-medium text-brand-300">
                Tested in light &amp; dark
              </span>
            </div>
          </div>

          <!-- Right: Live Select Keyboard Card -->
          <div class="min-w-0 lg:col-span-6">
            <div class="rounded-2xl border border-surface-200 bg-surface-0 p-5 text-surface-900 shadow-2xl">
              <div class="mb-3 flex items-center justify-between">
                <span class="text-[11px] font-semibold tracking-wider text-surface-500 uppercase">
                  Select · Keyboard Ready
                </span>
                <span class="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-medium text-brand-700">
                  <span class="size-1.5 rounded-full bg-brand-500"></span>
                  LIVE
                </span>
              </div>

              <med-select
                fluid
                [options]="selectPlanOptions"
                [ngModel]="a11yPlan()"
                (ngModelChange)="a11yPlan.set($event)"
                ariaLabel="Plan"
              />

              <div class="mt-3 flex items-center gap-3 rounded-xl bg-surface-950 px-4 py-3 text-xs text-surface-100">
                <span class="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-brand-600/20 text-brand-400">
                  <med-icon name="fa-solid fa-volume-high" class="size-3.5" />
                </span>
                <div>
                  <p class="text-[10px] font-medium text-surface-400">Screen reader announces</p>
                  <p class="font-mono text-xs text-surface-100">
                    &ldquo;Plan, combobox. {{ a11yPlan() }}, selected.&rdquo;
                  </p>
                </div>
              </div>

              <div class="mt-3 grid grid-cols-3 gap-2 text-[11px] text-surface-600">
                <div class="rounded-lg border border-surface-200 bg-surface-50 px-2.5 py-1.5">
                  <kbd class="font-mono font-semibold text-surface-900">↑ ↓</kbd> Move
                </div>
                <div class="rounded-lg border border-surface-200 bg-surface-50 px-2.5 py-1.5">
                  <kbd class="font-mono font-semibold text-surface-900">Enter</kbd> Select
                </div>
                <div class="rounded-lg border border-surface-200 bg-surface-50 px-2.5 py-1.5">
                  <kbd class="font-mono font-semibold text-surface-900">Esc</kbd> Close
                </div>
                <div class="rounded-lg border border-surface-200 bg-surface-50 px-2.5 py-1.5">
                  <kbd class="font-mono font-semibold text-surface-900">Home</kbd> First
                </div>
                <div class="rounded-lg border border-surface-200 bg-surface-50 px-2.5 py-1.5">
                  <kbd class="font-mono font-semibold text-surface-900">End</kbd> Last
                </div>
                <div class="rounded-lg border border-surface-200 bg-surface-50 px-2.5 py-1.5">
                  <kbd class="font-mono font-semibold text-surface-900">A-Z</kbd> Type-ahead
                </div>
              </div>

              <div class="mt-3 grid grid-cols-2 gap-3">
                <div class="rounded-xl border border-surface-200 bg-surface-0 p-3">
                  <div class="mb-2 flex items-center justify-between text-[11px] font-medium text-surface-500">
                    <span>Light</span>
                    <span class="font-semibold text-success-700">AA ✓</span>
                  </div>
                  <div class="flex flex-wrap gap-1.5">
                    <med-badge value="Primary" severity="primary" />
                    <med-badge value="Success" severity="success" />
                    <med-badge value="Warn" severity="warn" />
                    <med-badge value="Danger" severity="danger" />
                  </div>
                </div>
                <div class="rounded-xl border border-surface-800 bg-surface-950 p-3 text-white">
                  <div class="mb-2 flex items-center justify-between text-[11px] font-medium text-surface-400">
                    <span>Dark</span>
                    <span class="font-semibold text-brand-400">AA ✓</span>
                  </div>
                  <div class="flex flex-wrap gap-1.5">
                    <med-badge value="Primary" severity="primary" />
                    <med-badge value="Success" severity="success" />
                    <med-badge value="Warn" severity="warn" />
                    <med-badge value="Danger" severity="danger" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. Tailwind Customization Split -->
    <section class="mx-auto max-w-7xl px-6 py-20">
      <div class="max-w-2xl">
        <p class="text-xs font-semibold tracking-wider text-brand-700 uppercase dark:text-brand-400">Theming</p>
        <h2 class="font-display mt-2 text-3xl font-semibold tracking-tight text-surface-900 sm:text-4xl dark:text-surface-50">
          Customize with the classes you already write.
        </h2>
        <p class="mt-3 text-base text-surface-600 dark:text-surface-400">
          Every component merges your <code class="text-xs font-mono">class</code> input through
          <code class="text-xs font-mono">tailwind-merge</code> — no specificity wars, no CSS variables to hunt down.
        </p>
      </div>

      <div class="mt-8 grid overflow-hidden rounded-2xl border border-surface-200 shadow-lg lg:grid-cols-2 dark:border-surface-800">
        <!-- Code -->
        <div class="min-w-0 bg-surface-950 p-6 text-surface-200">
          <div class="mb-4 flex items-center gap-2 border-b border-surface-800 pb-3 text-xs text-surface-400">
            <span class="size-2.5 rounded-full bg-danger-500"></span>
            <span class="size-2.5 rounded-full bg-warn-500"></span>
            <span class="size-2.5 rounded-full bg-success-500"></span>
            <span class="ml-2 font-mono">workspace.component.html</span>
          </div>
          <pre class="overflow-x-auto font-mono text-xs leading-6"><code>&lt;<span class="text-brand-400">button</span> medButton&gt;Default&lt;/<span class="text-brand-400">button</span>&gt;
&lt;<span class="text-brand-400">button</span> medButton variant=<span class="text-amber-300">"outlined"</span> class=<span class="text-amber-300">"rounded-full"</span>&gt;Pill&lt;/<span class="text-brand-400">button</span>&gt;

&lt;<span class="text-brand-400">med-tag</span> value=<span class="text-amber-300">"Stable"</span> severity=<span class="text-amber-300">"success"</span> /&gt;
&lt;<span class="text-brand-400">med-tag</span> value=<span class="text-amber-300">"Custom"</span> severity=<span class="text-amber-300">"info"</span> class=<span class="text-amber-300">"rounded-full px-3"</span> /&gt;

&lt;<span class="text-brand-400">button</span>
  medButton
  class=<span class="text-amber-300">"rounded-full bg-gradient-to-r from-brand-700 to-info-700 px-6"</span>
&gt;
  Gradient CTA
&lt;/<span class="text-brand-400">button</span>&gt;</code></pre>
        </div>

        <!-- Live Preview -->
        <div class="flex flex-col justify-center gap-6 bg-surface-0 p-8 dark:bg-surface-900">
          <div>
            <p class="mb-2 text-xs font-medium text-surface-500 dark:text-surface-400">Buttons</p>
            <div class="flex flex-wrap items-center gap-3">
              <button medButton type="button">Default</button>
              <button medButton type="button" variant="outlined" class="rounded-full">Pill</button>
            </div>
          </div>
          <div>
            <p class="mb-2 text-xs font-medium text-surface-500 dark:text-surface-400">Tags</p>
            <div class="flex flex-wrap items-center gap-3">
              <med-tag value="Stable" severity="success" />
              <med-tag value="Custom" severity="info" class="rounded-full px-3" />
            </div>
          </div>
          <div>
            <p class="mb-2 text-xs font-medium text-surface-500 dark:text-surface-400">Custom gradient override</p>
            <button
              medButton
              type="button"
              class="rounded-full bg-gradient-to-r from-brand-700 to-info-700 px-6 hover:from-brand-800 hover:to-info-800"
            >
              Gradient CTA
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. Support Strip -->
    <section class="border-y border-surface-200 bg-surface-50/70 py-20 dark:border-surface-800 dark:bg-surface-900/40">
      <div class="mx-auto max-w-7xl px-6">
        <div class="max-w-2xl">
          <p class="text-xs font-semibold tracking-wider text-brand-700 uppercase dark:text-brand-400">
            Engineering Support
          </p>
          <h2 class="font-display mt-2 text-3xl font-semibold tracking-tight text-surface-900 dark:text-surface-50">
            Support you can see, not just promises.
          </h2>
          <p class="mt-2 text-sm text-surface-600 dark:text-surface-400">
            Every component is backed by living specifications, unit specs, and real-browser Playwright checks.
          </p>
        </div>

        <div class="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div class="border-t-2 border-brand-500 pt-4">
            <h3 class="font-display text-sm font-semibold text-surface-900 dark:text-surface-50">Tested in real browsers</h3>
            <p class="mt-2 text-xs leading-relaxed text-surface-600 dark:text-surface-400">
              Every layout, focus trap, sticky table, and overlay is verified with Jest unit tests and Playwright in Chromium.
            </p>
          </div>
          <div class="border-t-2 border-brand-500 pt-4">
            <h3 class="font-display text-sm font-semibold text-surface-900 dark:text-surface-50">Written for SSR &amp; CSR</h3>
            <p class="mt-2 text-xs leading-relaxed text-surface-600 dark:text-surface-400">
              Platform-safe rendering means zero hydration mismatches on AnalogJS/Angular SSR and zero extra config in SPAs.
            </p>
          </div>
          <div class="border-t-2 border-brand-500 pt-4">
            <h3 class="font-display text-sm font-semibold text-surface-900 dark:text-surface-50">Zero-overhead icons</h3>
            <p class="mt-2 text-xs leading-relaxed text-surface-600 dark:text-surface-400">
              Font Awesome 7 CSS by default keeps your JS bundle lean, while <code class="font-mono">provideIcons()</code> supports any custom SVG.
            </p>
          </div>
          <div class="border-t-2 border-brand-500 pt-4">
            <h3 class="font-display text-sm font-semibold text-surface-900 dark:text-surface-50">Angular-aligned versioning</h3>
            <p class="mt-2 text-xs leading-relaxed text-surface-600 dark:text-surface-400">
              Major versions track the Angular major release so upgrades stay predictable for long-lived enterprise apps.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 7. Component Category Grid -->
    <section class="mx-auto max-w-7xl px-6 py-20">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="text-xs font-semibold tracking-wider text-brand-700 uppercase dark:text-brand-400">Components</p>
          <h2 class="font-display mt-2 text-3xl font-semibold tracking-tight text-surface-900 dark:text-surface-50">
            One library for the whole app.
          </h2>
        </div>
        <a medButton variant="outlined" severity="secondary" size="sm" routerLink="/docs/components/button">
          <span>Browse all {{ totalComponents }} components</span>
          <med-icon name="fa-solid fa-arrow-right" class="size-3.5" />
        </a>
      </div>

      <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        @for (cat of categories; track cat.title) {
          <a
            [routerLink]="'/docs/components/' + cat.slug"
            class="group flex flex-col justify-between rounded-xl border border-surface-200 bg-surface-0 p-5 transition-colors hover:border-brand-400 dark:border-surface-800 dark:bg-surface-900 dark:hover:border-brand-600"
          >
            <div>
              <div class="flex items-center justify-between">
                <h3 class="font-display text-sm font-semibold text-surface-900 group-hover:text-brand-700 dark:text-surface-50 dark:group-hover:text-brand-400">
                  {{ cat.title }}
                </h3>
                <span class="rounded-full bg-surface-100 px-2 py-0.5 text-[11px] font-medium text-surface-600 dark:bg-surface-800 dark:text-surface-300">
                  {{ cat.count }}
                </span>
              </div>
              <p class="mt-2 text-xs leading-relaxed text-surface-600 dark:text-surface-400">
                {{ cat.description }}
              </p>
            </div>
            <span class="mt-4 inline-flex items-center gap-1 text-xs font-medium text-brand-700 dark:text-brand-400">
              <span>Explore</span>
              <med-icon name="fa-solid fa-arrow-right" class="size-3" />
            </span>
          </a>
        }

        <a
          routerLink="/docs"
          class="flex flex-col justify-between rounded-xl border border-brand-700 bg-brand-700 p-5 text-white transition-colors hover:bg-brand-800"
        >
          <div>
            <h3 class="font-display text-sm font-semibold">Start exploring</h3>
            <p class="mt-2 text-xs leading-relaxed text-brand-50">
              Install &#64;medra.dev/ui, copy the Tailwind preset, and ship your first screen in minutes.
            </p>
          </div>
          <span class="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold">
            <span>Read getting started</span>
            <med-icon name="fa-solid fa-arrow-right" class="size-3.5" />
          </span>
        </a>
      </div>
    </section>

    <!-- 8. Final Dark CTA Banner -->
    <section class="mx-auto max-w-7xl px-6 pb-20">
      <div
        class="relative overflow-hidden rounded-2xl border border-surface-800 bg-[#061512] p-8 text-white shadow-xl sm:p-12"
      >
        <div
          class="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl"
          aria-hidden="true"
        ></div>
        <div class="relative grid items-center gap-8 lg:grid-cols-12">
          <div class="lg:col-span-7">
            <h2 class="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Start building in five minutes.
            </h2>
            <p class="mt-3 max-w-xl text-sm leading-relaxed text-surface-300 sm:text-base">
              Install the package, drop in the Tailwind tokens, and use any component — MIT-licensed, zero lock-in, ready
              for Angular 21+ today.
            </p>
          </div>
          <div class="flex min-w-0 flex-col gap-3 lg:col-span-5">
            <div class="flex items-center justify-between gap-2 rounded-lg border border-white/15 bg-black/40 px-4 py-2.5 text-xs">
              <code class="truncate font-mono text-surface-100">
                <span class="mr-2 text-brand-400">$</span>{{ installCommand }}
              </code>
              <button
                type="button"
                (click)="copyInstall()"
                class="shrink-0 rounded bg-white/10 px-2 py-1 text-[11px] font-medium text-white hover:bg-white/20"
              >
                {{ copied() ? 'Copied' : 'Copy' }}
              </button>
            </div>
            <a medButton size="lg" fluid routerLink="/docs">
              Read the getting started guide
            </a>
            <a
              medButton
              size="lg"
              fluid
              variant="outlined"
              class="border-white/25 text-white hover:bg-white/10"
              routerLink="/docs/components/button"
            >
              Browse components
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export default class Home {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly colorScheme = inject(ColorSchemeService);

  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  protected readonly installCommand = INSTALL_COMMAND;
  protected readonly totalComponents = COMPONENT_GROUPS.reduce((sum, g) => sum + g.items.length, 0);
  protected readonly categories: readonly CategoryCard[] = COMPONENT_GROUPS.filter((g) => g.items.length > 0).map(
    (g) => ({
      title: g.label,
      count: g.items.length,
      description: g.items
        .slice(0, 4)
        .map((i) => i.label)
        .join(', '),
      slug: g.items[0].slug,
    }),
  );

  protected readonly planOptions = ['Starter', 'Team', 'Scale'];
  protected readonly selectPlanOptions = [
    { label: 'Starter', value: 'Starter' },
    { label: 'Team', value: 'Team' },
    { label: 'Scale', value: 'Scale' },
  ];
  protected readonly projectName = signal('acme-dashboard');
  protected readonly selectedPlan = signal('Team');
  protected readonly storageGb = signal(64);
  protected readonly emailAlerts = signal(true);
  protected readonly weeklyReport = signal(true);
  protected readonly betaAccess = signal(false);
  protected readonly ratingValue = signal(5);
  protected readonly a11yPlan = signal('Team');
  protected readonly copied = signal(false);
  protected readonly savedMessage = signal('Changes are saved automatically. Your team will be notified.');
  protected readonly isDark = this.colorScheme.isDark;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.copyTimer !== null) {
        clearTimeout(this.copyTimer);
      }
    });
  }

  protected copyInstall(): void {
    if (isPlatformBrowser(this.platformId) && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(INSTALL_COMMAND).catch(() => undefined);
    }
    if (this.copyTimer !== null) {
      clearTimeout(this.copyTimer);
    }
    this.copied.set(true);
    this.copyTimer = setTimeout(() => {
      this.copied.set(false);
      this.copyTimer = null;
    }, 2000);
  }

  protected saveWorkspace(): void {
    this.savedMessage.set(`Saved "${this.projectName()}" (${this.selectedPlan()}, ${this.storageGb()} GB).`);
  }

  protected resetWorkspace(): void {
    this.projectName.set('acme-dashboard');
    this.selectedPlan.set('Team');
    this.storageGb.set(64);
    this.emailAlerts.set(true);
    this.weeklyReport.set(true);
    this.betaAccess.set(false);
    this.savedMessage.set('Changes are saved automatically. Your team will be notified.');
  }

  protected toggleDarkMode(dark: boolean): void {
    this.colorScheme.setDark(dark);
  }
}
