import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  TemplateRef,
  booleanAttribute,
  computed,
  contentChild,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';
import { ButtonDirective } from '../button/button.directive';
import { IconComponent } from '../icon/icon.component';
import { mergeClasses } from '../utils/merge-classes';
import {
  PanelFooterDirective,
  PanelHeaderDirective,
  PanelIconsDirective,
} from './panel.directives';

/** Heading level of the panel's `header` heading. */
export type PanelHeaderLevel = 2 | 3 | 4 | 5 | 6;

/** Context of the `#toggleIcon` template: whether the panel is collapsed. */
export interface PanelToggleIconContext {
  $implicit: boolean;
  collapsed: boolean;
}

let nextPanelId = 0;

/**
 * Titled container primitive (Tier 1): a header row, the content and an optional footer,
 * optionally collapsible. `collapsed` is a `model()` (two-way bindable, `[(collapsed)]`) rather
 * than a form control: it is local UI state, not a value the consumer submits. A user toggle emits
 * `beforeToggle` with the current value, then updates `collapsed`, then emits `afterToggle` with
 * the new value; a programmatic write to `collapsed` emits neither. There is no expand/collapse
 * animation yet: the content and footer are hidden with the `hidden` attribute and stay in the
 * DOM, so `aria-controls` always points at a real element.
 *
 * **Header**: `header` renders a heading whose level is `headerLevel` (an `h3` by default; pick
 * the level that fits the page's outline). `<div medPanelHeader>` replaces it with rich content,
 * such as an avatar and a name. `<div medPanelIcons>` adds actions to the header, before the
 * toggle button; a click on them never toggles the panel. An `<ng-template #toggleIcon
 * let-collapsed>` replaces the default chevron inside the toggle button. `showHeader` set to
 * `false` hides the whole header row, which also removes the only visible way to toggle;
 * `collapsed` can still be driven through `[(collapsed)]`.
 *
 * **Toggling**: `toggler` (`'header'` by default, or `'icon'`) sets whether the whole header row
 * or only the toggle button toggles; only one of the two click handlers acts in each mode, so a
 * button click (which bubbles to the header) never toggles twice. `iconPos` (`'end'` by default,
 * `'start'` or `'center'`) places the toggle button after the title, before it (`order-first`), or
 * groups title and button in the middle of the row (`justify-center`).
 *
 * **Footer and classes**: `<div medPanelFooter>` content goes in a footer under the content, with
 * a top divider, rendered only when it has content and hidden while the panel is collapsed.
 * `headerClass`, `contentClass` and `footerClass` merge consumer classes into each region, and
 * `class` styles the panel itself. Slots are detected through their directives, so import them
 * wherever they are used.
 *
 * **Accessibility**: the toggle button has `aria-expanded`, `aria-controls` and the `expandLabel`
 * or `collapseLabel` name. While the panel is toggleable and its header is shown, the content is a
 * `role="region"` named by the header's title through `aria-labelledby`; a static panel's content
 * has no role, so it adds no landmark.
 */
@Component({
  selector: 'med-panel',
  standalone: true,
  imports: [ButtonDirective, IconComponent, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div [class]="panelClass()">
      @if (showHeader()) {
        <div [class]="headerRowClass()" (click)="onHeaderClick($event)">
          @if (hasHeaderSlot()) {
            <div [id]="titleId" [class]="titleClass()">
              <ng-content select="[medPanelHeader]" />
            </div>
          } @else {
            @switch (headerLevel()) {
              @case (2) {
                <h2 [id]="titleId" [class]="titleClass()">{{ header() }}</h2>
              }
              @case (4) {
                <h4 [id]="titleId" [class]="titleClass()">{{ header() }}</h4>
              }
              @case (5) {
                <h5 [id]="titleId" [class]="titleClass()">{{ header() }}</h5>
              }
              @case (6) {
                <h6 [id]="titleId" [class]="titleClass()">{{ header() }}</h6>
              }
              @default {
                <h3 [id]="titleId" [class]="titleClass()">{{ header() }}</h3>
              }
            }
          }
          @if (hasIcons()) {
            <div #icons class="flex items-center gap-1">
              <ng-content select="[medPanelIcons]" />
            </div>
          }
          @if (toggleable()) {
            <button
              medButton
              type="button"
              variant="text"
              severity="secondary"
              iconOnly
              [class]="toggleButtonClass()"
              [attr.aria-expanded]="!collapsed()"
              [attr.aria-controls]="contentId"
              [attr.aria-label]="collapsed() ? expandLabel() : collapseLabel()"
              (click)="toggler() === 'icon' && toggle()"
            >
              @if (toggleIconTemplate(); as template) {
                <ng-container
                  [ngTemplateOutlet]="template"
                  [ngTemplateOutletContext]="{ $implicit: collapsed(), collapsed: collapsed() }"
                />
              } @else {
                <med-icon name="fa-solid fa-chevron-down" [class]="chevronClass()" />
              }
            </button>
          }
        </div>
      }
      <div
        [id]="contentId"
        [hidden]="collapsed()"
        [attr.role]="isRegion() ? 'region' : null"
        [attr.aria-labelledby]="isRegion() ? titleId : null"
        [class]="contentRegionClass()"
      >
        <ng-content />
      </div>
      @if (hasFooter()) {
        <div [hidden]="collapsed()" [class]="footerRegionClass()">
          <ng-content select="[medPanelFooter]" />
        </div>
      }
    </div>
  `,
})
export class PanelComponent {
  /** Header text, rendered as a heading of level `headerLevel`. */
  readonly header = input('');
  readonly toggleable = input(false, { transform: booleanAttribute });
  readonly collapsed = model(false);
  /** Defaults are English — see roadmap/decisoes-produto.md, Phase 2, "i18n support". */
  readonly expandLabel = input('Expand');
  readonly collapseLabel = input('Collapse');
  readonly class = input('', { alias: 'class' });
  /** Whether the whole header row (`'header'`, the default) or only the toggle button toggles. */
  readonly toggler = input<'header' | 'icon'>('header');
  readonly iconPos = input<'start' | 'end' | 'center'>('end');
  readonly showHeader = input(true, { transform: booleanAttribute });
  /** Heading level of the `header` text, from 2 to 6. */
  readonly headerLevel = input<PanelHeaderLevel>(3);
  /** Classes merged into the header row. */
  readonly headerClass = input('');
  /** Classes merged into the content, whose default padding is `p-4`. */
  readonly contentClass = input('');
  /** Classes merged into the footer, which is rendered only with `medPanelFooter` content. */
  readonly footerClass = input('');

  /** Emits the current `collapsed` value right before a user toggle changes it. */
  readonly beforeToggle = output<boolean>();
  /** Emits the new `collapsed` value right after a user toggle. */
  readonly afterToggle = output<boolean>();

  private readonly panelId = nextPanelId++;
  protected readonly contentId = `med-panel-content-${this.panelId}`;
  protected readonly titleId = `med-panel-title-${this.panelId}`;
  /** The content is a region named by the title only while a visible header discloses it. */
  protected readonly isRegion = computed(() => this.toggleable() && this.showHeader());

  private readonly headerSlot = contentChild(PanelHeaderDirective, { descendants: false });
  protected readonly hasHeaderSlot = computed(() => !!this.headerSlot());
  private readonly iconsSlot = contentChild(PanelIconsDirective, { descendants: false });
  protected readonly hasIcons = computed(() => !!this.iconsSlot());
  private readonly footerSlot = contentChild(PanelFooterDirective, { descendants: false });
  protected readonly hasFooter = computed(() => !!this.footerSlot());
  protected readonly toggleIconTemplate = contentChild<TemplateRef<PanelToggleIconContext>>(
    'toggleIcon',
    {
      descendants: false,
    },
  );
  private readonly iconsElement = viewChild<ElementRef<HTMLElement>>('icons');

  protected readonly panelClass = computed(() =>
    mergeClasses(
      'overflow-hidden rounded-lg border border-surface-200 bg-surface-0 dark:border-surface-700 dark:bg-surface-800',
      this.class(),
    ),
  );
  protected readonly headerRowClass = computed(() =>
    mergeClasses(
      'flex items-center gap-2 border-b border-surface-200 px-4 py-3 dark:border-surface-700',
      this.iconPos() === 'center' ? 'justify-center' : 'justify-between',
      this.toggleable() && this.toggler() === 'header' ? 'cursor-pointer select-none' : '',
      this.headerClass(),
    ),
  );
  /**
   * Outside the centered layout, the title takes the free space, so the actions and the toggle
   * button sit at the end of the row.
   */
  protected readonly titleClass = computed(() =>
    mergeClasses(
      'min-w-0 text-sm font-semibold text-surface-900 dark:text-surface-50',
      this.iconPos() === 'center' ? '' : 'me-auto',
    ),
  );
  protected readonly contentRegionClass = computed(() =>
    mergeClasses('p-4 text-sm text-surface-700 dark:text-surface-200', this.contentClass()),
  );
  protected readonly footerRegionClass = computed(() =>
    mergeClasses(
      'flex items-center gap-2 border-t border-surface-200 px-4 py-3 dark:border-surface-700',
      this.footerClass(),
    ),
  );
  protected readonly toggleButtonClass = computed(() =>
    mergeClasses('size-7 p-1', this.iconPos() === 'start' ? 'order-first' : ''),
  );
  protected readonly chevronClass = computed(() =>
    mergeClasses(
      'transition-transform duration-(--transition-duration-base)',
      this.collapsed() ? '-rotate-90' : '',
    ),
  );

  protected onHeaderClick(event: MouseEvent): void {
    const icons = this.iconsElement()?.nativeElement;
    if (icons && event.target instanceof Node && icons.contains(event.target)) {
      return;
    }
    if (this.toggleable() && this.toggler() === 'header') {
      this.toggle();
    }
  }

  protected toggle(): void {
    const current = this.collapsed();
    this.beforeToggle.emit(current);
    this.collapsed.set(!current);
    this.afterToggle.emit(!current);
  }
}
