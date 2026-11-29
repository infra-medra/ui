import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { FileUploadBasicDemo } from './demos/file-upload-basic.demo';
import { FileUploadAdvancedDemo } from './demos/file-upload-advanced.demo';
import { FileUploadAutoDemo } from './demos/file-upload-auto.demo';
import { FileUploadCustomUploadDemo } from './demos/file-upload-custom-upload.demo';
import { FileUploadValidationDemo } from './demos/file-upload-validation.demo';
import { FileUploadInvalidDemo } from './demos/file-upload-invalid.demo';
import { FileUploadDisabledDemo } from './demos/file-upload-disabled.demo';
import { FileUploadSignalFormsDemo } from './demos/file-upload-signal-forms.demo';
import { FileUploadTemplateDrivenDemo } from './demos/file-upload-template-driven.demo';
import { FileUploadReactiveFormsDemo } from './demos/file-upload-reactive-forms.demo';
import { FileUploadAccessibilityDemo } from './demos/file-upload-accessibility.demo';

import fileUploadBasicCode from './demos/file-upload-basic.demo.html?raw';
import fileUploadAdvancedCode from './demos/file-upload-advanced.demo.html?raw';
import fileUploadAutoCode from './demos/file-upload-auto.demo.html?raw';
import fileUploadCustomUploadCode from './demos/file-upload-custom-upload.demo.html?raw';
import fileUploadValidationCode from './demos/file-upload-validation.demo.html?raw';
import fileUploadInvalidCode from './demos/file-upload-invalid.demo.html?raw';
import fileUploadDisabledCode from './demos/file-upload-disabled.demo.html?raw';
import fileUploadSignalFormsCode from './demos/file-upload-signal-forms.demo.html?raw';
import fileUploadTemplateDrivenCode from './demos/file-upload-template-driven.demo.html?raw';
import fileUploadReactiveFormsCode from './demos/file-upload-reactive-forms.demo.html?raw';
import fileUploadAccessibilityCode from './demos/file-upload-accessibility.demo.html?raw';

import apiEntries from '../../../../content/api/file-upload.json';
import introContent from '../../../../content/docs/file-upload-intro.txt?raw';
import basicContent from '../../../../content/docs/file-upload-basic.txt?raw';
import advancedContent from '../../../../content/docs/file-upload-advanced.txt?raw';
import autoContent from '../../../../content/docs/file-upload-auto.txt?raw';
import customUploadContent from '../../../../content/docs/file-upload-custom-upload.txt?raw';
import validationContent from '../../../../content/docs/file-upload-validation.txt?raw';
import invalidContent from '../../../../content/docs/file-upload-invalid.txt?raw';
import disabledContent from '../../../../content/docs/file-upload-disabled.txt?raw';
import signalFormsContent from '../../../../content/docs/file-upload-signal-forms.txt?raw';
import templateDrivenContent from '../../../../content/docs/file-upload-template-driven.txt?raw';
import reactiveFormsContent from '../../../../content/docs/file-upload-reactive-forms.txt?raw';
import accessibilityContent from '../../../../content/docs/file-upload-accessibility.txt?raw';

const IMPORT_CODE = `import { FileUploadComponent, type RejectedFile } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-advanced', label: 'Advanced' },
  { id: 'example-auto', label: 'Auto' },
  { id: 'example-custom-upload', label: 'Custom Upload' },
  { id: 'example-validation', label: 'Validation' },
  { id: 'example-invalid', label: 'Invalid' },
  { id: 'example-disabled', label: 'Disabled' },
  { id: 'example-signal-forms', label: 'Signal Forms' },
  { id: 'example-template-driven', label: 'Template Driven' },
  { id: 'example-reactive-forms', label: 'Reactive Forms' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'FileUpload — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'FileUpload component docs: validated file picker, drag-and-drop, built-in HTTP or custom uploads, and full Angular forms support.',
    },
  ],
};

@Component({
  selector: 'app-docs-file-upload',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    FileUploadBasicDemo,
    FileUploadAdvancedDemo,
    FileUploadAutoDemo,
    FileUploadCustomUploadDemo,
    FileUploadValidationDemo,
    FileUploadInvalidDemo,
    FileUploadDisabledDemo,
    FileUploadSignalFormsDemo,
    FileUploadTemplateDrivenDemo,
    FileUploadReactiveFormsDemo,
    FileUploadAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="FileUpload" slug="file-upload" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-file-upload-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="fileUploadBasicCode" /></div>

      <h2 id="example-advanced" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Advanced</h2>
      <app-prose class="block" [content]="advancedContent" />
      <div class="mt-4"><app-file-upload-advanced-demo /></div>
      <div class="mt-3"><app-code-block [code]="fileUploadAdvancedCode" /></div>

      <h2 id="example-auto" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Auto</h2>
      <app-prose class="block" [content]="autoContent" />
      <div class="mt-4"><app-file-upload-auto-demo /></div>
      <div class="mt-3"><app-code-block [code]="fileUploadAutoCode" /></div>

      <h2 id="example-custom-upload" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Custom Upload</h2>
      <app-prose class="block" [content]="customUploadContent" />
      <div class="mt-4"><app-file-upload-custom-upload-demo /></div>
      <div class="mt-3"><app-code-block [code]="fileUploadCustomUploadCode" /></div>

      <h2 id="example-validation" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Validation</h2>
      <app-prose class="block" [content]="validationContent" />
      <div class="mt-4"><app-file-upload-validation-demo /></div>
      <div class="mt-3"><app-code-block [code]="fileUploadValidationCode" /></div>

      <h2 id="example-invalid" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Invalid</h2>
      <app-prose class="block" [content]="invalidContent" />
      <div class="mt-4"><app-file-upload-invalid-demo /></div>
      <div class="mt-3"><app-code-block [code]="fileUploadInvalidCode" /></div>

      <h2 id="example-disabled" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Disabled</h2>
      <app-prose class="block" [content]="disabledContent" />
      <div class="mt-4"><app-file-upload-disabled-demo /></div>
      <div class="mt-3"><app-code-block [code]="fileUploadDisabledCode" /></div>

      <h2 id="example-signal-forms" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Signal Forms</h2>
      <app-prose class="block" [content]="signalFormsContent" />
      <div class="mt-4"><app-file-upload-signal-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="fileUploadSignalFormsCode" /></div>

      <h2 id="example-template-driven" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template Driven</h2>
      <app-prose class="block" [content]="templateDrivenContent" />
      <div class="mt-4"><app-file-upload-template-driven-demo /></div>
      <div class="mt-3"><app-code-block [code]="fileUploadTemplateDrivenCode" /></div>

      <h2 id="example-reactive-forms" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Reactive Forms</h2>
      <app-prose class="block" [content]="reactiveFormsContent" />
      <div class="mt-4"><app-file-upload-reactive-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="fileUploadReactiveFormsCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-file-upload-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="fileUploadAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsFileUpload {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly advancedContent = advancedContent;
  protected readonly autoContent = autoContent;
  protected readonly customUploadContent = customUploadContent;
  protected readonly validationContent = validationContent;
  protected readonly invalidContent = invalidContent;
  protected readonly disabledContent = disabledContent;
  protected readonly signalFormsContent = signalFormsContent;
  protected readonly templateDrivenContent = templateDrivenContent;
  protected readonly reactiveFormsContent = reactiveFormsContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly fileUploadBasicCode = fileUploadBasicCode;
  protected readonly fileUploadAdvancedCode = fileUploadAdvancedCode;
  protected readonly fileUploadAutoCode = fileUploadAutoCode;
  protected readonly fileUploadCustomUploadCode = fileUploadCustomUploadCode;
  protected readonly fileUploadValidationCode = fileUploadValidationCode;
  protected readonly fileUploadInvalidCode = fileUploadInvalidCode;
  protected readonly fileUploadDisabledCode = fileUploadDisabledCode;
  protected readonly fileUploadSignalFormsCode = fileUploadSignalFormsCode;
  protected readonly fileUploadTemplateDrivenCode = fileUploadTemplateDrivenCode;
  protected readonly fileUploadReactiveFormsCode = fileUploadReactiveFormsCode;
  protected readonly fileUploadAccessibilityCode = fileUploadAccessibilityCode;
}
