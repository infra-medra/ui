import { ChangeDetectionStrategy, Component, computed, contentChild, input } from '@angular/core';
import { mergeClasses } from '../utils/merge-classes';
import {
  CardFooterDirective,
  CardHeaderDirective,
  CardSubtitleDirective,
  CardTitleDirective,
} from './card.directives';

/** Heading level of the card's `title` heading. */
export type CardTitleLevel = 2 | 3 | 4 | 5 | 6;

const TITLE_CLASS = 'text-lg font-semibold text-surface-900 dark:text-surface-50';
const BODY_CLASS = 'p-4';
const FOOTER_CLASS = 'border-t border-surface-200 px-4 py-3 dark:border-surface-700';

/**
 * Container primitive (Tier 1): a rounded surface with a header, a body and a
 * footer region.
 *
 * **Regions**: `<div medCardHeader>` content goes in a header region with no
 * padding of its own, typically a full-bleed image banner. Default content
 * goes in the padded body, below the optional `title` and `subtitle`.
 * `<div medCardFooter>` content goes in a footer region with a top divider,
 * typically an actions row. The header and footer regions are rendered only
 * when their content is projected, so a card without them draws no empty
 * region or divider. `headerClass`, `bodyClass` and `footerClass` merge
 * consumer classes into each region (a `pt-12` replaces only the body's top
 * padding), and `class` styles the surface itself.
 *
 * **Title and subtitle**: `title` renders a heading whose level is
 * `titleLevel` (an `h3` by default; pick the level that fits the page's
 * outline), and `subtitle` a paragraph. `<div medCardTitle>` and
 * `<div medCardSubtitle>` are rich alternatives for a heading that needs an
 * icon, a Badge or a link; projecting one suppresses its plain counterpart.
 * The slots are detected through their directives, so import them wherever
 * they are used.
 *
 * **Accessibility**: the card enforces no role. Attributes on `med-card`
 * reach its host element, so a card that stands for a page section can be a
 * `role="region"` named with `aria-labelledby` pointing at its title.
 */
@Component({
  selector: 'med-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div [class]="cardClass()">
      @if (hasHeader()) {
        <div [class]="headerRegionClass()">
          <ng-content select="[medCardHeader]" />
        </div>
      }
      <div [class]="bodyRegionClass()">
        <ng-content select="[medCardTitle]" />
        @if (!hasTitleSlot() && title()) {
          @switch (titleLevel()) {
            @case (2) {
              <h2 class="${TITLE_CLASS}">{{ title() }}</h2>
            }
            @case (4) {
              <h4 class="${TITLE_CLASS}">{{ title() }}</h4>
            }
            @case (5) {
              <h5 class="${TITLE_CLASS}">{{ title() }}</h5>
            }
            @case (6) {
              <h6 class="${TITLE_CLASS}">{{ title() }}</h6>
            }
            @default {
              <h3 class="${TITLE_CLASS}">{{ title() }}</h3>
            }
          }
        }
        <ng-content select="[medCardSubtitle]" />
        @if (!hasSubtitleSlot() && subtitle()) {
          <p class="mt-1 text-sm text-surface-500 dark:text-surface-400">{{ subtitle() }}</p>
        }
        <div
          class="text-sm text-surface-700 dark:text-surface-200"
          [class.mt-3]="title() || subtitle() || hasTitleSlot() || hasSubtitleSlot()"
        >
          <ng-content />
        </div>
      </div>
      @if (hasFooter()) {
        <div [class]="footerRegionClass()">
          <ng-content select="[medCardFooter]" />
        </div>
      }
    </div>
  `,
})
export class CardComponent {
  /** Plain-text title, rendered as a heading of level `titleLevel`. */
  readonly title = input<string | null>(null);
  /** Plain-text subtitle, rendered as a paragraph under the title. */
  readonly subtitle = input<string | null>(null);
  /** Heading level of the `title` heading, from 2 to 6. */
  readonly titleLevel = input<CardTitleLevel>(3);
  /** Classes merged into the card surface. */
  readonly class = input('', { alias: 'class' });
  /** Classes merged into the header region, which is rendered only with `medCardHeader` content. */
  readonly headerClass = input('');
  /** Classes merged into the body region, whose default padding is `p-4`. */
  readonly bodyClass = input('');
  /** Classes merged into the footer region, which is rendered only with `medCardFooter` content. */
  readonly footerClass = input('');

  private readonly headerContent = contentChild(CardHeaderDirective, { descendants: false });
  protected readonly hasHeader = computed(() => !!this.headerContent());
  private readonly footerContent = contentChild(CardFooterDirective, { descendants: false });
  protected readonly hasFooter = computed(() => !!this.footerContent());
  private readonly titleContent = contentChild(CardTitleDirective, { descendants: false });
  protected readonly hasTitleSlot = computed(() => !!this.titleContent());
  private readonly subtitleContent = contentChild(CardSubtitleDirective, { descendants: false });
  protected readonly hasSubtitleSlot = computed(() => !!this.subtitleContent());

  protected readonly cardClass = computed(() =>
    mergeClasses(
      'overflow-hidden rounded-lg border border-surface-200 bg-surface-0 shadow-overlay-sm dark:border-surface-700 dark:bg-surface-800',
      this.class(),
    ),
  );
  protected readonly headerRegionClass = computed(() => mergeClasses('', this.headerClass()));
  protected readonly bodyRegionClass = computed(() => mergeClasses(BODY_CLASS, this.bodyClass()));
  protected readonly footerRegionClass = computed(() =>
    mergeClasses(FOOTER_CLASS, this.footerClass()),
  );
}
