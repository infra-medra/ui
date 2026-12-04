import { Component } from '@angular/core';
import { TreeTableComponent, TableColumnComponent, type TreeTableNode } from '@medra.dev/ui';

interface StorageLocation {
  readonly name: string;
  readonly itemCount: number;
  readonly utilization: string;
}

@Component({
  selector: 'app-tree-table-dynamic-columns-demo',
  imports: [TreeTableComponent, TableColumnComponent],
  templateUrl: './tree-table-dynamic-columns.demo.html',
})
export class TreeTableDynamicColumnsDemo {
  protected readonly columns = [
    { field: 'name', header: 'Location' },
    { field: 'itemCount', header: 'Items' },
    { field: 'utilization', header: 'Utilization' },
  ];

  protected readonly locations: TreeTableNode<StorageLocation>[] = [
    {
      data: { name: 'Building A', itemCount: 340, utilization: '72%' },
      children: [{ data: { name: 'Room 101', itemCount: 210, utilization: '65%' } }],
    },
  ];
}
