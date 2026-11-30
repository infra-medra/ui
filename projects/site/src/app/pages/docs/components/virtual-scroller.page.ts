import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { VirtualScrollerBasicDemo } from './demos/virtual-scroller-basic.demo';
import { VirtualScrollerHorizontalDemo } from './demos/virtual-scroller-horizontal.demo';
import { VirtualScrollerGridDemo } from './demos/virtual-scroller-grid.demo';
import { VirtualScrollerDelayDemo } from './demos/virtual-scroller-delay.demo';
import { VirtualScrollerLoadingDemo } from './demos/virtual-scroller-loading.demo';
import { VirtualScrollerLazyDemo } from './demos/virtual-scroller-lazy.demo';
import { VirtualScrollerInfiniteScrollDemo } from './demos/virtual-scroller-infinite-scroll.demo';
import { VirtualScrollerProgrammaticDemo } from './demos/virtual-scroller-programmatic.demo';
import { VirtualScrollerTemplateDemo } from './demos/virtual-scroller-template.demo';
import { VirtualScrollerAccessibilityDemo } from './demos/virtual-scroller-accessibility.demo';
import basicCode from './demos/virtual-scroller-basic.demo.html?raw';
import horizontalCode from './demos/virtual-scroller-horizontal.demo.html?raw';
import gridCode from './demos/virtual-scroller-grid.demo.html?raw';
import delayCode from './demos/virtual-scroller-delay.demo.html?raw';
import loadingCode from './demos/virtual-scroller-loading.demo.html?raw';
import lazyCode from './demos/virtual-scroller-lazy.demo.html?raw';
import infiniteScrollCode from './demos/virtual-scroller-infinite-scroll.demo.html?raw';
import programmaticCode from './demos/virtual-scroller-programmatic.demo.html?raw';
import templateCode from './demos/virtual-scroller-template.demo.html?raw';
import accessibilityCode from './demos/virtual-scroller-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/virtual-scroller.json';
import introContent from '../../../../content/docs/virtual-scroller-intro.txt?raw';
import basicContent from '../../../../content/docs/virtual-scroller-basic.txt?raw';
import horizontalContent from '../../../../content/docs/virtual-scroller-horizontal.txt?raw';
import gridContent from '../../../../content/docs/virtual-scroller-grid.txt?raw';
import delayContent from '../../../../content/docs/virtual-scroller-delay.txt?raw';
import loadingContent from '../../../../content/docs/virtual-scroller-loading.txt?raw';
import lazyContent from '../../../../content/docs/virtual-scroller-lazy.txt?raw';
import infiniteScrollContent from '../../../../content/docs/virtual-scroller-infinite-scroll.txt?raw';
import programmaticContent from '../../../../content/docs/virtual-scroller-programmatic.txt?raw';
import templateContent from '../../../../content/docs/virtual-scroller-template.txt?raw';
import accessibilityContent from '../../../../content/docs/virtual-scroller-accessibility.txt?raw';

const IMPORT_CODE = `import { VirtualScrollerComponent, type VirtualScrollerItemContext, type VirtualScrollerLazyLoadEvent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-horizontal', label: 'Horizontal' },
  { id: 'example-grid', label: 'Grid' },
  { id: 'example-delay', label: 'Delay' },
  { id: 'example-loading', label: 'Loading' },
  { id: 'example-lazy', label: 'Lazy' },
  { id: 'example-infinite-scroll', label: 'Infinite scroll' },
  { id: 'example-programmatic', label: 'Programmatic' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'VirtualScroller — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'VirtualScroller component docs: CDK-based virtual scrolling for long vertical and horizontal lists and grids, with loaders, scroll delay, placeholder lazy loading, infinite scroll, programmatic scrolling, rich item templates and list semantics for assistive technology.',
    },
  ],
};

@Component({
  selector: 'app-docs-virtual-scroller',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    VirtualScrollerBasicDemo,
    VirtualScrollerHorizontalDemo,
    VirtualScrollerGridDemo,
    VirtualScrollerDelayDemo,
    VirtualScrollerLoadingDemo,
    VirtualScrollerLazyDemo,
    VirtualScrollerInfiniteScrollDemo,
    VirtualScrollerProgrammaticDemo,
    VirtualScrollerTemplateDemo,
    VirtualScrollerAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="VirtualScroller" slug="virtual-scroller" [examples]="examples">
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
      <div class="mt-4"><app-virtual-scroller-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-horizontal"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Horizontal
      </h2>
      <app-prose class="block" [content]="horizontalContent" />
      <div class="mt-4"><app-virtual-scroller-horizontal-demo /></div>
      <div class="mt-3"><app-code-block [code]="horizontalCode" /></div>

      <h2
        id="example-grid"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Grid
      </h2>
      <app-prose class="block" [content]="gridContent" />
      <div class="mt-4"><app-virtual-scroller-grid-demo /></div>
      <div class="mt-3"><app-code-block [code]="gridCode" /></div>

      <h2
        id="example-delay"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Delay
      </h2>
      <app-prose class="block" [content]="delayContent" />
      <div class="mt-4"><app-virtual-scroller-delay-demo /></div>
      <div class="mt-3"><app-code-block [code]="delayCode" /></div>

      <h2
        id="example-loading"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Loading
      </h2>
      <app-prose class="block" [content]="loadingContent" />
      <div class="mt-4"><app-virtual-scroller-loading-demo /></div>
      <div class="mt-3"><app-code-block [code]="loadingCode" /></div>

      <h2
        id="example-lazy"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Lazy
      </h2>
      <app-prose class="block" [content]="lazyContent" />
      <div class="mt-4"><app-virtual-scroller-lazy-demo /></div>
      <div class="mt-3"><app-code-block [code]="lazyCode" /></div>

      <h2
        id="example-infinite-scroll"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Infinite scroll
      </h2>
      <app-prose class="block" [content]="infiniteScrollContent" />
      <div class="mt-4"><app-virtual-scroller-infinite-scroll-demo /></div>
      <div class="mt-3"><app-code-block [code]="infiniteScrollCode" /></div>

      <h2
        id="example-programmatic"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Programmatic
      </h2>
      <app-prose class="block" [content]="programmaticContent" />
      <div class="mt-4"><app-virtual-scroller-programmatic-demo /></div>
      <div class="mt-3"><app-code-block [code]="programmaticCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-virtual-scroller-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-virtual-scroller-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsVirtualScroller {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly horizontalContent = horizontalContent;
  protected readonly gridContent = gridContent;
  protected readonly delayContent = delayContent;
  protected readonly loadingContent = loadingContent;
  protected readonly lazyContent = lazyContent;
  protected readonly infiniteScrollContent = infiniteScrollContent;
  protected readonly programmaticContent = programmaticContent;
  protected readonly templateContent = templateContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly basicCode = basicCode;
  protected readonly horizontalCode = horizontalCode;
  protected readonly gridCode = gridCode;
  protected readonly delayCode = delayCode;
  protected readonly loadingCode = loadingCode;
  protected readonly lazyCode = lazyCode;
  protected readonly infiniteScrollCode = infiniteScrollCode;
  protected readonly programmaticCode = programmaticCode;
  protected readonly templateCode = templateCode;
  protected readonly accessibilityCode = accessibilityCode;
  protected readonly apiEntries = apiEntries as ApiEntry[];
}
