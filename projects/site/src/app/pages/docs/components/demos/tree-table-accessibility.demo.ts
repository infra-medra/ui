import { Component } from '@angular/core';
import { TreeTableComponent, TableColumnComponent, type TreeTableNode } from '@medra.dev/ui';

interface StorageLocation {
  readonly name: string;
  readonly itemCount: number;
}

@Component({
  selector: 'app-tree-table-accessibility-demo',
  imports: [TreeTableComponent, TableColumnComponent],
  templateUrl: './tree-table-accessibility.demo.html',
})
export class TreeTableAccessibilityDemo {
  protected readonly locations: TreeTableNode<StorageLocation>[] = [
    {
      data: { name: 'Building A', itemCount: 340 },
      children: [{ data: { name: 'Room 101', itemCount: 210 } }],
    },
  ];
}
