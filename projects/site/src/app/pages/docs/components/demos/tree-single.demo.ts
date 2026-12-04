import { Component } from '@angular/core';
import { TreeComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-single-demo',
  imports: [TreeComponent],
  templateUrl: './tree-single.demo.html',
})
export class TreeSingleDemo {
  protected readonly nodes: TreeNode[] = [
    {
      label: 'Design tools',
      children: [{ label: 'Figma' }, { label: 'Sketch' }],
    },
    {
      label: 'Development tools',
      children: [{ label: 'VS Code' }, { label: 'Docker Desktop' }],
    },
  ];

  protected selectedNode: TreeNode | null = null;
}
