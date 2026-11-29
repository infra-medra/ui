import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { PaginatorBasicDemo } from './demos/paginator-basic.demo';
import { PaginatorRowsPerPageDemo } from './demos/paginator-rows-per-page.demo';
import { PaginatorFirstLastJumpDemo } from './demos/paginator-first-last-jump.demo';
import { PaginatorPageLinksDemo } from './demos/paginator-page-links.demo';
import { PaginatorCurrentPageReportDemo } from './demos/paginator-current-page-report.demo';
import { PaginatorTemplateDemo } from './demos/paginator-template.demo';
import { PaginatorIconsDemo } from './demos/paginator-icons.demo';
import { PaginatorImagesDemo } from './demos/paginator-images.demo';
import { PaginatorLocalizationDemo } from './demos/paginator-localization.demo';
import { PaginatorAccessibilityDemo } from './demos/paginator-accessibility.demo';
import basicCode from './demos/paginator-basic.demo.html?raw';
import rowsPerPageCode from './demos/paginator-rows-per-page.demo.html?raw';
import firstLastJumpCode from './demos/paginator-first-last-jump.demo.html?raw';
import pageLinksCode from './demos/paginator-page-links.demo.html?raw';
import currentPageReportCode from './demos/paginator-current-page-report.demo.html?raw';
import templateCode from './demos/paginator-template.demo.html?raw';
import iconsCode from './demos/paginator-icons.demo.html?raw';
import imagesCode from './demos/paginator-images.demo.html?raw';
import localizationCode from './demos/paginator-localization.demo.html?raw';
import accessibilityCode from './demos/paginator-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/paginator.json';
import introContent from '../../../../content/docs/paginator-intro.txt?raw';
import basicContent from '../../../../content/docs/paginator-basic.txt?raw';
import rowsPerPageContent from '../../../../content/docs/paginator-rows-per-page.txt?raw';
import firstLastJumpContent from '../../../../content/docs/paginator-first-last-jump.txt?raw';
import pageLinksContent from '../../../../content/docs/paginator-page-links.txt?raw';
import currentPageReportContent from '../../../../content/docs/paginator-current-page-report.txt?raw';
import templateContent from '../../../../content/docs/paginator-template.txt?raw';
import iconsContent from '../../../../content/docs/paginator-icons.txt?raw';
import imagesContent from '../../../../content/docs/paginator-images.txt?raw';
import localizationContent from '../../../../content/docs/paginator-localization.txt?raw';
import accessibilityContent from '../../../../content/docs/paginator-accessibility.txt?raw';

const IMPORT_CODE = `import { PaginatorComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-rows-per-page', label: 'Rows per page' },
  { id: 'example-first-last-jump', label: 'First/last and jump to page' },
  { id: 'example-page-links', label: 'Page links' },
  { id: 'example-current-page-report', label: 'Current page report' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-icons', label: 'Icons' },
  { id: 'example-images', label: 'Images' },
  { id: 'example-localization', label: 'Localization' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Paginator — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Paginator component docs: page navigation with page-size and jump-to-page dropdowns, page reports, templates, custom icons, locale formatting and a keyboard-friendly toolbar.',
    },
  ],
};

@Component({
  selector: 'app-docs-paginator',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    PaginatorBasicDemo,
    PaginatorRowsPerPageDemo,
    PaginatorFirstLastJumpDemo,
    PaginatorPageLinksDemo,
    PaginatorCurrentPageReportDemo,
    PaginatorTemplateDemo,
    PaginatorIconsDemo,
    PaginatorImagesDemo,
    PaginatorLocalizationDemo,
    PaginatorAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Paginator" slug="paginator" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-paginator-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2 id="example-rows-per-page" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Rows per page</h2>
      <app-prose class="block" [content]="rowsPerPageContent" />
      <div class="mt-4"><app-paginator-rows-per-page-demo /></div>
      <div class="mt-3"><app-code-block [code]="rowsPerPageCode" /></div>

      <h2 id="example-first-last-jump" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">First/last and jump to page</h2>
      <app-prose class="block" [content]="firstLastJumpContent" />
      <div class="mt-4"><app-paginator-first-last-jump-demo /></div>
      <div class="mt-3"><app-code-block [code]="firstLastJumpCode" /></div>

      <h2 id="example-page-links" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Page links</h2>
      <app-prose class="block" [content]="pageLinksContent" />
      <div class="mt-4"><app-paginator-page-links-demo /></div>
      <div class="mt-3"><app-code-block [code]="pageLinksCode" /></div>

      <h2 id="example-current-page-report" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Current page report</h2>
      <app-prose class="block" [content]="currentPageReportContent" />
      <div class="mt-4"><app-paginator-current-page-report-demo /></div>
      <div class="mt-3"><app-code-block [code]="currentPageReportCode" /></div>

      <h2 id="example-template" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template</h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-paginator-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2 id="example-icons" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Icons</h2>
      <app-prose class="block" [content]="iconsContent" />
      <div class="mt-4"><app-paginator-icons-demo /></div>
      <div class="mt-3"><app-code-block [code]="iconsCode" /></div>

      <h2 id="example-images" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Images</h2>
      <app-prose class="block" [content]="imagesContent" />
      <div class="mt-4"><app-paginator-images-demo /></div>
      <div class="mt-3"><app-code-block [code]="imagesCode" /></div>

      <h2 id="example-localization" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Localization</h2>
      <app-prose class="block" [content]="localizationContent" />
      <div class="mt-4"><app-paginator-localization-demo /></div>
      <div class="mt-3"><app-code-block [code]="localizationCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-paginator-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsPaginator {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly rowsPerPageContent = rowsPerPageContent;
  protected readonly rowsPerPageCode = rowsPerPageCode;
  protected readonly firstLastJumpContent = firstLastJumpContent;
  protected readonly firstLastJumpCode = firstLastJumpCode;
  protected readonly pageLinksContent = pageLinksContent;
  protected readonly pageLinksCode = pageLinksCode;
  protected readonly currentPageReportContent = currentPageReportContent;
  protected readonly currentPageReportCode = currentPageReportCode;
  protected readonly templateContent = templateContent;
  protected readonly templateCode = templateCode;
  protected readonly iconsContent = iconsContent;
  protected readonly iconsCode = iconsCode;
  protected readonly imagesContent = imagesContent;
  protected readonly imagesCode = imagesCode;
  protected readonly localizationContent = localizationContent;
  protected readonly localizationCode = localizationCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
