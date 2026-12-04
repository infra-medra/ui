import { Component } from '@angular/core';
import { TreeTableComponent, TableColumnComponent, type TreeTableNode } from '@medra.dev/ui';

interface StorageLocation {
  readonly name: string;
  readonly itemCount: number;
}

@Component({
  selector: 'app-tree-table-empty-state-demo',
  imports: [TreeTableComponent, TableColumnComponent],
  templateUrl: './tree-table-empty-state.demo.html',
})
export class TreeTableEmptyStateDemo {
  protected readonly locations: TreeTableNode<StorageLocation>[] = [];
}
