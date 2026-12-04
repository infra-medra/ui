import { Component } from '@angular/core';
import { ButtonDirective } from '@medra.dev/ui';
import { FoundationsLayoutComponent, FoundationsTocItem } from './foundations-layout.component';

const TOC: readonly FoundationsTocItem[] = [
  { id: 'radius', label: 'Radius scale' },
  { id: 'borders', label: 'Borders & dividers' },
  { id: 'elevation', label: 'Elevation & shadows' },
  { id: 'focus-ring', label: 'Focus ring' },
];

const RADII = [
  { token: '--radius-xs', value: '2px', utility: 'rounded-xs', usage: 'Checkboxes, kbd hints, compact badges' },
  { token: '--radius-sm', value: '4px', utility: 'rounded-sm', usage: 'Inline code, tags, small chips' },
  { token: '--radius-md', value: '6px', utility: 'rounded-md', usage: 'Buttons, inputs, menu items, tooltips' },
  { token: '--radius-lg', value: '8px', utility: 'rounded-lg', usage: 'Cards, panels, popovers, dropdowns' },
  { token: '--radius-xl', value: '12px', utility: 'rounded-xl', usage: 'Dialogs, drawers, hero containers' },
  { token: 'full', value: '9999px', utility: 'rounded-full', usage: 'Pills, avatars, toggle switches, FABs' },
];

const SHADOWS = [
  { name: 'Flat', utility: 'shadow-none', usage: 'Inline cards, table rows, bordered containers' },
  { name: 'Raised', utility: 'shadow-sm', usage: 'Buttons, subtle cards, segmented controls' },
  { name: 'Floating', utility: 'shadow-md', usage: 'Dropdown menus, select panels, popovers' },
  { name: 'Overlay', utility: 'shadow-lg', usage: 'Dialogs, drawers, toast notifications' },
  { name: 'Modal', utility: 'shadow-xl', usage: 'Command palette, full-focus confirmation dialogs' },
];

@Component({
  selector: 'app-foundations-shape-elevation',
  imports: [FoundationsLayoutComponent, ButtonDirective],
  template: `
    <app-foundations-layout
      slug="shape-elevation"
      group="Design language"
      title="Shape & elevation"
      lead="Crisp, disciplined corners paired with subtle hairline borders and restrained shadows."
      [chips]="['6 radius steps', 'Hairline borders', '5 shadow tiers']"
      [toc]="toc"
    >
      <section id="radius" class="scroll-mt-24">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Radius scale</h2>
        <p class="mt-2 text-sm text-surface-600 dark:text-surface-400">
          Every corner radius maps to a CSS variable in <code class="font-mono text-xs">&#64;theme</code> so themes can
          shift from sharp (<code class="font-mono text-xs">0px</code>) to soft without touching component templates.
        </p>
        <div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          @for (r of radii; track r.token) {
            <div
              class="flex flex-col justify-between rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900"
            >
              <div class="flex items-center gap-3">
                <div
                  class="h-12 w-12 shrink-0 border-2 border-brand-500 bg-brand-50 dark:bg-brand-950/60"
                  [style.border-radius]="r.value"
                ></div>
                <div class="min-w-0">
                  <p class="font-mono text-xs font-semibold text-surface-900 dark:text-surface-50">{{ r.token }}</p>
                  <p class="text-xs text-surface-500 dark:text-surface-400">{{ r.value }} · {{ r.utility }}</p>
                </div>
              </div>
              <p class="mt-3 text-xs text-surface-600 dark:text-surface-400">{{ r.usage }}</p>
            </div>
          }
        </div>
      </section>

      <section id="borders" class="scroll-mt-24">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Borders &amp; dividers</h2>
        <p class="mt-2 text-sm text-surface-600 dark:text-surface-400">
          MedraUi prefers 1px hairline borders over heavy drop shadows to separate regions cleanly in both light and
          dark modes.
        </p>
        <div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
            <p class="font-mono text-xs font-semibold text-surface-900 dark:text-surface-50">
              surface-200 / surface-800
            </p>
            <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">Structural cards, dividers, table cells.</p>
          </div>
          <div class="rounded-xl border border-surface-300 bg-surface-0 p-4 dark:border-surface-700 dark:bg-surface-900">
            <p class="font-mono text-xs font-semibold text-surface-900 dark:text-surface-50">
              surface-300 / surface-700
            </p>
            <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">Interactive inputs, outlined buttons.</p>
          </div>
          <div class="rounded-xl border-2 border-brand-500 bg-surface-0 p-4 dark:bg-surface-900">
            <p class="font-mono text-xs font-semibold text-brand-700 dark:text-brand-300">brand-500</p>
            <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">Active selection, focus, primary outlines.</p>
          </div>
        </div>
      </section>

      <section id="elevation" class="scroll-mt-24">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Elevation &amp; shadows</h2>
        <div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          @for (s of shadows; track s.name) {
            <div
              [class]="
                'rounded-xl border border-surface-200 bg-surface-0 p-5 dark:border-surface-800 dark:bg-surface-900 ' +
                s.utility
              "
            >
              <p class="font-display text-sm font-medium text-surface-900 dark:text-surface-50">{{ s.name }}</p>
              <p class="mt-0.5 font-mono text-xs text-brand-700 dark:text-brand-300">{{ s.utility }}</p>
              <p class="mt-2 text-xs text-surface-600 dark:text-surface-400">{{ s.usage }}</p>
            </div>
          }
        </div>
      </section>

      <section id="focus-ring" class="scroll-mt-24">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Focus ring</h2>
        <p class="mt-2 text-sm text-surface-600 dark:text-surface-400">
          Keyboard focus uses <code class="font-mono text-xs">--focus-ring-width: 1px</code> and
          <code class="font-mono text-xs">--focus-ring-offset: 2px</code> with <code class="font-mono text-xs">:focus-visible</code>
          so mouse clicks stay clean while keyboard navigation is unmistakable.
        </p>
        <div
          class="mt-4 flex flex-wrap items-center gap-4 rounded-xl border border-surface-200 bg-surface-50 p-6 dark:border-surface-800 dark:bg-surface-900"
        >
          <button medButton type="button">Tab to focus me</button>
          <button medButton type="button" variant="outlined">Outlined focus</button>
          <span class="text-xs text-surface-600 dark:text-surface-400">
            Press <kbd class="rounded border border-surface-300 px-1.5 py-0.5 font-mono text-[11px] dark:border-surface-700">Tab</kbd> to inspect the ring.
          </span>
        </div>
      </section>
    </app-foundations-layout>
  `,
})
export class FoundationsShapeElevationComponent {
  protected readonly toc = TOC;
  protected readonly radii = RADII;
  protected readonly shadows = SHADOWS;
}
