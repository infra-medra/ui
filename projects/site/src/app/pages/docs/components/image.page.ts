import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { ImageBasicDemo } from './demos/image-basic.demo';
import { ImagePreviewDemo } from './demos/image-preview.demo';
import { ImagePreviewSourceDemo } from './demos/image-preview-source.demo';
import { ImageLazyDemo } from './demos/image-lazy.demo';
import { ImageFallbackDemo } from './demos/image-fallback.demo';
import { ImageTemplateDemo } from './demos/image-template.demo';
import { ImageAccessibilityDemo } from './demos/image-accessibility.demo';

import basicCode from './demos/image-basic.demo.html?raw';
import previewCode from './demos/image-preview.demo.html?raw';
import previewSourceCode from './demos/image-preview-source.demo.html?raw';
import lazyCode from './demos/image-lazy.demo.html?raw';
import fallbackCode from './demos/image-fallback.demo.html?raw';
import templateCode from './demos/image-template.demo.html?raw';
import accessibilityCode from './demos/image-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/image.json';
import introContent from '../../../../content/docs/image-intro.txt?raw';
import basicContent from '../../../../content/docs/image-basic.txt?raw';
import previewContent from '../../../../content/docs/image-preview.txt?raw';
import previewSourceContent from '../../../../content/docs/image-preview-source.txt?raw';
import lazyContent from '../../../../content/docs/image-lazy.txt?raw';
import fallbackContent from '../../../../content/docs/image-fallback.txt?raw';
import templateContent from '../../../../content/docs/image-template.txt?raw';
import accessibilityContent from '../../../../content/docs/image-accessibility.txt?raw';

const IMPORT_CODE = `import { ImageComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-preview', label: 'Preview' },
  { id: 'example-preview-source', label: 'Preview source' },
  { id: 'example-lazy', label: 'Lazy loading' },
  { id: 'example-fallback', label: 'Fallback' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Image — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Image component docs: an image with a full-screen preview that zooms and rotates, a separate preview source, lazy loading, a broken-image fallback and custom templates.',
    },
  ],
};

@Component({
  selector: 'app-docs-image',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    ImageBasicDemo,
    ImagePreviewDemo,
    ImagePreviewSourceDemo,
    ImageLazyDemo,
    ImageFallbackDemo,
    ImageTemplateDemo,
    ImageAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Image" slug="image" [examples]="examples">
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
      <div class="mt-4"><app-image-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-preview"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Preview
      </h2>
      <app-prose class="block" [content]="previewContent" />
      <div class="mt-4"><app-image-preview-demo /></div>
      <div class="mt-3"><app-code-block [code]="previewCode" /></div>

      <h2
        id="example-preview-source"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Preview source
      </h2>
      <app-prose class="block" [content]="previewSourceContent" />
      <div class="mt-4"><app-image-preview-source-demo /></div>
      <div class="mt-3"><app-code-block [code]="previewSourceCode" /></div>

      <h2
        id="example-lazy"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Lazy loading
      </h2>
      <app-prose class="block" [content]="lazyContent" />
      <div class="mt-4"><app-image-lazy-demo /></div>
      <div class="mt-3"><app-code-block [code]="lazyCode" /></div>

      <h2
        id="example-fallback"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Fallback
      </h2>
      <app-prose class="block" [content]="fallbackContent" />
      <div class="mt-4"><app-image-fallback-demo /></div>
      <div class="mt-3"><app-code-block [code]="fallbackCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-image-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-image-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsImage {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly previewContent = previewContent;
  protected readonly previewSourceContent = previewSourceContent;
  protected readonly lazyContent = lazyContent;
  protected readonly fallbackContent = fallbackContent;
  protected readonly templateContent = templateContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly basicCode = basicCode;
  protected readonly previewCode = previewCode;
  protected readonly previewSourceCode = previewSourceCode;
  protected readonly lazyCode = lazyCode;
  protected readonly fallbackCode = fallbackCode;
  protected readonly templateCode = templateCode;
  protected readonly accessibilityCode = accessibilityCode;
  protected readonly apiEntries = apiEntries as ApiEntry[];
}
