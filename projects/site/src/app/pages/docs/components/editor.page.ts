import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { EditorBasicDemo } from './demos/editor-basic.demo';
import { EditorReadonlyDemo } from './demos/editor-readonly.demo';
import { EditorDisabledDemo } from './demos/editor-disabled.demo';
import { EditorSignalFormsDemo } from './demos/editor-signal-forms.demo';
import { EditorTemplateDrivenDemo } from './demos/editor-template-driven.demo';
import { EditorReactiveFormsDemo } from './demos/editor-reactive-forms.demo';
import { EditorAccessibilityDemo } from './demos/editor-accessibility.demo';

import editorBasicCode from './demos/editor-basic.demo.html?raw';
import editorReadonlyCode from './demos/editor-readonly.demo.html?raw';
import editorDisabledCode from './demos/editor-disabled.demo.html?raw';
import editorSignalFormsCode from './demos/editor-signal-forms.demo.html?raw';
import editorTemplateDrivenCode from './demos/editor-template-driven.demo.html?raw';
import editorReactiveFormsCode from './demos/editor-reactive-forms.demo.html?raw';
import editorAccessibilityCode from './demos/editor-accessibility.demo.html?raw';

import apiEntries from '../../../../content/api/editor.json';
import introContent from '../../../../content/docs/editor-intro.txt?raw';
import basicContent from '../../../../content/docs/editor-basic.txt?raw';
import readonlyContent from '../../../../content/docs/editor-readonly.txt?raw';
import disabledContent from '../../../../content/docs/editor-disabled.txt?raw';
import signalFormsContent from '../../../../content/docs/editor-signal-forms.txt?raw';
import templateDrivenContent from '../../../../content/docs/editor-template-driven.txt?raw';
import reactiveFormsContent from '../../../../content/docs/editor-reactive-forms.txt?raw';
import accessibilityContent from '../../../../content/docs/editor-accessibility.txt?raw';

const IMPORT_CODE = `import { EditorComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-readonly', label: 'ReadOnly' },
  { id: 'example-disabled', label: 'Disabled' },
  { id: 'example-signal-forms', label: 'Signal Forms' },
  { id: 'example-template-driven', label: 'Template Driven' },
  { id: 'example-reactive-forms', label: 'Reactive Forms' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Editor — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'Editor component docs: contenteditable rich-text editor with ARIA APG toolbar, sanitized HTML value, read-only mode, and full Angular forms support.',
    },
  ],
};

@Component({
  selector: 'app-docs-editor',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    EditorBasicDemo,
    EditorReadonlyDemo,
    EditorDisabledDemo,
    EditorSignalFormsDemo,
    EditorTemplateDrivenDemo,
    EditorReactiveFormsDemo,
    EditorAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Editor" slug="editor" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-editor-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="editorBasicCode" /></div>

      <h2 id="example-readonly" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">ReadOnly</h2>
      <app-prose class="block" [content]="readonlyContent" />
      <div class="mt-4"><app-editor-readonly-demo /></div>
      <div class="mt-3"><app-code-block [code]="editorReadonlyCode" /></div>

      <h2 id="example-disabled" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Disabled</h2>
      <app-prose class="block" [content]="disabledContent" />
      <div class="mt-4"><app-editor-disabled-demo /></div>
      <div class="mt-3"><app-code-block [code]="editorDisabledCode" /></div>

      <h2 id="example-signal-forms" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Signal Forms</h2>
      <app-prose class="block" [content]="signalFormsContent" />
      <div class="mt-4"><app-editor-signal-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="editorSignalFormsCode" /></div>

      <h2 id="example-template-driven" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template Driven</h2>
      <app-prose class="block" [content]="templateDrivenContent" />
      <div class="mt-4"><app-editor-template-driven-demo /></div>
      <div class="mt-3"><app-code-block [code]="editorTemplateDrivenCode" /></div>

      <h2 id="example-reactive-forms" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Reactive Forms</h2>
      <app-prose class="block" [content]="reactiveFormsContent" />
      <div class="mt-4"><app-editor-reactive-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="editorReactiveFormsCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-editor-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="editorAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsEditor {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly readonlyContent = readonlyContent;
  protected readonly disabledContent = disabledContent;
  protected readonly signalFormsContent = signalFormsContent;
  protected readonly templateDrivenContent = templateDrivenContent;
  protected readonly reactiveFormsContent = reactiveFormsContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly editorBasicCode = editorBasicCode;
  protected readonly editorReadonlyCode = editorReadonlyCode;
  protected readonly editorDisabledCode = editorDisabledCode;
  protected readonly editorSignalFormsCode = editorSignalFormsCode;
  protected readonly editorTemplateDrivenCode = editorTemplateDrivenCode;
  protected readonly editorReactiveFormsCode = editorReactiveFormsCode;
  protected readonly editorAccessibilityCode = editorAccessibilityCode;
}
