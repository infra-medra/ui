import { Component } from '@angular/core';
import { TreeTableComponent, TableColumnComponent, type TreeTableNode } from '@medra.dev/ui';

interface StorageLocation {
  readonly name: string;
  readonly zone: string;
  readonly itemCount: number;
  readonly utilization: string;
  readonly manager: string;
}

@Component({
  selector: 'app-tree-table-frozen-columns-demo',
  imports: [TreeTableComponent, TableColumnComponent],
  templateUrl: './tree-table-frozen-columns.demo.html',
})
export class TreeTableFrozenColumnsDemo {
  protected readonly locations: TreeTableNode<StorageLocation>[] = [
    {
      data: { name: 'Building A', zone: 'North', itemCount: 340, utilization: '72%', manager: 'Alice' },
      children: [{ data: { name: 'Room 101', zone: 'North', itemCount: 210, utilization: '65%', manager: 'Bob' } }],
    },
  ];
}
