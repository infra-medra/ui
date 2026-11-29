import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  TemplateRef,
  booleanAttribute,
  computed,
  contentChild,
  effect,
  input,
  model,
  numberAttribute,
  output,
  signal,
  untracked,
  viewChildren,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ButtonDirective } from '../button/button.directive';
import { IconComponent } from '../icon/icon.component';
import { SelectComponent } from '../select/select.component';
import { SelectOption } from '../select/select.types';

export interface PaginatorPageEvent {
  readonly first: number;
  readonly rows: number;
  readonly page: number;
  readonly pageCount: number;
}

/** A `rowsPerPageOptions` entry that shows every record on one page; `showAll` is the option's label. */
export interface PaginatorShowAllOption {
  readonly showAll: string;
}

/** One `rowsPerPageOptions` entry: a page size, or a show-all entry. */
export type PaginatorRowsPerPageOption = number | PaginatorShowAllOption;

/** Context of the `#start` and `#end` templates: the current paginator state is the implicit value. */
export interface PaginatorTemplateContext {
  $implicit: PaginatorPageEvent;
}

/**
 * Context of the `#rowsPerPageOption` and `#jumpToPageOption` templates. `label` is the formatted
 * default text; `value` is the page size (`'all'` for a show-all entry) or the 0-based page index.
 */
export interface PaginatorDropdownOptionContext<T = number | 'all'> {
  $implicit: { readonly label: string; readonly value: T };
}

/** Sentinel value of the show-all entry inside the page-size dropdown. */
const SHOW_ALL = 'all' as const;

/**
 * Paginator primitive (Tier 1). `first` (0-based index of the first record on the current page) is
 * a `model()` for simple `[(first)]` two-way binding; `(pageChange)` additionally emits the full
 * `{ first, rows, page, pageCount }` for consumers that want page-count context in the same
 * handler (e.g. to disable a "load more" affordance).
 *
 * **Page-number window:** a plain contiguous range of at most `pageLinkCount` buttons centered on
 * the current page (clamped at the edges), with no pinned first/last page plus ellipsis.
 * `showPageLinks` (default `true`) hides the page-number buttons entirely, for report-only or
 * one-record-per-page layouts.
 *
 * **Roving-tabindex toolbar:** the navigation buttons (`[First?, Prev, ...pages?, Next, Last?]`)
 * form a single `role="toolbar"` with one shared Tab stop (ARIA APG pattern, same as
 * `Dock`/`Steps`). ArrowLeft/Right move the roving stop with wraparound, Home/End jump to the
 * first/last *enabled* control, and a disabled control (native `[disabled]`, already unfocusable)
 * is skipped rather than being a dead stop. The roving stop defaults to the current page's button,
 * falling back to the first enabled control.
 *
 * **`showFirstLastIcon` defaults to `false`**: turning it on inserts two more slots into the
 * roving sequence, so it stays opt-in to avoid moving where Home/End/wraparound land for existing
 * consumers. When on, First/Last are disabled together with Prev/Next respectively.
 *
 * **Summary:** "Showing X-Y of Z" by default, customizable through `summaryLabelTemplate` or the
 * placeholder string `currentPageReportTemplate`, hidden with `showSummary` false. It is a polite
 * live region so assistive technology announces page changes.
 *
 * **Dropdowns:** the page-size control (`rowsPerPageOptions`, opt-in) and the jump-to-page control
 * (`showJumpToPageDropdown`, opt-in) are `med-select`s, so they share its overlay, keyboard
 * behavior and styling. Both honor `dropdownScrollHeight`, `appendTo` and `dropdownIcon`, and their
 * options can be customized with `#rowsPerPageOption` / `#jumpToPageOption` templates. A
 * `{ showAll: label }` entry in `rowsPerPageOptions` sets `rows` to `totalRecords`. Picking a new
 * page size resets `first` to `0` (the current offset is almost never valid at a different size)
 * and re-emits `pageChange`. `rows` is a `model()`, so one-way `[rows]="x"` consumers (DataTable,
 * DataView) keep working unchanged.
 *
 * **Jump to page:** `showJumpToPageInput` is a plain `<input type="number">` (1-based, committed on
 * Enter or blur, clamped to the page range), preferable for large page counts;
 * `showJumpToPageDropdown` lists every page. Neither is part of the roving toolbar.
 *
 * **Templates:** `<ng-template #start let-state>` and `<ng-template #end let-state>` render before
 * and after the controls with the current state as context.
 *
 * **`locale`:** when set, page-button numbers, dropdown labels and the numbers in the summary are
 * formatted with `Intl.NumberFormat`. A custom `summaryLabelTemplate` receives raw numbers.
 */
@Component({
  selector: 'med-paginator',
  standalone: true,
  imports: [ButtonDirective, IconComponent, NgTemplateOutlet, ReactiveFormsModule, SelectComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    @if (alwaysShow() || pageCount() > 1) {
    <nav [attr.aria-label]="ariaLabel()" class="flex flex-wrap items-center justify-between gap-3 text-sm">
      @if (startTemplate(); as tpl) {
        <div class="flex items-center gap-2">
          <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: state() }" />
        </div>
      }
      @if (showSummary() && totalRecords() > 0) {
        <span aria-live="polite" class="text-surface-500 dark:text-surface-400">{{ summaryLabel() }}</span>
      }
      <ul class="flex items-center gap-1" role="toolbar" [attr.aria-label]="ariaLabel()">
        @if (showFirstLastIcon()) {
          <li>
            <button
              #navButton
              medButton
              type="button"
              variant="text"
              severity="secondary"
              iconOnly
              [disabled]="!canPrev()"
              [tabIndex]="tabIndexFor(firstButtonSlot())"
              [attr.aria-label]="firstPageLabel()"
              (click)="goToPage(0)"
              (focus)="onFocus(firstButtonSlot())"
              (keydown)="onKeydown($event, firstButtonSlot())"
            >
              <med-icon [name]="firstPageIcon()" variant="mini" />
            </button>
          </li>
        }
        <li>
          <button
            #navButton
            medButton
            type="button"
            variant="text"
            severity="secondary"
            iconOnly
            [disabled]="!canPrev()"
            [tabIndex]="tabIndexFor(prevButtonSlot())"
            [attr.aria-label]="previousLabel()"
            (click)="prev()"
            (focus)="onFocus(prevButtonSlot())"
            (keydown)="onKeydown($event, prevButtonSlot())"
          >
            <med-icon [name]="previousPageIcon()" variant="mini" />
          </button>
        </li>
        @for (page of renderedPages(); track page; let i = $index) {
          <li>
            <button
              #navButton
              medButton
              type="button"
              size="sm"
              [variant]="page === currentPage() ? 'filled' : 'text'"
              [severity]="page === currentPage() ? 'primary' : 'secondary'"
              [attr.aria-current]="page === currentPage() ? 'page' : null"
              [attr.aria-label]="pageLabel() + ' ' + (page + 1)"
              [tabIndex]="tabIndexFor(pageSlotOffset() + i)"
              (click)="goToPage(page)"
              (focus)="onFocus(pageSlotOffset() + i)"
              (keydown)="onKeydown($event, pageSlotOffset() + i)"
            >
              {{ formatNumber(page + 1) }}
            </button>
          </li>
        }
        <li>
          <button
            #navButton
            medButton
            type="button"
            variant="text"
            severity="secondary"
            iconOnly
            [disabled]="!canNext()"
            [tabIndex]="tabIndexFor(nextButtonSlot())"
            [attr.aria-label]="nextLabel()"
            (click)="next()"
            (focus)="onFocus(nextButtonSlot())"
            (keydown)="onKeydown($event, nextButtonSlot())"
          >
            <med-icon [name]="nextPageIcon()" variant="mini" />
          </button>
        </li>
        @if (showFirstLastIcon()) {
          <li>
            <button
              #navButton
              medButton
              type="button"
              variant="text"
              severity="secondary"
              iconOnly
              [disabled]="!canNext()"
              [tabIndex]="tabIndexFor(lastButtonSlot())"
              [attr.aria-label]="lastPageLabel()"
              (click)="goToPage(pageCount() - 1)"
              (focus)="onFocus(lastButtonSlot())"
              (keydown)="onKeydown($event, lastButtonSlot())"
            >
              <med-icon [name]="lastPageIcon()" variant="mini" />
            </button>
          </li>
        }
      </ul>
      @if (showJumpToPageInput()) {
        <label class="flex items-center gap-1.5 text-surface-500 dark:text-surface-400">
          {{ jumpToPageLabel() }}
          <input
            type="number"
            min="1"
            [max]="pageCount()"
            class="w-14 rounded-md border border-surface-300 bg-transparent px-2 py-1 text-surface-900 dark:border-surface-700 dark:text-surface-50"
            [attr.aria-label]="jumpToPageLabel()"
            [value]="currentPage() + 1"
            (change)="onJumpToPage($event)"
          />
        </label>
      }
      @if (showJumpToPageDropdown()) {
        <div class="flex items-center gap-1.5 text-surface-500 dark:text-surface-400">
          <span>{{ jumpToPageLabel() }}</span>
          <div class="w-24">
            <med-select
              size="sm"
              [options]="jumpSelectOptions()"
              [formControl]="jumpControl"
              [ariaLabel]="jumpToPageLabel()"
              [scrollHeight]="dropdownScrollHeight()"
              [appendTo]="appendTo()"
            >
              <ng-template #value let-value let-option="option">
                <ng-container [ngTemplateOutlet]="jumpOptionContent" [ngTemplateOutletContext]="{ $implicit: option }" />
              </ng-template>
              <ng-template #option let-option>
                <ng-container [ngTemplateOutlet]="jumpOptionContent" [ngTemplateOutletContext]="{ $implicit: option }" />
              </ng-template>
              <ng-template #triggerIcon>
                <med-icon [name]="dropdownIcon()" variant="mini" class="size-4 text-surface-400" />
              </ng-template>
            </med-select>
          </div>
        </div>
      }
      @if (rowsPerPageOptions()) {
        <div class="flex items-center gap-1.5 text-surface-500 dark:text-surface-400">
          <span>{{ rowsPerPageLabel() }}</span>
          <div class="w-24">
            <med-select
              size="sm"
              [options]="rowsSelectOptions()"
              [formControl]="rowsControl"
              [ariaLabel]="rowsPerPageLabel()"
              [scrollHeight]="dropdownScrollHeight()"
              [appendTo]="appendTo()"
            >
              <ng-template #value let-value let-option="option">
                <ng-container [ngTemplateOutlet]="rowsOptionContent" [ngTemplateOutletContext]="{ $implicit: option }" />
              </ng-template>
              <ng-template #option let-option>
                <ng-container [ngTemplateOutlet]="rowsOptionContent" [ngTemplateOutletContext]="{ $implicit: option }" />
              </ng-template>
              <ng-template #triggerIcon>
                <med-icon [name]="dropdownIcon()" variant="mini" class="size-4 text-surface-400" />
              </ng-template>
            </med-select>
          </div>
        </div>
      }
      @if (endTemplate(); as tpl) {
        <div class="flex items-center gap-2">
          <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: state() }" />
        </div>
      }
    </nav>
    }

    <ng-template #rowsOptionContent let-option>
      @if (rowsPerPageOptionTemplate(); as tpl) {
        <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: { label: option.label, value: option.value } }" />
      } @else {
        <span class="truncate">{{ option.label }}</span>
      }
    </ng-template>
    <ng-template #jumpOptionContent let-option>
      @if (jumpToPageOptionTemplate(); as tpl) {
        <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: { label: option.label, value: option.value } }" />
      } @else {
        <span class="truncate">{{ option.label }}</span>
      }
    </ng-template>
  `,
})
export class PaginatorComponent {
  readonly totalRecords = input(0, { transform: numberAttribute });
  readonly rows = model(10);
  /** Page sizes offered in the page-size dropdown; a `{ showAll: label }` entry shows every record. `null` (default) hides the dropdown. */
  readonly rowsPerPageOptions = input<readonly PaginatorRowsPerPageOption[] | null>(null);
  readonly pageLinkCount = input(5, { transform: numberAttribute });
  /** Renders the page-number buttons; `false` keeps only the First/Previous/Next/Last buttons, the summary and the other controls. */
  readonly showPageLinks = input(true, { transform: booleanAttribute });
  readonly showSummary = input(true, { transform: booleanAttribute });
  readonly alwaysShow = input(true, { transform: booleanAttribute });
  /** Default `false`, see class doc. */
  readonly showFirstLastIcon = input(false, { transform: booleanAttribute });
  readonly showJumpToPageInput = input(false, { transform: booleanAttribute });
  /** Shows a dropdown listing every page (1-based) next to the controls. */
  readonly showJumpToPageDropdown = input(false, { transform: booleanAttribute });
  readonly first = model(0);

  /** Icon name of the First button. */
  readonly firstPageIcon = input('chevron-double-left');
  /** Icon name of the Previous button. */
  readonly previousPageIcon = input('chevron-left');
  /** Icon name of the Next button. */
  readonly nextPageIcon = input('chevron-right');
  /** Icon name of the Last button. */
  readonly lastPageIcon = input('chevron-double-right');
  /** Icon name of the page-size and jump-to-page dropdown triggers. */
  readonly dropdownIcon = input('chevron-down');
  /** Largest height of the dropdowns' option list, as a pixel length such as `'160px'`; `null` (default) keeps the Select default. */
  readonly dropdownScrollHeight = input<string | null>(null);
  /** Where the dropdown panels are attached: `'body'` (default), `'self'`, or an element. */
  readonly appendTo = input<'body' | 'self' | HTMLElement>('body');
  /** BCP 47 locale used to format numbers with `Intl.NumberFormat`; `null` (default) renders plain numbers. */
  readonly locale = input<string | null>(null);

  /** Defaults are English — see roadmap/decisoes-produto.md, Phase 2, "i18n support". */
  readonly ariaLabel = input('Pagination');
  readonly previousLabel = input('Previous page');
  readonly nextLabel = input('Next page');
  readonly firstPageLabel = input('First page');
  readonly lastPageLabel = input('Last page');
  readonly pageLabel = input('Page');
  readonly rowsPerPageLabel = input('Rows per page');
  readonly jumpToPageLabel = input('Go to page');
  readonly currentPageReportTemplate = input<string | null>(null);
  readonly summaryLabelTemplate = input<(first: number, last: number, total: number) => string>(DEFAULT_SUMMARY_LABEL);

  readonly pageChange = output<PaginatorPageEvent>();

  /** Content rendered before the controls, by named reference `#start` (context `PaginatorTemplateContext`). */
  protected readonly startTemplate = contentChild<TemplateRef<PaginatorTemplateContext>>('start');
  /** Content rendered after the controls, by named reference `#end` (context `PaginatorTemplateContext`). */
  protected readonly endTemplate = contentChild<TemplateRef<PaginatorTemplateContext>>('end');
  /** Page-size option and selected value, by named reference `#rowsPerPageOption` (context `PaginatorDropdownOptionContext`). */
  protected readonly rowsPerPageOptionTemplate = contentChild<TemplateRef<PaginatorDropdownOptionContext>>('rowsPerPageOption');
  /** Jump-to-page option and selected value, by named reference `#jumpToPageOption` (context `PaginatorDropdownOptionContext<number>`). */
  protected readonly jumpToPageOptionTemplate = contentChild<TemplateRef<PaginatorDropdownOptionContext<number>>>('jumpToPageOption');

  /** Value of the page-size `med-select`, kept in sync with `rows()` (see constructor). */
  protected readonly rowsControl = new FormControl<number | typeof SHOW_ALL | null>(null);
  /** Value of the jump-to-page `med-select`, kept in sync with `currentPage()` (see constructor). */
  protected readonly jumpControl = new FormControl<number | null>(null);

  /** ARIA APG toolbar pattern: one tab stop for the navigation buttons as a whole, Arrow keys roving-focus between the enabled controls. */
  private readonly rovingIndex = signal(0);

  private readonly navButtons = viewChildren<ElementRef<HTMLButtonElement>>('navButton');

  protected readonly pageCount = computed(() => Math.max(1, Math.ceil(this.totalRecords() / Math.max(1, this.rows()))));
  protected readonly currentPage = computed(() => Math.min(this.pageCount() - 1, Math.floor(this.first() / Math.max(1, this.rows()))));
  protected readonly canPrev = computed(() => this.currentPage() > 0);
  protected readonly canNext = computed(() => this.currentPage() < this.pageCount() - 1);

  protected readonly state = computed<PaginatorPageEvent>(() => ({
    first: this.first(),
    rows: this.rows(),
    page: this.currentPage(),
    pageCount: this.pageCount(),
  }));

  protected readonly visiblePages = computed(() => {
    const pageCount = this.pageCount();
    const windowSize = Math.min(this.pageLinkCount(), pageCount);
    const current = this.currentPage();
    let start = Math.max(0, current - Math.floor(windowSize / 2));
    const end = Math.min(pageCount, start + windowSize);
    start = Math.max(0, end - windowSize);
    return Array.from({ length: end - start }, (_, i) => start + i);
  });

  /** The page-number buttons actually rendered: none when `showPageLinks` is off. */
  protected readonly renderedPages = computed(() => (this.showPageLinks() ? this.visiblePages() : []));

  private readonly numberFormat = computed(() => {
    const locale = this.locale();
    return locale ? new Intl.NumberFormat(locale) : null;
  });

  private readonly hasShowAllOption = computed(() => (this.rowsPerPageOptions() ?? []).some((option) => typeof option !== 'number'));

  protected readonly rowsSelectOptions = computed<SelectOption<number | typeof SHOW_ALL>[]>(() =>
    (this.rowsPerPageOptions() ?? []).map((option) =>
      typeof option === 'number' ? { label: this.formatNumber(option), value: option } : { label: option.showAll, value: SHOW_ALL },
    ),
  );

  protected readonly jumpSelectOptions = computed<SelectOption<number>[]>(() =>
    Array.from({ length: this.pageCount() }, (_, page) => ({ label: this.formatNumber(page + 1), value: page })),
  );

  protected readonly summaryLabel = computed(() => {
    const total = this.totalRecords();
    const first = total === 0 ? 0 : Math.min(total, this.first() + 1);
    const last = Math.min(total, this.first() + this.rows());
    const reportTemplate = this.currentPageReportTemplate();
    const format = (value: number) => this.formatNumber(value);
    if (reportTemplate !== null) {
      return reportTemplate
        .replaceAll('{first}', format(first))
        .replaceAll('{last}', format(last))
        .replaceAll('{totalRecords}', format(total))
        .replaceAll('{currentPage}', format(this.currentPage() + 1))
        .replaceAll('{totalPages}', format(this.pageCount()))
        .replaceAll('{rows}', format(this.rows()));
    }
    const labelTemplate = this.summaryLabelTemplate();
    if (labelTemplate === DEFAULT_SUMMARY_LABEL) {
      return `Showing ${format(first)}-${format(last)} of ${format(total)}`;
    }
    return labelTemplate(first, last, total);
  });

  /** Roving toolbar slot layout: `[First?, Prev, ...pages, Next, Last?]` — `First`/`Last` only occupy a slot when `showFirstLastIcon()` is on, pages only when `showPageLinks()` is on. */
  protected readonly firstButtonSlot = computed(() => (this.showFirstLastIcon() ? 0 : -1));
  protected readonly prevButtonSlot = computed(() => (this.showFirstLastIcon() ? 1 : 0));
  protected readonly pageSlotOffset = computed(() => this.prevButtonSlot() + 1);
  protected readonly nextButtonSlot = computed(() => this.pageSlotOffset() + this.renderedPages().length);
  protected readonly lastButtonSlot = computed(() => (this.showFirstLastIcon() ? this.nextButtonSlot() + 1 : -1));

  constructor() {
    // Signal state -> dropdowns. `emitEvent: false` keeps these writes from echoing back as user choices.
    effect(() => {
      const value = this.hasShowAllOption() && this.totalRecords() > 0 && this.rows() === this.totalRecords() ? SHOW_ALL : this.rows();
      untracked(() => this.rowsControl.setValue(value, { emitEvent: false }));
    });
    effect(() => {
      const page = this.currentPage();
      untracked(() => this.jumpControl.setValue(page, { emitEvent: false }));
    });

    // Dropdowns -> signal state: only user choices reach these subscriptions.
    this.rowsControl.valueChanges.pipe(takeUntilDestroyed()).subscribe((value) => {
      if (value !== null) {
        this.applyRows(value === SHOW_ALL ? this.totalRecords() : value);
      }
    });
    this.jumpControl.valueChanges.pipe(takeUntilDestroyed()).subscribe((page) => {
      if (page !== null && page !== this.currentPage()) {
        this.goToPage(page);
      }
    });
  }

  /** Formats `value` with the `locale` number format, or as a plain number when no locale is set. */
  protected formatNumber(value: number): string {
    return this.numberFormat()?.format(value) ?? String(value);
  }

  protected prev(): void {
    this.goToPage(this.currentPage() - 1);
  }

  protected next(): void {
    this.goToPage(this.currentPage() + 1);
  }

  protected goToPage(page: number): void {
    const clamped = Math.min(this.pageCount() - 1, Math.max(0, page));
    this.first.set(clamped * this.rows());
    this.pageChange.emit({ first: this.first(), rows: this.rows(), page: clamped, pageCount: this.pageCount() });
  }

  /** A new page size resets `first` to `0` and emits `pageChange` with the new state. A show-all choice with no records keeps the current size. */
  private applyRows(rows: number): void {
    const next = rows > 0 ? rows : this.rows();
    this.rows.set(next);
    this.first.set(0);
    this.pageChange.emit({ first: 0, rows: next, page: 0, pageCount: this.pageCount() });
  }

  /** Commits on `change` (Enter or blur) — clamps to `[1, pageCount()]`, same clamping `goToPage()` already applies for any other navigation action. */
  protected onJumpToPage(event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    if (Number.isNaN(value)) {
      return;
    }
    this.goToPage(value - 1);
  }

  /** Total toolbar slots: `[First?, Prev, ...renderedPages, Next, Last?]`, see `firstButtonSlot`/etc. above. */
  private slotCount(): number {
    return (this.lastButtonSlot() >= 0 ? this.lastButtonSlot() : this.nextButtonSlot()) + 1;
  }

  private isSlotEnabled(slot: number): boolean {
    if (slot === this.firstButtonSlot() || slot === this.prevButtonSlot()) {
      return this.canPrev();
    }
    if (slot === this.nextButtonSlot() || slot === this.lastButtonSlot()) {
      return this.canNext();
    }
    return true; // page-number slots are always clickable
  }

  private enabledSlots(): number[] {
    return Array.from({ length: this.slotCount() }, (_, i) => i).filter((i) => this.isSlotEnabled(i));
  }

  /** Falls back to the current page's slot (or the first enabled slot) if the last-focused control became disabled/out of range, e.g. after `totalRecords`/`first` changed under the toolbar. */
  private effectiveRovingIndex(): number {
    const enabled = this.enabledSlots();
    if (enabled.length === 0) {
      return 0;
    }
    const current = this.rovingIndex();
    if (enabled.includes(current)) {
      return current;
    }
    const currentPageSlot = this.renderedPages().indexOf(this.currentPage()) + this.pageSlotOffset();
    if (currentPageSlot >= this.pageSlotOffset() && enabled.includes(currentPageSlot)) {
      return currentPageSlot;
    }
    return enabled[0];
  }

  /** Roving tabindex: only the current roving control is in the Tab order (`0`); every other enabled control is `-1` and reachable via Arrow keys instead. */
  protected tabIndexFor(slot: number): number {
    return this.effectiveRovingIndex() === slot ? 0 : -1;
  }

  /** Focusing a control (Tab, or a roving-tabindex Arrow move) makes it the toolbar's single tab stop. */
  protected onFocus(slot: number): void {
    this.rovingIndex.set(slot);
  }

  protected onKeydown(event: KeyboardEvent, slot: number): void {
    const enabled = this.enabledSlots();
    if (enabled.length === 0) {
      return;
    }

    const position = enabled.indexOf(slot);
    let targetSlot: number | null = null;
    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault();
        targetSlot = enabled[(position + 1 + enabled.length) % enabled.length];
        break;
      case 'ArrowLeft':
        event.preventDefault();
        targetSlot = enabled[(position - 1 + enabled.length) % enabled.length];
        break;
      case 'Home':
        event.preventDefault();
        targetSlot = enabled[0];
        break;
      case 'End':
        event.preventDefault();
        targetSlot = enabled[enabled.length - 1];
        break;
    }

    if (targetSlot !== null) {
      this.rovingIndex.set(targetSlot);
      this.navButtons()[targetSlot]?.nativeElement.focus();
    }
  }
}

/** Default `summaryLabelTemplate`; recognized by identity so the built-in label can apply `locale` formatting. */
function DEFAULT_SUMMARY_LABEL(first: number, last: number, total: number): string {
  return `Showing ${first}-${last} of ${total}`;
}
