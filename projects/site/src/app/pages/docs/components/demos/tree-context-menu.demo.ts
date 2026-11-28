import { Component } from '@angular/core';
import { TreeComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-context-menu-demo',
  imports: [TreeComponent],
  templateUrl: './tree-context-menu.demo.html',
})
export class TreeContextMenuDemo {
  protected readonly nodes: TreeNode[] = [
    {
      label: 'Design tools',
      children: [{ label: 'Figma' }, { label: 'Sketch' }],
    },
  ];

  protected selectedLabel = 'Right-click any node';

  protected onContextMenu(event: { readonly originalEvent: MouseEvent; readonly node: TreeNode }): void {
    event.originalEvent.preventDefault();
    this.selectedLabel = `Context menu: ${event.node.label}`;
  }
}
