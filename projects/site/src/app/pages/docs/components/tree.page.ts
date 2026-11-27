import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { TreeBasicDemo } from './demos/tree-basic.demo';
import { TreeControlledDemo } from './demos/tree-controlled.demo';
import { TreeSingleDemo } from './demos/tree-single.demo';
import { TreeMultipleDemo } from './demos/tree-multiple.demo';
import { TreeCheckboxDemo } from './demos/tree-checkbox.demo';
import { TreeNodeTemplateDemo } from './demos/tree-node-template.demo';
import { TreeFilterDemo } from './demos/tree-filter.demo';
import { TreeFilterVirtualScrollDemo } from './demos/tree-filter-virtual-scroll.demo';
import { TreeLazyDemo } from './demos/tree-lazy.demo';
import { TreeDragdropDemo } from './demos/tree-dragdrop.demo';
import { TreeEventsDemo } from './demos/tree-events.demo';
import { TreeAccessibilityDemo } from './demos/tree-accessibility.demo';

import treeBasicCode from './demos/tree-basic.demo.html?raw';
import treeControlledCode from './demos/tree-controlled.demo.html?raw';
import treeSingleCode from './demos/tree-single.demo.html?raw';
import treeMultipleCode from './demos/tree-multiple.demo.html?raw';
import treeCheckboxCode from './demos/tree-checkbox.demo.html?raw';
import treeNodeTemplateCode from './demos/tree-node-template.demo.html?raw';
import treeFilterCode from './demos/tree-filter.demo.html?raw';
import treeFilterVirtualScrollCode from './demos/tree-filter-virtual-scroll.demo.html?raw';
import treeLazyCode from './demos/tree-lazy.demo.html?raw';
import treeDragdropCode from './demos/tree-dragdrop.demo.html?raw';
import treeEventsCode from './demos/tree-events.demo.html?raw';
import treeAccessibilityCode from './demos/tree-accessibility.demo.html?raw';

import apiEntries from '../../../../content/api/tree.json';
import introContent from '../../../../content/docs/tree-intro.txt?raw';
import basicContent from '../../../../content/docs/tree-basic.txt?raw';
import controlledContent from '../../../../content/docs/tree-controlled.txt?raw';
import singleContent from '../../../../content/docs/tree-single.txt?raw';
import multipleContent from '../../../../content/docs/tree-multiple.txt?raw';
import checkboxContent from '../../../../content/docs/tree-checkbox.txt?raw';
import nodeTemplateContent from '../../../../content/docs/tree-node-template.txt?raw';
import filterContent from '../../../../content/docs/tree-filter.txt?raw';
import filterVirtualScrollContent from '../../../../content/docs/tree-filter-virtual-scroll.txt?raw';
import lazyContent from '../../../../content/docs/tree-lazy.txt?raw';
import dragdropContent from '../../../../content/docs/tree-dragdrop.txt?raw';
import eventsContent from '../../../../content/docs/tree-events.txt?raw';
import accessibilityContent from '../../../../content/docs/tree-accessibility.txt?raw';

const IMPORT_CODE = `import { TreeComponent, type TreeNode } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-controlled', label: 'Controlled' },
  { id: 'example-single', label: 'Single' },
  { id: 'example-multiple', label: 'Multiple' },
  { id: 'example-checkbox', label: 'Checkbox' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-filter', label: 'Filter' },
  { id: 'example-virtual-scroll', label: 'Virtual Scroll' },
  { id: 'example-lazy', label: 'Lazy' },
  { id: 'example-dragdrop', label: 'DragDrop' },
  { id: 'example-events', label: 'Events' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Tree — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'Tree component docs: a vertically indented hierarchy with single, multiple, and checkbox selection modes, templates, virtual scroll, lazy loading, and drag-and-drop.',
    },
  ],
};

@Component({
  selector: 'app-docs-tree',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    TreeBasicDemo,
    TreeControlledDemo,
    TreeSingleDemo,
    TreeMultipleDemo,
    TreeCheckboxDemo,
    TreeNodeTemplateDemo,
    TreeFilterDemo,
    TreeFilterVirtualScrollDemo,
    TreeLazyDemo,
    TreeDragdropDemo,
    TreeEventsDemo,
    TreeAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Tree" slug="tree" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-tree-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeBasicCode" /></div>

      <h2 id="example-controlled" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Controlled</h2>
      <app-prose class="block" [content]="controlledContent" />
      <div class="mt-4"><app-tree-controlled-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeControlledCode" /></div>

      <h2 id="example-single" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Single</h2>
      <app-prose class="block" [content]="singleContent" />
      <div class="mt-4"><app-tree-single-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeSingleCode" /></div>

      <h2 id="example-multiple" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Multiple</h2>
      <app-prose class="block" [content]="multipleContent" />
      <div class="mt-4"><app-tree-multiple-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeMultipleCode" /></div>

      <h2 id="example-checkbox" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Checkbox</h2>
      <app-prose class="block" [content]="checkboxContent" />
      <div class="mt-4"><app-tree-checkbox-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeCheckboxCode" /></div>

      <h2 id="example-template" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template</h2>
      <app-prose class="block" [content]="nodeTemplateContent" />
      <div class="mt-4"><app-tree-node-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeNodeTemplateCode" /></div>

      <h2 id="example-filter" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Filter</h2>
      <app-prose class="block" [content]="filterContent" />
      <div class="mt-4"><app-tree-filter-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeFilterCode" /></div>

      <h2 id="example-virtual-scroll" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Virtual Scroll</h2>
      <app-prose class="block" [content]="filterVirtualScrollContent" />
      <div class="mt-4"><app-tree-filter-virtual-scroll-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeFilterVirtualScrollCode" /></div>

      <h2 id="example-lazy" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Lazy</h2>
      <app-prose class="block" [content]="lazyContent" />
      <div class="mt-4"><app-tree-lazy-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeLazyCode" /></div>

      <h2 id="example-dragdrop" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">DragDrop</h2>
      <app-prose class="block" [content]="dragdropContent" />
      <div class="mt-4"><app-tree-dragdrop-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeDragdropCode" /></div>

      <h2 id="example-events" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Events</h2>
      <app-prose class="block" [content]="eventsContent" />
      <div class="mt-4"><app-tree-events-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeEventsCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-tree-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsTree {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly controlledContent = controlledContent;
  protected readonly singleContent = singleContent;
  protected readonly multipleContent = multipleContent;
  protected readonly checkboxContent = checkboxContent;
  protected readonly nodeTemplateContent = nodeTemplateContent;
  protected readonly filterContent = filterContent;
  protected readonly filterVirtualScrollContent = filterVirtualScrollContent;
  protected readonly lazyContent = lazyContent;
  protected readonly dragdropContent = dragdropContent;
  protected readonly eventsContent = eventsContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly treeBasicCode = treeBasicCode;
  protected readonly treeControlledCode = treeControlledCode;
  protected readonly treeSingleCode = treeSingleCode;
  protected readonly treeMultipleCode = treeMultipleCode;
  protected readonly treeCheckboxCode = treeCheckboxCode;
  protected readonly treeNodeTemplateCode = treeNodeTemplateCode;
  protected readonly treeFilterCode = treeFilterCode;
  protected readonly treeFilterVirtualScrollCode = treeFilterVirtualScrollCode;
  protected readonly treeLazyCode = treeLazyCode;
  protected readonly treeDragdropCode = treeDragdropCode;
  protected readonly treeEventsCode = treeEventsCode;
  protected readonly treeAccessibilityCode = treeAccessibilityCode;
}
