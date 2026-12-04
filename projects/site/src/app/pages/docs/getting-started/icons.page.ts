import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { IconComponent } from '@medra.dev/ui';
import { CodeBlockComponent } from '../../../shared/code-block';
import { GettingStartedLayoutComponent, GettingStartedTocItem } from './getting-started-layout.component';

export const routeMeta: RouteMeta = {
  title: 'Icons — MedraUi',
  meta: [{ name: 'description', content: 'Register icons or load a CDN icon font for MedraUi.' }],
};

const TOC: readonly GettingStartedTocItem[] = [
  { id: 'icons-cdn', label: '1. Font Awesome 7.3.1' },
  { id: 'icons-custom', label: '2. Custom SVG icons' },
  { id: 'icons-sizing', label: '3. Sizing icons' },
];

const CDN_CODE = `<!-- index.html -->
<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css"
  crossorigin="anonymous"
  referrerpolicy="no-referrer"
/>

<!-- Any component or <med-icon> uses Font Awesome CSS classes by default -->
<med-icon name="fa-solid fa-house" />
<med-icon fontIcon="fa-regular fa-star" />`;

const ICONS_CODE = `// app.config.ts (optional: register custom SVG icons)
import { ApplicationConfig } from '@angular/core';
import { provideIcons } from '@medra.dev/ui';

export const appConfig: ApplicationConfig = {
  providers: [
    provideIcons({
      outline: {
        brandMark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">...</svg>',
      },
    }),
  ],
};`;

const PREVIEW_ICONS = [
  'fa-solid fa-house',
  'fa-regular fa-star',
  'fa-solid fa-check',
  'fa-solid fa-magnifying-glass',
  'fa-solid fa-sliders',
  'fa-solid fa-palette',
];

@Component({
  selector: 'app-docs-icons',
  imports: [CodeBlockComponent, GettingStartedLayoutComponent, IconComponent],
  template: `
    <app-getting-started-layout
      slug="icons"
      title="Icons"
      lead="MedraUi uses Font Awesome 7.3.1 CSS classes by default and supports custom inline SVGs via provideIcons()."
      [chips]="['Font Awesome 7.3.1', 'provideIcons()', '--icon-size']"
      [toc]="toc"
    >
      <section id="icons-cdn" class="scroll-mt-24 space-y-4">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">1. Font Awesome 7.3.1 CDN</h2>
        <p class="text-sm leading-relaxed text-surface-600 dark:text-surface-400">
          Include the Font Awesome 7.3.1 stylesheet in <code class="font-mono text-xs">index.html</code> so all built-in
          component icons and <code class="font-mono text-xs">&lt;med-icon&gt;</code> instances render crisply.
        </p>
        <div class="flex flex-wrap items-center gap-4 rounded-xl border border-surface-200 bg-surface-0 p-5 dark:border-surface-800 dark:bg-surface-900">
          @for (icon of previewIcons; track icon) {
            <div class="flex items-center gap-2 rounded-lg border border-surface-200 bg-surface-50 px-3 py-2 dark:border-surface-800 dark:bg-surface-950">
              <med-icon [name]="icon" />
              <code class="font-mono text-xs text-surface-600 dark:text-surface-400">{{ icon }}</code>
            </div>
          }
        </div>
        <app-code-block [code]="cdnCode" />
      </section>

      <section id="icons-custom" class="scroll-mt-24 space-y-3">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">2. Custom SVG icons</h2>
        <p class="text-sm leading-relaxed text-surface-600 dark:text-surface-400">
          Register bespoke SVG glyphs globally in <code class="font-mono text-xs">app.config.ts</code> or per-route
          using <code class="font-mono text-xs">provideIcons()</code>.
        </p>
        <app-code-block [code]="iconsCode" />
      </section>

      <section id="icons-sizing" class="scroll-mt-24 space-y-3">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">3. Sizing icons</h2>
        <p class="text-sm leading-relaxed text-surface-600 dark:text-surface-400">
          Icons default to <code class="font-mono text-xs">--icon-size: 1rem</code>. Override
          <code class="font-mono text-xs">--icon-size</code> on any parent or pass Tailwind
          <code class="font-mono text-xs">size-*</code> utilities directly on <code class="font-mono text-xs">&lt;med-icon&gt;</code>.
        </p>
      </section>
    </app-getting-started-layout>
  `,
})
export default class DocsIcons {
  protected readonly toc = TOC;
  protected readonly cdnCode = CDN_CODE;
  protected readonly iconsCode = ICONS_CODE;
  protected readonly previewIcons = PREVIEW_ICONS;
}
