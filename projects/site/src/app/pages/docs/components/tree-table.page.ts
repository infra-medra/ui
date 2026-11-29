import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { TreeTableBasicDemo } from './demos/tree-table-basic.demo';
import { TreeTableDynamicColumnsDemo } from './demos/tree-table-dynamic-columns.demo';
import { TreeTableTemplateDemo } from './demos/tree-table-template.demo';
import { TreeTableControlledDemo } from './demos/tree-table-controlled.demo';
import { TreeTablePaginatorDemo } from './demos/tree-table-paginator.demo';
import { TreeTableSortDemo } from './demos/tree-table-sort.demo';
import { TreeTableSelectionDemo } from './demos/tree-table-selection.demo';
import { TreeTableColumnResizeDemo } from './demos/tree-table-column-resize.demo';
import { TreeTableResizableVirtualScrollDemo } from './demos/tree-table-resizable-virtual-scroll.demo';
import { TreeTableEditFrozenDemo } from './demos/tree-table-edit-frozen.demo';
import { TreeTableFrozenColumnsDemo } from './demos/tree-table-frozen-columns.demo';
import { TreeTableEmptyStateDemo } from './demos/tree-table-empty-state.demo';
import { TreeTableAccessibilityDemo } from './demos/tree-table-accessibility.demo';

import treeTableBasicCode from './demos/tree-table-basic.demo.html?raw';
import treeTableDynamicColumnsCode from './demos/tree-table-dynamic-columns.demo.html?raw';
import treeTableTemplateCode from './demos/tree-table-template.demo.html?raw';
import treeTableControlledCode from './demos/tree-table-controlled.demo.html?raw';
import treeTablePaginatorCode from './demos/tree-table-paginator.demo.html?raw';
import treeTableSortCode from './demos/tree-table-sort.demo.html?raw';
import treeTableSelectionCode from './demos/tree-table-selection.demo.html?raw';
import treeTableColumnResizeCode from './demos/tree-table-column-resize.demo.html?raw';
import treeTableResizableVirtualScrollCode from './demos/tree-table-resizable-virtual-scroll.demo.html?raw';
import treeTableEditFrozenCode from './demos/tree-table-edit-frozen.demo.html?raw';
import treeTableFrozenColumnsCode from './demos/tree-table-frozen-columns.demo.html?raw';
import treeTableEmptyStateCode from './demos/tree-table-empty-state.demo.html?raw';
import treeTableAccessibilityCode from './demos/tree-table-accessibility.demo.html?raw';

import apiEntries from '../../../../content/api/tree-table.json';
import introContent from '../../../../content/docs/tree-table-intro.txt?raw';
import basicContent from '../../../../content/docs/tree-table-basic.txt?raw';
import dynamicColumnsContent from '../../../../content/docs/tree-table-dynamic-columns.txt?raw';
import templateContent from '../../../../content/docs/tree-table-template.txt?raw';
import controlledContent from '../../../../content/docs/tree-table-controlled.txt?raw';
import paginatorContent from '../../../../content/docs/tree-table-paginator.txt?raw';
import sortContent from '../../../../content/docs/tree-table-sort.txt?raw';
import selectionContent from '../../../../content/docs/tree-table-selection.txt?raw';
import columnResizeContent from '../../../../content/docs/tree-table-column-resize.txt?raw';
import resizableVirtualScrollContent from '../../../../content/docs/tree-table-resizable-virtual-scroll.txt?raw';
import editFrozenContent from '../../../../content/docs/tree-table-edit-frozen.txt?raw';
import frozenColumnsContent from '../../../../content/docs/tree-table-frozen-columns.txt?raw';
import emptyStateContent from '../../../../content/docs/tree-table-empty-state.txt?raw';
import accessibilityContent from '../../../../content/docs/tree-table-accessibility.txt?raw';

const IMPORT_CODE = `import { TreeTableComponent, TableColumnComponent, type TreeTableNode } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-dynamic-columns', label: 'Dynamic Columns' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-controlled', label: 'Controlled' },
  { id: 'example-paginator', label: 'Paginator' },
  { id: 'example-sort', label: 'Sort' },
  { id: 'example-selection', label: 'Selection' },
  { id: 'example-column-resize', label: 'Column Resize' },
  { id: 'example-virtual-scroll', label: 'Virtual Scroll' },
  { id: 'example-cell-edit', label: 'Cell Edit' },
  { id: 'example-frozen-columns', label: 'Frozen Columns' },
  { id: 'example-empty-state', label: 'Empty State' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'TreeTable — MedraUi',
  meta: [
    {
      name: 'description',
      content: "TreeTable component docs: DataTable's content-projected column model applied to hierarchical, expandable rows with sorting, pagination, selection, editing, frozen columns, and virtual scroll.",
    },
  ],
};

@Component({
  selector: 'app-docs-tree-table',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    TreeTableBasicDemo,
    TreeTableDynamicColumnsDemo,
    TreeTableTemplateDemo,
    TreeTableControlledDemo,
    TreeTablePaginatorDemo,
    TreeTableSortDemo,
    TreeTableSelectionDemo,
    TreeTableColumnResizeDemo,
    TreeTableResizableVirtualScrollDemo,
    TreeTableEditFrozenDemo,
    TreeTableFrozenColumnsDemo,
    TreeTableEmptyStateDemo,
    TreeTableAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="TreeTable" slug="tree-table" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-tree-table-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeTableBasicCode" /></div>

      <h2 id="example-dynamic-columns" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Dynamic Columns</h2>
      <app-prose class="block" [content]="dynamicColumnsContent" />
      <div class="mt-4"><app-tree-table-dynamic-columns-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeTableDynamicColumnsCode" /></div>

      <h2 id="example-template" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template</h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-tree-table-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeTableTemplateCode" /></div>

      <h2 id="example-controlled" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Controlled</h2>
      <app-prose class="block" [content]="controlledContent" />
      <div class="mt-4"><app-tree-table-controlled-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeTableControlledCode" /></div>

      <h2 id="example-paginator" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Paginator</h2>
      <app-prose class="block" [content]="paginatorContent" />
      <div class="mt-4"><app-tree-table-paginator-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeTablePaginatorCode" /></div>

      <h2 id="example-sort" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Sort</h2>
      <app-prose class="block" [content]="sortContent" />
      <div class="mt-4"><app-tree-table-sort-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeTableSortCode" /></div>

      <h2 id="example-selection" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Selection</h2>
      <app-prose class="block" [content]="selectionContent" />
      <div class="mt-4"><app-tree-table-selection-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeTableSelectionCode" /></div>

      <h2 id="example-column-resize" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Column Resize</h2>
      <app-prose class="block" [content]="columnResizeContent" />
      <div class="mt-4"><app-tree-table-column-resize-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeTableColumnResizeCode" /></div>

      <h2 id="example-virtual-scroll" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Virtual Scroll</h2>
      <app-prose class="block" [content]="resizableVirtualScrollContent" />
      <div class="mt-4"><app-tree-table-resizable-virtual-scroll-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeTableResizableVirtualScrollCode" /></div>

      <h2 id="example-cell-edit" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Cell Edit</h2>
      <app-prose class="block" [content]="editFrozenContent" />
      <div class="mt-4"><app-tree-table-edit-frozen-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeTableEditFrozenCode" /></div>

      <h2 id="example-frozen-columns" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Frozen Columns</h2>
      <app-prose class="block" [content]="frozenColumnsContent" />
      <div class="mt-4"><app-tree-table-frozen-columns-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeTableFrozenColumnsCode" /></div>

      <h2 id="example-empty-state" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Empty State</h2>
      <app-prose class="block" [content]="emptyStateContent" />
      <div class="mt-4"><app-tree-table-empty-state-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeTableEmptyStateCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-tree-table-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="treeTableAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsTreeTable {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly dynamicColumnsContent = dynamicColumnsContent;
  protected readonly templateContent = templateContent;
  protected readonly controlledContent = controlledContent;
  protected readonly paginatorContent = paginatorContent;
  protected readonly sortContent = sortContent;
  protected readonly selectionContent = selectionContent;
  protected readonly columnResizeContent = columnResizeContent;
  protected readonly resizableVirtualScrollContent = resizableVirtualScrollContent;
  protected readonly editFrozenContent = editFrozenContent;
  protected readonly frozenColumnsContent = frozenColumnsContent;
  protected readonly emptyStateContent = emptyStateContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly treeTableBasicCode = treeTableBasicCode;
  protected readonly treeTableDynamicColumnsCode = treeTableDynamicColumnsCode;
  protected readonly treeTableTemplateCode = treeTableTemplateCode;
  protected readonly treeTableControlledCode = treeTableControlledCode;
  protected readonly treeTablePaginatorCode = treeTablePaginatorCode;
  protected readonly treeTableSortCode = treeTableSortCode;
  protected readonly treeTableSelectionCode = treeTableSelectionCode;
  protected readonly treeTableColumnResizeCode = treeTableColumnResizeCode;
  protected readonly treeTableResizableVirtualScrollCode = treeTableResizableVirtualScrollCode;
  protected readonly treeTableEditFrozenCode = treeTableEditFrozenCode;
  protected readonly treeTableFrozenColumnsCode = treeTableFrozenColumnsCode;
  protected readonly treeTableEmptyStateCode = treeTableEmptyStateCode;
  protected readonly treeTableAccessibilityCode = treeTableAccessibilityCode;
}
