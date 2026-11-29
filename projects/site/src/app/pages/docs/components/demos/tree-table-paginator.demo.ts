import { Component } from '@angular/core';
import { TreeTableComponent, TableColumnComponent, type TreeTableNode } from '@medra.dev/ui';

interface StorageLocation {
  readonly name: string;
  readonly itemCount: number;
}

@Component({
  selector: 'app-tree-table-paginator-demo',
  imports: [TreeTableComponent, TableColumnComponent],
  templateUrl: './tree-table-paginator.demo.html',
})
export class TreeTablePaginatorDemo {
  protected readonly locations: TreeTableNode<StorageLocation>[] = Array.from({ length: 12 }, (_, i) => ({
    data: { name: `Building ${i + 1}`, itemCount: (i + 1) * 25 },
  }));
}
