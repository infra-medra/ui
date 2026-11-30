import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { DataViewBasicDemo } from './demos/data-view-basic.demo';
import { DataViewPaginationDemo } from './demos/data-view-pagination.demo';
import { DataViewSortingDemo } from './demos/data-view-sorting.demo';
import { DataViewLayoutDemo } from './demos/data-view-layout.demo';
import { DataViewLoadingDemo } from './demos/data-view-loading.demo';
import { DataViewTemplatesDemo } from './demos/data-view-templates.demo';
import { DataViewFilterDemo } from './demos/data-view-filter.demo';
import { DataViewLazyDemo } from './demos/data-view-lazy.demo';
import { DataViewAccessibilityDemo } from './demos/data-view-accessibility.demo';
import basicCode from './demos/data-view-basic.demo.html?raw';
import paginationCode from './demos/data-view-pagination.demo.html?raw';
import sortingCode from './demos/data-view-sorting.demo.html?raw';
import layoutCode from './demos/data-view-layout.demo.html?raw';
import loadingCode from './demos/data-view-loading.demo.html?raw';
import templatesCode from './demos/data-view-templates.demo.html?raw';
import filterCode from './demos/data-view-filter.demo.html?raw';
import lazyCode from './demos/data-view-lazy.demo.html?raw';
import accessibilityCode from './demos/data-view-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/data-view.json';
import introContent from '../../../../content/docs/data-view-intro.txt?raw';
import basicContent from '../../../../content/docs/data-view-basic.txt?raw';
import paginationContent from '../../../../content/docs/data-view-pagination.txt?raw';
import sortingContent from '../../../../content/docs/data-view-sorting.txt?raw';
import layoutContent from '../../../../content/docs/data-view-layout.txt?raw';
import loadingContent from '../../../../content/docs/data-view-loading.txt?raw';
import templatesContent from '../../../../content/docs/data-view-templates.txt?raw';
import filterContent from '../../../../content/docs/data-view-filter.txt?raw';
import lazyContent from '../../../../content/docs/data-view-lazy.txt?raw';
import accessibilityContent from '../../../../content/docs/data-view-accessibility.txt?raw';

const IMPORT_CODE = `import { DataViewComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-pagination', label: 'Pagination' },
  { id: 'example-sorting', label: 'Sorting' },
  { id: 'example-layout', label: 'Layout' },
  { id: 'example-loading', label: 'Loading' },
  { id: 'example-templates', label: 'Templates' },
  { id: 'example-filter', label: 'Filter' },
  { id: 'example-lazy', label: 'Lazy' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'DataView — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'DataView component docs: list and grid layouts with consumer templates, field sorting and search, pagination, loading states, lazy server-side mode and accessibility notes.',
    },
  ],
};

@Component({
  selector: 'app-docs-data-view',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    DataViewBasicDemo,
    DataViewPaginationDemo,
    DataViewSortingDemo,
    DataViewLayoutDemo,
    DataViewLoadingDemo,
    DataViewTemplatesDemo,
    DataViewFilterDemo,
    DataViewLazyDemo,
    DataViewAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="DataView" slug="data-view" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-data-view-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2 id="example-pagination" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Pagination</h2>
      <app-prose class="block" [content]="paginationContent" />
      <div class="mt-4"><app-data-view-pagination-demo /></div>
      <div class="mt-3"><app-code-block [code]="paginationCode" /></div>

      <h2 id="example-sorting" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Sorting</h2>
      <app-prose class="block" [content]="sortingContent" />
      <div class="mt-4"><app-data-view-sorting-demo /></div>
      <div class="mt-3"><app-code-block [code]="sortingCode" /></div>

      <h2 id="example-layout" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Layout</h2>
      <app-prose class="block" [content]="layoutContent" />
      <div class="mt-4"><app-data-view-layout-demo /></div>
      <div class="mt-3"><app-code-block [code]="layoutCode" /></div>

      <h2 id="example-loading" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Loading</h2>
      <app-prose class="block" [content]="loadingContent" />
      <div class="mt-4"><app-data-view-loading-demo /></div>
      <div class="mt-3"><app-code-block [code]="loadingCode" /></div>

      <h2 id="example-templates" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Templates</h2>
      <app-prose class="block" [content]="templatesContent" />
      <div class="mt-4"><app-data-view-templates-demo /></div>
      <div class="mt-3"><app-code-block [code]="templatesCode" /></div>

      <h2 id="example-filter" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Filter</h2>
      <app-prose class="block" [content]="filterContent" />
      <div class="mt-4"><app-data-view-filter-demo /></div>
      <div class="mt-3"><app-code-block [code]="filterCode" /></div>

      <h2 id="example-lazy" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Lazy</h2>
      <app-prose class="block" [content]="lazyContent" />
      <div class="mt-4"><app-data-view-lazy-demo /></div>
      <div class="mt-3"><app-code-block [code]="lazyCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-data-view-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsDataView {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly paginationContent = paginationContent;
  protected readonly paginationCode = paginationCode;
  protected readonly sortingContent = sortingContent;
  protected readonly sortingCode = sortingCode;
  protected readonly layoutContent = layoutContent;
  protected readonly layoutCode = layoutCode;
  protected readonly loadingContent = loadingContent;
  protected readonly loadingCode = loadingCode;
  protected readonly templatesContent = templatesContent;
  protected readonly templatesCode = templatesCode;
  protected readonly filterContent = filterContent;
  protected readonly filterCode = filterCode;
  protected readonly lazyContent = lazyContent;
  protected readonly lazyCode = lazyCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
