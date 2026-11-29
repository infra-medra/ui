import { Component } from '@angular/core';
import { TreeTableComponent, TableColumnComponent, type TreeTableNode } from '@medra.dev/ui';

interface StorageLocation {
  readonly name: string;
  readonly itemCount: number;
}

@Component({
  selector: 'app-tree-table-sort-demo',
  imports: [TreeTableComponent, TableColumnComponent],
  templateUrl: './tree-table-sort.demo.html',
})
export class TreeTableSortDemo {
  protected readonly locations: TreeTableNode<StorageLocation>[] = [
    {
      data: { name: 'Building B', itemCount: 95 },
      children: [{ data: { name: 'Room 201', itemCount: 95 } }],
    },
    {
      data: { name: 'Building A', itemCount: 340 },
      children: [
        { data: { name: 'Room 102', itemCount: 130 } },
        { data: { name: 'Room 101', itemCount: 210 } },
      ],
    },
  ];
}
