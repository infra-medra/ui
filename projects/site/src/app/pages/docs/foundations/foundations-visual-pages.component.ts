import { Component, computed, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ButtonDirective,
  CheckboxComponent,
  IconComponent,
  InlineMessageComponent,
  InputTextDirective,
  PopoverComponent,
} from '@medra.dev/ui';
import { CodeBlockComponent } from '../../../shared/code-block';
import { ProseComponent } from '../../../shared/prose';
import { FoundationsLayoutComponent, FoundationsTocItem } from './foundations-layout.component';

interface PageMeta {
  readonly group: string;
  readonly title: string;
  readonly lead: string;
  readonly chips: readonly string[];
  readonly toc?: readonly FoundationsTocItem[];
}

const PAGE_META: Record<string, PageMeta> = {
  'brand-identity': {
    group: 'Brand',
    title: 'Brand identity',
    lead: 'Neutral, disciplined, and technical — letting your product content take center stage.',
    chips: ['Teal accent', 'Space Grotesk', 'IBM Plex Sans'],
    toc: [
      { id: 'brand-mark', label: 'Logo lockups' },
      { id: 'brand-palette', label: 'Brand & semantic colors' },
      { id: 'brand-type', label: 'Typography pairing' },
    ],
  },
  color: {
    group: 'Design language',
    title: 'Color',
    lead: 'Semantic 11-step brand and severity ramps paired with adaptive light and dark surface scales.',
    chips: ['11-step ramps', '6 semantic roles', 'WCAG AA/AAA'],
  },
  typography: {
    group: 'Design language',
    title: 'Typography',
    lead: 'Clear typographic hierarchy using Space Grotesk for display headings, IBM Plex Sans for body copy, and monospace for tokens.',
    chips: ['Display & body', '9 scale steps', 'Tabular numbers'],
    toc: [
      { id: 'type-families', label: 'Font families' },
      { id: 'type-scale', label: 'Type scale' },
    ],
  },
  spacing: {
    group: 'Design language',
    title: 'Spacing',
    lead: 'A 4px base grid for consistent internal component padding, stack gaps, and page rhythm.',
    chips: ['4px base grid', '8 core steps'],
    toc: [{ id: 'spacing-scale', label: 'Spacing scale' }],
  },
  motion: {
    group: 'Design language',
    title: 'Motion',
    lead: 'Crisp, purposeful transitions that clarify state changes without slowing down workflows.',
    chips: ['150ms–250ms', 'Reduced motion'],
    toc: [{ id: 'motion-durations', label: 'Durations & easing' }],
  },
  iconography: {
    group: 'Design language',
    title: 'Iconography',
    lead: 'Powered by Font Awesome 7.3.1 CSS classes with --icon-size: 1rem and custom SVG glyphs via provideIcons().',
    chips: ['Font Awesome 7.3.1', '--icon-size: 1rem', 'provideIcons()'],
    toc: [
      { id: 'icon-fa', label: 'Font Awesome 7.3.1' },
      { id: 'icon-custom', label: 'Custom glyphs' },
    ],
  },
  'design-tokens': {
    group: 'Theming',
    title: 'Design tokens',
    lead: 'Single CSS-first @theme definition covering brand, severity, surface, radius, and focus tokens.',
    chips: ['CSS variables', 'Tailwind v4 @theme', 'Zero runtime'],
    toc: [
      { id: 'tokens-architecture', label: 'Architecture' },
      { id: 'tokens-color', label: 'Color tokens' },
      { id: 'tokens-other', label: 'Shape & spacing' },
      { id: 'tokens-usage', label: 'Usage rules' },
    ],
  },
  theming: {
    group: 'Theming',
    title: 'Theming & dark mode',
    lead: 'Override --color-brand-* and --radius-* in one CSS file, and switch color schemes with the .dark class.',
    chips: ['CSS-first', 'Scoped themes', '.dark class'],
  },
  forms: {
    group: 'Principles',
    title: 'Forms',
    lead: 'Consistent ControlValueAccessor integration, five visual field states, and accessible validation.',
    chips: ['ControlValueAccessor', 'Reactive & template forms'],
    toc: [
      { id: 'forms-binding', label: 'Form binding' },
      { id: 'forms-states', label: 'Field states' },
      { id: 'forms-a11y', label: 'Accessibility' },
    ],
  },
  overlays: {
    group: 'Principles',
    title: 'Overlays',
    lead: 'Built on Angular CDK Overlay with Escape dismissal, backdrop click handling, and focus restoration.',
    chips: ['Angular CDK', 'FocusTrap', 'Portal rendering'],
    toc: [
      { id: 'overlays-types', label: 'Overlay types' },
      { id: 'overlays-service', label: 'OverlayService & rules' },
    ],
  },
  i18n: {
    group: 'Principles',
    title: 'Internationalization',
    lead: 'Every internal UI label is exposed as an input with an English default — zero translation service lock-in.',
    chips: ['Input-driven', 'No i18n service'],
    toc: [
      { id: 'i18n-locale', label: 'Locale formatting' },
      { id: 'i18n-labels', label: 'Text-through-inputs' },
    ],
  },
};

const TYPE_SCALE = [
  { name: 'text-4xl', size: '2.25rem / 36px', sample: 'Display Heading', cls: 'font-display text-4xl font-medium tracking-tight' },
  { name: 'text-2xl', size: '1.5rem / 24px', sample: 'Section Heading', cls: 'font-display text-2xl font-medium' },
  { name: 'text-lg', size: '1.125rem / 18px', sample: 'Card Title', cls: 'font-display text-lg font-medium' },
  { name: 'text-base', size: '1rem / 16px', sample: 'Body copy for documentation and descriptions.', cls: 'text-base' },
  { name: 'text-sm', size: '0.875rem / 14px', sample: 'Component labels, table cells, and sidebar links.', cls: 'text-sm' },
  { name: 'text-xs', size: '0.75rem / 12px', sample: 'Metadata chips, hints, and token names.', cls: 'text-xs' },
];

const SPACING_STEPS = [
  { token: '1', px: '4px', width: '0.25rem', usage: 'Icon-to-label tight gap' },
  { token: '2', px: '8px', width: '0.5rem', usage: 'Button icon gap, badge padding' },
  { token: '3', px: '12px', width: '0.75rem', usage: 'Input horizontal padding, compact stacks' },
  { token: '4', px: '16px', width: '1rem', usage: 'Card padding, form field spacing' },
  { token: '6', px: '24px', width: '1.5rem', usage: 'Panel padding, section gaps' },
  { token: '8', px: '32px', width: '2rem', usage: 'Major block separation' },
  { token: '12', px: '48px', width: '3rem', usage: 'Page section spacing' },
];

const MOTION_TIERS = [
  { name: 'Micro', duration: '150ms', easing: 'cubic-bezier(0.2, 0, 0, 1)', usage: 'Hover states, focus rings, switches, checkboxes' },
  { name: 'Standard', duration: '200ms', easing: 'cubic-bezier(0.2, 0, 0, 1)', usage: 'Popovers, tooltips, dropdowns, accordion panels' },
  { name: 'Emphasis', duration: '250ms', easing: 'cubic-bezier(0.2, 0, 0, 1)', usage: 'Dialogs, drawers, modal enter/leave transitions' },
];

const BRAND_COLORS = [
  { name: 'Teal', role: 'Primary brand', hex: '#14b8a6', swatch: 'bg-brand-500' },
  { name: 'Sky', role: 'Info', hex: '#0ea5e9', swatch: 'bg-sky-500' },
  { name: 'Green', role: 'Success', hex: '#22c55e', swatch: 'bg-green-500' },
  { name: 'Amber', role: 'Warning', hex: '#f59e0b', swatch: 'bg-amber-500' },
  { name: 'Purple', role: 'Help', hex: '#a855f7', swatch: 'bg-purple-500' },
  { name: 'Red', role: 'Danger', hex: '#ef4444', swatch: 'bg-red-500' },
];

const TOKEN_ROWS = [
  { group: 'brand', variable: '--color-brand-50 .. --color-brand-950', source: 'Tailwind teal', usage: 'Primary actions, active states, focus accents' },
  { group: 'info', variable: '--color-info-50 .. --color-info-950', source: 'Tailwind sky', usage: 'Informational banners, badges, and inline messages' },
  { group: 'success', variable: '--color-success-50 .. --color-success-950', source: 'Tailwind green', usage: 'Confirmation states and positive feedback' },
  { group: 'warn', variable: '--color-warn-50 .. --color-warn-950', source: 'Tailwind amber', usage: 'Cautionary notices and non-blocking warnings' },
  { group: 'help', variable: '--color-help-50 .. --color-help-950', source: 'Tailwind purple', usage: 'Contextual hints and secondary highlights' },
  { group: 'danger', variable: '--color-danger-50 .. --color-danger-950', source: 'Tailwind red', usage: 'Validation errors and destructive actions' },
  { group: 'surface', variable: '--color-surface-0 .. --color-surface-950', source: 'slate (light) / zinc (.dark)', usage: 'Page canvas, cards, borders, and body text' },
];

const FORMS_NGMODEL_CODE = `<input medInputText [(ngModel)]="email" required />
<med-checkbox [(ngModel)]="accepted" />`;

const FORMS_REACTIVE_CODE = `readonly form = new FormGroup({
  email: new FormControl('', [Validators.required, Validators.email]),
  accepted: new FormControl(false, Validators.requiredTrue),
});`;

const I18N_CODE = `<med-select
  [options]="countries"
  placeholder="Selecione um país"
  emptyMessage="Nenhum resultado encontrado"
  ariaLabel="País"
/>`;

const I18N_LOCALES = [
  { locale: 'en-US', number: new Intl.NumberFormat('en-US').format(12345.67), currency: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(1299.5), date: new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(new Date(Date.UTC(2026, 11, 4))) },
  { locale: 'pt-BR', number: new Intl.NumberFormat('pt-BR').format(12345.67), currency: new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(1299.5), date: new Intl.DateTimeFormat('pt-BR', { dateStyle: 'medium' }).format(new Date(Date.UTC(2026, 11, 4))) },
  { locale: 'de-DE', number: new Intl.NumberFormat('de-DE').format(12345.67), currency: new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(1299.5), date: new Intl.DateTimeFormat('de-DE', { dateStyle: 'medium' }).format(new Date(Date.UTC(2026, 11, 4))) },
];

@Component({
  selector: 'app-foundations-visual-pages',
  imports: [
    FoundationsLayoutComponent,
    ProseComponent,
    CodeBlockComponent,
    FormsModule,
    IconComponent,
    ButtonDirective,
    InputTextDirective,
    CheckboxComponent,
    InlineMessageComponent,
    PopoverComponent,
  ],
  template: `
    <app-foundations-layout
      [slug]="slug()"
      [group]="meta().group"
      [title]="meta().title"
      [lead]="meta().lead"
      [chips]="meta().chips"
      [toc]="meta().toc ?? []"
    >
      @switch (slug()) {
        @case ('typography') {
          <section id="type-families" class="scroll-mt-24 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
              <p class="text-xs font-semibold text-brand-700 dark:text-brand-300">Display</p>
              <p class="mt-1 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Space Grotesk</p>
              <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">Headings and logotype (--font-display).</p>
            </div>
            <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
              <p class="text-xs font-semibold text-brand-700 dark:text-brand-300">Body</p>
              <p class="mt-1 text-lg font-medium text-surface-900 dark:text-surface-50">IBM Plex Sans</p>
              <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">UI labels and prose (--font-body).</p>
            </div>
            <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
              <p class="text-xs font-semibold text-brand-700 dark:text-brand-300">Monospace</p>
              <p class="mt-1 font-mono text-lg font-medium text-surface-900 dark:text-surface-50">ui-monospace</p>
              <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">Token names, CSS variables, code snippets.</p>
            </div>
          </section>

          <section id="type-scale" class="scroll-mt-24 space-y-3">
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Type scale</h2>
            @for (step of typeScale; track step.name) {
              <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
                <div class="mb-1 flex items-center justify-between text-xs text-surface-500 dark:text-surface-400">
                  <code class="font-mono font-semibold text-brand-700 dark:text-brand-300">{{ step.name }}</code>
                  <span>{{ step.size }}</span>
                </div>
                <p [class]="step.cls + ' text-surface-900 dark:text-surface-50'">{{ step.sample }}</p>
              </div>
            }
          </section>
        }

        @case ('spacing') {
          <section id="spacing-scale" class="scroll-mt-24 space-y-3">
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Spacing scale</h2>
            <div class="divide-y divide-surface-200 rounded-xl border border-surface-200 bg-surface-0 dark:divide-surface-800 dark:border-surface-800 dark:bg-surface-900">
              @for (s of spacingSteps; track s.token) {
                <div class="flex flex-wrap items-center gap-4 px-4 py-3">
                  <code class="w-12 font-mono text-xs font-semibold text-brand-700 dark:text-brand-300">
                    -{{ s.token }}
                  </code>
                  <span class="w-14 text-xs text-surface-500 dark:text-surface-400">{{ s.px }}</span>
                  <div class="h-3 rounded-xs bg-brand-500" [style.width]="s.width"></div>
                  <span class="text-xs text-surface-600 dark:text-surface-400">{{ s.usage }}</span>
                </div>
              }
            </div>
          </section>
        }

        @case ('motion') {
          <section id="motion-durations" class="scroll-mt-24 grid grid-cols-1 gap-4 sm:grid-cols-3">
            @for (m of motionTiers; track m.name) {
              <div class="rounded-xl border border-surface-200 bg-surface-0 p-5 dark:border-surface-800 dark:bg-surface-900">
                <p class="font-display text-base font-medium text-surface-900 dark:text-surface-50">{{ m.name }}</p>
                <p class="mt-1 font-mono text-xs font-semibold text-brand-700 dark:text-brand-300">{{ m.duration }}</p>
                <p class="mt-1 font-mono text-[11px] text-surface-500 dark:text-surface-400">{{ m.easing }}</p>
                <p class="mt-3 text-xs text-surface-600 dark:text-surface-400">{{ m.usage }}</p>
              </div>
            }
          </section>
        }

        @case ('iconography') {
          <section id="icon-fa" class="scroll-mt-24 space-y-4">
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Font Awesome 7.3.1</h2>
            <p class="text-sm leading-relaxed text-surface-600 dark:text-surface-400">
              <code class="font-mono text-xs">&lt;med-icon&gt;</code> renders Font Awesome 7.3.1 CSS classes by default
              and sizes icons via <code class="font-mono text-xs">--icon-size: 1rem</code> (overridable per instance).
            </p>
            <div class="flex flex-wrap items-center gap-4 rounded-xl border border-surface-200 bg-surface-0 p-5 dark:border-surface-800 dark:bg-surface-900">
              <med-icon name="fa-solid fa-check" />
              <med-icon name="fa-solid fa-magnifying-glass" />
              <med-icon name="fa-regular fa-copy" />
              <med-icon name="fa-solid fa-sliders" />
              <med-icon name="fa-solid fa-palette" />
            </div>
          </section>
          <section id="icon-custom" class="scroll-mt-24 space-y-2">
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Custom glyphs</h2>
            <p class="text-sm leading-relaxed text-surface-600 dark:text-surface-400">
              Register inline SVG icons globally or per-route with
              <code class="font-mono text-xs">provideIcons(&#123; myGlyph &#125;)</code> and reference them by name in
              <code class="font-mono text-xs">&lt;med-icon name="myGlyph" /&gt;</code>.
            </p>
          </section>
        }

        @case ('brand-identity') {
          <section id="brand-mark" class="scroll-mt-24 space-y-4">
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Logo lockups</h2>
            <p class="text-sm leading-relaxed text-surface-600 dark:text-surface-400">
              Use the primary lockup on light canvases and the inverted lockup on dark canvases. Maintain at least
              <code class="font-mono text-xs">2x</code> mark height clear space and a minimum rendered height of
              <code class="font-mono text-xs">24px</code>.
            </p>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div class="flex flex-col justify-between rounded-xl border border-surface-200 bg-white p-6">
                <div class="flex h-24 items-center justify-center rounded-lg border border-dashed border-surface-200 bg-surface-50 p-4">
                  <img src="/brand/lockup.svg" alt="MedraUi light lockup" class="h-9 w-auto" />
                </div>
                <div class="mt-4 flex items-center justify-between text-xs text-surface-600">
                  <span class="font-medium text-surface-900">Light surface</span>
                  <code class="font-mono">/brand/lockup.svg</code>
                </div>
              </div>
              <div class="flex flex-col justify-between rounded-xl border border-surface-800 bg-surface-950 p-6">
                <div class="flex h-24 items-center justify-center rounded-lg border border-dashed border-surface-800 bg-surface-900 p-4">
                  <img src="/brand/lockup-inverted.svg" alt="MedraUi dark lockup" class="h-9 w-auto" />
                </div>
                <div class="mt-4 flex items-center justify-between text-xs text-surface-400">
                  <span class="font-medium text-surface-50">Dark surface</span>
                  <code class="font-mono">/brand/lockup-inverted.svg</code>
                </div>
              </div>
            </div>
          </section>

          <section id="brand-palette" class="scroll-mt-24 space-y-4">
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Brand &amp; semantic colors</h2>
            <div class="grid grid-cols-2 gap-4 sm:grid-cols-3">
              @for (c of brandColors; track c.name) {
                <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
                  <div [class]="'h-12 w-full rounded-lg ' + c.swatch"></div>
                  <div class="mt-3 flex items-center justify-between">
                    <span class="font-display text-sm font-medium text-surface-900 dark:text-surface-50">{{ c.name }}</span>
                    <code class="font-mono text-xs text-surface-600 dark:text-surface-400">{{ c.hex }}</code>
                  </div>
                  <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">{{ c.role }}</p>
                </div>
              }
            </div>
          </section>

          <section id="brand-type" class="scroll-mt-24 space-y-4">
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Typography pairing</h2>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div class="rounded-xl border border-surface-200 bg-surface-0 p-5 dark:border-surface-800 dark:bg-surface-900">
                <p class="text-xs font-semibold text-brand-700 dark:text-brand-300">Display — Space Grotesk</p>
                <p class="mt-2 font-display text-2xl font-medium tracking-tight text-surface-900 dark:text-surface-50">
                  Engineered for clarity.
                </p>
                <p class="mt-2 text-xs text-surface-600 dark:text-surface-400">
                  Used for page headings, section titles, and hero messaging.
                </p>
              </div>
              <div class="rounded-xl border border-surface-200 bg-surface-0 p-5 dark:border-surface-800 dark:bg-surface-900">
                <p class="text-xs font-semibold text-brand-700 dark:text-brand-300">Body — IBM Plex Sans</p>
                <p class="mt-2 text-base leading-relaxed text-surface-900 dark:text-surface-50">
                  Legible at small sizes across dense tables, form labels, and technical guides.
                </p>
                <p class="mt-2 text-xs text-surface-600 dark:text-surface-400">
                  Paired with tabular numerals for metrics and version badges.
                </p>
              </div>
            </div>
          </section>
        }

        @case ('design-tokens') {
          <section id="tokens-architecture" class="scroll-mt-24 space-y-4">
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Architecture</h2>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
                <p class="text-xs font-semibold text-brand-700 dark:text-brand-300">1. Theme file</p>
                <p class="mt-1 font-mono text-xs font-medium text-surface-900 dark:text-surface-50">tailwind-theme-medraui.css</p>
                <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">Single source of truth for palette, surface, and radius tokens.</p>
              </div>
              <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
                <p class="text-xs font-semibold text-brand-700 dark:text-brand-300">2. Tailwind v4 &#64;theme</p>
                <p class="mt-1 font-mono text-xs font-medium text-surface-900 dark:text-surface-50">CSS custom properties</p>
                <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">Emits both CSS variables and utility classes like bg-brand-500.</p>
              </div>
              <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
                <p class="text-xs font-semibold text-brand-700 dark:text-brand-300">3. Zero runtime</p>
                <p class="mt-1 font-mono text-xs font-medium text-surface-900 dark:text-surface-50">.dark class switching</p>
                <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">Instant theme overrides with no JavaScript style injection.</p>
              </div>
            </div>
          </section>

          <section id="tokens-color" class="scroll-mt-24 space-y-4">
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Color tokens</h2>
            <div class="overflow-x-auto rounded-xl border border-surface-200 bg-surface-0 dark:border-surface-800 dark:bg-surface-900">
              <table class="w-full border-collapse text-left text-xs">
                <thead class="border-b border-surface-200 bg-surface-50 text-surface-700 dark:border-surface-800 dark:bg-surface-950 dark:text-surface-300">
                  <tr>
                    <th class="px-4 py-3 font-semibold">Group</th>
                    <th class="px-4 py-3 font-semibold">CSS Variables</th>
                    <th class="px-4 py-3 font-semibold">Scale</th>
                    <th class="px-4 py-3 font-semibold">Role</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-surface-200 dark:divide-surface-800">
                  @for (row of tokenRows; track row.group) {
                    <tr>
                      <td class="px-4 py-3 font-mono font-semibold text-brand-700 dark:text-brand-300">{{ row.group }}</td>
                      <td class="px-4 py-3 font-mono text-surface-900 dark:text-surface-100">{{ row.variable }}</td>
                      <td class="px-4 py-3 text-surface-600 dark:text-surface-400">{{ row.source }}</td>
                      <td class="px-4 py-3 text-surface-600 dark:text-surface-400">{{ row.usage }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </section>

          <section id="tokens-other" class="scroll-mt-24 space-y-4">
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Shape, motion &amp; sizing</h2>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
                <p class="font-display text-sm font-medium text-surface-900 dark:text-surface-50">Radius &amp; elevation</p>
                <p class="mt-1 font-mono text-xs text-brand-700 dark:text-brand-300">--radius-xs .. --radius-xl</p>
                <p class="mt-2 text-xs text-surface-600 dark:text-surface-400">Consistent corner geometry paired with subtle border-first shadows.</p>
              </div>
              <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
                <p class="font-display text-sm font-medium text-surface-900 dark:text-surface-50">Motion &amp; fields</p>
                <p class="mt-1 font-mono text-xs text-brand-700 dark:text-brand-300">150ms–250ms / 4px grid</p>
                <p class="mt-2 text-xs text-surface-600 dark:text-surface-400">Standardized form field heights and transition durations.</p>
              </div>
              <div class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
                <p class="font-display text-sm font-medium text-surface-900 dark:text-surface-50">Icon sizing</p>
                <p class="mt-1 font-mono text-xs text-brand-700 dark:text-brand-300">--icon-size: 1rem</p>
                <p class="mt-2 text-xs text-surface-600 dark:text-surface-400">Default icon bounding box shared across buttons, inputs, and menus.</p>
              </div>
            </div>
          </section>

          <section id="tokens-usage" class="scroll-mt-24 space-y-4">
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Usage rules</h2>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div class="rounded-xl border border-surface-200 bg-surface-0 p-5 dark:border-surface-800 dark:bg-surface-900">
                <p class="font-display text-sm font-medium text-green-700 dark:text-green-400">Do</p>
                <p class="mt-2 text-xs leading-relaxed text-surface-600 dark:text-surface-400">
                  Reference semantic tokens (<code class="font-mono">bg-brand-600</code>, <code class="font-mono">text-surface-900</code>,
                  <code class="font-mono">border-surface-200</code>) so light/dark and brand overrides apply automatically.
                </p>
              </div>
              <div class="rounded-xl border border-surface-200 bg-surface-0 p-5 dark:border-surface-800 dark:bg-surface-900">
                <p class="font-display text-sm font-medium text-red-700 dark:text-red-400">Don&apos;t (ColorPicker exception)</p>
                <p class="mt-2 text-xs leading-relaxed text-surface-600 dark:text-surface-400">
                  Avoid hardcoding raw hex values in components. The only exception is <code class="font-mono">ColorPicker</code>,
                  which renders user-selected HSB/RGB spectrum gradients.
                </p>
              </div>
            </div>
          </section>
        }

        @case ('forms') {
          <section id="forms-binding" class="scroll-mt-24 space-y-4">
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Form binding</h2>
            <p class="text-sm leading-relaxed text-surface-600 dark:text-surface-400">
              Every form control implements Angular&apos;s <code class="font-mono text-xs">ControlValueAccessor</code>
              and treats falsy values (<code class="font-mono text-xs">0</code>, <code class="font-mono text-xs">false</code>,
              <code class="font-mono text-xs">&apos;&apos;</code>) distinctly from <code class="font-mono text-xs">null</code>/<code class="font-mono text-xs">undefined</code>.
            </p>
            <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div class="space-y-2 rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
                <p class="font-display text-sm font-medium text-surface-900 dark:text-surface-50">Template-driven (ngModel)</p>
                <app-code-block [code]="formsNgModelCode" />
              </div>
              <div class="space-y-2 rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900">
                <p class="font-display text-sm font-medium text-surface-900 dark:text-surface-50">Reactive Forms</p>
                <app-code-block [code]="formsReactiveCode" />
              </div>
            </div>
          </section>

          <section id="forms-states" class="scroll-mt-24 space-y-4">
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Field states</h2>
            <div class="grid grid-cols-1 gap-4 rounded-xl border border-surface-200 bg-surface-0 p-5 sm:grid-cols-2 dark:border-surface-800 dark:bg-surface-900">
              <div class="space-y-2">
                <label for="forms-demo-email" class="block text-xs font-medium text-surface-700 dark:text-surface-300">
                  Interactive field (default / focus / invalid)
                </label>
                <input
                  medInputText
                  id="forms-demo-email"
                  type="email"
                  [(ngModel)]="demoEmail"
                  [attr.aria-invalid]="demoEmail().trim().length === 0 ? 'true' : null"
                  aria-describedby="forms-demo-email-err"
                  placeholder="name@company.com"
                  class="w-full"
                />
                @if (demoEmail().trim().length === 0) {
                  <med-inline-message id="forms-demo-email-err" severity="danger">
                    Work email is required.
                  </med-inline-message>
                }
              </div>

              <div class="space-y-4">
                <div class="space-y-2">
                  <label for="forms-demo-disabled" class="block text-xs font-medium text-surface-700 dark:text-surface-300">
                    Disabled state
                  </label>
                  <input
                    medInputText
                    id="forms-demo-disabled"
                    value="Read-only workspace ID"
                    disabled
                    class="w-full"
                  />
                </div>
                <label class="flex items-center gap-2 text-xs text-surface-700 dark:text-surface-300">
                  <med-checkbox [(ngModel)]="demoConsent" />
                  <span>Send release announcements</span>
                </label>
              </div>
            </div>
          </section>

          <section id="forms-a11y" class="scroll-mt-24 space-y-3">
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
            <div class="rounded-xl border border-surface-200 bg-surface-0 p-5 text-xs leading-relaxed text-surface-600 dark:border-surface-800 dark:bg-surface-900 dark:text-surface-400">
              Always associate inputs with an explicit <code class="font-mono">&lt;label for="..."&gt;</code> (or
              <code class="font-mono">ariaLabel</code>), link validation messages via <code class="font-mono">aria-describedby</code>,
              and set <code class="font-mono">aria-invalid="true"</code> when invalid.
            </div>
          </section>
        }

        @case ('overlays') {
          <section id="overlays-types" class="scroll-mt-24 space-y-4">
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Overlay types</h2>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div class="rounded-xl border border-surface-200 bg-surface-0 p-5 dark:border-surface-800 dark:bg-surface-900">
                <p class="font-display text-base font-medium text-surface-900 dark:text-surface-50">Connected overlays</p>
                <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">
                  Anchored to a trigger element with automatic viewport collision repositioning.
                </p>
                <div class="mt-3 flex flex-wrap gap-1.5">
                  <span class="rounded-md bg-surface-100 px-2 py-0.5 font-mono text-xs text-surface-700 dark:bg-surface-800 dark:text-surface-300">Select</span>
                  <span class="rounded-md bg-surface-100 px-2 py-0.5 font-mono text-xs text-surface-700 dark:bg-surface-800 dark:text-surface-300">Popover</span>
                  <span class="rounded-md bg-surface-100 px-2 py-0.5 font-mono text-xs text-surface-700 dark:bg-surface-800 dark:text-surface-300">Tooltip</span>
                  <span class="rounded-md bg-surface-100 px-2 py-0.5 font-mono text-xs text-surface-700 dark:bg-surface-800 dark:text-surface-300">ContextMenu</span>
                </div>
              </div>
              <div class="rounded-xl border border-surface-200 bg-surface-0 p-5 dark:border-surface-800 dark:bg-surface-900">
                <p class="font-display text-base font-medium text-surface-900 dark:text-surface-50">Global overlays</p>
                <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">
                  Centered or edge-docked in the viewport with optional modal backdrop and scroll block.
                </p>
                <div class="mt-3 flex flex-wrap gap-1.5">
                  <span class="rounded-md bg-surface-100 px-2 py-0.5 font-mono text-xs text-surface-700 dark:bg-surface-800 dark:text-surface-300">Dialog</span>
                  <span class="rounded-md bg-surface-100 px-2 py-0.5 font-mono text-xs text-surface-700 dark:bg-surface-800 dark:text-surface-300">Drawer</span>
                  <span class="rounded-md bg-surface-100 px-2 py-0.5 font-mono text-xs text-surface-700 dark:bg-surface-800 dark:text-surface-300">ConfirmDialog</span>
                  <span class="rounded-md bg-surface-100 px-2 py-0.5 font-mono text-xs text-surface-700 dark:bg-surface-800 dark:text-surface-300">Toast</span>
                </div>
              </div>
            </div>
          </section>

          <section id="overlays-service" class="scroll-mt-24 space-y-4">
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">OverlayService &amp; rules</h2>
            <div class="flex flex-col gap-4 rounded-xl border border-surface-200 bg-surface-0 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-surface-800 dark:bg-surface-900">
              <div class="space-y-1 text-xs text-surface-600 dark:text-surface-400">
                <p class="font-display text-sm font-medium text-surface-900 dark:text-surface-50">Interactive connected popover</p>
                <p>Press <kbd class="rounded border border-surface-300 px-1 py-0.5 font-mono text-[10px] dark:border-surface-700">Esc</kbd> or click outside to dismiss and restore focus.</p>
              </div>
              <div>
                <button
                  medButton
                  type="button"
                  variant="outlined"
                  data-testid="overlay-demo-trigger"
                  #overlayTrigger
                  (click)="overlayDemoPop.toggle(overlayTrigger)"
                >
                  Inspect overlay
                </button>
                <med-popover #overlayDemoPop ariaLabel="Overlay rules">
                  <div class="w-60 space-y-2 text-xs text-surface-600 dark:text-surface-300">
                    <p class="font-medium text-surface-900 dark:text-surface-50">CDK Portal + FocusTrap</p>
                    <p>Escape closes only the topmost overlay and returns focus to the trigger button.</p>
                  </div>
                </med-popover>
              </div>
            </div>
          </section>
        }

        @case ('i18n') {
          <section id="i18n-locale" class="scroll-mt-24 space-y-4">
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Locale formatting</h2>
            <p class="text-sm leading-relaxed text-surface-600 dark:text-surface-400">
              Format numbers, currencies, and dates with standard browser <code class="font-mono text-xs">Intl</code> APIs
              or Angular&apos;s built-in locale pipes.
            </p>
            <div class="overflow-x-auto rounded-xl border border-surface-200 bg-surface-0 dark:border-surface-800 dark:bg-surface-900">
              <table class="w-full border-collapse text-left text-xs">
                <thead class="border-b border-surface-200 bg-surface-50 text-surface-700 dark:border-surface-800 dark:bg-surface-950 dark:text-surface-300">
                  <tr>
                    <th class="px-4 py-3 font-semibold">Locale</th>
                    <th class="px-4 py-3 font-semibold">Number</th>
                    <th class="px-4 py-3 font-semibold">Currency</th>
                    <th class="px-4 py-3 font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-surface-200 dark:divide-surface-800">
                  @for (row of i18nLocales; track row.locale) {
                    <tr>
                      <td class="px-4 py-3 font-mono font-semibold text-brand-700 dark:text-brand-300">{{ row.locale }}</td>
                      <td class="px-4 py-3 font-mono text-surface-900 dark:text-surface-100">{{ row.number }}</td>
                      <td class="px-4 py-3 font-mono text-surface-900 dark:text-surface-100">{{ row.currency }}</td>
                      <td class="px-4 py-3 text-surface-600 dark:text-surface-400">{{ row.date }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </section>

          <section id="i18n-labels" class="scroll-mt-24 space-y-4">
            <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Text-through-inputs</h2>
            <p class="text-sm leading-relaxed text-surface-600 dark:text-surface-400">
              Every internal UI string has an English default and is overridable through component inputs
              (<code class="font-mono text-xs">placeholder</code>, <code class="font-mono text-xs">emptyMessage</code>,
              <code class="font-mono text-xs">ariaLabel</code>) — no global translation service required.
            </p>
            <app-code-block [code]="i18nCode" />
          </section>
        }

        @default {
          @if (prose()) {
            <app-prose [content]="prose()!" />
          } @else {
            <p class="text-sm text-surface-600 dark:text-surface-400">{{ meta().lead }}</p>
          }
        }
      }
    </app-foundations-layout>
  `,
})
export class FoundationsVisualPagesComponent {
  readonly slug = input.required<string>();
  readonly prose = input<string | null>(null);

  protected readonly meta = computed<PageMeta>(
    () =>
      PAGE_META[this.slug()] ?? {
        group: 'Foundations',
        title: this.slug(),
        lead: 'Design foundations for @medra.dev/ui.',
        chips: [],
      },
  );

  protected readonly typeScale = TYPE_SCALE;
  protected readonly spacingSteps = SPACING_STEPS;
  protected readonly motionTiers = MOTION_TIERS;
  protected readonly brandColors = BRAND_COLORS;
  protected readonly tokenRows = TOKEN_ROWS;
  protected readonly formsNgModelCode = FORMS_NGMODEL_CODE;
  protected readonly formsReactiveCode = FORMS_REACTIVE_CODE;
  protected readonly i18nCode = I18N_CODE;
  protected readonly i18nLocales = I18N_LOCALES;

  protected readonly demoEmail = signal('');
  protected readonly demoConsent = signal(true);
}
