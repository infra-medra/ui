import { Component, signal } from '@angular/core';
import { TreeTableComponent, TableColumnComponent, type TreeTableNode } from '@medra.dev/ui';

interface StorageLocation {
  readonly name: string;
  readonly itemCount: number;
  readonly utilization: string;
}

@Component({
  selector: 'app-tree-table-lazy-demo',
  imports: [TreeTableComponent, TableColumnComponent],
  templateUrl: './tree-table-lazy.demo.html',
})
export class TreeTableLazyDemo {
  protected readonly locations = signal<TreeTableNode<StorageLocation>[]>([
    {
      data: { name: 'Building A', itemCount: 340, utilization: '72%' },
      leaf: false,
      expanded: false,
    },
  ]);

  protected onNodeExpand(node: TreeTableNode<StorageLocation>): void {
    if (node.children?.length) {
      return;
    }
    this.locations.update((nodes) =>
      nodes.map((n) =>
        n === node
          ? {
              ...n,
              expanded: true,
              children: [{ data: { name: 'Lazy Room 1', itemCount: 120, utilization: '60%' } }],
            }
          : n,
      ),
    );
  }
}
