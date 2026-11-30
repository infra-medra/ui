import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { OrganizationChartComponent } from './organization-chart.component';
import { OrgChartCollapsedKeys, OrgChartNode, OrgChartSelectionMode } from './organization-chart.types';

const TREE: OrgChartNode = {
  label: 'CEO',
  children: [
    { label: 'CTO', children: [{ label: 'Engineer A' }, { label: 'Engineer B' }] },
    { label: 'CFO', selectable: false },
  ],
};

@Component({
  standalone: true,
  imports: [OrganizationChartComponent],
  template: `<med-organization-chart [value]="value" [selectionMode]="selectionMode" [(selection)]="selection" (nodeExpand)="onNodeExpand($event)" (nodeCollapse)="onNodeCollapse($event)" />`,
})
class HostComponent {
  value: OrgChartNode | null = TREE;
  selectionMode: OrgChartSelectionMode = null;
  selection: OrgChartNode | readonly OrgChartNode[] | null = null;
  onNodeExpand = jest.fn();
  onNodeCollapse = jest.fn();
}

function nodeBoxes(fixture: { nativeElement: HTMLElement }): HTMLElement[] {
  return Array.from(fixture.nativeElement.querySelectorAll('med-org-chart-node > div > div'));
}

function nodeBoxByLabel(fixture: { nativeElement: HTMLElement }, label: string): HTMLElement {
  return nodeBoxes(fixture).find((el) => el.textContent?.includes(label)) as HTMLElement;
}

function create(configure?: (h: HostComponent) => void) {
  const fixture = TestBed.createComponent(HostComponent);
  configure?.(fixture.componentInstance);
  fixture.detectChanges();
  return fixture;
}

describe('OrganizationChartComponent', () => {
  it('renders the root and all expanded descendant nodes', () => {
    const fixture = create();
    const labels = fixture.nativeElement.querySelectorAll('med-org-chart-node');
    expect(labels.length).toBe(5); // CEO, CTO, CFO, Engineer A, Engineer B
    expect(fixture.nativeElement.textContent).toContain('CEO');
    expect(fixture.nativeElement.textContent).toContain('Engineer A');
  });

  it('renders nothing when value is null', () => {
    const fixture = create((h) => (h.value = null));
    expect(fixture.nativeElement.querySelector('med-org-chart-node')).toBeNull();
  });

  it('collapsing a node hides its descendants but keeps the node itself', () => {
    const fixture = create();
    const ctoExpandButton = nodeBoxByLabel(fixture, 'CTO').querySelector('button') as HTMLButtonElement;
    ctoExpandButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('CTO');
    expect(fixture.nativeElement.textContent).not.toContain('Engineer A');
  });

  it('a leaf node has no expand/collapse button', () => {
    const fixture = create();
    const engineerBox = nodeBoxByLabel(fixture, 'Engineer A');
    expect(engineerBox.querySelector('button')).toBeNull();
  });

  it('without selectionMode no node is focusable, and click or Enter selects nothing', () => {
    const fixture = create();
    expect(fixture.nativeElement.querySelector('[role="button"]')).toBeNull();
    expect(nodeBoxes(fixture).filter((el) => el.getAttribute('role') === 'treeitem').length).toBe(5);
    expect(fixture.nativeElement.querySelector('[role="treeitem"][tabindex]')).toBeNull();

    nodeBoxByLabel(fixture, 'CTO').click();
    fixture.detectChanges();
    nodeBoxByLabel(fixture, 'CEO').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.selection).toBeNull();
  });

  describe('single selection', () => {
    it('clicking a selectable node selects it', () => {
      const fixture = create((h) => (h.selectionMode = 'single'));
      nodeBoxByLabel(fixture, 'CTO').click();
      fixture.detectChanges();

      expect(fixture.componentInstance.selection).toBe(TREE.children![0]);
      expect(nodeBoxByLabel(fixture, 'CTO').getAttribute('aria-selected')).toBe('true');
    });

    it('a node marked selectable: false cannot be selected', () => {
      const fixture = create((h) => (h.selectionMode = 'single'));
      const cfoBox = nodeBoxByLabel(fixture, 'CFO');
      expect(cfoBox.getAttribute('role')).toBe('treeitem');
      expect(cfoBox.hasAttribute('tabindex')).toBe(false);

      cfoBox.click();
      fixture.detectChanges();
      expect(fixture.componentInstance.selection).toBeNull();
    });

    it('clicking the already-selected node again is a no-op', () => {
      const fixture = create((h) => {
        h.selectionMode = 'single';
        h.selection = TREE;
      });
      nodeBoxByLabel(fixture, 'CEO').click();
      fixture.detectChanges();
      expect(fixture.componentInstance.selection).toBe(TREE);
    });

    it('Enter selects a focused node', () => {
      const fixture = create((h) => (h.selectionMode = 'single'));
      const box = nodeBoxByLabel(fixture, 'CTO');
      box.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
      fixture.detectChanges();
      expect(fixture.componentInstance.selection).toBe(TREE.children![0]);
    });
  });

  describe('keyboard navigation (Wave 2 fix — 2026-08-19)', () => {
    function dispatchKey(el: HTMLElement, key: string): void {
      el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
    }

    it('ArrowDown from the root moves focus to its first child', () => {
      const fixture = create((h) => (h.selectionMode = 'single'));
      const ceoBox = nodeBoxByLabel(fixture, 'CEO');
      dispatchKey(ceoBox, 'ArrowDown');
      fixture.detectChanges();
      expect(document.activeElement).toBe(nodeBoxByLabel(fixture, 'CTO'));
    });

    it('ArrowDown on a collapsed node expands it instead of moving focus', () => {
      const fixture = create((h) => (h.selectionMode = 'single'));
      const ctoExpandButton = nodeBoxByLabel(fixture, 'CTO').querySelector('button') as HTMLButtonElement;
      ctoExpandButton.click();
      fixture.detectChanges();
      expect(fixture.nativeElement.textContent).not.toContain('Engineer A');

      const ctoBox = nodeBoxByLabel(fixture, 'CTO');
      ctoBox.focus();
      dispatchKey(ctoBox, 'ArrowDown');
      fixture.detectChanges();

      expect(fixture.nativeElement.textContent).toContain('Engineer A');
      expect(document.activeElement).toBe(ctoBox);
    });

    it('ArrowUp moves focus from a child to its parent', () => {
      const fixture = create((h) => (h.selectionMode = 'single'));
      const ctoBox = nodeBoxByLabel(fixture, 'CTO');
      dispatchKey(ctoBox, 'ArrowUp');
      fixture.detectChanges();
      expect(document.activeElement).toBe(nodeBoxByLabel(fixture, 'CEO'));
    });

    it('ArrowUp from the root is a no-op (no parent to move to)', () => {
      const fixture = create((h) => (h.selectionMode = 'single'));
      const ceoBox = nodeBoxByLabel(fixture, 'CEO');
      ceoBox.focus();
      dispatchKey(ceoBox, 'ArrowUp');
      fixture.detectChanges();
      expect(document.activeElement).toBe(ceoBox);
    });

    it('ArrowRight/ArrowLeft move focus between selectable siblings', () => {
      const fixture = create((h) => (h.selectionMode = 'single'));
      const engineerA = nodeBoxByLabel(fixture, 'Engineer A');
      dispatchKey(engineerA, 'ArrowRight');
      fixture.detectChanges();
      expect(document.activeElement).toBe(nodeBoxByLabel(fixture, 'Engineer B'));

      const engineerB = nodeBoxByLabel(fixture, 'Engineer B');
      dispatchKey(engineerB, 'ArrowLeft');
      fixture.detectChanges();
      expect(document.activeElement).toBe(engineerA);
    });

    it('Home/End jump to the first/last selectable sibling', () => {
      const fixture = create((h) => (h.selectionMode = 'single'));
      const engineerB = nodeBoxByLabel(fixture, 'Engineer B');
      dispatchKey(engineerB, 'Home');
      fixture.detectChanges();
      expect(document.activeElement).toBe(nodeBoxByLabel(fixture, 'Engineer A'));

      const engineerA = nodeBoxByLabel(fixture, 'Engineer A');
      dispatchKey(engineerA, 'End');
      fixture.detectChanges();
      expect(document.activeElement).toBe(engineerB);
    });

    it('a selectable: false sibling (CFO) is skipped as a navigation target', () => {
      const fixture = create((h) => (h.selectionMode = 'single'));
      const ctoBox = nodeBoxByLabel(fixture, 'CTO');
      ctoBox.focus();
      dispatchKey(ctoBox, 'ArrowRight');
      fixture.detectChanges();
      // CTO's only sibling is CFO (selectable: false, not focusable), so
      // there is no valid ArrowRight target and focus stays put.
      expect(document.activeElement).toBe(ctoBox);
    });
  });

  describe('multiple selection', () => {
    it('toggles nodes in and out of the selection array', () => {
      const fixture = create((h) => (h.selectionMode = 'multiple'));
      nodeBoxByLabel(fixture, 'CTO').click();
      fixture.detectChanges();
      nodeBoxByLabel(fixture, 'Engineer A').click();
      fixture.detectChanges();

      expect(fixture.componentInstance.selection).toEqual([TREE.children![0], TREE.children![0].children![0]]);

      nodeBoxByLabel(fixture, 'CTO').click();
      fixture.detectChanges();
      expect(fixture.componentInstance.selection).toEqual([TREE.children![0].children![0]]);
    });
  });

  describe('checkbox selection (cascading)', () => {
    const cto = TREE.children![0];
    const engineerA = cto.children![0];
    const engineerB = cto.children![1];

    function selection(fixture: { componentInstance: HostComponent }): readonly OrgChartNode[] {
      return fixture.componentInstance.selection as readonly OrgChartNode[];
    }

    it('checking a leaf selects only that leaf, leaving its parent indeterminate', () => {
      const fixture = create((h) => (h.selectionMode = 'checkbox'));
      nodeBoxByLabel(fixture, 'Engineer A').click();
      fixture.detectChanges();

      expect(selection(fixture)).toEqual([engineerA]);
      expect(nodeBoxByLabel(fixture, 'Engineer A').getAttribute('aria-checked')).toBe('true');
      expect(nodeBoxByLabel(fixture, 'CTO').getAttribute('aria-checked')).toBe('mixed');
    });

    it('checking a parent cascades down, checking every selectable child (and cascades further up: CEO\'s only selectable child is CTO, so CEO ends up fully checked too)', () => {
      const fixture = create((h) => (h.selectionMode = 'checkbox'));
      nodeBoxByLabel(fixture, 'CTO').click();
      fixture.detectChanges();

      expect(selection(fixture)).toEqual(expect.arrayContaining([TREE, cto, engineerA, engineerB]));
      expect(selection(fixture).length).toBe(4);
      expect(nodeBoxByLabel(fixture, 'Engineer A').getAttribute('aria-checked')).toBe('true');
      expect(nodeBoxByLabel(fixture, 'Engineer B').getAttribute('aria-checked')).toBe('true');
      expect(nodeBoxByLabel(fixture, 'CEO').getAttribute('aria-checked')).toBe('true');
    });

    it('checking every child cascades up, checking the parent too (and CEO, since CTO is its only selectable child)', () => {
      const fixture = create((h) => (h.selectionMode = 'checkbox'));
      nodeBoxByLabel(fixture, 'Engineer A').click();
      fixture.detectChanges();
      nodeBoxByLabel(fixture, 'Engineer B').click();
      fixture.detectChanges();

      expect(selection(fixture)).toEqual(expect.arrayContaining([TREE, cto, engineerA, engineerB]));
      expect(nodeBoxByLabel(fixture, 'CTO').getAttribute('aria-checked')).toBe('true');
      expect(nodeBoxByLabel(fixture, 'CEO').getAttribute('aria-checked')).toBe('true');
    });

    it('unchecking one child un-cascades the parent, back to indeterminate', () => {
      const fixture = create((h) => (h.selectionMode = 'checkbox'));
      nodeBoxByLabel(fixture, 'CTO').click();
      fixture.detectChanges();
      nodeBoxByLabel(fixture, 'Engineer A').click(); // uncheck just this one
      fixture.detectChanges();

      expect(selection(fixture)).toEqual([engineerB]);
      expect(nodeBoxByLabel(fixture, 'CTO').getAttribute('aria-checked')).toBe('mixed');
      expect(nodeBoxByLabel(fixture, 'CTO').getAttribute('aria-pressed')).toBeNull(); // checkbox mode never sets aria-pressed
    });

    it('unchecking a fully-checked parent cascades down, unchecking every child', () => {
      const fixture = create((h) => (h.selectionMode = 'checkbox'));
      nodeBoxByLabel(fixture, 'CTO').click();
      fixture.detectChanges();
      nodeBoxByLabel(fixture, 'CTO').click(); // toggle back off
      fixture.detectChanges();

      expect(selection(fixture)).toEqual([]);
      expect(nodeBoxByLabel(fixture, 'Engineer A').getAttribute('aria-checked')).toBe('false');
    });

    it('checking the root cascades through every selectable descendant, but skips a selectable: false branch (CFO)', () => {
      const fixture = create((h) => (h.selectionMode = 'checkbox'));
      nodeBoxByLabel(fixture, 'CEO').click();
      fixture.detectChanges();

      expect(selection(fixture)).toEqual(expect.arrayContaining([TREE, cto, engineerA, engineerB]));
      expect(selection(fixture).length).toBe(4); // CFO never enters the selection, selectable: false
      expect(nodeBoxByLabel(fixture, 'CEO').getAttribute('aria-checked')).toBe('true');
    });
  });

  describe('nodeExpand/nodeCollapse', () => {
    it('clicking the toggle button on an expanded node emits nodeCollapse with that node', () => {
      const fixture = create();
      const ctoToggle = nodeBoxByLabel(fixture, 'CTO').querySelector('button') as HTMLButtonElement;
      ctoToggle.click();
      fixture.detectChanges();

      expect(fixture.componentInstance.onNodeCollapse).toHaveBeenCalledWith(TREE.children![0]);
      expect(fixture.componentInstance.onNodeExpand).not.toHaveBeenCalled();
    });

    it('clicking the toggle button again on a collapsed node emits nodeExpand with that node', () => {
      const fixture = create();
      const ctoToggle = nodeBoxByLabel(fixture, 'CTO').querySelector('button') as HTMLButtonElement;
      ctoToggle.click(); // collapse
      fixture.detectChanges();
      ctoToggle.click(); // expand again
      fixture.detectChanges();

      expect(fixture.componentInstance.onNodeExpand).toHaveBeenCalledWith(TREE.children![0]);
    });

    it('ArrowDown expanding a collapsed node also emits nodeExpand', () => {
      const fixture = create((h) => (h.selectionMode = 'single'));
      const ctoToggle = nodeBoxByLabel(fixture, 'CTO').querySelector('button') as HTMLButtonElement;
      ctoToggle.click(); // collapse first
      fixture.detectChanges();
      fixture.componentInstance.onNodeExpand.mockClear();

      const ctoBox = nodeBoxByLabel(fixture, 'CTO');
      ctoBox.focus();
      ctoBox.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }));
      fixture.detectChanges();

      expect(fixture.componentInstance.onNodeExpand).toHaveBeenCalledWith(TREE.children![0]);
    });
  });
});

describe('OrganizationChartComponent (PrimeNG parity)', () => {
  function boxes(root: HTMLElement): HTMLElement[] {
    return Array.from(root.querySelectorAll('med-org-chart-node > div > div'));
  }

  function box(root: HTMLElement, label: string): HTMLElement {
    return boxes(root).find((el) => el.querySelector('span.truncate')?.textContent?.trim() === label) as HTMLElement;
  }

  function labels(root: HTMLElement): string[] {
    return boxes(root).map((el) => el.querySelector('span.truncate')?.textContent?.trim() ?? '');
  }

  function toggleOf(boxEl: HTMLElement): HTMLButtonElement {
    return boxEl.querySelector('button') as HTMLButtonElement;
  }

  function key(el: HTMLElement, keyName: string): void {
    el.dispatchEvent(new KeyboardEvent('keydown', { key: keyName, bubbles: true, cancelable: true }));
  }

  function tree(root: HTMLElement): HTMLElement {
    return root.querySelector('[role="tree"]') as HTMLElement;
  }

  function childColumns(root: HTMLElement): HTMLElement[] {
    return Array.from(root.querySelectorAll('ul[role="group"] > li'));
  }

  function connectors(root: HTMLElement): HTMLElement[] {
    return Array.from(root.querySelectorAll('[data-org-chart-connector]'));
  }

  describe('DAT-075: roots and spacing', () => {
    @Component({
      standalone: true,
      imports: [OrganizationChartComponent],
      template: `<med-organization-chart [value]="value" [selectionMode]="selectionMode" />`,
    })
    class RootsHost {
      value: OrgChartNode | readonly OrgChartNode[] | null = [{ label: 'Sales' }, { label: 'Support' }];
      selectionMode: OrgChartSelectionMode = 'single';
    }

    const PAIR: OrgChartNode = { label: 'Lead', children: [{ label: 'Left' }, { label: 'Right' }] };

    @Component({
      standalone: true,
      imports: [OrganizationChartComponent],
      template: `<med-organization-chart class="pair" [value]="pair" [gap]="[40, 24]" />`,
    })
    class GapPairHost {
      pair = PAIR;
    }

    @Component({
      standalone: true,
      imports: [OrganizationChartComponent],
      template: `
        <med-organization-chart class="number" [value]="pair" [gap]="10" />
        <med-organization-chart class="default" [value]="pair" />
      `,
    })
    class GapNumberHost {
      pair = PAIR;
    }

    it('DAT-075.S1: an array renders every root side by side, and roots are siblings for the arrow keys', () => {
      const fixture = TestBed.createComponent(RootsHost);
      fixture.detectChanges();
      const host = fixture.nativeElement as HTMLElement;
      expect(labels(host)).toEqual(['Sales', 'Support']);

      box(host, 'Sales').focus();
      key(box(host, 'Sales'), 'ArrowRight');
      expect(document.activeElement).toBe(box(host, 'Support'));
      key(box(host, 'Support'), 'ArrowUp');
      expect(document.activeElement).toBe(box(host, 'Support'));
    });

    it('DAT-075.S2: a gap pair sets the column padding and the connector heights', () => {
      const fixture = TestBed.createComponent(GapPairHost);
      fixture.detectChanges();
      const host = fixture.nativeElement as HTMLElement;
      const columns = childColumns(host);

      expect(columns).toHaveLength(2);
      for (const column of columns) {
        expect(column.style.paddingLeft).toBe('20px');
        expect(column.style.paddingRight).toBe('20px');
      }
      expect(connectors(host)).toHaveLength(3);
      expect(connectors(host).map((c) => c.style.height)).toEqual(['12px', '12px', '12px']);
    });

    it('DAT-075.S3: a gap number sets both spacings, and the default is 32', () => {
      const fixture = TestBed.createComponent(GapNumberHost);
      fixture.detectChanges();
      const host = fixture.nativeElement as HTMLElement;
      const numbered = host.querySelector('med-organization-chart.number') as HTMLElement;
      const defaulted = host.querySelector('med-organization-chart.default') as HTMLElement;

      expect(childColumns(numbered).map((c) => [c.style.paddingLeft, c.style.paddingRight])).toEqual([
        ['5px', '5px'],
        ['5px', '5px'],
      ]);
      expect(connectors(numbered).map((c) => c.style.height)).toEqual(['5px', '5px', '5px']);
      expect(childColumns(defaulted).map((c) => [c.style.paddingLeft, c.style.paddingRight])).toEqual([
        ['16px', '16px'],
        ['16px', '16px'],
      ]);
      expect(connectors(defaulted).map((c) => c.style.height)).toEqual(['16px', '16px', '16px']);
    });

    it('a single node value still renders as the only root', () => {
      const fixture = TestBed.createComponent(RootsHost);
      fixture.componentInstance.value = PAIR;
      fixture.detectChanges();
      expect(labels(fixture.nativeElement as HTMLElement)).toEqual(['Lead', 'Left', 'Right']);
    });

    it('an empty array renders no node', () => {
      const fixture = TestBed.createComponent(RootsHost);
      fixture.componentInstance.value = [];
      fixture.detectChanges();
      expect(boxes(fixture.nativeElement as HTMLElement)).toHaveLength(0);
    });

    it('Home and End jump across three roots', () => {
      const fixture = TestBed.createComponent(RootsHost);
      fixture.componentInstance.value = [{ label: 'A' }, { label: 'B' }, { label: 'C' }];
      fixture.detectChanges();
      const host = fixture.nativeElement as HTMLElement;
      box(host, 'B').focus();

      key(box(host, 'B'), 'End');
      expect(document.activeElement).toBe(box(host, 'C'));
      key(box(host, 'C'), 'Home');
      expect(document.activeElement).toBe(box(host, 'A'));
    });
  });

  describe('DAT-076: collapsible and collapsed keys', () => {
    const OPS_TREE: OrgChartNode = { label: 'Head', children: [{ label: 'Ops', expanded: false, children: [{ label: 'Infra' }] }] };

    @Component({
      standalone: true,
      imports: [OrganizationChartComponent],
      template: `<med-organization-chart [value]="value" [collapsible]="false" />`,
    })
    class NotCollapsibleHost {
      value = OPS_TREE;
    }

    const engineer: OrgChartNode = { label: 'Engineer' };
    const cto: OrgChartNode = { key: 'cto', label: 'CTO', children: [engineer] };
    const cfo: OrgChartNode = { key: 'cfo', label: 'CFO' };
    const ceo: OrgChartNode = { key: 'ceo', label: 'CEO', children: [cto, cfo] };

    @Component({
      standalone: true,
      imports: [OrganizationChartComponent],
      template: `
        <med-organization-chart
          [value]="value"
          [selectionMode]="selectionMode"
          [(collapsedKeys)]="collapsedKeys"
          (nodeExpand)="onExpand($event)"
          (nodeCollapse)="onCollapse($event)"
        />
      `,
    })
    class KeysHost {
      value: OrgChartNode = ceo;
      selectionMode: OrgChartSelectionMode = null;
      collapsedKeys: OrgChartCollapsedKeys | null = { cto: true };
      onExpand = jest.fn();
      onCollapse = jest.fn();
    }

    function createKeys(configure?: (h: KeysHost) => void) {
      const fixture = TestBed.createComponent(KeysHost);
      configure?.(fixture.componentInstance);
      fixture.detectChanges();
      return fixture;
    }

    function rerender(fixture: { changeDetectorRef: { markForCheck(): void }; detectChanges(): void }): void {
      fixture.changeDetectorRef.markForCheck();
      fixture.detectChanges();
    }

    it('DAT-076.S1: with collapsible false no toggle renders and every node shows its children', () => {
      const fixture = TestBed.createComponent(NotCollapsibleHost);
      fixture.detectChanges();
      const host = fixture.nativeElement as HTMLElement;

      expect(host.querySelector('med-org-chart-node button')).toBeNull();
      expect(labels(host)).toContain('Infra');
    });

    it('with collapsible false parents report aria-expanded true', () => {
      const fixture = TestBed.createComponent(NotCollapsibleHost);
      fixture.detectChanges();
      const host = fixture.nativeElement as HTMLElement;
      expect(box(host, 'Ops').getAttribute('aria-expanded')).toBe('true');
      expect(box(host, 'Head').getAttribute('aria-expanded')).toBe('true');
    });

    it('DAT-076.S2: collapsedKeys collapse keyed nodes, and collapsing the root writes its key', () => {
      const fixture = createKeys();
      const host = fixture.nativeElement as HTMLElement;
      expect(labels(host)).toEqual(['CEO', 'CTO', 'CFO']);

      toggleOf(box(host, 'CEO')).click();
      fixture.detectChanges();

      expect(fixture.componentInstance.collapsedKeys).toEqual({ cto: true, ceo: true });
      expect(fixture.componentInstance.onCollapse).toHaveBeenCalledWith(ceo);
    });

    it('DAT-076.S3: expanding a keyed node removes its key', () => {
      const fixture = createKeys();
      const host = fixture.nativeElement as HTMLElement;

      toggleOf(box(host, 'CTO')).click();
      fixture.detectChanges();

      expect(labels(host)).toContain('Engineer');
      expect(fixture.componentInstance.collapsedKeys).toEqual({});
      expect(fixture.componentInstance.onExpand).toHaveBeenCalledWith(cto);
    });

    it('DAT-076.S4: the chart follows the consumer changing collapsedKeys', () => {
      const fixture = createKeys();
      const host = fixture.nativeElement as HTMLElement;

      fixture.componentInstance.collapsedKeys = {};
      rerender(fixture);
      expect(labels(host)).toContain('Engineer');

      fixture.componentInstance.collapsedKeys = { ceo: true };
      rerender(fixture);
      expect(labels(host)).toEqual(['CEO']);
    });

    it('a key no node has changes nothing', () => {
      const fixture = createKeys((h) => (h.collapsedKeys = { nobody: true }));
      expect(labels(fixture.nativeElement as HTMLElement)).toEqual(['CEO', 'CTO', 'Engineer', 'CFO']);
    });

    it('a node without a key keeps its own state while collapsedKeys is set', () => {
      const lead: OrgChartNode = { label: 'Lead', children: [{ label: 'Member' }] };
      const fixture = createKeys((h) => {
        h.value = { key: 'top', label: 'Top', children: [lead] };
        h.collapsedKeys = {};
      });
      const host = fixture.nativeElement as HTMLElement;

      toggleOf(box(host, 'Lead')).click();
      fixture.detectChanges();

      expect(labels(host)).toEqual(['Top', 'Lead']);
      expect(fixture.componentInstance.collapsedKeys).toEqual({});
      expect(fixture.componentInstance.onCollapse).toHaveBeenCalledWith(lead);
    });

    it('ArrowDown expanding a keyed collapsed node removes its key and emits nodeExpand', () => {
      const fixture = createKeys((h) => (h.selectionMode = 'single'));
      const host = fixture.nativeElement as HTMLElement;
      box(host, 'CTO').focus();
      key(box(host, 'CTO'), 'ArrowDown');
      fixture.detectChanges();

      expect(labels(host)).toContain('Engineer');
      expect(fixture.componentInstance.collapsedKeys).toEqual({});
      expect(fixture.componentInstance.onExpand).toHaveBeenCalledWith(cto);
    });

    it('with collapsedKeys null, keyed nodes keep their own state and nothing is written', () => {
      const fixture = createKeys((h) => (h.collapsedKeys = null));
      const host = fixture.nativeElement as HTMLElement;
      expect(labels(host)).toContain('Engineer');

      toggleOf(box(host, 'CTO')).click();
      fixture.detectChanges();
      expect(labels(host)).not.toContain('Engineer');
      expect(fixture.componentInstance.collapsedKeys).toBeNull();
    });
  });

  describe('DAT-077: selectable switch and select events', () => {
    const engineerA: OrgChartNode = { label: 'Engineer A' };
    const engineerB: OrgChartNode = { label: 'Engineer B' };
    const ctoNode: OrgChartNode = { label: 'CTO', children: [engineerA, engineerB] };
    const root: OrgChartNode = { label: 'CEO', children: [ctoNode] };

    @Component({
      standalone: true,
      imports: [OrganizationChartComponent],
      template: `
        <med-organization-chart
          [value]="value"
          [selectionMode]="selectionMode"
          [selectable]="selectable"
          [(selection)]="selection"
          (nodeSelect)="onSelect($event)"
          (nodeUnselect)="onUnselect($event)"
        />
      `,
    })
    class EventsHost {
      value = root;
      selectionMode: OrgChartSelectionMode = 'single';
      selectable = true;
      selection: OrgChartNode | readonly OrgChartNode[] | null = null;
      onSelect = jest.fn();
      onUnselect = jest.fn();
    }

    function createEvents(configure?: (h: EventsHost) => void) {
      const fixture = TestBed.createComponent(EventsHost);
      configure?.(fixture.componentInstance);
      fixture.detectChanges();
      return fixture;
    }

    it('DAT-077.S1: with selectable false no node is focusable or selectable', () => {
      const fixture = createEvents((h) => (h.selectable = false));
      const host = fixture.nativeElement as HTMLElement;
      box(host, 'CEO').click();
      fixture.detectChanges();

      expect(boxes(host).some((b) => b.hasAttribute('tabindex'))).toBe(false);
      expect(fixture.componentInstance.selection).toBeNull();
      expect(fixture.componentInstance.onSelect).not.toHaveBeenCalled();
    });

    it('with selectable false in checkbox mode no node has aria-checked', () => {
      const fixture = createEvents((h) => {
        h.selectable = false;
        h.selectionMode = 'checkbox';
      });
      expect(boxes(fixture.nativeElement as HTMLElement).some((b) => b.hasAttribute('aria-checked'))).toBe(false);
    });

    it('DAT-077.S2: single mode emits nodeSelect for each new selection and nothing on re-select', () => {
      const fixture = createEvents();
      const host = fixture.nativeElement as HTMLElement;

      box(host, 'CTO').click();
      fixture.detectChanges();
      key(box(host, 'CEO'), 'Enter');
      fixture.detectChanges();
      box(host, 'CEO').click();
      fixture.detectChanges();

      expect(fixture.componentInstance.onSelect.mock.calls).toEqual([[ctoNode], [root]]);
      expect(fixture.componentInstance.onUnselect).not.toHaveBeenCalled();
    });

    it('DAT-077.S3: multiple mode emits nodeSelect then nodeUnselect', () => {
      const fixture = createEvents((h) => (h.selectionMode = 'multiple'));
      const host = fixture.nativeElement as HTMLElement;

      box(host, 'CTO').click();
      fixture.detectChanges();
      key(box(host, 'CTO'), ' ');
      fixture.detectChanges();

      expect(fixture.componentInstance.onSelect.mock.calls).toEqual([[ctoNode]]);
      expect(fixture.componentInstance.onUnselect.mock.calls).toEqual([[ctoNode]]);
    });

    it('DAT-077.S4: checkbox mode emits only the activated node', () => {
      const fixture = createEvents((h) => (h.selectionMode = 'checkbox'));
      const host = fixture.nativeElement as HTMLElement;

      box(host, 'CTO').click();
      fixture.detectChanges();
      box(host, 'CTO').click();
      fixture.detectChanges();

      expect(fixture.componentInstance.onSelect.mock.calls).toEqual([[ctoNode]]);
      expect(fixture.componentInstance.onUnselect.mock.calls).toEqual([[ctoNode]]);
    });

    it('a child unchecked by a cascade emits no nodeUnselect of its own', () => {
      const fixture = createEvents((h) => (h.selectionMode = 'checkbox'));
      const host = fixture.nativeElement as HTMLElement;
      box(host, 'Engineer A').click();
      fixture.detectChanges();
      box(host, 'CTO').click(); // CTO indeterminate -> checks the branch
      fixture.detectChanges();
      box(host, 'CTO').click(); // unchecks CTO and, by cascade, both engineers
      fixture.detectChanges();

      expect(fixture.componentInstance.onUnselect.mock.calls).toEqual([[ctoNode]]);
    });
  });

  describe('DAT-078: tree semantics', () => {
    const leaf: OrgChartNode = { label: 'Engineer' };
    const middle: OrgChartNode = { label: 'CTO', children: [leaf] };
    const top: OrgChartNode = { label: 'CEO', children: [middle] };

    @Component({
      standalone: true,
      imports: [OrganizationChartComponent],
      template: `<med-organization-chart [value]="value" [selectionMode]="selectionMode" />`,
    })
    class SemanticsHost {
      value = top;
      selectionMode: OrgChartSelectionMode = null;
    }

    function createSemantics(mode: OrgChartSelectionMode = null) {
      const fixture = TestBed.createComponent(SemanticsHost);
      fixture.componentInstance.selectionMode = mode;
      fixture.detectChanges();
      return fixture;
    }

    function ownedGroup(boxEl: HTMLElement): HTMLElement | null {
      const id = boxEl.getAttribute('aria-owns');
      return id ? document.getElementById(id) : null;
    }

    it('DAT-078.S1: roots, levels, groups and list items carry tree roles', () => {
      const fixture = createSemantics();
      const host = fixture.nativeElement as HTMLElement;
      const treeEl = tree(host);

      expect(treeEl).not.toBeNull();
      expect(treeEl.hasAttribute('aria-multiselectable')).toBe(false);
      expect(boxes(host).map((b) => [b.getAttribute('role'), b.getAttribute('aria-level')])).toEqual([
        ['treeitem', '1'],
        ['treeitem', '2'],
        ['treeitem', '3'],
      ]);
      const items = Array.from(host.querySelectorAll('li'));
      expect(items.length).toBe(3);
      expect(items.every((li) => li.getAttribute('role') === 'none')).toBe(true);

      const ceoGroup = ownedGroup(box(host, 'CEO'));
      const ctoGroup = ownedGroup(box(host, 'CTO'));
      expect(ceoGroup?.getAttribute('role')).toBe('group');
      expect(ceoGroup?.contains(box(host, 'CTO'))).toBe(true);
      expect(ctoGroup?.getAttribute('role')).toBe('group');
      expect(ctoGroup?.contains(box(host, 'Engineer'))).toBe(true);
      expect(box(host, 'Engineer').hasAttribute('aria-owns')).toBe(false);
      expect(box(host, 'Engineer').hasAttribute('aria-expanded')).toBe(false);
      expect(boxes(host).some((b) => b.hasAttribute('aria-selected') || b.hasAttribute('aria-checked'))).toBe(false);
    });

    it('DAT-078.S2: aria-expanded follows the collapsed state', () => {
      const fixture = createSemantics();
      const host = fixture.nativeElement as HTMLElement;
      toggleOf(box(host, 'CTO')).click();
      fixture.detectChanges();

      expect(box(host, 'CTO').getAttribute('aria-expanded')).toBe('false');
      expect(box(host, 'CEO').getAttribute('aria-expanded')).toBe('true');
    });

    it('DAT-078.S3: multiple mode uses aria-selected and checkbox mode aria-checked, both multiselectable', () => {
      const multiple = createSemantics('multiple');
      const multipleHost = multiple.nativeElement as HTMLElement;
      box(multipleHost, 'Engineer').click();
      multiple.detectChanges();
      expect(tree(multipleHost).getAttribute('aria-multiselectable')).toBe('true');
      expect(box(multipleHost, 'Engineer').getAttribute('aria-selected')).toBe('true');
      expect(box(multipleHost, 'CEO').getAttribute('aria-selected')).toBe('false');

      const checkbox = createSemantics('checkbox');
      const checkboxHost = checkbox.nativeElement as HTMLElement;
      box(checkboxHost, 'Engineer').click();
      checkbox.detectChanges();
      expect(tree(checkboxHost).getAttribute('aria-multiselectable')).toBe('true');
      expect(['Engineer', 'CTO', 'CEO'].map((label) => box(checkboxHost, label).getAttribute('aria-checked'))).toEqual(['true', 'true', 'true']);
      expect(boxes(checkboxHost).some((b) => b.hasAttribute('aria-selected'))).toBe(false);
    });

    it('DAT-078.S4: single mode is not multiselectable and every node is selectable and focusable', () => {
      const fixture = createSemantics('single');
      const host = fixture.nativeElement as HTMLElement;

      expect(tree(host).hasAttribute('aria-multiselectable')).toBe(false);
      expect(boxes(host).map((b) => [b.getAttribute('aria-selected'), b.getAttribute('tabindex')])).toEqual([
        ['false', '0'],
        ['false', '0'],
        ['false', '0'],
      ]);
    });
  });

  describe('labels and accessible names', () => {
    const member: OrgChartNode = { label: 'Member' };
    const lead: OrgChartNode = { label: 'Lead', children: [member] };
    const head: OrgChartNode = { label: 'Head', children: [lead] };

    @Component({
      standalone: true,
      imports: [OrganizationChartComponent],
      template: `<med-organization-chart [value]="value" expandLabel="Open" collapseLabel="Close" />`,
    })
    class LabelsHost {
      value = head;
    }

    it('custom expand and collapse labels reach every level', () => {
      const fixture = TestBed.createComponent(LabelsHost);
      fixture.detectChanges();
      const host = fixture.nativeElement as HTMLElement;
      expect(toggleOf(box(host, 'Head')).getAttribute('aria-label')).toBe('Close');
      expect(toggleOf(box(host, 'Lead')).getAttribute('aria-label')).toBe('Close');

      toggleOf(box(host, 'Lead')).click();
      fixture.detectChanges();
      expect(toggleOf(box(host, 'Lead')).getAttribute('aria-label')).toBe('Open');
    });

    it('a treeitem is labelled by its own label, not by the toggle', () => {
      const fixture = TestBed.createComponent(LabelsHost);
      fixture.detectChanges();
      const host = fixture.nativeElement as HTMLElement;
      const headBox = box(host, 'Head');
      const labelledBy = headBox.getAttribute('aria-labelledby');

      expect(labelledBy).toBeTruthy();
      const labelEl = document.getElementById(labelledBy as string);
      expect(labelEl?.textContent?.trim()).toBe('Head');
      expect(headBox.contains(labelEl)).toBe(true);
      expect(labelEl?.textContent).not.toContain('Close');
      expect(box(host, 'Lead').getAttribute('aria-labelledby')).not.toBe(labelledBy);
    });
  });

  describe('DAT-020: organization chart', () => {
    const a: OrgChartNode = { label: 'A' };
    const b: OrgChartNode = { label: 'B' };
    const c: OrgChartNode = { label: 'C' };
    const parent: OrgChartNode = { label: 'Parent', children: [a, b, c] };

    @Component({
      standalone: true,
      imports: [OrganizationChartComponent],
      template: `<med-organization-chart [value]="value" selectionMode="checkbox" [(selection)]="selection" />`,
    })
    class CascadeHost {
      value = parent;
      selection: OrgChartNode | readonly OrgChartNode[] | null = [a, b];
    }

    it('DAT-020.S1: checking the last unchecked child checks the parent', () => {
      const fixture = TestBed.createComponent(CascadeHost);
      fixture.detectChanges();
      const host = fixture.nativeElement as HTMLElement;
      expect(box(host, 'Parent').getAttribute('aria-checked')).toBe('mixed');

      box(host, 'C').click();
      fixture.detectChanges();

      expect(box(host, 'Parent').getAttribute('aria-checked')).toBe('true');
      expect(fixture.componentInstance.selection).toEqual(expect.arrayContaining([a, b, c, parent]));
    });
  });
});
