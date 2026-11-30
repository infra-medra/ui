import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { OrderListBasicDemo } from './demos/order-list-basic.demo';
import { OrderListDragDropDemo } from './demos/order-list-drag-drop.demo';
import { OrderListFilterDemo } from './demos/order-list-filter.demo';
import { OrderListDisabledDemo } from './demos/order-list-disabled.demo';
import { OrderListAccessibilityDemo } from './demos/order-list-accessibility.demo';
import basicCode from './demos/order-list-basic.demo.html?raw';
import dragDropCode from './demos/order-list-drag-drop.demo.html?raw';
import filterCode from './demos/order-list-filter.demo.html?raw';
import disabledCode from './demos/order-list-disabled.demo.html?raw';
import accessibilityCode from './demos/order-list-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/order-list.json';
import introContent from '../../../../content/docs/order-list-intro.txt?raw';
import basicContent from '../../../../content/docs/order-list-basic.txt?raw';
import dragDropContent from '../../../../content/docs/order-list-drag-drop.txt?raw';
import filterContent from '../../../../content/docs/order-list-filter.txt?raw';
import disabledContent from '../../../../content/docs/order-list-disabled.txt?raw';
import accessibilityContent from '../../../../content/docs/order-list-accessibility.txt?raw';

const IMPORT_CODE = `import { OrderListComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-drag-drop', label: 'Drag drop' },
  { id: 'example-filter', label: 'Filter' },
  { id: 'example-disabled', label: 'Disabled' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'OrderList — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'OrderList component docs: a single reorderable list with move buttons, drag and drop, field filtering, disabled states, keyboard range selection and accessibility notes.',
    },
  ],
};

@Component({
  selector: 'app-docs-order-list',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    OrderListBasicDemo,
    OrderListDragDropDemo,
    OrderListFilterDemo,
    OrderListDisabledDemo,
    OrderListAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="OrderList" slug="order-list" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-order-list-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2 id="example-drag-drop" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Drag drop</h2>
      <app-prose class="block" [content]="dragDropContent" />
      <div class="mt-4"><app-order-list-drag-drop-demo /></div>
      <div class="mt-3"><app-code-block [code]="dragDropCode" /></div>

      <h2 id="example-filter" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Filter</h2>
      <app-prose class="block" [content]="filterContent" />
      <div class="mt-4"><app-order-list-filter-demo /></div>
      <div class="mt-3"><app-code-block [code]="filterCode" /></div>

      <h2 id="example-disabled" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Disabled</h2>
      <app-prose class="block" [content]="disabledContent" />
      <div class="mt-4"><app-order-list-disabled-demo /></div>
      <div class="mt-3"><app-code-block [code]="disabledCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-order-list-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsOrderList {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly dragDropContent = dragDropContent;
  protected readonly filterContent = filterContent;
  protected readonly disabledContent = disabledContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly basicCode = basicCode;
  protected readonly dragDropCode = dragDropCode;
  protected readonly filterCode = filterCode;
  protected readonly disabledCode = disabledCode;
  protected readonly accessibilityCode = accessibilityCode;
  protected readonly apiEntries = apiEntries as ApiEntry[];
}
