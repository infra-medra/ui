import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import type { RouteMeta } from '@analogjs/router';
import { ButtonDirective, CheckboxComponent, InputTextDirective } from '@medra.dev/ui';
import { CodeBlockComponent } from '../../../shared/code-block';
import { GettingStartedLayoutComponent, GettingStartedTocItem } from './getting-started-layout.component';

export const routeMeta: RouteMeta = {
  title: 'Quick start — MedraUi',
  meta: [{ name: 'description', content: 'Render your first MedraUi component in an Angular app.' }],
};

const TOC: readonly GettingStartedTocItem[] = [
  { id: 'qs-import', label: '1. Import & bind' },
  { id: 'qs-preview', label: '2. Live preview' },
  { id: 'qs-next', label: '3. Explore further' },
];

const USAGE_CODE = `import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonDirective, CheckboxComponent, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-signup',
  imports: [FormsModule, ButtonDirective, CheckboxComponent, InputTextDirective],
  template: \`
    <div class="flex max-w-sm flex-col gap-3">
      <input medInputText [(ngModel)]="email" placeholder="you@company.com" />
      <label class="flex items-center gap-2 text-sm">
        <med-checkbox [(ngModel)]="accepted" />
        Accept the terms
      </label>
      <button medButton type="button" [disabled]="!accepted()">Continue</button>
    </div>
  \`,
})
export class SignupComponent {
  protected readonly email = signal('');
  protected readonly accepted = signal(false);
}`;

@Component({
  selector: 'app-docs-quick-start',
  imports: [
    FormsModule,
    RouterLink,
    CodeBlockComponent,
    GettingStartedLayoutComponent,
    ButtonDirective,
    CheckboxComponent,
    InputTextDirective,
  ],
  template: `
    <app-getting-started-layout
      slug="quick-start"
      title="Quick start"
      lead="Import standalone MedraUi components directly into any Angular component and bind them with ngModel or Reactive Forms."
      [chips]="['Standalone imports', 'FormsModule', 'Live example']"
      [toc]="toc"
    >
      <section id="qs-import" class="scroll-mt-24 space-y-3">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">1. Import standalone components</h2>
        <p class="text-sm leading-relaxed text-surface-600 dark:text-surface-400">
          Add <code class="font-mono text-xs">CheckboxComponent</code>, <code class="font-mono text-xs">InputTextDirective</code>,
          and <code class="font-mono text-xs">ButtonDirective</code> to your component&apos;s
          <code class="font-mono text-xs">imports</code> array alongside <code class="font-mono text-xs">FormsModule</code>.
        </p>
        <app-code-block [code]="usageCode" />
      </section>

      <section id="qs-preview" class="scroll-mt-24 space-y-3">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">2. Live preview</h2>
        <p class="text-sm leading-relaxed text-surface-600 dark:text-surface-400">
          Try the exact snippet above right here in the browser:
        </p>
        <div class="rounded-xl border border-surface-200 bg-surface-0 p-6 dark:border-surface-800 dark:bg-surface-900">
          <div class="flex max-w-sm flex-col gap-3">
            <label for="qs-email" class="text-xs font-medium text-surface-700 dark:text-surface-300">Work email</label>
            <input medInputText id="qs-email" [(ngModel)]="email" placeholder="you@company.com" class="w-full" />
            <label class="flex items-center gap-2 text-sm text-surface-700 dark:text-surface-300">
              <med-checkbox [(ngModel)]="accepted" />
              <span>Accept the terms</span>
            </label>
            <div class="pt-1">
              <button medButton type="button" [disabled]="!accepted()">Continue</button>
            </div>
          </div>
        </div>
      </section>

      <section id="qs-next" class="scroll-mt-24 space-y-3">
        <h2 class="font-display text-2xl font-medium text-surface-900 dark:text-surface-50">3. Explore further</h2>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <a
            routerLink="/docs/foundations/forms"
            class="rounded-xl border border-surface-200 bg-surface-0 p-4 transition-colors hover:border-brand-300 dark:border-surface-800 dark:bg-surface-900 dark:hover:border-brand-700"
          >
            <p class="font-display text-sm font-medium text-surface-900 dark:text-surface-50">Forms guide →</p>
            <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">Validation, CVA, and accessibility.</p>
          </a>
          <a
            routerLink="/docs/foundations/theming"
            class="rounded-xl border border-surface-200 bg-surface-0 p-4 transition-colors hover:border-brand-300 dark:border-surface-800 dark:bg-surface-900 dark:hover:border-brand-700"
          >
            <p class="font-display text-sm font-medium text-surface-900 dark:text-surface-50">Theming →</p>
            <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">Brand palette &amp; dark mode.</p>
          </a>
          <a
            routerLink="/docs/components/button"
            class="rounded-xl border border-surface-200 bg-surface-0 p-4 transition-colors hover:border-brand-300 dark:border-surface-800 dark:bg-surface-900 dark:hover:border-brand-700"
          >
            <p class="font-display text-sm font-medium text-surface-900 dark:text-surface-50">Components →</p>
            <p class="mt-1 text-xs text-surface-600 dark:text-surface-400">Browse all 86 UI primitives.</p>
          </a>
        </div>
      </section>
    </app-getting-started-layout>
  `,
})
export default class DocsQuickStart {
  protected readonly toc = TOC;
  protected readonly usageCode = USAGE_CODE;
  protected readonly email = signal('');
  protected readonly accepted = signal(false);
}
