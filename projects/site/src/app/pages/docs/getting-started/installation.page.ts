import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { CodeBlockComponent } from '../../../shared/code-block';
import { GettingStartedLayoutComponent, GettingStartedTocItem } from './getting-started-layout.component';

export const routeMeta: RouteMeta = {
  title: 'Installation — MedraUi',
  meta: [{ name: 'description', content: 'Install @medra.dev/ui and add its styles to an Angular app.' }],
};

const TOC: readonly GettingStartedTocItem[] = [
  { id: 'step-install', label: '1. Install packages' },
  { id: 'step-styles', label: '2. Import styles' },
  { id: 'step-tailwind', label: '3. Tailwind & SPA notes' },
];

const INSTALL_CODE = `npm install @medra.dev/ui @angular/cdk`;

const STYLES_ANGULAR_JSON = `// angular.json
"styles": [
  "node_modules/@medra.dev/ui/styles.css",
  "src/styles.css"
]`;

const STYLES_CSS = `/* src/styles.css */
@import '@medra.dev/ui/styles.css';`;

const TAILWIND_OVERRIDE_CODE = `/* src/styles.css (optional Tailwind v4 customization) */
@import 'tailwindcss';
@import '@medra.dev/ui/styles.css';

@theme {
  --color-brand-500: #6366f1;
  --color-brand-600: #4f46e5;
}`;

@Component({
  selector: 'app-docs-installation',
  imports: [CodeBlockComponent, GettingStartedLayoutComponent],
  template: `
    <app-getting-started-layout
      slug="installation"
      title="Installation"
      lead="Install @medra.dev/ui alongside @angular/cdk and load the prebuilt stylesheet in three steps."
      [chips]="['npm / pnpm', '@angular/cdk peer', 'CSR & SSR ready']"
      [toc]="toc"
    >
      <section id="step-install" class="scroll-mt-24 space-y-3">
        <div class="flex items-center gap-3">
          <span class="inline-flex size-7 items-center justify-center rounded-full bg-brand-600 font-display text-xs font-semibold text-white">1</span>
          <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Install packages</h2>
        </div>
        <p class="text-sm leading-relaxed text-surface-600 dark:text-surface-400">
          Add <code class="font-mono text-xs">&#64;medra.dev/ui</code> and its
          <code class="font-mono text-xs">&#64;angular/cdk</code> peer dependency to your Angular 21+ workspace.
        </p>
        <app-code-block [code]="installCode" />
      </section>

      <section id="step-styles" class="scroll-mt-24 space-y-4">
        <div class="flex items-center gap-3">
          <span class="inline-flex size-7 items-center justify-center rounded-full bg-brand-600 font-display text-xs font-semibold text-white">2</span>
          <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Import styles</h2>
        </div>
        <p class="text-sm leading-relaxed text-surface-600 dark:text-surface-400">
          Load <code class="font-mono text-xs">&#64;medra.dev/ui/styles.css</code> either in
          <code class="font-mono text-xs">angular.json</code> or directly at the top of
          <code class="font-mono text-xs">src/styles.css</code>.
        </p>
        <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <app-code-block [code]="stylesAngularJson" />
          <app-code-block [code]="stylesCss" />
        </div>
      </section>

      <section id="step-tailwind" class="scroll-mt-24 space-y-4">
        <div class="flex items-center gap-3">
          <span class="inline-flex size-7 items-center justify-center rounded-full bg-brand-600 font-display text-xs font-semibold text-white">3</span>
          <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">Tailwind v4 &amp; SPA compatibility</h2>
        </div>
        <p class="text-sm leading-relaxed text-surface-600 dark:text-surface-400">
          If your app also uses Tailwind CSS v4, override any <code class="font-mono text-xs">&#64;theme</code> variable
          after importing the library styles. MedraUi works out of the box in standard client-side SPAs as well as SSR
          apps — <code class="font-mono text-xs">provideAnimationsAsync()</code> is not required.
        </p>
        <app-code-block [code]="tailwindOverrideCode" />
      </section>
    </app-getting-started-layout>
  `,
})
export default class DocsInstallation {
  protected readonly toc = TOC;
  protected readonly installCode = INSTALL_CODE;
  protected readonly stylesAngularJson = STYLES_ANGULAR_JSON;
  protected readonly stylesCss = STYLES_CSS;
  protected readonly tailwindOverrideCode = TAILWIND_OVERRIDE_CODE;
}
