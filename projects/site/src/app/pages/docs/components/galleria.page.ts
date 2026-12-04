import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { GalleriaBasicDemo } from './demos/galleria-basic.demo';
import { GalleriaControlledDemo } from './demos/galleria-controlled.demo';
import { GalleriaIndicatorsDemo } from './demos/galleria-indicators.demo';
import { GalleriaPositionDemo } from './demos/galleria-position.demo';
import { GalleriaResponsiveDemo } from './demos/galleria-responsive.demo';
import { GalleriaFullScreenDemo } from './demos/galleria-full-screen.demo';
import { GalleriaNavigatorDemo } from './demos/galleria-navigator.demo';
import { GalleriaHoverEventDemo } from './demos/galleria-hover-event.demo';
import { GalleriaCaptionDemo } from './demos/galleria-caption.demo';
import { GalleriaTemplateDemo } from './demos/galleria-template.demo';
import { GalleriaAutoplayDemo } from './demos/galleria-autoplay.demo';
import { GalleriaAccessibilityDemo } from './demos/galleria-accessibility.demo';

import galleriaBasicCode from './demos/galleria-basic.demo.html?raw';
import galleriaControlledCode from './demos/galleria-controlled.demo.html?raw';
import galleriaIndicatorsCode from './demos/galleria-indicators.demo.html?raw';
import galleriaPositionCode from './demos/galleria-position.demo.html?raw';
import galleriaResponsiveCode from './demos/galleria-responsive.demo.html?raw';
import galleriaFullScreenCode from './demos/galleria-full-screen.demo.html?raw';
import galleriaNavigatorCode from './demos/galleria-navigator.demo.html?raw';
import galleriaHoverEventCode from './demos/galleria-hover-event.demo.html?raw';
import galleriaCaptionCode from './demos/galleria-caption.demo.html?raw';
import galleriaTemplateCode from './demos/galleria-template.demo.html?raw';
import galleriaAutoplayCode from './demos/galleria-autoplay.demo.html?raw';
import galleriaAccessibilityCode from './demos/galleria-accessibility.demo.html?raw';

import apiEntries from '../../../../content/api/galleria.json';
import introContent from '../../../../content/docs/galleria-intro.txt?raw';
import basicContent from '../../../../content/docs/galleria-basic.txt?raw';
import controlledContent from '../../../../content/docs/galleria-controlled.txt?raw';
import indicatorsContent from '../../../../content/docs/galleria-indicators.txt?raw';
import positionContent from '../../../../content/docs/galleria-position.txt?raw';
import responsiveContent from '../../../../content/docs/galleria-responsive.txt?raw';
import fullScreenContent from '../../../../content/docs/galleria-full-screen.txt?raw';
import navigatorContent from '../../../../content/docs/galleria-navigator.txt?raw';
import hoverEventContent from '../../../../content/docs/galleria-hover-event.txt?raw';
import captionContent from '../../../../content/docs/galleria-caption.txt?raw';
import templateContent from '../../../../content/docs/galleria-template.txt?raw';
import autoplayContent from '../../../../content/docs/galleria-autoplay.txt?raw';
import accessibilityContent from '../../../../content/docs/galleria-accessibility.txt?raw';

const IMPORT_CODE = `import { GalleriaComponent, type GalleriaItem } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-controlled', label: 'Controlled' },
  { id: 'example-indicators', label: 'Indicators' },
  { id: 'example-position', label: 'Position' },
  { id: 'example-responsive', label: 'Responsive' },
  { id: 'example-full-screen', label: 'Full Screen' },
  { id: 'example-navigator', label: 'Navigator' },
  { id: 'example-hover-event', label: 'Hover Event' },
  { id: 'example-caption', label: 'Caption' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-autoplay', label: 'AutoPlay' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Galleria — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'Galleria component docs: a main image with a synchronized thumbnail strip, glassmorphic navigators, indicators, captions, templates, full-screen mode, and autoplay.',
    },
  ],
};

@Component({
  selector: 'app-docs-galleria',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    GalleriaBasicDemo,
    GalleriaControlledDemo,
    GalleriaIndicatorsDemo,
    GalleriaPositionDemo,
    GalleriaResponsiveDemo,
    GalleriaFullScreenDemo,
    GalleriaNavigatorDemo,
    GalleriaHoverEventDemo,
    GalleriaCaptionDemo,
    GalleriaTemplateDemo,
    GalleriaAutoplayDemo,
    GalleriaAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Galleria" slug="galleria" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-galleria-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="galleriaBasicCode" /></div>

      <h2 id="example-controlled" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Controlled</h2>
      <app-prose class="block" [content]="controlledContent" />
      <div class="mt-4"><app-galleria-controlled-demo /></div>
      <div class="mt-3"><app-code-block [code]="galleriaControlledCode" /></div>

      <h2 id="example-indicators" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Indicators</h2>
      <app-prose class="block" [content]="indicatorsContent" />
      <div class="mt-4"><app-galleria-indicators-demo /></div>
      <div class="mt-3"><app-code-block [code]="galleriaIndicatorsCode" /></div>

      <h2 id="example-position" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Position</h2>
      <app-prose class="block" [content]="positionContent" />
      <div class="mt-4"><app-galleria-position-demo /></div>
      <div class="mt-3"><app-code-block [code]="galleriaPositionCode" /></div>

      <h2 id="example-responsive" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Responsive</h2>
      <app-prose class="block" [content]="responsiveContent" />
      <div class="mt-4"><app-galleria-responsive-demo /></div>
      <div class="mt-3"><app-code-block [code]="galleriaResponsiveCode" /></div>

      <h2 id="example-full-screen" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Full Screen</h2>
      <app-prose class="block" [content]="fullScreenContent" />
      <div class="mt-4"><app-galleria-full-screen-demo /></div>
      <div class="mt-3"><app-code-block [code]="galleriaFullScreenCode" /></div>

      <h2 id="example-navigator" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Navigator</h2>
      <app-prose class="block" [content]="navigatorContent" />
      <div class="mt-4"><app-galleria-navigator-demo /></div>
      <div class="mt-3"><app-code-block [code]="galleriaNavigatorCode" /></div>

      <h2 id="example-hover-event" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Hover Event</h2>
      <app-prose class="block" [content]="hoverEventContent" />
      <div class="mt-4"><app-galleria-hover-event-demo /></div>
      <div class="mt-3"><app-code-block [code]="galleriaHoverEventCode" /></div>

      <h2 id="example-caption" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Caption</h2>
      <app-prose class="block" [content]="captionContent" />
      <div class="mt-4"><app-galleria-caption-demo /></div>
      <div class="mt-3"><app-code-block [code]="galleriaCaptionCode" /></div>

      <h2 id="example-template" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template</h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-galleria-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="galleriaTemplateCode" /></div>

      <h2 id="example-autoplay" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">AutoPlay</h2>
      <app-prose class="block" [content]="autoplayContent" />
      <div class="mt-4"><app-galleria-autoplay-demo /></div>
      <div class="mt-3"><app-code-block [code]="galleriaAutoplayCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-galleria-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="galleriaAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsGalleria {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly controlledContent = controlledContent;
  protected readonly indicatorsContent = indicatorsContent;
  protected readonly positionContent = positionContent;
  protected readonly responsiveContent = responsiveContent;
  protected readonly fullScreenContent = fullScreenContent;
  protected readonly navigatorContent = navigatorContent;
  protected readonly hoverEventContent = hoverEventContent;
  protected readonly captionContent = captionContent;
  protected readonly templateContent = templateContent;
  protected readonly autoplayContent = autoplayContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly galleriaBasicCode = galleriaBasicCode;
  protected readonly galleriaControlledCode = galleriaControlledCode;
  protected readonly galleriaIndicatorsCode = galleriaIndicatorsCode;
  protected readonly galleriaPositionCode = galleriaPositionCode;
  protected readonly galleriaResponsiveCode = galleriaResponsiveCode;
  protected readonly galleriaFullScreenCode = galleriaFullScreenCode;
  protected readonly galleriaNavigatorCode = galleriaNavigatorCode;
  protected readonly galleriaHoverEventCode = galleriaHoverEventCode;
  protected readonly galleriaCaptionCode = galleriaCaptionCode;
  protected readonly galleriaTemplateCode = galleriaTemplateCode;
  protected readonly galleriaAutoplayCode = galleriaAutoplayCode;
  protected readonly galleriaAccessibilityCode = galleriaAccessibilityCode;
}
