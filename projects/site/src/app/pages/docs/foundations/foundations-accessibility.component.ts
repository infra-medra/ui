import { Component } from '@angular/core';
import { FoundationsLayoutComponent, FoundationsTocItem } from './foundations-layout.component';

const TOC: readonly FoundationsTocItem[] = [
  { id: 'contrast', label: 'Contrast targets' },
  { id: 'keyboard', label: 'Keyboard patterns' },
  { id: 'focus', label: 'Focus management' },
  { id: 'motion-aria', label: 'Reduced motion & ARIA' },
];

const KEYBOARD_PATTERNS = [
  { keys: 'Tab / Shift + Tab', action: 'Moves focus between interactive controls in DOM order.' },
  { keys: 'Enter / Space', action: 'Activates buttons, toggles checkboxes/switches, opens menus.' },
  { keys: 'Arrow keys', action: 'Navigates within composite widgets (Tabs, Menu, Listbox, Select, Radio).' },
  { keys: 'Escape', action: 'Closes open overlays (Dialog, Drawer, Popover, Select) and restores focus.' },
  { keys: 'Home / End', action: 'Jumps to the first or last enabled option in lists, sliders, and tabs.' },
];

@Component({
  selector: 'app-foundations-accessibility',
  imports: [FoundationsLayoutComponent],
  template: `
    <app-foundations-layout
      slug="accessibility"
      group="Principles"
      title="Accessibility"
      lead="WCAG AA contrast, full keyboard operability, and predictable focus management built into every primitive."
      [chips]="['WCAG 2.1 AA', 'Keyboard first', 'Focus trap', 'Reduced motion']"
      [toc]="toc"
    >
      <section id="contrast" class="scroll-mt-24">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Contrast targets</h2>
        <p class="mt-2 text-sm text-surface-600 dark:text-surface-400">
          Text and interactive controls meet WCAG 2.1 AA minimums in both light and dark modes.
        </p>
        <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
            <span class="rounded-full bg-success-100 px-2 py-0.5 text-xs font-semibold text-success-800 dark:bg-success-950 dark:text-success-300">
              4.5 : 1 AA
            </span>
            <p class="mt-2 text-sm font-medium text-surface-900 dark:text-surface-50">Normal body &amp; labels</p>
            <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">
              Use <code class="font-mono">text-surface-600</code> or <code class="font-mono">text-brand-700</code> on light surfaces.
            </p>
          </div>
          <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
            <span class="rounded-full bg-info-100 px-2 py-0.5 text-xs font-semibold text-info-800 dark:bg-info-950 dark:text-info-300">
              3.0 : 1 AA
            </span>
            <p class="mt-2 text-sm font-medium text-surface-900 dark:text-surface-50">Large text &amp; UI borders</p>
            <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">
              Applies to headings (&ge; 18.6px bold / 24px), icons, and input boundaries.
            </p>
          </div>
          <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
            <span class="rounded-full bg-brand-100 px-2 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-950 dark:text-brand-300">
              7.0 : 1 AAA
            </span>
            <p class="mt-2 text-sm font-medium text-surface-900 dark:text-surface-50">Primary headings</p>
            <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">
              <code class="font-mono">surface-900</code> on <code class="font-mono">surface-0</code> and <code class="font-mono">surface-50</code> on <code class="font-mono">surface-950</code>.
            </p>
          </div>
        </div>
      </section>

      <section id="keyboard" class="scroll-mt-24">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Keyboard patterns</h2>
        <div class="mt-4 overflow-x-auto rounded-xl border border-surface-200 dark:border-surface-800">
          <table class="w-full border-collapse text-left text-sm">
            <thead class="bg-surface-50 text-xs font-semibold text-surface-600 uppercase dark:bg-surface-900 dark:text-surface-400">
              <tr>
                <th class="px-4 py-3">Key</th>
                <th class="px-4 py-3">Expected behavior</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-surface-200 bg-surface-0 dark:divide-surface-800 dark:bg-surface-950">
              @for (row of patterns; track row.keys) {
                <tr>
                  <td class="px-4 py-3 font-mono text-xs font-medium text-surface-900 dark:text-surface-100">
                    {{ row.keys }}
                  </td>
                  <td class="px-4 py-3 text-xs text-surface-600 dark:text-surface-400">{{ row.action }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </section>

      <section id="focus" class="scroll-mt-24">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Focus management</h2>
        <div class="mt-3 rounded-xl border border-surface-200 bg-surface-0 p-5 text-sm leading-relaxed text-surface-600 dark:border-surface-800 dark:bg-surface-900 dark:text-surface-400">
          Modal overlays (Dialog, Drawer, ConfirmDialog) trap Tab focus inside the panel via Angular CDK's
          <code class="font-mono text-xs">FocusTrap</code> and restore focus to the triggering element when dismissed.
        </div>
      </section>

      <section id="motion-aria" class="scroll-mt-24">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">
          Reduced motion &amp; ARIA
        </h2>
        <div class="mt-3 rounded-xl border border-surface-200 bg-surface-0 p-5 text-sm leading-relaxed text-surface-600 dark:border-surface-800 dark:bg-surface-900 dark:text-surface-400">
          Animations respect <code class="font-mono text-xs">prefers-reduced-motion: reduce</code>, and status regions
          announce updates with <code class="font-mono text-xs">role="status"</code> or
          <code class="font-mono text-xs">role="alert"</code>.
        </div>
      </section>
    </app-foundations-layout>
  `,
})
export class FoundationsAccessibilityComponent {
  protected readonly toc = TOC;
  protected readonly patterns = KEYBOARD_PATTERNS;
}
