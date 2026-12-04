import { Component, signal } from '@angular/core';
import { ButtonDirective, TreeTableComponent, TableColumnComponent, type TreeTableNode } from '@medra.dev/ui';

interface StorageLocation {
  readonly name: string;
  readonly itemCount: number;
}

@Component({
  selector: 'app-tree-table-controlled-demo',
  imports: [TreeTableComponent, TableColumnComponent, ButtonDirective],
  templateUrl: './tree-table-controlled.demo.html',
})
export class TreeTableControlledDemo {
  protected readonly locations = signal<TreeTableNode<StorageLocation>[]>([
    {
      data: { name: 'Building A', itemCount: 340 },
      expanded: true,
      children: [{ data: { name: 'Room 101', itemCount: 210 } }],
    },
  ]);

  protected expandAll(): void {
    this.locations.update((items) => items.map((item) => ({ ...item, expanded: true })));
  }

  protected collapseAll(): void {
    this.locations.update((items) => items.map((item) => ({ ...item, expanded: false })));
  }
}
