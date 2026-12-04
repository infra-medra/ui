import { Component } from '@angular/core';
import { TreeComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-events-demo',
  imports: [TreeComponent],
  templateUrl: './tree-events.demo.html',
})
export class TreeEventsDemo {
  protected readonly nodes: TreeNode[] = [
    {
      label: 'Design tools',
      children: [{ label: 'Figma' }, { label: 'Sketch' }],
    },
  ];

  protected lastEvent = 'None';

  protected onSelectionChange(selection: TreeNode | readonly TreeNode[] | null): void {
    if (Array.isArray(selection)) {
      this.lastEvent = selection.map((n) => n.label).join(', ') || 'None';
    } else {
      this.lastEvent = (selection as TreeNode | null)?.label ?? 'None';
    }
  }

  protected onNodeExpand(node: TreeNode): void {
    this.lastEvent = `Expanded ${node.label}`;
  }
}
