import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { CarouselBasicDemo } from './demos/carousel-basic.demo';
import { CarouselCircularDemo } from './demos/carousel-circular.demo';
import { CarouselAutoplayDemo } from './demos/carousel-autoplay.demo';
import { CarouselResponsiveDemo } from './demos/carousel-responsive.demo';
import { CarouselVerticalDemo } from './demos/carousel-vertical.demo';
import { CarouselTemplatesDemo } from './demos/carousel-templates.demo';
import { CarouselControlledDemo } from './demos/carousel-controlled.demo';
import { CarouselAccessibilityDemo } from './demos/carousel-accessibility.demo';

import basicCode from './demos/carousel-basic.demo.html?raw';
import circularCode from './demos/carousel-circular.demo.html?raw';
import autoplayCode from './demos/carousel-autoplay.demo.html?raw';
import responsiveCode from './demos/carousel-responsive.demo.html?raw';
import verticalCode from './demos/carousel-vertical.demo.html?raw';
import templatesCode from './demos/carousel-templates.demo.html?raw';
import controlledCode from './demos/carousel-controlled.demo.html?raw';
import accessibilityCode from './demos/carousel-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/carousel.json';
import introContent from '../../../../content/docs/carousel-intro.txt?raw';
import basicContent from '../../../../content/docs/carousel-basic.txt?raw';
import circularContent from '../../../../content/docs/carousel-circular.txt?raw';
import autoplayContent from '../../../../content/docs/carousel-autoplay.txt?raw';
import responsiveContent from '../../../../content/docs/carousel-responsive.txt?raw';
import verticalContent from '../../../../content/docs/carousel-vertical.txt?raw';
import templatesContent from '../../../../content/docs/carousel-templates.txt?raw';
import controlledContent from '../../../../content/docs/carousel-controlled.txt?raw';
import accessibilityContent from '../../../../content/docs/carousel-accessibility.txt?raw';

const IMPORT_CODE = `import { CarouselComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-circular', label: 'Circular' },
  { id: 'example-autoplay', label: 'Autoplay' },
  { id: 'example-responsive', label: 'Responsive' },
  { id: 'example-vertical', label: 'Vertical' },
  { id: 'example-templates', label: 'Templates' },
  { id: 'example-controlled', label: 'Controlled' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Carousel — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Carousel component docs: pages through templated items with buttons, indicators, swipes and autoplay, with circular, responsive, vertical and controlled examples and keyboard support.',
    },
  ],
};

@Component({
  selector: 'app-docs-carousel',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    CarouselBasicDemo,
    CarouselCircularDemo,
    CarouselAutoplayDemo,
    CarouselResponsiveDemo,
    CarouselVerticalDemo,
    CarouselTemplatesDemo,
    CarouselControlledDemo,
    CarouselAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Carousel" slug="carousel" [examples]="examples">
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
      <div class="mt-4"><app-carousel-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-circular"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Circular
      </h2>
      <app-prose class="block" [content]="circularContent" />
      <div class="mt-4"><app-carousel-circular-demo /></div>
      <div class="mt-3"><app-code-block [code]="circularCode" /></div>

      <h2
        id="example-autoplay"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Autoplay
      </h2>
      <app-prose class="block" [content]="autoplayContent" />
      <div class="mt-4"><app-carousel-autoplay-demo /></div>
      <div class="mt-3"><app-code-block [code]="autoplayCode" /></div>

      <h2
        id="example-responsive"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Responsive
      </h2>
      <app-prose class="block" [content]="responsiveContent" />
      <div class="mt-4"><app-carousel-responsive-demo /></div>
      <div class="mt-3"><app-code-block [code]="responsiveCode" /></div>

      <h2
        id="example-vertical"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Vertical
      </h2>
      <app-prose class="block" [content]="verticalContent" />
      <div class="mt-4"><app-carousel-vertical-demo /></div>
      <div class="mt-3"><app-code-block [code]="verticalCode" /></div>

      <h2
        id="example-templates"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Templates
      </h2>
      <app-prose class="block" [content]="templatesContent" />
      <div class="mt-4"><app-carousel-templates-demo /></div>
      <div class="mt-3"><app-code-block [code]="templatesCode" /></div>

      <h2
        id="example-controlled"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Controlled
      </h2>
      <app-prose class="block" [content]="controlledContent" />
      <div class="mt-4"><app-carousel-controlled-demo /></div>
      <div class="mt-3"><app-code-block [code]="controlledCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-carousel-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsCarousel {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly circularContent = circularContent;
  protected readonly autoplayContent = autoplayContent;
  protected readonly responsiveContent = responsiveContent;
  protected readonly verticalContent = verticalContent;
  protected readonly templatesContent = templatesContent;
  protected readonly controlledContent = controlledContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly basicCode = basicCode;
  protected readonly circularCode = circularCode;
  protected readonly autoplayCode = autoplayCode;
  protected readonly responsiveCode = responsiveCode;
  protected readonly verticalCode = verticalCode;
  protected readonly templatesCode = templatesCode;
  protected readonly controlledCode = controlledCode;
  protected readonly accessibilityCode = accessibilityCode;
  protected readonly apiEntries = apiEntries as ApiEntry[];
}
