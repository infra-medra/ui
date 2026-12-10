import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DataViewComponent } from './data-view.component';
import { SelectComponent } from '../select/select.component';
import { SelectOption } from '../select/select.types';

/** Picks the option at `index` in the embedded paginator's page-size `med-select`, by keyboard (jsdom does not lay out its virtualized option rows). */
function choosePageSize(fixture: ComponentFixture<unknown>, index: number): void {
  (fixture.nativeElement.querySelector('med-paginator med-select [role="combobox"]') as HTMLElement).click();
  fixture.detectChanges();
  const keys = ['Home', ...Array.from({ length: index }, () => 'ArrowDown'), 'Enter'];
  for (const key of keys) {
    document.querySelector('[role="listbox"]')!.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
    fixture.detectChanges();
  }
}

/** Values offered by the embedded paginator's page-size `med-select`. */
function pageSizeOptionValues(fixture: ComponentFixture<unknown>): unknown[] {
  const select = fixture.debugElement.query(By.css('med-paginator med-select'));
  expect(select).not.toBeNull();
  return (select.componentInstance as SelectComponent).options().map((option) => (option as SelectOption).value);
}


interface Product {
  readonly id: number;
  readonly name: string;
  readonly price: number;
}

const PRODUCTS: Product[] = [
  { id: 1, name: 'Widget', price: 30 },
  { id: 2, name: 'Gadget', price: 10 },
  { id: 3, name: 'Gizmo', price: 20 },
];

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [DataViewComponent],
  template: `
    <med-data-view
      [value]="products"
      [layout]="layout"
      [paginator]="paginator"
      [rows]="rows"
      [sortComparator]="comparator"
      [emptyLabel]="emptyLabel"
    >
      <ng-template #item let-item>
        <p class="item">{{ item.name }} - {{ item.price }}</p>
      </ng-template>
    </med-data-view>
  `,
})
class HostComponent {
  products: Product[] = PRODUCTS;
  layout: 'list' | 'grid' = 'list';
  paginator = false;
  rows = 10;
  comparator: ((a: Product, b: Product) => number) | null = null;
  emptyLabel = 'No results found';
}

function itemTexts(fixture: { nativeElement: HTMLElement }): string[] {
  return Array.from(fixture.nativeElement.querySelectorAll('.item')).map((el) => el.textContent?.trim() ?? '');
}

describe('DataViewComponent', () => {
  function create(configure?: (host: HostComponent) => void): ComponentFixture<HostComponent> {
    const fixture = TestBed.createComponent(HostComponent);
    configure?.(fixture.componentInstance);
    fixture.detectChanges();
    return fixture;
  }

  it('renders one projected item per entry in value, in the given order', () => {
    const fixture = create();
    expect(itemTexts(fixture)).toEqual(['Widget - 30', 'Gadget - 10', 'Gizmo - 20']);
  });

  it('renders an empty state when value is empty', () => {
    const fixture = create((host) => (host.products = []));
    expect(itemTexts(fixture)).toEqual([]);
    expect(fixture.nativeElement.textContent).toContain('No results found');
  });

  it('supports a custom emptyLabel', () => {
    const fixture = create((host) => {
      host.products = [];
      host.emptyLabel = 'Nothing here yet';
    });
    expect(fixture.nativeElement.textContent).toContain('Nothing here yet');
  });

  it('applies grid classes when layout is grid, list classes otherwise', () => {
    const listFixture = create();
    const container = listFixture.nativeElement.querySelector('div') as HTMLElement;
    expect(container.className).toContain('flex-col');

    const gridFixture = create((host) => (host.layout = 'grid'));
    const gridContainer = gridFixture.nativeElement.querySelector('div') as HTMLElement;
    expect(gridContainer.className).toContain('grid');
  });

  it('sortComparator reorders items without mutating the source array', () => {
    const fixture = create((host) => (host.comparator = (a, b) => a.price - b.price));
    expect(itemTexts(fixture)).toEqual(['Gadget - 10', 'Gizmo - 20', 'Widget - 30']);
    expect(fixture.componentInstance.products).toEqual(PRODUCTS); // original order untouched
  });

  it('null sortComparator (default) renders value as given', () => {
    const fixture = create();
    expect(itemTexts(fixture)).toEqual(['Widget - 30', 'Gadget - 10', 'Gizmo - 20']);
  });

  it('paginator=false renders every item, no <med-paginator>', () => {
    const fixture = create();
    expect(itemTexts(fixture).length).toBe(3);
    expect(fixture.nativeElement.querySelector('med-paginator')).toBeNull();
  });

  it('paginator=true slices items to the page size and renders <med-paginator>', () => {
    const fixture = create((host) => {
      host.paginator = true;
      host.rows = 2;
    });
    expect(itemTexts(fixture)).toEqual(['Widget - 30', 'Gadget - 10']);
    expect(fixture.nativeElement.querySelector('med-paginator')).not.toBeNull();
  });

  it('paginator is hidden once the (empty) dataset has zero items, even with paginator=true', () => {
    const fixture = create((host) => {
      host.paginator = true;
      host.products = [];
    });
    expect(fixture.nativeElement.querySelector('med-paginator')).toBeNull();
  });

  it('DAT-011.S1: sorts before paginating (page 2 reflects sorted order, not source order)', () => {
    const fixture = create((host) => {
      host.paginator = true;
      host.rows = 2;
      host.comparator = (a, b) => a.price - b.price;
    });
    const dataView = fixture.debugElement.query(By.directive(DataViewComponent)).componentInstance as DataViewComponent<Product>;
    dataView.first.set(2);
    fixture.detectChanges();
    expect(itemTexts(fixture)).toEqual(['Widget - 30']); // 3rd item by price, page 2 of size 2
  });
});

describe('DataViewComponent (header/footer/empty templates, filter, loading, lazy)', () => {
  @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
    imports: [DataViewComponent],
    template: `
      <med-data-view
        [value]="products"
        [paginator]="paginator"
        [rows]="rows"
        [filterPredicate]="filterPredicate"
        [loading]="loading"
        [lazy]="lazy"
        [lazyLoadOnInit]="lazyLoadOnInit"
        [totalRecords]="totalRecords"
        [rowsPerPageOptions]="rowsPerPageOptions"
        (lazyLoad)="onLazyLoad($event)"
      >
        @if (withHeader) {
          <ng-template #header let-items>
            <p class="header-marker">{{ items.length }} products</p>
          </ng-template>
        }
        @if (withFooter) {
          <ng-template #footer let-items>
            <p class="footer-marker">Total: {{ items.length }}</p>
          </ng-template>
        }
        @if (withEmpty) {
          <ng-template #empty>
            <p class="empty-marker">Nothing to show</p>
          </ng-template>
        }
        <ng-template #item let-item>
          <p class="item">{{ item.name }} - {{ item.price }}</p>
        </ng-template>
      </med-data-view>
    `,
  })
  class ExtHostComponent {
    products: Product[] = PRODUCTS;
    paginator = false;
    rows = 10;
    filterPredicate: ((item: Product, query: string) => boolean) | null = null;
    loading = false;
    lazy = false;
    lazyLoadOnInit = true;
    totalRecords = 0;
    rowsPerPageOptions: readonly number[] | null = null;
    withHeader = false;
    withFooter = false;
    withEmpty = false;
    onLazyLoad = jest.fn();
  }

  function createExt(configure?: (h: ExtHostComponent) => void) {
    const fixture = TestBed.createComponent(ExtHostComponent);
    configure?.(fixture.componentInstance);
    fixture.detectChanges();
    return fixture;
  }

  describe('header/footer/empty templates', () => {
    it('renders #header/#footer bound to value, before/after the list', () => {
      const fixture = createExt((h) => {
        h.withHeader = true;
        h.withFooter = true;
      });
      expect(fixture.nativeElement.querySelector('.header-marker')?.textContent).toBe('3 products');
      expect(fixture.nativeElement.querySelector('.footer-marker')?.textContent).toBe('Total: 3');
    });

    it('renders #empty instead of the plain emptyLabel text when projected', () => {
      const fixture = createExt((h) => {
        h.products = [];
        h.withEmpty = true;
      });
      expect(fixture.nativeElement.querySelector('.empty-marker')?.textContent).toBe('Nothing to show');
      expect(fixture.nativeElement.textContent).not.toContain('No results found');
    });
  });

  describe('filterPredicate', () => {
    const startsWith = (item: Product, query: string) => item.name.toLowerCase().startsWith(query.toLowerCase());

    it('renders no filter box when filterPredicate is unset', () => {
      const fixture = createExt();
      expect(fixture.nativeElement.querySelector('input[type="search"]')).toBeNull();
    });

    it('narrows the visible items as the box is typed into', () => {
      const fixture = createExt((h) => (h.filterPredicate = startsWith));
      const input = fixture.nativeElement.querySelector('input[type="search"]') as HTMLInputElement;
      input.value = 'G';
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      expect(itemTexts(fixture)).toEqual(['Gadget - 10', 'Gizmo - 20']);
    });
  });

  describe('loading', () => {
    it('shows the list, not a loading row, by default', () => {
      const fixture = createExt();
      expect(itemTexts(fixture).length).toBe(3);
      expect(fixture.nativeElement.textContent).not.toContain('Loading...');
    });

    it('loading replaces the list entirely with a loading row', () => {
      const fixture = createExt((h) => (h.loading = true));
      expect(itemTexts(fixture)).toEqual([]);
      expect(fixture.nativeElement.textContent).toContain('Loading...');
    });
  });

  describe('lazy', () => {
    it('does not slice value() client-side — value() is already treated as the current page', () => {
      const fixture = createExt((h) => {
        h.lazy = true;
        h.paginator = true;
        h.rows = 2;
        h.totalRecords = 100;
        h.products = PRODUCTS.slice(0, 2); // server already returned just this page
      });
      expect(itemTexts(fixture)).toEqual(['Widget - 30', 'Gadget - 10']);
    });

    it('uses totalRecords, not value().length, for the paginator total', () => {
      const fixture = createExt((h) => {
        h.lazy = true;
        h.paginator = true;
        h.totalRecords = 100;
        h.products = PRODUCTS.slice(0, 2);
      });
      const paginator = fixture.nativeElement.querySelector('med-paginator');
      expect(paginator).not.toBeNull();
      expect(paginator?.textContent).toContain('100');
    });

    it('emits lazyLoad on init by default (lazyLoadOnInit)', () => {
      const fixture = createExt((h) => (h.lazy = true));
      expect(fixture.componentInstance.onLazyLoad).toHaveBeenCalledWith({ first: 0, rows: 10, sortField: null, sortOrder: 1, filter: '' });
    });

    it('DAT-012.S1: lazyLoadOnInit=false skips the initial emit', () => {
      const fixture = createExt((h) => {
        h.lazy = true;
        h.lazyLoadOnInit = false;
      });
      expect(fixture.componentInstance.onLazyLoad).not.toHaveBeenCalled();
    });

    it('emits lazyLoad again when first changes', () => {
      const fixture = createExt((h) => {
        h.lazy = true;
        h.paginator = true;
        h.totalRecords = 100;
      });
      fixture.componentInstance.onLazyLoad.mockClear();
      const dataView = fixture.debugElement.query(By.directive(DataViewComponent)).componentInstance as DataViewComponent<Product>;
      dataView.first.set(10);
      fixture.detectChanges();
      expect(fixture.componentInstance.onLazyLoad).toHaveBeenCalledWith(expect.objectContaining({ first: 10, rows: 10 }));
    });

    it('does not emit lazyLoad at all when lazy is false', () => {
      const fixture = createExt();
      expect(fixture.componentInstance.onLazyLoad).not.toHaveBeenCalled();
    });
  });

  describe('rowsPerPageOptions', () => {
    it('forwards through to the embedded paginator', () => {
      const fixture = createExt((h) => {
        h.paginator = true;
        h.rowsPerPageOptions = [5, 10, 25];
      });
      expect(pageSizeOptionValues(fixture)).toEqual([5, 10, 25]);
    });

    it('picking a larger page size shows that many items', () => {
      const fixture = createExt((h) => {
        h.paginator = true;
        h.rows = 1;
        h.rowsPerPageOptions = [1, 2, 3];
      });
      expect(itemTexts(fixture)).toHaveLength(1);

      choosePageSize(fixture, 2);

      expect(itemTexts(fixture)).toHaveLength(Math.min(3, PRODUCTS.length));
    });

    it('in lazy mode, picking a page size emits lazyLoad with the new rows', () => {
      const fixture = createExt((h) => {
        h.lazy = true;
        h.paginator = true;
        h.rows = 5;
        h.rowsPerPageOptions = [5, 10];
        h.totalRecords = 83;
      });

      choosePageSize(fixture, 1);

      expect(fixture.componentInstance.onLazyLoad).toHaveBeenLastCalledWith(expect.objectContaining({ first: 0, rows: 10 }));
    });
  });
});

describe('DataViewComponent (PrimeNG parity: sort field, field filter, layout, templates, paginator options, lazy event)', () => {
  interface Recipe {
    readonly title: string;
    readonly cuisine: string;
    readonly minutes: number;
  }

  const RECIPES: Recipe[] = [
    { title: 'Bean stew', cuisine: 'Brazilian', minutes: 50 },
    { title: 'Apple pie', cuisine: 'American', minutes: 70 },
    { title: 'Corn soup', cuisine: 'Mexican', minutes: 30 },
  ];

  const TWELVE_RECIPES: Recipe[] = Array.from({ length: 12 }, (_, i) => ({ title: `Recipe ${i + 1}`, cuisine: 'Test', minutes: i + 1 }));

  const ITEM_TEMPLATE = `<ng-template #item let-recipe><p class="item">{{ recipe.title }}</p></ng-template>`;

  /** Renders `template` in a throwaway host whose fields default to the recipes and spies below, overridden by `fields`. */
  function renderHost(template: string, fields: Record<string, unknown> = {}) {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager, standalone: true, imports: [DataViewComponent], template })
    class DynamicHostComponent {
      recipes: Recipe[] = [...RECIPES];
      onLazyLoad = jest.fn();
      onSortChange = jest.fn();
      onLayoutChange = jest.fn();
    }
    const fixture = TestBed.createComponent(DynamicHostComponent);
    Object.assign(fixture.componentInstance, fields);
    fixture.detectChanges();
    fixture.detectChanges();
    return fixture;
  }

  /** Runs change detection twice, so effects that write signals settle. */
  function settle(fixture: ComponentFixture<unknown>): void {
    fixture.detectChanges();
    fixture.detectChanges();
  }

  /** Assigns `patch` to the host and marks it for check (zoneless hosts do not see plain field writes), then settles. */
  function update(fixture: ComponentFixture<unknown>, patch: Record<string, unknown>): void {
    Object.assign(fixture.componentInstance as object, patch);
    fixture.changeDetectorRef.markForCheck();
    settle(fixture);
  }

  function dataViewOf(fixture: ComponentFixture<unknown>): DataViewComponent<Recipe> {
    return fixture.debugElement.query(By.directive(DataViewComponent)).componentInstance as DataViewComponent<Recipe>;
  }

  function typeSearch(fixture: ComponentFixture<unknown>, text: string): void {
    const input = fixture.nativeElement.querySelector('input[type="search"]') as HTMLInputElement;
    input.value = text;
    input.dispatchEvent(new Event('input'));
    settle(fixture);
  }

  function texts(fixture: ComponentFixture<unknown>, selector: string): string[] {
    return Array.from(fixture.nativeElement.querySelectorAll(selector) as NodeListOf<HTMLElement>).map((el) => el.textContent?.trim() ?? '');
  }

  describe('DAT-011 layout model and page templates', () => {
    it('DAT-011.S2: in grid layout a #grid template renders once with the current page items, replacing #item', () => {
      const fixture = renderHost(`
        <med-data-view [value]="recipes" layout="grid" paginator [rows]="2">
          <ng-template #grid let-items>
            <div class="grid-page">@for (recipe of items; track recipe.title) {<span class="grid-entry">{{ recipe.title }}</span>}</div>
          </ng-template>
          ${ITEM_TEMPLATE}
        </med-data-view>
      `);
      expect(fixture.nativeElement.querySelectorAll('.grid-page')).toHaveLength(1);
      expect(texts(fixture, '.grid-entry')).toEqual(['Bean stew', 'Apple pie']);
      expect(fixture.nativeElement.querySelectorAll('.item')).toHaveLength(0);
    });

    it('DAT-011.S3: a #header button calling changeLayout("grid") switches to grid classes with gridClass and emits layoutChange', () => {
      const fixture = renderHost(
        `
        <med-data-view [value]="recipes" [(layout)]="layout" gridClass="recipe-grid" (layoutChange)="onLayoutChange($event)">
          <ng-template #header let-layout="layout" let-changeLayout="changeLayout">
            <button type="button" class="to-grid" (click)="changeLayout('grid')">Grid ({{ layout }})</button>
          </ng-template>
          ${ITEM_TEMPLATE}
        </med-data-view>
      `,
        { layout: 'list' },
      );
      const container = () => (fixture.nativeElement.querySelector('.item') as HTMLElement).parentElement as HTMLElement;
      expect(container().className).toContain('flex-col');
      expect(container().className).not.toContain('recipe-grid');
      expect(fixture.nativeElement.querySelector('.to-grid').textContent).toContain('Grid (list)');

      (fixture.nativeElement.querySelector('.to-grid') as HTMLButtonElement).click();
      settle(fixture);

      expect(container().classList).toContain('grid');
      expect(container().classList).toContain('recipe-grid');
      expect(fixture.componentInstance.onLayoutChange).toHaveBeenCalledWith('grid');
      expect((fixture.componentInstance as unknown as { layout: string }).layout).toBe('grid');
    });

    it('DAT-011.S4: a #grid page template renders inside a wrapper carrying class and gridClass, without the built-in grid classes', () => {
      const fixture = renderHost(`
        <med-data-view [value]="recipes" layout="grid" class="gap-2" gridClass="p-4">
          <ng-template #grid let-items><div class="grid-page">{{ items.length }}</div></ng-template>
        </med-data-view>
      `);
      const wrapper = (fixture.nativeElement.querySelector('.grid-page') as HTMLElement).parentElement as HTMLElement;
      expect(wrapper.tagName).toBe('DIV');
      expect(wrapper.classList).toContain('gap-2');
      expect(wrapper.classList).toContain('p-4');
      for (const builtIn of ['grid', 'grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-3']) {
        expect(wrapper.classList).not.toContain(builtIn);
      }
    });
  });

  describe('DAT-012 loading icon and lazy search', () => {
    it('DAT-012.S2: in lazy mode a search emits lazyLoad from the first page with the sort and the filter, and value renders unfiltered', () => {
      const fixture = renderHost(
        `
        <med-data-view
          [value]="recipes"
          lazy
          paginator
          [rows]="2"
          [totalRecords]="20"
          [filterBy]="['title']"
          sortField="title"
          [sortOrder]="-1"
          (lazyLoad)="onLazyLoad($event)"
        >
          ${ITEM_TEMPLATE}
        </med-data-view>
      `,
      );
      dataViewOf(fixture).first.set(2);
      settle(fixture);
      fixture.componentInstance.onLazyLoad.mockClear();

      typeSearch(fixture, 'soup');

      expect(fixture.componentInstance.onLazyLoad).toHaveBeenCalledTimes(1);
      expect(fixture.componentInstance.onLazyLoad).toHaveBeenLastCalledWith({ first: 0, rows: 2, sortField: 'title', sortOrder: -1, filter: 'soup' });
      expect(texts(fixture, '.item')).toEqual(['Bean stew', 'Apple pie', 'Corn soup']);
    });

    it('DAT-012.S3: a #loadingIcon template replaces the default spinning icon and the loading label stays', () => {
      const fixture = renderHost(`
        <med-data-view [value]="recipes" loading>
          <ng-template #loadingIcon><span class="busy-icon">Busy</span></ng-template>
          ${ITEM_TEMPLATE}
        </med-data-view>
      `);
      expect(fixture.nativeElement.querySelector('.busy-icon')?.textContent).toBe('Busy');
      expect(fixture.nativeElement.querySelector('med-icon')).toBeNull();
      expect(fixture.nativeElement.textContent).toContain('Loading...');
    });
  });

  describe('DAT-070 sort field and order', () => {
    it('DAT-070.S1: sortField "title" with sortOrder -1 renders titles descending without reordering value', () => {
      const fixture = renderHost(`
        <med-data-view [value]="recipes" sortField="title" [sortOrder]="-1">${ITEM_TEMPLATE}</med-data-view>
      `);
      expect(texts(fixture, '.item')).toEqual(['Corn soup', 'Bean stew', 'Apple pie']);
      expect((fixture.componentInstance.recipes as Recipe[]).map((r) => r.title)).toEqual(['Bean stew', 'Apple pie', 'Corn soup']);
    });

    it('DAT-070.S2: setting sortOrder to -1 emits sortChange with the field and the new order', () => {
      const fixture = renderHost(
        `
        <med-data-view [value]="recipes" [(sortField)]="sortField" [(sortOrder)]="sortOrder" (sortChange)="onSortChange($event)">${ITEM_TEMPLATE}</med-data-view>
      `,
        { sortField: 'title', sortOrder: 1 },
      );
      expect(texts(fixture, '.item')).toEqual(['Apple pie', 'Bean stew', 'Corn soup']);
      expect(fixture.componentInstance.onSortChange).not.toHaveBeenCalled();

      update(fixture, { sortOrder: -1 });

      expect(fixture.componentInstance.onSortChange).toHaveBeenCalledWith({ sortField: 'title', sortOrder: -1 });
    });

    it('DAT-070.S3: a sortComparator takes priority over sortField', () => {
      const fixture = renderHost(
        `<med-data-view [value]="recipes" sortField="title" [sortComparator]="byMinutes">${ITEM_TEMPLATE}</med-data-view>`,
        { byMinutes: (a: Recipe, b: Recipe) => a.minutes - b.minutes },
      );
      expect(texts(fixture, '.item')).toEqual(['Corn soup', 'Bean stew', 'Apple pie']);
    });
  });

  describe('DAT-071 field filter', () => {
    it('DAT-071.S1: filterBy title and cuisine keeps only items where one field contains the query, ignoring case', () => {
      const fixture = renderHost(
        `<med-data-view [value]="recipes" [filterBy]="['title', 'cuisine']">${ITEM_TEMPLATE}</med-data-view>`,
        {
          recipes: [
            { title: 'Corn soup', cuisine: 'Mexican', minutes: 30 },
            { title: 'Apple pie', cuisine: 'American', minutes: 70 },
          ],
        },
      );
      const input = fixture.nativeElement.querySelector('input[type="search"]') as HTMLInputElement;
      expect(input).not.toBeNull();
      expect(input.getAttribute('aria-label')).toBe('Search');

      typeSearch(fixture, 'MEX');

      expect(texts(fixture, '.item')).toEqual(['Corn soup']);
    });

    it('DAT-071.S2: filterLocale "tr" folds the Turkish dotted capital I so "İZMİR" matches "İzmir köfte"', () => {
      const fixture = renderHost(`<med-data-view [value]="recipes" [filterBy]="['title']" filterLocale="tr">${ITEM_TEMPLATE}</med-data-view>`, {
        recipes: [
          { title: 'İzmir köfte', cuisine: 'Turkish', minutes: 40 },
          { title: 'Apple pie', cuisine: 'American', minutes: 70 },
        ],
      });
      typeSearch(fixture, 'İZMİR');
      expect(texts(fixture, '.item')).toEqual(['İzmir köfte']);
    });
  });

  describe('DAT-072 paginator options', () => {
    it('DAT-072.S1: paginatorPosition "both" renders labelled paginators above and below that share the page', () => {
      const fixture = renderHost(`<med-data-view [value]="recipes" paginator [rows]="5" paginatorPosition="both">${ITEM_TEMPLATE}</med-data-view>`, {
        recipes: TWELVE_RECIPES,
      });
      const paginators = Array.from(fixture.nativeElement.querySelectorAll('med-paginator') as NodeListOf<HTMLElement>);
      expect(paginators).toHaveLength(2);
      const firstItem = fixture.nativeElement.querySelector('.item') as HTMLElement;
      expect(paginators[0].compareDocumentPosition(firstItem) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(paginators[1].compareDocumentPosition(firstItem) & Node.DOCUMENT_POSITION_PRECEDING).toBeTruthy();

      (paginators[0].querySelector('button[aria-label="Next page"]') as HTMLButtonElement).click();
      settle(fixture);

      expect(texts(fixture, '.item')).toEqual(['Recipe 6', 'Recipe 7', 'Recipe 8', 'Recipe 9', 'Recipe 10']);
      const current = Array.from(fixture.nativeElement.querySelectorAll('med-paginator') as NodeListOf<HTMLElement>).map(
        (p) => p.querySelector('button[aria-current="page"]')?.textContent?.trim(),
      );
      expect(current).toEqual(['2', '2']);
      const labels = Array.from(fixture.nativeElement.querySelectorAll('med-paginator nav') as NodeListOf<HTMLElement>).map((nav) => nav.getAttribute('aria-label'));
      expect(labels).toEqual(['Pagination, top', 'Pagination, bottom']);
    });

    it('DAT-072.S2: forwards the jump dropdown, first/last buttons, page links count, hidden report and the start template', () => {
      const fixture = renderHost(
        `
        <med-data-view
          [value]="recipes"
          paginator
          [rows]="2"
          showJumpToPageDropdown
          showFirstLastIcon
          [showCurrentPageReport]="false"
          [pageLinks]="3"
        >
          <ng-template #paginatorStart let-state><span class="pg-start">Start of page {{ state.page + 1 }}</span></ng-template>
          ${ITEM_TEMPLATE}
        </med-data-view>
      `,
        { recipes: TWELVE_RECIPES },
      );
      const paginator = fixture.nativeElement.querySelector('med-paginator') as HTMLElement;
      expect(paginator.querySelector('[role="combobox"][aria-label="Go to page"]')).not.toBeNull();
      expect(paginator.querySelector('button[aria-label="First page"]')).not.toBeNull();
      expect(paginator.querySelector('button[aria-label="Last page"]')).not.toBeNull();
      expect(paginator.querySelectorAll('button[aria-label^="Page "]')).toHaveLength(3);
      expect(paginator.querySelector('.pg-start')?.textContent).toBe('Start of page 1');
      expect(paginator.querySelector('[aria-live="polite"]')).toBeNull();
    });

    it('DAT-072.S3: alwaysShowPaginator false renders no paginator when every item fits on one page', () => {
      const fixture = renderHost(`<med-data-view [value]="recipes" paginator [rows]="5" [alwaysShowPaginator]="false">${ITEM_TEMPLATE}</med-data-view>`);
      expect(fixture.nativeElement.querySelector('med-paginator')).toBeNull();
      expect(texts(fixture, '.item')).toHaveLength(3);
    });

    it('DAT-072.S4: with alwaysShowPaginator false, choosing the show-all page size keeps the paginator', () => {
      const fixture = renderHost(
        `<med-data-view [value]="recipes" paginator [rows]="5" [alwaysShowPaginator]="false" [rowsPerPageOptions]="sizes">${ITEM_TEMPLATE}</med-data-view>`,
        { recipes: TWELVE_RECIPES, sizes: [5, { showAll: 'All' }] },
      );
      expect(texts(fixture, '.item')).toHaveLength(5);

      choosePageSize(fixture, 1);
      settle(fixture);

      expect(texts(fixture, '.item')).toHaveLength(12);
      expect(fixture.nativeElement.querySelector('med-paginator')).not.toBeNull();
      expect(pageSizeOptionValues(fixture)[0]).toBe(5);
    });

    it('DAT-072.S5: forwards every paginator label and the summary label template', () => {
      const fixture = renderHost(
        `
        <med-data-view
          [value]="recipes"
          paginator
          [rows]="2"
          showFirstLastIcon
          showJumpToPageDropdown
          [rowsPerPageOptions]="[2, 4]"
          paginatorPreviousLabel="Back"
          paginatorNextLabel="Forward"
          paginatorFirstPageLabel="Start"
          paginatorLastPageLabel="End"
          paginatorPageLabel="Sheet"
          paginatorRowsPerPageLabel="Per sheet"
          paginatorJumpToPageLabel="Jump to"
          [paginatorSummaryLabelTemplate]="summary"
        >
          ${ITEM_TEMPLATE}
        </med-data-view>
      `,
        { recipes: TWELVE_RECIPES, summary: (first: number, last: number, total: number) => `${first} to ${last} (${total})` },
      );
      const paginator = fixture.nativeElement.querySelector('med-paginator') as HTMLElement;
      for (const label of ['Back', 'Forward', 'Start', 'End', 'Sheet 1']) {
        expect(paginator.querySelector(`button[aria-label="${label}"]`)).not.toBeNull();
      }
      expect(paginator.querySelector('[role="combobox"][aria-label="Per sheet"]')).not.toBeNull();
      expect(paginator.querySelector('[role="combobox"][aria-label="Jump to"]')).not.toBeNull();
      expect(paginator.querySelector('[aria-live="polite"]')?.textContent?.trim()).toBe('1 to 2 (12)');
    });

    it('DAT-072.S6: a single top paginator carries paginatorClass, the default label, the report template and the end and dropdown item templates', () => {
      const fixture = renderHost(
        `
        <med-data-view
          [value]="recipes"
          paginator
          [rows]="5"
          paginatorPosition="top"
          paginatorClass="pager-extra"
          currentPageReportTemplate="Page {currentPage} of {totalPages}"
          [rowsPerPageOptions]="[5, 10]"
        >
          <ng-template #paginatorEnd let-state><span class="pg-end">End of page {{ state.page + 1 }}</span></ng-template>
          <ng-template #paginatorDropdownItem let-option><span class="pg-size">{{ option.value }} each</span></ng-template>
          ${ITEM_TEMPLATE}
        </med-data-view>
      `,
        { recipes: TWELVE_RECIPES },
      );
      const paginators = Array.from(fixture.nativeElement.querySelectorAll('med-paginator') as NodeListOf<HTMLElement>);
      expect(paginators).toHaveLength(1);
      const [paginator] = paginators;
      const firstItem = fixture.nativeElement.querySelector('.item') as HTMLElement;
      expect(paginator.compareDocumentPosition(firstItem) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(paginator.classList).toContain('pager-extra');
      expect(paginator.querySelector('nav')?.getAttribute('aria-label')).toBe('Pagination');
      expect(paginator.querySelector('[aria-live="polite"]')?.textContent?.trim()).toBe('Page 1 of 3');
      expect(paginator.querySelector('.pg-end')?.textContent).toBe('End of page 1');
      expect(paginator.querySelector('[role="combobox"][aria-label="Rows per page"] .pg-size')?.textContent).toBe('5 each');
    });
  });

  describe('DAT-074 lazy load event', () => {
    it('DAT-074.S1: setting sortField on the third page emits exactly one lazyLoad, from the first page', () => {
      const fixture = renderHost(
        `
        <med-data-view [value]="recipes" lazy paginator [rows]="2" [totalRecords]="20" [(sortField)]="sortField" (lazyLoad)="onLazyLoad($event)">
          ${ITEM_TEMPLATE}
        </med-data-view>
      `,
        { sortField: null },
      );
      dataViewOf(fixture).first.set(4);
      settle(fixture);
      fixture.componentInstance.onLazyLoad.mockClear();

      update(fixture, { sortField: 'minutes' });

      expect(fixture.componentInstance.onLazyLoad).toHaveBeenCalledTimes(1);
      expect(fixture.componentInstance.onLazyLoad).toHaveBeenCalledWith(expect.objectContaining({ first: 0, sortField: 'minutes' }));
    });

    it('DAT-074.S2: a lazy data view with only lazy and totalRecords emits the exact default payload on init', () => {
      const fixture = renderHost(`<med-data-view [value]="recipes" lazy [totalRecords]="20" (lazyLoad)="onLazyLoad($event)">${ITEM_TEMPLATE}</med-data-view>`);
      expect(fixture.componentInstance.onLazyLoad).toHaveBeenCalledTimes(1);
      expect(fixture.componentInstance.onLazyLoad).toHaveBeenCalledWith({ first: 0, rows: 10, sortField: null, sortOrder: 1, filter: '' });
    });
  });
});
