import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { BreadcrumbBasicDemo } from './demos/breadcrumb-basic.demo';
import { BreadcrumbHomeDemo } from './demos/breadcrumb-home.demo';
import { BreadcrumbSeparatorDemo } from './demos/breadcrumb-separator.demo';
import { BreadcrumbTemplateDemo } from './demos/breadcrumb-template.demo';
import { BreadcrumbRouterDemo } from './demos/breadcrumb-router.demo';
import { BreadcrumbCollapsedDemo } from './demos/breadcrumb-collapsed.demo';
import { BreadcrumbAccessibilityDemo } from './demos/breadcrumb-accessibility.demo';

import basicCode from './demos/breadcrumb-basic.demo.html?raw';
import homeCode from './demos/breadcrumb-home.demo.html?raw';
import separatorCode from './demos/breadcrumb-separator.demo.html?raw';
import templateCode from './demos/breadcrumb-template.demo.html?raw';
import routerCode from './demos/breadcrumb-router.demo.html?raw';
import collapsedCode from './demos/breadcrumb-collapsed.demo.html?raw';
import accessibilityCode from './demos/breadcrumb-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/breadcrumb.json';
import introContent from '../../../../content/docs/breadcrumb-intro.txt?raw';
import basicContent from '../../../../content/docs/breadcrumb-basic.txt?raw';
import homeContent from '../../../../content/docs/breadcrumb-home.txt?raw';
import separatorContent from '../../../../content/docs/breadcrumb-separator.txt?raw';
import templateContent from '../../../../content/docs/breadcrumb-template.txt?raw';
import routerContent from '../../../../content/docs/breadcrumb-router.txt?raw';
import collapsedContent from '../../../../content/docs/breadcrumb-collapsed.txt?raw';
import accessibilityContent from '../../../../content/docs/breadcrumb-accessibility.txt?raw';

const IMPORT_CODE = `import { BreadcrumbComponent, type BreadcrumbItem } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-home', label: 'Home' },
  { id: 'example-separator', label: 'Separator' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-router', label: 'Router' },
  { id: 'example-collapsed', label: 'Collapsed' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Breadcrumb — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Breadcrumb component docs: a navigation trail with a home item, custom separators and items, Router links, a collapsed trail and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-breadcrumb',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    BreadcrumbBasicDemo,
    BreadcrumbHomeDemo,
    BreadcrumbSeparatorDemo,
    BreadcrumbTemplateDemo,
    BreadcrumbRouterDemo,
    BreadcrumbCollapsedDemo,
    BreadcrumbAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Breadcrumb" slug="breadcrumb" [examples]="examples">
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
      <div class="mt-4"><app-breadcrumb-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-home"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Home
      </h2>
      <app-prose class="block" [content]="homeContent" />
      <div class="mt-4"><app-breadcrumb-home-demo /></div>
      <div class="mt-3"><app-code-block [code]="homeCode" /></div>

      <h2
        id="example-separator"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Separator
      </h2>
      <app-prose class="block" [content]="separatorContent" />
      <div class="mt-4"><app-breadcrumb-separator-demo /></div>
      <div class="mt-3"><app-code-block [code]="separatorCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-breadcrumb-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-router"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Router
      </h2>
      <app-prose class="block" [content]="routerContent" />
      <div class="mt-4"><app-breadcrumb-router-demo /></div>
      <div class="mt-3"><app-code-block [code]="routerCode" /></div>

      <h2
        id="example-collapsed"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Collapsed
      </h2>
      <app-prose class="block" [content]="collapsedContent" />
      <div class="mt-4"><app-breadcrumb-collapsed-demo /></div>
      <div class="mt-3"><app-code-block [code]="collapsedCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-breadcrumb-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsBreadcrumb {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly homeContent = homeContent;
  protected readonly homeCode = homeCode;
  protected readonly separatorContent = separatorContent;
  protected readonly separatorCode = separatorCode;
  protected readonly templateContent = templateContent;
  protected readonly templateCode = templateCode;
  protected readonly routerContent = routerContent;
  protected readonly routerCode = routerCode;
  protected readonly collapsedContent = collapsedContent;
  protected readonly collapsedCode = collapsedCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
