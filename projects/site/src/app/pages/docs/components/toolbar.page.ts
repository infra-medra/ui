import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { ToolbarBasicDemo } from './demos/toolbar-basic.demo';
import { ToolbarCustomDemo } from './demos/toolbar-custom.demo';
import { ToolbarAccessibilityDemo } from './demos/toolbar-accessibility.demo';

import basicCode from './demos/toolbar-basic.demo.html?raw';
import customCode from './demos/toolbar-custom.demo.html?raw';
import accessibilityCode from './demos/toolbar-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/toolbar.json';
import introContent from '../../../../content/docs/toolbar-intro.txt?raw';
import basicContent from '../../../../content/docs/toolbar-basic.txt?raw';
import customContent from '../../../../content/docs/toolbar-custom.txt?raw';
import accessibilityContent from '../../../../content/docs/toolbar-accessibility.txt?raw';

const IMPORT_CODE = `import { ToolbarCenterDirective, ToolbarComponent, ToolbarEndDirective, ToolbarStartDirective } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-custom', label: 'Custom' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Toolbar — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Toolbar component docs: a bar with start, centre and end regions for buttons, fields and other controls, with custom styling and an accessible name.',
    },
  ],
};

@Component({
  selector: 'app-docs-toolbar',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    ToolbarBasicDemo,
    ToolbarCustomDemo,
    ToolbarAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Toolbar" slug="toolbar" [examples]="examples">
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
      <div class="mt-4"><app-toolbar-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-custom"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Custom
      </h2>
      <app-prose class="block" [content]="customContent" />
      <div class="mt-4"><app-toolbar-custom-demo /></div>
      <div class="mt-3"><app-code-block [code]="customCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-toolbar-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsToolbar {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly customContent = customContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly basicCode = basicCode;
  protected readonly customCode = customCode;
  protected readonly accessibilityCode = accessibilityCode;
  protected readonly apiEntries = apiEntries as ApiEntry[];
}
