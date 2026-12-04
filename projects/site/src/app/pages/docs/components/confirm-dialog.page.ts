import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { ConfirmDialogBasicDemo } from './demos/confirm-dialog-basic.demo';
import { ConfirmDialogPositionDemo } from './demos/confirm-dialog-position.demo';
import { ConfirmDialogTemplateDemo } from './demos/confirm-dialog-template.demo';
import { ConfirmDialogHeadlessDemo } from './demos/confirm-dialog-headless.demo';
import { ConfirmDialogDeclarativeDemo } from './demos/confirm-dialog-declarative.demo';
import { ConfirmDialogBehaviorDemo } from './demos/confirm-dialog-behavior.demo';
import { ConfirmDialogDraggableDemo } from './demos/confirm-dialog-draggable.demo';
import { ConfirmDialogAccessibilityDemo } from './demos/confirm-dialog-accessibility.demo';

import basicCode from './demos/confirm-dialog-basic.demo.html?raw';
import positionCode from './demos/confirm-dialog-position.demo.html?raw';
import templateCode from './demos/confirm-dialog-template.demo.html?raw';
import headlessCode from './demos/confirm-dialog-headless.demo.html?raw';
import declarativeCode from './demos/confirm-dialog-declarative.demo.html?raw';
import behaviorCode from './demos/confirm-dialog-behavior.demo.html?raw';
import draggableCode from './demos/confirm-dialog-draggable.demo.html?raw';
import accessibilityCode from './demos/confirm-dialog-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/confirm-dialog.json';
import introContent from '../../../../content/docs/confirm-dialog-intro.txt?raw';
import basicContent from '../../../../content/docs/confirm-dialog-basic.txt?raw';
import positionContent from '../../../../content/docs/confirm-dialog-position.txt?raw';
import templateContent from '../../../../content/docs/confirm-dialog-template.txt?raw';
import headlessContent from '../../../../content/docs/confirm-dialog-headless.txt?raw';
import declarativeContent from '../../../../content/docs/confirm-dialog-declarative.txt?raw';
import behaviorContent from '../../../../content/docs/confirm-dialog-behavior.txt?raw';
import draggableContent from '../../../../content/docs/confirm-dialog-draggable.txt?raw';
import accessibilityContent from '../../../../content/docs/confirm-dialog-accessibility.txt?raw';

const IMPORT_CODE = `import { ConfirmDialogComponent, ConfirmDialogService, type ConfirmDialogOptions } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-position', label: 'Position' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-headless', label: 'Headless' },
  { id: 'example-declarative', label: 'Declarative' },
  { id: 'example-behavior', label: 'Behavior' },
  { id: 'example-draggable', label: 'Draggable' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'ConfirmDialog — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'ConfirmDialog docs: a modal Accept/Reject alert dialog opened from code or a declarative host, with positions, message and headless templates, button icons, non-dismissable confirmations, dragging and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-confirm-dialog',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    ConfirmDialogBasicDemo,
    ConfirmDialogPositionDemo,
    ConfirmDialogTemplateDemo,
    ConfirmDialogHeadlessDemo,
    ConfirmDialogDeclarativeDemo,
    ConfirmDialogBehaviorDemo,
    ConfirmDialogDraggableDemo,
    ConfirmDialogAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="ConfirmDialog" slug="confirm-dialog" [examples]="examples">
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
      <div class="mt-4"><app-confirm-dialog-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-position"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Position
      </h2>
      <app-prose class="block" [content]="positionContent" />
      <div class="mt-4"><app-confirm-dialog-position-demo /></div>
      <div class="mt-3"><app-code-block [code]="positionCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-confirm-dialog-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-headless"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Headless
      </h2>
      <app-prose class="block" [content]="headlessContent" />
      <div class="mt-4"><app-confirm-dialog-headless-demo /></div>
      <div class="mt-3"><app-code-block [code]="headlessCode" /></div>

      <h2
        id="example-declarative"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Declarative
      </h2>
      <app-prose class="block" [content]="declarativeContent" />
      <div class="mt-4"><app-confirm-dialog-declarative-demo /></div>
      <div class="mt-3"><app-code-block [code]="declarativeCode" /></div>

      <h2
        id="example-behavior"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Behavior
      </h2>
      <app-prose class="block" [content]="behaviorContent" />
      <div class="mt-4"><app-confirm-dialog-behavior-demo /></div>
      <div class="mt-3"><app-code-block [code]="behaviorCode" /></div>

      <h2
        id="example-draggable"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Draggable
      </h2>
      <app-prose class="block" [content]="draggableContent" />
      <div class="mt-4"><app-confirm-dialog-draggable-demo /></div>
      <div class="mt-3"><app-code-block [code]="draggableCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-confirm-dialog-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsConfirmDialog {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly positionContent = positionContent;
  protected readonly positionCode = positionCode;
  protected readonly templateContent = templateContent;
  protected readonly templateCode = templateCode;
  protected readonly headlessContent = headlessContent;
  protected readonly headlessCode = headlessCode;
  protected readonly declarativeContent = declarativeContent;
  protected readonly declarativeCode = declarativeCode;
  protected readonly behaviorContent = behaviorContent;
  protected readonly behaviorCode = behaviorCode;
  protected readonly draggableContent = draggableContent;
  protected readonly draggableCode = draggableCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
