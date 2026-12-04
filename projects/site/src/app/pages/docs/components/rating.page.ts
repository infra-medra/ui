import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { RatingBasicDemo } from './demos/rating-basic.demo';
import { RatingControlledDemo } from './demos/rating-controlled.demo';
import { RatingStarsDemo } from './demos/rating-stars.demo';
import { RatingAllowHalfDemo } from './demos/rating-allow-half.demo';
import { RatingVerticalDemo } from './demos/rating-vertical.demo';
import { RatingTemplateDemo } from './demos/rating-template.demo';
import { RatingEmojiDemo } from './demos/rating-emoji.demo';
import { RatingReadonlyDemo } from './demos/rating-readonly.demo';
import { RatingDisabledDemo } from './demos/rating-disabled.demo';
import { RatingTemplateDrivenDemo } from './demos/rating-template-driven.demo';
import { RatingReactiveFormsDemo } from './demos/rating-reactive-forms.demo';
import { RatingSignalFormsDemo } from './demos/rating-signal-forms.demo';
import { RatingAccessibilityDemo } from './demos/rating-accessibility.demo';

import ratingBasicCode from './demos/rating-basic.demo.html?raw';
import ratingControlledCode from './demos/rating-controlled.demo.html?raw';
import ratingStarsCode from './demos/rating-stars.demo.html?raw';
import ratingAllowHalfCode from './demos/rating-allow-half.demo.html?raw';
import ratingVerticalCode from './demos/rating-vertical.demo.html?raw';
import ratingTemplateCode from './demos/rating-template.demo.html?raw';
import ratingEmojiCode from './demos/rating-emoji.demo.html?raw';
import ratingReadonlyCode from './demos/rating-readonly.demo.html?raw';
import ratingDisabledCode from './demos/rating-disabled.demo.html?raw';
import ratingTemplateDrivenCode from './demos/rating-template-driven.demo.html?raw';
import ratingReactiveFormsCode from './demos/rating-reactive-forms.demo.html?raw';
import ratingSignalFormsCode from './demos/rating-signal-forms.demo.html?raw';
import ratingAccessibilityCode from './demos/rating-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/rating.json';
import introContent from '../../../../content/docs/rating-intro.txt?raw';
import basicContent from '../../../../content/docs/rating-basic.txt?raw';
import controlledContent from '../../../../content/docs/rating-controlled.txt?raw';
import starsContent from '../../../../content/docs/rating-stars.txt?raw';
import allowHalfContent from '../../../../content/docs/rating-allow-half.txt?raw';
import verticalContent from '../../../../content/docs/rating-vertical.txt?raw';
import templateContent from '../../../../content/docs/rating-template.txt?raw';
import emojiContent from '../../../../content/docs/rating-emoji.txt?raw';
import readonlyContent from '../../../../content/docs/rating-readonly.txt?raw';
import disabledContent from '../../../../content/docs/rating-disabled.txt?raw';
import templateDrivenContent from '../../../../content/docs/rating-template-driven.txt?raw';
import reactiveFormsContent from '../../../../content/docs/rating-reactive-forms.txt?raw';
import signalFormsContent from '../../../../content/docs/rating-signal-forms.txt?raw';
import accessibilityContent from '../../../../content/docs/rating-accessibility.txt?raw';

const IMPORT_CODE = `import { RatingComponent } from '@medra.dev/ui';`;

export const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-controlled', label: 'Controlled' },
  { id: 'example-stars', label: 'Number of Stars' },
  { id: 'example-half-star', label: 'Half Star' },
  { id: 'example-vertical', label: 'Vertical' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-emoji', label: 'Emoji' },
  { id: 'example-readonly', label: 'ReadOnly' },
  { id: 'example-disabled', label: 'Disabled' },
  { id: 'example-template-driven', label: 'Template Driven' },
  { id: 'example-reactive-forms', label: 'Reactive Forms' },
  { id: 'example-signal-forms', label: 'Signal Forms' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Rating — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'Rating component docs: a keyboard-navigable radiogroup of stars with an optional clear affordance and a static readonly summary mode, with live examples and the full API reference.',
    },
  ],
};

@Component({
  selector: 'app-docs-rating',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    RatingBasicDemo,
    RatingControlledDemo,
    RatingStarsDemo,
    RatingAllowHalfDemo,
    RatingVerticalDemo,
    RatingTemplateDemo,
    RatingEmojiDemo,
    RatingReadonlyDemo,
    RatingDisabledDemo,
    RatingTemplateDrivenDemo,
    RatingReactiveFormsDemo,
    RatingSignalFormsDemo,
    RatingAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Rating" slug="rating" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="mb-3 block" [content]="basicContent" />
      <div class="mt-4"><app-rating-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="ratingBasicCode" /></div>

      <h2 id="example-controlled" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Controlled</h2>
      <app-prose class="mb-3 block" [content]="controlledContent" />
      <div class="mt-4"><app-rating-controlled-demo /></div>
      <div class="mt-3"><app-code-block [code]="ratingControlledCode" /></div>

      <h2 id="example-stars" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Number of Stars</h2>
      <app-prose class="mb-3 block" [content]="starsContent" />
      <div class="mt-4"><app-rating-stars-demo /></div>
      <div class="mt-3"><app-code-block [code]="ratingStarsCode" /></div>

      <h2 id="example-half-star" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Half Star</h2>
      <app-prose class="mb-3 block" [content]="allowHalfContent" />
      <div class="mt-4"><app-rating-allow-half-demo /></div>
      <div class="mt-3"><app-code-block [code]="ratingAllowHalfCode" /></div>

      <h2 id="example-vertical" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Vertical</h2>
      <app-prose class="mb-3 block" [content]="verticalContent" />
      <div class="mt-4"><app-rating-vertical-demo /></div>
      <div class="mt-3"><app-code-block [code]="ratingVerticalCode" /></div>

      <h2 id="example-template" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template</h2>
      <app-prose class="mb-3 block" [content]="templateContent" />
      <div class="mt-4"><app-rating-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="ratingTemplateCode" /></div>

      <h2 id="example-emoji" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Emoji</h2>
      <app-prose class="mb-3 block" [content]="emojiContent" />
      <div class="mt-4"><app-rating-emoji-demo /></div>
      <div class="mt-3"><app-code-block [code]="ratingEmojiCode" /></div>

      <h2 id="example-readonly" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">ReadOnly</h2>
      <app-prose class="mb-3 block" [content]="readonlyContent" />
      <div class="mt-4"><app-rating-readonly-demo /></div>
      <div class="mt-3"><app-code-block [code]="ratingReadonlyCode" /></div>

      <h2 id="example-disabled" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Disabled</h2>
      <app-prose class="mb-3 block" [content]="disabledContent" />
      <div class="mt-4"><app-rating-disabled-demo /></div>
      <div class="mt-3"><app-code-block [code]="ratingDisabledCode" /></div>

      <h2 id="example-template-driven" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template Driven</h2>
      <app-prose class="mb-3 block" [content]="templateDrivenContent" />
      <div class="mt-4"><app-rating-template-driven-demo /></div>
      <div class="mt-3"><app-code-block [code]="ratingTemplateDrivenCode" /></div>

      <h2 id="example-reactive-forms" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Reactive Forms</h2>
      <app-prose class="mb-3 block" [content]="reactiveFormsContent" />
      <div class="mt-4"><app-rating-reactive-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="ratingReactiveFormsCode" /></div>

      <h2 id="example-signal-forms" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Signal Forms</h2>
      <app-prose class="mb-3 block" [content]="signalFormsContent" />
      <div class="mt-4"><app-rating-signal-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="ratingSignalFormsCode" /></div>

      <h2 id="example-accessibility" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="mb-3 block" [content]="accessibilityContent" />
      <div class="mt-4"><app-rating-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="ratingAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsRating {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly controlledContent = controlledContent;
  protected readonly starsContent = starsContent;
  protected readonly allowHalfContent = allowHalfContent;
  protected readonly verticalContent = verticalContent;
  protected readonly templateContent = templateContent;
  protected readonly emojiContent = emojiContent;
  protected readonly readonlyContent = readonlyContent;
  protected readonly disabledContent = disabledContent;
  protected readonly templateDrivenContent = templateDrivenContent;
  protected readonly reactiveFormsContent = reactiveFormsContent;
  protected readonly signalFormsContent = signalFormsContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly ratingBasicCode = ratingBasicCode;
  protected readonly ratingControlledCode = ratingControlledCode;
  protected readonly ratingStarsCode = ratingStarsCode;
  protected readonly ratingAllowHalfCode = ratingAllowHalfCode;
  protected readonly ratingVerticalCode = ratingVerticalCode;
  protected readonly ratingTemplateCode = ratingTemplateCode;
  protected readonly ratingEmojiCode = ratingEmojiCode;
  protected readonly ratingReadonlyCode = ratingReadonlyCode;
  protected readonly ratingDisabledCode = ratingDisabledCode;
  protected readonly ratingTemplateDrivenCode = ratingTemplateDrivenCode;
  protected readonly ratingReactiveFormsCode = ratingReactiveFormsCode;
  protected readonly ratingSignalFormsCode = ratingSignalFormsCode;
  protected readonly ratingAccessibilityCode = ratingAccessibilityCode;
}
