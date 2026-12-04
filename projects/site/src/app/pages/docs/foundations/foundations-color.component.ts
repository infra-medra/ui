import { Component, signal } from '@angular/core';
import { ButtonDirective, TagComponent } from '@medra.dev/ui';
import { FoundationsLayoutComponent, FoundationsTocItem } from './foundations-layout.component';

type CopyFormat = 'utility' | 'css' | 'hex';

interface BrandSwatch {
  readonly step: string;
  readonly hex: string;
  readonly role?: string;
}

const BRAND_SWATCHES: readonly BrandSwatch[] = [
  { step: '50', hex: '#f0fdfa' },
  { step: '100', hex: '#ccfbf1' },
  { step: '200', hex: '#99f6e4' },
  { step: '300', hex: '#5eead4' },
  { step: '400', hex: '#2dd4bf' },
  { step: '500', hex: '#14b8a6', role: 'Filled' },
  { step: '600', hex: '#0d9488', role: 'Hover · text' },
  { step: '700', hex: '#0f766e', role: 'Active' },
  { step: '800', hex: '#115e59' },
  { step: '900', hex: '#134e4a' },
  { step: '950', hex: '#042f2e' },
];

const SEVERITY_RAMPS = [
  {
    name: 'info',
    palette: 'sky',
    buttonSeverity: 'info' as const,
    tagSeverity: 'info' as const,
    label: 'Info',
    swatches: ['#f0f9ff', '#e0f2fe', '#bae6fd', '#7dd3fc', '#38bdf8', '#0ea5e9', '#0284c7', '#0369a1', '#075985', '#0c4a6e', '#082f49'],
  },
  {
    name: 'success',
    palette: 'green',
    buttonSeverity: 'success' as const,
    tagSeverity: 'success' as const,
    label: 'Success',
    swatches: ['#f0fdf4', '#dcfce7', '#bbf7d0', '#86efac', '#4ade80', '#22c55e', '#16a34a', '#15803d', '#166534', '#14532d', '#052e16'],
  },
  {
    name: 'warn',
    palette: 'amber',
    buttonSeverity: 'warn' as const,
    tagSeverity: 'warn' as const,
    label: 'Warning',
    swatches: ['#fffbeb', '#fef3c7', '#fde68a', '#fcd34d', '#fbbf24', '#f59e0b', '#d97706', '#b45309', '#92400e', '#78350f', '#451a03'],
  },
  {
    name: 'help',
    palette: 'purple',
    buttonSeverity: 'help' as const,
    tagSeverity: 'help' as const,
    label: 'Help',
    swatches: ['#faf5ff', '#f3e8ff', '#e9d5ff', '#d8b4fe', '#c084fc', '#a855f7', '#9333ea', '#7e22ce', '#6b21a8', '#581c87', '#3b0764'],
  },
  {
    name: 'danger',
    palette: 'red',
    buttonSeverity: 'danger' as const,
    tagSeverity: 'danger' as const,
    label: 'Danger',
    swatches: ['#fef2f2', '#fee2e2', '#fecaca', '#fca5a5', '#f87171', '#ef4444', '#dc2626', '#b91c1c', '#991b1b', '#7f1d1d', '#450a0a'],
  },
];

const TOC: readonly FoundationsTocItem[] = [
  { id: 'brand-ramp', label: 'Brand ramp' },
  { id: 'severity-ramps', label: 'Severity ramps' },
  { id: 'surface-scale', label: 'Surface scale' },
  { id: 'using-color', label: 'Using color' },
];

@Component({
  selector: 'app-foundations-color',
  imports: [FoundationsLayoutComponent, ButtonDirective, TagComponent],
  template: `
    <app-foundations-layout
      slug="color"
      group="Design language"
      title="Color"
      lead="Semantic 11-step brand and severity ramps paired with adaptive light and dark surface scales."
      [chips]="['11-step ramps', '6 semantic roles', 'WCAG AA/AAA']"
      [toc]="toc"
    >
      <!-- Brand ramp -->
      <section id="brand-ramp" class="scroll-mt-24">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Brand ramp</h2>
            <p class="mt-1 text-sm text-surface-600 dark:text-surface-400">
              Click any swatch to copy its token in your chosen format.
            </p>
          </div>

          <div
            role="group"
            aria-label="Token copy format"
            class="inline-flex rounded-lg border border-surface-200 bg-surface-50 p-1 dark:border-surface-800 dark:bg-surface-900"
          >
            <button
              type="button"
              (click)="format.set('utility')"
              [class]="formatBtnClass('utility')"
            >
              Utility
            </button>
            <button
              type="button"
              (click)="format.set('css')"
              [class]="formatBtnClass('css')"
            >
              CSS variable
            </button>
            <button
              type="button"
              (click)="format.set('hex')"
              [class]="formatBtnClass('hex')"
            >
              Hex
            </button>
          </div>
        </div>

        <div class="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11">
          @for (swatch of brandSwatches; track swatch.step) {
            <button
              type="button"
              (click)="copySwatch(swatch)"
              class="group relative flex flex-col items-start rounded-xl border border-surface-200 bg-surface-0 p-2 text-left transition-colors hover:border-brand-400 dark:border-surface-800 dark:bg-surface-900 dark:hover:border-brand-600"
            >
              @if (copiedStep() === swatch.step) {
                <span
                  role="status"
                  class="pointer-events-none absolute -top-8 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-md bg-surface-900 px-2 py-1 text-[11px] font-medium text-white shadow-md dark:bg-surface-100 dark:text-surface-900"
                >
                  Copied {{ copiedValue() }}
                </span>
              }
              <div
                class="h-12 w-full rounded-lg border border-black/5 dark:border-white/10"
                [style.background-color]="swatch.hex"
              ></div>
              <span class="mt-2 font-mono text-xs font-semibold text-surface-900 dark:text-surface-50">
                {{ swatch.step }}
              </span>
              <span class="font-mono text-[10px] text-surface-500 dark:text-surface-400">
                {{ swatch.hex }}
              </span>
              @if (swatch.role) {
                <span
                  class="mt-1.5 rounded-full bg-brand-100 px-1.5 py-0.5 text-[10px] font-medium text-brand-700 dark:bg-brand-950 dark:text-brand-300"
                >
                  {{ swatch.role }}
                </span>
              }
            </button>
          }
        </div>
      </section>

      <!-- Severity ramps -->
      <section id="severity-ramps" class="scroll-mt-24">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Severity ramps</h2>
        <p class="mt-1 text-sm text-surface-600 dark:text-surface-400">
          Five semantic status palettes mapped to Tailwind v4 defaults and shared across buttons, tags, and messages.
        </p>

        <div class="mt-5 space-y-4">
          @for (sev of severities; track sev.name) {
            <div
              class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900"
            >
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-2">
                  <code class="font-mono text-sm font-semibold text-surface-900 dark:text-surface-50">
                    {{ sev.name }}
                  </code>
                  <span class="text-xs text-surface-500 dark:text-surface-400">→ {{ sev.palette }}</span>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  <button medButton type="button" size="sm" [severity]="sev.buttonSeverity">{{ sev.label }}</button>
                  <med-tag [severity]="sev.tagSeverity" [value]="sev.label" />
                </div>
              </div>
              <div class="mt-3 grid grid-cols-11 gap-1">
                @for (hex of sev.swatches; track $index) {
                  <div
                    class="h-5 rounded-sm border border-black/5 dark:border-white/10"
                    [style.background-color]="hex"
                  ></div>
                }
              </div>
            </div>
          }
        </div>
      </section>

      <!-- Surface scale -->
      <section id="surface-scale" class="scroll-mt-24">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Surface scale</h2>
        <p class="mt-1 text-sm text-surface-600 dark:text-surface-400">
          Neutral surfaces invert automatically under <code class="font-mono text-xs">.dark</code> from Slate (light) to
          Zinc (dark).
        </p>

        <div class="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <!-- Light card -->
          <div class="rounded-xl border border-slate-200 bg-white p-5 text-slate-900">
            <div class="flex items-center justify-between">
              <h3 class="font-display text-base font-medium">Light (Slate)</h3>
              <span class="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">Default</span>
            </div>
            <dl class="mt-4 space-y-2 text-xs">
              <div class="flex items-center justify-between rounded-md bg-white px-3 py-2 ring-1 ring-slate-200">
                <dt class="font-mono">surface-0</dt>
                <dd class="text-slate-600">Canvas</dd>
              </div>
              <div class="flex items-center justify-between rounded-md bg-slate-50 px-3 py-2">
                <dt class="font-mono">surface-50</dt>
                <dd class="text-slate-600">Subtle panel</dd>
              </div>
              <div class="flex items-center justify-between rounded-md bg-slate-200 px-3 py-2">
                <dt class="font-mono">surface-200</dt>
                <dd class="text-slate-700">Hairline border</dd>
              </div>
              <div class="flex items-center justify-between rounded-md bg-slate-50 px-3 py-2">
                <dt class="font-mono text-slate-600">surface-600</dt>
                <dd class="font-semibold text-slate-700">AA body</dd>
              </div>
              <div class="flex items-center justify-between rounded-md bg-slate-50 px-3 py-2">
                <dt class="font-mono font-semibold text-slate-900">surface-900</dt>
                <dd class="font-semibold text-slate-900">AAA heading</dd>
              </div>
            </dl>
          </div>

          <!-- Dark card -->
          <div class="rounded-xl border border-zinc-800 bg-zinc-950 p-5 text-zinc-50">
            <div class="flex items-center justify-between">
              <h3 class="font-display text-base font-medium">Dark (Zinc)</h3>
              <span class="rounded-full bg-zinc-800 px-2 py-0.5 text-[11px] font-medium text-zinc-300">.dark</span>
            </div>
            <dl class="mt-4 space-y-2 text-xs">
              <div class="flex items-center justify-between rounded-md bg-zinc-950 px-3 py-2 ring-1 ring-zinc-800">
                <dt class="font-mono">surface-0</dt>
                <dd class="text-zinc-400">Canvas</dd>
              </div>
              <div class="flex items-center justify-between rounded-md bg-zinc-900 px-3 py-2">
                <dt class="font-mono">surface-50</dt>
                <dd class="text-zinc-400">Subtle panel</dd>
              </div>
              <div class="flex items-center justify-between rounded-md bg-zinc-800 px-3 py-2">
                <dt class="font-mono">surface-200</dt>
                <dd class="text-zinc-300">Hairline border</dd>
              </div>
              <div class="flex items-center justify-between rounded-md bg-zinc-900 px-3 py-2">
                <dt class="font-mono text-zinc-400">surface-400</dt>
                <dd class="font-semibold text-zinc-300">AA body</dd>
              </div>
              <div class="flex items-center justify-between rounded-md bg-zinc-900 px-3 py-2">
                <dt class="font-mono font-semibold text-zinc-50">surface-50</dt>
                <dd class="font-semibold text-zinc-50">AAA heading</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <!-- Using color -->
      <section id="using-color" class="scroll-mt-24">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Using color</h2>
        <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div class="rounded-xl border border-success-300 bg-success-50/40 p-4 dark:border-success-800 dark:bg-success-950/30">
            <p class="text-xs font-semibold text-success-800 dark:text-success-300">Do</p>
            <p class="mt-1 text-sm text-surface-800 dark:text-surface-200">
              Use semantic utilities like <code class="font-mono text-xs">bg-brand-500 dark:bg-brand-600</code> so
              themes override cleanly.
            </p>
          </div>
          <div class="rounded-xl border border-danger-300 bg-danger-50/40 p-4 dark:border-danger-800 dark:bg-danger-950/30">
            <p class="text-xs font-semibold text-danger-800 dark:text-danger-300">Don't</p>
            <p class="mt-1 text-sm text-surface-800 dark:text-surface-200">
              Avoid hardcoded hexes like <code class="font-mono text-xs">bg-[#0d9488]</code> that bypass
              <code class="font-mono text-xs">--color-brand-*</code>.
            </p>
          </div>
        </div>
        <div
          class="mt-4 rounded-xl border border-surface-200 bg-surface-50 p-4 text-xs text-surface-600 dark:border-surface-800 dark:bg-surface-900 dark:text-surface-400"
        >
          <strong class="font-semibold text-surface-900 dark:text-surface-100">Exception:</strong>
          <code class="font-mono">ColorPicker</code> renders user-selected spectrum values directly via inline styles.
        </div>
      </section>
    </app-foundations-layout>
  `,
})
export class FoundationsColorComponent {
  protected readonly toc = TOC;
  protected readonly brandSwatches = BRAND_SWATCHES;
  protected readonly severities = SEVERITY_RAMPS;

  protected readonly format = signal<CopyFormat>('utility');
  protected readonly copiedStep = signal<string | null>(null);
  protected readonly copiedValue = signal<string>('');

  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  protected formatBtnClass(target: CopyFormat): string {
    const active = this.format() === target;
    return active
      ? 'rounded-md bg-surface-0 px-2.5 py-1 text-xs font-medium text-surface-900 shadow-xs dark:bg-surface-800 dark:text-surface-50'
      : 'rounded-md px-2.5 py-1 text-xs font-medium text-surface-600 hover:text-surface-900 dark:text-surface-400 dark:hover:text-surface-100';
  }

  protected copySwatch(swatch: BrandSwatch): void {
    const fmt = this.format();
    const value =
      fmt === 'utility' ? `bg-brand-${swatch.step}` : fmt === 'css' ? `--color-brand-${swatch.step}` : swatch.hex;

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(value).catch(() => {});
    }

    this.copiedStep.set(swatch.step);
    this.copiedValue.set(value);
    if (this.copyTimer) clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => {
      this.copiedStep.set(null);
    }, 1800);
  }
}
