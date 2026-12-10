import { Component, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { NgIf } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { OrderListComponent } from './order-list.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [OrderListComponent],
  template: `
    <med-order-list [(value)]="value" [(selection)]="selection" [disabled]="disabled" header="Items">
      <ng-template let-item>{{ item }}</ng-template>
    </med-order-list>
  `,
})
class HostComponent {
  value: string[] = ['Apple', 'Banana', 'Cherry', 'Durian'];
  selection: string[] = [];
  disabled = false;
}

function list(fixture: { nativeElement: HTMLElement }): HTMLElement {
  return fixture.nativeElement.querySelector('[role="listbox"]') as HTMLElement;
}

function itemsIn(listEl: HTMLElement): HTMLElement[] {
  return Array.from(listEl.querySelectorAll('[role="option"]'));
}

function labelOf(el: HTMLElement): string {
  return el.textContent?.trim() ?? '';
}

function moveButton(fixture: { nativeElement: HTMLElement }, label: string): HTMLButtonElement {
  return fixture.nativeElement.querySelector(`button[aria-label="${label}"]`) as HTMLButtonElement;
}

function create(configure?: (h: HostComponent) => void) {
  const fixture = TestBed.createComponent(HostComponent);
  configure?.(fixture.componentInstance);
  fixture.detectChanges();
  return fixture;
}

describe('OrderListComponent', () => {
  it('renders the items in order', () => {
    const fixture = create();
    expect(itemsIn(list(fixture)).map(labelOf)).toEqual(['Apple', 'Banana', 'Cherry', 'Durian']);
  });

  it('clicking an item selects it (aria-selected), clicking again deselects it', () => {
    const fixture = create();
    const apple = itemsIn(list(fixture))[0];
    expect(apple.getAttribute('aria-selected')).toBe('false');

    apple.click();
    fixture.detectChanges();
    expect(apple.getAttribute('aria-selected')).toBe('true');

    apple.click();
    fixture.detectChanges();
    expect(itemsIn(list(fixture))[0].getAttribute('aria-selected')).toBe('false');
  });

  it('roving tabindex: only one option is in the tab order at a time, starting at the first', () => {
    const fixture = create();
    const options = itemsIn(list(fixture));
    expect(options.map((o) => o.tabIndex)).toEqual([0, -1, -1, -1]);
  });

  it('ArrowDown/ArrowUp move focus and the roving tabindex, wrapping at the ends (Wave 2 fix)', () => {
    const fixture = create();
    const options = itemsIn(list(fixture));

    options[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }));
    fixture.detectChanges();
    expect(document.activeElement).toBe(itemsIn(list(fixture))[1]);
    expect(itemsIn(list(fixture)).map((o) => o.tabIndex)).toEqual([-1, 0, -1, -1]);

    itemsIn(list(fixture))[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true, cancelable: true }));
    fixture.detectChanges();
    expect(document.activeElement).toBe(itemsIn(list(fixture))[0]);
  });

  it('Home/End jump focus to the first/last option', () => {
    const fixture = create();
    const options = itemsIn(list(fixture));

    options[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true, cancelable: true }));
    fixture.detectChanges();
    expect(document.activeElement).toBe(itemsIn(list(fixture))[3]); // 'Durian', the last item

    itemsIn(list(fixture))[3].dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true, cancelable: true }));
    fixture.detectChanges();
    expect(document.activeElement).toBe(itemsIn(list(fixture))[0]);
  });

  it('Enter/Space toggle selection on the focused option, same as a click', () => {
    const fixture = create();
    const apple = itemsIn(list(fixture))[0];

    apple.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    fixture.detectChanges();
    expect(itemsIn(list(fixture))[0].getAttribute('aria-selected')).toBe('true');

    itemsIn(list(fixture))[0].dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true }));
    fixture.detectChanges();
    expect(itemsIn(list(fixture))[0].getAttribute('aria-selected')).toBe('false');
  });

  it('Move up swaps the selected item with its predecessor', () => {
    const fixture = create();
    itemsIn(list(fixture))[1].click(); // Banana
    fixture.detectChanges();

    moveButton(fixture, 'Move up').click();
    fixture.detectChanges();

    expect(fixture.componentInstance.value).toEqual(['Banana', 'Apple', 'Cherry', 'Durian']);
  });

  it('Move down swaps the selected item with its successor', () => {
    const fixture = create();
    itemsIn(list(fixture))[1].click(); // Banana
    fixture.detectChanges();

    moveButton(fixture, 'Move down').click();
    fixture.detectChanges();

    expect(fixture.componentInstance.value).toEqual(['Apple', 'Cherry', 'Banana', 'Durian']);
  });

  it('moves a multi-selection up together as one block, keeping relative order', () => {
    const fixture = create();
    const items = itemsIn(list(fixture));
    items[2].click(); // Cherry
    fixture.detectChanges();
    itemsIn(list(fixture))[3].click(); // Durian
    fixture.detectChanges();

    moveButton(fixture, 'Move up').click();
    fixture.detectChanges();

    expect(fixture.componentInstance.value).toEqual(['Apple', 'Cherry', 'Durian', 'Banana']);
  });

  it('Move to top sends the selection to the start, keeping relative order', () => {
    const fixture = create();
    const items = itemsIn(list(fixture));
    items[1].click(); // Banana
    fixture.detectChanges();
    itemsIn(list(fixture))[3].click(); // Durian
    fixture.detectChanges();

    moveButton(fixture, 'Move to top').click();
    fixture.detectChanges();

    expect(fixture.componentInstance.value).toEqual(['Banana', 'Durian', 'Apple', 'Cherry']);
  });

  it('Move to bottom sends the selection to the end, keeping relative order', () => {
    const fixture = create();
    const items = itemsIn(list(fixture));
    items[0].click(); // Apple
    fixture.detectChanges();
    itemsIn(list(fixture))[2].click(); // Cherry
    fixture.detectChanges();

    moveButton(fixture, 'Move to bottom').click();
    fixture.detectChanges();

    expect(fixture.componentInstance.value).toEqual(['Banana', 'Durian', 'Apple', 'Cherry']);
  });

  it('Move up/down are disabled when the selection already touches that edge', () => {
    const fixture = create();
    const items = itemsIn(list(fixture));
    items[0].click(); // Apple, already at the top
    fixture.detectChanges();
    expect(moveButton(fixture, 'Move up').disabled).toBe(true);
    expect(moveButton(fixture, 'Move down').disabled).toBe(false);

    items[0].click(); // deselect Apple
    fixture.detectChanges();
    itemsIn(list(fixture))[3].click(); // Durian, already at the bottom
    fixture.detectChanges();
    expect(moveButton(fixture, 'Move down').disabled).toBe(true);
    expect(moveButton(fixture, 'Move up').disabled).toBe(false);
  });

  it('Move buttons are disabled when nothing is selected', () => {
    const fixture = create();
    expect(moveButton(fixture, 'Move up').disabled).toBe(true);
    expect(moveButton(fixture, 'Move down').disabled).toBe(true);
    expect(moveButton(fixture, 'Move to top').disabled).toBe(true);
    expect(moveButton(fixture, 'Move to bottom').disabled).toBe(true);
  });

  it('shows the empty label when there are no items', () => {
    const fixture = create((h) => (h.value = []));
    expect(list(fixture).textContent).toContain('No items');
  });

  describe('drag-and-drop reordering', () => {
    function dragEvent(type: string): DragEvent {
      const event = new Event(type, { bubbles: true, cancelable: true }) as DragEvent;
      Object.defineProperty(event, 'dataTransfer', { value: { effectAllowed: '', setData: jest.fn() }, configurable: true });
      return event;
    }

    function drag(fixture: { nativeElement: HTMLElement }, fromIndex: number, toIndex: number): void {
      const items = itemsIn(list(fixture));
      items[fromIndex].dispatchEvent(dragEvent('dragstart'));
      items[toIndex].dispatchEvent(dragEvent('dragover'));
      items[toIndex].dispatchEvent(dragEvent('drop'));
      items[fromIndex].dispatchEvent(dragEvent('dragend'));
    }

    it('every option is draggable by default', () => {
      const fixture = create();
      expect(itemsIn(list(fixture)).every((el) => el.draggable)).toBe(true);
    });

    it('dragging one item onto another moves just that single item to the drop position, ignoring selection', () => {
      const fixture = create();
      drag(fixture, 0, 2); // Apple dropped on Cherry's slot
      fixture.detectChanges();
      expect(fixture.componentInstance.value).toEqual(['Banana', 'Cherry', 'Apple', 'Durian']);
    });

    it('dragging onto its own position is a no-op', () => {
      const fixture = create();
      drag(fixture, 1, 1);
      fixture.detectChanges();
      expect(fixture.componentInstance.value).toEqual(['Apple', 'Banana', 'Cherry', 'Durian']);
    });

    it('dragdrop="false" makes every option non-draggable, without affecting the button controls', () => {
      @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
        standalone: true,
        imports: [OrderListComponent],
        template: `
          <med-order-list [(value)]="value" [dragdrop]="false" header="Items">
            <ng-template let-item>{{ item }}</ng-template>
          </med-order-list>
        `,
      })
      class NoDragHost {
        value: string[] = ['Apple', 'Banana', 'Cherry', 'Durian'];
      }

      const fixture = TestBed.createComponent(NoDragHost);
      fixture.detectChanges();

      expect(itemsIn(list(fixture)).every((el) => el.draggable)).toBe(false);

      itemsIn(list(fixture))[1].click(); // Banana
      fixture.detectChanges();
      moveButton(fixture, 'Move up').click();
      fixture.detectChanges();
      expect(fixture.componentInstance.value).toEqual(['Banana', 'Apple', 'Cherry', 'Durian']);
    });
  });

  describe('selection/disabled', () => {
    it('selection is a public, [(selection)]-bindable model reflecting clicks', () => {
      const fixture = create();
      expect(fixture.componentInstance.selection).toEqual([]);

      itemsIn(list(fixture))[0].click(); // Apple
      fixture.detectChanges();
      expect(fixture.componentInstance.selection).toEqual(['Apple']);

      itemsIn(list(fixture))[2].click(); // Cherry
      fixture.detectChanges();
      expect(fixture.componentInstance.selection).toEqual(['Apple', 'Cherry']);
    });

    it('driving selection from the outside selects the matching options (aria-selected)', () => {
      const fixture = create((h) => (h.selection = ['Banana']));
      const options = itemsIn(list(fixture));
      expect(options[0].getAttribute('aria-selected')).toBe('false'); // Apple
      expect(options[1].getAttribute('aria-selected')).toBe('true'); // Banana
    });

    it('disabled blocks click-to-select', () => {
      const fixture = create((h) => (h.disabled = true));
      itemsIn(list(fixture))[0].click(); // Apple
      fixture.detectChanges();
      expect(fixture.componentInstance.selection).toEqual([]);
    });

    it('disabled disables every move button regardless of selection', () => {
      const fixture = create((h) => {
        h.disabled = true;
        h.selection = ['Banana'];
      });
      fixture.detectChanges();
      expect(moveButton(fixture, 'Move up').disabled).toBe(true);
      expect(moveButton(fixture, 'Move down').disabled).toBe(true);
      expect(moveButton(fixture, 'Move to top').disabled).toBe(true);
      expect(moveButton(fixture, 'Move to bottom').disabled).toBe(true);
    });

    it('disabled removes every option from the tab order', () => {
      const fixture = create((h) => (h.disabled = true));
      expect(itemsIn(list(fixture)).every((el) => el.tabIndex === -1)).toBe(true);
    });

    it('disabled makes every option non-draggable', () => {
      const fixture = create((h) => (h.disabled = true));
      expect(itemsIn(list(fixture)).every((el) => !el.draggable)).toBe(true);
    });

    it('disabled sets aria-disabled on the listbox', () => {
      const fixture = create((h) => (h.disabled = true));
      expect(list(fixture).getAttribute('aria-disabled')).toBe('true');
    });

    it('enabled (default) leaves aria-disabled unset', () => {
      const fixture = create();
      expect(list(fixture).hasAttribute('aria-disabled')).toBe(false);
    });
  });

  // @scenario UI-008.S2
  describe('filterBy and stripedRows (Wave 2)', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="items" filterBy="name" [stripedRows]="true">
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-order-list>
      `,
    })
    class FilterStripedHostComponent {
      items = [{ name: 'Alpha' }, { name: 'Beta' }, { name: 'Apricot' }];
    }

    it('filters items by filterBy field and applies stripedRows classes', () => {
      const fixture = TestBed.createComponent(FilterStripedHostComponent);
      fixture.detectChanges();

      const options = Array.from(fixture.nativeElement.querySelectorAll('[role="option"]')) as HTMLElement[];
      expect(options[1].className).toContain('bg-surface-50');

      const search = fixture.nativeElement.querySelector('input[type="search"]') as HTMLInputElement;
      expect(search).not.toBeNull();
      search.value = 'ap';
      search.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      const filtered = Array.from(fixture.nativeElement.querySelectorAll('[role="option"]')) as HTMLElement[];
      expect(filtered.map((el) => el.textContent?.trim())).toEqual(['Apricot']);
    });
  });
});

describe('OrderListComponent (PrimeNG parity)', () => {
  interface Veg {
    readonly name: string;
    readonly group: string;
  }

  interface Keyed {
    readonly id: number;
    readonly name: string;
  }

  function key(el: Element, keyName: string, init: KeyboardEventInit = {}): void {
    el.dispatchEvent(new KeyboardEvent('keydown', { key: keyName, bubbles: true, cancelable: true, ...init }));
  }

  function typeInto(input: HTMLInputElement, text: string): void {
    input.value = text;
    input.dispatchEvent(new Event('input'));
  }

  function filterBox(fixture: { nativeElement: HTMLElement }): HTMLInputElement {
    return fixture.nativeElement.querySelector('med-order-list input') as HTMLInputElement;
  }

  function selected(listEl: HTMLElement): string[] {
    return itemsIn(listEl)
      .filter((el) => el.getAttribute('aria-selected') === 'true')
      .map(labelOf);
  }

  function dragEvent(type: string): DragEvent {
    const event = new Event(type, { bubbles: true, cancelable: true }) as DragEvent;
    Object.defineProperty(event, 'dataTransfer', { value: { effectAllowed: '', setData: jest.fn() }, configurable: true });
    return event;
  }

  function drag(fixture: { nativeElement: HTMLElement }, fromIndex: number, toIndex: number): void {
    const items = itemsIn(list(fixture));
    items[fromIndex].dispatchEvent(dragEvent('dragstart'));
    items[toIndex].dispatchEvent(dragEvent('dragover'));
    items[toIndex].dispatchEvent(dragEvent('drop'));
    items[fromIndex].dispatchEvent(dragEvent('dragend'));
  }

  function listContainer(fixture: { nativeElement: HTMLElement }): HTMLElement {
    return list(fixture).parentElement as HTMLElement;
  }

  function controlsColumn(fixture: { nativeElement: HTMLElement }): HTMLElement {
    return moveButton(fixture, 'Move up').parentElement as HTMLElement;
  }

  const avocado: Veg = { name: 'Avocado', group: 'Fruit' };
  const carrot: Veg = { name: 'Carrot', group: 'Root' };
  const cabbage: Veg = { name: 'Cabbage', group: 'Leaf' };
  const fig: Veg = { name: 'Fig', group: 'Fruit' };

  describe('SEL-022: drag, keyboard and disabled', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" [disabled]="disabled" [filterBy]="filterBy">
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-order-list>
      `,
    })
    class DisabledHost {
      value: Veg[] = [avocado, carrot, cabbage];
      disabled = false;
      filterBy: string[] | null = null;
    }

    it('SEL-022.S1: with dragdrop on, dragging an item onto another moves only that item', () => {
      const fixture = TestBed.createComponent(DisabledHost);
      fixture.detectChanges();
      itemsIn(list(fixture))[1].click(); // Carrot selected, but the drag ignores selection
      fixture.detectChanges();
      drag(fixture, 0, 2);
      fixture.detectChanges();

      expect(fixture.componentInstance.value).toEqual([carrot, cabbage, avocado]);
    });

    it('SEL-022.S2: with disabled on, clicking an item leaves it unselected', () => {
      const fixture = TestBed.createComponent(DisabledHost);
      fixture.componentInstance.disabled = true;
      fixture.detectChanges();
      itemsIn(list(fixture))[0].click();
      fixture.detectChanges();

      expect(selected(list(fixture))).toEqual([]);
    });

    it('SEL-022.S3: with disabled and filterBy, the filter box is disabled', () => {
      const fixture = TestBed.createComponent(DisabledHost);
      fixture.componentInstance.disabled = true;
      fixture.componentInstance.filterBy = ['name'];
      fixture.detectChanges();

      expect(filterBox(fixture)).not.toBeNull();
      expect(filterBox(fixture).disabled).toBe(true);
    });

    it('the filter box stays enabled when the order-list is enabled', () => {
      const fixture = TestBed.createComponent(DisabledHost);
      fixture.componentInstance.filterBy = ['name'];
      fixture.detectChanges();

      expect(filterBox(fixture).disabled).toBe(false);
    });
  });

  describe('SEL-037: field filter, filter events and reset', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" [filterBy]="filterBy" [filterMatchMode]="mode" (filter)="onFilter($event)">
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-order-list>
      `,
    })
    class ModeHost {
      value: Veg[] = [avocado, carrot, cabbage];
      filterBy: readonly string[] | string = 'name,group';
      mode: 'contains' | 'startsWith' | 'endsWith' | 'equals' | 'notContains' | 'notEquals' = 'startsWith';
      onFilter = jest.fn();
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" [filterBy]="['name']" filterLocale="tr" filterAriaLabel="Search cities">
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-order-list>
      `,
    })
    class LocaleHost {
      value = [{ name: 'İzmir' }];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" [filterBy]="['name']">
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-order-list>
      `,
    })
    class DefaultsHost {
      value: Veg[] = [avocado, carrot, cabbage];
      readonly orderList = viewChild.required(OrderListComponent);
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" [filterBy]="['name']" emptyFilterLabel="Nothing matches" filterPlaceholder="Find a vegetable">
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-order-list>
      `,
    })
    class CustomLabelsHost {
      value: Veg[] = [avocado];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" [filterBy]="['name']">
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class FruitsHost {
      value = [{ name: 'Apple' }, { name: 'Banana' }, { name: 'Blueberry' }, { name: 'Cherry' }];
    }

    function names(fixture: { nativeElement: HTMLElement }): string[] {
      return itemsIn(list(fixture)).map(labelOf);
    }

    it('SEL-037.S1: startsWith on name and group keeps the matching items and emits the filter event', () => {
      const fixture = TestBed.createComponent(ModeHost);
      fixture.detectChanges();
      typeInto(filterBox(fixture), 'CA');
      fixture.detectChanges();

      expect(names(fixture)).toEqual(['Carrot', 'Cabbage']);
      expect(fixture.componentInstance.onFilter).toHaveBeenLastCalledWith({ query: 'CA', value: [carrot, cabbage] });
    });

    it('SEL-037.S2: notContains must hold on every listed field', () => {
      const fixture = TestBed.createComponent(ModeHost);
      fixture.componentInstance.value = [avocado, carrot, fig];
      fixture.componentInstance.filterBy = ['name', 'group'];
      fixture.componentInstance.mode = 'notContains';
      fixture.detectChanges();
      typeInto(filterBox(fixture), 'fruit');
      fixture.detectChanges();

      expect(names(fixture)).toEqual(['Carrot']);
    });

    it('SEL-037.S3: filterLocale folds case for the locale and filterAriaLabel names the filter box', () => {
      const fixture = TestBed.createComponent(LocaleHost);
      fixture.detectChanges();
      typeInto(filterBox(fixture), 'İZMİR');
      fixture.detectChanges();

      expect(names(fixture)).toEqual(['İzmir']);
      expect(filterBox(fixture).getAttribute('aria-label')).toBe('Search cities');
    });

    it('SEL-037.S4: a query with no match shows the empty-filter label instead of the empty label', () => {
      const fixture = TestBed.createComponent(DefaultsHost);
      fixture.detectChanges();
      typeInto(filterBox(fixture), 'zzz');
      fixture.detectChanges();

      expect(list(fixture).textContent).toContain('No results found');
      expect(list(fixture).textContent).not.toContain('No items');
    });

    it('SEL-037.S5: resetFilter() clears the query and shows every item again', () => {
      const fixture = TestBed.createComponent(DefaultsHost);
      fixture.detectChanges();
      typeInto(filterBox(fixture), 'avo');
      fixture.detectChanges();
      expect(names(fixture)).toEqual(['Avocado']);

      fixture.componentInstance.orderList().resetFilter();
      fixture.detectChanges();

      expect(names(fixture)).toEqual(['Avocado', 'Carrot', 'Cabbage']);
      expect(filterBox(fixture).value).toBe('');
    });

    it('SEL-037.S6: under a query, dragging moves the dragged item to the drop target position in value', () => {
      @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
        standalone: true,
        imports: [OrderListComponent],
        template: `
          <med-order-list [(value)]="value" [filterBy]="['name']">
            <ng-template let-item>{{ item.name }}</ng-template>
          </med-order-list>
        `,
      })
      class DragFilterHost {
        value = [{ name: 'Apple' }, { name: 'Banana' }, { name: 'Blueberry' }, { name: 'Cherry' }];
      }
      const fixture = TestBed.createComponent(DragFilterHost);
      fixture.detectChanges();
      typeInto(filterBox(fixture), 'b');
      fixture.detectChanges();
      expect(names(fixture)).toEqual(['Banana', 'Blueberry']);

      drag(fixture, 1, 0); // Blueberry onto Banana
      fixture.detectChanges();

      expect(fixture.componentInstance.value.map((v) => v.name)).toEqual(['Apple', 'Blueberry', 'Banana', 'Cherry']);
    });

    it('filterBy accepts an array and a comma-separated string with spaces', () => {
      const fixture = TestBed.createComponent(ModeHost);
      fixture.componentInstance.filterBy = ['group'];
      fixture.componentInstance.mode = 'contains';
      fixture.detectChanges();
      typeInto(filterBox(fixture), 'oo');
      fixture.detectChanges();
      expect(names(fixture)).toEqual(['Carrot']);

      fixture.componentInstance.filterBy = ' name , group ';
      fixture.changeDetectorRef.markForCheck();
      fixture.detectChanges();
      typeInto(filterBox(fixture), 'leaf');
      fixture.detectChanges();
      expect(names(fixture)).toEqual(['Cabbage']);
    });

    it('contains, endsWith, equals and notEquals match as Select does', () => {
      const fixture = TestBed.createComponent(ModeHost);
      fixture.componentInstance.filterBy = ['name'];
      fixture.componentInstance.mode = 'contains';
      fixture.detectChanges();
      typeInto(filterBox(fixture), 'ab');
      fixture.detectChanges();
      expect(names(fixture)).toEqual(['Cabbage']);

      fixture.componentInstance.mode = 'endsWith';
      fixture.changeDetectorRef.markForCheck();
      fixture.detectChanges();
      typeInto(filterBox(fixture), 'ADO');
      fixture.detectChanges();
      expect(names(fixture)).toEqual(['Avocado']);

      fixture.componentInstance.mode = 'equals';
      fixture.changeDetectorRef.markForCheck();
      fixture.detectChanges();
      typeInto(filterBox(fixture), 'carrot');
      fixture.detectChanges();
      expect(names(fixture)).toEqual(['Carrot']);

      fixture.componentInstance.mode = 'notEquals';
      fixture.changeDetectorRef.markForCheck();
      fixture.detectChanges();
      typeInto(filterBox(fixture), 'carrot');
      fixture.detectChanges();
      expect(names(fixture)).toEqual(['Avocado', 'Cabbage']);
    });

    it('a blank query keeps every item and still emits the filter event', () => {
      const fixture = TestBed.createComponent(ModeHost);
      fixture.detectChanges();
      typeInto(filterBox(fixture), '   ');
      fixture.detectChanges();

      expect(names(fixture)).toEqual(['Avocado', 'Carrot', 'Cabbage']);
      expect(fixture.componentInstance.onFilter).toHaveBeenLastCalledWith({ query: '', value: [avocado, carrot, cabbage] });
    });

    it('a custom emptyFilterLabel replaces the default, and the filter box falls back to the placeholder for its name', () => {
      const fixture = TestBed.createComponent(CustomLabelsHost);
      fixture.detectChanges();
      expect(filterBox(fixture).getAttribute('aria-label')).toBe('Find a vegetable');

      typeInto(filterBox(fixture), 'zzz');
      fixture.detectChanges();
      expect(list(fixture).textContent).toContain('Nothing matches');
      expect(list(fixture).textContent).not.toContain('No results found');
    });

    it('without a query the empty list shows the empty label', () => {
      const fixture = TestBed.createComponent(DefaultsHost);
      fixture.componentInstance.value = [];
      fixture.detectChanges();

      expect(list(fixture).textContent).toContain('No items');
      expect(list(fixture).textContent).not.toContain('No results found');
    });

    it('the filter box name defaults to the default placeholder "Search"', () => {
      const fixture = TestBed.createComponent(FruitsHost);
      fixture.detectChanges();
      expect(filterBox(fixture).getAttribute('aria-label')).toBe('Search');
    });
  });

  describe('SEL-038: disabled items, data key, sizing and controls position', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" [itemDisabled]="itemDisabled">
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class ItemDisabledHost {
      value = ['Apple', 'Banana', 'Cherry'];
      itemDisabled = (item: string): boolean => item === 'Banana';
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" [(selection)]="selection" dataKey="id">
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-order-list>
      `,
    })
    class DataKeyHost {
      value: Keyed[] = [
        { id: 1, name: 'Apple' },
        { id: 2, name: 'Banana' },
        { id: 3, name: 'Cherry' },
      ];
      selection: Keyed[] = [];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" scrollHeight="10rem" listClass="w-60">
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class SizingHost {
      value = ['Apple'];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" controlsPosition="right">
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class RightControlsHost {
      value = ['Apple'];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value">
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class PlainHost {
      value = ['Apple'];
    }

    function renew(fixture: { componentInstance: DataKeyHost; changeDetectorRef: { markForCheck(): void }; detectChanges(): void }): void {
      fixture.componentInstance.value = fixture.componentInstance.value.map((item) => ({ ...item }));
      fixture.changeDetectorRef.markForCheck();
      fixture.detectChanges();
    }

    function selectCherry(fixture: { nativeElement: HTMLElement; detectChanges(): void }): void {
      itemsIn(list(fixture))[2].click();
      fixture.detectChanges();
    }

    it('SEL-038.S1: a disabled item is marked, unselectable by click or Enter and not draggable', () => {
      const fixture = TestBed.createComponent(ItemDisabledHost);
      fixture.detectChanges();
      const [apple, banana, cherry] = itemsIn(list(fixture));

      banana.click();
      fixture.detectChanges();
      banana.focus();
      key(banana, 'Enter');
      fixture.detectChanges();

      expect(banana.getAttribute('aria-disabled')).toBe('true');
      expect(banana.getAttribute('aria-selected')).toBe('false');
      expect(banana.draggable).toBe(false);
      expect(apple.hasAttribute('aria-disabled')).toBe(false);
      expect(cherry.hasAttribute('aria-disabled')).toBe(false);
      expect(apple.draggable).toBe(true);
      expect(cherry.draggable).toBe(true);
    });

    it('a disabled item stays focusable through the roving keys and ignores Space', () => {
      const fixture = TestBed.createComponent(ItemDisabledHost);
      fixture.detectChanges();
      const options = itemsIn(list(fixture));
      options[0].focus();
      key(options[0], 'ArrowDown');
      fixture.detectChanges();
      expect(document.activeElement).toBe(options[1]);

      key(options[1], ' ');
      fixture.detectChanges();
      expect(selected(list(fixture))).toEqual([]);
    });

    it('SEL-038.S2: with dataKey the selection survives new objects and Move to top moves them', () => {
      const fixture = TestBed.createComponent(DataKeyHost);
      fixture.detectChanges();
      selectCherry(fixture);
      renew(fixture);

      expect(itemsIn(list(fixture))[2].getAttribute('aria-selected')).toBe('true');
      const fresh = fixture.componentInstance.value;
      moveButton(fixture, 'Move to top').click();
      fixture.detectChanges();

      expect(fixture.componentInstance.value).toEqual([fresh[2], fresh[0], fresh[1]]);
      expect(fixture.componentInstance.value[0]).toBe(fresh[2]);
    });

    it('with dataKey, Move up, Move down and Move to bottom move the new objects by key', () => {
      const fixture = TestBed.createComponent(DataKeyHost);
      fixture.detectChanges();
      selectCherry(fixture);
      renew(fixture);

      moveButton(fixture, 'Move up').click();
      fixture.detectChanges();
      expect(fixture.componentInstance.value.map((v) => v.id)).toEqual([1, 3, 2]);

      renew(fixture);
      moveButton(fixture, 'Move down').click();
      fixture.detectChanges();
      expect(fixture.componentInstance.value.map((v) => v.id)).toEqual([1, 2, 3]);

      moveButton(fixture, 'Move up').click();
      fixture.detectChanges();
      renew(fixture);
      moveButton(fixture, 'Move to bottom').click();
      fixture.detectChanges();
      expect(fixture.componentInstance.value.map((v) => v.id)).toEqual([1, 2, 3]);
    });

    it('with dataKey, rows are tracked by key and keep their DOM nodes when the objects are replaced', () => {
      const fixture = TestBed.createComponent(DataKeyHost);
      fixture.detectChanges();
      const before = itemsIn(list(fixture));
      renew(fixture);
      const after = itemsIn(list(fixture));

      expect(after).toHaveLength(3);
      after.forEach((row, index) => expect(row).toBe(before[index]));
    });

    it('SEL-038.S3: scrollHeight sets the listbox max height and listClass lands on the list container', () => {
      const fixture = TestBed.createComponent(SizingHost);
      fixture.detectChanges();

      expect(list(fixture).style.maxHeight).toBe('10rem');
      expect(listContainer(fixture).classList).toContain('w-60');
    });

    it('scrollHeight defaults to 18rem', () => {
      const fixture = TestBed.createComponent(PlainHost);
      fixture.detectChanges();
      expect(list(fixture).style.maxHeight).toBe('18rem');
      expect(listContainer(fixture).classList).not.toContain('w-60');
    });

    it('SEL-038.S4: controlsPosition right renders the move buttons after the list container', () => {
      const fixture = TestBed.createComponent(RightControlsHost);
      fixture.detectChanges();
      const order = controlsColumn(fixture).compareDocumentPosition(listContainer(fixture));

      expect(order & Node.DOCUMENT_POSITION_PRECEDING).toBeTruthy();
    });

    it('controlsPosition defaults to left, rendering the move buttons before the list container', () => {
      const fixture = TestBed.createComponent(PlainHost);
      fixture.detectChanges();
      const order = controlsColumn(fixture).compareDocumentPosition(listContainer(fixture));

      expect(order & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });
  });

  describe('SEL-039: accessible names and range keyboard selection', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list class="first" [(value)]="value" header="Steps" ariaLabel="Deployment steps">
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
        <med-order-list class="second" [(value)]="value" header="Steps" ariaLabelledBy="steps-title">
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
        <med-order-list class="third" [(value)]="value" header="Steps">
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class NamesHost {
      value = ['A'];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" [itemDisabled]="itemDisabled">
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class KeysHost {
      value = ['A', 'B', 'C', 'D'];
      itemDisabled: (item: string) => boolean = () => false;
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" [filterBy]="['name']">
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-order-list>
      `,
    })
    class FilteredKeysHost {
      value = [{ name: 'Apple' }, { name: 'Banana' }, { name: 'Blueberry' }, { name: 'Cherry' }];
    }

    function options(fixture: { nativeElement: HTMLElement }): HTMLElement[] {
      return itemsIn(list(fixture));
    }

    function press(fixture: { detectChanges(): void }, keyName: string, init: KeyboardEventInit = {}): void {
      key(document.activeElement as Element, keyName, init);
      fixture.detectChanges();
    }

    it('SEL-039.S1: ariaLabel names the listbox, and ariaLabelledBy replaces the header fallback', () => {
      const fixture = TestBed.createComponent(NamesHost);
      fixture.detectChanges();
      const host = fixture.nativeElement as HTMLElement;
      const first = host.querySelector('.first [role="listbox"]') as HTMLElement;
      const second = host.querySelector('.second [role="listbox"]') as HTMLElement;

      expect(first.getAttribute('aria-label')).toBe('Deployment steps');
      expect(second.getAttribute('aria-labelledby')).toBe('steps-title');
      expect(second.hasAttribute('aria-label')).toBe(false);
    });

    it('without ariaLabel or ariaLabelledBy the listbox is named by its header', () => {
      const fixture = TestBed.createComponent(NamesHost);
      fixture.detectChanges();
      const third = (fixture.nativeElement as HTMLElement).querySelector('.third [role="listbox"]') as HTMLElement;

      expect(third.getAttribute('aria-label')).toBe('Steps');
      expect(third.hasAttribute('aria-labelledby')).toBe(false);
    });

    it('SEL-039.S2: Shift+ArrowDown twice then Shift+ArrowUp moves focus and toggles each newly focused option', () => {
      const fixture = TestBed.createComponent(KeysHost);
      fixture.detectChanges();
      options(fixture)[0].focus();

      press(fixture, 'ArrowDown', { shiftKey: true });
      press(fixture, 'ArrowDown', { shiftKey: true });
      press(fixture, 'ArrowUp', { shiftKey: true });

      expect(document.activeElement).toBe(options(fixture)[1]);
      expect(selected(list(fixture))).toEqual(['C']);
    });

    it('SEL-039.S3: Shift+Space selects the range from the last toggled option to the focused one', () => {
      const fixture = TestBed.createComponent(KeysHost);
      fixture.detectChanges();
      const first = options(fixture)[0];
      first.click();
      fixture.detectChanges();
      first.focus();

      press(fixture, 'ArrowDown');
      press(fixture, 'ArrowDown');
      press(fixture, ' ', { shiftKey: true });

      expect(selected(list(fixture))).toEqual(['A', 'B', 'C']);
    });

    it('SEL-039.S4: Ctrl+Shift+End selects to the last option and focuses it', () => {
      const fixture = TestBed.createComponent(KeysHost);
      fixture.detectChanges();
      options(fixture)[1].focus();

      press(fixture, 'End', { ctrlKey: true, shiftKey: true });

      expect(selected(list(fixture))).toEqual(['B', 'C', 'D']);
      expect(document.activeElement).toBe(options(fixture)[3]);
    });

    it('SEL-039.S5: Meta+Shift+Home selects to the first option and focuses it', () => {
      const fixture = TestBed.createComponent(KeysHost);
      fixture.detectChanges();
      options(fixture)[2].focus();

      press(fixture, 'Home', { metaKey: true, shiftKey: true });

      expect(selected(list(fixture))).toEqual(['A', 'B', 'C']);
      expect(document.activeElement).toBe(options(fixture)[0]);
    });

    it('SEL-039.S6: Ctrl+A selects every enabled option and Meta+A clears them', () => {
      const fixture = TestBed.createComponent(KeysHost);
      fixture.componentInstance.itemDisabled = (item) => item === 'B';
      fixture.detectChanges();
      options(fixture)[0].focus();

      press(fixture, 'a', { ctrlKey: true });
      expect(selected(list(fixture))).toEqual(['A', 'C', 'D']);

      press(fixture, 'a', { metaKey: true });
      expect(selected(list(fixture))).toEqual([]);
    });

    it('SEL-039.S7: under a query ArrowDown wraps and End stops on the visible options', () => {
      const fixture = TestBed.createComponent(FilteredKeysHost);
      fixture.detectChanges();
      typeInto(filterBox(fixture), 'b');
      fixture.detectChanges();
      options(fixture)[1].focus(); // Blueberry

      press(fixture, 'ArrowDown');
      expect(labelOf(document.activeElement as HTMLElement)).toBe('Banana');

      press(fixture, 'End');
      expect(labelOf(document.activeElement as HTMLElement)).toBe('Blueberry');
    });

    it('under a query ArrowUp wraps and Home stops on the visible options', () => {
      const fixture = TestBed.createComponent(FilteredKeysHost);
      fixture.detectChanges();
      typeInto(filterBox(fixture), 'b');
      fixture.detectChanges();
      options(fixture)[0].focus(); // Banana

      press(fixture, 'ArrowUp');
      expect(labelOf(document.activeElement as HTMLElement)).toBe('Blueberry');

      press(fixture, 'Home');
      expect(labelOf(document.activeElement as HTMLElement)).toBe('Banana');
    });

    it('Shift+Space and Ctrl+Shift+End skip a disabled option', () => {
      const fixture = TestBed.createComponent(KeysHost);
      fixture.componentInstance.itemDisabled = (item) => item === 'B';
      fixture.detectChanges();
      const first = options(fixture)[0];
      first.click();
      fixture.detectChanges();
      first.focus();

      press(fixture, 'ArrowDown');
      press(fixture, 'ArrowDown');
      press(fixture, ' ', { shiftKey: true });
      expect(selected(list(fixture))).toEqual(['A', 'C']);

      press(fixture, 'a', { ctrlKey: true }); // all enabled selected
      press(fixture, 'a', { ctrlKey: true }); // cleared
      options(fixture)[0].focus();
      press(fixture, 'End', { ctrlKey: true, shiftKey: true });
      expect(selected(list(fixture))).toEqual(['A', 'C', 'D']);
    });
  });

  describe('drag with duplicate values', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" (reorder)="onReorder($event)">
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class DuplicatesHost {
      value = ['x', 'y', 'x'];
      onReorder = jest.fn();
    }

    it('dragging the third row onto the second moves that exact row', () => {
      const fixture = TestBed.createComponent(DuplicatesHost);
      fixture.detectChanges();
      drag(fixture, 2, 1);
      fixture.detectChanges();

      expect(fixture.componentInstance.value).toEqual(['x', 'x', 'y']);
      expect(fixture.componentInstance.onReorder).toHaveBeenLastCalledWith(['x']);
    });

    it('dragging the first row onto the third moves that exact row', () => {
      const fixture = TestBed.createComponent(DuplicatesHost);
      fixture.detectChanges();
      drag(fixture, 0, 2);
      fixture.detectChanges();

      expect(fixture.componentInstance.value).toEqual(['y', 'x', 'x']);
    });
  });

  describe('SEL-040: reorder and focus events', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <button type="button" class="outside">Outside</button>
        <med-order-list [(value)]="value" [(selection)]="selection" (reorder)="onReorder($event)" (listFocus)="onListFocus($event)" (listBlur)="onListBlur($event)">
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class EventsHost {
      value = ['A', 'B', 'C', 'D'];
      selection: string[] = [];
      onReorder = jest.fn();
      onListFocus = jest.fn();
      onListBlur = jest.fn();
    }

    function createEvents(configure?: (h: EventsHost) => void) {
      const fixture = TestBed.createComponent(EventsHost);
      configure?.(fixture.componentInstance);
      fixture.detectChanges();
      return fixture;
    }

    function click(fixture: { nativeElement: HTMLElement; detectChanges(): void }, label: string): void {
      moveButton(fixture, label).click();
      fixture.detectChanges();
    }

    it('SEL-040.S1: every move button emits reorder with the moved items', () => {
      const fixture = createEvents((h) => (h.selection = ['C']));

      click(fixture, 'Move up');
      click(fixture, 'Move to top');
      click(fixture, 'Move down');
      click(fixture, 'Move to bottom');

      expect(fixture.componentInstance.onReorder.mock.calls).toEqual([[['C']], [['C']], [['C']], [['C']]]);
      expect(fixture.componentInstance.value).toEqual(['A', 'B', 'D', 'C']);
    });

    it('SEL-040.S2: a drag emits reorder with the dragged item, and a drop onto itself emits nothing', () => {
      const fixture = createEvents();

      drag(fixture, 0, 2);
      fixture.detectChanges();
      const bIndex = itemsIn(list(fixture)).findIndex((el) => labelOf(el) === 'B');
      drag(fixture, bIndex, bIndex);
      fixture.detectChanges();

      expect(fixture.componentInstance.onReorder.mock.calls).toEqual([[['A']]]);
    });

    it('a move that cannot change the order emits no reorder', () => {
      const fixture = createEvents((h) => (h.selection = ['A', 'B']));

      click(fixture, 'Move to top');

      expect(fixture.componentInstance.value).toEqual(['A', 'B', 'C', 'D']);
      expect(fixture.componentInstance.onReorder).not.toHaveBeenCalled();
    });

    it('a multi-item move emits the moved items in list order', () => {
      const fixture = createEvents((h) => (h.selection = ['D', 'B']));

      click(fixture, 'Move to top');

      expect(fixture.componentInstance.value).toEqual(['B', 'D', 'A', 'C']);
      expect(fixture.componentInstance.onReorder).toHaveBeenLastCalledWith(['B', 'D']);
    });

    it('SEL-040.S3: listFocus and listBlur emit once when focus enters and leaves the list, not between its options', () => {
      const fixture = createEvents();
      const outside = (fixture.nativeElement as HTMLElement).querySelector('button.outside') as HTMLButtonElement;
      const [first, second] = itemsIn(list(fixture));
      const focusEvent = (target: Element, type: 'focusin' | 'focusout', relatedTarget: Element) =>
        target.dispatchEvent(new FocusEvent(type, { bubbles: true, relatedTarget }));

      outside.focus();
      focusEvent(first, 'focusin', outside);
      focusEvent(first, 'focusout', second);
      focusEvent(second, 'focusin', first);
      focusEvent(second, 'focusout', outside);
      fixture.detectChanges();

      expect(fixture.componentInstance.onListFocus).toHaveBeenCalledTimes(1);
      expect(fixture.componentInstance.onListFocus.mock.calls[0][0]).toBeInstanceOf(FocusEvent);
      expect(fixture.componentInstance.onListBlur).toHaveBeenCalledTimes(1);
      expect(fixture.componentInstance.onListBlur.mock.calls[0][0]).toBeInstanceOf(FocusEvent);
    });
  });
});

describe('OrderListComponent (checkbox, meta key and templates)', () => {
  function selectAllControls(fixture: { nativeElement: HTMLElement }): HTMLElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('med-order-list [role="checkbox"]'));
  }

  function selectAllNamed(fixture: { nativeElement: HTMLElement }, name: string): HTMLElement {
    return fixture.nativeElement.querySelector(`med-order-list [role="checkbox"][aria-label="${name}"]`) as HTMLElement;
  }

  function selectedLabels(listEl: HTMLElement): string[] {
    return itemsIn(listEl)
      .filter((el) => el.getAttribute('aria-selected') === 'true')
      .map(labelOf);
  }

  function indicator(option: HTMLElement): HTMLElement | null {
    return option.querySelector('[data-order-list-indicator]');
  }

  function clickWith(el: HTMLElement, init: MouseEventInit = {}): void {
    el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ...init }));
  }

  function press(el: HTMLElement, keyName: string): void {
    el.dispatchEvent(new KeyboardEvent('keydown', { key: keyName, bubbles: true, cancelable: true }));
  }

  function typeInto(input: HTMLInputElement, text: string): void {
    input.value = text;
    input.dispatchEvent(new Event('input'));
  }

  function filterBox(fixture: { nativeElement: HTMLElement }): HTMLInputElement | null {
    return fixture.nativeElement.querySelector('med-order-list input');
  }

  describe('SEL-042: checkbox selection', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" showCheckbox header="Fruits" [itemDisabled]="itemDisabled">
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class HeaderHost {
      value = ['Apple', 'Banana', 'Cherry'];
      itemDisabled = (item: string): boolean => item === 'Banana';
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" showCheckbox>
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class NoHeaderHost {
      value = ['Date', 'Fig', 'Kiwi'];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list class="empty" [(value)]="empty" showCheckbox>
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
        <med-order-list class="locked" [(value)]="locked" showCheckbox disabled>
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class UnavailableHost {
      empty: string[] = [];
      locked = ['Apple'];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" showCheckbox [itemDisabled]="allDisabled">
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class AllDisabledHost {
      value = ['Apple', 'Banana'];
      allDisabled = (): boolean => true;
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" showCheckbox [filterBy]="['name']">
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-order-list>
      `,
    })
    class FilterHost {
      value = [{ name: 'Apple' }, { name: 'Banana' }];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" showCheckbox header="Fruits" selectAllLabel="Choose every">
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class CustomLabelHost {
      value = ['Apple'];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value">
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class PlainHost {
      value = ['A', 'B', 'C'];
    }

    it('SEL-042.S1: the select-all checkbox selects the enabled options, then clears them', () => {
      const fixture = TestBed.createComponent(HeaderHost);
      fixture.detectChanges();
      const control = selectAllNamed(fixture, 'Select all — Fruits');
      expect(control).not.toBeNull();

      control.click();
      fixture.detectChanges();
      const options = itemsIn(list(fixture));
      expect(selectedLabels(list(fixture))).toEqual(['Apple', 'Cherry']);
      expect(options.map((o) => indicator(o)?.getAttribute('aria-hidden'))).toEqual(['true', 'true', 'true']);
      expect(options.map((o) => indicator(o)?.getAttribute('data-checked'))).toEqual(['true', 'false', 'true']);
      expect(selectAllNamed(fixture, 'Select all — Fruits').getAttribute('aria-checked')).toBe('true');

      selectAllNamed(fixture, 'Select all — Fruits').click();
      fixture.detectChanges();
      expect(selectedLabels(list(fixture))).toEqual([]);
      expect(selectAllNamed(fixture, 'Select all — Fruits').getAttribute('aria-checked')).toBe('false');
    });

    it('SEL-042.S2: a partial selection reads mixed, Space selects the rest and Enter clears them', () => {
      const fixture = TestBed.createComponent(NoHeaderHost);
      fixture.detectChanges();
      itemsIn(list(fixture))[0].click();
      fixture.detectChanges();
      const control = selectAllNamed(fixture, 'Select all');
      expect(control.getAttribute('aria-checked')).toBe('mixed');

      press(control, ' ');
      fixture.detectChanges();
      expect(selectedLabels(list(fixture))).toEqual(['Date', 'Fig', 'Kiwi']);

      press(selectAllNamed(fixture, 'Select all'), 'Enter');
      fixture.detectChanges();
      expect(selectedLabels(list(fixture))).toEqual([]);
    });

    it('SEL-042.S3: the select-all checkbox is unavailable for an empty or disabled order-list', () => {
      const fixture = TestBed.createComponent(UnavailableHost);
      fixture.detectChanges();
      const host = fixture.nativeElement as HTMLElement;
      const controls = [host.querySelector('.empty [role="checkbox"]'), host.querySelector('.locked [role="checkbox"]')] as HTMLElement[];
      expect(controls.map((c) => c?.getAttribute('aria-label'))).toEqual(['Select all', 'Select all']);

      for (const control of controls) {
        control.click();
        press(control, ' ');
        fixture.detectChanges();
        expect(control.getAttribute('aria-disabled')).toBe('true');
        expect(control.getAttribute('aria-checked')).toBe('false');
        expect(control.getAttribute('tabindex')).toBe('-1');
      }
      const locked = host.querySelector('.locked [role="listbox"]') as HTMLElement;
      expect(selectedLabels(locked)).toEqual([]);
    });

    it('SEL-042.S4: the select-all checkbox is unavailable when every option is disabled', () => {
      const fixture = TestBed.createComponent(AllDisabledHost);
      fixture.detectChanges();
      const control = selectAllNamed(fixture, 'Select all');
      control.click();
      fixture.detectChanges();

      expect(control.getAttribute('aria-disabled')).toBe('true');
      expect(control.getAttribute('aria-checked')).toBe('false');
      expect(selectedLabels(list(fixture))).toEqual([]);
    });

    it('SEL-042.S5: the select-all checkbox is unavailable when the filter hides every option', () => {
      const fixture = TestBed.createComponent(FilterHost);
      fixture.detectChanges();
      expect(selectAllNamed(fixture, 'Select all').getAttribute('aria-disabled')).toBeNull();

      typeInto(filterBox(fixture) as HTMLInputElement, 'zzz');
      fixture.detectChanges();
      const control = selectAllNamed(fixture, 'Select all');
      control.click();
      fixture.detectChanges();
      expect(control.getAttribute('aria-disabled')).toBe('true');
      expect(control.getAttribute('aria-checked')).toBe('false');

      typeInto(filterBox(fixture) as HTMLInputElement, '');
      fixture.detectChanges();
      expect(selectedLabels(list(fixture))).toEqual([]);
    });

    it('a custom selectAllLabel names the control, which is in the tab order while available', () => {
      const fixture = TestBed.createComponent(CustomLabelHost);
      fixture.detectChanges();
      const control = selectAllNamed(fixture, 'Choose every — Fruits');

      expect(control).not.toBeNull();
      expect(control.getAttribute('tabindex')).toBe('0');
      expect(control.getAttribute('aria-disabled')).toBeNull();
    });

    it('without showCheckbox there is no select-all control and no indicator', () => {
      const fixture = TestBed.createComponent(PlainHost);
      fixture.detectChanges();

      expect(selectAllControls(fixture)).toHaveLength(0);
      expect(itemsIn(list(fixture)).every((o) => indicator(o) === null)).toBe(true);
    });

    it('the move buttons act on a selection made with the select-all checkbox', () => {
      @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
        standalone: true,
        imports: [OrderListComponent],
        template: `
          <med-order-list [(value)]="value" showCheckbox>
            <ng-template let-item>{{ item }}</ng-template>
          </med-order-list>
        `,
      })
      class MoveHost {
        value = ['A', 'B', 'C'];
      }
      const fixture = TestBed.createComponent(MoveHost);
      fixture.detectChanges();
      selectAllNamed(fixture, 'Select all').click();
      fixture.detectChanges();
      itemsIn(list(fixture))[0].click(); // deselect A
      fixture.detectChanges();
      moveButton(fixture, 'Move to top').click();
      fixture.detectChanges();

      expect(fixture.componentInstance.value).toEqual(['B', 'C', 'A']);
    });
  });

  describe('SEL-043: meta key selection', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" metaKeySelection [itemDisabled]="itemDisabled">
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class MetaHost {
      value = ['A', 'B', 'C'];
      itemDisabled: (item: string) => boolean = () => false;
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value">
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class DefaultHost {
      value = ['A', 'B'];
    }

    function option(fixture: { nativeElement: HTMLElement }, index: number): HTMLElement {
      return itemsIn(list(fixture))[index];
    }

    it('SEL-043.S1: a plain click replaces the selection, Ctrl and Meta clicks toggle', () => {
      const fixture = TestBed.createComponent(MetaHost);
      fixture.detectChanges();

      clickWith(option(fixture, 0));
      fixture.detectChanges();
      clickWith(option(fixture, 1));
      fixture.detectChanges();
      expect(selectedLabels(list(fixture))).toEqual(['B']);

      clickWith(option(fixture, 2), { ctrlKey: true });
      fixture.detectChanges();
      expect(selectedLabels(list(fixture))).toEqual(['B', 'C']);

      clickWith(option(fixture, 1), { metaKey: true });
      fixture.detectChanges();
      expect(selectedLabels(list(fixture))).toEqual(['C']);
    });

    it('SEL-043.S2: a Shift click adds the enabled range from the last toggled option', () => {
      const fixture = TestBed.createComponent(MetaHost);
      fixture.componentInstance.value = ['A', 'B', 'C', 'D', 'E'];
      fixture.componentInstance.itemDisabled = (item) => item === 'C';
      fixture.detectChanges();

      clickWith(option(fixture, 0));
      fixture.detectChanges();
      clickWith(option(fixture, 3), { shiftKey: true });
      fixture.detectChanges();

      expect(selectedLabels(list(fixture))).toEqual(['A', 'B', 'D']);
    });

    it('SEL-043.S3: without metaKeySelection a click toggles, keeping earlier picks', () => {
      const fixture = TestBed.createComponent(DefaultHost);
      fixture.detectChanges();
      clickWith(option(fixture, 0));
      fixture.detectChanges();
      clickWith(option(fixture, 1));
      fixture.detectChanges();

      expect(selectedLabels(list(fixture))).toEqual(['A', 'B']);
    });

    it('a Shift click before any toggle selects only the clicked option', () => {
      const fixture = TestBed.createComponent(MetaHost);
      fixture.detectChanges();
      clickWith(option(fixture, 1), { shiftKey: true });
      fixture.detectChanges();

      expect(selectedLabels(list(fixture))).toEqual(['B']);
    });

    it('a plain click on a disabled option leaves the selection unchanged', () => {
      const fixture = TestBed.createComponent(MetaHost);
      fixture.componentInstance.itemDisabled = (item) => item === 'B';
      fixture.detectChanges();
      clickWith(option(fixture, 0));
      fixture.detectChanges();
      clickWith(option(fixture, 1));
      fixture.detectChanges();

      expect(selectedLabels(list(fixture))).toEqual(['A']);
    });
  });

  describe('SEL-044: item and header templates', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" [itemDisabled]="itemDisabled">
          <ng-template #item let-item let-index="index" let-selected="selected" let-disabled="disabled"
            >{{ index }} {{ item }} {{ selected ? 'selected' : 'unselected' }} {{ disabled ? 'disabled' : 'enabled' }}</ng-template
          >
        </med-order-list>
      `,
    })
    class ContextHost {
      value = ['Apple', 'Banana'];
      itemDisabled = (item: string): boolean => item === 'Banana';
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value">
          <ng-template #header><span class="custom-header">Pantry</span></ng-template>
          <ng-template #item let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class HeaderTemplateHost {
      value = ['Apple'];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `<med-order-list [(value)]="value" />`,
    })
    class NoTemplateHost {
      value = ['Apple'];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value">
          <ng-template #header><span class="custom-header">Pantry</span></ng-template>
          <ng-template let-item><span class="unnamed-row">{{ item }}</span></ng-template>
        </med-order-list>
      `,
    })
    class UnnamedAfterHeaderHost {
      value = ['Apple', 'Banana'];
    }

    it('SEL-044.S1: #item receives the item, index, selected and disabled', () => {
      const fixture = TestBed.createComponent(ContextHost);
      fixture.detectChanges();
      itemsIn(list(fixture))[0].click();
      fixture.detectChanges();
      const labels = itemsIn(list(fixture)).map((o) => labelOf(o).replace(/\s+/g, ' '));

      expect(labels).toEqual(['0 Apple selected enabled', '1 Banana unselected disabled']);
    });

    it('SEL-044.S2: a #header template renders even without the header input', () => {
      const fixture = TestBed.createComponent(HeaderTemplateHost);
      fixture.detectChanges();
      const header = (fixture.nativeElement as HTMLElement).querySelector('med-order-list .custom-header');

      expect(header?.textContent).toBe('Pantry');
      expect(list(fixture).contains(header)).toBe(false);
    });

    it('SEL-044.S3: without a template the option shows the item as text', () => {
      const fixture = TestBed.createComponent(NoTemplateHost);
      fixture.detectChanges();

      expect(itemsIn(list(fixture)).map(labelOf)).toEqual(['Apple']);
    });

    it('SEL-044.S4: an unnamed template after a #header template still renders the options', () => {
      const fixture = TestBed.createComponent(UnnamedAfterHeaderHost);
      fixture.detectChanges();
      const options = itemsIn(list(fixture));

      expect(options.map((o) => o.querySelector('.unnamed-row')?.textContent)).toEqual(['Apple', 'Banana']);
      expect((fixture.nativeElement as HTMLElement).querySelector('med-order-list .custom-header')?.textContent).toBe('Pantry');
      expect(list(fixture).querySelector('.custom-header')).toBeNull();
    });
  });

  describe('item template lookup', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value">
          <div>
            <ng-template let-item><span class="wrapped-row">{{ item }}</span></ng-template>
          </div>
        </med-order-list>
      `,
    })
    class WrappedUnnamedHost {
      value = ['Apple', 'Banana'];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value">
          <ng-template let-item><span class="unnamed-row">{{ item }}</span></ng-template>
          <ng-template #item let-item><span class="named-row">{{ item }}</span></ng-template>
        </med-order-list>
      `,
    })
    class NamedAndUnnamedHost {
      value = ['Apple'];
    }

    it('an unnamed template nested in a wrapper element still renders the options', () => {
      const fixture = TestBed.createComponent(WrappedUnnamedHost);
      fixture.detectChanges();

      expect(itemsIn(list(fixture)).map((o) => o.querySelector('.wrapped-row')?.textContent)).toEqual(['Apple', 'Banana']);
    });

    it('a template rendered inside a #header template is not taken for the unnamed item template', () => {
      @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
        standalone: true,
        imports: [OrderListComponent, NgIf],
        template: `
          <med-order-list [(value)]="value">
            <ng-template #header><span *ngIf="true" class="conditional-header">Pantry</span></ng-template>
            <div>
              <ng-template let-item><span class="unnamed-row">{{ item }}</span></ng-template>
            </div>
          </med-order-list>
        `,
      })
      class ConditionalHeaderHost {
        value = ['Apple', 'Banana'];
      }
      const fixture = TestBed.createComponent(ConditionalHeaderHost);
      fixture.detectChanges();
      fixture.detectChanges();

      expect((fixture.nativeElement as HTMLElement).querySelector('med-order-list .conditional-header')?.textContent).toBe('Pantry');
      expect(itemsIn(list(fixture)).map((o) => o.querySelector('.unnamed-row')?.textContent)).toEqual(['Apple', 'Banana']);
      expect(list(fixture).querySelector('.conditional-header')).toBeNull();
    });

    it('#item takes precedence over an unnamed template projected before it', () => {
      const fixture = TestBed.createComponent(NamedAndUnnamedHost);
      fixture.detectChanges();
      const option = itemsIn(list(fixture))[0];

      expect(option.querySelector('.named-row')?.textContent).toBe('Apple');
      expect(option.querySelector('.unnamed-row')).toBeNull();
    });
  });

  describe('SEL-045: filter, empty and icon templates', () => {
    const banana = { name: 'Banana' };
    const cherry = { name: 'Cherry' };

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" [filterBy]="['name']" (filter)="onFilter($event)">
          <ng-template #filter let-query let-options="options">
            <span class="query">{{ query }}</span>
            <button type="button" class="do-filter" (click)="options.filter('ban')">Filter</button>
            <button type="button" class="do-reset" (click)="options.reset()">Reset</button>
          </ng-template>
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-order-list>
      `,
    })
    class FilterTemplateHost {
      value = [banana, cherry];
      onFilter = jest.fn();
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value">
          <ng-template #empty><span class="custom-empty">Nothing to order</span></ng-template>
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class EmptyTemplateHost {
      value: string[] = [];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value" [filterBy]="['name']">
          <ng-template #emptyFilter><span class="custom-empty-filter">No match here</span></ng-template>
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-order-list>
      `,
    })
    class EmptyFilterTemplateHost {
      value = [{ name: 'Apple' }];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [OrderListComponent],
      template: `
        <med-order-list [(value)]="value">
          <ng-template #moveUpIcon><span class="icon-up"></span></ng-template>
          <ng-template #moveTopIcon><span class="icon-top"></span></ng-template>
          <ng-template #moveDownIcon><span class="icon-down"></span></ng-template>
          <ng-template #moveBottomIcon><span class="icon-bottom"></span></ng-template>
          <ng-template let-item>{{ item }}</ng-template>
        </med-order-list>
      `,
    })
    class IconsHost {
      value = ['Apple'];
    }

    it('SEL-045.S1: a #filter template shows the query, filters and resets through its options', () => {
      const fixture = TestBed.createComponent(FilterTemplateHost);
      fixture.detectChanges();
      const host = fixture.nativeElement as HTMLElement;
      expect(filterBox(fixture)).toBeNull();

      (host.querySelector('.do-filter') as HTMLButtonElement).click();
      fixture.detectChanges();
      expect(itemsIn(list(fixture)).map(labelOf)).toEqual(['Banana']);
      expect(host.querySelector('.query')?.textContent).toBe('ban');
      expect(fixture.componentInstance.onFilter).toHaveBeenLastCalledWith({ query: 'ban', value: [banana] });

      (host.querySelector('.do-reset') as HTMLButtonElement).click();
      fixture.detectChanges();
      expect(itemsIn(list(fixture)).map(labelOf)).toEqual(['Banana', 'Cherry']);
      expect(host.querySelector('.query')?.textContent).toBe('');
      expect(filterBox(fixture)).toBeNull();
    });

    it('SEL-045.S2: an #empty template replaces the empty label', () => {
      const fixture = TestBed.createComponent(EmptyTemplateHost);
      fixture.detectChanges();

      expect(list(fixture).querySelector('.custom-empty')?.textContent).toBe('Nothing to order');
      expect(list(fixture).textContent).not.toContain('No items');
    });

    it('SEL-045.S3: an #emptyFilter template replaces the empty-filter label', () => {
      const fixture = TestBed.createComponent(EmptyFilterTemplateHost);
      fixture.detectChanges();
      typeInto(filterBox(fixture) as HTMLInputElement, 'zzz');
      fixture.detectChanges();

      expect(list(fixture).querySelector('.custom-empty-filter')?.textContent).toBe('No match here');
      expect(list(fixture).textContent).not.toContain('No results found');
    });

    it('SEL-045.S4: each icon template replaces only its own button icon, and the buttons keep their names', () => {
      const fixture = TestBed.createComponent(IconsHost);
      fixture.detectChanges();
      const expected: ReadonlyArray<readonly [string, string]> = [
        ['Move up', 'icon-up'],
        ['Move to top', 'icon-top'],
        ['Move down', 'icon-down'],
        ['Move to bottom', 'icon-bottom'],
      ];
      for (const [label, iconClass] of expected) {
        const button = moveButton(fixture, label);
        expect(button).not.toBeNull();
        expect(button.getAttribute('aria-label')).toBe(label);
        expect(button.querySelector('med-icon')).toBeNull();
        expect(Array.from(button.querySelectorAll('span[class^="icon-"]')).map((el) => el.className)).toEqual([iconClass]);
      }
    });
  });

  it('renders option rows as flex containers with gap between checkbox and label', () => {
    const fixture = TestBed.createComponent(OrderListComponent);
    fixture.componentRef.setInput('value', ['One']);
    fixture.detectChanges();
    const option = fixture.nativeElement.querySelector('li[role="option"]') as HTMLElement;
    expect(option.classList.contains('flex')).toBe(true);
    expect(option.classList.contains('items-center')).toBe(true);
    expect(option.classList.contains('gap-2.5')).toBe(true);
    const content = option.querySelector('.min-w-0.flex-1');
    expect(content).not.toBeNull();
  });
});
