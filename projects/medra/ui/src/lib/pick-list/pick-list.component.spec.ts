import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NgIf } from '@angular/common';
import { PickListComponent } from './pick-list.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [PickListComponent],
  template: `
    <med-pick-list [(source)]="source" [(target)]="target">
      <ng-template let-item>{{ item }}</ng-template>
    </med-pick-list>
  `,
})
class HostComponent {
  source: string[] = ['Apple', 'Banana', 'Cherry'];
  target: string[] = [];
}

function lists(fixture: { nativeElement: HTMLElement }): HTMLElement[] {
  return Array.from(fixture.nativeElement.querySelectorAll('[role="listbox"]'));
}

function itemsIn(list: HTMLElement): HTMLElement[] {
  return Array.from(list.querySelectorAll('[role="option"]'));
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

describe('PickListComponent', () => {
  it('renders source items in the first list, target items in the second', () => {
    const fixture = create((h) => (h.target = ['Durian']));
    const [source, target] = lists(fixture);
    expect(itemsIn(source).map(labelOf)).toEqual(['Apple', 'Banana', 'Cherry']);
    expect(itemsIn(target).map(labelOf)).toEqual(['Durian']);
  });

  it('clicking an item selects it (aria-selected), clicking again deselects it', () => {
    const fixture = create();
    const [source] = lists(fixture);
    const apple = itemsIn(source)[0];
    expect(apple.getAttribute('aria-selected')).toBe('false');

    apple.click();
    fixture.detectChanges();
    expect(apple.getAttribute('aria-selected')).toBe('true');

    apple.click();
    fixture.detectChanges();
    expect(itemsIn(lists(fixture)[0])[0].getAttribute('aria-selected')).toBe('false');
  });

  it('roving tabindex and arrow-key navigation work independently per list (Wave 2 fix)', () => {
    const fixture = create();
    const [sourceList] = lists(fixture);
    const sourceItems = itemsIn(sourceList);
    expect(sourceItems.map((o) => o.tabIndex)).toEqual([0, -1, -1]);

    sourceItems[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }));
    fixture.detectChanges();
    expect(document.activeElement).toBe(itemsIn(lists(fixture)[0])[1]);
  });

  it('Home/End move focus to the first/last item in a list', () => {
    const fixture = create();
    const sourceItems = itemsIn(lists(fixture)[0]);

    sourceItems[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true, cancelable: true }));
    fixture.detectChanges();
    expect(document.activeElement).toBe(itemsIn(lists(fixture)[0])[2]); // 'Cherry'
  });

  it('Enter/Space toggle selection on the focused option', () => {
    const fixture = create();
    const apple = itemsIn(lists(fixture)[0])[0];

    apple.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    fixture.detectChanges();
    expect(itemsIn(lists(fixture)[0])[0].getAttribute('aria-selected')).toBe('true');
  });

  it('Move (selected) transfers only the selected items to the target', () => {
    const fixture = create();
    const [source] = lists(fixture);
    itemsIn(source)[0].click(); // Apple
    fixture.detectChanges();

    moveButton(fixture, 'Move selected to target').click();
    fixture.detectChanges();

    expect(fixture.componentInstance.source).toEqual(['Banana', 'Cherry']);
    expect(fixture.componentInstance.target).toEqual(['Apple']);
  });

  it('Move all transfers every source item regardless of selection', () => {
    const fixture = create();
    moveButton(fixture, 'Move all to target').click();
    fixture.detectChanges();

    expect(fixture.componentInstance.source).toEqual([]);
    expect(fixture.componentInstance.target).toEqual(['Apple', 'Banana', 'Cherry']);
  });

  it('double-clicking a single item transfers it immediately, ignoring selection', () => {
    const fixture = create();
    const [source] = lists(fixture);
    itemsIn(source)[1].click(); // select Banana
    fixture.detectChanges();
    itemsIn(source)[2].dispatchEvent(new MouseEvent('dblclick', { bubbles: true })); // double-click Cherry
    fixture.detectChanges();

    expect(fixture.componentInstance.target).toEqual(['Cherry']);
    expect(fixture.componentInstance.source).toEqual(['Apple', 'Banana']);
  });

  it('moving to target clears the source selection', () => {
    const fixture = create();
    const [source] = lists(fixture);
    itemsIn(source)[0].click();
    fixture.detectChanges();
    moveButton(fixture, 'Move selected to target').click();
    fixture.detectChanges();

    expect(moveButton(fixture, 'Move selected to target').disabled).toBe(true);
  });

  it('the Move buttons are disabled when there is nothing to move', () => {
    const fixture = create((h) => (h.source = []));
    expect(moveButton(fixture, 'Move selected to target').disabled).toBe(true);
    expect(moveButton(fixture, 'Move all to target').disabled).toBe(true);
  });

  it('moving back to source works the same way in reverse', () => {
    const fixture = create((h) => (h.target = ['Durian', 'Elderberry']));
    moveButton(fixture, 'Move all to source').click();
    fixture.detectChanges();

    expect(fixture.componentInstance.target).toEqual([]);
    expect(fixture.componentInstance.source).toEqual(['Apple', 'Banana', 'Cherry', 'Durian', 'Elderberry']);
  });

  it('shows the empty label when a list has no items', () => {
    const fixture = create();
    const [, target] = lists(fixture);
    expect(target.textContent).toContain('No items');
  });

  describe('reordering within a list (buttons)', () => {
    it('Move up — Available swaps the selected item with its predecessor, within source only', () => {
      const fixture = create();
      itemsIn(lists(fixture)[0])[1].click(); // Banana
      fixture.detectChanges();

      moveButton(fixture, 'Move up — Available').click();
      fixture.detectChanges();

      expect(fixture.componentInstance.source).toEqual(['Banana', 'Apple', 'Cherry']);
    });

    it('Move to bottom — Selected sends the target selection to the end of the target list', () => {
      const fixture = create((h) => (h.target = ['Durian', 'Elderberry', 'Fig']));
      itemsIn(lists(fixture)[1])[0].click(); // Durian
      fixture.detectChanges();

      moveButton(fixture, 'Move to bottom — Selected').click();
      fixture.detectChanges();

      expect(fixture.componentInstance.target).toEqual(['Elderberry', 'Fig', 'Durian']);
    });

    it('reorder buttons are disabled when nothing is selected in that list', () => {
      const fixture = create();
      expect(moveButton(fixture, 'Move up — Available').disabled).toBe(true);
      expect(moveButton(fixture, 'Move down — Available').disabled).toBe(true);
    });
  });

  describe('drag-and-drop', () => {
    function dragEvent(type: string): DragEvent {
      const event = new Event(type, { bubbles: true, cancelable: true }) as DragEvent;
      Object.defineProperty(event, 'dataTransfer', { value: { effectAllowed: '', setData: jest.fn() }, configurable: true });
      return event;
    }

    it('every option is draggable by default', () => {
      const fixture = create();
      expect(itemsIn(lists(fixture)[0]).every((el) => el.draggable)).toBe(true);
    });

    it('dragging within the same list reorders it, ignoring selection', () => {
      const fixture = create();
      const source = () => itemsIn(lists(fixture)[0]);
      source()[0].dispatchEvent(dragEvent('dragstart')); // Apple
      source()[2].dispatchEvent(dragEvent('dragover')); // onto Cherry
      source()[2].dispatchEvent(dragEvent('drop'));
      fixture.detectChanges();

      expect(fixture.componentInstance.source).toEqual(['Banana', 'Cherry', 'Apple']);
      expect(fixture.componentInstance.target).toEqual([]);
    });

    it('dragging from source onto a target item inserts it at that position (not always appended)', () => {
      const fixture = create((h) => (h.target = ['Durian', 'Elderberry']));
      const source = () => itemsIn(lists(fixture)[0]);
      const target = () => itemsIn(lists(fixture)[1]);

      source()[1].dispatchEvent(dragEvent('dragstart')); // Banana
      target()[0].dispatchEvent(dragEvent('dragover')); // onto Durian's slot
      target()[0].dispatchEvent(dragEvent('drop'));
      fixture.detectChanges();

      expect(fixture.componentInstance.source).toEqual(['Apple', 'Cherry']);
      expect(fixture.componentInstance.target).toEqual(['Banana', 'Durian', 'Elderberry']);
    });

    it('dragging into an empty target list works via the list-level drop fallback', () => {
      const fixture = create();
      const sourceList = lists(fixture)[0];
      const targetList = lists(fixture)[1];

      itemsIn(sourceList)[0].dispatchEvent(dragEvent('dragstart')); // Apple
      targetList.dispatchEvent(dragEvent('dragover'));
      targetList.dispatchEvent(dragEvent('drop'));
      fixture.detectChanges();

      expect(fixture.componentInstance.source).toEqual(['Banana', 'Cherry']);
      expect(fixture.componentInstance.target).toEqual(['Apple']);
    });

    it('dragdrop="false" disables native dragging without affecting the buttons', () => {
      @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
        standalone: true,
        imports: [PickListComponent],
        template: `
          <med-pick-list [(source)]="source" [(target)]="target" [dragdrop]="false">
            <ng-template let-item>{{ item }}</ng-template>
          </med-pick-list>
        `,
      })
      class NoDragHost {
        source: string[] = ['Apple', 'Banana', 'Cherry'];
        target: string[] = [];
      }

      const fixture = TestBed.createComponent(NoDragHost);
      fixture.detectChanges();

      expect(itemsIn(lists(fixture)[0]).every((el) => el.draggable)).toBe(false);

      itemsIn(lists(fixture)[0])[0].click(); // Apple
      fixture.detectChanges();
      moveButton(fixture, 'Move selected to target').click();
      fixture.detectChanges();
      expect(fixture.componentInstance.target).toEqual(['Apple']);
    });
  });
});

describe('PickListComponent (filter, itemDisabled, keepSelection, granular events)', () => {
  const startsWith = (item: string, query: string) => item.toLowerCase().startsWith(query.toLowerCase());

  @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
    imports: [PickListComponent],
    template: `
      <med-pick-list
        [(source)]="source"
        [(target)]="target"
        [filterPredicate]="filterPredicate"
        [itemDisabled]="itemDisabled"
        [keepSelection]="keepSelection"
        (moveToTarget)="onMoveToTarget($event)"
        (moveAllToTarget)="onMoveAllToTarget($event)"
        (moveToSource)="onMoveToSource($event)"
        (moveAllToSource)="onMoveAllToSource($event)"
      >
        <ng-template let-item>{{ item }}</ng-template>
      </med-pick-list>
    `,
  })
  class ExtendedHostComponent {
    source: string[] = ['Apple', 'Banana', 'Cherry'];
    target: string[] = ['Durian'];
    filterPredicate: ((item: string, query: string) => boolean) | null = null;
    itemDisabled: (item: string) => boolean = () => false;
    keepSelection = false;
    onMoveToTarget = jest.fn();
    onMoveAllToTarget = jest.fn();
    onMoveToSource = jest.fn();
    onMoveAllToSource = jest.fn();
  }

  function createExtended(configure?: (h: ExtendedHostComponent) => void) {
    const fixture = TestBed.createComponent(ExtendedHostComponent);
    configure?.(fixture.componentInstance);
    fixture.detectChanges();
    return fixture;
  }

  describe('filterPredicate', () => {
    it('renders no filter box when filterPredicate is unset, even with showSourceFilter/showTargetFilter default true', () => {
      const fixture = createExtended();
      expect(fixture.nativeElement.querySelector('input[type="text"]')).toBeNull();
    });

    it('narrows the visible items in the list being typed into', () => {
      const fixture = createExtended((h) => (h.filterPredicate = startsWith));
      const filterInput = fixture.nativeElement.querySelectorAll('input[type="text"]')[0] as HTMLInputElement;
      filterInput.value = 'Ba';
      filterInput.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(itemsIn(lists(fixture)[0]).map(labelOf)).toEqual(['Banana']);
      expect(itemsIn(lists(fixture)[1]).map(labelOf)).toEqual(['Durian']); // target list untouched
    });

  });

  describe('itemDisabled', () => {
    it('a disabled item has aria-disabled and is not draggable', () => {
      const fixture = createExtended((h) => (h.itemDisabled = (item) => item === 'Banana'));
      const bananaEl = itemsIn(lists(fixture)[0])[1];
      expect(bananaEl.getAttribute('aria-disabled')).toBe('true');
      expect(bananaEl.draggable).toBe(false);
    });

    it('a disabled item is excluded from "Move All"', () => {
      const fixture = createExtended((h) => (h.itemDisabled = (item) => item === 'Banana'));
      moveButton(fixture, 'Move all to target').click();
      fixture.detectChanges();
      expect(fixture.componentInstance.source).toEqual(['Banana']);
      expect(fixture.componentInstance.target).toEqual(['Durian', 'Apple', 'Cherry']);
    });

    it('double-clicking a disabled item does not transfer it', () => {
      const fixture = createExtended((h) => (h.itemDisabled = (item) => item === 'Banana'));
      itemsIn(lists(fixture)[0])[1].dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
      fixture.detectChanges();
      expect(fixture.componentInstance.target).toEqual(['Durian']);
    });
  });

  describe('keepSelection', () => {
    it('false (default): moved items land unselected in the destination list', () => {
      const fixture = createExtended();
      itemsIn(lists(fixture)[0])[0].click(); // select Apple
      fixture.detectChanges();
      moveButton(fixture, 'Move selected to target').click();
      fixture.detectChanges();

      const target = lists(fixture)[1];
      const appleInTarget = itemsIn(target).find((el) => labelOf(el) === 'Apple')!;
      expect(appleInTarget.getAttribute('aria-selected')).toBe('false');
    });

    it('true: moved items land selected in the destination list', () => {
      const fixture = createExtended((h) => (h.keepSelection = true));
      itemsIn(lists(fixture)[0])[0].click(); // select Apple
      fixture.detectChanges();
      moveButton(fixture, 'Move selected to target').click();
      fixture.detectChanges();

      const target = lists(fixture)[1];
      const appleInTarget = itemsIn(target).find((el) => labelOf(el) === 'Apple')!;
      expect(appleInTarget.getAttribute('aria-selected')).toBe('true');
    });
  });

  describe('granular transfer events', () => {
    it('moveToTarget fires for a button-driven "move selected", not moveAllToTarget', () => {
      const fixture = createExtended();
      itemsIn(lists(fixture)[0])[0].click(); // Apple
      fixture.detectChanges();
      moveButton(fixture, 'Move selected to target').click();
      fixture.detectChanges();

      expect(fixture.componentInstance.onMoveToTarget).toHaveBeenCalledWith(['Apple']);
      expect(fixture.componentInstance.onMoveAllToTarget).not.toHaveBeenCalled();
    });

    it('moveAllToTarget fires for the "Move All" button, not moveToTarget', () => {
      const fixture = createExtended();
      moveButton(fixture, 'Move all to target').click();
      fixture.detectChanges();

      expect(fixture.componentInstance.onMoveAllToTarget).toHaveBeenCalledWith(['Apple', 'Banana', 'Cherry']);
      expect(fixture.componentInstance.onMoveToTarget).not.toHaveBeenCalled();
    });

    it('a double-click transfer fires the same non-"all" event as a button-driven "move selected"', () => {
      const fixture = createExtended();
      itemsIn(lists(fixture)[0])[2].dispatchEvent(new MouseEvent('dblclick', { bubbles: true })); // Cherry
      fixture.detectChanges();

      expect(fixture.componentInstance.onMoveToTarget).toHaveBeenCalledWith(['Cherry']);
      expect(fixture.componentInstance.onMoveAllToTarget).not.toHaveBeenCalled();
    });

    it('moveToSource/moveAllToSource mirror the target-direction pair', () => {
      const fixture = createExtended();
      moveButton(fixture, 'Move all to source').click();
      fixture.detectChanges();
      expect(fixture.componentInstance.onMoveAllToSource).toHaveBeenCalledWith(['Durian']);
      expect(fixture.componentInstance.onMoveToSource).not.toHaveBeenCalled();
    });
  });

  // @scenario UI-008.S2
  describe('stripedRows and showSourceControls/showTargetControls (Wave 2)', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list
          [(source)]="source"
          [(target)]="target"
          [stripedRows]="true"
          [showSourceControls]="showSourceControls"
          [showTargetControls]="showTargetControls"
        >
          <ng-template let-item>{{ item }}</ng-template>
        </med-pick-list>
      `,
    })
    class Wave2PickListHostComponent {
      source = ['A', 'B', 'C'];
      target = ['D', 'E'];
      showSourceControls = false;
      showTargetControls = false;
    }

    it('hides source and target reorder controls when false and applies stripedRows', () => {
      const fixture = TestBed.createComponent(Wave2PickListHostComponent);
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('button[aria-label*="Move up"]')).toBeNull();
      const sourceItems = Array.from(lists(fixture)[0].querySelectorAll('[role="option"]')) as HTMLElement[];
      expect(sourceItems[1].className).toContain('bg-surface-50');
    });
  });
});

describe('PickListComponent (PrimeNG parity)', () => {
  interface Veg {
    readonly name: string;
    readonly group?: string;
  }

  interface Fruit {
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

  function filterInputs(fixture: { nativeElement: HTMLElement }): HTMLInputElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('med-pick-list input'));
  }

  function selected(list: HTMLElement): string[] {
    return itemsIn(list)
      .filter((el) => el.getAttribute('aria-selected') === 'true')
      .map(labelOf);
  }

  function dragEvent(type: string): DragEvent {
    const event = new Event(type, { bubbles: true, cancelable: true }) as DragEvent;
    Object.defineProperty(event, 'dataTransfer', { value: { effectAllowed: '', setData: jest.fn() }, configurable: true });
    return event;
  }

  const avocado: Veg = { name: 'Avocado', group: 'Fruit' };
  const carrot: Veg = { name: 'Carrot', group: 'Root' };
  const cabbage: Veg = { name: 'Cabbage', group: 'Leaf' };

  describe('SEL-024: filtering and disabled items', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" [filterPredicate]="filterPredicate" [itemDisabled]="itemDisabled">
          <ng-template let-item>{{ item }}</ng-template>
        </med-pick-list>
      `,
    })
    class FilterDisabledHost {
      source: string[] = ['Apple', 'Banana', 'Blueberry', 'Cherry', 'Date'];
      target: string[] = [];
      filterPredicate = (item: string, query: string): boolean => item.toLowerCase().startsWith(query.toLowerCase());
      itemDisabled = (item: string): boolean => item === 'Cherry';
    }

    it('SEL-024.S1: Move all moves only the two items a filter shows out of five', () => {
      const fixture = TestBed.createComponent(FilterDisabledHost);
      fixture.detectChanges();
      typeInto(filterInputs(fixture)[0], 'b');
      fixture.detectChanges();
      expect(itemsIn(lists(fixture)[0]).map(labelOf)).toEqual(['Banana', 'Blueberry']);

      moveButton(fixture, 'Move all to target').click();
      fixture.detectChanges();

      expect(fixture.componentInstance.target).toEqual(['Banana', 'Blueberry']);
      expect(fixture.componentInstance.source).toEqual(['Apple', 'Cherry', 'Date']);
    });

    it('SEL-024.S2: clicking a disabled item leaves it unselected with aria-disabled', () => {
      const fixture = TestBed.createComponent(FilterDisabledHost);
      fixture.detectChanges();
      itemsIn(lists(fixture)[0])[3].click(); // Cherry
      fixture.detectChanges();

      const cherry = itemsIn(lists(fixture)[0])[3];
      expect(cherry.getAttribute('aria-selected')).toBe('false');
      expect(cherry.getAttribute('aria-disabled')).toBe('true');
    });
  });

  describe('SEL-028: field filter and filter events', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" filterBy="name,group" filterMatchMode="startsWith" (sourceFilter)="onSourceFilter($event)">
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-pick-list>
      `,
    })
    class StartsWithHost {
      source: Veg[] = [avocado, carrot, cabbage];
      target: Veg[] = [];
      onSourceFilter = jest.fn();
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" [filterBy]="['name']" filterLocale="tr" (targetFilter)="onTargetFilter($event)">
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-pick-list>
      `,
    })
    class LocaleHost {
      source: Veg[] = [];
      target: Veg[] = [{ name: 'İzmir' }];
      onTargetFilter = jest.fn();
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" [filterBy]="['name']">
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-pick-list>
      `,
    })
    class PlainFieldHost {
      source: Veg[] = [avocado, carrot];
      target: Veg[] = [];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" [filterBy]="['name']" [filterPredicate]="byGroup">
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-pick-list>
      `,
    })
    class PriorityHost {
      source: Veg[] = [avocado, carrot, cabbage];
      target: Veg[] = [];
      byGroup = (item: Veg, query: string): boolean => item.group === query;
    }

    it('SEL-028.S1: startsWith on any listed field narrows the source list and emits sourceFilter', () => {
      const fixture = TestBed.createComponent(StartsWithHost);
      fixture.detectChanges();
      typeInto(filterInputs(fixture)[0], 'CA');
      fixture.detectChanges();

      expect(itemsIn(lists(fixture)[0]).map(labelOf)).toEqual(['Carrot', 'Cabbage']);
      expect(fixture.componentInstance.onSourceFilter).toHaveBeenLastCalledWith({ query: 'CA', value: [carrot, cabbage] });
    });

    it('SEL-028.S2: filterLocale folds case with the given locale and emits targetFilter', () => {
      const fixture = TestBed.createComponent(LocaleHost);
      fixture.detectChanges();
      typeInto(filterInputs(fixture)[1], 'İZMİR');
      fixture.detectChanges();

      expect(itemsIn(lists(fixture)[1]).map(labelOf)).toEqual(['İzmir']);
      expect(fixture.componentInstance.onTargetFilter).toHaveBeenLastCalledWith({ query: 'İZMİR', value: [fixture.componentInstance.target[0]] });
    });

    it('SEL-028.S3: a query that matches nothing shows the empty-filter label, not the empty label', () => {
      const fixture = TestBed.createComponent(PlainFieldHost);
      fixture.detectChanges();
      typeInto(filterInputs(fixture)[0], 'zzz');
      fixture.detectChanges();

      const source = lists(fixture)[0];
      expect(source.textContent).toContain('No results found');
      expect(source.textContent).not.toContain('No items');
    });

    it('SEL-028.S4: filterPredicate takes priority over filterBy', () => {
      const fixture = TestBed.createComponent(PriorityHost);
      fixture.detectChanges();
      typeInto(filterInputs(fixture)[0], 'Root');
      fixture.detectChanges();

      expect(itemsIn(lists(fixture)[0]).map(labelOf)).toEqual(['Carrot']);
    });

    it('keeps an item that matches only on its second listed field', () => {
      const kale: Veg = { name: 'Kale', group: 'Cabbage family' };
      const fixture = TestBed.createComponent(StartsWithHost);
      fixture.componentInstance.source = [avocado, kale];
      fixture.detectChanges();
      typeInto(filterInputs(fixture)[0], 'cab');
      fixture.detectChanges();

      expect(itemsIn(lists(fixture)[0]).map(labelOf)).toEqual(['Kale']);
    });

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" filterBy="name,group" filterMatchMode="notContains">
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-pick-list>
      `,
    })
    class NotContainsHost {
      source: Veg[] = [avocado, carrot];
      target: Veg[] = [];
    }

    it('a negative match mode keeps an item only when every listed field satisfies it', () => {
      const fixture = TestBed.createComponent(NotContainsHost);
      fixture.detectChanges();
      typeInto(filterInputs(fixture)[0], 'root');
      fixture.detectChanges();

      // "Carrot" does not contain "root" in its name, but its group "Root" does, so it is filtered out.
      expect(itemsIn(lists(fixture)[0]).map(labelOf)).toEqual(['Avocado']);
    });
  });

  describe('SEL-029: disabled state, per-list disabling, data key and sizing', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" disabled [filterBy]="['name']">
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-pick-list>
      `,
    })
    class DisabledHost {
      source: Veg[] = [avocado, carrot];
      target: Veg[] = [cabbage];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" [itemDisabled]="itemDisabled" [sourceItemDisabled]="sourceItemDisabled">
          <ng-template let-item>{{ item }}</ng-template>
        </med-pick-list>
      `,
    })
    class PerListHost {
      source = ['Apple', 'Banana'];
      target = ['Cherry', 'Date'];
      itemDisabled = (item: string): boolean => item === 'Banana' || item === 'Date';
      sourceItemDisabled = (item: string): boolean => item === 'Apple';
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" dataKey="id">
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-pick-list>
      `,
    })
    class DataKeyHost {
      source: Fruit[] = [
        { id: 1, name: 'Apple' },
        { id: 2, name: 'Banana' },
      ];
      target: Fruit[] = [];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" scrollHeight="10rem" sourceListClass="w-60">
          <ng-template let-item>{{ item }}</ng-template>
        </med-pick-list>
      `,
    })
    class SizingHost {
      source = ['Apple'];
      target = ['Banana'];
    }

    it('SEL-029.S1: a disabled pick-list disables every control and ignores item interaction', () => {
      const fixture = TestBed.createComponent(DisabledHost);
      fixture.detectChanges();
      const host = fixture.nativeElement as HTMLElement;

      const buttons = Array.from(host.querySelectorAll('button')) as HTMLButtonElement[];
      expect(buttons.length).toBeGreaterThan(0);
      expect(buttons.every((b) => b.disabled)).toBe(true);
      const inputs = filterInputs(fixture);
      expect(inputs).toHaveLength(2);
      expect(inputs.every((i) => i.disabled)).toBe(true);
      expect(lists(fixture).map((l) => l.getAttribute('aria-disabled'))).toEqual(['true', 'true']);
      expect(lists(fixture).flatMap(itemsIn).some((el) => el.draggable)).toBe(false);

      const first = () => itemsIn(lists(fixture)[0])[0];
      first().click();
      fixture.detectChanges();
      expect(first().getAttribute('aria-selected')).toBe('false');
      first().dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
      fixture.detectChanges();
      key(first(), 'Enter');
      fixture.detectChanges();
      expect(first().getAttribute('aria-selected')).toBe('false');
      expect(fixture.componentInstance.source).toEqual([avocado, carrot]);
      expect(fixture.componentInstance.target).toEqual([cabbage]);
    });

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" [disabled]="disabled">
          <ng-template let-item>{{ item }}</ng-template>
        </med-pick-list>
      `,
    })
    class ToggleDisabledHost {
      source = ['Apple', 'Banana', 'Cherry'];
      target = ['Date', 'Elderberry', 'Fig'];
      disabled = false;
    }

    it('disabled turns off buttons that a selection had enabled', () => {
      const fixture = TestBed.createComponent(ToggleDisabledHost);
      fixture.detectChanges();
      itemsIn(lists(fixture)[0])[1].click(); // Banana: every source button enabled
      itemsIn(lists(fixture)[1])[1].click(); // Elderberry: every target button enabled
      fixture.detectChanges();
      const buttons = () => Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('button')) as HTMLButtonElement[];
      expect(buttons()).toHaveLength(12);
      expect(buttons().every((b) => !b.disabled)).toBe(true);

      fixture.componentInstance.disabled = true;
      fixture.changeDetectorRef.markForCheck();
      fixture.detectChanges();

      expect(buttons().every((b) => b.disabled)).toBe(true);
    });

    it('SEL-029.S2: sourceItemDisabled overrides itemDisabled in the source list, which still applies to the target', () => {
      const fixture = TestBed.createComponent(PerListHost);
      fixture.detectChanges();
      const [source, target] = lists(fixture);

      expect(itemsIn(source).map((el) => el.getAttribute('aria-disabled'))).toEqual(['true', null]);
      expect(itemsIn(target).map((el) => el.getAttribute('aria-disabled'))).toEqual([null, 'true']);
    });

    it('SEL-029.S3: with dataKey, a selected item stays selected after the consumer replaces the objects', () => {
      const fixture = TestBed.createComponent(DataKeyHost);
      fixture.detectChanges();
      itemsIn(lists(fixture)[0])[0].click(); // Apple
      fixture.detectChanges();

      const freshApple: Fruit = { id: 1, name: 'Apple' };
      const freshBanana: Fruit = { id: 2, name: 'Banana' };
      fixture.componentInstance.source = [freshApple, freshBanana];
      fixture.changeDetectorRef.markForCheck();
      fixture.detectChanges();
      expect(itemsIn(lists(fixture)[0])[0].getAttribute('aria-selected')).toBe('true');

      moveButton(fixture, 'Move selected to target').click();
      fixture.detectChanges();

      expect(fixture.componentInstance.target).toHaveLength(1);
      expect(fixture.componentInstance.target[0]).toBe(freshApple);
      expect(fixture.componentInstance.source).toEqual([freshBanana]);
      expect(fixture.componentInstance.source[0]).toBe(freshBanana);
    });

    it('SEL-029.S4: scrollHeight sets both list heights and sourceListClass styles only the source container', () => {
      const fixture = TestBed.createComponent(SizingHost);
      fixture.detectChanges();
      const [source, target] = lists(fixture);

      expect(source.style.maxHeight).toBe('10rem');
      expect(target.style.maxHeight).toBe('10rem');
      expect((source.parentElement as HTMLElement).classList).toContain('w-60');
      expect((target.parentElement as HTMLElement).classList).not.toContain('w-60');
    });
  });

  describe('SEL-030: accessible names and range keys', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list
          [(source)]="source"
          [(target)]="target"
          sourceAriaLabel="Available fruits"
          targetAriaLabel="Chosen fruits"
          sourceFilterAriaLabel="Search available fruits"
          [filterBy]="['name']"
        >
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-pick-list>
      `,
    })
    class NamesHost {
      source: Fruit[] = [{ id: 1, name: 'Apple' }];
      target: Fruit[] = [];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target">
          <ng-template let-item>{{ item }}</ng-template>
        </med-pick-list>
      `,
    })
    class KeysHost {
      source = ['A', 'B', 'C', 'D'];
      target = ['E', 'F', 'G', 'H'];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" [itemDisabled]="itemDisabled">
          <ng-template let-item>{{ item }}</ng-template>
        </med-pick-list>
      `,
    })
    class DisabledKeysHost {
      source = ['A', 'B', 'C', 'D'];
      target: string[] = [];
      itemDisabled = (item: string): boolean => item === 'B';
    }

    it('SEL-030.S1: names the listboxes and filter boxes, falling back to the placeholder', () => {
      const fixture = TestBed.createComponent(NamesHost);
      fixture.detectChanges();

      expect(lists(fixture).map((l) => l.getAttribute('aria-label'))).toEqual(['Available fruits', 'Chosen fruits']);
      expect(filterInputs(fixture).map((i) => i.getAttribute('aria-label'))).toEqual(['Search available fruits', 'Search']);
    });

    it('SEL-030.S2: Shift+ArrowDown moves focus and toggles the newly focused option', () => {
      const fixture = TestBed.createComponent(KeysHost);
      fixture.detectChanges();
      itemsIn(lists(fixture)[0])[0].focus();

      key(document.activeElement as Element, 'ArrowDown', { shiftKey: true });
      fixture.detectChanges();
      key(document.activeElement as Element, 'ArrowDown', { shiftKey: true });
      fixture.detectChanges();

      expect(document.activeElement).toBe(itemsIn(lists(fixture)[0])[2]);
      expect(selected(lists(fixture)[0])).toEqual(['B', 'C']);
    });

    it('SEL-030.S3: Shift+Space selects the range from the last toggled option to the focused one', () => {
      const fixture = TestBed.createComponent(KeysHost);
      fixture.detectChanges();
      const first = itemsIn(lists(fixture)[0])[0];
      first.click();
      fixture.detectChanges();
      first.focus();

      key(document.activeElement as Element, 'ArrowDown');
      fixture.detectChanges();
      key(document.activeElement as Element, 'ArrowDown');
      fixture.detectChanges();
      key(document.activeElement as Element, ' ', { shiftKey: true });
      fixture.detectChanges();

      expect(selected(lists(fixture)[0])).toEqual(['A', 'B', 'C']);
    });

    it('SEL-030.S4: Ctrl+Shift+End selects from the focused option to the last and focuses it', () => {
      const fixture = TestBed.createComponent(KeysHost);
      fixture.detectChanges();
      itemsIn(lists(fixture)[0])[1].focus();

      key(document.activeElement as Element, 'End', { ctrlKey: true, shiftKey: true });
      fixture.detectChanges();

      expect(selected(lists(fixture)[0])).toEqual(['B', 'C', 'D']);
      expect(document.activeElement).toBe(itemsIn(lists(fixture)[0])[3]);
    });

    it('SEL-030.S5: Ctrl+Shift+Home in the target selects from the first option to the focused one and focuses the first', () => {
      const fixture = TestBed.createComponent(KeysHost);
      fixture.detectChanges();
      itemsIn(lists(fixture)[1])[2].focus();

      key(document.activeElement as Element, 'Home', { ctrlKey: true, shiftKey: true });
      fixture.detectChanges();

      expect(selected(lists(fixture)[1])).toEqual(['E', 'F', 'G']);
      expect(document.activeElement).toBe(itemsIn(lists(fixture)[1])[0]);
    });

    it('SEL-030.S6: Ctrl+A selects every enabled option, and again clears the selection', () => {
      const fixture = TestBed.createComponent(DisabledKeysHost);
      fixture.detectChanges();
      itemsIn(lists(fixture)[0])[0].focus();

      key(document.activeElement as Element, 'a', { ctrlKey: true });
      fixture.detectChanges();
      expect(selected(lists(fixture)[0])).toEqual(['A', 'C', 'D']);

      key(document.activeElement as Element, 'a', { ctrlKey: true });
      fixture.detectChanges();
      expect(selected(lists(fixture)[0])).toEqual([]);
    });
  });

  describe('SEL-031: reorder, selection and focus events', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <button type="button" class="outside">Outside</button>
        <med-pick-list
          [(source)]="source"
          [(target)]="target"
          (sourceReorder)="onSourceReorder($event)"
          (targetReorder)="onTargetReorder($event)"
          (sourceSelect)="onSourceSelect($event)"
          (listFocus)="onListFocus($event)"
          (listBlur)="onListBlur($event)"
          (moveToTarget)="onTransfer($event)"
          (moveAllToTarget)="onTransfer($event)"
          (moveToSource)="onTransfer($event)"
          (moveAllToSource)="onTransfer($event)"
        >
          <ng-template let-item>{{ item }}</ng-template>
        </med-pick-list>
      `,
    })
    class EventsHost {
      source: string[] = ['A', 'B', 'C'];
      target: string[] = [];
      onSourceReorder = jest.fn();
      onTargetReorder = jest.fn();
      onSourceSelect = jest.fn();
      onListFocus = jest.fn();
      onListBlur = jest.fn();
      onTransfer = jest.fn();
    }

    function createEvents(configure?: (h: EventsHost) => void) {
      const fixture = TestBed.createComponent(EventsHost);
      configure?.(fixture.componentInstance);
      fixture.detectChanges();
      return fixture;
    }

    it('SEL-031.S1: the target Move up button reorders and emits targetReorder with the moved items', () => {
      const fixture = createEvents((h) => {
        h.source = [];
        h.target = ['A', 'B', 'C'];
      });
      itemsIn(lists(fixture)[1])[2].click(); // C
      fixture.detectChanges();
      moveButton(fixture, 'Move up — Selected').click();
      fixture.detectChanges();

      expect(fixture.componentInstance.target).toEqual(['A', 'C', 'B']);
      expect(fixture.componentInstance.onTargetReorder).toHaveBeenCalledTimes(1);
      expect(fixture.componentInstance.onTargetReorder).toHaveBeenCalledWith(['C']);
    });

    it('SEL-031.S2: a drag within the source emits sourceReorder and no transfer event', () => {
      const fixture = createEvents();
      const source = () => itemsIn(lists(fixture)[0]);
      source()[0].dispatchEvent(dragEvent('dragstart')); // A
      source()[2].dispatchEvent(dragEvent('dragover')); // onto C
      source()[2].dispatchEvent(dragEvent('drop'));
      fixture.detectChanges();

      expect(fixture.componentInstance.onSourceReorder).toHaveBeenCalledTimes(1);
      expect(fixture.componentInstance.onSourceReorder).toHaveBeenCalledWith(['A']);
      expect(fixture.componentInstance.onTransfer).not.toHaveBeenCalled();
    });

    it('SEL-031.S3: sourceSelect emits the whole selection on each change, including when a transfer clears it', () => {
      const fixture = createEvents((h) => (h.source = ['Apple', 'Banana']));
      itemsIn(lists(fixture)[0])[0].click();
      fixture.detectChanges();
      itemsIn(lists(fixture)[0])[1].click();
      fixture.detectChanges();
      moveButton(fixture, 'Move selected to target').click();
      fixture.detectChanges();

      expect(fixture.componentInstance.onSourceSelect.mock.calls).toEqual([[['Apple']], [['Apple', 'Banana']], [[]]]);
    });

    it('SEL-031.S4: listFocus and listBlur emit once when focus enters and leaves a list, not between its options', () => {
      const fixture = createEvents();
      const outside = (fixture.nativeElement as HTMLElement).querySelector('button.outside') as HTMLButtonElement;
      const [first, second] = itemsIn(lists(fixture)[0]);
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

describe('PickListComponent (checkbox, meta key and templates)', () => {
  interface Named {
    readonly name: string;
  }

  function selectAll(fixture: { nativeElement: HTMLElement }, header: string): HTMLElement {
    return fixture.nativeElement.querySelector(`[role="checkbox"][aria-label="Select all — ${header}"]`) as HTMLElement;
  }

  function selectedLabels(list: HTMLElement): string[] {
    return itemsIn(list)
      .filter((el) => el.getAttribute('aria-selected') === 'true')
      .map(labelOf);
  }

  function indicator(option: HTMLElement): HTMLElement {
    return option.querySelector('[data-pick-list-indicator]') as HTMLElement;
  }

  function clickWith(el: HTMLElement, init: MouseEventInit = {}): void {
    el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ...init }));
  }

  function headerOf(list: HTMLElement): HTMLElement {
    return (list.parentElement as HTMLElement).firstElementChild as HTMLElement;
  }

  function builtInFilters(fixture: { nativeElement: HTMLElement }): HTMLInputElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('med-pick-list input'));
  }

  describe('SEL-033: checkbox selection', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" showCheckbox [itemDisabled]="itemDisabled">
          <ng-template let-item>{{ item }}</ng-template>
        </med-pick-list>
      `,
    })
    class CheckboxHost {
      source = ['Apple', 'Banana', 'Cherry'];
      target: string[] = [];
      itemDisabled = (item: string): boolean => item === 'Banana';
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" showCheckbox>
          <ng-template let-item>{{ item }}</ng-template>
        </med-pick-list>
      `,
    })
    class PlainCheckboxHost {
      source = ['Apple'];
      target = ['Date', 'Fig'];
    }

    it('SEL-033.S1: the select-all checkbox selects the enabled options, then clears them', () => {
      const fixture = TestBed.createComponent(CheckboxHost);
      fixture.detectChanges();
      const control = selectAll(fixture, 'Available');
      expect(control).not.toBeNull();

      control.click();
      fixture.detectChanges();
      const source = lists(fixture)[0];
      expect(selectedLabels(source)).toEqual(['Apple', 'Cherry']);
      const options = itemsIn(source);
      expect(options.map((o) => indicator(o).getAttribute('aria-hidden'))).toEqual(['true', 'true', 'true']);
      expect(options.map((o) => indicator(o).getAttribute('data-checked'))).toEqual(['true', 'false', 'true']);
      expect(selectAll(fixture, 'Available').getAttribute('aria-checked')).toBe('true');

      selectAll(fixture, 'Available').click();
      fixture.detectChanges();
      expect(selectedLabels(lists(fixture)[0])).toEqual([]);
      expect(selectAll(fixture, 'Available').getAttribute('aria-checked')).toBe('false');
    });

    it('SEL-033.S2: a partial selection reads mixed, and Space selects the rest', () => {
      const fixture = TestBed.createComponent(PlainCheckboxHost);
      fixture.detectChanges();
      itemsIn(lists(fixture)[1])[0].click(); // Date
      fixture.detectChanges();
      const control = selectAll(fixture, 'Selected');
      expect(control.getAttribute('aria-checked')).toBe('mixed');

      control.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true }));
      fixture.detectChanges();
      expect(selectedLabels(lists(fixture)[1])).toEqual(['Date', 'Fig']);
    });

    it('SEL-033.S3: the select-all checkbox of an empty list is unavailable', () => {
      const fixture = TestBed.createComponent(CheckboxHost);
      fixture.detectChanges();
      const control = selectAll(fixture, 'Selected');
      control.click();
      fixture.detectChanges();

      expect(selectAll(fixture, 'Selected').getAttribute('aria-disabled')).toBe('true');
      expect(selectAll(fixture, 'Selected').getAttribute('aria-checked')).toBe('false');
    });
  });

  describe('SEL-034: meta key selection', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" metaKeySelection>
          <ng-template let-item>{{ item }}</ng-template>
        </med-pick-list>
      `,
    })
    class MetaHost {
      source = ['A', 'B', 'C', 'D'];
      target: string[] = [];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target">
          <ng-template let-item>{{ item }}</ng-template>
        </med-pick-list>
      `,
    })
    class DefaultHost {
      source = ['A', 'B'];
      target: string[] = [];
    }

    it('SEL-034.S1: a plain click replaces the selection and a Ctrl click toggles', () => {
      const fixture = TestBed.createComponent(MetaHost);
      fixture.componentInstance.source = ['A', 'B', 'C'];
      fixture.detectChanges();
      const option = (i: number) => itemsIn(lists(fixture)[0])[i];

      clickWith(option(0));
      fixture.detectChanges();
      clickWith(option(1));
      fixture.detectChanges();
      expect(selectedLabels(lists(fixture)[0])).toEqual(['B']);

      clickWith(option(2), { ctrlKey: true });
      fixture.detectChanges();
      expect(selectedLabels(lists(fixture)[0])).toEqual(['B', 'C']);

      clickWith(option(1), { ctrlKey: true });
      fixture.detectChanges();
      expect(selectedLabels(lists(fixture)[0])).toEqual(['C']);
    });

    it('SEL-034.S2: a Shift click adds the range from the last toggled option', () => {
      const fixture = TestBed.createComponent(MetaHost);
      fixture.detectChanges();
      clickWith(itemsIn(lists(fixture)[0])[0]);
      fixture.detectChanges();
      clickWith(itemsIn(lists(fixture)[0])[2], { shiftKey: true });
      fixture.detectChanges();

      expect(selectedLabels(lists(fixture)[0])).toEqual(['A', 'B', 'C']);
    });

    it('SEL-034.S3: without metaKeySelection a click toggles, keeping earlier picks', () => {
      const fixture = TestBed.createComponent(DefaultHost);
      fixture.detectChanges();
      clickWith(itemsIn(lists(fixture)[0])[0]);
      fixture.detectChanges();
      clickWith(itemsIn(lists(fixture)[0])[1]);
      fixture.detectChanges();

      expect(selectedLabels(lists(fixture)[0])).toEqual(['A', 'B']);
    });
  });

  describe('SEL-035: item and header templates', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target">
          <ng-template #sourceItem let-item let-index="index" let-selected="selected">{{ index }} {{ item }} {{ selected ? 'selected' : '' }}</ng-template>
          <ng-template #targetItem let-item><span class="target-row">{{ item }}</span></ng-template>
        </med-pick-list>
      `,
    })
    class PerListItemHost {
      source = ['Apple'];
      target = ['Date'];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target">
          <ng-template #sourceHeader><span class="source-header">Fruits</span></ng-template>
          <ng-template #item let-item><span class="shared-row">{{ item }}</span></ng-template>
        </med-pick-list>
      `,
    })
    class SharedItemHost {
      source = ['Apple'];
      target = ['Date'];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `<med-pick-list [(source)]="source" [(target)]="target" />`,
    })
    class NoTemplateHost {
      source = ['Apple'];
      target: string[] = [];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target">
          <ng-template #targetHeader><span class="target-header">Chosen</span></ng-template>
          <ng-template let-item><span class="unnamed-row">{{ item }}</span></ng-template>
        </med-pick-list>
      `,
    })
    class UnnamedAfterNamedHost {
      source = ['Apple'];
      target = ['Date'];
    }

    it('SEL-035.S1: #sourceItem receives index and selected, #targetItem renders the target', () => {
      const fixture = TestBed.createComponent(PerListItemHost);
      fixture.detectChanges();
      itemsIn(lists(fixture)[0])[0].click();
      fixture.detectChanges();

      expect(labelOf(itemsIn(lists(fixture)[0])[0]).replace(/\s+/g, ' ')).toBe('0 Apple selected');
      expect(itemsIn(lists(fixture)[1])[0].querySelector('.target-row')?.textContent).toBe('Date');
    });

    it('SEL-035.S2: #item renders both lists and #sourceHeader replaces only the source header', () => {
      const fixture = TestBed.createComponent(SharedItemHost);
      fixture.detectChanges();
      const [source, target] = lists(fixture);

      expect(itemsIn(source)[0].querySelector('.shared-row')?.textContent).toBe('Apple');
      expect(itemsIn(target)[0].querySelector('.shared-row')?.textContent).toBe('Date');
      expect(headerOf(source).querySelector('.source-header')?.textContent).toBe('Fruits');
      expect(headerOf(target).textContent?.trim()).toBe('Selected');
    });

    it('SEL-035.S3: without a template the option shows the item as text', () => {
      const fixture = TestBed.createComponent(NoTemplateHost);
      fixture.detectChanges();

      expect(labelOf(itemsIn(lists(fixture)[0])[0])).toBe('Apple');
    });

    it('SEL-035.S4: an unnamed template after a #targetHeader template still renders the options', () => {
      const fixture = TestBed.createComponent(UnnamedAfterNamedHost);
      fixture.detectChanges();
      const [source, target] = lists(fixture);

      expect(itemsIn(source)[0].querySelector('.unnamed-row')?.textContent).toBe('Apple');
      expect(itemsIn(target)[0].querySelector('.unnamed-row')?.textContent).toBe('Date');
      expect(headerOf(target).querySelector('.target-header')?.textContent).toBe('Chosen');
    });
  });

  describe('SEL-036: filter, empty and icon templates', () => {
    const banana: Named = { name: 'Banana' };
    const cherry: Named = { name: 'Cherry' };

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" [filterBy]="['name']" (sourceFilter)="onSourceFilter($event)">
          <ng-template #sourceFilter let-query let-options="options">
            <button type="button" class="do-filter" (click)="options.filter('ban')">Filter</button>
            <button type="button" class="do-reset" (click)="options.reset()">Reset</button>
          </ng-template>
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-pick-list>
      `,
    })
    class FilterTemplateHost {
      source: Named[] = [banana, cherry];
      target: Named[] = [];
      onSourceFilter = jest.fn();
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" [filterBy]="['name']">
          <ng-template #emptySource><span class="empty-source">Nothing to pick</span></ng-template>
          <ng-template #emptyFilterTarget><span class="empty-filter-target">No match here</span></ng-template>
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-pick-list>
      `,
    })
    class EmptyTemplateHost {
      source: Named[] = [];
      target: Named[] = [{ name: 'Date' }];
    }

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target">
          <ng-template #moveToTargetIcon><span class="custom-icon">→</span></ng-template>
          <ng-template let-item>{{ item }}</ng-template>
        </med-pick-list>
      `,
    })
    class IconTemplateHost {
      source = ['Apple'];
      target: string[] = [];
    }

    it('SEL-036.S1: a #sourceFilter template filters and resets through its options', () => {
      const fixture = TestBed.createComponent(FilterTemplateHost);
      fixture.detectChanges();
      const host = fixture.nativeElement as HTMLElement;

      (host.querySelector('.do-filter') as HTMLButtonElement).click();
      fixture.detectChanges();
      expect(itemsIn(lists(fixture)[0]).map(labelOf)).toEqual(['Banana']);
      expect(fixture.componentInstance.onSourceFilter).toHaveBeenLastCalledWith({ query: 'ban', value: [banana] });

      (host.querySelector('.do-reset') as HTMLButtonElement).click();
      fixture.detectChanges();
      expect(itemsIn(lists(fixture)[0]).map(labelOf)).toEqual(['Banana', 'Cherry']);

      const inputs = builtInFilters(fixture);
      expect(inputs).toHaveLength(1);
      expect((lists(fixture)[1].parentElement as HTMLElement).contains(inputs[0])).toBe(true);
    });

    it('SEL-036.S2: empty and empty-filter templates replace the built-in labels', () => {
      const fixture = TestBed.createComponent(EmptyTemplateHost);
      fixture.detectChanges();
      const input = builtInFilters(fixture)[1];
      input.value = 'zzz';
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      const [source, target] = lists(fixture);

      expect(source.querySelector('.empty-source')?.textContent).toBe('Nothing to pick');
      expect(source.textContent).not.toContain('No items');
      expect(target.querySelector('.empty-filter-target')?.textContent).toBe('No match here');
      expect(target.textContent).not.toContain('No results found');
    });

    it('SEL-036.S3: #moveToTargetIcon replaces only that button icon and keeps its name', () => {
      const fixture = TestBed.createComponent(IconTemplateHost);
      fixture.detectChanges();
      const moveSelected = moveButton(fixture, 'Move selected to target');
      const moveAll = moveButton(fixture, 'Move all to target');

      expect(moveSelected).not.toBeNull();
      expect(moveSelected.querySelector('.custom-icon')).not.toBeNull();
      expect(moveSelected.querySelector('med-icon')).toBeNull();
      expect(moveAll.querySelector('med-icon')).not.toBeNull();
      expect(moveAll.querySelector('.custom-icon')).toBeNull();
    });
  });

  describe('review follow-ups', () => {
    const apple: Named = { name: 'Apple' };
    const date: Named = { name: 'Date' };
    const fig: Named = { name: 'Fig' };

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list
          [(source)]="source"
          [(target)]="target"
          showCheckbox
          [disabled]="disabled"
          [itemDisabled]="itemDisabled"
          [filterBy]="filterBy"
        >
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-pick-list>
      `,
    })
    class UnavailableHost {
      source: Named[] = [{ name: 'Apple' }, { name: 'Banana' }];
      target: Named[] = [];
      disabled = false;
      itemDisabled: (item: Named) => boolean = () => false;
      filterBy: string[] | null = null;
    }

    function expectUnavailable(fixture: { nativeElement: HTMLElement; detectChanges(): void }): void {
      const control = selectAll(fixture, 'Available');
      expect(control.getAttribute('aria-disabled')).toBe('true');
      expect(control.tabIndex).toBe(-1);
      control.click();
      control.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true }));
      fixture.detectChanges();
      expect(selectedLabels(lists(fixture)[0])).toEqual([]);
      expect(selectAll(fixture, 'Available').getAttribute('aria-checked')).toBe('false');
    }

    it('select-all is unavailable while the pick-list is disabled', () => {
      const fixture = TestBed.createComponent(UnavailableHost);
      fixture.componentInstance.disabled = true;
      fixture.detectChanges();
      expectUnavailable(fixture);
    });

    it('select-all is unavailable when every option is disabled', () => {
      const fixture = TestBed.createComponent(UnavailableHost);
      fixture.componentInstance.itemDisabled = () => true;
      fixture.detectChanges();
      expectUnavailable(fixture);
    });

    it('select-all is unavailable when the filter hides every option', () => {
      const fixture = TestBed.createComponent(UnavailableHost);
      fixture.detectChanges();
      expect(selectAll(fixture, 'Available').getAttribute('aria-disabled')).toBeNull();
      fixture.componentInstance.filterBy = ['name'];
      fixture.changeDetectorRef.markForCheck();
      fixture.detectChanges();
      const input = builtInFilters(fixture)[0];
      input.value = 'zzz';
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      expect(itemsIn(lists(fixture)[0])).toHaveLength(0);
      expectUnavailable(fixture);
    });

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" [itemDisabled]="itemDisabled">
          <ng-template #item let-item let-disabled="disabled">{{ item }}:{{ disabled ? 'off' : 'on' }}</ng-template>
        </med-pick-list>
      `,
    })
    class DisabledContextHost {
      source = ['Apple', 'Banana'];
      target = ['Date'];
      itemDisabled = (item: string): boolean => item === 'Banana';
    }

    it('the item template context reports each option disabled state', () => {
      const fixture = TestBed.createComponent(DisabledContextHost);
      fixture.detectChanges();
      const [source, target] = lists(fixture);
      expect(itemsIn(source).map(labelOf)).toEqual(['Apple:on', 'Banana:off']);
      expect(itemsIn(target).map(labelOf)).toEqual(['Date:on']);
    });

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target" [filterBy]="filterBy" (targetFilter)="onTargetFilter($event)">
          <ng-template #targetFilter let-query let-options="options">
            <span class="target-query">{{ query }}</span>
            <button type="button" class="do-filter" (click)="options.filter('fi')">Filter</button>
            <button type="button" class="do-reset" (click)="options.reset()">Reset</button>
          </ng-template>
          <ng-template #emptyTarget><span class="empty-target">Nothing chosen</span></ng-template>
          <ng-template #emptyFilterSource><span class="empty-filter-source">No source match</span></ng-template>
          <ng-template let-item>{{ item.name }}</ng-template>
        </med-pick-list>
      `,
    })
    class TargetTemplatesHost {
      source: Named[] = [apple];
      target: Named[] = [date, fig];
      filterBy = ['name'];
      onTargetFilter = jest.fn();
    }

    it('a #targetFilter template filters and resets the target list only', () => {
      const fixture = TestBed.createComponent(TargetTemplatesHost);
      fixture.detectChanges();
      const host = fixture.nativeElement as HTMLElement;
      const inputs = builtInFilters(fixture);
      expect(inputs).toHaveLength(1);
      expect((lists(fixture)[0].parentElement as HTMLElement).contains(inputs[0])).toBe(true);

      (host.querySelector('.do-filter') as HTMLButtonElement).click();
      fixture.detectChanges();
      expect(itemsIn(lists(fixture)[1]).map(labelOf)).toEqual(['Fig']);
      expect(itemsIn(lists(fixture)[0]).map(labelOf)).toEqual(['Apple']);
      expect(host.querySelector('.target-query')?.textContent).toBe('fi');
      expect(fixture.componentInstance.onTargetFilter).toHaveBeenLastCalledWith({ query: 'fi', value: [fig] });

      (host.querySelector('.do-reset') as HTMLButtonElement).click();
      fixture.detectChanges();
      expect(itemsIn(lists(fixture)[1]).map(labelOf)).toEqual(['Date', 'Fig']);
      expect(host.querySelector('.target-query')?.textContent).toBe('');
    });

    it('#emptyTarget and #emptyFilterSource replace the built-in labels', () => {
      const fixture = TestBed.createComponent(TargetTemplatesHost);
      fixture.componentInstance.target = [];
      fixture.detectChanges();
      const [source, target] = lists(fixture);
      expect(target.querySelector('.empty-target')?.textContent).toBe('Nothing chosen');
      expect(target.textContent).not.toContain('No items');

      const input = builtInFilters(fixture)[0];
      input.value = 'zzz';
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      expect(source.querySelector('.empty-filter-source')?.textContent).toBe('No source match');
      expect(source.textContent).not.toContain('No results found');
    });

    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PickListComponent],
      template: `
        <med-pick-list [(source)]="source" [(target)]="target">
          <ng-template #moveUpIcon><span class="icon-up"></span></ng-template>
          <ng-template #moveTopIcon><span class="icon-top"></span></ng-template>
          <ng-template #moveDownIcon><span class="icon-down"></span></ng-template>
          <ng-template #moveBottomIcon><span class="icon-bottom"></span></ng-template>
          <ng-template #moveToTargetIcon><span class="icon-to-target"></span></ng-template>
          <ng-template #moveAllToTargetIcon><span class="icon-all-to-target"></span></ng-template>
          <ng-template #moveToSourceIcon><span class="icon-to-source"></span></ng-template>
          <ng-template #moveAllToSourceIcon><span class="icon-all-to-source"></span></ng-template>
          <ng-template let-item>{{ item }}</ng-template>
        </med-pick-list>
      `,
    })
    class AllIconsHost {
      source = ['Apple'];
      target = ['Date'];
    }

    it('each icon template replaces the icon of its own buttons and keeps their names', () => {
      const fixture = TestBed.createComponent(AllIconsHost);
      fixture.detectChanges();
      const expected: ReadonlyArray<readonly [string, string]> = [
        ['Move up — Available', 'icon-up'],
        ['Move to top — Available', 'icon-top'],
        ['Move down — Available', 'icon-down'],
        ['Move to bottom — Available', 'icon-bottom'],
        ['Move up — Selected', 'icon-up'],
        ['Move to top — Selected', 'icon-top'],
        ['Move down — Selected', 'icon-down'],
        ['Move to bottom — Selected', 'icon-bottom'],
        ['Move selected to target', 'icon-to-target'],
        ['Move all to target', 'icon-all-to-target'],
        ['Move selected to source', 'icon-to-source'],
        ['Move all to source', 'icon-all-to-source'],
      ];
      const buttons = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('med-pick-list button'));
      expect(buttons).toHaveLength(expected.length);
      for (const [label, iconClass] of expected) {
        const button = moveButton(fixture, label);
        expect(button).not.toBeNull();
        expect(button.querySelector('med-icon')).toBeNull();
        const spans = Array.from(button.querySelectorAll('span[class^="icon-"]')).map((el) => el.className);
        expect(spans).toEqual([iconClass]);
      }
    });
  });
});

describe('PickListComponent (item template lookup)', () => {
  @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
    imports: [PickListComponent],
    template: `
      <med-pick-list [(source)]="source" [(target)]="target">
        <div>
          <ng-template let-item><span class="wrapped-row">{{ item }}</span></ng-template>
        </div>
      </med-pick-list>
    `,
  })
  class WrappedUnnamedHost {
    source = ['Apple', 'Banana'];
    target = ['Date'];
  }

  @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
    imports: [PickListComponent, NgIf],
    template: `
      <med-pick-list [(source)]="source" [(target)]="target">
        <ng-template #sourceHeader><span *ngIf="true" class="conditional-source-header">Fruits</span></ng-template>
        <ng-template #targetHeader><span *ngIf="true" class="conditional-target-header">Chosen</span></ng-template>
        <div>
          <ng-template let-item><span class="unnamed-row">{{ item }}</span></ng-template>
        </div>
      </med-pick-list>
    `,
  })
  class ConditionalHeadersHost {
    source = ['Apple', 'Banana'];
    target = ['Date'];
  }

  @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
    imports: [PickListComponent],
    template: `
      <med-pick-list [(source)]="source" [(target)]="target">
        <ng-template let-item><span class="unnamed-row">{{ item }}</span></ng-template>
        <ng-template #item let-item><span class="named-row">{{ item }}</span></ng-template>
      </med-pick-list>
    `,
  })
  class NamedAndUnnamedHost {
    source = ['Apple'];
    target = ['Date'];
  }

  function rows(listEl: HTMLElement, selector: string): (string | undefined)[] {
    return itemsIn(listEl).map((o) => o.querySelector(selector)?.textContent ?? undefined);
  }

  it('an unnamed template nested in a wrapper element renders the options of both lists', () => {
    const fixture = TestBed.createComponent(WrappedUnnamedHost);
    fixture.detectChanges();
    const [source, target] = lists(fixture);

    expect(rows(source, '.wrapped-row')).toEqual(['Apple', 'Banana']);
    expect(rows(target, '.wrapped-row')).toEqual(['Date']);
  });

  it('templates rendered inside the header templates are not taken for the unnamed item template', () => {
    const fixture = TestBed.createComponent(ConditionalHeadersHost);
    fixture.detectChanges();
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const [source, target] = lists(fixture);

    expect(host.querySelector('med-pick-list .conditional-source-header')?.textContent).toBe('Fruits');
    expect(host.querySelector('med-pick-list .conditional-target-header')?.textContent).toBe('Chosen');
    expect(rows(source, '.unnamed-row')).toEqual(['Apple', 'Banana']);
    expect(rows(target, '.unnamed-row')).toEqual(['Date']);
    expect(source.querySelector('.conditional-source-header, .conditional-target-header')).toBeNull();
    expect(target.querySelector('.conditional-source-header, .conditional-target-header')).toBeNull();
  });

  it('#item takes precedence over an unnamed template projected before it', () => {
    const fixture = TestBed.createComponent(NamedAndUnnamedHost);
    fixture.detectChanges();
    const [source, target] = lists(fixture);

    expect(rows(source, '.named-row')).toEqual(['Apple']);
    expect(rows(target, '.named-row')).toEqual(['Date']);
    expect(source.querySelector('.unnamed-row')).toBeNull();
    expect(target.querySelector('.unnamed-row')).toBeNull();
  });
});
