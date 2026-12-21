import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { OverlayModule } from '@angular/cdk/overlay';
import { IconComponent } from '@medra.dev/ui/icon';
import { PaginatorComponent, PaginatorPageEvent } from './paginator.component';

function create(totalRecords: number, rows = 10) {
  const fixture = TestBed.createComponent(PaginatorComponent);
  fixture.componentRef.setInput('totalRecords', totalRecords);
  fixture.componentRef.setInput('rows', rows);
  fixture.detectChanges();
  return fixture;
}

function pageButtons(fixture: { nativeElement: HTMLElement }): HTMLButtonElement[] {
  return Array.from(fixture.nativeElement.querySelectorAll('button[aria-label^="Page "]'));
}

function prevButton(fixture: { nativeElement: HTMLElement }): HTMLButtonElement {
  return fixture.nativeElement.querySelector('button[aria-label="Previous page"]') as HTMLButtonElement;
}

function nextButton(fixture: { nativeElement: HTMLElement }): HTMLButtonElement {
  return fixture.nativeElement.querySelector('button[aria-label="Next page"]') as HTMLButtonElement;
}

// jsdom has no layout, so `cdk-virtual-scroll-viewport` (inside med-select's panel) measures a
// zero-height viewport and renders no rows. Give it a measured size so option rows exist in the DOM.
let restoreLayout: (() => void) | null = null;
function fakeViewportLayout(): void {
  if (restoreLayout) return;
  const clientHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'clientHeight');
  const clientWidth = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'clientWidth');
  Object.defineProperty(HTMLElement.prototype, 'clientHeight', { configurable: true, get: () => 300 });
  Object.defineProperty(HTMLElement.prototype, 'clientWidth', { configurable: true, get: () => 300 });
  restoreLayout = () => {
    if (clientHeight) Object.defineProperty(HTMLElement.prototype, 'clientHeight', clientHeight);
    else delete (HTMLElement.prototype as unknown as Record<string, unknown>)['clientHeight'];
    if (clientWidth) Object.defineProperty(HTMLElement.prototype, 'clientWidth', clientWidth);
    else delete (HTMLElement.prototype as unknown as Record<string, unknown>)['clientWidth'];
  };
}

function cleanupOverlays(): void {
  restoreLayout?.();
  restoreLayout = null;
  document.querySelectorAll('.cdk-overlay-container').forEach((el) => el.remove());
}

async function settle(fixture: ComponentFixture<unknown>): Promise<void> {
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
  await new Promise((resolve) => setTimeout(resolve, 0));
  fixture.detectChanges();
}

function combobox(fixture: { nativeElement: HTMLElement }, label: string): HTMLElement | null {
  return fixture.nativeElement.querySelector(`med-select [role="combobox"][aria-label="${label}"]`);
}

function openOptions(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>('[role="listbox"] [role="option"]'));
}

async function openDropdown(fixture: ComponentFixture<unknown>, label: string): Promise<void> {
  fakeViewportLayout();
  combobox(fixture, label)!.click();
  await settle(fixture);
}

async function openOptionLabels(fixture: ComponentFixture<unknown>, label: string): Promise<string[]> {
  await openDropdown(fixture, label);
  return openOptions().map((el) => (el.textContent ?? '').trim());
}

async function chooseOption(fixture: ComponentFixture<unknown>, label: string, optionText: string): Promise<void> {
  await openDropdown(fixture, label);
  const option = openOptions().find((el) => (el.textContent ?? '').trim() === optionText);
  expect(option).toBeDefined();
  // med-select picks an option on pointerdown, as a real click does before the click event.
  option!.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, cancelable: true }));
  option!.click();
  await settle(fixture);
}

describe('PaginatorComponent', () => {
  it('renders one page button per page when total fits within pageLinkCount', () => {
    const fixture = create(35, 10); // 4 pages
    expect(pageButtons(fixture)).toHaveLength(4);
    expect(pageButtons(fixture).map((b) => b.textContent?.trim())).toEqual(['1', '2', '3', '4']);
  });

  it('disables Previous on the first page and Next on the last page', () => {
    const fixture = create(35, 10);
    expect(prevButton(fixture).disabled).toBe(true);
    expect(nextButton(fixture).disabled).toBe(false);
  });

  it('marks the current page with aria-current="page"', () => {
    const fixture = create(35, 10);
    const current = fixture.nativeElement.querySelector('[aria-current="page"]');
    expect(current?.textContent?.trim()).toBe('1');
  });

  it('clicking a page number updates first and emits pageChange', () => {
    const fixture = create(35, 10);
    const received: unknown[] = [];
    fixture.componentInstance.pageChange.subscribe((event) => received.push(event));

    pageButtons(fixture)[2].click(); // page 3 (0-based index 2)
    fixture.detectChanges();

    expect(fixture.componentInstance.first()).toBe(20);
    expect(received).toEqual([{ first: 20, rows: 10, page: 2, pageCount: 4 }]);
  });

  it('Next/Previous move one page at a time', () => {
    const fixture = create(35, 10);
    nextButton(fixture).click();
    fixture.detectChanges();
    expect(fixture.componentInstance.first()).toBe(10);

    nextButton(fixture).click();
    fixture.detectChanges();
    expect(fixture.componentInstance.first()).toBe(20);

    prevButton(fixture).click();
    fixture.detectChanges();
    expect(fixture.componentInstance.first()).toBe(10);
  });

  it('first supports two-way binding via [(first)]', () => {
    const fixture = create(35, 10);
    fixture.componentRef.setInput('first', 20);
    fixture.detectChanges();

    const current = fixture.nativeElement.querySelector('[aria-current="page"]');
    expect(current?.textContent?.trim()).toBe('3');
  });

  it('windows the page-number range around the current page when there are more pages than pageLinkCount', () => {
    const fixture = create(200, 10); // 20 pages
    fixture.componentRef.setInput('pageLinkCount', 5);
    fixture.componentRef.setInput('first', 90); // page index 9 (page 10)
    fixture.detectChanges();

    expect(pageButtons(fixture).map((b) => b.textContent?.trim())).toEqual(['8', '9', '10', '11', '12']);
  });

  it('clamps the window at the last page instead of running past it', () => {
    const fixture = create(200, 10); // 20 pages
    fixture.componentRef.setInput('pageLinkCount', 5);
    fixture.componentRef.setInput('first', 190); // last page (index 19)
    fixture.detectChanges();

    expect(pageButtons(fixture).map((b) => b.textContent?.trim())).toEqual(['16', '17', '18', '19', '20']);
  });

  it('shows a "Showing X-Y of Z" summary by default', () => {
    const fixture = create(35, 10);
    expect(fixture.nativeElement.textContent).toContain('Showing 1-10 of 35');
  });

  it('the summary caps the upper bound at totalRecords on the last (partial) page', () => {
    const fixture = create(35, 10);
    fixture.componentRef.setInput('first', 30);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Showing 31-35 of 35');
  });

  it('hides the summary when showSummary is false', () => {
    const fixture = create(35, 10);
    fixture.componentRef.setInput('showSummary', false);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).not.toContain('Showing');
  });

  it('treats zero total records as a single, empty page and does not crash', () => {
    const fixture = create(0, 10);
    expect(pageButtons(fixture)).toHaveLength(1);
    expect(prevButton(fixture).disabled).toBe(true);
    expect(nextButton(fixture).disabled).toBe(true);
  });

  it('overrides previousLabel/nextLabel/pageLabel via their aria-label inputs', () => {
    const fixture = create(35, 10);
    fixture.componentRef.setInput('previousLabel', 'Página anterior');
    fixture.componentRef.setInput('nextLabel', 'Próxima página');
    fixture.componentRef.setInput('pageLabel', 'Página');
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('button[aria-label="Página anterior"]')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('button[aria-label="Próxima página"]')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('button[aria-label="Página 1"]')).not.toBeNull();
  });

  it('overrides the summary text via summaryLabelTemplate', () => {
    const fixture = create(35, 10);
    fixture.componentRef.setInput('summaryLabelTemplate', (first: number, last: number, total: number) => `${first}–${last} / ${total} items`);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('1–10 / 35 items');
    expect(fixture.nativeElement.textContent).not.toContain('Showing');
  });

  it('role="toolbar" wraps Prev, the page buttons, and Next as a single group', () => {
    const fixture = create(35, 10);
    expect(fixture.nativeElement.querySelector('div[role="toolbar"]')).not.toBeNull();
  });

  it('roving tabindex: only one control is in the Tab order at a time, defaulting to the current page', () => {
    const fixture = create(35, 10); // 4 pages, on page 1: Prev disabled
    const all = [prevButton(fixture), ...pageButtons(fixture), nextButton(fixture)];
    expect(all.map((b) => b.tabIndex)).toEqual([-1, 0, -1, -1, -1, -1]);
  });

  it('ArrowRight moves the roving tab stop across page buttons and onto Next', () => {
    const fixture = create(35, 10); // 4 pages
    const pages = pageButtons(fixture);
    pages[0].dispatchEvent(new Event('focus'));
    fixture.detectChanges();

    pages[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    fixture.detectChanges();
    expect(document.activeElement).toBe(pages[1]);

    pages[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    fixture.detectChanges();
    pages[2].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    fixture.detectChanges();
    pages[3].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    fixture.detectChanges();
    // Page 4 (last page) -> ArrowRight reaches Next.
    expect(document.activeElement).toBe(nextButton(fixture));
  });

  it('ArrowLeft from the first page skips the disabled Prev and wraps to Next', () => {
    const fixture = create(35, 10); // 4 pages, on page 1: Prev is disabled
    const pages = pageButtons(fixture);
    pages[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    fixture.detectChanges();
    expect(document.activeElement).toBe(nextButton(fixture));
  });

  it('Home/End jump the roving tab stop to the first/last enabled control', () => {
    const fixture = create(35, 10); // 4 pages, Prev disabled on page 1
    const pages = pageButtons(fixture);
    pages[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'End' }));
    fixture.detectChanges();
    expect(document.activeElement).toBe(nextButton(fixture));

    nextButton(fixture).dispatchEvent(new KeyboardEvent('keydown', { key: 'Home' }));
    fixture.detectChanges();
    // Prev is disabled, so Home lands on the first enabled control: page 1.
    expect(document.activeElement).toBe(pages[0]);
  });

  describe('rowsPerPageOptions', () => {
    beforeEach(() => TestBed.configureTestingModule({ imports: [OverlayModule] }));
    afterEach(() => cleanupOverlays());

    it('renders no page-size dropdown when rowsPerPageOptions is not set (default)', () => {
      const fixture = create(35, 10);
      expect(combobox(fixture, 'Rows per page')).toBeNull();
    });

    it('renders a med-select with one option per value, current rows selected', async () => {
      const fixture = create(35, 10);
      fixture.componentRef.setInput('rowsPerPageOptions', [10, 20, 50]);
      await settle(fixture);

      expect(fixture.nativeElement.querySelector('med-select')).not.toBeNull();
      expect(combobox(fixture, 'Rows per page')!.textContent).toContain('10');
      expect(await openOptionLabels(fixture, 'Rows per page')).toEqual(['10', '20', '50']);
    });

    it('NAV-022.S1: choosing a new page size updates rows, resets first to 0, and emits pageChange', async () => {
      const fixture = create(95, 10); // 10 pages, starting on page 1
      fixture.componentRef.setInput('rowsPerPageOptions', [10, 20, 50]);
      fixture.componentInstance.first.set(30); // page 4
      await settle(fixture);
      const emitted = jest.fn();
      fixture.componentInstance.pageChange.subscribe(emitted);

      await chooseOption(fixture, 'Rows per page', '20');

      expect(fixture.componentInstance.rows()).toBe(20);
      expect(fixture.componentInstance.first()).toBe(0);
      expect(emitted).toHaveBeenCalledWith({ first: 0, rows: 20, page: 0, pageCount: 5 });
    });

    it('an unbound consumer using [rows] one-way is unaffected by rows becoming a model()', async () => {
      const fixture = create(35, 10);
      expect(fixture.componentInstance.rows()).toBe(10);
      fixture.componentRef.setInput('rowsPerPageOptions', [10, 20]);
      await settle(fixture);
      await chooseOption(fixture, 'Rows per page', '20');
      expect(fixture.componentInstance.rows()).toBe(20);
    });

    it('follows rows changed from outside', async () => {
      const fixture = create(35, 10);
      fixture.componentRef.setInput('rowsPerPageOptions', [10, 20]);
      await settle(fixture);
      fixture.componentRef.setInput('rows', 20);
      await settle(fixture);
      expect(combobox(fixture, 'Rows per page')!.textContent).toContain('20');
    });

    it('uses a custom rowsPerPageLabel', async () => {
      const fixture = create(35, 10);
      fixture.componentRef.setInput('rowsPerPageOptions', [10, 20]);
      fixture.componentRef.setInput('rowsPerPageLabel', 'Per page');
      await settle(fixture);
      expect(combobox(fixture, 'Per page')).not.toBeNull();
      expect(fixture.nativeElement.textContent).toContain('Per page');
    });
  });

  describe('showFirstLastIcon', () => {
    function firstButton(fixture: { nativeElement: HTMLElement }): HTMLButtonElement | null {
      return fixture.nativeElement.querySelector('button[aria-label="First page"]');
    }

    function lastButton(fixture: { nativeElement: HTMLElement }): HTMLButtonElement | null {
      return fixture.nativeElement.querySelector('button[aria-label="Last page"]');
    }

    it('renders no First/Last buttons by default (see class doc)', () => {
      const fixture = create(35, 10);
      expect(firstButton(fixture)).toBeNull();
      expect(lastButton(fixture)).toBeNull();
    });

    it('renders First/Last buttons when enabled, disabled together with Prev/Next', () => {
      const fixture = create(35, 10); // page 1 of 4
      fixture.componentRef.setInput('showFirstLastIcon', true);
      fixture.detectChanges();

      expect(firstButton(fixture)?.disabled).toBe(true); // on the first page
      expect(lastButton(fixture)?.disabled).toBe(false);
    });

    it('clicking Last jumps straight to the last page; First jumps back to the first', () => {
      const fixture = create(35, 10); // 4 pages
      fixture.componentRef.setInput('showFirstLastIcon', true);
      fixture.detectChanges();

      lastButton(fixture)!.click();
      fixture.detectChanges();
      expect(fixture.componentInstance.first()).toBe(30); // page 4

      firstButton(fixture)!.click();
      fixture.detectChanges();
      expect(fixture.componentInstance.first()).toBe(0); // page 1
    });

    it('joins the roving toolbar as [First, Prev, ...pages, Next, Last] — Home/End land on First/Last, not Prev/Next', () => {
      const fixture = create(35, 10); // 4 pages
      fixture.componentRef.setInput('showFirstLastIcon', true);
      fixture.componentRef.setInput('first', 10); // page 2, so Prev/Next are both enabled
      fixture.detectChanges();

      const pages = pageButtons(fixture);
      pages[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'Home' }));
      fixture.detectChanges();
      expect(document.activeElement).toBe(firstButton(fixture));

      firstButton(fixture)!.dispatchEvent(new KeyboardEvent('keydown', { key: 'End' }));
      fixture.detectChanges();
      expect(document.activeElement).toBe(lastButton(fixture));
    });

    it('uses custom firstPageLabel/lastPageLabel', () => {
      const fixture = create(35, 10);
      fixture.componentRef.setInput('showFirstLastIcon', true);
      fixture.componentRef.setInput('firstPageLabel', 'Primeira página');
      fixture.componentRef.setInput('lastPageLabel', 'Última página');
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('button[aria-label="Primeira página"]')).not.toBeNull();
      expect(fixture.nativeElement.querySelector('button[aria-label="Última página"]')).not.toBeNull();
    });
  });

  describe('showJumpToPageInput', () => {
    function jumpInput(fixture: { nativeElement: HTMLElement }): HTMLInputElement | null {
      return fixture.nativeElement.querySelector('input[type="number"]');
    }

    it('renders no jump-to-page input by default', () => {
      const fixture = create(35, 10);
      expect(jumpInput(fixture)).toBeNull();
    });

    it('shows the 1-based current page as its value', () => {
      const fixture = create(35, 10);
      fixture.componentRef.setInput('showJumpToPageInput', true);
      fixture.componentRef.setInput('first', 10); // page 2
      fixture.detectChanges();
      expect(jumpInput(fixture)?.value).toBe('2');
    });

    it('committing a new value navigates to that page (1-based) and emits pageChange', () => {
      const fixture = create(95, 10); // 10 pages
      fixture.componentRef.setInput('showJumpToPageInput', true);
      fixture.detectChanges();
      const emitted = jest.fn();
      fixture.componentInstance.pageChange.subscribe(emitted);

      const input = jumpInput(fixture)!;
      input.value = '7';
      input.dispatchEvent(new Event('change'));
      fixture.detectChanges();

      expect(fixture.componentInstance.first()).toBe(60); // page 7, 0-based index 6
      expect(emitted).toHaveBeenCalledWith({ first: 60, rows: 10, page: 6, pageCount: 10 });
    });

    it('clamps an out-of-range value to the valid page range', () => {
      const fixture = create(35, 10); // 4 pages
      fixture.componentRef.setInput('showJumpToPageInput', true);
      fixture.detectChanges();

      const input = jumpInput(fixture)!;
      input.value = '999';
      input.dispatchEvent(new Event('change'));
      fixture.detectChanges();

      expect(fixture.componentInstance.first()).toBe(30); // clamped to the last page (4)
    });

    it('uses a custom jumpToPageLabel', () => {
      const fixture = create(35, 10);
      fixture.componentRef.setInput('showJumpToPageInput', true);
      fixture.componentRef.setInput('jumpToPageLabel', 'Ir para a página');
      fixture.detectChanges();
      expect(jumpInput(fixture)?.getAttribute('aria-label')).toBe('Ir para a página');
    });
  });

  // @scenario UI-007.S2
  describe('alwaysShow and currentPageReportTemplate (Wave 2)', () => {
    it('hides the paginator when alwaysShow is false and there is only one page', () => {
      const fixture = create(5, 10);
      fixture.componentRef.setInput('alwaysShow', false);
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('nav')).toBeNull();
    });

    it('keeps the paginator visible when alwaysShow is false and there are multiple pages', () => {
      const fixture = create(25, 10);
      fixture.componentRef.setInput('alwaysShow', false);
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('nav')).not.toBeNull();
    });

    it('formats the page report using currentPageReportTemplate placeholders', () => {
      const fixture = create(35, 10);
      fixture.componentRef.setInput('first', 10);
      fixture.componentRef.setInput('currentPageReportTemplate', 'Page {currentPage} of {totalPages} ({first}-{last} / {totalRecords})');
      fixture.detectChanges();

      expect(fixture.nativeElement.textContent).toContain('Page 2 of 4 (11-20 / 35)');
    });
  });
});

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [PaginatorComponent],
  template: `
    <med-paginator [totalRecords]="50" [rows]="10">
      <ng-template #start let-state><span data-testid="start">{{ state.page + 1 }} of {{ state.pageCount }}</span></ng-template>
      <ng-template #end let-state><span data-testid="end">first={{ state.first }} rows={{ state.rows }}</span></ng-template>
    </med-paginator>
  `,
})
class StartEndHost {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [PaginatorComponent],
  template: `
    <med-paginator [totalRecords]="100" [(rows)]="rows" [rowsPerPageOptions]="[10, 20]">
      <ng-template #rowsPerPageOption let-option><span data-testid="size-option">{{ option.value }} per page</span></ng-template>
    </med-paginator>
  `,
})
class RowsOptionTemplateHost {
  readonly rows = signal(10);
}

describe('PaginatorComponent parity features', () => {
  beforeEach(() => TestBed.configureTestingModule({ imports: [OverlayModule] }));
  afterEach(() => cleanupOverlays());

  function summary(fixture: { nativeElement: HTMLElement }): HTMLElement {
    return fixture.nativeElement.querySelector('nav > span') as HTMLElement;
  }

  describe('NAV-026: page links visibility and live report', () => {
    it('NAV-026.S1: report-only paginator hides page buttons and keeps Prev/Next in the roving toolbar', () => {
      const fixture = create(120, 10);
      fixture.componentRef.setInput('showPageLinks', false);
      fixture.componentRef.setInput('currentPageReportTemplate', '{first} - {last} of {totalRecords}');
      fixture.detectChanges();

      nextButton(fixture).click();
      fixture.detectChanges();

      expect(pageButtons(fixture)).toHaveLength(0);
      expect(summary(fixture).textContent?.trim()).toBe('11 - 20 of 120');

      const prev = prevButton(fixture);
      prev.focus();
      prev.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
      fixture.detectChanges();
      expect(document.activeElement).toBe(nextButton(fixture));
    });

    it('showPageLinks defaults to true', () => {
      const fixture = create(35, 10);
      expect(pageButtons(fixture)).toHaveLength(4);
    });

    it('NAV-026.S2: the default summary is a polite live region', () => {
      const fixture = create(35, 10);
      expect(summary(fixture).textContent).toContain('Showing 1-10 of 35');
      expect(summary(fixture).getAttribute('aria-live')).toBe('polite');
    });
  });

  describe('NAV-027: start and end templates', () => {
    it('NAV-027.S1: the start template receives the current state and follows page changes', () => {
      const fixture = TestBed.createComponent(StartEndHost);
      fixture.detectChanges();
      const start = () => fixture.nativeElement.querySelector('[data-testid="start"]') as HTMLElement;
      const end = () => fixture.nativeElement.querySelector('[data-testid="end"]') as HTMLElement;
      expect(start().textContent?.trim()).toBe('1 of 5');

      pageButtons(fixture)[2].click(); // page 3
      fixture.detectChanges();

      expect(start().textContent?.trim()).toBe('3 of 5');
      expect(end().textContent?.trim()).toBe('first=20 rows=10');
      const nav = fixture.nativeElement.querySelector('nav') as HTMLElement;
      const toolbar = nav.querySelector('[role="toolbar"]') as HTMLElement;
      expect(start().compareDocumentPosition(toolbar) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(end().compareDocumentPosition(toolbar) & Node.DOCUMENT_POSITION_PRECEDING).toBeTruthy();
    });

    it('renders nothing extra without templates', () => {
      const fixture = create(50, 10);
      expect(fixture.nativeElement.querySelector('[data-testid="start"]')).toBeNull();
      expect(fixture.nativeElement.querySelector('[data-testid="end"]')).toBeNull();
    });
  });

  describe('NAV-028: navigation icons', () => {
    function iconIn(fixture: ComponentFixture<unknown>, label: string): string {
      const button = fixture.debugElement.query(By.css(`button[aria-label="${label}"]`));
      return (button.query(By.directive(IconComponent)).componentInstance as IconComponent).name();
    }

    it('NAV-028.S1: a custom next icon keeps the accessible name', () => {
      const fixture = create(35, 10);
      fixture.componentRef.setInput('nextPageIcon', 'arrow-right');
      fixture.detectChanges();

      expect(iconIn(fixture, 'Next page')).toBe('arrow-right');
      expect(nextButton(fixture).getAttribute('aria-label')).toBe('Next page');
    });

    it('defaults to the chevron icons and accepts first/previous/last overrides', () => {
      const fixture = create(35, 10);
      fixture.componentRef.setInput('showFirstLastIcon', true);
      fixture.detectChanges();
      expect(iconIn(fixture, 'First page')).toBe('fa-solid fa-angles-left');
      expect(iconIn(fixture, 'Previous page')).toBe('fa-solid fa-chevron-left');
      expect(iconIn(fixture, 'Next page')).toBe('fa-solid fa-chevron-right');
      expect(iconIn(fixture, 'Last page')).toBe('fa-solid fa-angles-right');

      fixture.componentRef.setInput('firstPageIcon', 'backward');
      fixture.componentRef.setInput('previousPageIcon', 'arrow-left');
      fixture.componentRef.setInput('lastPageIcon', 'forward');
      fixture.detectChanges();
      expect(iconIn(fixture, 'First page')).toBe('backward');
      expect(iconIn(fixture, 'Previous page')).toBe('arrow-left');
      expect(iconIn(fixture, 'Last page')).toBe('forward');
    });
  });

  describe('NAV-029: jump-to-page dropdown', () => {
    it('is not rendered by default', () => {
      const fixture = create(12, 1);
      expect(combobox(fixture, 'Go to page')).toBeNull();
    });

    it('NAV-029.S1: choosing page 7 navigates and emits pageChange', async () => {
      const fixture = create(12, 1);
      fixture.componentRef.setInput('showJumpToPageDropdown', true);
      await settle(fixture);
      const emitted: PaginatorPageEvent[] = [];
      fixture.componentInstance.pageChange.subscribe((event) => emitted.push(event));

      expect(combobox(fixture, 'Go to page')!.textContent).toContain('1');
      await chooseOption(fixture, 'Go to page', '7');

      expect(fixture.componentInstance.first()).toBe(6);
      expect(emitted).toEqual([{ first: 6, rows: 1, page: 6, pageCount: 12 }]);
      expect(combobox(fixture, 'Go to page')!.textContent).toContain('7');
    });

    it('lists one 1-based option per page and is independent of showJumpToPageInput', async () => {
      const fixture = create(12, 1);
      fixture.componentRef.setInput('showJumpToPageDropdown', true);
      await settle(fixture);
      expect(fixture.nativeElement.querySelector('input[type="number"]')).toBeNull();
      expect(await openOptionLabels(fixture, 'Go to page')).toEqual(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']);
    });

    it('follows page changes made with the navigation buttons', async () => {
      const fixture = create(12, 1);
      fixture.componentRef.setInput('showJumpToPageDropdown', true);
      await settle(fixture);
      nextButton(fixture).click();
      await settle(fixture);
      expect(combobox(fixture, 'Go to page')!.textContent?.trim()).toBe('2');
    });
  });

  describe('NAV-030: show-all page size', () => {
    it('NAV-030.S1: choosing "All" shows every record on one page and stays selected', async () => {
      const fixture = create(97, 10);
      fixture.componentRef.setInput('rowsPerPageOptions', [10, 20, { showAll: 'All' }]);
      fixture.componentInstance.first.set(20);
      await settle(fixture);
      const emitted: PaginatorPageEvent[] = [];
      fixture.componentInstance.pageChange.subscribe((event) => emitted.push(event));

      expect(await openOptionLabels(fixture, 'Rows per page')).toEqual(['10', '20', 'All']);
      const all = openOptions().find((el) => (el.textContent ?? '').trim() === 'All')!;
      all.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, cancelable: true }));
      all.click();
      await settle(fixture);

      expect(fixture.componentInstance.rows()).toBe(97);
      expect(fixture.componentInstance.first()).toBe(0);
      expect(pageButtons(fixture)).toHaveLength(1);
      expect(emitted).toEqual([{ first: 0, rows: 97, page: 0, pageCount: 1 }]);
      expect(combobox(fixture, 'Rows per page')!.textContent?.trim()).toBe('All');
    });
  });

  describe('NAV-031: locale number formatting', () => {
    it('NAV-031.S1: groups numbers in the summary and page buttons for de-DE', () => {
      const fixture = create(12500, 10);
      fixture.componentRef.setInput('locale', 'de-DE');
      fixture.componentRef.setInput('first', 12490);
      fixture.detectChanges();

      expect(summary(fixture).textContent?.trim()).toBe('Showing 12.491-12.500 of 12.500');
      const labels = pageButtons(fixture).map((b) => b.textContent?.trim());
      expect(labels[labels.length - 1]).toBe('1.250');
    });

    it('renders plain numbers without a locale', () => {
      const fixture = create(12500, 10);
      fixture.componentRef.setInput('first', 12490);
      fixture.detectChanges();
      expect(summary(fixture).textContent?.trim()).toBe('Showing 12491-12500 of 12500');
    });
  });

  describe('NAV-033: dropdown customization', () => {
    it('NAV-033.S1: a #rowsPerPageOption template renders each option and choosing one sets rows', async () => {
      const fixture = TestBed.createComponent(RowsOptionTemplateHost);
      await settle(fixture);

      expect(await openOptionLabels(fixture, 'Rows per page')).toEqual(['10 per page', '20 per page']);
      const twenty = openOptions().find((el) => (el.textContent ?? '').trim() === '20 per page')!;
      twenty.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, cancelable: true }));
      twenty.click();
      await settle(fixture);

      expect(fixture.componentInstance.rows()).toBe(20);
      expect(combobox(fixture, 'Rows per page')!.textContent?.trim()).toBe('20 per page');
    });

    it('NAV-033.S2: dropdownIcon and dropdownScrollHeight reach the page-size dropdown', async () => {
      const fixture = create(1000, 5);
      fixture.componentRef.setInput('rowsPerPageOptions', Array.from({ length: 20 }, (_, i) => (i + 1) * 5));
      fixture.componentRef.setInput('dropdownIcon', 'chevron-up-down');
      fixture.componentRef.setInput('dropdownScrollHeight', '160px');
      await settle(fixture);

      const trigger = fixture.debugElement.query(By.css('med-select [role="combobox"]'));
      const icons = trigger.queryAll(By.directive(IconComponent)).map((d) => (d.componentInstance as IconComponent).name());
      expect(icons).toContain('chevron-up-down');
      expect(icons).not.toContain('fa-solid fa-chevron-down');

      await openDropdown(fixture, 'Rows per page');
      const viewport = document.querySelector('[role="listbox"] cdk-virtual-scroll-viewport') as HTMLElement;
      expect(viewport.style.height).toBe('160px');
    });

    it('forwards appendTo to the dropdowns (default body)', async () => {
      const fixture = create(35, 10);
      fixture.componentRef.setInput('rowsPerPageOptions', [10, 20]);
      await settle(fixture);
      await openDropdown(fixture, 'Rows per page');
      expect(fixture.nativeElement.querySelector('[role="listbox"]')).toBeNull();
      cleanupOverlays();

      const selfFixture = create(35, 10);
      selfFixture.componentRef.setInput('rowsPerPageOptions', [10, 20]);
      selfFixture.componentRef.setInput('appendTo', 'self');
      await settle(selfFixture);
      await openDropdown(selfFixture, 'Rows per page');
      expect(selfFixture.nativeElement.querySelector('[role="listbox"]')).not.toBeNull();
    });

    it('applies transition-none to page-number buttons', () => {
      const fixture = create(35, 10);
      const pageButton = fixture.nativeElement.querySelector('button[aria-current="page"]') as HTMLButtonElement;
      expect(pageButton.classList.contains('transition-none')).toBe(true);
    });

    it('renders size-4 navigation icons on first, prev, next, and last buttons [ICO-004.S1]', () => {
      const fixture = create(35, 10);
      fixture.componentRef.setInput('showFirstLastIcon', true);
      fixture.detectChanges();
      for (const label of ['First page', 'Previous page', 'Next page', 'Last page']) {
        const icon = fixture.nativeElement.querySelector(`button[aria-label="${label}"] med-icon i`) as HTMLElement;
        expect(icon).not.toBeNull();
        expect(icon.classList.contains('size-4')).toBe(true);
      }
    });
  });

  it('does not use list markup inside the toolbar (a toolbar strips list semantics, so <li> would be orphaned)', () => {
    const fixture = create(100);
    const toolbar = fixture.nativeElement.querySelector('[role="toolbar"]') as HTMLElement;
    expect(toolbar.querySelector('ul, ol, li')).toBeNull();
    expect(toolbar.querySelectorAll('button').length).toBeGreaterThan(0);
  });
});
