import { Component } from '@angular/core';
import { TreeComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-accessibility-demo',
  imports: [TreeComponent],
  templateUrl: './tree-accessibility.demo.html',
})
export class TreeAccessibilityDemo {
  protected readonly nodes: TreeNode[] = [
    {
      label: 'Design tools',
      children: [{ label: 'Figma' }, { label: 'Sketch' }],
    },
    {
      label: 'Development tools',
      children: [{ label: 'VS Code' }],
    },
  ];

  protected selectedNode: TreeNode | null = null;
}
