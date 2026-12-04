import { Component, signal } from '@angular/core';
import { TreeComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-dragdrop-demo',
  imports: [TreeComponent],
  templateUrl: './tree-dragdrop.demo.html',
})
export class TreeDragdropDemo {
  protected readonly nodes = signal<TreeNode[]>([
    {
      label: 'Design tools',
      children: [{ label: 'Figma' }, { label: 'Sketch' }],
    },
    {
      label: 'Development tools',
      children: [{ label: 'VS Code' }, { label: 'Docker Desktop' }],
    },
  ]);

  protected lastDrop = '';

  protected onNodeDrop(event: { readonly dragNode: TreeNode; readonly dropNode: TreeNode }): void {
    this.lastDrop = `Dropped ${event.dragNode.label} onto ${event.dropNode.label}`;
  }
}
