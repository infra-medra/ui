import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ButtonDirective,
  CheckboxComponent,
  InputTextDirective,
  MessageComponent,
  TabComponent,
  TabsComponent,
  ToggleSwitchComponent,
} from '@medra.dev/ui';
import { FoundationsLayoutComponent, FoundationsTocItem } from './foundations-layout.component';
import {
  BRAND_PRESETS,
  BrandPreset,
  RAMP_STEPS,
  RadiusPreset,
  ThemeScope,
  formatThemeCss,
  generateBrandRamp,
  isValidHex,
  normalizeHex,
} from './brand-color-generator';

type PreviewMode = 'light' | 'dark' | 'both';

const TOC: readonly FoundationsTocItem[] = [
  { id: 'brand-override', label: 'Override brand color' },
  { id: 'playground', label: 'Theme playground' },
  { id: 'dark-mode', label: 'Dark mode in 3 steps' },
  { id: 'scoped-themes', label: 'Scoped themes' },
];

@Component({
  selector: 'app-foundations-theming',
  imports: [
    FormsModule,
    FoundationsLayoutComponent,
    ButtonDirective,
    CheckboxComponent,
    InputTextDirective,
    MessageComponent,
    TabComponent,
    TabsComponent,
    ToggleSwitchComponent,
  ],
  template: `
    <app-foundations-layout
      slug="theming"
      group="Theming"
      title="Theming & dark mode"
      lead="Replace the default teal brand ramp or radius in one CSS file, and switch between light and dark schemes with a single .dark class."
      [chips]="['CSS-first', 'Zero runtime', 'Scoped themes', '.dark class']"
      [toc]="toc"
    >
      <!-- Override brand color intro -->
      <section id="brand-override" class="scroll-mt-24 space-y-3">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">
          Changing the default brand color
        </h2>
        <p class="text-sm leading-relaxed text-surface-600 dark:text-surface-400">
          Every &#64;medra.dev/ui component reads <code class="font-mono text-xs">--color-brand-50</code> through
          <code class="font-mono text-xs">--color-brand-950</code>. By default those point to Tailwind's
          <code class="font-mono text-xs">teal</code> scale. Override them in your
          <code class="font-mono text-xs">styles.css</code> to re-theme the entire library at build time.
        </p>
      </section>

      <!-- Interactive Playground -->
      <section id="playground" class="scroll-mt-24 space-y-5">
        <div>
          <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Theme playground</h2>
          <p class="mt-1 text-sm text-surface-600 dark:text-surface-400">
            Pick a Tailwind preset or any custom hex color to preview live &#64;medra.dev/ui components and generate
            the exact CSS variables.
          </p>
        </div>

        <!-- Controls -->
        <div
          class="space-y-5 rounded-2xl border border-surface-200 bg-surface-0 p-5 dark:border-surface-800 dark:bg-surface-900"
        >
          <!-- Brand presets + custom picker -->
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p class="text-xs font-semibold text-surface-700 dark:text-surface-300">Brand palette</p>
              <div class="mt-2 flex flex-wrap items-center gap-2">
                @for (preset of presets; track preset.id) {
                  <button
                    type="button"
                    (click)="selectPreset(preset)"
                    [attr.aria-label]="preset.label"
                    [attr.aria-pressed]="selectedPresetId() === preset.id"
                    class="flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors"
                    [class]="
                      selectedPresetId() === preset.id
                        ? 'border-surface-900 bg-surface-900 text-white dark:border-surface-100 dark:bg-surface-100 dark:text-surface-900'
                        : 'border-surface-200 bg-surface-50 text-surface-700 hover:border-surface-400 dark:border-surface-700 dark:bg-surface-800 dark:text-surface-300'
                    "
                  >
                    <span
                      class="h-3 w-3 rounded-full border border-black/10"
                      [style.background-color]="preset.ramp['500']"
                    ></span>
                    <span>{{ preset.label }}</span>
                  </button>
                }
              </div>
            </div>

            <div>
              <label for="custom-brand-hex" class="block text-xs font-semibold text-surface-700 dark:text-surface-300">
                Custom color
              </label>
              <div class="mt-2 flex items-center gap-2">
                <input
                  type="color"
                  aria-label="Custom brand color picker"
                  [value]="activeHex()"
                  (input)="onCustomHexInput($any($event.target).value)"
                  class="h-8 w-10 cursor-pointer rounded-md border border-surface-300 bg-transparent p-0.5 dark:border-surface-700"
                />
                <input
                  id="custom-brand-hex"
                  type="text"
                  aria-label="Custom brand hex color"
                  [value]="customHexText()"
                  (input)="onCustomHexInput($any($event.target).value)"
                  placeholder="#14b8a6"
                  class="w-28 rounded-md border border-surface-300 bg-transparent px-2.5 py-1 font-mono text-xs text-surface-900 dark:border-surface-700 dark:text-surface-50"
                />
              </div>
            </div>
          </div>

          <!-- 11-step active ramp strip -->
          <div class="grid grid-cols-11 gap-1">
            @for (step of steps; track step) {
              <div class="flex flex-col items-center gap-1">
                <div
                  class="h-6 w-full rounded-sm border border-black/5 dark:border-white/10"
                  [style.background-color]="activeRamp()[step]"
                ></div>
                <span class="font-mono text-[10px] text-surface-500 dark:text-surface-400">{{ step }}</span>
              </div>
            }
          </div>

          <!-- Radius, Preview mode, Scope -->
          <div class="flex flex-wrap items-center gap-6 border-t border-surface-200 pt-4 dark:border-surface-800">
            <div>
              <p class="text-xs font-semibold text-surface-700 dark:text-surface-300">Radius</p>
              <div class="mt-1.5 inline-flex rounded-lg border border-surface-200 bg-surface-50 p-0.5 dark:border-surface-800 dark:bg-surface-950">
                @for (r of ['none', 'default', 'round']; track r) {
                  <button
                    type="button"
                    (click)="radius.set($any(r))"
                    [class]="segmentClass(radius() === r)"
                  >
                    {{ r === 'none' ? 'None' : r === 'default' ? 'Default' : 'Round' }}
                  </button>
                }
              </div>
            </div>

            <div>
              <p class="text-xs font-semibold text-surface-700 dark:text-surface-300">Preview</p>
              <div class="mt-1.5 inline-flex rounded-lg border border-surface-200 bg-surface-50 p-0.5 dark:border-surface-800 dark:bg-surface-950">
                @for (m of ['light', 'dark', 'both']; track m) {
                  <button
                    type="button"
                    (click)="previewMode.set($any(m))"
                    [class]="segmentClass(previewMode() === m)"
                  >
                    {{ m === 'light' ? 'Light' : m === 'dark' ? 'Dark' : 'Both' }}
                  </button>
                }
              </div>
            </div>

            <div>
              <p class="text-xs font-semibold text-surface-700 dark:text-surface-300">Scope</p>
              <div class="mt-1.5 inline-flex rounded-lg border border-surface-200 bg-surface-50 p-0.5 dark:border-surface-800 dark:bg-surface-950">
                @for (s of [':root', '.my-theme']; track s) {
                  <button
                    type="button"
                    (click)="scope.set($any(s))"
                    [class]="segmentClass(scope() === s)"
                  >
                    {{ s }}
                  </button>
                }
              </div>
            </div>
          </div>
        </div>

        <!-- Live Component Previews -->
        <div
          class="grid gap-4"
          [class]="previewMode() === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'"
        >
          @if (previewMode() === 'light' || previewMode() === 'both') {
            <div
              data-testid="theming-preview-light"
              [style]="previewStyleVars()"
              class="rounded-2xl border border-slate-200 bg-white p-5 text-slate-900"
            >
              <p class="mb-4 text-xs font-semibold tracking-wider text-slate-500 uppercase">Light preview</p>
              <div class="space-y-4">
                <med-tabs>
                  <med-tab header="Account">
                    <div class="space-y-3 pt-2">
                      <input medInputText type="text" placeholder="Project name" class="w-full" />
                      <div class="flex flex-wrap items-center gap-4">
                        <label class="flex items-center gap-2 text-xs">
                          <med-toggle-switch [(ngModel)]="previewToggle" />
                          <span>Notifications</span>
                        </label>
                        <label class="flex items-center gap-2 text-xs">
                          <med-checkbox [(ngModel)]="previewCheck" />
                          <span>Accept terms</span>
                        </label>
                      </div>
                      <med-message severity="info">Theme tokens applied live via CSS variables.</med-message>
                      <div class="flex flex-wrap gap-2">
                        <button medButton type="button" size="sm">Save changes</button>
                        <button medButton type="button" size="sm" variant="outlined">Cancel</button>
                      </div>
                    </div>
                  </med-tab>
                  <med-tab header="Billing">
                    <p class="pt-2 text-xs text-slate-600">Manage invoices and plan limits.</p>
                  </med-tab>
                </med-tabs>
              </div>
            </div>
          }

          @if (previewMode() === 'dark' || previewMode() === 'both') {
            <div
              data-testid="theming-preview-dark"
              [style]="previewStyleVars()"
              class="dark rounded-2xl border border-zinc-800 bg-zinc-950 p-5 text-zinc-50"
            >
              <p class="mb-4 text-xs font-semibold tracking-wider text-zinc-400 uppercase">Dark preview</p>
              <div class="space-y-4">
                <med-tabs>
                  <med-tab header="Account">
                    <div class="space-y-3 pt-2">
                      <input medInputText type="text" placeholder="Project name" class="w-full" />
                      <div class="flex flex-wrap items-center gap-4">
                        <label class="flex items-center gap-2 text-xs">
                          <med-toggle-switch [(ngModel)]="previewToggle" />
                          <span>Notifications</span>
                        </label>
                        <label class="flex items-center gap-2 text-xs">
                          <med-checkbox [(ngModel)]="previewCheck" />
                          <span>Accept terms</span>
                        </label>
                      </div>
                      <med-message severity="info">Theme tokens applied live via CSS variables.</med-message>
                      <div class="flex flex-wrap gap-2">
                        <button medButton type="button" size="sm">Save changes</button>
                        <button medButton type="button" size="sm" variant="outlined">Cancel</button>
                      </div>
                    </div>
                  </med-tab>
                  <med-tab header="Billing">
                    <p class="pt-2 text-xs text-zinc-400">Manage invoices and plan limits.</p>
                  </med-tab>
                </med-tabs>
              </div>
            </div>
          }
        </div>

        <!-- Generated CSS Output -->
        <div class="relative rounded-xl border border-surface-200 bg-surface-50 dark:border-surface-800 dark:bg-surface-900">
          <div class="flex items-center justify-between border-b border-surface-200 px-4 py-2.5 dark:border-surface-800">
            <span class="font-mono text-xs font-medium text-surface-600 dark:text-surface-400">styles.css</span>
            <button
              medButton
              type="button"
              size="sm"
              variant="outlined"
              (click)="copyCss()"
            >
              {{ copiedCss() ? 'Copied CSS' : 'Copy CSS' }}
            </button>
          </div>
          <pre
            data-testid="theming-css-output"
            class="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-surface-800 dark:text-surface-200"
          ><code>{{ generatedCss() }}</code></pre>
        </div>
      </section>

      <!-- Dark mode in three steps -->
      <section id="dark-mode" class="scroll-mt-24">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">
          Dark mode in three steps
        </h2>
        <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
            <p class="text-xs font-semibold text-brand-700 dark:text-brand-300">1. Toggle one class</p>
            <p class="mt-1.5 text-xs leading-relaxed text-surface-600 dark:text-surface-400">
              Add or remove <code class="font-mono">.dark</code> on <code class="font-mono">&lt;html&gt;</code>. All
              surface tokens invert automatically.
            </p>
          </div>
          <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
            <p class="text-xs font-semibold text-brand-700 dark:text-brand-300">2. Pair your own utilities</p>
            <p class="mt-1.5 text-xs leading-relaxed text-surface-600 dark:text-surface-400">
              Use Tailwind's <code class="font-mono">dark:</code> variant on your app chrome alongside
              <code class="font-mono">surface-*</code> tokens.
            </p>
          </div>
          <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
            <p class="text-xs font-semibold text-brand-700 dark:text-brand-300">3. Remember the choice</p>
            <p class="mt-1.5 text-xs leading-relaxed text-surface-600 dark:text-surface-400">
              Persist the preference in <code class="font-mono">localStorage</code> and apply it before hydration to
              avoid flash-of-light.
            </p>
          </div>
        </div>
      </section>

      <!-- Scoped themes -->
      <section id="scoped-themes" class="scroll-mt-24 space-y-3">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Scoped themes</h2>
        <p class="text-sm leading-relaxed text-surface-600 dark:text-surface-400">
          Wrap any subtree in a class like <code class="font-mono text-xs">.promo</code> that redefines
          <code class="font-mono text-xs">--color-brand-*</code> to style a single banner or section independently.
        </p>
        <div
          class="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-surface-200 bg-surface-0 p-5 dark:border-surface-800 dark:bg-surface-900"
          style="--color-brand-500: #e11d48; --color-brand-600: #be123c; --color-brand-700: #9f1239; --color-brand-100: #ffe4e6; --color-brand-50: #fff1f2;"
        >
          <div>
            <p class="font-display text-base font-medium text-surface-900 dark:text-surface-50">
              Scoped <code class="font-mono text-xs">.promo</code> container
            </p>
            <p class="mt-0.5 text-xs text-surface-600 dark:text-surface-400">
              Rose brand tokens scoped to this card only.
            </p>
          </div>
          <div class="flex items-center gap-2">
            <button medButton type="button" size="sm">Upgrade now</button>
            <button medButton type="button" size="sm" variant="outlined">Learn more</button>
          </div>
        </div>
      </section>
    </app-foundations-layout>
  `,
})
export class FoundationsThemingComponent {
  protected readonly toc = TOC;
  protected readonly presets = BRAND_PRESETS;
  protected readonly steps = RAMP_STEPS;

  protected readonly selectedPresetId = signal<string | null>('teal');
  protected readonly customHexText = signal('#14b8a6');
  protected readonly radius = signal<RadiusPreset>('default');
  protected readonly previewMode = signal<PreviewMode>('both');
  protected readonly scope = signal<ThemeScope>(':root');
  protected readonly copiedCss = signal(false);

  protected previewToggle = true;
  protected previewCheck = true;

  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  protected readonly activeHex = computed(() => {
    const id = this.selectedPresetId();
    if (id) {
      const preset = BRAND_PRESETS.find((p) => p.id === id);
      if (preset) return preset.ramp['500'];
    }
    return isValidHex(this.customHexText()) ? normalizeHex(this.customHexText()) : '#14b8a6';
  });

  protected readonly activeRamp = computed(() => {
    const id = this.selectedPresetId();
    if (id) {
      const preset = BRAND_PRESETS.find((p) => p.id === id);
      if (preset) return preset.ramp;
    }
    return generateBrandRamp(this.activeHex());
  });

  protected readonly generatedCss = computed(() =>
    formatThemeCss({
      presetId: this.selectedPresetId(),
      customHex: this.activeHex(),
      radius: this.radius(),
      scope: this.scope(),
    }),
  );

  protected readonly previewStyleVars = computed(() => {
    const ramp = this.activeRamp();
    const vars: Record<string, string> = {};
    for (const step of RAMP_STEPS) {
      vars[`--color-brand-${step}`] = ramp[step];
    }
    if (this.radius() === 'none') {
      vars['--radius-sm'] = '0px';
      vars['--radius-md'] = '0px';
      vars['--radius-lg'] = '0px';
    } else if (this.radius() === 'round') {
      vars['--radius-sm'] = '8px';
      vars['--radius-md'] = '12px';
      vars['--radius-lg'] = '16px';
    }
    return vars;
  });

  protected selectPreset(preset: BrandPreset): void {
    this.selectedPresetId.set(preset.id);
    this.customHexText.set(preset.ramp['500']);
  }

  protected onCustomHexInput(raw: string): void {
    this.customHexText.set(raw);
    if (isValidHex(raw)) {
      this.selectedPresetId.set(null);
    }
  }

  protected segmentClass(active: boolean): string {
    return active
      ? 'rounded-md bg-surface-0 px-2.5 py-1 text-xs font-medium text-surface-900 shadow-xs dark:bg-surface-800 dark:text-surface-50'
      : 'rounded-md px-2.5 py-1 text-xs font-medium text-surface-600 hover:text-surface-900 dark:text-surface-400 dark:hover:text-surface-100';
  }

  protected copyCss(): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(this.generatedCss()).catch(() => {});
    }
    this.copiedCss.set(true);
    if (this.copyTimer) clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => {
      this.copiedCss.set(false);
    }, 1800);
  }
}
