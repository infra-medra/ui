import { Component, signal } from '@angular/core';
import { TreeTableComponent, TableColumnComponent, type TreeTableNode } from '@medra.dev/ui';

interface StorageLocation {
  readonly name: string;
  readonly itemCount: number;
  readonly utilization: string;
}

@Component({
  selector: 'app-tree-table-loading-demo',
  imports: [TreeTableComponent, TableColumnComponent],
  templateUrl: './tree-table-loading.demo.html',
})
export class TreeTableLoadingDemo {
  protected readonly loading = signal(true);
  protected readonly locations: TreeTableNode<StorageLocation>[] = [
    {
      data: { name: 'Building A', itemCount: 340, utilization: '72%' },
      children: [{ data: { name: 'Room 101', itemCount: 210, utilization: '65%' } }],
    },
  ];

  protected toggleLoading(): void {
    this.loading.update((v) => !v);
  }
}
