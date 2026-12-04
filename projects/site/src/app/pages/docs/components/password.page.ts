import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { PasswordBasicDemo } from './demos/password-basic.demo';
import { PasswordMeterDemo } from './demos/password-meter.demo';
import { PasswordTemplateDemo } from './demos/password-template.demo';
import { PasswordToggleMaskDemo } from './demos/password-toggle-mask.demo';
import { PasswordClearIconDemo } from './demos/password-clear-icon.demo';
import { PasswordSizesDemo } from './demos/password-sizes.demo';
import { PasswordInvalidDemo } from './demos/password-invalid.demo';
import { PasswordDisabledDemo } from './demos/password-disabled.demo';
import { PasswordSignalFormsDemo } from './demos/password-signal-forms.demo';
import { PasswordTemplateDrivenDemo } from './demos/password-template-driven.demo';
import { PasswordReactiveFormsDemo } from './demos/password-reactive-forms.demo';
import { PasswordAccessibilityDemo } from './demos/password-accessibility.demo';

import passwordBasicCode from './demos/password-basic.demo.html?raw';
import passwordMeterCode from './demos/password-meter.demo.html?raw';
import passwordTemplateCode from './demos/password-template.demo.html?raw';
import passwordToggleMaskCode from './demos/password-toggle-mask.demo.html?raw';
import passwordClearIconCode from './demos/password-clear-icon.demo.html?raw';
import passwordSizesCode from './demos/password-sizes.demo.html?raw';
import passwordInvalidCode from './demos/password-invalid.demo.html?raw';
import passwordDisabledCode from './demos/password-disabled.demo.html?raw';
import passwordSignalFormsCode from './demos/password-signal-forms.demo.html?raw';
import passwordTemplateDrivenCode from './demos/password-template-driven.demo.html?raw';
import passwordReactiveFormsCode from './demos/password-reactive-forms.demo.html?raw';
import passwordAccessibilityCode from './demos/password-accessibility.demo.html?raw';

import apiEntries from '../../../../content/api/password.json';
import introContent from '../../../../content/docs/password-intro.txt?raw';
import basicContent from '../../../../content/docs/password-basic.txt?raw';
import meterContent from '../../../../content/docs/password-meter.txt?raw';
import templateContent from '../../../../content/docs/password-template.txt?raw';
import toggleMaskContent from '../../../../content/docs/password-toggle-mask.txt?raw';
import clearIconContent from '../../../../content/docs/password-clear-icon.txt?raw';
import sizesContent from '../../../../content/docs/password-sizes.txt?raw';
import invalidContent from '../../../../content/docs/password-invalid.txt?raw';
import disabledContent from '../../../../content/docs/password-disabled.txt?raw';
import signalFormsContent from '../../../../content/docs/password-signal-forms.txt?raw';
import templateDrivenContent from '../../../../content/docs/password-template-driven.txt?raw';
import reactiveFormsContent from '../../../../content/docs/password-reactive-forms.txt?raw';
import accessibilityContent from '../../../../content/docs/password-accessibility.txt?raw';

const IMPORT_CODE = `import { PasswordComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-meter', label: 'Meter' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-toggle-mask', label: 'Toggle Mask' },
  { id: 'example-clear-icon', label: 'Clear Icon' },
  { id: 'example-sizes', label: 'Sizes' },
  { id: 'example-invalid', label: 'Invalid' },
  { id: 'example-disabled', label: 'Disabled' },
  { id: 'example-signal-forms', label: 'Signal Forms' },
  { id: 'example-template-driven', label: 'Template Driven' },
  { id: 'example-reactive-forms', label: 'Reactive Forms' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Password — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'Password component docs: a native masked input with reveal toggle, clear action, strength-meter overlay, custom templates, and full Angular forms support.',
    },
  ],
};

@Component({
  selector: 'app-docs-password',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    PasswordBasicDemo,
    PasswordMeterDemo,
    PasswordTemplateDemo,
    PasswordToggleMaskDemo,
    PasswordClearIconDemo,
    PasswordSizesDemo,
    PasswordInvalidDemo,
    PasswordDisabledDemo,
    PasswordSignalFormsDemo,
    PasswordTemplateDrivenDemo,
    PasswordReactiveFormsDemo,
    PasswordAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Password" slug="password" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-password-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="passwordBasicCode" /></div>

      <h2 id="example-meter" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Meter</h2>
      <app-prose class="block" [content]="meterContent" />
      <div class="mt-4"><app-password-meter-demo /></div>
      <div class="mt-3"><app-code-block [code]="passwordMeterCode" /></div>

      <h2 id="example-template" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template</h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-password-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="passwordTemplateCode" /></div>

      <h2 id="example-toggle-mask" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Toggle Mask</h2>
      <app-prose class="block" [content]="toggleMaskContent" />
      <div class="mt-4"><app-password-toggle-mask-demo /></div>
      <div class="mt-3"><app-code-block [code]="passwordToggleMaskCode" /></div>

      <h2 id="example-clear-icon" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Clear Icon</h2>
      <app-prose class="block" [content]="clearIconContent" />
      <div class="mt-4"><app-password-clear-icon-demo /></div>
      <div class="mt-3"><app-code-block [code]="passwordClearIconCode" /></div>

      <h2 id="example-sizes" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Sizes</h2>
      <app-prose class="block" [content]="sizesContent" />
      <div class="mt-4"><app-password-sizes-demo /></div>
      <div class="mt-3"><app-code-block [code]="passwordSizesCode" /></div>

      <h2 id="example-invalid" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Invalid</h2>
      <app-prose class="block" [content]="invalidContent" />
      <div class="mt-4"><app-password-invalid-demo /></div>
      <div class="mt-3"><app-code-block [code]="passwordInvalidCode" /></div>

      <h2 id="example-disabled" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Disabled</h2>
      <app-prose class="block" [content]="disabledContent" />
      <div class="mt-4"><app-password-disabled-demo /></div>
      <div class="mt-3"><app-code-block [code]="passwordDisabledCode" /></div>

      <h2 id="example-signal-forms" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Signal Forms</h2>
      <app-prose class="block" [content]="signalFormsContent" />
      <div class="mt-4"><app-password-signal-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="passwordSignalFormsCode" /></div>

      <h2 id="example-template-driven" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template Driven</h2>
      <app-prose class="block" [content]="templateDrivenContent" />
      <div class="mt-4"><app-password-template-driven-demo /></div>
      <div class="mt-3"><app-code-block [code]="passwordTemplateDrivenCode" /></div>

      <h2 id="example-reactive-forms" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Reactive Forms</h2>
      <app-prose class="block" [content]="reactiveFormsContent" />
      <div class="mt-4"><app-password-reactive-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="passwordReactiveFormsCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-password-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="passwordAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsPassword {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly meterContent = meterContent;
  protected readonly templateContent = templateContent;
  protected readonly toggleMaskContent = toggleMaskContent;
  protected readonly clearIconContent = clearIconContent;
  protected readonly sizesContent = sizesContent;
  protected readonly invalidContent = invalidContent;
  protected readonly disabledContent = disabledContent;
  protected readonly signalFormsContent = signalFormsContent;
  protected readonly templateDrivenContent = templateDrivenContent;
  protected readonly reactiveFormsContent = reactiveFormsContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly passwordBasicCode = passwordBasicCode;
  protected readonly passwordMeterCode = passwordMeterCode;
  protected readonly passwordTemplateCode = passwordTemplateCode;
  protected readonly passwordToggleMaskCode = passwordToggleMaskCode;
  protected readonly passwordClearIconCode = passwordClearIconCode;
  protected readonly passwordSizesCode = passwordSizesCode;
  protected readonly passwordInvalidCode = passwordInvalidCode;
  protected readonly passwordDisabledCode = passwordDisabledCode;
  protected readonly passwordSignalFormsCode = passwordSignalFormsCode;
  protected readonly passwordTemplateDrivenCode = passwordTemplateDrivenCode;
  protected readonly passwordReactiveFormsCode = passwordReactiveFormsCode;
  protected readonly passwordAccessibilityCode = passwordAccessibilityCode;
}
