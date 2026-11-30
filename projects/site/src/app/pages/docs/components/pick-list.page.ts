import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { PickListBasicDemo } from './demos/pick-list-basic.demo';
import { PickListDragDropDemo } from './demos/pick-list-drag-drop.demo';
import { PickListCheckboxDemo } from './demos/pick-list-checkbox.demo';
import { PickListMetaKeyDemo } from './demos/pick-list-meta-key.demo';
import { PickListFilterDemo } from './demos/pick-list-filter.demo';
import { PickListReorderDemo } from './demos/pick-list-reorder.demo';
import { PickListDisabledDemo } from './demos/pick-list-disabled.demo';
import { PickListTemplateDemo } from './demos/pick-list-template.demo';
import { PickListAccessibilityDemo } from './demos/pick-list-accessibility.demo';
import basicCode from './demos/pick-list-basic.demo.html?raw';
import dragDropCode from './demos/pick-list-drag-drop.demo.html?raw';
import checkboxCode from './demos/pick-list-checkbox.demo.html?raw';
import metaKeyCode from './demos/pick-list-meta-key.demo.html?raw';
import filterCode from './demos/pick-list-filter.demo.html?raw';
import reorderCode from './demos/pick-list-reorder.demo.html?raw';
import disabledCode from './demos/pick-list-disabled.demo.html?raw';
import templateCode from './demos/pick-list-template.demo.html?raw';
import accessibilityCode from './demos/pick-list-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/pick-list.json';
import introContent from '../../../../content/docs/pick-list-intro.txt?raw';
import basicContent from '../../../../content/docs/pick-list-basic.txt?raw';
import dragDropContent from '../../../../content/docs/pick-list-drag-drop.txt?raw';
import checkboxContent from '../../../../content/docs/pick-list-checkbox.txt?raw';
import metaKeyContent from '../../../../content/docs/pick-list-meta-key.txt?raw';
import filterContent from '../../../../content/docs/pick-list-filter.txt?raw';
import reorderContent from '../../../../content/docs/pick-list-reorder.txt?raw';
import disabledContent from '../../../../content/docs/pick-list-disabled.txt?raw';
import templateContent from '../../../../content/docs/pick-list-template.txt?raw';
import accessibilityContent from '../../../../content/docs/pick-list-accessibility.txt?raw';

const IMPORT_CODE = `import { PickListComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-drag-drop', label: 'Drag drop' },
  { id: 'example-checkbox', label: 'Checkbox' },
  { id: 'example-meta-key', label: 'Meta key' },
  { id: 'example-filter', label: 'Filter' },
  { id: 'example-reorder', label: 'Reorder' },
  { id: 'example-disabled', label: 'Disabled' },
  { id: 'example-template', label: 'Template' },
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
    PickListCheckboxDemo,
    PickListMetaKeyDemo,
    PickListFilterDemo,
    PickListReorderDemo,
    PickListDisabledDemo,
    PickListTemplateDemo,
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

      <h2 id="example-checkbox" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Checkbox</h2>
      <app-prose class="block" [content]="checkboxContent" />
      <div class="mt-4"><app-pick-list-checkbox-demo /></div>
      <div class="mt-3"><app-code-block [code]="checkboxCode" /></div>

      <h2 id="example-meta-key" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Meta key</h2>
      <app-prose class="block" [content]="metaKeyContent" />
      <div class="mt-4"><app-pick-list-meta-key-demo /></div>
      <div class="mt-3"><app-code-block [code]="metaKeyCode" /></div>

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

      <h2 id="example-template" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template</h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-pick-list-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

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
  protected readonly checkboxContent = checkboxContent;
  protected readonly checkboxCode = checkboxCode;
  protected readonly metaKeyContent = metaKeyContent;
  protected readonly metaKeyCode = metaKeyCode;
  protected readonly templateContent = templateContent;
  protected readonly templateCode = templateCode;
  protected readonly filterContent = filterContent;
  protected readonly filterCode = filterCode;
  protected readonly reorderContent = reorderContent;
  protected readonly reorderCode = reorderCode;
  protected readonly disabledContent = disabledContent;
  protected readonly disabledCode = disabledCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
