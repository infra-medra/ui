import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { StepsBasicDemo } from './demos/steps-basic.demo';
import { StepsReadonlyDemo } from './demos/steps-readonly.demo';
import { StepsTemplateDemo } from './demos/steps-template.demo';
import { StepsRouterDemo } from './demos/steps-router.demo';
import { StepsItemClassDemo } from './demos/steps-item-class.demo';
import { StepsAccessibilityDemo } from './demos/steps-accessibility.demo';

import basicCode from './demos/steps-basic.demo.html?raw';
import readonlyCode from './demos/steps-readonly.demo.html?raw';
import templateCode from './demos/steps-template.demo.html?raw';
import routerCode from './demos/steps-router.demo.html?raw';
import itemClassCode from './demos/steps-item-class.demo.html?raw';
import accessibilityCode from './demos/steps-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/steps.json';
import introContent from '../../../../content/docs/steps-intro.txt?raw';
import basicContent from '../../../../content/docs/steps-basic.txt?raw';
import readonlyContent from '../../../../content/docs/steps-readonly.txt?raw';
import templateContent from '../../../../content/docs/steps-template.txt?raw';
import routerContent from '../../../../content/docs/steps-router.txt?raw';
import itemClassContent from '../../../../content/docs/steps-item-class.txt?raw';
import accessibilityContent from '../../../../content/docs/steps-accessibility.txt?raw';

const IMPORT_CODE = `import { StepsComponent, type StepItem } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-readonly', label: 'Read-only' },
  { id: 'example-template', label: 'Step template' },
  { id: 'example-router', label: 'Router' },
  { id: 'example-item-class', label: 'Item class' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Steps — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Steps component docs: a numbered progress indicator with selectable or read-only steps, custom step content, router links, per-step classes and keyboard access.',
    },
  ],
};

@Component({
  selector: 'app-docs-steps',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    StepsBasicDemo,
    StepsReadonlyDemo,
    StepsTemplateDemo,
    StepsRouterDemo,
    StepsItemClassDemo,
    StepsAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Steps" slug="steps" [examples]="examples">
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
      <div class="mt-4"><app-steps-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-readonly"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Read-only
      </h2>
      <app-prose class="block" [content]="readonlyContent" />
      <div class="mt-4"><app-steps-readonly-demo /></div>
      <div class="mt-3"><app-code-block [code]="readonlyCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Step template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-steps-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-router"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Router
      </h2>
      <app-prose class="block" [content]="routerContent" />
      <div class="mt-4"><app-steps-router-demo /></div>
      <div class="mt-3"><app-code-block [code]="routerCode" /></div>

      <h2
        id="example-item-class"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Item class
      </h2>
      <app-prose class="block" [content]="itemClassContent" />
      <div class="mt-4"><app-steps-item-class-demo /></div>
      <div class="mt-3"><app-code-block [code]="itemClassCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-steps-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsSteps {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly readonlyContent = readonlyContent;
  protected readonly readonlyCode = readonlyCode;
  protected readonly templateContent = templateContent;
  protected readonly templateCode = templateCode;
  protected readonly routerContent = routerContent;
  protected readonly routerCode = routerCode;
  protected readonly itemClassContent = itemClassContent;
  protected readonly itemClassCode = itemClassCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
