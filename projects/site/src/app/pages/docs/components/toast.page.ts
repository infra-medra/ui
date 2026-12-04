import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { ToastBasicDemo } from './demos/toast-basic.demo';
import { ToastSeverityDemo } from './demos/toast-severity.demo';
import { ToastPositionDemo } from './demos/toast-position.demo';
import { ToastMultipleDemo } from './demos/toast-multiple.demo';
import { ToastLifeDemo } from './demos/toast-life.demo';
import { ToastTemplateDemo } from './demos/toast-template.demo';
import { ToastHeadlessDemo } from './demos/toast-headless.demo';
import { ToastDuplicatesDemo } from './demos/toast-duplicates.demo';
import { ToastAccessibilityDemo } from './demos/toast-accessibility.demo';

import basicCode from './demos/toast-basic.demo.html?raw';
import severityCode from './demos/toast-severity.demo.html?raw';
import positionCode from './demos/toast-position.demo.html?raw';
import multipleCode from './demos/toast-multiple.demo.html?raw';
import lifeCode from './demos/toast-life.demo.html?raw';
import templateCode from './demos/toast-template.demo.html?raw';
import headlessCode from './demos/toast-headless.demo.html?raw';
import duplicatesCode from './demos/toast-duplicates.demo.html?raw';
import accessibilityCode from './demos/toast-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/toast.json';
import introContent from '../../../../content/docs/toast-intro.txt?raw';
import basicContent from '../../../../content/docs/toast-basic.txt?raw';
import severityContent from '../../../../content/docs/toast-severity.txt?raw';
import positionContent from '../../../../content/docs/toast-position.txt?raw';
import multipleContent from '../../../../content/docs/toast-multiple.txt?raw';
import lifeContent from '../../../../content/docs/toast-life.txt?raw';
import templateContent from '../../../../content/docs/toast-template.txt?raw';
import headlessContent from '../../../../content/docs/toast-headless.txt?raw';
import duplicatesContent from '../../../../content/docs/toast-duplicates.txt?raw';
import accessibilityContent from '../../../../content/docs/toast-accessibility.txt?raw';

const IMPORT_CODE = `import { ToastComponent, ToastService, type ToastCloseEvent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-severity', label: 'Severity' },
  { id: 'example-position', label: 'Position' },
  { id: 'example-multiple', label: 'Multiple' },
  { id: 'example-life', label: 'Life' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-headless', label: 'Headless' },
  { id: 'example-duplicates', label: 'Duplicates' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Toast — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Toast service docs: short-lived notifications in stacks per host and position, six severities, batches, lifetimes that pause on hover, templates, duplicate suppression and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-toast',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    ToastBasicDemo,
    ToastSeverityDemo,
    ToastPositionDemo,
    ToastMultipleDemo,
    ToastLifeDemo,
    ToastTemplateDemo,
    ToastHeadlessDemo,
    ToastDuplicatesDemo,
    ToastAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Toast" slug="toast" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">
        Import
      </h2>
      <app-code-block [code]="importCode" />

      <h2
        id="example-basic"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Basic
      </h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-toast-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-severity"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Severity
      </h2>
      <app-prose class="block" [content]="severityContent" />
      <div class="mt-4"><app-toast-severity-demo /></div>
      <div class="mt-3"><app-code-block [code]="severityCode" /></div>

      <h2
        id="example-position"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Position
      </h2>
      <app-prose class="block" [content]="positionContent" />
      <div class="mt-4"><app-toast-position-demo /></div>
      <div class="mt-3"><app-code-block [code]="positionCode" /></div>

      <h2
        id="example-multiple"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Multiple
      </h2>
      <app-prose class="block" [content]="multipleContent" />
      <div class="mt-4"><app-toast-multiple-demo /></div>
      <div class="mt-3"><app-code-block [code]="multipleCode" /></div>

      <h2
        id="example-life"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Life
      </h2>
      <app-prose class="block" [content]="lifeContent" />
      <div class="mt-4"><app-toast-life-demo /></div>
      <div class="mt-3"><app-code-block [code]="lifeCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-toast-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-headless"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Headless
      </h2>
      <app-prose class="block" [content]="headlessContent" />
      <div class="mt-4"><app-toast-headless-demo /></div>
      <div class="mt-3"><app-code-block [code]="headlessCode" /></div>

      <h2
        id="example-duplicates"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Duplicates
      </h2>
      <app-prose class="block" [content]="duplicatesContent" />
      <div class="mt-4"><app-toast-duplicates-demo /></div>
      <div class="mt-3"><app-code-block [code]="duplicatesCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-toast-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsToast {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly severityContent = severityContent;
  protected readonly severityCode = severityCode;
  protected readonly positionContent = positionContent;
  protected readonly positionCode = positionCode;
  protected readonly multipleContent = multipleContent;
  protected readonly multipleCode = multipleCode;
  protected readonly lifeContent = lifeContent;
  protected readonly lifeCode = lifeCode;
  protected readonly templateContent = templateContent;
  protected readonly templateCode = templateCode;
  protected readonly headlessContent = headlessContent;
  protected readonly headlessCode = headlessCode;
  protected readonly duplicatesContent = duplicatesContent;
  protected readonly duplicatesCode = duplicatesCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
