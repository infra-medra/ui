import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { PickListBasicDemo } from './demos/pick-list-basic.demo';
import { PickListDragDropDemo } from './demos/pick-list-drag-drop.demo';
import { PickListFilterDemo } from './demos/pick-list-filter.demo';
import { PickListReorderDemo } from './demos/pick-list-reorder.demo';
import { PickListDisabledDemo } from './demos/pick-list-disabled.demo';
import { PickListAccessibilityDemo } from './demos/pick-list-accessibility.demo';
import basicCode from './demos/pick-list-basic.demo.html?raw';
import dragDropCode from './demos/pick-list-drag-drop.demo.html?raw';
import filterCode from './demos/pick-list-filter.demo.html?raw';
import reorderCode from './demos/pick-list-reorder.demo.html?raw';
import disabledCode from './demos/pick-list-disabled.demo.html?raw';
import accessibilityCode from './demos/pick-list-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/pick-list.json';
import introContent from '../../../../content/docs/pick-list-intro.txt?raw';
import basicContent from '../../../../content/docs/pick-list-basic.txt?raw';
import dragDropContent from '../../../../content/docs/pick-list-drag-drop.txt?raw';
import filterContent from '../../../../content/docs/pick-list-filter.txt?raw';
import reorderContent from '../../../../content/docs/pick-list-reorder.txt?raw';
import disabledContent from '../../../../content/docs/pick-list-disabled.txt?raw';
import accessibilityContent from '../../../../content/docs/pick-list-accessibility.txt?raw';

const IMPORT_CODE = `import { PickListComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-drag-drop', label: 'Drag drop' },
  { id: 'example-filter', label: 'Filter' },
  { id: 'example-reorder', label: 'Reorder' },
  { id: 'example-disabled', label: 'Disabled' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'PickList — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'PickList component docs: two lists with button and drag-and-drop transfer, field filtering, reordering, disabled states, keyboard range selection and accessibility notes.',
    },
  ],
};

@Component({
  selector: 'app-docs-pick-list',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    PickListBasicDemo,
    PickListDragDropDemo,
    PickListFilterDemo,
    PickListReorderDemo,
    PickListDisabledDemo,
    PickListAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="PickList" slug="pick-list" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-pick-list-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2 id="example-drag-drop" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Drag drop</h2>
      <app-prose class="block" [content]="dragDropContent" />
      <div class="mt-4"><app-pick-list-drag-drop-demo /></div>
      <div class="mt-3"><app-code-block [code]="dragDropCode" /></div>

      <h2 id="example-filter" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Filter</h2>
      <app-prose class="block" [content]="filterContent" />
      <div class="mt-4"><app-pick-list-filter-demo /></div>
      <div class="mt-3"><app-code-block [code]="filterCode" /></div>

      <h2 id="example-reorder" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Reorder</h2>
      <app-prose class="block" [content]="reorderContent" />
      <div class="mt-4"><app-pick-list-reorder-demo /></div>
      <div class="mt-3"><app-code-block [code]="reorderCode" /></div>

      <h2 id="example-disabled" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Disabled</h2>
      <app-prose class="block" [content]="disabledContent" />
      <div class="mt-4"><app-pick-list-disabled-demo /></div>
      <div class="mt-3"><app-code-block [code]="disabledCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-pick-list-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsPickList {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly dragDropContent = dragDropContent;
  protected readonly dragDropCode = dragDropCode;
  protected readonly filterContent = filterContent;
  protected readonly filterCode = filterCode;
  protected readonly reorderContent = reorderContent;
  protected readonly reorderCode = reorderCode;
  protected readonly disabledContent = disabledContent;
  protected readonly disabledCode = disabledCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
