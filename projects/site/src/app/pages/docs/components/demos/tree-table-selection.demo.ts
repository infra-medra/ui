import { Component } from '@angular/core';
import { TreeTableComponent, TableColumnComponent, type TreeTableNode } from '@medra.dev/ui';

interface StorageLocation {
  readonly name: string;
  readonly itemCount: number;
}

@Component({
  selector: 'app-tree-table-selection-demo',
  imports: [TreeTableComponent, TableColumnComponent],
  templateUrl: './tree-table-selection.demo.html',
})
export class TreeTableSelectionDemo {
  protected readonly locations: TreeTableNode<StorageLocation>[] = [
    {
      data: { name: 'Building A', itemCount: 340 },
      children: [{ data: { name: 'Room 101', itemCount: 210 } }],
    },
    {
      data: { name: 'Building B', itemCount: 95 },
    },
  ];

  protected selectedNode: TreeTableNode<StorageLocation> | null = null;
}
