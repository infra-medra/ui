import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { ConfirmPopupBasicDemo } from './demos/confirm-popup-basic.demo';
import { ConfirmPopupTemplateDemo } from './demos/confirm-popup-template.demo';
import { ConfirmPopupHeadlessDemo } from './demos/confirm-popup-headless.demo';
import { ConfirmPopupDeclarativeDemo } from './demos/confirm-popup-declarative.demo';
import { ConfirmPopupFocusDemo } from './demos/confirm-popup-focus.demo';
import { ConfirmPopupBehaviorDemo } from './demos/confirm-popup-behavior.demo';
import { ConfirmPopupAccessibilityDemo } from './demos/confirm-popup-accessibility.demo';

import basicCode from './demos/confirm-popup-basic.demo.html?raw';
import templateCode from './demos/confirm-popup-template.demo.html?raw';
import headlessCode from './demos/confirm-popup-headless.demo.html?raw';
import declarativeCode from './demos/confirm-popup-declarative.demo.html?raw';
import focusCode from './demos/confirm-popup-focus.demo.html?raw';
import behaviorCode from './demos/confirm-popup-behavior.demo.html?raw';
import accessibilityCode from './demos/confirm-popup-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/confirm-popup.json';
import introContent from '../../../../content/docs/confirm-popup-intro.txt?raw';
import basicContent from '../../../../content/docs/confirm-popup-basic.txt?raw';
import templateContent from '../../../../content/docs/confirm-popup-template.txt?raw';
import headlessContent from '../../../../content/docs/confirm-popup-headless.txt?raw';
import declarativeContent from '../../../../content/docs/confirm-popup-declarative.txt?raw';
import focusContent from '../../../../content/docs/confirm-popup-focus.txt?raw';
import behaviorContent from '../../../../content/docs/confirm-popup-behavior.txt?raw';
import accessibilityContent from '../../../../content/docs/confirm-popup-accessibility.txt?raw';

const IMPORT_CODE = `import { ConfirmPopupComponent, ConfirmPopupService, type ConfirmPopupOptions } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-headless', label: 'Headless' },
  { id: 'example-declarative', label: 'Declarative' },
  { id: 'example-focus', label: 'Focus' },
  { id: 'example-behavior', label: 'Behavior' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'ConfirmPopup — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'ConfirmPopup docs: an Accept/Reject alert dialog anchored to its trigger, opened from code or a declarative host, with content and headless templates, button icons, focus control, Escape handling and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-confirm-popup',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    ConfirmPopupBasicDemo,
    ConfirmPopupTemplateDemo,
    ConfirmPopupHeadlessDemo,
    ConfirmPopupDeclarativeDemo,
    ConfirmPopupFocusDemo,
    ConfirmPopupBehaviorDemo,
    ConfirmPopupAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="ConfirmPopup" slug="confirm-popup" [examples]="examples">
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
      <div class="mt-4"><app-confirm-popup-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-confirm-popup-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-headless"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Headless
      </h2>
      <app-prose class="block" [content]="headlessContent" />
      <div class="mt-4"><app-confirm-popup-headless-demo /></div>
      <div class="mt-3"><app-code-block [code]="headlessCode" /></div>

      <h2
        id="example-declarative"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Declarative
      </h2>
      <app-prose class="block" [content]="declarativeContent" />
      <div class="mt-4"><app-confirm-popup-declarative-demo /></div>
      <div class="mt-3"><app-code-block [code]="declarativeCode" /></div>

      <h2
        id="example-focus"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Focus
      </h2>
      <app-prose class="block" [content]="focusContent" />
      <div class="mt-4"><app-confirm-popup-focus-demo /></div>
      <div class="mt-3"><app-code-block [code]="focusCode" /></div>

      <h2
        id="example-behavior"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Behavior
      </h2>
      <app-prose class="block" [content]="behaviorContent" />
      <div class="mt-4"><app-confirm-popup-behavior-demo /></div>
      <div class="mt-3"><app-code-block [code]="behaviorCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-confirm-popup-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsConfirmPopup {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly templateContent = templateContent;
  protected readonly templateCode = templateCode;
  protected readonly headlessContent = headlessContent;
  protected readonly headlessCode = headlessCode;
  protected readonly declarativeContent = declarativeContent;
  protected readonly declarativeCode = declarativeCode;
  protected readonly focusContent = focusContent;
  protected readonly focusCode = focusCode;
  protected readonly behaviorContent = behaviorContent;
  protected readonly behaviorCode = behaviorCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
