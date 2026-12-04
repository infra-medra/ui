import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { DockBasicDemo } from './demos/dock-basic.demo';
import { DockVerticalDemo } from './demos/dock-vertical.demo';
import { DockTemplateDemo } from './demos/dock-template.demo';
import { DockRouterDemo } from './demos/dock-router.demo';
import { DockAccessibilityDemo } from './demos/dock-accessibility.demo';

import basicCode from './demos/dock-basic.demo.html?raw';
import verticalCode from './demos/dock-vertical.demo.html?raw';
import templateCode from './demos/dock-template.demo.html?raw';
import routerCode from './demos/dock-router.demo.html?raw';
import accessibilityCode from './demos/dock-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/dock.json';
import introContent from '../../../../content/docs/dock-intro.txt?raw';
import basicContent from '../../../../content/docs/dock-basic.txt?raw';
import verticalContent from '../../../../content/docs/dock-vertical.txt?raw';
import templateContent from '../../../../content/docs/dock-template.txt?raw';
import routerContent from '../../../../content/docs/dock-router.txt?raw';
import accessibilityContent from '../../../../content/docs/dock-accessibility.txt?raw';

const IMPORT_CODE = `import { DockComponent, type MenuItem } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-vertical', label: 'Vertical' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-router', label: 'Router' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Dock — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Dock component docs: a bar of app launchers that magnify near the pointer, on any screen edge, with custom item content, router links and keyboard access.',
    },
  ],
};

@Component({
  selector: 'app-docs-dock',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    DockBasicDemo,
    DockVerticalDemo,
    DockTemplateDemo,
    DockRouterDemo,
    DockAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Dock" slug="dock" [examples]="examples">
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
      <div class="mt-4"><app-dock-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-vertical"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Vertical
      </h2>
      <app-prose class="block" [content]="verticalContent" />
      <div class="mt-4"><app-dock-vertical-demo /></div>
      <div class="mt-3"><app-code-block [code]="verticalCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-dock-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-router"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Router
      </h2>
      <app-prose class="block" [content]="routerContent" />
      <div class="mt-4"><app-dock-router-demo /></div>
      <div class="mt-3"><app-code-block [code]="routerCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-dock-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsDock {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly verticalContent = verticalContent;
  protected readonly templateContent = templateContent;
  protected readonly routerContent = routerContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicCode = basicCode;
  protected readonly verticalCode = verticalCode;
  protected readonly templateCode = templateCode;
  protected readonly routerCode = routerCode;
  protected readonly accessibilityCode = accessibilityCode;
}
