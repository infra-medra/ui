import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { CanvasBasicDemo } from './demos/canvas-basic.demo';
import { CanvasMinimapDemo } from './demos/canvas-minimap.demo';
import { CanvasProgrammaticDemo } from './demos/canvas-programmatic.demo';

import basicCode from './demos/canvas-basic.demo.html?raw';
import minimapCode from './demos/canvas-minimap.demo.html?raw';
import programmaticCode from './demos/canvas-programmatic.demo.html?raw';
import apiEntries from '../../../../content/api/canvas.json';
import introContent from '../../../../content/docs/canvas-intro.txt?raw';
import basicContent from '../../../../content/docs/canvas-basic.txt?raw';
import minimapContent from '../../../../content/docs/canvas-minimap.txt?raw';
import programmaticContent from '../../../../content/docs/canvas-programmatic.txt?raw';

const IMPORT_CODE = `import { CanvasComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-minimap', label: 'Minimap' },
  { id: 'example-programmatic', label: 'Programmatic control' },
];

export const routeMeta: RouteMeta = {
  title: 'Canvas — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Canvas component docs: a pannable, zoomable viewport with pinch and wheel zoom, keyboard navigation, fit and focus, a floating toolbar and an overview minimap.',
    },
  ],
};

@Component({
  selector: 'app-docs-canvas',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    CanvasBasicDemo,
    CanvasMinimapDemo,
    CanvasProgrammaticDemo,
  ],
  template: `
    <app-component-doc title="Canvas" slug="canvas" [examples]="examples">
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
      <div class="mt-4"><app-canvas-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-minimap"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Minimap
      </h2>
      <app-prose class="block" [content]="minimapContent" />
      <div class="mt-4"><app-canvas-minimap-demo /></div>
      <div class="mt-3"><app-code-block [code]="minimapCode" /></div>

      <h2
        id="example-programmatic"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Programmatic control
      </h2>
      <app-prose class="block" [content]="programmaticContent" />
      <div class="mt-4"><app-canvas-programmatic-demo /></div>
      <div class="mt-3"><app-code-block [code]="programmaticCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsCanvas {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly minimapContent = minimapContent;
  protected readonly minimapCode = minimapCode;
  protected readonly programmaticContent = programmaticContent;
  protected readonly programmaticCode = programmaticCode;
  protected readonly apiEntries = apiEntries as ApiEntry[];
}
