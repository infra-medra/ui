import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { BlockUiBasicDemo } from './demos/block-ui-basic.demo';
import { BlockUiTargetDemo } from './demos/block-ui-target.demo';
import { BlockUiFullScreenDemo } from './demos/block-ui-full-screen.demo';
import { BlockUiTemplateDemo } from './demos/block-ui-template.demo';
import { BlockUiAccessibilityDemo } from './demos/block-ui-accessibility.demo';

import basicCode from './demos/block-ui-basic.demo.html?raw';
import targetCode from './demos/block-ui-target.demo.html?raw';
import fullScreenCode from './demos/block-ui-full-screen.demo.html?raw';
import templateCode from './demos/block-ui-template.demo.html?raw';
import accessibilityCode from './demos/block-ui-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/block-ui.json';
import introContent from '../../../../content/docs/block-ui-intro.txt?raw';
import basicContent from '../../../../content/docs/block-ui-basic.txt?raw';
import targetContent from '../../../../content/docs/block-ui-target.txt?raw';
import fullScreenContent from '../../../../content/docs/block-ui-full-screen.txt?raw';
import templateContent from '../../../../content/docs/block-ui-template.txt?raw';
import accessibilityContent from '../../../../content/docs/block-ui-accessibility.txt?raw';

const IMPORT_CODE = `import { BlockUiComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-target', label: 'Target' },
  { id: 'example-full-screen', label: 'Full Screen' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'BlockUI — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'BlockUI component docs: block wrapped content, an external element or the whole page while work is in progress, with custom mask content and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-block-ui',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    BlockUiBasicDemo,
    BlockUiTargetDemo,
    BlockUiFullScreenDemo,
    BlockUiTemplateDemo,
    BlockUiAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="BlockUI" slug="block-ui" [examples]="examples">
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
      <div class="mt-4"><app-block-ui-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-target"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Target
      </h2>
      <app-prose class="block" [content]="targetContent" />
      <div class="mt-4"><app-block-ui-target-demo /></div>
      <div class="mt-3"><app-code-block [code]="targetCode" /></div>

      <h2
        id="example-full-screen"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Full Screen
      </h2>
      <app-prose class="block" [content]="fullScreenContent" />
      <div class="mt-4"><app-block-ui-full-screen-demo /></div>
      <div class="mt-3"><app-code-block [code]="fullScreenCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-block-ui-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-block-ui-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsBlockUi {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly targetContent = targetContent;
  protected readonly targetCode = targetCode;
  protected readonly fullScreenContent = fullScreenContent;
  protected readonly fullScreenCode = fullScreenCode;
  protected readonly templateContent = templateContent;
  protected readonly templateCode = templateCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
