import { Component, signal } from '@angular/core';
import { TreeTableComponent, TableColumnComponent, type TreeTableNode, type TreeTableNodeContextMenuEvent } from '@medra.dev/ui';

interface StorageLocation {
  readonly name: string;
  readonly itemCount: number;
  readonly utilization: string;
}

@Component({
  selector: 'app-tree-table-context-menu-demo',
  imports: [TreeTableComponent, TableColumnComponent],
  templateUrl: './tree-table-context-menu.demo.html',
})
export class TreeTableContextMenuDemo {
  protected readonly locations: TreeTableNode<StorageLocation>[] = [
    {
      data: { name: 'Building A', itemCount: 340, utilization: '72%' },
      children: [{ data: { name: 'Room 101', itemCount: 210, utilization: '65%' } }],
    },
  ];

  protected readonly lastNode = signal<string | null>(null);

  protected onContextMenu(event: TreeTableNodeContextMenuEvent<StorageLocation>): void {
    event.originalEvent.preventDefault();
    this.lastNode.set(event.node.data.name);
  }
}
